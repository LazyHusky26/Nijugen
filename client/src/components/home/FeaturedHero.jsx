import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch.js";
import { displayTitle, stripHtml, titleCase } from "../../lib/anime.js";
import { btnPrimary } from "../../lib/styles.js";
import SaveButton from "../anime/SaveButton.jsx";
import Icon from "../ui/Icon.jsx";

const HEIGHT = "min-h-[22rem] md:min-h-[27rem]";

// The big banner at the top of the home page: one trending anime, picked fresh each day
export default function FeaturedHero() {
  const { data: anime, loading } = useFetch("/anime/featured");

  if (loading) return <div aria-hidden className={`nj-shimmer mb-10 rounded-2xl ${HEIGHT}`} />;
  if (!anime) return null;

  const title = displayTitle(anime.title);
  const meta = [titleCase(anime.format), anime.seasonYear, anime.episodes && `${anime.episodes} episodes`].filter(Boolean);
  const rise = (i) => ({ animationDelay: `${i * 70}ms`, animationFillMode: "backwards" });

  return (
    <section aria-label="Featured" className={`relative mb-10 overflow-hidden rounded-2xl ring-1 ring-text/10 ${HEIGHT}`}>
      <img src={anime.bannerImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/10" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />

      <div className={`relative flex flex-col justify-end gap-3.5 p-6 md:max-w-2xl md:p-10 ${HEIGHT}`}>
        <p className="nj-slide-up flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={rise(0)}>
          <span className="nj-rainbow-bg h-1.5 w-6 rounded-full" />
          <span className="nj-rainbow-text">Trending now</span>
        </p>
        <h1 className="nj-slide-up line-clamp-2 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl" style={rise(1)}>{title}</h1>
        <p className="nj-slide-up flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text/80" style={rise(2)}>
          {anime.averageScore && (
            <span className="flex items-center gap-1 font-semibold">
              <Icon name="star" size={14} filled className="text-amber-300" />
              {anime.averageScore}%
            </span>
          )}
          {meta.map((item) => <span key={item}>{item}</span>)}
          {anime.genres.slice(0, 3).map((g) => <span key={g} className="rounded-full border border-text/20 px-2.5 py-0.5 text-xs">{g}</span>)}
        </p>
        <p className="nj-slide-up line-clamp-3 max-w-xl text-sm leading-relaxed text-text/75" style={rise(3)}>{stripHtml(anime.description)}</p>
        <div className="nj-slide-up mt-1 flex flex-wrap gap-2" style={rise(4)}>
          <Link to={`/anime/${anime.id}`} className={`${btnPrimary} inline-flex items-center gap-1.5 px-5 py-2.5`}>
            View details
            <Icon name="chevronRight" size={16} />
          </Link>
          <SaveButton anime={anime} />
        </div>
      </div>
    </section>
  );
}
