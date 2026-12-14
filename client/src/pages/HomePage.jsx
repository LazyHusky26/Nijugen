import AnimeRow from "../components/anime/AnimeRow.jsx";

export default function HomePage() {
  return (
    <>
      <AnimeRow title="Trending Now" list="trending" />
      <AnimeRow title="Popular This Season" list="season" />
      <AnimeRow title="All-Time Popular" list="popular" />
    </>
  );
}
