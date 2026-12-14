import { useState } from "react";
import { KIND_LABELS, LAYER_DEFAULTS, MAX_LAYERS } from "../../lib/effects/presets.js";
import { btn, btnQuiet } from "../../lib/styles.js";
import LayerControls from "./LayerControls.jsx";

// The layers of a custom effect: open one to edit it, add up to three, remove any (but the last)
export default function LayerList({ layers, onChange }) {
  const [open, setOpen] = useState(0);

  const update = (index, layer) => onChange(layers.map((l, i) => (i === index ? layer : l)));
  const remove = (index) => {
    onChange(layers.filter((_, i) => i !== index));
    setOpen(0);
  };
  const add = (kind) => {
    onChange([...layers, LAYER_DEFAULTS[kind]]);
    setOpen(layers.length);
  };

  return (
    <div className="mt-2 flex flex-col gap-2">
      <h4 className="text-sm font-semibold">Layers</h4>

      {layers.map((layer, i) => (
        <div key={i} className="rounded-lg border border-text/15">
          <div className="flex items-center">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="flex-1 px-3 py-2 text-left text-sm transition hover:text-accent"
            >
              {i + 1}. {KIND_LABELS[layer.kind]}
            </button>
            <button onClick={() => remove(i)} disabled={layers.length === 1} aria-label={`Remove layer ${i + 1}`} className={`${btnQuiet} mr-1`}>
              Remove
            </button>
          </div>
          {open === i && (
            <div className="nj-enter border-t border-text/10 px-3 py-3">
              <LayerControls layer={layer} onChange={(next) => update(i, next)} />
            </div>
          )}
        </div>
      ))}

      {layers.length < MAX_LAYERS && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(KIND_LABELS).map(([kind, label]) => (
            <button key={kind} onClick={() => add(kind)} className={btn}>+ {label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
