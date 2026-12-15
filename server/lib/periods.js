// Days and periods in the computer's own time, so "this week" matches the person's clock
export const PERIODS = ["week", "month", "year"];

export const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export function addDays(date, count) {
  const next = new Date(date);
  next.setDate(next.getDate() + count);
  return next;
}

// "2026-12-15": how days are named in the activity record
export const dayKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export function parseDay(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export const daysBetween = (from, to) => Math.round((startOfDay(to) - startOfDay(from)) / 86400000);

// The first day of the week (Monday), month or year that contains `now`
export function periodStart(period, now) {
  const day = startOfDay(now);
  if (period === "week") return addDays(day, -((day.getDay() + 6) % 7));
  if (period === "month") return new Date(day.getFullYear(), day.getMonth(), 1);
  return new Date(day.getFullYear(), 0, 1);
}

// The same period one step back: last week, last month, last year
export function previousStart(period, start) {
  if (period === "week") return addDays(start, -7);
  if (period === "month") return new Date(start.getFullYear(), start.getMonth() - 1, 1);
  return new Date(start.getFullYear() - 1, 0, 1);
}
