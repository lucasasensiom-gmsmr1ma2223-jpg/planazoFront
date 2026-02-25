export default function ErrorState({ title = "Algo salió mal", detail = "" }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      {detail ? <p className="muted">{detail}</p> : null}
    </div>
  );
}