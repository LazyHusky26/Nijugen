import { Link } from "react-router-dom";
import { useLibrary } from "../hooks/useLibrary.js";
import { useToast } from "../hooks/useToast.js";
import { btnQuiet } from "../lib/styles.js";
import AnimeRow from "../components/anime/AnimeRow.jsx";
import AnimeSection from "../components/anime/AnimeSection.jsx";

const ROW_SIZE = 12;

export default function HomePage() {
  const { saved, recent, clearRecent } = useLibrary();
  const toast = useToast();

  return (
    <>
      {saved.length > 0 && (
        <AnimeSection
          title="My List"
          items={saved.slice(0, ROW_SIZE)}
          action={saved.length > ROW_SIZE && <Link to="/list" className="text-sm text-muted hover:text-text">See all {saved.length}</Link>}
        />
      )}
      {recent.length > 0 && (
        <AnimeSection
          title="Recently viewed"
          items={recent.slice(0, ROW_SIZE)}
          action={<button onClick={() => clearRecent().catch((err) => toast(err.message, "error"))} className={btnQuiet}>Clear</button>}
        />
      )}
      <AnimeRow title="Trending Now" list="trending" />
      <AnimeRow title="Popular This Season" list="season" />
      <AnimeRow title="All-Time Popular" list="popular" />
    </>
  );
}
