import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";

export const LibraryContext = createContext(null);

const EMPTY = { saved: [], recent: [], watching: [] };

// Only what a card needs; the server keeps this small copy so lists don't need AniList again
const slim = (a) => ({
  id: a.id,
  title: { romaji: a.title.romaji, english: a.title.english },
  coverImage: { large: a.coverImage.large },
  format: a.format,
  episodes: a.episodes,
  averageScore: a.averageScore,
});

// This profile's saved list and recently viewed anime; mount with key={profileId} like the preferences
export function LibraryProvider({ profileId, children }) {
  const [library, setLibrary] = useState(EMPTY);
  const base = `/profiles/${profileId}/library`;

  useEffect(() => {
    api(base).then(setLibrary).catch(() => {}); // the site still works if this fails to load
  }, [base]);

  const savedIds = useMemo(() => new Set(library.saved.map((a) => a.id)), [library.saved]);

  // Updates the screen right away, then confirms with the server (and reloads if it fails)
  const toggleSaved = useCallback(
    async (anime) => {
      const adding = !savedIds.has(anime.id);
      setLibrary((cur) => ({
        ...cur,
        saved: adding ? [slim(anime), ...cur.saved] : cur.saved.filter((a) => a.id !== anime.id),
      }));
      try {
        const next = adding
          ? await api(`${base}/saved`, { method: "POST", body: slim(anime) })
          : await api(`${base}/saved/${anime.id}`, { method: "DELETE" });
        setLibrary(next);
        return adding;
      } catch (err) {
        api(base).then(setLibrary).catch(() => {});
        throw err;
      }
    },
    [base, savedIds],
  );

  const trackView = useCallback(
    (anime) => {
      api(`${base}/recent`, { method: "POST", body: slim(anime) }).then(setLibrary).catch(() => {});
    },
    [base],
  );

  // Remembers the episode just opened (and which ones you've opened) so "Continue watching" can pick up there
  const trackWatch = useCallback(
    (anime, episode) => {
      api(`${base}/watching`, { method: "POST", body: { anime: slim(anime), episode } }).then(setLibrary).catch(() => {});
    },
    [base],
  );

  const clearWatching = useCallback(async () => {
    setLibrary((cur) => ({ ...cur, watching: [] }));
    try {
      setLibrary(await api(`${base}/watching`, { method: "DELETE" }));
    } catch (err) {
      api(base).then(setLibrary).catch(() => {});
      throw err;
    }
  }, [base]);

  const clearRecent = useCallback(async () => {
    setLibrary((cur) => ({ ...cur, recent: [] }));
    try {
      setLibrary(await api(`${base}/recent`, { method: "DELETE" }));
    } catch (err) {
      api(base).then(setLibrary).catch(() => {});
      throw err;
    }
  }, [base]);

  const clearSaved = useCallback(async () => {
    setLibrary((cur) => ({ ...cur, saved: [] }));
    try {
      setLibrary(await api(`${base}/saved`, { method: "DELETE" }));
    } catch (err) {
      api(base).then(setLibrary).catch(() => {});
      throw err;
    }
  }, [base]);

  const value = useMemo(
    () => ({
      ...library,
      isSaved: (id) => savedIds.has(id),
      watchingFor: (id) => library.watching.find((a) => a.id === id),
      toggleSaved, trackView, trackWatch, clearWatching, clearRecent, clearSaved,
    }),
    [library, savedIds, toggleSaved, trackView, trackWatch, clearWatching, clearRecent, clearSaved],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}
