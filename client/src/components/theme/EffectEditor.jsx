import { useState } from "react";
import { Link } from "react-router-dom";
import { EFFECT_LIST, EFFECT_PRESETS, KIND_LABELS, LAYER_DEFAULTS } from "../../lib/effects/presets.js";
import { btn, btnQuiet } from "../../lib/styles.js";
import { usePreferences } from "../../hooks/usePreferences.js";
import Slider from "../ui/Slider.jsx";
import Switch from "../ui/Switch.jsx";
import ColorField from "./ColorField.jsx";
import EffectMakerDialog from "./EffectMakerDialog.jsx";
import EffectTransfer from "./EffectTransfer.jsx";

// Pick a built-in effect, or open the effect maker for your own; 100% on a slider means "as designed"
export default function EffectEditor({ theme, onChange }) {
  const { prefs } = usePreferences();
  const [makerOpen, setMakerOpen] = useState(false);
  const effect = theme.effect;
  const set = (patch) => onChange({ ...effect, ...patch });
  const isBuiltIn = Object.hasOwn(EFFECT_PRESETS, effect.preset);

  function choose(id) {
    if (id !== "custom") return set({ preset: id });
    // Custom needs at least one layer, so start with a simple one
    set({ preset: id, layers: effect.layers.length ? effect.layers : [LAYER_DEFAULTS.particles] });
    setMakerOpen(true);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        {EFFECT_LIST.map(([id, label]) => (
          <button
            key={id}
            onClick={() => choose(id)}
            aria-pressed={effect.preset === id}
            className={`rounded-lg border px-3 py-2 text-left text-sm transition active:translate-y-px ${
              effect.preset === id ? "border-accent bg-surface" : "border-text/15 hover:border-text/40"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {effect.preset !== "none" && (
        <>
          <div className="flex items-center justify-between gap-4 py-1.5 text-sm">
            <span>
              Show over page content
              <span className="block text-xs text-muted">Draws on top of images and cards instead of behind them.</span>
            </span>
            <Switch label="Show over page content" checked={effect.overlay} onChange={(overlay) => set({ overlay })} />
          </div>

          <div>
            <Slider label="Amount" unit="%" min={10} max={200} value={effect.amount} onChange={(amount) => set({ amount })} />
            <Slider label="Speed" unit="%" min={10} max={200} value={effect.speed} onChange={(speed) => set({ speed })} />
            <Slider label="Size" unit="%" min={10} max={200} value={effect.size} onChange={(size) => set({ size })} />
          </div>

          {effect.color ? (
            <>
              <ColorField label="Color for every layer" value={effect.color} onChange={(color) => set({ color })} />
              <button onClick={() => set({ color: null })} className={`${btnQuiet} self-start`}>Use each layer's own colors</button>
            </>
          ) : (
            <button onClick={() => set({ color: "#ffffff" })} className={`${btn} self-start`}>Use one color for everything</button>
          )}

          {isBuiltIn && (
            <button
              onClick={() => {
                set({ preset: "custom", layers: EFFECT_PRESETS[effect.preset].layers });
                setMakerOpen(true);
              }}
              className={`${btn} self-start`}
            >
              Customize in the effect maker
            </button>
          )}

          {effect.preset === "custom" && (
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-text/15 px-3 py-2.5">
              <p className="min-w-0 flex-1 text-sm">
                {effect.layers.length} {effect.layers.length === 1 ? "layer" : "layers"}
                <span className="block truncate text-xs text-muted">{effect.layers.map((l) => KIND_LABELS[l.kind]).join(" · ")}</span>
              </p>
              <button onClick={() => setMakerOpen(true)} className={btn}>Open effect maker</button>
            </div>
          )}

          {!prefs.effects && (
            <p className="text-xs text-muted">
              Effects are turned off in <Link to="/settings" className="underline hover:text-text">Settings</Link>, so they won't show on the site.
            </p>
          )}
        </>
      )}

      <div className="mt-1">
        <EffectTransfer effect={effect} onImport={(imported) => onChange(imported)} />
      </div>

      {makerOpen && <EffectMakerDialog theme={theme} onChange={onChange} onClose={() => setMakerOpen(false)} />}
    </div>
  );
}
