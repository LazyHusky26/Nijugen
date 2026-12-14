import { useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDebounced } from "../../hooks/useDebounced.js";
import { useDismiss } from "../../hooks/useDismiss.js";
import { useFetch } from "../../hooks/useFetch.js";
import { displayTitle, formatScore, titleCase } from "../../lib/anime.js";
import Icon from "../ui/Icon.jsx";

// Search with suggestions as you type. "/" focuses it, arrows pick a suggestion, Enter opens it (or all results)
export default function SearchBox() {
  const navigate = useNavigate();
  const box = useRef(null);
  const input = useRef(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const term = useDebounced(query.trim(), 250);
  const searching = term.length >= 2;
  const { data, loading } = useFetch(searching ? `/anime?q=${encodeURIComponent(term)}&perPage=6` : null);
  const results = searching && data ? data.media : [];

  useDismiss(box, open, () => setOpen(false));

  // Press "/" anywhere (outside a text field) to jump to the search box
  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target.closest?.("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function finish(to) {
    navigate(to);
    setOpen(false);
    setQuery("");
    setActive(-1);
    input.current?.blur();
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!results.length) return;
      e.preventDefault();
      setOpen(true);
      // Cycles through -1 (nothing), each suggestion, and the "See all" row
      const step = e.key === "ArrowDown" ? 1 : -1;
      const total = results.length + 2;
      setActive((a) => ((a + 1 + step + total) % total) - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && results[active]) finish(`/anime/${results[active].id}`);
      else if (query.trim()) finish(`/search?q=${encodeURIComponent(query.trim())}`);
    } else if (e.key === "Escape") {
      setOpen(false);
      input.current?.blur();
    }
  }

  const showPanel = open && searching;

  return (
    <div ref={box} className="relative min-w-0 flex-1 md:max-w-md">
      <Icon name="search" size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input
        ref={input}
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-label="Search anime"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Search anime"
        className="w-full rounded-lg border border-text/10 bg-text/5 py-2 pl-9 pr-9 text-sm outline-none transition placeholder:text-muted focus:border-accent/60 focus:bg-text/10"
      />
      {!query && (
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-text/15 px-1.5 text-[11px] text-muted sm:block">/</kbd>
      )}

      {showPanel && (
        <div id={listId} role="listbox" className="nj-glass-strong nj-pop absolute left-0 right-0 top-full z-20 mt-2 origin-top-left overflow-hidden rounded-xl shadow-2xl shadow-black/40">
          {results.map((anime, i) => (
            <Link
              key={anime.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              to={`/anime/${anime.id}`}
              onClick={(e) => {
                e.preventDefault();
                finish(`/anime/${anime.id}`);
              }}
              onMouseEnter={() => setActive(i)}
              className={`flex items-center gap-3 px-3 py-2 transition-colors ${i === active ? "bg-text/10" : ""}`}
            >
              <img src={anime.coverImage.large} alt="" className="h-12 w-9 flex-none rounded object-cover" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{displayTitle(anime.title)}</span>
                <span className="block truncate text-xs text-muted">
                  {[titleCase(anime.format), anime.seasonYear, anime.averageScore && `★ ${formatScore(anime.averageScore)}`].filter(Boolean).join(" · ")}
                </span>
              </span>
            </Link>
          ))}
          {!results.length && <p className="px-3 py-4 text-sm text-muted">{loading ? "Searching…" : "No matches."}</p>}
          <Link
            to={`/search?q=${encodeURIComponent(query.trim())}`}
            onClick={(e) => {
              e.preventDefault();
              finish(`/search?q=${encodeURIComponent(query.trim())}`);
            }}
            onMouseEnter={() => setActive(results.length)}
            className={`flex items-center justify-between border-t border-text/10 px-3 py-2.5 text-sm text-muted transition-colors hover:text-text ${active === results.length ? "bg-text/10" : ""}`}
          >
            <span className="truncate">See all results for “{query.trim()}”</span>
            <Icon name="chevronRight" size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
