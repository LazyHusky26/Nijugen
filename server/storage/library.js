import { HttpError } from "../lib/errors.js";
import { dataPath, readJson, writeJson } from "./files.js";
import { getProfile } from "./profiles.js";

const MAX_RECENT = 24;
const MAX_SAVED = 1000;
const MAX_WATCHING = 24;
const MAX_SEEN = 2000; // episode numbers remembered per anime
const MAX_LISTS = 20;
const MAX_LIST_ITEMS = 500;
const MAX_LIST_NAME = 40;

const libraryFile = (profileId) => dataPath("profiles", profileId, "library.json");

// Changes to one profile's file run one after another, so two quick clicks can't overwrite each other
const queues = new Map();
function exclusive(profileId, task) {
  const run = (queues.get(profileId) ?? Promise.resolve()).then(task);
  queues.set(profileId, run.catch(() => {}));
  return run;
}

const text = (value, max) => (typeof value === "string" && value.length <= max ? value : null);
const whole = (value) => (Number.isInteger(value) && value >= 0 && value < 1e6 ? value : null);

// Keeps only what a card needs (so lists draw without asking AniList again) and checks every piece
export function toSnapshot(input) {
  if (!input || typeof input !== "object") throw new HttpError(400, "Expected an anime object");
  if (!Number.isInteger(input.id) || input.id <= 0) throw new HttpError(400, "id must be a positive whole number");

  const cover = text(input.coverImage?.large, 500);
  if (!cover?.startsWith("https://")) throw new HttpError(400, "coverImage.large must be an https URL");

  const romaji = text(input.title?.romaji, 300);
  const english = text(input.title?.english, 300);
  if (!romaji && !english) throw new HttpError(400, "title is required");

  return {
    id: input.id,
    title: { romaji, english },
    coverImage: { large: cover },
    format: text(input.format, 30),
    episodes: whole(input.episodes),
    averageScore: whole(input.averageScore),
  };
}

async function read(profileId) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  const data = await readJson(libraryFile(profileId), {});
  return { saved: data.saved ?? [], recent: data.recent ?? [], watching: data.watching ?? [], lists: data.lists ?? [] };
}

// Reads, changes and saves in one locked step; returns the new library
function change(profileId, edit) {
  return exclusive(profileId, async () => {
    const library = await read(profileId);
    edit(library);
    await writeJson(libraryFile(profileId), library);
    return library;
  });
}

export const getLibrary = (profileId) => read(profileId);

export const saveAnime = (profileId, input) => {
  const anime = toSnapshot(input);
  return change(profileId, (library) => {
    if (library.saved.some((a) => a.id === anime.id)) return;
    if (library.saved.length >= MAX_SAVED) throw new HttpError(400, "Your list is full");
    library.saved.unshift(anime);
  });
};

export const removeSaved = (profileId, animeId) =>
  change(profileId, (library) => {
    library.saved = library.saved.filter((a) => a.id !== Number(animeId));
  });

// Opening an anime moves it to the front of "recently viewed"
export const addRecent = (profileId, input) => {
  const anime = toSnapshot(input);
  return change(profileId, (library) => {
    library.recent = [anime, ...library.recent.filter((a) => a.id !== anime.id)].slice(0, MAX_RECENT);
  });
};

export const clearSaved = (profileId) =>
  change(profileId, (library) => {
    library.saved = [];
  });

export const clearRecent = (profileId) =>
  change(profileId, (library) => {
    library.recent = [];
  });

// Opening an episode: the anime moves to the front of "Continue watching", remembering the episode and which ones you've opened.
// Resolves to { library, fresh }; fresh is true when this episode hadn't been opened before (the stats count only those)
export const markWatching = async (profileId, input, episode) => {
  const anime = toSnapshot(input);
  if (!Number.isInteger(episode) || episode < 1 || episode > 99999) throw new HttpError(400, "episode must be a positive whole number");
  let fresh = false;
  const library = await change(profileId, (library) => {
    const before = library.watching.find((a) => a.id === anime.id);
    fresh = !before?.seen?.includes(episode);
    const seen = [...new Set([...(before?.seen ?? []), episode])].sort((a, b) => a - b).slice(-MAX_SEEN);
    library.watching = [{ ...anime, episode, seen }, ...library.watching.filter((a) => a.id !== anime.id)].slice(0, MAX_WATCHING);
  });
  return { library, fresh };
};

export const removeWatching = (profileId, animeId) =>
  change(profileId, (library) => {
    library.watching = library.watching.filter((a) => a.id !== Number(animeId));
  });

export const clearWatching = (profileId) =>
  change(profileId, (library) => {
    library.watching = [];
  });

// Your own lists: { id, name, items: [anime] }. "My List" is `saved`; these sit beside it

// A list's name, trimmed; it can't be empty, too long, or match another list (or "My List")
function listName(value, library, exceptId = null) {
  const name = typeof value === "string" ? value.trim() : "";
  if (!name || name.length > MAX_LIST_NAME) throw new HttpError(400, `The name must be 1-${MAX_LIST_NAME} characters`);
  const taken = [{ name: "My List" }, ...library.lists.filter((l) => l.id !== exceptId)];
  if (taken.some((l) => l.name.toLowerCase() === name.toLowerCase())) throw new HttpError(400, "You already have a list with that name");
  return name;
}

function findList(library, listId) {
  const list = library.lists.find((l) => l.id === listId);
  if (!list) throw new HttpError(404, "List not found");
  return list;
}

function putInList(list, anime) {
  if (list.items.some((a) => a.id === anime.id)) return;
  if (list.items.length >= MAX_LIST_ITEMS) throw new HttpError(400, "That list is full");
  list.items.unshift(anime);
}

// `input` is optional: the anime to put in the new list straight away
export const createList = (profileId, name, input) => {
  const anime = input ? toSnapshot(input) : null;
  return change(profileId, (library) => {
    if (library.lists.length >= MAX_LISTS) throw new HttpError(400, `You can have up to ${MAX_LISTS} lists`);
    const list = { id: crypto.randomUUID(), name: listName(name, library), items: [] };
    if (anime) putInList(list, anime);
    library.lists.push(list);
  });
};

export const renameList = (profileId, listId, name) =>
  change(profileId, (library) => {
    const list = findList(library, listId);
    list.name = listName(name, library, listId);
  });

export const deleteList = (profileId, listId) =>
  change(profileId, (library) => {
    findList(library, listId);
    library.lists = library.lists.filter((l) => l.id !== listId);
  });

export const addToList = (profileId, listId, input) => {
  const anime = toSnapshot(input);
  return change(profileId, (library) => putInList(findList(library, listId), anime));
};

export const removeFromList = (profileId, listId, animeId) =>
  change(profileId, (library) => {
    const list = findList(library, listId);
    list.items = list.items.filter((a) => a.id !== Number(animeId));
  });
