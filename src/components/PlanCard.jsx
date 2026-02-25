import { Link } from "react-router-dom";

export default function PlanCard({ plan }) {
  return (
    <article className="card">
      <div className="card-media">
        <img
          src={plan.coverUrl || "https://picsum.photos/seed/planazo/900/600"}
          alt={plan.title}
          loading="lazy"
        />
        <div className="badge">{plan.status?.toUpperCase?.() || "PUBLIC"}</div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{plan.title}</h3>
        <p className="muted">{plan.city} • {plan.category}</p>
        <p className="line-clamp">{plan.summary}</p>

        <div className="card-actions">
          <Link className="btn" to={`/plans/${plan._id}`}>
            Ver detalle
          </Link>
          <span className="price">{plan.price}€</span>
        </div>
      </div>
    </article>
  );
}