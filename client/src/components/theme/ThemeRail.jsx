import ThemePreview from "./ThemePreview.jsx";

// Your themes as a row of small tiles that scrolls sideways; picking one opens it below
export default function ThemeRail({ themes, activeId, editingId, onSelect, onCreate }) {
  return (
    <div className="-mx-1 flex snap-x items-stretch gap-3 overflow-x-auto px-1 py-1 pb-3">
      {themes.map((item) => {
        const selected = item.id === editingId;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            aria-pressed={selected}
            className="group flex w-36 flex-none snap-start flex-col gap-1.5 text-left"
          >
            <span className={`block rounded-lg transition group-hover:-translate-y-0.5 ${selected ? "ring-2 ring-accent" : "ring-1 ring-text/10"}`}>
              <ThemePreview theme={item.theme} compact />
            </span>
            <span className="flex items-center gap-1.5 px-0.5 text-xs">
              <span className={`truncate ${selected ? "font-semibold" : "text-muted group-hover:text-text"}`}>{item.name}</span>
              {item.id === activeId && <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" title="In use" />}
            </span>
          </button>
        );
      })}
      <button
        onClick={onCreate}
        className="flex w-24 flex-none snap-start flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-text/25 text-muted transition hover:border-accent hover:text-accent"
      >
        <span className="text-xl leading-none">+</span>
        <span className="text-xs">New theme</span>
      </button>
    </div>
  );
}
