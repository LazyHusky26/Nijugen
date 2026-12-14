import { FORMATS, SEASONS, SORT_OPTIONS, STATUSES, YEARS } from "../../lib/constants.js";
import { titleCase } from "../../lib/anime.js";
import { btnQuiet } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import Select from "../ui/Select.jsx";
import GenreFilter from "./GenreFilter.jsx";

// All search filters; they live in the URL (`params`), and `setFilter(key, value)` changes one of them
export default function FilterBar({ params, setFilter, defaultSort, activeCount, onClear }) {
  const genres = params.get("genres")?.split(",").filter(Boolean) ?? [];
  const get = (key) => params.get(key) ?? "";
  const sortOptions = defaultSort === "relevance" ? [["relevance", "Best match"], ...SORT_OPTIONS] : SORT_OPTIONS;

  const setGenres = (next) => setFilter("genres", next.join(","));
  const toggleGenre = (genre) => setGenres(genres.includes(genre) ? genres.filter((g) => g !== genre) : [...genres, genre]);

  return (
    // The frost is its own layer so the genre dropdown can blur what's behind it (frosted layers don't nest)
    <div className="relative mb-8">
      <div aria-hidden className="nj-glass absolute inset-0 rounded-xl" />
      <div className="relative flex flex-col gap-4 p-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Select label="Sort by" value={get("sort") || defaultSort} onChange={(v) => setFilter("sort", v === defaultSort ? "" : v)} options={sortOptions} />
          <GenreFilter selected={genres} onToggle={toggleGenre} onClear={() => setGenres([])} />
          <Select label="Format" value={get("format")} onChange={(v) => setFilter("format", v)} any="Any format" highlight={!!get("format")} options={FORMATS.map((f) => [f, titleCase(f)])} />
          <Select label="Year" value={get("year")} onChange={(v) => setFilter("year", v)} any="Any year" highlight={!!get("year")} options={YEARS.map((y) => [String(y), String(y)])} />
          <Select label="Season" value={get("season")} onChange={(v) => setFilter("season", v)} any="Any season" highlight={!!get("season")} options={SEASONS} />
          <Select label="Status" value={get("status")} onChange={(v) => setFilter("status", v)} any="Any status" highlight={!!get("status")} options={STATUSES} />
        </div>

        {(genres.length > 0 || activeCount > 0) && (
          <div className="flex flex-wrap items-center gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                aria-label={`Remove ${genre}`}
                className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white shadow-md shadow-accent/25 transition hover:brightness-110 active:scale-95"
              >
                {genre}
                <Icon name="close" size={12} />
              </button>
            ))}
            {activeCount > 0 && <button onClick={onClear} className={btnQuiet}>Clear filters ({activeCount})</button>}
          </div>
        )}
      </div>
    </div>
  );
}
