import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback({ onNavigate }) {
  const { handleGoogleCallback } = useAuth();
  const [error, setError]        = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code   = params.get("code");
    const err    = params.get("error");

    if (err) {
      setError("Google sign-in was cancelled or failed.");
      return;
    }

    if (!code) {
      setError("No authorization code received.");
      return;
    }

    handleGoogleCallback(code)
      .then(() => onNavigate("dashboard"))
      .catch(e  => setError(e.message));
  }, []);

  if (error) {
    return (
      <div style={{
        minHeight: "100vh", background: "#0a0a0a",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 16, fontFamily: "'DM Sans', sans-serif", color: "#f0ece4",
      }}>
        <div style={{ color: "#e74c3c", fontSize: 14 }}>⚠ {error}</div>
        <button
          onClick={() => onNavigate("login")}
          style={{
            background: "#d4a853", color: "#0a0a0a",
            border: "none", padding: "10px 24px",
            borderRadius: 4, cursor: "pointer",
            fontWeight: 700, fontSize: 12, letterSpacing: "1.5px",
          }}
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 16, fontFamily: "'DM Sans', sans-serif", color: "#f0ece4",
    }}>
      <div style={{
        width: 40, height: 40,
        border: "3px solid #1e1e1e",
        borderTop: "3px solid #d4a853",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }} />
      <p style={{ color: "#888", fontSize: 13, letterSpacing: "1px" }}>
        Completing sign-in…
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}