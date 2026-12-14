import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch.js";
import { useLibrary } from "../hooks/useLibrary.js";
import SaveButton from "../components/anime/SaveButton.jsx";
import AnimeSection from "../components/anime/AnimeSection.jsx";
import CharacterList from "../components/anime/CharacterList.jsx";
import { btn } from "../lib/styles.js";
import { displayTitle, stripHtml, titleCase } from "../lib/anime.js";
import Loading from "../components/ui/Loading.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";

const RELATION_LABELS = {
  PREQUEL: "Prequel", SEQUEL: "Sequel", PARENT: "Main story", SIDE_STORY: "Side story", SPIN_OFF: "Spin-off",
  ALTERNATIVE: "Alternative", SUMMARY: "Recap", CHARACTER: "Same characters", OTHER: "Related",
};

export default function AnimeDetailPage() {
  const { id } = useParams();
  const { data: anime, loading, error } = useFetch(`/anime/${id}`);
  const { trackView } = useLibrary();

  // Opening an anime adds it to "Recently viewed"
  useEffect(() => {
    if (anime) trackView(anime);
  }, [anime, trackView]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage error={error} />;
  if (!anime) return null;

  const title = displayTitle(anime.title);
  const relationLabel = Object.fromEntries(anime.related.map((r) => [r.id, RELATION_LABELS[r.relationType]]));
  const facts = [
    titleCase(anime.format),
    titleCase(anime.status),
    anime.episodes && `${anime.episodes} episodes`,
    anime.duration && `${anime.duration} min`,
    anime.season && `${titleCase(anime.season)} ${anime.seasonYear}`,
    anime.studios.nodes[0]?.name,
  ].filter(Boolean);

  return (
    <article>
      {anime.bannerImage && (
        <img src={anime.bannerImage} alt="" className="mb-6 h-48 w-full rounded-xl object-cover md:h-64" />
      )}

      <div className="flex flex-col gap-6 md:flex-row">
        <img src={anime.coverImage.extraLarge} alt={title} className="w-48 flex-none self-start rounded-lg" />

        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          {anime.title.romaji !== title && <p className="text-muted">{anime.title.romaji}</p>}

          <p className="mt-3 text-sm text-muted">
            {anime.averageScore && <span className="font-semibold text-accent">{anime.averageScore}% · </span>}
            {facts.join(" · ")}
          </p>

          {anime.nextAiringEpisode && (
            <p className="mt-2 text-sm">
              Episode {anime.nextAiringEpisode.episode} airs{" "}
              {new Date(anime.nextAiringEpisode.airingAt * 1000).toLocaleString()}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <SaveButton anime={anime} />
            {anime.trailerUrl && (
              <a href={anime.trailerUrl} target="_blank" rel="noopener noreferrer" className={`${btn} inline-block`}>
                Watch trailer ↗
              </a>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {anime.genres.map((g) => (
              <span key={g} className="rounded-full bg-surface px-3 py-1 text-xs">{g}</span>
            ))}
          </div>

          <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-muted">
            {stripHtml(anime.description) || "No description available."}
          </p>
        </div>
      </div>

      <div className="mt-10">
        {anime.characters.length > 0 && <CharacterList characters={anime.characters} />}
        {anime.related.length > 0 && <AnimeSection title="Related" items={anime.related} noteFor={(a) => relationLabel[a.id]} />}
        {anime.recommended.length > 0 && <AnimeSection title="You might also like" items={anime.recommended} />}
      </div>
    </article>
  );
}
