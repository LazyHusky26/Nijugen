import { anilistRequest } from "./client.js";
import { LIST_QUERY, DETAIL_QUERY } from "./queries.js";

const SORTS = {
  trending: ["TRENDING_DESC"],
  popular: ["POPULARITY_DESC"],
};

function currentSeason() {
  const now = new Date();
  const seasons = ["WINTER", "SPRING", "SUMMER", "FALL"];
  return { season: seasons[Math.floor(now.getMonth() / 3)], seasonYear: now.getFullYear() };
}

// `list` is "trending" | "popular" | "season"; the rest are optional search filters
export async function listAnime({ list, q, genre, format, year, page = 1, perPage = 18 }) {
  const variables = { page, perPage, genre, format, seasonYear: year };

  if (q) {
    variables.search = q;
    variables.sort = ["SEARCH_MATCH"];
  } else if (list === "season") {
    Object.assign(variables, currentSeason(), { sort: SORTS.popular });
  } else {
    variables.sort = SORTS[list] ?? SORTS.popular;
  }

  const data = await anilistRequest(LIST_QUERY, variables);
  return data.Page;
}

export async function getAnime(id) {
  const data = await anilistRequest(DETAIL_QUERY, { id });
  return data.Media;
}
