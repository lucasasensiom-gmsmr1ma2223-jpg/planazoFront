import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setMsg("");
    setBusy(true);
    try {
      const res = await register(name, email, password);
      // Si tu backend manda verificación por email:
      setMsg(res?.message || "Cuenta creada. Revisa tu email si hay verificación.");
      nav("/login");
    } catch {
      setErr("No se pudo registrar. Email ya usado o servidor caído.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth">
      <h2>Crear cuenta</h2>

      <form className="card pad" onSubmit={onSubmit}>
        <label className="label">Nombre</label>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} />

        <label className="label">Email</label>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="label">Contraseña</label>
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {msg ? <p className="ok">{msg}</p> : null}
        {err ? <p className="error">{err}</p> : null}

        <button className="btn" disabled={busy}>
          {busy ? "Creando..." : "Crear cuenta"}
        </button>
      </form>
    </section>
  );
}