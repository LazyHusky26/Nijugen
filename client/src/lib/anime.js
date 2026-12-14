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
