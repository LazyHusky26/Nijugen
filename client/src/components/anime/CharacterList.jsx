import { titleCase } from "../../lib/anime.js";

// The main cast; scrolls sideways when there are more than fit
export default function CharacterList({ characters }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">Characters</h2>
      <ul className="nj-no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2">
        {characters.map((c) => (
          <li key={c.id} className="group w-28 flex-none text-center">
            <img
              src={c.image}
              alt=""
              loading="lazy"
              className="mx-auto h-28 w-28 rounded-full bg-surface object-cover ring-2 ring-text/10 transition duration-200 group-hover:scale-[1.03] group-hover:ring-accent"
            />
            <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug">{c.name}</p>
            <p className="text-xs text-muted">{titleCase(c.role)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
