import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext.jsx";

export function useLibrary() {
  return useContext(LibraryContext);
}
