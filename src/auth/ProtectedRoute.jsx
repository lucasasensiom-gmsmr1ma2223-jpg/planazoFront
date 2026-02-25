import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import Loading from "../components/Loading.jsx";

export default function ProtectedRoute({ children }) {
  const { isAuthed, booting } = useAuth();
  const loc = useLocation();

  if (booting) return <Loading text="Cargando sesión..." />;
  if (!isAuthed) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;

  return children;
}