import { contrastRatio } from "../../lib/contrast.js";

// Flags color pairs that are hard to read (below the 4.5:1 guideline)
export default function ContrastNotes({ colors }) {
  const checks = [
    ["Text on background", colors.text, colors.bg],
    ["Muted text on background", colors.muted, colors.bg],
    ["Button label on accent", "#ffffff", colors.accent],
  ];

  return (
    <ul className="mt-3 flex flex-col gap-1">
      {checks.map(([label, fg, bg]) => {
        const ratio = contrastRatio(fg, bg);
        const ok = ratio >= 4.5;
        return (
          <li key={label} className="flex justify-between text-xs">
            <span className="text-muted">{label}</span>
            <span className={ok ? "tabular-nums text-muted" : "tabular-nums text-red-400"}>
              {ratio.toFixed(1)}:1{ok ? "" : " · hard to read"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
