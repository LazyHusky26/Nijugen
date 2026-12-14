import { FONT_STACKS } from "../../lib/theme.js";
import ColorField from "./ColorField.jsx";
import BackgroundEditor from "./BackgroundEditor.jsx";

const COLOR_LABELS = {
  bg: "Background",
  surface: "Cards & inputs",
  text: "Text",
  muted: "Muted text",
  accent: "Accent",
};

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl bg-surface p-4">
      <h3 className="font-semibold">{title}</h3>
      {children}
    </section>
  );
}

export default function VisualEditor({ theme, onChange }) {
  return (
    <div className="flex flex-col gap-4">
      <Section title="Colors">
        {Object.entries(COLOR_LABELS).map(([key, label]) => (
          <ColorField
            key={key}
            label={label}
            value={theme.colors[key]}
            onChange={(value) => onChange({ ...theme, colors: { ...theme.colors, [key]: value } })}
          />
        ))}
      </Section>

      <Section title="Background">
        <BackgroundEditor background={theme.background} onChange={(background) => onChange({ ...theme, background })} />
      </Section>

      <Section title="Style">
        <label className="flex items-center justify-between gap-3 text-sm">
          Font
          <select
            value={theme.font}
            onChange={(e) => onChange({ ...theme, font: e.target.value })}
            className="rounded-lg bg-bg px-3 py-1.5 capitalize"
          >
            {Object.keys(FONT_STACKS).map((font) => (
              <option key={font}>{font}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center justify-between gap-3 text-sm">
          Roundness ({theme.radius}px)
          <input type="range" min="0" max="32" value={theme.radius} onChange={(e) => onChange({ ...theme, radius: Number(e.target.value) })} />
        </label>
      </Section>
    </div>
  );
}
