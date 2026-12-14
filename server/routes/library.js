import { addRecent, clearRecent, getLibrary, removeSaved, saveAnime } from "../storage/library.js";

export async function get(req, { params }) {
  return Response.json(await getLibrary(params.id));
}

export async function save(req, { params }) {
  return Response.json(await saveAnime(params.id, await req.json()));
}

export async function unsave(req, { params }) {
  return Response.json(await removeSaved(params.id, params.animeId));
}

export async function view(req, { params }) {
  return Response.json(await addRecent(params.id, await req.json()));
}

export async function clearViews(req, { params }) {
  return Response.json(await clearRecent(params.id));
}
