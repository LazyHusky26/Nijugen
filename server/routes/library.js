import { addRecent, clearRecent, clearSaved, clearWatching, getLibrary, markWatching, removeSaved, removeWatching, saveAnime } from "../storage/library.js";

export async function get(req, { params }) {
  return Response.json(await getLibrary(params.id));
}

export async function save(req, { params }) {
  return Response.json(await saveAnime(params.id, await req.json()));
}

export async function unsave(req, { params }) {
  return Response.json(await removeSaved(params.id, params.animeId));
}

export async function clearAllSaved(req, { params }) {
  return Response.json(await clearSaved(params.id));
}

export async function view(req, { params }) {
  return Response.json(await addRecent(params.id, await req.json()));
}

export async function clearViews(req, { params }) {
  return Response.json(await clearRecent(params.id));
}

export async function watch(req, { params }) {
  const { anime, episode } = await req.json();
  return Response.json(await markWatching(params.id, anime, episode));
}

export async function unwatch(req, { params }) {
  return Response.json(await removeWatching(params.id, params.animeId));
}

export async function clearWatched(req, { params }) {
  return Response.json(await clearWatching(params.id));
}
