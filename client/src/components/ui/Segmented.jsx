// A row of mutually exclusive options; `options` is [[value, label], ...]. The highlight slides to the chosen one
export default function Segmented({ options, value, onChange, label }) {
  const index = options.findIndex(([optionValue]) => optionValue === value);

  return (
    <div role="radiogroup" aria-label={label} className="relative flex rounded-lg bg-surface p-0.5">
      {index >= 0 && (
        <span
          aria-hidden
          className="absolute inset-y-0.5 left-0.5 rounded-md bg-bg shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.3,0.5,1)]"
          style={{ width: `calc((100% - 4px) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
        />
      )}
      {options.map(([optionValue, text]) => (
        <button
          key={optionValue}
          role="radio"
          aria-checked={optionValue === value}
          onClick={() => onChange(optionValue)}
          className={`relative flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] ${
            optionValue === value ? "text-text" : "text-muted hover:text-text"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
