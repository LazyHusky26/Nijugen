// Small helpers for the profile page's numbers

// 95 -> "1h 35m", 120 -> "2h", 40 -> "40m"
export function formatTime(minutes) {
  if (!minutes) return "0m";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest}m`;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
}

const FORMAT_LABELS = { TV: "TV", TV_SHORT: "TV Short", MOVIE: "Movie", SPECIAL: "Special", OVA: "OVA", ONA: "ONA", MUSIC: "Music" };

// What you've collected: every anime in My List or your own lists counted once
export function collectionStats(saved, lists) {
  const unique = new Map();
  for (const anime of [...saved, ...lists.flatMap((l) => l.items)]) unique.set(anime.id, anime);
  const all = [...unique.values()];

  const formats = new Map();
  for (const anime of all) {
    const label = FORMAT_LABELS[anime.format] ?? "Other";
    formats.set(label, (formats.get(label) ?? 0) + 1);
  }

  const scored = all.filter((a) => a.averageScore);
  return {
    total: all.length,
    lists: lists.length,
    formats: [...formats.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    averageScore: scored.length ? scored.reduce((sum, a) => sum + a.averageScore, 0) / scored.length : null, // out of 100
  };
}
