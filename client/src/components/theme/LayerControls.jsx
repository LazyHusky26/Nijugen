import { LAYER_FIELDS, SHAPES } from "../../lib/effects/layerFields.js";
import Segmented from "../ui/Segmented.jsx";
import Slider from "../ui/Slider.jsx";
import Switch from "../ui/Switch.jsx";
import ColorList from "./ColorList.jsx";

// All the settings for one layer; which ones show depends on the layer's kind
export default function LayerControls({ layer, onChange }) {
  const set = (patch) => onChange({ ...layer, ...patch });

  return (
    <div className="flex flex-col gap-1">
      {layer.kind === "particles" && <Segmented label="Shape" options={SHAPES} value={layer.shape} onChange={(shape) => set({ shape })} />}
      {layer.kind === "glow" && (
        <Segmented label="Position" options={[["top", "Top"], ["middle", "Middle"], ["bottom", "Bottom"]]} value={layer.anchor ?? "top"} onChange={(anchor) => set({ anchor })} />
      )}
      {layer.kind === "waves" && (
        <Segmented label="Edge" options={[["bottom", "Bottom"], ["top", "Top"]]} value={layer.from} onChange={(from) => set({ from })} />
      )}

      {LAYER_FIELDS[layer.kind].map(([key, label, min, max, step, unit]) => (
        <Slider key={key} label={label} min={min} max={max} step={step} unit={unit} value={layer[key]} onChange={(value) => set({ [key]: value })} />
      ))}

      {layer.kind === "particles" && (
        <div className="flex items-center justify-between gap-4 py-1.5 text-sm">
          <span>
            Glow blend
            <span className="block text-xs text-muted">Brightens where particles overlap. Best on dark themes.</span>
          </span>
          <Switch label="Glow blend" checked={layer.glow} onChange={(glow) => set({ glow })} />
        </div>
      )}

      <ColorList colors={layer.colors} onChange={(colors) => set({ colors })} />
    </div>
  );
}
