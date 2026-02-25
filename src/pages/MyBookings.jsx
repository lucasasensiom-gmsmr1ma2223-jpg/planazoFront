import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { apiCancelBooking, apiMyBookings } from "../api/plans.api";

export default function MyBookings() {
  const qc = useQueryClient();

  const q = useQuery({
    queryKey: ["my-bookings"],
    queryFn: apiMyBookings,
  });

  const cancel = useMutation({
    mutationFn: (id) => apiCancelBooking(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my-bookings"] }),
  });

  if (q.isLoading) return <Loading text="Cargando reservas..." />;
  if (q.isError) return <ErrorState detail="No se pudieron cargar tus reservas." />;

  const items = q.data?.items || q.data?.bookings || [];
  if (!items.length) return <EmptyState detail="Aún no has reservado ningún plan." />;

  return (
    <section>
      <div className="hero">
        <h1>Mis reservas</h1>
        <p className="muted">Aquí se ve el workflow de estados (pending/confirmed/cancelled...).</p>
      </div>

      <div className="stack">
        {items.map((b) => (
          <div className="card pad" key={b._id}>
            <div className="row between">
              <div>
                <h3>{b.planTitle || b.plan?.title || "Plan"}</h3>
                <p className="muted">Estado: <b>{b.status}</b></p>
              </div>

              <button
                className="btn ghost"
                disabled={cancel.isPending || b.status === "cancelled"}
                onClick={() => cancel.mutate(b._id)}
              >
                {b.status === "cancelled" ? "Cancelada" : "Cancelar"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}