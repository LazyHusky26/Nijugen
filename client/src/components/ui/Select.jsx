import { selectClass } from "../../lib/styles.js";
import Icon from "./Icon.jsx";

// A dropdown with our own arrow; `any` adds a first "no filter" option; highlighted once something is chosen
export default function Select({ label, value, onChange, options, any, highlight = false }) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${selectClass} ${highlight ? "!border-accent/60" : ""}`}
      >
        {any && <option value="">{any}</option>}
        {options.map(([optionValue, text]) => (
          <option key={optionValue} value={optionValue}>{text}</option>
        ))}
      </select>
      <Icon name="chevronDown" size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
    </div>
  );
}
