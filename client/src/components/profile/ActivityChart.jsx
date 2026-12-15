// Episodes opened per day (week, month) or per month (year), as bars. Days still to come are faint
export default function ActivityChart({ chart, period }) {
  const most = Math.max(1, ...chart.map((c) => c.episodes));
  const unit = period === "year" ? "month" : "day";
  const labelEvery = (i) => period !== "month" || i === 0 || (i + 1) % 5 === 0; // 31 labels won't fit

  return (
    <div role="img" aria-label={`Episodes opened each ${unit}: ${chart.filter((c) => !c.future).map((c) => `${c.label} ${c.episodes}`).join(", ")}`}>
      <div className="flex h-36 items-end gap-1 sm:gap-1.5">
        {chart.map((c, i) => (
          <div key={c.label + i} title={`${c.label}: ${c.episodes}`} className="flex h-full min-w-0 flex-1 flex-col justify-end">
            {c.episodes > 0 && <span className="mb-1 text-center text-[10px] font-semibold text-muted">{period === "month" ? "" : c.episodes}</span>}
            <div
              className={`nj-bar-y w-full rounded-t-md ${c.future ? "bg-text/5" : c.episodes ? "bg-accent" : "bg-text/10"}`}
              style={{ height: c.episodes ? `${Math.max(6, (c.episodes / most) * 100)}%` : "4px", animationDelay: `${i * 12}ms` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1 sm:gap-1.5" aria-hidden>
        {chart.map((c, i) => (
          <span key={c.label + i} className="min-w-0 flex-1 text-center text-[10px] text-muted">{labelEvery(i) ? c.label : ""}</span>
        ))}
      </div>
    </div>
  );
}
