export const GENRES = [
  "Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", "Mahou Shoujo",
  "Mecha", "Music", "Mystery", "Psychological", "Romance", "Sci-Fi",
  "Slice of Life", "Sports", "Supernatural", "Thriller",
];

export const FORMATS = ["TV", "TV_SHORT", "MOVIE", "OVA", "ONA", "SPECIAL"];

const thisYear = new Date().getFullYear();
export const YEARS = Array.from({ length: thisYear + 2 - 1970 }, (_, i) => thisYear + 1 - i);

export const MAX_GENRES = 6; // keep in sync with the server's routes/anime.js

// [value, label] pairs for the search filters
export const SORT_OPTIONS = [
  ["popular", "Most popular"],
  ["trending", "Trending"],
  ["score", "Highest rated"],
  ["newest", "Newest"],
  ["title", "A to Z"],
];
export const SEASONS = [["WINTER", "Winter"], ["SPRING", "Spring"], ["SUMMER", "Summer"], ["FALL", "Fall"]];
export const STATUSES = [["RELEASING", "Airing now"], ["FINISHED", "Finished"], ["NOT_YET_RELEASED", "Upcoming"]];
