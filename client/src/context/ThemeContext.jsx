import { createContext, useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { applyThemeToDom, clearThemeFromDom } from "../lib/theme.js";
import Loading from "../components/ui/Loading.jsx";

export const ThemeContext = createContext(null);

// Applies this profile's active theme to the whole site
export function ThemeProvider({ profileId, children }) {
  const [active, setActive] = useState(null);
  const path = `/profiles/${profileId}/theme`;

  const load = useCallback(async (request) => {
    const result = await request;
    setActive(result);
    applyThemeToDom(result.theme);
  }, []);

  useEffect(() => {
    load(api(path));
    // Switching profiles removes this profile's look
    return clearThemeFromDom;
  }, [path, load]);

  const setActiveTheme = useCallback((themeId) => load(api(path, { method: "PUT", body: { themeId } })), [path, load]);
  const reload = useCallback(() => load(api(path)), [path, load]);

  if (!active) return <Loading />;

  return (
    <ThemeContext.Provider value={{ themeId: active.themeId, theme: active.theme, setActiveTheme, reload }}>
      {children}
    </ThemeContext.Provider>
  );
}
