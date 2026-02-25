import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Navbar() {
  const { isAuthed, user, logout } = useAuth();
  const navigate = useNavigate();

  function onLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          Planazo
        </Link>

        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Explorar
          </NavLink>

          {isAuthed ? (
            <>
              <NavLink to="/my-bookings" className={({ isActive }) => (isActive ? "active" : "")}>
                Mis reservas
              </NavLink>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
                Dashboard
              </NavLink>
              <button className="btn ghost" onClick={onLogout}>
                Salir
              </button>
              <span className="pill">{user?.name || "Usuario"}</span>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
                Entrar
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? "active" : "")}>
                Crear cuenta
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}