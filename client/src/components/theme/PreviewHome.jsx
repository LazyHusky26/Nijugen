import { displayTitle, titleCase } from "../../lib/anime.js";

const FALLBACK = ["Midnight Harbor", "Paper Lanterns", "Tidal Kingdom", "Signal Fires", "Quiet Orbit", "Last Train"].map(
  (english, i) => ({ id: i, title: { english }, coverImage: null, averageScore: 78 + i * 3, format: "TV", episodes: 12 }),
);

function Cover({ anime, className = "" }) {
  return anime.coverImage ? (
    <img src={anime.coverImage.large} alt="" className={`object-cover ${className}`} />
  ) : (
    <div className={className} style={{ backgroundImage: "linear-gradient(150deg, var(--nj-accent), var(--nj-surface))" }} />
  );
}

// The home page in miniature, using real covers when we have them
export default function PreviewHome({ covers }) {
  const [lead, ...others] = covers?.length ? covers : FALLBACK;
  const row = others.slice(0, 5);

  return (
    <div>
      <div className="flex items-center gap-4 border-b border-text/10 bg-bg/90 px-4 py-2.5">
        <span className="text-sm font-bold text-accent">Nijugen</span>
        <span className="text-[11px] text-muted">Browse</span>
        <span className="text-[11px] text-muted">Themes</span>
        <span className="ml-auto h-5 w-28 rounded-md bg-surface" />
        <span className="h-5 w-5 rounded-full bg-accent" />
      </div>

      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-stretch gap-4 rounded-xl bg-surface p-4">
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <p className="text-[10px] font-semibold text-accent">Trending now</p>
            <h4 className="mt-1 line-clamp-2 text-lg font-bold leading-tight">{displayTitle(lead.title)}</h4>
            <p className="mt-1 text-[11px] text-muted">
              {[titleCase(lead.format), lead.episodes && `${lead.episodes} eps`, lead.averageScore && `${lead.averageScore}%`]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-lg bg-accent px-3 py-1.5 text-[11px] font-semibold text-white">Watch now</span>
              <span className="rounded-lg border border-text/20 px-3 py-1.5 text-[11px]">Details</span>
            </div>
          </div>
          <Cover anime={lead} className="aspect-[2/3] w-24 flex-none rounded-lg" />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold">Popular this season</p>
          <div className="grid grid-cols-5 gap-2.5">
            {row.map((anime) => (
              <div key={anime.id} className="min-w-0">
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-surface">
                  <Cover anime={anime} className="h-full w-full" />
                  {anime.averageScore && (
                    <span className="absolute right-1 top-1 rounded bg-black/70 px-1 text-[9px] font-semibold text-white">
                      {anime.averageScore}%
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate text-[10px] font-medium">{displayTitle(anime.title)}</p>
                <p className="text-[9px] text-muted">{titleCase(anime.format)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
