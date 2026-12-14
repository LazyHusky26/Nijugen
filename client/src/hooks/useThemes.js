import { useCallback, useEffect, useState } from "react";
import { listThemes } from "../lib/themeApi.js";

// The shared theme library (built-in + saved); call `reload` after changing it
export function useThemes() {
  const [themes, setThemes] = useState([]);

  const reload = useCallback(() => listThemes().then(setThemes), []);
  useEffect(() => {
    reload();
  }, [reload]);

  return { themes, reload };
}
