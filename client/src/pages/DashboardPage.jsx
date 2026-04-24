import { useEffect, useMemo, useState } from "react";
import AIPanel from "../components/AIPanel";
import ChartsPanel from "../components/ChartsPanel";
import PaymentsTable from "../components/PaymentsTable";
import StatsCards from "../components/StatsCards";
import {
  csvExportUrl,
  getFraudAlerts,
  getInsights,
  getMyInfluencerProfile,
  getOverview,
  getPayments,
  getPrediction,
  pdfExportUrl,
  updatePaymentStatus
} from "../services/api";

export default function DashboardPage() {
  const user = useMemo(() => JSON.parse(localStorage.getItem("user") || "{}"), []);
  const [overview, setOverview] = useState(null);
  const [payments, setPayments] = useState([]);
  const [profile, setProfile] = useState(null);
  const [prediction, setPrediction] = useState({ forecast: [] });
  const [insights, setInsights] = useState({ insights: [] });
  const [alerts, setAlerts] = useState({ alerts: [] });

  async function loadAll() {
    const requests = [getOverview(), getPayments()];

    if (user.role === "admin" || user.role === "finance") {
      requests.push(getPrediction(7), getInsights(), getFraudAlerts());
    }

    if (user.role === "influencer") {
      requests.push(getMyInfluencerProfile());
    }

    const results = await Promise.all(requests);
    const [overviewData, paymentData, ...extras] = results;

    setOverview(overviewData);
    setPayments(paymentData);

    if (user.role === "admin" || user.role === "finance") {
      const [predictionData, insightData, alertData] = extras;
      setPrediction(predictionData);
      setInsights(insightData);
      setAlerts(alertData);
      return;
    }

    const [myProfile] = extras;
    setProfile(myProfile);
  }

  useEffect(() => {
    loadAll().catch((error) => {
      console.error(error);
      if (error?.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
      }
    });
  }, []);

  async function onStatusChange(paymentId, status) {
    await updatePaymentStatus(paymentId, status);
    const paymentData = await getPayments();
    setPayments(paymentData);
  }

  async function refreshPrediction(days) {
    const next = await getPrediction(days);
    setPrediction(next);
  }

  function logout() {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Influencer ROI Command Center</p>
          <h1>Hi {user.name || "there"}, monitor performance in real time</h1>
        </div>
        <div className="top-actions">
          {(user.role === "admin" || user.role === "finance") && (
            <>
              <a href={csvExportUrl()} target="_blank" rel="noreferrer" className="tiny-btn">
                Export CSV
              </a>
              <a href={pdfExportUrl()} target="_blank" rel="noreferrer" className="tiny-btn ghost">
                Export PDF
              </a>
            </>
          )}
          <button className="tiny-btn danger" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {user.role === "influencer" && profile && (
        <section className="panel referral">
          <h3>Your Affiliate Link</h3>
          <p>
            https://yourbrand.com/product?ref={profile.referralCode}
          </p>
        </section>
      )}

      <StatsCards totals={overview?.totals || {}} />
      <ChartsPanel overview={overview || {}} />
      {(user.role === "admin" || user.role === "finance") && (
        <AIPanel prediction={prediction} insights={insights} alerts={alerts} onRefresh={refreshPrediction} />
      )}
      <PaymentsTable payments={payments} role={user.role} onStatusChange={onStatusChange} />
    </div>
  );
}
