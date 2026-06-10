import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import { Input, Button, GoogleButton, Divider, Alert } from "../components/UI";

export default function Login({ onNavigate }) {
  const { login, loginWithGoogle } = useAuth();

  const [form, setForm]       = useState({ email: "", password: "" });
  const [errors, setErrors]   = useState({});
  const [alert, setAlert]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [gLoading, setGLoading] = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.email)    e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); setAlert(null);
    try {
      await login(form.email, form.password);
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
      await loginWithGoogle();      // redirects — page leaves
    } catch (err) {
      setAlert({ type: "error", message: err.message });
      setGLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
      <GoogleButton onClick={handleGoogle} loading={gLoading} />

      <Divider />

      <Alert type={alert?.type} message={alert?.message} />

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          autoComplete="email"
        />
        <div>
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => onNavigate("forgot-password")}
            style={{
              background: "none", border: "none",
              color: "#d4a853", fontSize: 12, cursor: "pointer",
              marginTop: 6, padding: 0, fontFamily: "inherit",
            }}
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" loading={loading}>Sign In</Button>
      </form>

      <p style={{ textAlign: "center", fontSize: 13, color: "#555", margin: 0 }}>
        Don't have an account?{" "}
        <button
          onClick={() => onNavigate("signup")}
          style={{
            background: "none", border: "none",
            color: "#d4a853", cursor: "pointer",
            fontWeight: 600, fontSize: 13, fontFamily: "inherit",
          }}
        >
          Sign up
        </button>
      </p>
    </AuthLayout>
  );
}