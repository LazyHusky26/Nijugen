import { HttpError } from "../lib/errors.js";
import { listAnime, getAnime, getFeatured, getGenres, SORTS } from "../services/anilist/index.js";

const LISTS = ["trending", "popular", "season"];
const FORMATS = ["TV", "TV_SHORT", "MOVIE", "OVA", "ONA", "SPECIAL"];
const SEASONS = ["WINTER", "SPRING", "SUMMER", "FALL"];
const STATUSES = ["FINISHED", "RELEASING", "NOT_YET_RELEASED"];
const MAX_GENRES = 6;

// Returns the value if it's one of the allowed ones, nothing if absent, and a 400 otherwise
function oneOf(query, key, allowed) {
  const value = query.get(key);
  if (!value) return undefined;
  if (!allowed.includes(value)) throw new HttpError(400, `${key} must be one of ${allowed.join(", ")}`);
  return value;
}

function genresFrom(query) {
  const genres = (query.get("genres") ?? "").split(",").filter(Boolean);
  if (genres.length > MAX_GENRES) throw new HttpError(400, `Pick at most ${MAX_GENRES} genres`);
  if (!genres.every((g) => /^[A-Za-z][A-Za-z -]{0,29}$/.test(g))) throw new HttpError(400, "Invalid genre");
  return genres;
}

export async function list(req, { query }) {
  const data = await listAnime({
    list: oneOf(query, "list", LISTS),
    q: query.get("q") || undefined,
    genres: genresFrom(query),
    format: oneOf(query, "format", FORMATS),
    year: Number(query.get("year")) || undefined,
    season: oneOf(query, "season", SEASONS),
    status: oneOf(query, "status", STATUSES),
    sort: oneOf(query, "sort", Object.keys(SORTS)),
    page: Math.max(1, Number(query.get("page")) || 1),
    perPage: Math.min(50, Number(query.get("perPage")) || 18),
  });
  return Response.json(data);
}

export async function genres() {
  return Response.json(await getGenres());
}

export async function featured() {
  return Response.json(await getFeatured());
}

export async function detail(req, { params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return Response.json({ error: "Bad id" }, { status: 400 });
  return Response.json(await getAnime(id));
}
