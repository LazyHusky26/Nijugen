import { Link } from "react-router-dom";
import { useLibrary } from "../hooks/useLibrary.js";
import AnimeGrid from "../components/anime/AnimeGrid.jsx";

export default function MyListPage() {
  const { saved } = useLibrary();

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">My List</h1>
      {saved.length ? (
        <AnimeGrid items={saved} />
      ) : (
        <p className="text-muted">
          Nothing saved yet. Open any anime and press “Add to My List”, or <Link to="/search" className="underline hover:text-text">browse</Link> to find one.
        </p>
      )}
    </>
  );
}
