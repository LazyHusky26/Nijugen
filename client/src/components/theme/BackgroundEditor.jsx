import { useState } from "react";
import { uploadImage } from "../../lib/api.js";
import { btn, btnQuiet } from "../../lib/styles.js";
import Segmented from "../ui/Segmented.jsx";
import Slider from "../ui/Slider.jsx";
import ColorField from "./ColorField.jsx";

const TYPES = [["solid", "Solid"], ["gradient", "Gradient"], ["image", "Image"]];
const POSITIONS = [["center", "Center"], ["top", "Top"], ["bottom", "Bottom"]];

export default function BackgroundEditor({ background, onChange }) {
  const [error, setError] = useState(null);
  const set = (key, value) => onChange({ ...background, [key]: value });

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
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
    <div className="flex flex-col gap-2">
      <Segmented label="Background type" options={TYPES} value={background.type} onChange={(v) => set("type", v)} />

      {background.type === "gradient" && (
        <div className="mt-2">
          <ColorField label="From" value={background.from} onChange={(v) => set("from", v)} />
          <ColorField label="To" value={background.to} onChange={(v) => set("to", v)} />
          <Slider label="Angle" unit="°" value={background.angle} min={0} max={360} onChange={(v) => set("angle", v)} />
        </div>
      )}

      {background.type === "image" && (
        <div className="mt-2 flex flex-col gap-2">
          {background.image && (
            <img src={`/api/uploads/${background.image}`} alt="" className="h-24 w-full rounded-lg object-cover" />
          )}
          <div className="flex gap-2">
            <label className={`${btn} cursor-pointer`}>
              {background.image ? "Replace image" : "Choose image"}
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleFile} className="hidden" />
            </label>
            {background.image && (
              <button onClick={() => set("image", null)} className={btnQuiet}>Remove</button>
            )}
          </div>
          {!background.image && <p className="text-xs text-muted">PNG, JPG, WebP or GIF, up to 8 MB.</p>}
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Slider label="Darken" unit="%" value={background.overlay} min={0} max={90} onChange={(v) => set("overlay", v)} />
          <Slider label="Blur" unit="px" value={background.blur} min={0} max={20} onChange={(v) => set("blur", v)} />
          <Segmented label="Image position" options={POSITIONS} value={background.position} onChange={(v) => set("position", v)} />
        </div>
      )}
    </div>
  );
}
