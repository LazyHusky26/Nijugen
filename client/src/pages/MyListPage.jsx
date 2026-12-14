import { Link } from "react-router-dom";
import { useLibrary } from "../hooks/useLibrary.js";
import { btnPrimary } from "../lib/styles.js";
import AnimeGrid from "../components/anime/AnimeGrid.jsx";

export default function MyListPage() {
  const { saved } = useLibrary();

  return (
    <>
      <div className="mb-6 flex items-baseline gap-3">
        <h1 className="text-3xl font-bold tracking-tight">My List</h1>
        {saved.length > 0 && <span className="text-sm text-muted">{saved.length} saved</span>}
      </div>
      {saved.length ? (
        <AnimeGrid items={saved} />
      ) : (
        <div className="nj-glass mx-auto mt-10 max-w-md rounded-2xl p-8 text-center">
          <p className="text-lg font-semibold">Nothing saved yet</p>
          <p className="mt-1 text-sm text-muted">Press the + on any cover, or “My List” on an anime page, to keep it here.</p>
          <Link to="/search" className={`${btnPrimary} mt-5 inline-block px-5 py-2.5`}>Browse anime</Link>
        </div>
      )}
    </>
  );
}
