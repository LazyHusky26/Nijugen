// The key facts in a small frosted panel; empty facts are skipped
export default function AnimeInfo({ facts }) {
  const shown = facts.filter(([, value]) => value);
  return (
    <dl className="nj-glass grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl p-4 sm:grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))]">
      {shown.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
          <dd className="mt-0.5 text-sm font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
