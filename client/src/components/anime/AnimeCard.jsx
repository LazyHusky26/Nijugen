import { Link } from "react-router-dom";
import { displayTitle, titleCase } from "../../lib/anime.js";

export default function AnimeCard({ anime }) {
  const title = displayTitle(anime.title);
  const details = [titleCase(anime.format), anime.episodes && `${anime.episodes} eps`]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link to={`/anime/${anime.id}`} className="group block w-full">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-surface">
        <img
          src={anime.coverImage.large}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {anime.averageScore && (
          <span className="absolute right-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-xs font-semibold">
            {anime.averageScore}%
          </span>
        )}
      </div>
      <h3 className="mt-2 line-clamp-2 text-sm font-medium group-hover:text-accent">{title}</h3>
      <p className="text-xs text-muted">{details}</p>
    </Link>
  );
}
