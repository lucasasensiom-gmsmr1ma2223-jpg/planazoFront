import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiCreatePlan, apiGetPlan, apiUpdatePlan } from "../api/plans.api";
import ImageUploader from "../components/ImageUploader.jsx";

export default function PlanForm({ mode }) {
  const nav = useNavigate();
  const { id } = useParams();

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Madrid");
  const [category, setCategory] = useState("Gastro");
  const [price, setPrice] = useState(10);
  const [cover, setCover] = useState(null); // {url, publicId}

  useEffect(() => {
    async function load() {
      if (mode !== "edit") return;
      setBusy(true);
      try {
        const res = await apiGetPlan(id);
        const plan = res.plan || res;
        setTitle(plan.title || "");
        setSummary(plan.summary || "");
        setDescription(plan.description || "");
        setCity(plan.city || "Madrid");
        setCategory(plan.category || "Gastro");
        setPrice(plan.price ?? 10);
        if (plan.coverUrl) setCover({ url: plan.coverUrl, publicId: plan.coverPublicId || "" });
      } catch {
        setErr("No se pudo cargar el plan.");
      } finally {
        setBusy(false);
      }
    }
    load();
  }, [mode, id]);

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const payload = {
        title,
        summary,
        description,
        city,
        category,
        price: Number(price),
        coverUrl: cover?.url || "",
        coverPublicId: cover?.publicId || "",
      };

      if (mode === "edit") await apiUpdatePlan(id, payload);
      else await apiCreatePlan(payload);

      nav("/dashboard");
    } catch {
      setErr("Error guardando. Revisa el backend y validaciones.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth">
      <h2>{mode === "edit" ? "Editar plan" : "Crear plan"}</h2>

      <form className="card pad" onSubmit={onSubmit}>
        <label className="label">Título</label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />

        <label className="label">Resumen</label>
        <input className="input" value={summary} onChange={(e) => setSummary(e.target.value)} />

        <label className="label">Descripción</label>
        <textarea className="input" rows="5" value={description} onChange={(e) => setDescription(e.target.value)} />

        <div className="two">
          <div>
            <label className="label">Ciudad</label>
            <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div>
            <label className="label">Categoría</label>
            <input className="input" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
        </div>

        <label className="label">Precio (€)</label>
        <input className="input" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

        <ImageUploader value={cover} onChange={setCover} />

        {err ? <p className="error">{err}</p> : null}

        <button className="btn" disabled={busy}>
          {busy ? "Guardando..." : "Guardar"}
        </button>
      </form>
    </section>
  );
}