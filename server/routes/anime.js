import { listAnime, getAnime } from "../services/anilist/index.js";

export async function list(req, { query }) {
  const data = await listAnime({
    list: query.get("list") ?? undefined,
    q: query.get("q") || undefined,
    genre: query.get("genre") || undefined,
    format: query.get("format") || undefined,
    year: Number(query.get("year")) || undefined,
    page: Number(query.get("page")) || 1,
    perPage: Number(query.get("perPage")) || 18,
  });
  return Response.json(data);
}

export async function detail(req, { params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return Response.json({ error: "Bad id" }, { status: 400 });
  return Response.json(await getAnime(id));
}
