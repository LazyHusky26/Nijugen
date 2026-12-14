import { useSearchParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.js";
import AnimeGrid from "../components/anime/AnimeGrid.jsx";
import FilterBar from "../components/search/FilterBar.jsx";
import Pager from "../components/search/Pager.jsx";
import { GridSkeleton } from "../components/anime/CardSkeleton.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";

const FILTER_KEYS = ["genres", "format", "year", "season", "status", "sort"];

// The URL holds the search and every filter (?q=&genres=&format=&year=&season=&status=&sort=&page=) so a search can be bookmarked
export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q");
  const page = Number(params.get("page")) || 1;
  const defaultSort = q ? "relevance" : "popular";
  const activeCount = FILTER_KEYS.filter((key) => params.has(key)).length;

  // 24 a page fills whole rows at 2, 3, 4, 6 and 8 columns
  const api = new URLSearchParams(params);
  api.set("perPage", "24");
  const { data, loading, error } = useFetch(`/anime?${api}`);

  // Changing a filter goes back to page 1; changing the page scrolls up to the new results
  function setFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    else window.scrollTo({ top: 0 });
    setParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams(params);
    [...FILTER_KEYS, "page"].forEach((key) => next.delete(key));
    setParams(next);
  }

  return (
    <>
      <h1 className="mb-5 text-3xl font-bold tracking-tight">{q ? `Results for “${q}”` : "Browse anime"}</h1>
      <FilterBar params={params} setFilter={setFilter} defaultSort={defaultSort} activeCount={activeCount} onClear={clearFilters} />

      {error && <ErrorMessage error={error} />}
      {loading && !data && <GridSkeleton count={24} />}
      {data && data.media.length === 0 && (
        <p className="py-10 text-center text-muted">
          No anime found.{activeCount > 0 && " Try removing a filter."}
        </p>
      )}
      {data && data.media.length > 0 && (
        // Old results stay (dimmed) while new ones load, so the page doesn't jump
        <div className={`transition-opacity ${loading ? "opacity-50" : ""}`}>
          <AnimeGrid items={data.media} />
        </div>
      )}
      {data && (page > 1 || data.pageInfo.hasNextPage) && (
        <Pager page={page} hasNext={data.pageInfo.hasNextPage} onPage={(p) => setFilter("page", String(p))} />
      )}
    </>
  );
}
