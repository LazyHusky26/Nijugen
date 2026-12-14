// Fields every anime card needs
const CARD_FIELDS = `
  id
  title { romaji english native }
  coverImage { large extraLarge color }
  format
  episodes
  averageScore
  seasonYear
`;

// One flexible list query: trending, popular, seasonal and search all use it
export const LIST_QUERY = `
  query ($page: Int, $perPage: Int, $sort: [MediaSort], $search: String,
         $genres: [String], $format: MediaFormat, $season: MediaSeason, $seasonYear: Int, $status: MediaStatus) {
    Page(page: $page, perPage: $perPage) {
      pageInfo { currentPage hasNextPage }
      media(type: ANIME, isAdult: false, sort: $sort, search: $search,
            genre_in: $genres, format: $format, season: $season, seasonYear: $seasonYear, status: $status) {
        ${CARD_FIELDS}
      }
    }
  }
`;

export const GENRES_QUERY = `query { GenreCollection }`;

// Trending titles with the extra fields the home slideshow needs (extra are fetched because some have no banner)
export const FEATURED_QUERY = `
  query {
    Page(page: 1, perPage: 25) {
      media(type: ANIME, isAdult: false, sort: TRENDING_DESC, status_not: NOT_YET_RELEASED) {
        ${CARD_FIELDS}
        bannerImage
        description(asHtml: false)
        genres
        status
      }
    }
  }
`;

export const DETAIL_QUERY = `
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      ${CARD_FIELDS}
      idMal
      isAdult
      source
      startDate { year month day }
      endDate { year month day }
      bannerImage
      description(asHtml: false)
      synonyms
      status
      season
      duration
      genres
      studios(isMain: true) { nodes { name } }
      nextAiringEpisode { episode airingAt }
      trailer { id site }
      relations {
        edges { relationType(version: 2) node { ${CARD_FIELDS} type isAdult } }
      }
      recommendations(perPage: 14, sort: RATING_DESC) {
        nodes { rating mediaRecommendation { ${CARD_FIELDS} isAdult } }
      }
      characters(perPage: 12, sort: [ROLE, RELEVANCE]) {
        edges { role node { id name { full } image { medium } } }
      }
    }
  }
`;
