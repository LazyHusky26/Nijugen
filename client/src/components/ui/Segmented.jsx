// A row of mutually exclusive options; `options` is [[value, label], ...]
export default function Segmented({ options, value, onChange, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-lg bg-surface p-0.5">
      {options.map(([optionValue, text]) => (
        <button
          key={optionValue}
          role="radio"
          aria-checked={optionValue === value}
          onClick={() => onChange(optionValue)}
          className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            optionValue === value ? "bg-bg text-text shadow-sm" : "text-muted hover:text-text"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
