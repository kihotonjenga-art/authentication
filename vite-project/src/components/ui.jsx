// ── Reusable UI primitives ────────────────────────────────────────────────────

export function Input({ label, error, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label style={{
          fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase",
          color: error ? "#e74c3c" : "#888",
        }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          width: "100%",
          padding: "12px 14px",
          background: "#161616",
          border: `1px solid ${error ? "#e74c3c" : "#2a2a2a"}`,
          borderRadius: 6,
          color: "#f0ece4",
          fontSize: 14,
          fontFamily: "inherit",
          outline: "none",
          transition: "border-color 0.2s",
          ...props.style,
        }}
        onFocus={e => { e.target.style.borderColor = error ? "#e74c3c" : "#d4a853"; }}
        onBlur={e  => { e.target.style.borderColor = error ? "#e74c3c" : "#2a2a2a"; }}
      />
      {error && (
        <span style={{ fontSize: 12, color: "#e74c3c" }}>{error}</span>
      )}
    </div>
  );
}

export function Button({ children, loading, variant = "primary", ...props }) {
  const styles = {
    primary: {
      background: loading ? "#a07830" : "#d4a853",
      color: "#0a0a0a",
      border: "none",
    },
    ghost: {
      background: "transparent",
      color: "#d4a853",
      border: "1px solid #d4a853",
    },
    danger: {
      background: "transparent",
      color: "#e74c3c",
      border: "1px solid #e74c3c",
    },
  };

  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      style={{
        width: "100%",
        padding: "13px",
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "2px",
        textTransform: "uppercase",
        cursor: loading ? "not-allowed" : "pointer",
        transition: "all 0.2s",
        fontFamily: "inherit",
        ...styles[variant],
        ...props.style,
      }}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}

export function GoogleButton({ onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        width: "100%",
        padding: "12px",
        background: "#1a1a1a",
        border: "1px solid #2a2a2a",
        borderRadius: 4,
        color: "#f0ece4",
        fontSize: 13,
        fontWeight: 600,
        cursor: loading ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        transition: "border-color 0.2s, background 0.2s",
        fontFamily: "inherit",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#d4a853"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; }}
    >
      {/* Google "G" SVG */}
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
        <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
        <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/>
        <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/>
      </svg>
      {loading ? "Redirecting…" : "Continue with Google"}
    </button>
  );
}

export function Divider({ text = "or" }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      margin: "4px 0",
    }}>
      <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
      <span style={{ fontSize: 11, color: "#444", letterSpacing: "1px", textTransform: "uppercase" }}>{text}</span>
      <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
    </div>
  );
}

export function Alert({ type = "error", message }) {
  if (!message) return null;
  const colors = {
    error:   { bg: "#2a0a0a", border: "#7f1d1d", text: "#f87171" },
    success: { bg: "#0a2a0a", border: "#14532d", text: "#4ade80" },
    info:    { bg: "#0a1a2a", border: "#1e3a5f", text: "#60a5fa" },
  };
  const c = colors[type];
  return (
    <div style={{
      padding: "11px 14px",
      background: c.bg,
      border: `1px solid ${c.border}`,
      borderRadius: 6,
      color: c.text,
      fontSize: 13,
      lineHeight: 1.5,
    }}>
      {message}
    </div>
  );
}