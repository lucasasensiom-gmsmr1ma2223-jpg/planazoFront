export default function EmptyState({ title = "No hay resultados", detail = "" }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      {detail ? <p className="muted">{detail}</p> : null}
    </div>
  );
}