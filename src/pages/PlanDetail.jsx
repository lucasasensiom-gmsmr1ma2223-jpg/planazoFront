import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { apiCreateBooking, apiGetPlan } from "../api/plans.api";
import { useAuth } from "../auth/AuthContext.jsx";

export default function PlanDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { isAuthed } = useAuth();

  const q = useQuery({
    queryKey: ["plan", id],
    queryFn: () => apiGetPlan(id),
  });

  const book = useMutation({
    mutationFn: () => apiCreateBooking(id),
    onSuccess: () => nav("/my-bookings"),
  });

  if (q.isLoading) return <Loading text="Cargando detalle..." />;
  if (q.isError) return <ErrorState detail="No se pudo cargar el plan." />;

  const plan = q.data?.plan || q.data;

  return (
    <section className="detail">
      <div className="detail-cover">
        <img
          src={plan.coverUrl || "https://picsum.photos/seed/planazo2/1200/700"}
          alt={plan.title}
        />
      </div>

      <div className="detail-body">
        <h2>{plan.title}</h2>
        <p className="muted">{plan.city} • {plan.category}</p>
        <p>{plan.description}</p>

        <div className="detail-row">
          <span className="pill">Estado: {plan.status}</span>
          <span className="pill">Precio: {plan.price}€</span>
        </div>

        <div className="detail-actions">
          {!isAuthed ? (
            <button className="btn" onClick={() => nav("/login")}>
              Entra para reservar
            </button>
          ) : (
            <button className="btn" disabled={book.isPending} onClick={() => book.mutate()}>
              {book.isPending ? "Reservando..." : "Reservar"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}