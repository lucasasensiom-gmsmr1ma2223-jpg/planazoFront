import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <section>
      <div className="hero">
        <h1>Dashboard</h1>
        <p className="muted">Gestiona tus planes y tu workflow.</p>
      </div>

      <div className="card pad">
        <p><b>Usuario:</b> {user?.name || "—"}</p>
        <p className="muted">Aquí luego mostraremos “mis planes” cuando hagamos el backend.</p>

        <div className="row">
          <Link className="btn" to="/dashboard/plans/new">Crear plan</Link>
          <Link className="btn ghost" to="/my-bookings">Ver mis reservas</Link>
        </div>
      </div>
    </section>
  );
}