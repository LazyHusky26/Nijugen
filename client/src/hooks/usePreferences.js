import { useContext } from "react";
import { PreferencesContext } from "../context/PreferencesContext.jsx";

export function usePreferences() {
  return useContext(PreferencesContext);
}
