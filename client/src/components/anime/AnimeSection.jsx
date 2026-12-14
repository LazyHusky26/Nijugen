import AnimeGrid from "./AnimeGrid.jsx";

// A titled grid of anime; `action` sits beside the title
export default function AnimeSection({ title, items, action, noteFor }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold">{title}</h2>
        {action}
      </div>
      <AnimeGrid items={items} noteFor={noteFor} />
    </section>
  );
}
