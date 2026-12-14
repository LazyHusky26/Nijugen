import { titleCase } from "../../lib/anime.js";

// The main cast; scrolls sideways on narrow screens
export default function CharacterList({ characters }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-bold">Characters</h2>
      <ul className="flex gap-4 overflow-x-auto pb-2">
        {characters.map((c) => (
          <li key={c.id} className="w-24 flex-none text-center">
            <img src={c.image} alt="" loading="lazy" className="mx-auto h-24 w-24 rounded-full bg-surface object-cover" />
            <p className="mt-2 line-clamp-2 text-xs font-medium">{c.name}</p>
            <p className="text-xs text-muted">{titleCase(c.role)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
