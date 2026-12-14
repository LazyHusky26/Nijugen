import { useFetch } from "../../hooks/useFetch.js";
import AnimeGrid from "./AnimeGrid.jsx";
import Loading from "../ui/Loading.jsx";
import ErrorMessage from "../ui/ErrorMessage.jsx";

// A titled section on the home page that loads one list from the server
export default function AnimeRow({ title, list }) {
  const { data, loading, error } = useFetch(`/anime?list=${list}&perPage=12`);

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {loading && <Loading />}
      {error && <ErrorMessage error={error} />}
      {data && <AnimeGrid items={data.media} />}
    </section>
  );
}
