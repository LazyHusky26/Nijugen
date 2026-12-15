// Episodes opened per day (week, month) or per month (year), as bars. Days still to come are faint
export default function ActivityChart({ chart, period }) {
  const most = Math.max(1, ...chart.map((c) => c.episodes));
  const unit = period === "year" ? "month" : "day";
  const labelEvery = (i) => period !== "month" || i === 0 || (i + 1) % 5 === 0; // 31 labels won't fit
  const showCounts = period !== "month"; // a month's bars are too thin for numbers

  return (
    <div role="img" aria-label={`Episodes opened each ${unit}: ${chart.filter((c) => !c.future).map((c) => `${c.label} ${c.episodes}`).join(", ")}`}>
      {/* Faint guide lines at the top, middle and bottom */}
      <div className="relative h-40 pt-5">
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-5 flex flex-col justify-between">
          <span className="border-t border-dashed border-text/10" />
          <span className="border-t border-dashed border-text/10" />
          <span className="border-t border-text/15" />
        </div>
        <div className="relative flex h-full items-end gap-1 sm:gap-1.5">
          {chart.map((c, i) => {
            const height = c.episodes ? `${Math.max(6, (c.episodes / most) * 100)}%` : "3px";
            return (
              <div key={c.label + i} title={`${c.label}: ${c.episodes}`} className="relative flex h-full min-w-0 flex-1 items-end">
                {showCounts && c.episodes > 0 && (
                  <span className="absolute inset-x-0 text-center text-[11px] font-semibold tabular-nums" style={{ bottom: `calc(${height} + 3px)` }}>{c.episodes}</span>
                )}
                <div
                  className={`nj-bar-y w-full rounded-t-md ${c.future ? "bg-text/5" : c.episodes ? "bg-accent" : "bg-text/10"}`}
                  style={{ height, animationDelay: `${i * 12}ms` }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex gap-1 sm:gap-1.5" aria-hidden>
        {chart.map((c, i) => (
          <span key={c.label + i} className="min-w-0 flex-1 text-center text-[10px] text-muted">{labelEvery(i) ? c.label : ""}</span>
        ))}
      </div>
    </div>
  );
}
