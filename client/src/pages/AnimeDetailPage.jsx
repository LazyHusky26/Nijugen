import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.js";
import { useLibrary } from "../hooks/useLibrary.js";
import { displayTitle, formatAired, formatEpisodes, formatScore, sizeByLength, stripHtml, timeUntil, titleCase } from "../lib/anime.js";
import { btn, btnPrimary } from "../lib/styles.js";
import AnimeInfo from "../components/anime/AnimeInfo.jsx";
import AnimeSection from "../components/anime/AnimeSection.jsx";
import CharacterList from "../components/anime/CharacterList.jsx";
import EpisodeList from "../components/anime/EpisodeList.jsx";
import SaveButton from "../components/anime/SaveButton.jsx";
import StoryLinks from "../components/anime/StoryLinks.jsx";
import TrailerButton from "../components/anime/TrailerButton.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import Icon from "../components/ui/Icon.jsx";
import ReadMore from "../components/ui/ReadMore.jsx";

const RELATION_LABELS = {
  PREQUEL: "Prequel", SEQUEL: "Sequel", PARENT: "Main story", SIDE_STORY: "Side story", SPIN_OFF: "Spin-off",
  ALTERNATIVE: "Alternative", SUMMARY: "Recap", CHARACTER: "Same characters", OTHER: "Related",
};
// Longer titles get smaller type so they stay readable
const TITLE_SIZES = [[30, "text-3xl md:text-5xl 2xl:text-6xl"], [52, "text-2xl md:text-4xl 2xl:text-5xl"], [Infinity, "text-xl md:text-3xl 2xl:text-4xl"]];
const STATUS_DOT = { RELEASING: "bg-emerald-400", FINISHED: "bg-text/40", NOT_YET_RELEASED: "bg-amber-400", CANCELLED: "bg-red-400", HIATUS: "bg-amber-400" };

function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <div className="nj-shimmer h-56 rounded-2xl md:h-80 2xl:h-[26rem]" />
      <div className="-mt-24 flex gap-6 px-2 md:-mt-32 md:px-8">
        <div className="nj-shimmer aspect-[2/3] w-36 flex-none rounded-xl md:w-52 2xl:w-64" />
        <div className="flex-1 pt-28 md:pt-36 2xl:pt-44">
          <div className="nj-shimmer h-9 w-2/3 rounded" />
          <div className="nj-shimmer mt-3 h-4 w-1/3 rounded" />
        </div>
      </div>
    </div>
  );
}

export default function AnimeDetailPage() {
  const { id } = useParams();
  const { data: anime, loading, error } = useFetch(`/anime/${id}`);
  const { trackView, watchingFor } = useLibrary();

  // Opening an anime adds it to "Recently viewed"
  useEffect(() => {
    if (anime) trackView(anime);
  }, [anime, trackView]);

  if (loading) return <DetailSkeleton />;
  if (error) return <ErrorMessage error={error} />;
  if (!anime) return null;

  const title = displayTitle(anime.title);
  const relationLabel = Object.fromEntries(anime.related.map((r) => [r.id, RELATION_LABELS[r.relationType]]));
  const next = anime.nextAiringEpisode;
  const resume = watchingFor(anime.id);
  const startAt = Math.min(resume?.episode ?? 1, anime.episodeCount);

  return (
    <article>
      <div className="relative h-56 overflow-hidden rounded-2xl ring-1 ring-text/10 md:h-80 2xl:h-[26rem]">
        <img
          src={anime.bannerImage ?? anime.coverImage.extraLarge}
          alt=""
          className={`h-full w-full object-cover ${anime.bannerImage ? "" : "scale-110 blur-2xl"}`}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      </div>

      <div className="relative -mt-24 flex flex-col gap-6 px-2 sm:flex-row md:-mt-32 md:px-8 2xl:-mt-40 2xl:gap-10">
        <img
          src={anime.coverImage.extraLarge}
          alt={title}
          className="nj-slide-up w-36 flex-none self-start rounded-xl shadow-2xl shadow-black/50 ring-1 ring-text/15 md:w-52 2xl:w-64"
        />

        <div className="min-w-0 flex-1 sm:pt-24 md:pt-32 2xl:pt-40">
          <h1 className={`nj-slide-up font-bold leading-tight tracking-tight ${sizeByLength(title, TITLE_SIZES)}`} style={{ animationDelay: "60ms", animationFillMode: "backwards" }}>
            {title}
          </h1>
          {anime.title.romaji !== title && <p className="mt-1 text-muted">{anime.title.romaji}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {anime.averageScore && (
              <span className="flex items-center gap-1.5 font-semibold">
                <Icon name="star" size={16} filled className="text-amber-300" />
                {formatScore(anime.averageScore)}
              </span>
            )}
            <span className="flex items-center gap-2 text-muted">
              <span className={`h-2 w-2 rounded-full ${STATUS_DOT[anime.status] ?? "bg-text/40"}`} />
              {titleCase(anime.status)}
            </span>
            {anime.seasonYear && <span className="text-muted">{anime.seasonYear}</span>}
          </div>

          {next && (
            <p className="nj-glass mt-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Episode {next.episode} airs {timeUntil(next.airingAt)}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {anime.episodeCount > 0 ? (
              <Link to={`/watch/${anime.id}/${startAt}`} className={`${btnPrimary} inline-flex items-center gap-1.5 px-5 py-2`}>
                <Icon name="play" size={14} filled />
                {resume ? `Continue · Episode ${startAt}` : "Watch now"}
              </Link>
            ) : (
              <button disabled className={`${btn} px-5 py-2`}>Not out yet</button>
            )}
            <SaveButton anime={anime} />
            {anime.trailerUrl && <TrailerButton url={anime.trailerUrl} title={title} />}
          </div>

          <ReadMore text={stripHtml(anime.description) || "No description available."} className="mt-5 max-w-3xl text-sm leading-relaxed text-text/80 2xl:max-w-4xl 2xl:text-base" />

          <div className="mt-4 flex flex-wrap gap-2">
            {anime.genres.map((g) => (
              <Link
                key={g}
                to={`/search?genres=${encodeURIComponent(g)}`}
                className="rounded-full border border-text/15 px-3 py-1 text-xs text-muted transition hover:border-accent hover:text-text active:scale-95"
              >
                {g}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <EpisodeList anime={anime} />
        <StoryLinks related={anime.related} />
        <AnimeInfo
          facts={[
            ["Format", titleCase(anime.format)],
            ["Episodes", formatEpisodes(anime)],
            ["Duration", anime.duration && `${anime.duration} min`],
            ["Aired", formatAired(anime)],
            ["Source", titleCase(anime.source)],
            ["Studio", anime.studios.nodes[0]?.name],
          ]}
        />
      </div>

      <div className="mt-12">
        {anime.characters.length > 0 && <CharacterList characters={anime.characters} />}
        {anime.related.length > 0 && <AnimeSection title="Related" items={anime.related} noteFor={(a) => relationLabel[a.id]} />}
        {anime.recommended.length > 0 && <AnimeSection title="You might also like" items={anime.recommended} />}
      </div>
    </article>
  );
}
