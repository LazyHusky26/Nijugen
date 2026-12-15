import { createRouter } from "../lib/router.js";
import { health } from "./health.js";
import * as anime from "./anime.js";
import * as profiles from "./profiles.js";
import * as settings from "./settings.js";
import * as preferences from "./preferences.js";
import * as library from "./library.js";
import * as themes from "./themes.js";
import * as uploads from "./uploads.js";
import * as effects from "./effects.js";
import * as stream from "./stream.js";
import * as stats from "./stats.js";
import { quit } from "./quit.js";

// Every API endpoint is listed here; ":id" parts become params for the handler
export const matchRoute = createRouter([
  { path: "/api/health", handler: health },
  { method: "POST", path: "/api/quit", handler: quit },

  { path: "/api/genres", handler: anime.genres },
  { path: "/api/anime", handler: anime.list },
  { path: "/api/anime/featured", handler: anime.featured }, // before :id so it isn't read as an id
  { path: "/api/anime/:id", handler: anime.detail },

  { path: "/api/profiles", handler: profiles.list },
  { method: "POST", path: "/api/profiles", handler: profiles.create },
  { method: "PUT", path: "/api/profiles/:id", handler: profiles.edit },
  { method: "DELETE", path: "/api/profiles/:id", handler: profiles.remove },
  { path: "/api/profiles/:id/theme", handler: themes.getActive },
  { method: "PUT", path: "/api/profiles/:id/theme", handler: themes.setActive },
  { path: "/api/profiles/:id/preferences", handler: preferences.get },
  { method: "PUT", path: "/api/profiles/:id/preferences", handler: preferences.update },

  { path: "/api/profiles/:id/stats", handler: stats.get },
  { method: "DELETE", path: "/api/profiles/:id/activity", handler: stats.reset },

  { path: "/api/profiles/:id/library", handler: library.get },
  { method: "POST", path: "/api/profiles/:id/library/saved", handler: library.save },
  { method: "DELETE", path: "/api/profiles/:id/library/saved", handler: library.clearAllSaved },
  { method: "DELETE", path: "/api/profiles/:id/library/saved/:animeId", handler: library.unsave },
  { method: "POST", path: "/api/profiles/:id/library/recent", handler: library.view },
  { method: "DELETE", path: "/api/profiles/:id/library/recent", handler: library.clearViews },

  { method: "POST", path: "/api/profiles/:id/library/lists", handler: library.newList },
  { method: "PUT", path: "/api/profiles/:id/library/lists/:listId", handler: library.editList },
  { method: "DELETE", path: "/api/profiles/:id/library/lists/:listId", handler: library.removeList },
  { method: "POST", path: "/api/profiles/:id/library/lists/:listId/items", handler: library.listAdd },
  { method: "DELETE", path: "/api/profiles/:id/library/lists/:listId/items/:animeId", handler: library.listRemove },

  { method: "POST", path: "/api/profiles/:id/library/watching", handler: library.watch },
  { method: "DELETE", path: "/api/profiles/:id/library/watching", handler: library.clearWatched },
  { method: "DELETE", path: "/api/profiles/:id/library/watching/:animeId", handler: library.unwatch },

  { path: "/api/settings", handler: settings.get },
  { method: "PUT", path: "/api/settings", handler: settings.update },

  { path: "/api/stream", handler: stream.get },
  { method: "PUT", path: "/api/stream", handler: stream.update },
  { path: "/api/stream/watch", handler: stream.watch },

  { path: "/api/themes", handler: themes.list },
  { method: "POST", path: "/api/themes", handler: themes.create },
  { method: "POST", path: "/api/themes/validate", handler: themes.validate },
  { method: "POST", path: "/api/themes/import", handler: themes.importOne },
  { method: "PUT", path: "/api/themes/:id", handler: themes.update },
  { method: "DELETE", path: "/api/themes/:id", handler: themes.remove },
  { path: "/api/themes/:id/export", handler: themes.exportOne },

  { method: "POST", path: "/api/effects/validate", handler: effects.validate },

  { method: "POST", path: "/api/uploads", handler: uploads.create },
  { path: "/api/uploads/:file", handler: uploads.serve },
]);
