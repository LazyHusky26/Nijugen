import { cached } from "../../lib/cache.js";
import { HttpError } from "../../lib/errors.js";

const ANILIST_URL = "https://graphql.anilist.co";

// Sends a GraphQL query to AniList; identical requests are cached for `ttlMs`
export function anilistRequest(query, variables = {}, ttlMs = 10 * 60 * 1000) {
  const key = query + JSON.stringify(variables);

  return cached(key, ttlMs, async () => {
    const res = await fetch(ANILIST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query, variables }),
    });

    if (res.status === 429) throw new HttpError(502, "AniList rate limit hit, try again in a minute");
    const json = await res.json();
    if (!res.ok || json.errors) {
      throw new HttpError(502, json.errors?.[0]?.message ?? `AniList error ${res.status}`);
    }
    return json.data;
  });
}
