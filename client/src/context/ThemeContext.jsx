import { createContext, useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { applyThemeToDom, clearThemeFromDom } from "../lib/theme.js";
import Loading from "../components/ui/Loading.jsx";

export const ThemeContext = createContext(null);

// Loads this profile's saved theme and applies it; `applyTheme` is for live previews
export function ThemeProvider({ profileId, children }) {
  const [savedTheme, setSavedTheme] = useState(null);

  useEffect(() => {
    api(`/profiles/${profileId}/theme`).then((theme) => {
      setSavedTheme(theme);
      applyThemeToDom(theme);
    });
    // Switching profiles removes this profile's look
    return clearThemeFromDom;
  }, [profileId]);

  const saveTheme = useCallback(
    async (theme) => {
      const saved = await api(`/profiles/${profileId}/theme`, { method: "PUT", body: theme });
      setSavedTheme(saved);
      applyThemeToDom(saved);
      return saved;
    },
    [profileId],
  );

  if (!savedTheme) return <Loading />;

  return (
    <ThemeContext.Provider value={{ savedTheme, saveTheme, applyTheme: applyThemeToDom }}>
      {children}
    </ThemeContext.Provider>
  );
}
