import { HttpError } from "../lib/errors.js";
import { dayKey } from "../lib/periods.js";
import { dataPath, readJson, writeJson } from "./files.js";
import { getProfile } from "./profiles.js";

// What the stats are made from: every new episode opened, counted per day, plus a little about each anime.
// { anime: { "<id>": { title, cover, genres, minutes } }, days: { "2026-12-15": { "<id>": episodesOpened } } }
const activityFile = (profileId) => dataPath("profiles", profileId, "activity.json");

const queues = new Map();
function exclusive(profileId, task) {
  const run = (queues.get(profileId) ?? Promise.resolve()).then(task);
  queues.set(profileId, run.catch(() => {}));
  return run;
}

const EMPTY = () => ({ anime: {}, days: {} });

export async function getActivity(profileId) {
  if (!(await getProfile(profileId))) throw new HttpError(404, "Profile not found");
  const data = await readJson(activityFile(profileId), null);
  return data ? { anime: data.anime ?? {}, days: data.days ?? {} } : EMPTY();
}

// Only this year and last year are kept, and anime no day mentions anymore are dropped
function prune(activity, now) {
  const oldest = `${now.getFullYear() - 1}-01-01`;
  for (const key of Object.keys(activity.days)) if (key < oldest) delete activity.days[key];
  const used = new Set(Object.values(activity.days).flatMap((day) => Object.keys(day)));
  for (const id of Object.keys(activity.anime)) if (!used.has(id)) delete activity.anime[id];
}

const cleanGenres = (genres) => (Array.isArray(genres) ? genres.filter((g) => typeof g === "string" && g.length <= 40).slice(0, 12) : []);
const cleanMinutes = (minutes) => (Number.isInteger(minutes) && minutes > 0 && minutes < 1000 ? minutes : null);

// Counts one newly opened episode today. `anime` is a checked snapshot; `meta` is { genres, minutes } from AniList
export function recordEpisode(profileId, anime, meta, now = new Date()) {
  return exclusive(profileId, async () => {
    const activity = await getActivity(profileId);
    activity.anime[anime.id] = {
      title: anime.title,
      cover: anime.coverImage.large,
      genres: cleanGenres(meta?.genres),
      minutes: cleanMinutes(meta?.minutes),
    };
    const day = (activity.days[dayKey(now)] ??= {});
    day[anime.id] = (day[anime.id] ?? 0) + 1;
    prune(activity, now);
    await writeJson(activityFile(profileId), activity);
  });
}

export function clearActivity(profileId) {
  return exclusive(profileId, async () => {
    await getActivity(profileId); // 404 for an unknown profile
    await writeJson(activityFile(profileId), EMPTY());
  });
}
