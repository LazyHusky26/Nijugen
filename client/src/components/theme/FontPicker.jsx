import { FONT_STACKS } from "../../lib/theme.js";

const LABELS = { sans: "Sans", serif: "Serif", mono: "Mono", rounded: "Rounded" };

// Each option shows a sample in its own typeface
export default function FontPicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Object.keys(FONT_STACKS).map((font) => (
        <button
          key={font}
          onClick={() => onChange(font)}
          aria-pressed={value === font}
          className={`rounded-lg border px-3 py-2 text-left transition active:translate-y-px ${
            value === font ? "border-accent bg-surface" : "border-text/15 hover:border-text/40"
          }`}
        >
          <span className="block text-xl leading-tight" style={{ fontFamily: FONT_STACKS[font] }}>Aa</span>
          <span className="text-xs text-muted">{LABELS[font]}</span>
        </button>
      ))}
    </div>
  );
}
