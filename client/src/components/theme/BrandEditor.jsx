import { RAINBOW_BRAND } from "../../lib/brand.js";
import { btn } from "../../lib/styles.js";
import BrandMark from "../brand/BrandMark.jsx";
import Wordmark from "../brand/Wordmark.jsx";
import Segmented from "../ui/Segmented.jsx";
import Switch from "../ui/Switch.jsx";
import ColorField from "./ColorField.jsx";
import ColorList from "./ColorList.jsx";

function Field({ label, children }) {
  return (
    <div className="py-1.5">
      <p className="mb-1.5 text-sm">{label}</p>
      {children}
    </div>
  );
}

// The brand colors: the spectrum, the navbar line, the logo's color and the "Nijugen" text color
export default function BrandEditor({ brand, accent, onChange }) {
  const set = (patch) => onChange({ ...brand, ...patch });
  const plain = { colors: [accent, accent], line: false, logo: "accent", wordmark: "text" };
  const logoColor = brand.logoColor ?? accent; // the one-click looks keep your custom logo color

  return (
    <div className="flex flex-col gap-1">
      <div className="mb-1 flex items-center gap-2.5 rounded-lg border border-text/10 bg-text/5 px-4 py-3">
        <BrandMark brand={brand} size={40} />
        <Wordmark brand={brand} className="text-2xl font-semibold tracking-tight" />
      </div>

      <div className="mb-1 flex gap-2">
        <button onClick={() => onChange({ ...RAINBOW_BRAND, logoColor })} className={btn}>Use the rainbow</button>
        <button onClick={() => onChange({ ...plain, logoColor })} className={btn}>Make it plain</button>
      </div>

      <ColorList label="Spectrum" colors={brand.colors} min={2} max={8} onChange={(colors) => set({ colors })} />

      <div className="flex items-center justify-between gap-4 py-1.5 text-sm">
        <span>
          Navbar line
          <span className="block text-xs text-muted">The thin spectrum line along the bottom of the top bar.</span>
        </span>
        <Switch label="Navbar line" checked={brand.line} onChange={(line) => set({ line })} />
      </div>

      <Field label="Logo color">
        <Segmented
          label="Logo color"
          options={[["spectrum", "Spectrum"], ["accent", "Accent"], ["text", "Text"], ["color", "Custom"]]}
          value={brand.logo}
          onChange={(logo) => set({ logo })}
        />
        {brand.logo === "spectrum" && <p className="mt-1.5 text-xs text-muted">The spectrum runs from the top of the logo to the bottom.</p>}
        {brand.logo === "color" && <ColorField label="Logo color" value={logoColor} onChange={(next) => set({ logoColor: next })} />}
      </Field>

      <Field label="Name color">
        <Segmented
          label="Name color"
          options={[["text", "Plain"], ["accent", "Accent"], ["spectrum", "Gradient"], ["letters", "Letters"]]}
          value={brand.wordmark}
          onChange={(wordmark) => set({ wordmark })}
        />
      </Field>
    </div>
  );
}
