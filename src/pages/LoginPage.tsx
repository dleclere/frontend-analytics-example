import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store";
import { login } from "../store/slices/auth-slice";
import { AuthEvents } from "../analytics/domain-events";
import { useAnalytics } from "../hooks/useAnalytics";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { trackEvent } = useAnalytics();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      trackEvent(AuthEvents.loginFailure("missing_credentials"));
      return;
    }

    // Simulate login – in a real app this would be an API call
    dispatch(
      login({
        id: "user-001",
        email,
        name: email.split("@")[0],
      })
    );

    navigate("/products");
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h1 style={{ margin: "0 0 8px" }}>Login</h1>
        <p style={{ color: "#666", margin: "0 0 24px" }}>
          Sign in to track your orders and earn rewards.
        </p>

        <label style={styles.label}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          placeholder="you@example.com"
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          placeholder="password"
        />

        <button type="submit" style={styles.btn}>
          Sign In
        </button>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: "#888" }}>
          Demo – use any email/password to sign in.
        </p>
      </form>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "calc(100vh - 56px)",
    background: "#f5f5f5",
  },
  form: {
    background: "#fff",
    padding: 32,
    borderRadius: 8,
    width: 380,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  label: { fontSize: 13, fontWeight: 600, marginBottom: 4, display: "block" },
  input: {
    display: "block",
    width: "100%",
    padding: 12,
    marginBottom: 16,
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 14,
    boxSizing: "border-box",
  },
  btn: {
    width: "100%",
    padding: 14,
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
  },
};

export default LoginPage;
