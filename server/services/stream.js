import { HttpError } from "../lib/errors.js";

// What a stream link can contain: "{mal}" etc. are replaced per anime and episode
export const PLACEHOLDERS = {
  anilist: "AniList id",
  mal: "MyAnimeList id",
  episode: "episode number",
  title: "title",
};
// A ready-made insert: put {track} in the link (or a parameter value) and the watch page gets a Track dropdown
export const TRACK = {
  name: "track",
  label: "Track",
  options: ["sub", "hsub", "ssub", "dub"],
  labels: { sub: "Sub", hsub: "Hard sub", ssub: "Soft sub", dub: "Dub" },
  dropdown: true,
  description: "sub selects an available subtitled version. Use hsub for hard subtitles, ssub for soft subtitles, or dub for dubbed audio.",
};
const MAX_INSERTS = 5;
const MAX_OPTIONS = 20; // choices per insert
const MAX_PARAMS = 12;
const MAX_VALUES = 20; // per parameter
const JOINS = ["repeat", "comma"]; // several values as name=a&name=b, or name=a,b
const SAMPLE = { anilist: 21, mal: 21, episode: 1, title: "One Piece" };
const TOKEN = /\{([^{}]*)\}/g;

export const PARAM_KEY = /^[\w.[\]-]{1,60}$/;
const INSERT_NAME = /^[a-z][a-z0-9_]{0,19}$/;
// A name the user may give their own insert (not a built-in placeholder, and not the ready-made track)
export const isInsertName = (name) => typeof name === "string" && INSERT_NAME.test(name) && !(name in PLACEHOLDERS) && name !== TRACK.name;
// A name a saved pick may use: the user's own inserts, or track
export const isChoiceName = (name) => isInsertName(name) || name === TRACK.name;

const names = (text) => [...text.matchAll(TOKEN)].map((m) => m[1]);

// Replaces each {name}; `encode` makes the value safe for where it goes
function fill(text, vars, encode) {
  return text.replace(TOKEN, (_, name) => {
    if (vars[name] == null) throw new HttpError(404, `This anime has no ${PLACEHOLDERS[name] ?? name}, which your stream link needs ({${name}})`);
    return encode(String(vars[name]));
  });
}

function checkPlaceholders(text, where, allowed) {
  for (const name of names(text)) {
    if (!allowed.includes(name)) {
      throw new HttpError(400, `${where} has an unknown {${name}}. You can use: ${allowed.map((n) => `{${n}}`).join(", ")}`);
    }
  }
}

// The user's own placeholders: [{ name, options: [..] }]; the first option is the default
function validateInserts(input) {
  if (input === undefined) return [];
  if (!Array.isArray(input)) throw new HttpError(400, "inserts must be a list");
  const inserts = input
    .map((i) => ({
      name: String(i?.name ?? "").trim(),
      options: [...new Set((Array.isArray(i?.options) ? i.options : []).map((o) => String(o ?? "").trim()).filter(Boolean))],
    }))
    .filter((i) => i.name || i.options.length);
  if (inserts.length > MAX_INSERTS) throw new HttpError(400, `At most ${MAX_INSERTS} inserts`);

  const seen = new Set();
  for (const { name, options } of inserts) {
    if (!isInsertName(name)) throw new HttpError(400, `"${name}" isn't a valid insert name (lowercase letters, numbers and _, starting with a letter, and not ${Object.keys(PLACEHOLDERS).join("/")})`);
    if (seen.has(name)) throw new HttpError(400, `There are two inserts called ${name}`);
    seen.add(name);
    if (!options.length) throw new HttpError(400, `${name} needs at least one choice`);
    if (options.length > MAX_OPTIONS) throw new HttpError(400, `${name} can have at most ${MAX_OPTIONS} choices`);
    if (options.some((o) => o.length > 60)) throw new HttpError(400, `A choice of ${name} is too long`);
  }
  return inserts;
}

// Every insert in play: the ready-made track when the link or a parameter value uses {track}, then the user's own
export function insertsOf(config) {
  const usesTrack = [config.url, ...config.params.flatMap((p) => p.values)].some((text) => names(text).includes(TRACK.name));
  return usesTrack ? [TRACK, ...config.inserts] : config.inserts;
}

// Each insert with the choice in effect: `requested` is { name: value }; anything not among the options falls back to the first
export function chooseInserts(config, requested = {}) {
  return insertsOf(config).map(({ name, options, label, labels, dropdown }) => ({
    name, options, label, labels, dropdown,
    value: options.includes(requested[name]) ? requested[name] : options[0],
  }));
}
// The parameters set to be picked on the watch page, each with the choice in effect (`requested` is { name: value })
export function chooseParams(config, requested = {}) {
  return config.params.filter((p) => p.pick).map(({ key, values }) => ({ key, options: values, value: values.includes(requested[key]) ? requested[key] : values[0] }));
}
export const paramValues = (chosen) => Object.fromEntries(chosen.map((c) => [c.key, c.value]));
const insertValues = (chosen) => Object.fromEntries(chosen.map((c) => [c.name, c.value]));

// Checks what the settings form sent and returns a clean { url, inserts, params, sandbox }; an empty url means "not set up"
export function validateStream(input) {
  if (!input || typeof input !== "object") throw new HttpError(400, "Expected stream settings");

  const inserts = validateInserts(input.inserts);
  const allowed = [...Object.keys(PLACEHOLDERS), TRACK.name, ...inserts.map((i) => i.name)];

  const url = typeof input.url === "string" ? input.url.trim() : "";
  if (url.length > 1000) throw new HttpError(400, "The link is too long");

  if (!Array.isArray(input.params)) throw new HttpError(400, "params must be a list");
  const params = input.params
    .map((p) => ({
      key: String(p?.key ?? "").trim(),
      values: (Array.isArray(p?.values) ? p.values : []).map((v) => String(v ?? "").trim()).filter(Boolean),
      join: JOINS.includes(p?.join) ? p.join : "repeat",
      pick: p?.pick === true, // choose one of the values on the watch page instead of sending them all
    }))
    .filter((p) => p.key || p.values.length);
  if (params.length > MAX_PARAMS) throw new HttpError(400, `At most ${MAX_PARAMS} parameters`);

  const pickKeys = new Set();
  for (const { key, values, pick } of params) {
    if (pick && pickKeys.has(key)) throw new HttpError(400, `Two parameters called ${key} are both set to be picked on the watch page`);
    if (pick) pickKeys.add(key);
    if (!PARAM_KEY.test(key)) throw new HttpError(400, `"${key}" isn't a valid parameter name (letters, numbers and . _ - [ ] only)`);
    if (!values.length) throw new HttpError(400, `${key} needs at least one value`);
    if (values.length > MAX_VALUES) throw new HttpError(400, `${key} can have at most ${MAX_VALUES} values`);
    for (const value of values) {
      if (value.length > 500) throw new HttpError(400, `A value of ${key} is too long`);
      checkPlaceholders(value, `A value of ${key}`, allowed);
    }
  }

  if (url) {
    if (!/^https?:\/\//i.test(url)) throw new HttpError(400, "The link must start with http:// or https://");
    checkPlaceholders(url, "The link", allowed);
    // A placeholder in the address part could point the player somewhere else entirely
    if (/[{}]/.test(url.replace(/^https?:\/\//i, "").split(/[/?#]/)[0])) throw new HttpError(400, "Placeholders can go in the path or query, not in the website address");
    try {
      buildStreamUrl({ url, params }, { ...SAMPLE, ...insertValues(chooseInserts({ url, params, inserts })) });
    } catch {
      throw new HttpError(400, "That doesn't look like a valid link");
    }
  }

  return { url, inserts, params, sandbox: input.sandbox !== false };
}

// The final player link for one episode; throws a 404 if the link needs something this anime doesn't have
// `picks` is { parameter name: chosen value } for the parameters set to be picked on the watch page (anything unlisted uses the first value)
export function buildStreamUrl(config, vars, picks = {}) {
  const url = new URL(fill(config.url, vars, encodeURIComponent));
  for (const { key, values, join, pick } of config.params) {
    const sent = pick ? [values.includes(picks[key]) ? picks[key] : values[0]] : values;
    const filled = sent.map((value) => fill(value, vars, (v) => v));
    if (join === "comma") url.searchParams.append(key, filled.join(","));
    else for (const value of filled) url.searchParams.append(key, value);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new HttpError(400, "The link must be http or https");
  return url.toString();
}

// An example link (a known anime) so the settings page can show what will be built
export const previewStream = (config) => (config.url ? buildStreamUrl(config, { ...SAMPLE, ...insertValues(chooseInserts(config)) }) : null);
export { insertValues };
