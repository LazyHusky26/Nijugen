import { Link } from "react-router-dom";
import { displayTitle } from "../../lib/anime.js";

// The anime you opened the most episodes of in this period
export default function TopAnime({ top }) {
  if (!top.length) return <p className="py-6 text-center text-sm text-muted">Nothing opened in this period yet.</p>;

  return (
    <ol className="flex flex-col gap-2">
      {top.map((anime, i) => (
        <li key={anime.id}>
          <Link to={`/anime/${anime.id}`} className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-text/5">
            <span className="w-4 flex-none text-center text-xs font-semibold text-muted">{i + 1}</span>
            <img src={anime.cover} alt="" loading="lazy" className="h-14 w-10 flex-none rounded-md bg-surface object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold transition-colors group-hover:text-accent">{anime.title ? displayTitle(anime.title) : "Unknown"}</span>
              <span className="text-xs text-muted">{anime.episodes} {anime.episodes === 1 ? "episode" : "episodes"}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
