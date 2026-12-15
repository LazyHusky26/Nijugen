import { displayTitle, formatScore, titleCase } from "../../lib/anime.js";
import BrandMark from "../brand/BrandMark.jsx";
import Wordmark from "../brand/Wordmark.jsx";

const FALLBACK = ["Midnight Harbor", "Paper Lanterns", "Tidal Kingdom", "Signal Fires", "Quiet Orbit", "Last Train"].map(
  (english, i) => ({ id: i, title: { english }, coverImage: null, averageScore: 78 + i * 3, format: "TV", episodes: 12 }),
);

const accentToSurface = { backgroundImage: "linear-gradient(150deg, var(--nj-accent), var(--nj-surface))" };

function Cover({ anime, className = "" }) {
  return anime.coverImage ? (
    <img src={anime.coverImage.large} alt="" className={`object-cover ${className}`} />
  ) : (
    <div className={className} style={accentToSurface} />
  );
}

// The home page in miniature (floating glass navbar, featured banner, a shelf of covers), using real covers when we have them
export default function PreviewHome({ covers, brand }) {
  const [lead, ...others] = covers?.length ? covers : FALLBACK;
  const shelf = others.slice(0, 5);

  return (
    <div className="px-3 pb-4 pt-3">
      <div className="nj-glass relative flex items-center gap-3 overflow-hidden rounded-lg px-3 py-2">
        <span className="flex items-center gap-1.5">
          <BrandMark brand={brand} size={20} />
          <Wordmark brand={brand} className="text-xs font-semibold tracking-tight" />
        </span>
        <span className="text-[10px] text-muted">Browse</span>
        <span className="text-[10px] text-muted">My List</span>
        <span className="nj-nav-active rounded-md bg-text/10 px-2 py-0.5 text-[10px]">Theme</span>
        <span className="ml-auto h-4 w-20 rounded-md border border-text/10 bg-text/5" />
        <span className="h-4 w-4 flex-none rounded-full bg-accent" />
        <span className="nj-rainbow-bg nj-brand-line absolute inset-x-0 bottom-0 h-px" />
      </div>

      <div className="relative mt-3 flex h-40 items-end overflow-hidden rounded-xl ring-1 ring-text/10">
        {lead.coverImage ? (
          <img src={lead.coverImage.large} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-md" />
        ) : (
          <div className="absolute inset-0" style={accentToSurface} />
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/10" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        <div className="relative flex min-w-0 max-w-[70%] flex-col gap-1.5 p-4">
          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest">
            <span className="nj-rainbow-bg h-1 w-4 rounded-full" />
            <span className="nj-rainbow-text">Trending now</span>
          </p>
          <h4 className="line-clamp-2 text-lg font-bold leading-tight tracking-tight">{displayTitle(lead.title)}</h4>
          <p className="text-[10px] text-text/75">
            {[lead.averageScore && `★ ${formatScore(lead.averageScore)}`, titleCase(lead.format), lead.episodes && `${lead.episodes} eps`].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-1 flex gap-2">
            <span className="rounded-md bg-accent px-3 py-1 text-[10px] font-semibold text-white shadow-lg shadow-accent/25">View details</span>
            <span className="rounded-md border border-text/15 bg-text/5 px-3 py-1 text-[10px]">+ My List</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold tracking-tight">Popular this season</p>
          <span className="text-[10px] text-muted">See all ›</span>
        </div>
        <div className="grid grid-cols-5 gap-2.5">
          {shelf.map((anime, i) => (
            <div key={anime.id} className="min-w-0">
              <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-surface ring-1 ring-text/10">
                <Cover anime={anime} className="h-full w-full" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                {anime.averageScore && <span className="absolute bottom-1 left-1 text-[9px] font-semibold text-white">★ {formatScore(anime.averageScore)}</span>}
                {i === 0 && <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[9px] text-white">✓</span>}
              </div>
              <p className="mt-1 truncate text-[10px] font-medium">{displayTitle(anime.title)}</p>
              <p className="text-[9px] text-muted">{titleCase(anime.format)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
