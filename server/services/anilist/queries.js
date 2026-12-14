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

export const DETAIL_QUERY = `
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      ${CARD_FIELDS}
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
