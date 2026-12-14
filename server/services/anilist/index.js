import { anilistRequest } from "./client.js";
import { LIST_QUERY, DETAIL_QUERY } from "./queries.js";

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

export async function getAnime(id) {
  const data = await anilistRequest(DETAIL_QUERY, { id });
  return data.Media;
}
