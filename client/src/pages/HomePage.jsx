import { useLibrary } from "../hooks/useLibrary.js";
import { useToast } from "../hooks/useToast.js";
import { currentSeasonQuery } from "../lib/anime.js";
import { btnQuiet } from "../lib/styles.js";
import AnimeRow from "../components/anime/AnimeRow.jsx";
import AnimeSection from "../components/anime/AnimeSection.jsx";
import FeaturedHero from "../components/home/FeaturedHero.jsx";

const ROW_SIZE = 16;

export default function HomePage() {
  const { saved, recent, clearRecent } = useLibrary();
  const toast = useToast();

  return (
    <>
      <FeaturedHero />
      {saved.length > 0 && (
        <AnimeSection title="My List" items={saved.slice(0, ROW_SIZE)} seeAll="/list" />
      )}
      {recent.length > 0 && (
        <AnimeSection
          title="Recently viewed"
          items={recent.slice(0, ROW_SIZE)}
          action={<button onClick={() => clearRecent().catch((err) => toast(err.message, "error"))} className={btnQuiet}>Clear</button>}
        />
      )}
      <AnimeRow title="Trending now" list="trending" seeAll="/search?sort=trending" />
      <AnimeRow title="Popular this season" list="season" seeAll={`/search?${currentSeasonQuery()}`} />
      <AnimeRow title="All-time popular" list="popular" seeAll="/search" />
    </>
  );
}
