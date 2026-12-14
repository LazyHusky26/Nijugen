import AnimeCard from "./AnimeCard.jsx";

export const GRID_CLASS = "grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 min-[1920px]:grid-cols-8";

// `noteFor(anime)` optionally returns a label for each card
export default function AnimeGrid({ items, noteFor }) {
  return (
    <div className={GRID_CLASS}>
      {items.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} note={noteFor?.(anime)} />
      ))}
    </div>
  );
}
