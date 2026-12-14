import { HttpError } from "../lib/errors.js";
import { getAnime } from "../services/anilist/index.js";
import { buildStreamUrl, chooseInserts, chooseParams, insertsOf, insertValues, paramValues, previewStream, PLACEHOLDERS, TRACK } from "../services/stream.js";
import { getStream, saveStream } from "../storage/stream.js";

const describe = (stream) => ({ ...stream, configured: !!stream.url, preview: previewStream(stream), placeholders: { ...PLACEHOLDERS, [TRACK.name]: TRACK.description } });

export async function get() {
  return Response.json(describe(await getStream()));
}

export async function update(req) {
  return Response.json(describe(await saveStream(await req.json())));
}

// The player link for one episode of one anime (built here so the page never handles the template)
export async function watch(req, { query }) {
  const config = await getStream();
  if (!config.url) return Response.json({ configured: false });

  const id = Number(query.get("anilist"));
  const episode = Number(query.get("episode"));
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, "anilist must be a positive whole number");
  if (!Number.isInteger(episode) || episode < 1) throw new HttpError(400, "episode must be a positive whole number");

  const anime = await getAnime(id);
  if (anime.isAdult) throw new HttpError(404, "Not found");
  if (episode > anime.episodeCount) throw new HttpError(404, `Episode ${episode} isn't out yet`);

  // The picks (e.g. ?audio=dub) are checked against the saved choices; anything else falls back to the first one
  const chosen = chooseInserts(config, Object.fromEntries(insertsOf(config).map((i) => [i.name, query.get(i.name)])));
  // Picked parameters arrive as ?pick.<name>=<value> and are checked the same way
  const pickedParams = chooseParams(config, Object.fromEntries(config.params.filter((p) => p.pick).map((p) => [p.key, query.get(`pick.${p.key}`)])));
  const vars = { anilist: id, mal: anime.idMal, episode, title: anime.title.english || anime.title.romaji, ...insertValues(chosen) };
  const url = buildStreamUrl(config, vars, paramValues(pickedParams));
  return Response.json({ configured: true, url, sandbox: config.sandbox, inserts: chosen, params: pickedParams });
}
