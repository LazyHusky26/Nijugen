import { useFetch } from "../../hooks/useFetch.js";
import ErrorMessage from "../ui/ErrorMessage.jsx";
import AnimeSection from "./AnimeSection.jsx";

// A home-page row that loads one list from the server (placeholders show meanwhile)
export default function AnimeRow({ title, list, seeAll }) {
  const { data, error } = useFetch(`/anime?list=${list}&perPage=16`);
  if (error) return <ErrorMessage error={error} />;
  return <AnimeSection title={title} items={data?.media} seeAll={seeAll} />;
}
