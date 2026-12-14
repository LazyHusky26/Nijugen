import { Link } from "react-router-dom";
import { useLibrary } from "../../hooks/useLibrary.js";
import { useToast } from "../../hooks/useToast.js";
import { displayTitle, formatScore, titleCase } from "../../lib/anime.js";
import Icon from "../ui/Icon.jsx";

// `note` is a small label on the cover (e.g. "Sequel"); `to` overrides where the card links. The round button saves to My List without opening the page
export default function AnimeCard({ anime, note, to }) {
  const { isSaved, toggleSaved } = useLibrary();
  const toast = useToast();
  const title = displayTitle(anime.title);
  const saved = isSaved(anime.id);
  const details = [titleCase(anime.format), anime.episodes && `${anime.episodes} eps`].filter(Boolean).join(" · ");

  return (
    <div className="group relative w-full">
      <Link to={to ?? `/anime/${anime.id}`} className="block rounded-lg transition-transform duration-200 group-hover:-translate-y-0.5">
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-surface ring-1 ring-text/10 transition-shadow duration-200 group-hover:shadow-xl group-hover:shadow-black/30">
          <img
            src={anime.coverImage.large}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
          {note && <span className="absolute left-2 top-2 rounded-md bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-white">{note}</span>}
          {anime.averageScore && (
            <span className="absolute bottom-2 left-2 flex items-center gap-1 text-xs font-semibold text-white">
              <Icon name="star" size={12} filled className="text-amber-300" />
              {formatScore(anime.averageScore)}
            </span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-2 text-sm font-medium leading-snug transition-colors group-hover:text-accent">{title}</h3>
        <p className="text-xs text-muted">{details}</p>
      </Link>

      <button
        onClick={() =>
          toggleSaved(anime)
            .then((added) => toast(added ? "Added to My List" : "Removed from My List"))
            .catch((err) => toast(err.message, "error"))
        }
        aria-label={saved ? `Remove ${title} from My List` : `Add ${title} to My List`}
        aria-pressed={saved}
        className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-white transition duration-150 active:scale-90 focus-visible:opacity-100 ${
          saved ? "bg-accent opacity-100" : "bg-black/55 opacity-0 backdrop-blur-md hover:bg-black/75 group-hover:opacity-100"
        }`}
      >
        <Icon name={saved ? "check" : "plus"} size={16} />
      </button>
    </div>
  );
}
