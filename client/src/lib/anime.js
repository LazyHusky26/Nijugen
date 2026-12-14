export function displayTitle(title) {
  return title.english || title.romaji || title.native;
}

// AniList descriptions contain <br> and other tags; strip them for plain text
export function stripHtml(html = "") {
  return html.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
}

// "FALL" -> "Fall", "TV_SHORT" -> "TV Short"
export function titleCase(value = "") {
  return value
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

// The season we're in now, as search filters ("?season=SPRING&year=2026")
export function currentSeasonQuery() {
  const now = new Date();
  return `season=${["WINTER", "SPRING", "SUMMER", "FALL"][Math.floor(now.getMonth() / 3)]}&year=${now.getFullYear()}`;
}

// "in 3 days", "in 5 hours", "in 12 minutes" for a unix timestamp in seconds
export function timeUntil(seconds) {
  const diff = seconds * 1000 - Date.now();
  if (diff <= 0) return "now";
  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return `in ${minutes} minute${minutes === 1 ? "" : "s"}`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `in ${hours} hour${hours === 1 ? "" : "s"}`;
  return `in ${Math.round(hours / 24)} days`;
}

// The class for the first tier whose max length fits `text`, so longer titles get smaller type: tiers = [[maxLength, className], ...]
export function sizeByLength(text, tiers) {
  return tiers.find(([max]) => text.length <= max)[1];
}

// AniList scores are 0-100; we show them out of 10 with one decimal ("80" -> "8.0")
export function formatScore(score) {
  return (score / 10).toFixed(1);
}
