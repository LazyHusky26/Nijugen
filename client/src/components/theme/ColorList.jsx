// A row of editable colors; `min`/`max` bound how many there can be
export default function ColorList({ colors, onChange, label = "Colors", min = 1, max = 4 }) {
  return (
    <div className="flex flex-wrap items-center gap-2 py-1.5">
      <span className="mr-auto text-sm">{label}</span>
      {colors.map((color, i) => (
        <span key={i} className="group relative">
          <label className="block h-7 w-7 cursor-pointer overflow-hidden rounded-md border border-text/20" style={{ backgroundColor: color }}>
            <input
              type="color"
              value={color}
              onChange={(e) => onChange(colors.map((c, j) => (j === i ? e.target.value : c)))}
              aria-label={`Color ${i + 1}`}
              className="h-full w-full cursor-pointer opacity-0"
            />
          </label>
          {colors.length > min && (
            <button
              onClick={() => onChange(colors.filter((_, j) => j !== i))}
              aria-label={`Remove color ${i + 1}`}
              className="absolute -right-1.5 -top-1.5 hidden h-4 w-4 items-center justify-center rounded-full bg-bg text-[10px] leading-none text-muted shadow group-hover:flex hover:text-red-400"
            >
              ×
            </button>
          )}
        </span>
      ))}
      {colors.length < max && (
        <button
          onClick={() => onChange([...colors, colors[colors.length - 1]])}
          aria-label="Add a color"
          className="h-7 w-7 rounded-md border border-dashed border-text/30 text-muted transition hover:border-accent hover:text-accent"
        >
          +
        </button>
      )}
    </div>
  );
}
