import { FORMATS, SEASONS, SORT_OPTIONS, STATUSES, YEARS } from "../../lib/constants.js";
import { titleCase } from "../../lib/anime.js";
import { btnQuiet, selectClass } from "../../lib/styles.js";
import GenreChips from "./GenreChips.jsx";

// A dropdown for one filter; the first option is "any" and clears it
function Filter({ label, value, onChange, any, options }) {
  return (
    <select aria-label={label} className={selectClass} value={value} onChange={(e) => onChange(e.target.value)}>
      {any && <option value="">{any}</option>}
      {options.map(([optionValue, text]) => <option key={optionValue} value={optionValue}>{text}</option>)}
    </select>
  );
}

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
    <div className="mb-6 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Filter
          label="Sort by"
          value={get("sort") || defaultSort}
          onChange={(v) => setFilter("sort", v === defaultSort ? "" : v)}
          options={sortOptions}
        />
        <Filter label="Format" value={get("format")} onChange={(v) => setFilter("format", v)} any="Any format" options={FORMATS.map((f) => [f, titleCase(f)])} />
        <Filter label="Year" value={get("year")} onChange={(v) => setFilter("year", v)} any="Any year" options={YEARS.map((y) => [String(y), String(y)])} />
        <Filter label="Season" value={get("season")} onChange={(v) => setFilter("season", v)} any="Any season" options={SEASONS} />
        <Filter label="Status" value={get("status")} onChange={(v) => setFilter("status", v)} any="Any status" options={STATUSES} />
        {activeCount > 0 && <button onClick={onClear} className={btnQuiet}>Clear filters ({activeCount})</button>}
      </div>
      <GenreChips selected={genres} onToggle={toggleGenre} />
    </div>
  );
}
