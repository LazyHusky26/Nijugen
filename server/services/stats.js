import { addDays, dayKey, daysBetween, parseDay, periodStart, previousStart, startOfDay } from "../lib/periods.js";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Everything opened in `count` days from `from`: totals, per anime and per genre
function totals(activity, from, count) {
  const result = { episodes: 0, minutes: 0, anime: new Map(), genres: new Map(), days: new Map() };
  for (let i = 0; i < count; i++) {
    const key = dayKey(addDays(from, i));
    for (const [id, opened] of Object.entries(activity.days[key] ?? {})) {
      const info = activity.anime[id] ?? {};
      result.episodes += opened;
      result.days.set(key, (result.days.get(key) ?? 0) + opened);
      result.anime.set(id, (result.anime.get(id) ?? 0) + opened);
      if (info.minutes) result.minutes += opened * info.minutes;
      for (const name of info.genres ?? []) {
        const genre = result.genres.get(name) ?? { name, episodes: 0, minutes: 0 };
        genre.episodes += opened;
        if (info.minutes) genre.minutes += opened * info.minutes;
        result.genres.set(name, genre);
      }
    }
  }
  return result;
}

// Most episodes first; ties go to more time, then the name
const ranked = (genres) => [...genres.values()].sort((a, b) => b.episodes - a.episodes || b.minutes - a.minutes || a.name.localeCompare(b.name));

// Days in a row with something opened: now (today still counts if it's empty so far) and the best run
function streaks(activity, today) {
  const active = Object.keys(activity.days).filter((key) => Object.keys(activity.days[key]).length).sort();
  if (!active.length) return { current: 0, best: 0 };

  let best = 1;
  let run = 1;
  for (let i = 1; i < active.length; i++) {
    run = daysBetween(parseDay(active[i - 1]), parseDay(active[i])) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }

  const last = parseDay(active[active.length - 1]);
  const gap = daysBetween(last, today);
  if (gap > 1) return { current: 0, best };
  let current = 1;
  for (let i = active.length - 1; i > 0; i--) {
    if (daysBetween(parseDay(active[i - 1]), parseDay(active[i])) !== 1) break;
    current++;
  }
  return { current, best };
}

// The bars of the activity chart: the days of a week or month, or the months of a year
function chartFor(period, start, today, current) {
  if (period === "year") {
    return MONTHS.map((label, month) => {
      let episodes = 0;
      for (const [key, count] of current.days) if (parseDay(key).getMonth() === month) episodes += count;
      return { label, episodes, future: month > today.getMonth() };
    });
  }
  const length = period === "week" ? 7 : new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  return Array.from({ length }, (_, i) => {
    const day = addDays(start, i);
    return { label: period === "week" ? WEEKDAYS[i] : String(i + 1), episodes: current.days.get(dayKey(day)) ?? 0, future: day > today };
  });
}

// The stats for this week, month or year so far. `now` can be passed in for tests
export function periodStats(activity, period, now = new Date()) {
  const today = startOfDay(now);
  const start = periodStart(period, now);
  const elapsed = daysBetween(start, today) + 1;
  const current = totals(activity, start, elapsed);
  // Compared with the same stretch of the last period (Monday to Wednesday against last Monday to Wednesday)
  const before = totals(activity, previousStart(period, start), elapsed);

  const previousRank = new Map(ranked(before.genres).map((g, i) => [g.name, i + 1]));
  const genres = ranked(current.genres).map((g, i) => {
    const was = previousRank.get(g.name);
    return {
      ...g,
      rank: i + 1,
      change: was ? was - (i + 1) : null, // positive = moved up
      isNew: !!before.episodes && !was,
    };
  });

  const top = [...current.anime.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, episodes]) => ({ id: Number(id), title: activity.anime[id]?.title, cover: activity.anime[id]?.cover, episodes }));

  return {
    period,
    since: dayKey(start),
    episodes: current.episodes,
    minutes: current.minutes,
    animeCount: current.anime.size,
    streak: streaks(activity, today),
    genres,
    top,
    chart: chartFor(period, start, today, current),
  };
}
