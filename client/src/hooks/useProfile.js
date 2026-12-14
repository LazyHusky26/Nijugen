import { useContext } from "react";
import { ProfileContext } from "../context/ProfileContext.jsx";

export function useProfile() {
  return useContext(ProfileContext);
}
