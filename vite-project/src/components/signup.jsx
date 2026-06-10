import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import { Input, Button, GoogleButton, Divider, Alert } from "../components/UI";

export default function SignUp({ onNavigate }) {
  const { signup, loginWithGoogle } = useAuth();

  const [form, setForm]       = useState({ fullName: "", email: "", password: "", confirm: "" });
  const [errors, setErrors]   = useState({});
  const [alert, setAlert]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [gLoading, setGLoading] = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.fullName.trim())   e.fullName = "Full name is required";
    if (!form.email)              e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password)           e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return !Object.keys(e).length;
  };

  // Password strength
  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8)          s++;
    if (/[A-Z]/.test(p))        s++;
    if (/[0-9]/.test(p))        s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", "#e74c3c", "#f39c12", "#f1c40f", "#2ecc71"];

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); setAlert(null);
    try {
      await signup(form.email, form.password, form.fullName);
      onNavigate("dashboard");
    } catch (err) {
      setAlert({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGLoading(true); setAlert(null);
    try {
      await loginWithGoogle();
    } catch (err) {
      setAlert({ type: "error", message: err.message });
      setGLoading(false);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join the collection">
      <GoogleButton onClick={handleGoogle} loading={gLoading} />

      <Divider />

      <Alert type={alert?.type} message={alert?.message} />

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Input
          label="Full Name"
          type="text"
          placeholder="Your Name"
          value={form.fullName}
          onChange={set("fullName")}
          error={errors.fullName}
          autoComplete="name"
        />
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          autoComplete="email"
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Input
            label="Password"
            type="password"
            placeholder="Min. 8 characters"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
            autoComplete="new-password"
          />
          {form.password && (
            <div>
              <div style={{ display: "flex", gap: 4 }}>
                {[1, 2, 3, 4].map(i => (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 2,
                    background: i <= strength ? strengthColor[strength] : "#2a2a2a",
                    transition: "background 0.3s",
                  }} />
                ))}
              </div>
              <span style={{ fontSize: 11, color: strengthColor[strength], marginTop: 4, display: "block" }}>
                {strengthLabel[strength]}
              </span>
            </div>
          )}
        </div>
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Re-enter password"
          value={form.confirm}
          onChange={set("confirm")}
          error={errors.confirm}
          autoComplete="new-password"
        />

        <Button type="submit" loading={loading}>Create Account</Button>
      </form>

      <p style={{ textAlign: "center", fontSize: 13, color: "#555", margin: 0 }}>
        Already have an account?{" "}
        <button
          onClick={() => onNavigate("login")}
          style={{
            background: "none", border: "none",
            color: "#d4a853", cursor: "pointer",
            fontWeight: 600, fontSize: 13, fontFamily: "inherit",
          }}
        >
          Sign in
        </button>
      </p>
    </AuthLayout>
  );
}