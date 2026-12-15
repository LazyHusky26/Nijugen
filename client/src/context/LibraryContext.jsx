import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";

export const LibraryContext = createContext(null);

const EMPTY = { saved: [], recent: [], watching: [], lists: [] };

// Only what a card needs; the server keeps this small copy so lists don't need AniList again
const slim = (a) => ({
  id: a.id,
  title: { romaji: a.title.romaji, english: a.title.english },
  coverImage: { large: a.coverImage.large },
  format: a.format,
  episodes: a.episodes,
  averageScore: a.averageScore,
});

// This profile's lists and recently viewed anime; mount with key={profileId} like the preferences
export function LibraryProvider({ profileId, children }) {
  const [library, setLibrary] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [picking, setPicking] = useState(null); // the anime the "Save to list" pop-up is open for
  const base = `/profiles/${profileId}/library`;

  const reload = useCallback(() => api(base).then(setLibrary).catch(() => {}), [base]); // the site still works if this fails

  useEffect(() => {
    reload().finally(() => setReady(true));
  }, [reload]);

  // Every anime in My List or in any of your own lists
  const listedIds = useMemo(
    () => new Set([...library.saved, ...library.lists.flatMap((l) => l.items)].map((a) => a.id)),
    [library.saved, library.lists],
  );

  // Shows `guess` right away (when given), then the server's answer; a failure reloads the real state
  const sync = useCallback(
    async (guess, request) => {
      if (guess) setLibrary(guess);
      try {
        const next = await request();
        setLibrary(next);
        return next;
      } catch (err) {
        reload();
        throw err;
      }
    },
    [reload],
  );

  // "saved" is My List; anything else is the id of one of your own lists
  const itemsOf = (lib, listId) => (listId === "saved" ? lib.saved : lib.lists.find((l) => l.id === listId)?.items ?? []);
  const withItems = (lib, listId, items) =>
    listId === "saved" ? { ...lib, saved: items } : { ...lib, lists: lib.lists.map((l) => (l.id === listId ? { ...l, items } : l)) };

  // Adds the anime to the list, or takes it out if it's already there; resolves to true when added
  const toggleInList = useCallback(
    async (listId, anime) => {
      const adding = !itemsOf(library, listId).some((a) => a.id === anime.id);
      const url = listId === "saved" ? `${base}/saved` : `${base}/lists/${listId}/items`;
      await sync(
        (cur) => withItems(cur, listId, adding ? [slim(anime), ...itemsOf(cur, listId)] : itemsOf(cur, listId).filter((a) => a.id !== anime.id)),
        () => (adding ? api(url, { method: "POST", body: slim(anime) }) : api(`${url}/${anime.id}`, { method: "DELETE" })),
      );
      return adding;
    },
    [base, library, sync],
  );

  // Resolves to the new library; the new list is its last one. `anime` is optional: put it in the list straight away
  const createList = useCallback(
    (name, anime) => sync(null, () => api(`${base}/lists`, { method: "POST", body: { name, anime: anime && slim(anime) } })),
    [base, sync],
  );

  const renameList = useCallback(
    (listId, name) => sync(null, () => api(`${base}/lists/${listId}`, { method: "PUT", body: { name } })),
    [base, sync],
  );

  const deleteList = useCallback(
    (listId) =>
      sync(
        (cur) => ({ ...cur, lists: cur.lists.filter((l) => l.id !== listId) }),
        () => api(`${base}/lists/${listId}`, { method: "DELETE" }),
      ),
    [base, sync],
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
      ready,
      picking,
      openPicker: setPicking,
      closePicker: () => setPicking(null),
      isSaved: (id) => listedIds.has(id), // in My List or any of your lists
      watchingFor: (id) => library.watching.find((a) => a.id === id),
      toggleInList, createList, renameList, deleteList, trackView, trackWatch, clearWatching, clearRecent, clearSaved,
    }),
    [library, ready, picking, listedIds, toggleInList, createList, renameList, deleteList, trackView, trackWatch, clearWatching, clearRecent, clearSaved],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}
