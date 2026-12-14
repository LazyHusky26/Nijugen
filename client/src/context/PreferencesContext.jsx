import { createContext, useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";
import Loading from "../components/ui/Loading.jsx";

export const PreferencesContext = createContext(null);

// This profile's personal settings (e.g. effects on/off); mount with key={profileId} so switching profiles reloads them
export function PreferencesProvider({ profileId, children }) {
  const [prefs, setPrefs] = useState(null);
  const path = `/profiles/${profileId}/preferences`;

  useEffect(() => {
    api(path).then(setPrefs);
  }, [path]);

  // Updates the screen right away, then confirms with the server (and rolls back if it fails)
  const updatePreferences = useCallback(
    async (patch) => {
      setPrefs((current) => ({ ...current, ...patch }));
      try {
        setPrefs(await api(path, { method: "PUT", body: patch }));
      } catch (err) {
        api(path).then(setPrefs);
        throw err;
      }
    },
    [path],
  );

  if (!prefs) return <Loading />;

  return <PreferencesContext.Provider value={{ prefs, updatePreferences }}>{children}</PreferencesContext.Provider>;
}
