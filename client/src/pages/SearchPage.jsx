import { useSearchParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.js";
import { GENRES, FORMATS, YEARS } from "../lib/constants.js";
import { titleCase } from "../lib/anime.js";
import AnimeGrid from "../components/anime/AnimeGrid.jsx";
import Loading from "../components/ui/Loading.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";

const selectClass = "rounded-lg bg-surface px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent";

// The URL holds all filters (?q=&genre=&year=&format=&page=) so searches can be bookmarked
export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page")) || 1;

  const apiParams = new URLSearchParams(params);
  apiParams.set("list", "popular");
  const { data, loading, error } = useFetch(`/anime?${apiParams}`);

  function setFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    setParams(next);
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <select className={selectClass} value={params.get("genre") ?? ""} onChange={(e) => setFilter("genre", e.target.value)}>
          <option value="">Any genre</option>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
        <select className={selectClass} value={params.get("year") ?? ""} onChange={(e) => setFilter("year", e.target.value)}>
          <option value="">Any year</option>
          {YEARS.map((y) => <option key={y}>{y}</option>)}
        </select>
        <select className={selectClass} value={params.get("format") ?? ""} onChange={(e) => setFilter("format", e.target.value)}>
          <option value="">Any format</option>
          {FORMATS.map((f) => <option key={f} value={f}>{titleCase(f)}</option>)}
        </select>
      </div>

      {params.get("q") && <h1 className="mb-4 text-xl font-bold">Results for "{params.get("q")}"</h1>}
      {loading && <Loading />}
      {error && <ErrorMessage error={error} />}
      {data && data.media.length === 0 && <p className="py-10 text-center text-muted">No anime found.</p>}
      {data && <AnimeGrid items={data.media} />}

      {data && (
        <div className="mt-8 flex justify-center gap-3">
          <button disabled={page <= 1} onClick={() => setFilter("page", String(page - 1))} className="rounded-lg bg-surface px-4 py-2 text-sm disabled:opacity-40">
            Previous
          </button>
          <button disabled={!data.pageInfo.hasNextPage} onClick={() => setFilter("page", String(page + 1))} className="rounded-lg bg-surface px-4 py-2 text-sm disabled:opacity-40">
            Next
          </button>
        </div>
      )}
    </>
  );
}
