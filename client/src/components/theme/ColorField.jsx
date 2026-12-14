import { useEffect, useState } from "react";

const HEX = /^#[0-9a-f]{6}$/i;

// A swatch (opens the color picker) plus an editable hex code
export default function ColorField({ label, value, onChange }) {
  const [text, setText] = useState(value);
  useEffect(() => {
    setText(value);
  }, [value]);

  function commit(next) {
    setText(next);
    if (HEX.test(next)) onChange(next.toLowerCase());
  }

  return (
    <div className="flex items-center gap-3 py-1.5">
      <label className="relative h-7 w-7 flex-none cursor-pointer overflow-hidden rounded-md border border-text/20" style={{ backgroundColor: value }}>
        <input
          type="color"
          value={value}
          onChange={(e) => commit(e.target.value)}
          aria-label={`${label} color`}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </label>
      <span className="flex-1 text-sm">{label}</span>
      <input
        value={text}
        onChange={(e) => commit(e.target.value)}
        maxLength={7}
        spellCheck={false}
        aria-label={`${label} hex code`}
        className="w-20 rounded bg-transparent px-1.5 py-0.5 text-right font-mono text-xs text-muted outline-none focus:bg-surface focus:text-text"
      />
    </div>
  );
}
