import { useState } from "react";
import { apiUploadImage } from "../api/media.api";

export default function ImageUploader({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErr("");
    setBusy(true);
    try {
      const res = await apiUploadImage(file);
      // res: { url, publicId }
      onChange(res);
    } catch (error) {
      setErr("No se pudo subir la imagen.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="uploader">
      <label className="label">Portada</label>

      <div className="uploader-row">
        <input type="file" accept="image/*" onChange={handleFile} />
        {busy ? <span className="pill">Subiendo...</span> : null}
      </div>

      {err ? <p className="error">{err}</p> : null}

      {value?.url ? (
        <div className="preview">
          <img src={value.url} alt="preview" />
        </div>
      ) : null}
    </div>
  );
}