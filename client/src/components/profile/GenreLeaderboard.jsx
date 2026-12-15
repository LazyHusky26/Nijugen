import { useState } from "react";
import { formatTime } from "../../lib/stats.js";
import { btn } from "../../lib/styles.js";

const SHOWN = 5;
// Gold, silver and bronze for the top three
const MEDALS = [
  { name: "Gold", color: "#f5c542" },
  { name: "Silver", color: "#c3cad4" },
  { name: "Bronze", color: "#d98a4a" },
];

// A round number badge; the top three are medals
function Rank({ rank }) {
  const medal = MEDALS[rank - 1];
  return medal ? (
    <span
      role="img"
      aria-label={`${medal.name}, rank ${rank}`}
      className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-extrabold text-black/80 shadow-md shadow-black/30 ring-2 ring-white/25"
      style={{ backgroundColor: medal.color, backgroundImage: "linear-gradient(145deg, rgb(255 255 255 / 0.55), transparent 55%)" }}
    >
      {rank}
    </span>
  ) : (
    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-text/10 text-sm font-semibold text-muted">{rank}</span>
  );
}

// How the genre moved since the same stretch of the last period
function Movement({ genre }) {
  if (genre.isNew) return <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent">new</span>;
  if (!genre.change) return null;
  const up = genre.change > 0;
  return (
    <span
      className={`text-xs font-semibold ${up ? "text-emerald-400" : "text-rose-400"}`}
      aria-label={`${up ? "Up" : "Down"} ${Math.abs(genre.change)} since last time`}
    >
      {up ? "▲" : "▼"} {Math.abs(genre.change)}
    </span>
  );
}

// Your genres for the period, most episodes first, as horizontal bars. Shows five; "Show all" reveals the rest
export default function GenreLeaderboard({ genres }) {
  const [all, setAll] = useState(false);

  if (!genres.length) {
    return <p className="py-8 text-center text-sm text-muted">No genres yet for this period. Open an episode and it shows up here.</p>;
  }

  const most = genres[0].episodes;
  const rows = all ? genres : genres.slice(0, SHOWN);

  return (
    <div>
      <ol className="flex flex-col gap-3">
        {rows.map((genre) => {
          const medal = MEDALS[genre.rank - 1];
          return (
            <li key={genre.name} className="flex items-center gap-3">
              <Rank rank={genre.rank} />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-sm font-semibold">{genre.name}</span>
                    <Movement genre={genre} />
                  </span>
                  <span className="flex-none text-xs text-muted">
                    {genre.episodes} {genre.episodes === 1 ? "episode" : "episodes"}
                    {genre.minutes > 0 && ` · ${formatTime(genre.minutes)}`}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-text/10">
                  <div
                    className="nj-bar-x h-full rounded-full bg-accent"
                    style={{
                      width: `${Math.max(4, (genre.episodes / most) * 100)}%`,
                      ...(medal && { backgroundColor: medal.color }),
                    }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {genres.length > SHOWN && (
        <button onClick={() => setAll(!all)} aria-expanded={all} className={`${btn} mt-4 w-full`}>
          {all ? "Show less" : `Show all ${genres.length} genres`}
        </button>
      )}
    </div>
  );
}
