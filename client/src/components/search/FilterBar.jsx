import { FORMATS, SEASONS, SORT_OPTIONS, STATUSES, YEARS } from "../../lib/constants.js";
import { titleCase } from "../../lib/anime.js";
import { btnQuiet } from "../../lib/styles.js";
import Select from "../ui/Select.jsx";
import GenreChips from "./GenreChips.jsx";

// All search filters; they live in the URL (`params`), and `setFilter(key, value)` changes one of them
export default function FilterBar({ params, setFilter, defaultSort, activeCount, onClear }) {
  const genres = params.get("genres")?.split(",").filter(Boolean) ?? [];
  const get = (key) => params.get(key) ?? "";
  const sortOptions = defaultSort === "relevance" ? [["relevance", "Best match"], ...SORT_OPTIONS] : SORT_OPTIONS;

  function toggleGenre(genre) {
    const next = genres.includes(genre) ? genres.filter((g) => g !== genre) : [...genres, genre];
    setFilter("genres", next.join(","));
  }

  return (
    <div className="nj-glass mb-8 flex flex-col gap-4 rounded-xl p-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Select label="Sort by" value={get("sort") || defaultSort} onChange={(v) => setFilter("sort", v === defaultSort ? "" : v)} options={sortOptions} />
        <Select label="Format" value={get("format")} onChange={(v) => setFilter("format", v)} any="Any format" highlight={!!get("format")} options={FORMATS.map((f) => [f, titleCase(f)])} />
        <Select label="Year" value={get("year")} onChange={(v) => setFilter("year", v)} any="Any year" highlight={!!get("year")} options={YEARS.map((y) => [String(y), String(y)])} />
        <Select label="Season" value={get("season")} onChange={(v) => setFilter("season", v)} any="Any season" highlight={!!get("season")} options={SEASONS} />
        <Select label="Status" value={get("status")} onChange={(v) => setFilter("status", v)} any="Any status" highlight={!!get("status")} options={STATUSES} />
      </div>
      <GenreChips selected={genres} onToggle={toggleGenre} />
      {activeCount > 0 && (
        <div className="-mt-1">
          <button onClick={onClear} className={btnQuiet}>Clear filters ({activeCount})</button>
        </div>
      )}
    </div>
  );
}
