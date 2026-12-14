import { useState } from "react";
import { uploadImage } from "../../lib/api.js";
import ColorField from "./ColorField.jsx";

const TYPES = [
  ["solid", "Solid"],
  ["gradient", "Gradient"],
  ["image", "Image"],
];

export default function BackgroundEditor({ background, onChange }) {
  const [error, setError] = useState(null);
  const set = (key, value) => onChange({ ...background, [key]: value });

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { file: name } = await uploadImage(file);
      onChange({ ...background, type: "image", image: name });
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {TYPES.map(([type, label]) => (
          <button
            key={type}
            onClick={() => set("type", type)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm ${background.type === type ? "bg-accent text-white" : "bg-bg"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {background.type === "gradient" && (
        <>
          <ColorField label="From" value={background.from} onChange={(v) => set("from", v)} />
          <ColorField label="To" value={background.to} onChange={(v) => set("to", v)} />
          <label className="flex items-center justify-between gap-3 text-sm">
            Angle ({background.angle}°)
            <input type="range" min="0" max="360" value={background.angle} onChange={(e) => set("angle", Number(e.target.value))} />
          </label>
        </>
      )}

      {background.type === "image" && (
        <>
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleFile} className="text-sm" />
          {background.image && <p className="text-xs text-muted">Using {background.image}</p>}
          <label className="flex items-center justify-between gap-3 text-sm">
            Darken ({background.overlay}%)
            <input type="range" min="0" max="90" value={background.overlay} onChange={(e) => set("overlay", Number(e.target.value))} />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </>
      )}
    </div>
  );
}
