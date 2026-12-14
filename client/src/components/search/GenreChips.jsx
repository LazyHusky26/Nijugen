import { GENRES, MAX_GENRES } from "../../lib/constants.js";

// Toggle several genres at once; results must match all of the chosen ones
export default function GenreChips({ selected, onToggle }) {
  const full = selected.length >= MAX_GENRES;

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Genres">
      {GENRES.map((genre) => {
        const on = selected.includes(genre);
        return (
          <button
            key={genre}
            onClick={() => onToggle(genre)}
            aria-pressed={on}
            disabled={full && !on}
            title={full && !on ? `Up to ${MAX_GENRES} genres` : undefined}
            className={`rounded-full border px-3 py-1 text-xs transition active:translate-y-px disabled:pointer-events-none disabled:opacity-40 ${
              on ? "border-accent bg-accent text-white shadow-md shadow-accent/25" : "border-text/15 text-muted hover:border-text/40 hover:text-text"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
