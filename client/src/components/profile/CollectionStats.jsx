import { useMemo } from "react";
import { useLibrary } from "../../hooks/useLibrary.js";
import { formatScore } from "../../lib/anime.js";
import { collectionStats } from "../../lib/stats.js";

// What's saved in My List and your own lists, and what kinds of anime it is
export default function CollectionStats() {
  const { saved, lists } = useLibrary();
  const stats = useMemo(() => collectionStats(saved, lists), [saved, lists]);

  if (!stats.total) return <p className="py-6 text-center text-sm text-muted">Save anime to My List and a summary of your collection shows up here.</p>;

  const most = stats.formats[0].count;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <dl className="grid grid-cols-3 gap-3 sm:grid-cols-1">
        <div><dt className="text-xs text-muted">Saved anime</dt><dd className="text-2xl font-bold">{stats.total}</dd></div>
        <div><dt className="text-xs text-muted">Your lists</dt><dd className="text-2xl font-bold">{stats.lists}</dd></div>
        {stats.averageScore != null && (
          <div><dt className="text-xs text-muted">Average score</dt><dd className="text-2xl font-bold">{formatScore(stats.averageScore)}<span className="text-sm font-normal text-muted"> / 10</span></dd></div>
        )}
      </dl>
      <ul className="flex flex-col gap-2.5" aria-label="Formats">
        {stats.formats.map((f) => (
          <li key={f.name}>
            <div className="mb-1 flex justify-between text-xs"><span className="font-medium">{f.name}</span><span className="text-muted">{f.count}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-text/10">
              <div className="nj-bar-x h-full rounded-full bg-accent" style={{ width: `${(f.count / most) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
