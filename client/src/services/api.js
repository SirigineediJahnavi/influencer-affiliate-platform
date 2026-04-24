import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "bypass-tunnel-reminder": "true"
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function login(payload) {
  const { data } = await api.post("/auth/login", payload);
  return data;
}

export async function signup(payload) {
  const { data } = await api.post("/auth/signup", payload);
  return data;
}

export async function getOverview() {
  const { data } = await api.get("/analytics/overview");
  return data;
}

export async function getPayments() {
  const { data } = await api.get("/payments");
  return data;
}

export async function updatePaymentStatus(paymentId, status) {
  const { data } = await api.patch(`/payments/${paymentId}/status`, { status });
  return data;
}

export async function getTopInfluencers() {
  const { data } = await api.get("/influencers/top");
  return data;
}

export async function getMyInfluencerProfile() {
  const { data } = await api.get("/influencers/me");
  return data;
}

export async function getPrediction(days = 7) {
  const { data } = await api.get(`/ai/predict?days=${days}`);
  return data;
}

export async function getInsights() {
  const { data } = await api.get("/ai/insights");
  return data;
}

export async function getFraudAlerts() {
  const { data } = await api.get("/ai/fraud");
  return data;
}

export function csvExportUrl() {
  return `${api.defaults.baseURL}/analytics/export/csv`;
}

export function pdfExportUrl() {
  return `${api.defaults.baseURL}/analytics/export/pdf`;
}
