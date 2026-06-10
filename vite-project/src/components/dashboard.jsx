import { useAuth } from "../context/AuthContext";

export default function Dashboard({ onNavigate }) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onNavigate("login");
  };

  const initials = user?.full_name
    ? user.full_name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      fontFamily: "'DM Sans', sans-serif",
      color: "#f0ece4",
    }}>
      {/* Header */}
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 48px",
        background: "rgba(10,10,10,0.92)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #1e1e1e",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <a href="/" style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 22, letterSpacing: 2,
          color: "#d4a853", textDecoration: "none",
        }}>
          DopeForChristCollection
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 13, color: "#888" }}>{user?.email}</span>
          <button
            onClick={handleLogout}
            style={{
              background: "transparent", border: "1px solid #2a2a2a",
              color: "#888", borderRadius: 4, padding: "8px 16px",
              fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase",
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="#d4a853"; e.currentTarget.style.color="#d4a853"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="#2a2a2a"; e.currentTarget.style.color="#888"; }}
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Content */}
      <main style={{ padding: "64px 48px", maxWidth: 900, margin: "0 auto" }}>
        {/* Welcome card */}
        <div style={{
          background: "#111", border: "1px solid #1e1e1e",
          borderRadius: 12, padding: "36px 32px",
          marginBottom: 28,
          display: "flex", alignItems: "center", gap: 24,
        }}>
          {/* Avatar */}
          {user?.avatar && user.provider === "google" ? (
            <img
              src={user.avatar}
              alt={user.full_name}
              style={{ width: 72, height: 72, borderRadius: "50%", border: "2px solid #d4a853", flexShrink: 0 }}
            />
          ) : (
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "#d4a853", color: "#0a0a0a",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 28, letterSpacing: 2, flexShrink: 0,
            }}>
              {initials}
            </div>
          )}

          <div>
            <div style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#d4a853", marginBottom: 6 }}>
              Welcome back
            </div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 40, letterSpacing: 2, color: "#f0ece4", margin: 0,
            }}>
              {user?.full_name || "Believer"}
            </h1>
            <p style={{ fontSize: 13, color: "#555", marginTop: 4 }}>
              Signed in via {user?.provider === "google" ? "Google" : "Email"} · {user?.email}
            </p>
          </div>
        </div>

        {/* Info cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { icon: "✝", title: "Faith First",    desc: "Your account is active and blessed." },
            { icon: "🛡", title: "JWT Secured",   desc: "Access + refresh tokens protect every request." },
            { icon: "🔗", title: "Google OAuth",  desc: user?.provider === "google" ? "Signed in via Google." : "Link your Google account in settings." },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{
              background: "#111", border: "1px solid #1e1e1e",
              borderRadius: 10, padding: "22px 20px",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#d4a853"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}
            >
              <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#f0ece4", marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Token debug */}
        <div style={{
          marginTop: 28,
          background: "#0d0d0d", border: "1px solid #1e1e1e",
          borderRadius: 10, padding: "20px 22px",
        }}>
          <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#444", marginBottom: 10 }}>
            🛠 Dev — Stored Tokens
          </div>
          <code style={{
            fontSize: 11, color: "#555",
            wordBreak: "break-all", lineHeight: 1.8,
            display: "block",
          }}>
            <span style={{ color: "#d4a853" }}>access_token:</span>{" "}
            {localStorage.getItem("access_token")?.slice(0, 60)}…
            <br />
            <span style={{ color: "#d4a853" }}>refresh_token:</span>{" "}
            {localStorage.getItem("refresh_token")?.slice(0, 60)}…
          </code>
        </div>
      </main>
    </div>
  );
}