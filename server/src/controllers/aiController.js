import axios from "axios";
import Sale from "../models/Sale.js";
import Click from "../models/Click.js";
import { config } from "../config.js";

export async function predictSales(req, res, next) {
  try {
    const days = Number(req.query.days || 7);
    const sales = await Sale.find().sort({ createdAt: 1 });

    const history = sales.map((s) => ({ date: s.createdAt.toISOString().slice(0, 10), revenue: s.amount }));

    const response = await axios.post(`${config.aiServiceUrl}/predict`, { history, days }, { timeout: 5000 });
    res.json(response.data);
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      return res.json({
        forecast: [],
        note: "AI service unavailable. Start ai-service to enable predictions."
      });
    }

    next(error);
  }
}

export async function insights(req, res, next) {
  try {
    const [sales, clicks] = await Promise.all([Sale.find().sort({ createdAt: 1 }), Click.find().sort({ createdAt: 1 })]);

    const payload = {
      sales: sales.map((s) => ({ date: s.createdAt, amount: s.amount, referralCode: s.referralCode })),
      clicks: clicks.map((c) => ({ date: c.createdAt, converted: c.converted, referralCode: c.referralCode }))
    };

    const response = await axios.post(`${config.aiServiceUrl}/insights`, payload, { timeout: 5000 });
    res.json(response.data);
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      return res.json({ insights: ["AI service unavailable. Start ai-service to generate insights."] });
    }

    next(error);
  }
}

export async function fraudAlerts(req, res, next) {
  try {
    const clicks = await Click.find().sort({ createdAt: 1 });
    const payload = { clicks: clicks.map((c) => ({ date: c.createdAt, referralCode: c.referralCode, ip: c.ipAddress })) };
    const response = await axios.post(`${config.aiServiceUrl}/fraud`, payload, { timeout: 5000 });
    res.json(response.data);
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      return res.json({ alerts: ["AI service unavailable. Start ai-service to detect suspicious patterns."] });
    }

    next(error);
  }
}
