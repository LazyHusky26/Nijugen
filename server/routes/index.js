import { createRouter } from "../lib/router.js";
import { health } from "./health.js";
import * as anime from "./anime.js";
import * as profiles from "./profiles.js";
import * as settings from "./settings.js";

// Every API endpoint is listed here; ":id" parts become params for the handler
export const matchRoute = createRouter([
  { path: "/api/health", handler: health },

  { path: "/api/anime", handler: anime.list },
  { path: "/api/anime/:id", handler: anime.detail },

  { path: "/api/profiles", handler: profiles.list },
  { method: "POST", path: "/api/profiles", handler: profiles.create },
  { method: "DELETE", path: "/api/profiles/:id", handler: profiles.remove },

  { path: "/api/settings", handler: settings.get },
  { method: "PUT", path: "/api/settings", handler: settings.update },
]);
