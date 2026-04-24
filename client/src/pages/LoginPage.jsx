import { useMemo, useState } from "react";
import { login, signup } from "../services/api";

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "admin" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const title = useMemo(() => {
    return mode === "login" ? "Welcome Back" : "Create Account";
  }, [mode]);

  async function submit(event) {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");

      const data =
        mode === "login"
          ? await login({ email: form.email, password: form.password })
          : await signup(form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.message || "Unable to continue. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      <div className="noise-bg" />
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Influencer Affiliate Platform</p>
        <h1>{title}</h1>

        {mode === "signup" && (
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Brand Owner"
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="you@brand.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="********"
            required
          />
        </label>

        {mode === "signup" && (
          <label>
            Role
            <select value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}>
              <option value="admin">Admin (Brand)</option>
              <option value="influencer">Influencer</option>
              <option value="finance">Finance Team</option>
            </select>
          </label>
        )}

        {error && <p className="error-text">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : mode === "login" ? "Login" : "Create Account"}
        </button>

        <p className="switch-text">
          {mode === "login" ? "Need an account?" : "Already have an account?"}
          <span onClick={() => setMode((prev) => (prev === "login" ? "signup" : "login"))}>
            {mode === "login" ? " Sign up" : " Log in"}
          </span>
        </p>
      </form>
    </div>
  );
}
