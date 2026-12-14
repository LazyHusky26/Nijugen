import { Link } from "react-router-dom";
import { displayTitle, formatScore, titleCase } from "../../lib/anime.js";
import Icon from "../ui/Icon.jsx";

// One side of the story: a card with the cover, the relation label, the title and a line of details
function StoryLink({ anime, label, side }) {
  const next = side === "right";
  const title = displayTitle(anime.title);
  const details = [titleCase(anime.format), anime.episodes && `${anime.episodes} eps`, anime.averageScore && `★ ${formatScore(anime.averageScore)}`].filter(Boolean).join(" · ");

  return (
    <Link
      to={`/anime/${anime.id}`}
      title={title}
      className={`nj-glass group relative flex w-full max-w-md items-center gap-3 overflow-hidden rounded-xl p-2.5 ring-1 ring-text/10 transition duration-200 hover:-translate-y-0.5 hover:ring-accent/50 hover:shadow-xl hover:shadow-black/25 active:translate-y-0 ${next ? "ml-auto flex-row-reverse text-right" : ""}`}
    >
      {/* The cover again, blurred, as a soft backdrop */}
      <img aria-hidden src={anime.coverImage.large} alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-30" />
      <img src={anime.coverImage.large} alt="" loading="lazy" className="relative h-24 w-16 flex-none rounded-lg object-cover shadow-lg shadow-black/40 ring-1 ring-text/15 transition-transform duration-300 group-hover:scale-[1.04]" />
      <div className="relative min-w-0 flex-1">
        <p className={`flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-accent ${next ? "flex-row-reverse" : ""}`}>
          <Icon name={next ? "chevronRight" : "chevronLeft"} size={14} className={`transition-transform ${next ? "group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5"}`} />
          {label}
        </p>
        <p className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug">{title}</p>
        {details && <p className="mt-1 truncate text-xs text-muted">{details}</p>}
      </div>
    </Link>
  );
}

// The previous season on the left and the next one on the right (only the ones that exist); `related` is the detail page's related list
export default function StoryLinks({ related }) {
  const prequel = related.find((r) => r.relationType === "PREQUEL");
  const sequel = related.find((r) => r.relationType === "SEQUEL");
  if (!prequel && !sequel) return null;

  return (
    <nav aria-label="Story order" className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="min-w-0">{prequel && <StoryLink anime={prequel} label="Prequel" side="left" />}</div>
      <div className="min-w-0">{sequel && <StoryLink anime={sequel} label="Sequel" side="right" />}</div>
    </nav>
  );
}
