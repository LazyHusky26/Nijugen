import { getAnime } from "../services/anilist/index.js";
import { recordEpisode } from "../storage/activity.js";
import {
  addRecent, addToList, clearRecent, clearSaved, clearWatching, createList, deleteList, getLibrary,
  markWatching, removeFromList, removeSaved, removeWatching, renameList, saveAnime, toSnapshot,
} from "../storage/library.js";

// A newly opened episode goes into the activity record with the anime's genres and length. They're looked up here,
// not taken from the page. If AniList can't be reached the episode still counts, just without them
async function logEpisode(profileId, anime) {
  try {
    let meta = { genres: [], minutes: null };
    try {
      const full = await getAnime(anime.id);
      meta = { genres: full.genres, minutes: full.duration };
    } catch (err) {
      console.error("Activity: couldn't look up the anime:", err.message);
    }
    await recordEpisode(profileId, toSnapshot(anime), meta);
  } catch (err) {
    console.error("Activity: couldn't record the episode:", err.message);
  }
}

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
  const { library, fresh } = await markWatching(params.id, anime, episode);
  if (fresh) logEpisode(params.id, anime); // not awaited: the answer shouldn't wait for AniList
  return Response.json(library);
}

export async function unwatch(req, { params }) {
  return Response.json(await removeWatching(params.id, params.animeId));
}

export async function clearWatched(req, { params }) {
  return Response.json(await clearWatching(params.id));
}

export async function newList(req, { params }) {
  const { name, anime } = await req.json();
  return Response.json(await createList(params.id, name, anime), { status: 201 });
}

export async function editList(req, { params }) {
  const { name } = await req.json();
  return Response.json(await renameList(params.id, params.listId, name));
}

export async function removeList(req, { params }) {
  return Response.json(await deleteList(params.id, params.listId));
}

export async function listAdd(req, { params }) {
  return Response.json(await addToList(params.id, params.listId, await req.json()));
}

export async function listRemove(req, { params }) {
  return Response.json(await removeFromList(params.id, params.listId, params.animeId));
}
