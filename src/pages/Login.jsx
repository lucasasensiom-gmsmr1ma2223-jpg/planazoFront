import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      await login(email, password);
      nav(from, { replace: true });
    } catch {
      setErr("Credenciales incorrectas o servidor caído.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth">
      <h2>Entrar</h2>
      <form className="card pad" onSubmit={onSubmit}>
        <label className="label">Email</label>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="label">Contraseña</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {err ? <p className="error">{err}</p> : null}

        <button className="btn" disabled={busy}>
          {busy ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </section>
  );
}