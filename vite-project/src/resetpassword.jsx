import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";
import { Input, Button, Alert } from "../components/UI";

export default function ResetPassword({ onNavigate, token: initialToken }) {
  const { resetPassword } = useAuth();

  const [form, setForm]       = useState({ token: initialToken || "", password: "", confirm: "" });
  const [errors, setErrors]   = useState({});
  const [alert, setAlert]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.token)              e.token    = "Reset token is required";
    if (!form.password)           e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); setAlert(null);
    try {
      await resetPassword(form.token, form.password);
      setDone(true);
    } catch (err) {
      setAlert({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="New Password" subtitle="Almost there">
      {!done ? (
        <>
          <Alert type={alert?.type} message={alert?.message} />

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {!initialToken && (
              <Input
                label="Reset Token"
                type="text"
                placeholder="Paste your reset token"
                value={form.token}
                onChange={set("token")}
                error={errors.token}
              />
            )}
            <Input
              label="New Password"
              type="password"
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={set("password")}
              error={errors.password}
              autoComplete="new-password"
            />
            <Input
              label="Confirm New Password"
              type="password"
              placeholder="Re-enter password"
              value={form.confirm}
              onChange={set("confirm")}
              error={errors.confirm}
              autoComplete="new-password"
            />
            <Button type="submit" loading={loading}>Reset Password</Button>
          </form>
        </>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Alert type="success" message="Your password has been reset successfully!" />
          <Button onClick={() => onNavigate("login")}>Sign In Now</Button>
        </div>
      )}
    </AuthLayout>
  );
}