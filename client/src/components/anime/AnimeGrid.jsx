import AnimeCard from "./AnimeCard.jsx";

// `noteFor(anime)` optionally returns a label for each card
export default function AnimeGrid({ items, noteFor }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} note={noteFor?.(anime)} />
      ))}
    </div>
  );
}
