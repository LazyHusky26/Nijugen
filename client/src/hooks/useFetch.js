import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

// Loads `path` from our server; pass null to skip. Re-runs whenever the path changes
export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: !!path, error: null });

  useEffect(() => {
    if (!path) return;
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    api(path)
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ data: null, loading: false, error }));

    // Ignore the result if the page changed before the request finished
    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}
