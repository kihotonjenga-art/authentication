import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import { Input, Button, Alert } from "../components/UI";

export default function ForgotPassword({ onNavigate }) {
  const { forgotPassword } = useAuth();

  const [email, setEmail]     = useState("");
  const [error, setError]     = useState("");
  const [alert, setAlert]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [devToken, setDevToken] = useState(null);

  const validate = () => {
    if (!email)                        { setError("Email is required"); return false; }
    if (!/\S+@\S+\.\S+/.test(email))   { setError("Enter a valid email"); return false; }
    setError("");
    return true;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); setAlert(null);
    try {
      const data = await forgotPassword(email);
      setSent(true);
      if (data.dev_token) setDevToken(data.dev_token);   // dev only
    } catch (err) {
      setAlert({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset Password" subtitle="Forgot your password?">
      {!sent ? (
        <>
          <p style={{ fontSize: 14, color: "#888", lineHeight: 1.7, margin: 0 }}>
            Enter your email and we'll send you a link to reset your password.
          </p>

          <Alert type={alert?.type} message={alert?.message} />

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              error={error}
              autoComplete="email"
            />
            <Button type="submit" loading={loading}>Send Reset Link</Button>
          </form>
        </>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Alert type="success" message={`A reset link has been sent to ${email}. Check your inbox.`} />

          {devToken && (
            <div style={{
              background: "#0a1a0a", border: "1px solid #14532d",
              borderRadius: 6, padding: 14,
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              <p style={{ fontSize: 11, color: "#4ade80", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" }}>
                🛠 Dev Mode — Reset Token
              </p>
              <code style={{
                fontSize: 11, color: "#86efac", wordBreak: "break-all",
                background: "#0f1f0f", padding: "8px 10px", borderRadius: 4,
              }}>
                {devToken}
              </code>
              <Button
                variant="ghost"
                style={{ fontSize: 10 }}
                onClick={() => onNavigate("reset-password", { token: devToken })}
              >
                Go to Reset Page →
              </Button>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => onNavigate("login")}
        style={{
          background: "none", border: "none",
          color: "#888", fontSize: 13, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
          fontFamily: "inherit", padding: 0,
        }}
      >
        ← Back to login
      </button>
    </AuthLayout>
  );
}
