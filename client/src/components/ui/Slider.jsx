export default function Slider({ label, value, min, max, step = 1, unit = "", onChange }) {
  return (
    <label className="block py-1.5">
      <span className="flex justify-between text-sm">
        {label}
        <span className="tabular-nums text-muted">{value}{unit}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-accent"
      />
    </label>
  );
}
