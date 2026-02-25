import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiListPlans } from "../api/plans.api";
import PlanCard from "../components/PlanCard.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Home() {
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  const params = useMemo(() => {
    const p = { page: 1, limit: 12, sort };
    if (city.trim()) p.city = city.trim();
    if (category.trim()) p.category = category.trim();
    return p;
  }, [city, category, sort]);

  const q = useQuery({
    queryKey: ["plans", params],
    queryFn: () => apiListPlans(params),
  });

  if (q.isLoading) return <Loading text="Cargando planes..." />;
  if (q.isError) return <ErrorState detail="Revisa que el backend esté levantado y VITE_API_URL sea correcto." />;

  const items = q.data?.items || q.data?.plans || [];
  if (!items.length) return <EmptyState detail="Prueba quitando filtros o crea tu primer plan en el dashboard." />;

  return (
    <section>
      <div className="hero">
        <h1>Encuentra un plan que te apetezca hoy</h1>
        <p className="muted">
          Planazo es un MVP para publicar experiencias con reservas y estados.
        </p>
      </div>

      <div className="filters">
        <input
          className="input"
          placeholder="Filtrar por ciudad (ej: Madrid)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          className="input"
          placeholder="Filtrar por categoría (ej: Gastro, Música...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Más recientes</option>
          <option value="priceAsc">Precio: menor → mayor</option>
          <option value="priceDesc">Precio: mayor → menor</option>
          <option value="popular">Más populares</option>
        </select>
      </div>

      <div className="grid">
        {items.map((p) => (
          <PlanCard key={p._id} plan={p} />
        ))}
      </div>
    </section>
  );
}