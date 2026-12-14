import { anilistRequest } from "./client.js";
import { LIST_QUERY, DETAIL_QUERY, FEATURED_QUERY } from "./queries.js";

// Sorts a search can ask for (keys are what the API accepts)
export const SORTS = {
  relevance: ["SEARCH_MATCH"],
  popular: ["POPULARITY_DESC"],
  trending: ["TRENDING_DESC"],
  score: ["SCORE_DESC"],
  newest: ["START_DATE_DESC"],
  title: ["TITLE_ROMAJI"],
};

function currentSeason() {
  const now = new Date();
  const seasons = ["WINTER", "SPRING", "SUMMER", "FALL"];
  return { season: seasons[Math.floor(now.getMonth() / 3)], seasonYear: now.getFullYear() };
}

// `list` is "trending" | "popular" | "season" (the home rows); the rest are optional search filters.
// `genres` is an array and means "has all of these"
export async function listAnime({ list, q, genres, format, year, season, status, sort, page = 1, perPage = 18 }) {
  const variables = { page, perPage, genres: genres?.length ? genres : undefined, format, seasonYear: year, season, status };

  if (q) variables.search = q;

  if (list === "season" && !season && !year) Object.assign(variables, currentSeason());

  // An explicit sort wins; otherwise a search ranks by match and everything else by popularity
  const fallback = q ? "relevance" : list === "trending" ? "trending" : "popular";
  const chosen = sort === "relevance" && !q ? "popular" : (sort ?? fallback);
  variables.sort = SORTS[chosen];

  const data = await anilistRequest(LIST_QUERY, variables);
  return data.Page;
}

// Related titles in the order people care about (story order first)
const RELATION_ORDER = ["PREQUEL", "SEQUEL", "PARENT", "SIDE_STORY", "SPIN_OFF", "ALTERNATIVE", "SUMMARY", "CHARACTER", "OTHER"];

// One trending title with a banner for the home page; the pick changes daily but stays put within a day
export async function getFeatured() {
  const data = await anilistRequest(FEATURED_QUERY, {});
  const candidates = data.Page.media.filter((m) => m.bannerImage && m.description).slice(0, 6);
  if (!candidates.length) return null;
  const day = Math.floor(Date.now() / 86_400_000);
  return candidates[day % candidates.length];
}

const withoutAdult = (media) => media && !media.isAdult;

// The anime plus tidy extras: related titles, recommendations, main characters and a trailer link
export async function getAnime(id) {
  const { Media: media } = await anilistRequest(DETAIL_QUERY, { id });
  const { relations, recommendations, characters, trailer, ...anime } = media;

  const related = relations.edges
    .filter((e) => e.node.type === "ANIME" && withoutAdult(e.node) && RELATION_ORDER.includes(e.relationType))
    .sort((a, b) => RELATION_ORDER.indexOf(a.relationType) - RELATION_ORDER.indexOf(b.relationType))
    .map((e) => ({ ...e.node, relationType: e.relationType }));

  const recommended = recommendations.nodes
    .filter((n) => n.rating > 0 && withoutAdult(n.mediaRecommendation))
    .map((n) => n.mediaRecommendation)
    .slice(0, 12);

  return {
    ...anime,
    related,
    recommended,
    characters: characters.edges.map((e) => ({ id: e.node.id, name: e.node.name.full, image: e.node.image.medium, role: e.role })),
    trailerUrl: trailer?.site === "youtube" && /^[\w-]{6,20}$/.test(trailer.id) ? `https://www.youtube.com/watch?v=${trailer.id}` : null,
  };
}
