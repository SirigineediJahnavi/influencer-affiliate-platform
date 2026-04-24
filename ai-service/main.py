from collections import defaultdict
from datetime import datetime, timedelta
from statistics import mean
from typing import List, Optional

import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel
from sklearn.linear_model import LinearRegression

app = FastAPI(title="Influencer AI Service", version="1.0.0")


class RevenuePoint(BaseModel):
    date: str
    revenue: float


class PredictRequest(BaseModel):
    history: List[RevenuePoint]
    days: int = 7


class SalePoint(BaseModel):
    date: datetime
    amount: float
    referralCode: str


class ClickPoint(BaseModel):
    date: datetime
    converted: Optional[bool] = False
    referralCode: Optional[str] = None
    ip: Optional[str] = None


class InsightRequest(BaseModel):
    sales: List[SalePoint]
    clicks: List[ClickPoint]


class FraudRequest(BaseModel):
    clicks: List[ClickPoint]


@app.get("/health")
def health():
    return {"ok": True, "service": "ai"}


@app.post("/predict")
def predict(req: PredictRequest):
    days = max(1, min(req.days, 30))
    if len(req.history) < 2:
        baseline = req.history[-1].revenue if req.history else 0
        forecast = []
        today = datetime.utcnow().date()
        for i in range(days):
            forecast.append(
                {
                    "date": str(today + timedelta(days=i + 1)),
                    "predictedRevenue": round(float(baseline), 2),
                }
            )
        return {"forecast": forecast, "model": "baseline"}

    revenue_by_day = defaultdict(float)
    for point in req.history:
        revenue_by_day[point.date] += point.revenue

    sorted_days = sorted(revenue_by_day.keys())
    y = np.array([revenue_by_day[d] for d in sorted_days], dtype=float)
    x = np.arange(len(sorted_days)).reshape(-1, 1)

    model = LinearRegression()
    model.fit(x, y)

    forecast = []
    start = datetime.strptime(sorted_days[-1], "%Y-%m-%d").date()
    for i in range(days):
        idx = len(sorted_days) + i
        value = max(0, float(model.predict(np.array([[idx]]))[0]))
        forecast.append(
            {
                "date": str(start + timedelta(days=i + 1)),
                "predictedRevenue": round(value, 2),
            }
        )

    return {"forecast": forecast, "model": "linear-regression"}


@app.post("/insights")
def insights(req: InsightRequest):
    lines = []

    if not req.clicks:
        return {"insights": ["Not enough click data to generate insights yet."]}

    by_weekday_clicks = defaultdict(int)
    by_weekday_sales = defaultdict(int)

    for c in req.clicks:
        by_weekday_clicks[c.date.strftime("%A")] += 1

    for s in req.sales:
        by_weekday_sales[s.date.strftime("%A")] += 1

    if by_weekday_clicks:
        best_click_day = max(by_weekday_clicks, key=by_weekday_clicks.get)
        lines.append(f"Traffic peaks on {best_click_day}.")

    if by_weekday_sales:
        best_sale_day = max(by_weekday_sales, key=by_weekday_sales.get)
        lines.append(f"Conversions are strongest on {best_sale_day}.")

    total_clicks = len(req.clicks)
    total_sales = len(req.sales)
    conversion_rate = (total_sales / total_clicks) * 100 if total_clicks else 0

    if conversion_rate < 2 and total_clicks > 20:
        lines.append("Low conversion despite high click volume. Review landing page quality.")
    elif conversion_rate > 5:
        lines.append("Healthy conversion trend. Consider scaling top-performing influencers.")

    if req.sales:
        avg_order = mean([s.amount for s in req.sales])
        lines.append(f"Average order value is ${avg_order:.2f}.")

    return {"insights": lines or ["Data received, but no strong trend yet."]}


@app.post("/fraud")
def fraud(req: FraudRequest):
    alerts = []
    if len(req.clicks) < 10:
        return {"alerts": ["Not enough data for fraud analysis."]}

    by_ref_day = defaultdict(int)
    ip_bursts = defaultdict(int)

    for c in req.clicks:
        day = c.date.strftime("%Y-%m-%d")
        code = c.referralCode or "unknown"
        by_ref_day[(code, day)] += 1
        if c.ip:
            ip_bursts[(c.ip, day)] += 1

    for (code, day), count in by_ref_day.items():
        if count > 3 * np.mean([v for (k, d), v in by_ref_day.items() if k == code]):
            alerts.append(f"Unusual click spike for {code} on {day}.")

    for (ip, day), count in ip_bursts.items():
        if count >= 8:
            alerts.append(f"Repeated clicks from IP {ip} on {day}. Potential click farming.")

    if not alerts:
        alerts.append("No abnormal click behavior detected.")

    return {"alerts": alerts}
