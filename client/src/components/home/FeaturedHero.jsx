import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch.js";
import { displayTitle, formatScore, sizeByLength, stripHtml, titleCase } from "../../lib/anime.js";
import { btnPrimary } from "../../lib/styles.js";
import SaveButton from "../anime/SaveButton.jsx";
import Icon from "../ui/Icon.jsx";

const HEIGHT = "min-h-[22rem] md:min-h-[27rem] 2xl:min-h-[32rem]";
const SLIDE_MS = 8000;
// Longer titles get smaller type so they fit in two lines without being cut off
const TITLE_SIZES = [[22, "text-4xl md:text-5xl 2xl:text-6xl"], [38, "text-3xl md:text-4xl 2xl:text-5xl"], [Infinity, "text-2xl md:text-3xl 2xl:text-4xl"]];

const arrowClass =
  "nj-glass-strong flex items-center justify-center rounded-full text-text transition duration-150 hover:scale-105 active:scale-95";

// The top of the home page: the top trending anime as a slideshow (arrows, an X/N counter, and a slow auto-advance
// that pauses while you hover or focus it, or if you prefer reduced motion)
export default function FeaturedHero() {
  const { data: slides, loading } = useFetch("/anime/featured");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides?.length ?? 0;

  const go = useCallback((step) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (count < 2 || paused || reduceMotion) return;
    const timer = setInterval(() => go(1), SLIDE_MS);
    return () => clearInterval(timer);
  }, [count, paused, go, index]); // `index` restarts the clock whenever you move yourself

  if (loading) return <div aria-hidden className={`nj-shimmer mb-10 rounded-2xl ${HEIGHT}`} />;
  if (!count) return null;

  const anime = slides[index];
  const title = displayTitle(anime.title);
  const meta = [titleCase(anime.format), anime.seasonYear, anime.episodes && `${anime.episodes} episodes`].filter(Boolean);
  const rise = (i) => ({ animationDelay: `${i * 70}ms`, animationFillMode: "backwards" });
  // Only the current banner and its neighbours are loaded, so the next one is ready and ten big images aren't fetched at once
  const near = (i) => i === index || i === (index + 1) % count || i === (index - 1 + count) % count;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Trending now"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`relative mb-10 overflow-hidden rounded-2xl ring-1 ring-text/10 ${HEIGHT}`}
    >
      {slides.map((slide, i) =>
        near(i) ? (
          <img
            key={slide.id}
            src={slide.bannerImage}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ) : null,
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/10" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />

      <div className="absolute right-3 top-3 z-[1] flex items-center gap-1.5">
        {count > 1 && (
          <button onClick={() => go(-1)} aria-label="Previous slide" className={`${arrowClass} h-8 w-8 md:hidden`}>
            <Icon name="chevronLeft" size={16} />
          </button>
        )}
        <span className="nj-glass-strong rounded-full px-3 py-1 text-xs font-semibold tabular-nums" aria-live="off">
          {index + 1}/{count}
        </span>
        {count > 1 && (
          <button onClick={() => go(1)} aria-label="Next slide" className={`${arrowClass} h-8 w-8 md:hidden`}>
            <Icon name="chevronRight" size={16} />
          </button>
        )}
      </div>

      {count > 1 && (
        <>
          <button onClick={() => go(-1)} aria-label="Previous slide" className={`${arrowClass} absolute left-3 top-1/2 z-[1] hidden h-11 w-11 -translate-y-1/2 md:flex`}>
            <Icon name="chevronLeft" size={22} />
          </button>
          <button onClick={() => go(1)} aria-label="Next slide" className={`${arrowClass} absolute right-3 top-1/2 z-[1] hidden h-11 w-11 -translate-y-1/2 md:flex`}>
            <Icon name="chevronRight" size={22} />
          </button>
        </>
      )}

      {/* Keyed by the slide so its text eases in again each time it changes */}
      <div key={anime.id} className={`relative flex flex-col justify-end gap-3.5 p-6 md:max-w-2xl md:py-10 md:pl-20 md:pr-10 2xl:max-w-3xl 2xl:pl-24 ${HEIGHT}`}>
        <p className="nj-slide-up flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={rise(0)}>
          <span className="nj-rainbow-bg h-1.5 w-6 rounded-full" />
          <span className="nj-rainbow-text">Trending now</span>
        </p>
        <h1 title={title} className={`nj-slide-up line-clamp-2 pb-1.5 font-bold leading-[1.12] tracking-tight ${sizeByLength(title, TITLE_SIZES)}`} style={rise(1)}>{title}</h1>
        <p className="nj-slide-up flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text/80" style={rise(2)}>
          {anime.averageScore && (
            <span className="flex items-center gap-1 font-semibold">
              <Icon name="star" size={14} filled className="text-amber-300" />
              {formatScore(anime.averageScore)}
            </span>
          )}
          {meta.map((item) => <span key={item}>{item}</span>)}
          {anime.genres.slice(0, 3).map((g) => <span key={g} className="rounded-full border border-text/20 px-2.5 py-0.5 text-xs">{g}</span>)}
        </p>
        <p className="nj-slide-up line-clamp-3 max-w-xl text-sm leading-relaxed 2xl:max-w-2xl 2xl:text-base text-text/75" style={rise(3)}>{stripHtml(anime.description)}</p>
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
