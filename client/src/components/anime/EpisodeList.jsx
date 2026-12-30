import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLibrary } from "../../hooks/useLibrary.js";

const RANGE_SIZE = 100;

// The episodes of an anime as numbered tiles (in ranges of 100 for long series). `anime` comes from the detail page
export default function EpisodeList({ anime }) {
  const { watchingFor } = useLibrary();
  const count = anime.episodeCount;
  const resume = watchingFor(anime.id);
  const seen = useMemo(() => new Set(resume?.seen ?? []), [resume]);

  const ranges = Math.ceil(count / RANGE_SIZE);
  const startRange = Math.min(Math.floor(((resume?.episode ?? 1) - 1) / RANGE_SIZE), Math.max(0, ranges - 1));
  const [picked, setPicked] = useState(startRange);
  const active = Math.min(picked, ranges - 1);
  const first = active * RANGE_SIZE + 1;
  const last = Math.min(count, first + RANGE_SIZE - 1);
  const numbers = Array.from({ length: last - first + 1 }, (_, i) => first + i);

  if (count < 1) return null;

  return (
    <section aria-label="Episodes" className="mb-8">
      <div className="mb-3 flex items-baseline gap-3">
        <h2 className="text-lg font-bold tracking-tight">Episodes</h2>
        <span className="text-xs text-muted">{seen.size} of {count} opened</span>
      </div>

      {ranges > 1 && (
        <div role="tablist" aria-label="Episode ranges" className="nj-no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
          {Array.from({ length: ranges }, (_, r) => {
            const from = r * RANGE_SIZE + 1;
            const on = r === active;
            return (
              <button
                key={r}
                role="tab"
                aria-selected={on}
                onClick={() => setPicked(r)}
                className={`flex-none rounded-md px-2.5 py-1 text-xs tabular-nums transition active:scale-95 ${on ? "bg-accent font-semibold text-white shadow-md shadow-accent/25" : "bg-text/10 text-muted hover:bg-text/20 hover:text-text"}`}
              >
                {from}–{Math.min(count, from + RANGE_SIZE - 1)}
              </button>
            );
          })}
        </div>
      )}

      {/* Keyed by range so switching fades in the new set */}
      <div key={active} className="nj-enter grid grid-cols-5 gap-1.5 min-[480px]:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 2xl:grid-cols-16">
        {numbers.map((n) => (
          <Link
            key={n}
            to={`/watch/${anime.id}/${n}`}
            aria-current={n === resume?.episode}
            className={`relative rounded-lg py-2 text-center text-sm tabular-nums transition active:scale-95 ${
              n === resume?.episode ? "bg-accent font-semibold text-white shadow-md shadow-accent/25" : "bg-text/10 hover:bg-text/20"
            }`}
          >
            {n}
            {n !== resume?.episode && seen.has(n) && <span aria-hidden className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />}
          </Link>
        ))}
      </div>
    </section>
  );
}
