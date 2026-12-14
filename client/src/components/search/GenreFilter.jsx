import { useFetch } from "../../hooks/useFetch.js";
import { MAX_GENRES } from "../../lib/constants.js";
import Dropdown from "../ui/Dropdown.jsx";
import Icon from "../ui/Icon.jsx";

// A dropdown of every genre (loaded from AniList) with checkboxes, so several can be picked; results must match all chosen ones
export default function GenreFilter({ selected, onToggle, onClear }) {
  const { data: genres, error } = useFetch("/genres");
  const full = selected.length >= MAX_GENRES;
  const label = !selected.length ? "Any genre" : selected.length === 1 ? selected[0] : `${selected[0]} +${selected.length - 1}`;

  return (
    <Dropdown
      label="Genres"
      display={error ? "Genres unavailable" : genres ? label : "Loading genres…"}
      disabled={!genres}
      highlight={selected.length > 0}
      panelClass="max-sm:right-0 sm:left-0 w-[min(23rem,calc(100vw-2rem))] max-sm:origin-top-right sm:origin-top-left"
    >
      {() => (
        <>
          <div className="flex items-center justify-between px-2 pb-2 pt-1 text-xs text-muted">
            <span>{selected.length} of {MAX_GENRES} chosen</span>
            {selected.length > 0 && <button onClick={onClear} className="transition-colors hover:text-text">Clear</button>}
          </div>
          <ul role="listbox" aria-multiselectable aria-label="Genres" className="grid grid-cols-2 gap-1">
            {genres.map((genre) => {
              const on = selected.includes(genre);
              return (
                <li key={genre}>
                  <button
                    role="option"
                    aria-selected={on}
                    disabled={full && !on}
                    onClick={() => onToggle(genre)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-text/10 disabled:pointer-events-none disabled:opacity-40 ${on ? "bg-text/5" : ""}`}
                  >
                    <span className={`flex h-4 w-4 flex-none items-center justify-center rounded border transition-colors ${on ? "border-accent bg-accent text-white" : "border-text/30"}`}>
                      {on && <Icon name="check" size={12} />}
                    </span>
                    <span className="truncate">{genre}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {full && <p className="px-2 pb-1 pt-2 text-xs text-muted">That's the most you can combine.</p>}
        </>
      )}
    </Dropdown>
  );
}
