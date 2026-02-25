export default function Loading({ text = "Cargando..." }) {
  return (
    <div className="state">
      <div className="spinner" />
      <p className="muted">{text}</p>
    </div>
  );
}