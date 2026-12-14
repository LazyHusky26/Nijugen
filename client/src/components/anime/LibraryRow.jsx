import AnimeGrid from "./AnimeGrid.jsx";

// A titled row of anime already known to the client (saved or recently viewed); `action` sits beside the title
export default function LibraryRow({ title, items, action }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold">{title}</h2>
        {action}
      </div>
      <AnimeGrid items={items} />
    </section>
  );
}
