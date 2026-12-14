import { createRouter } from "../lib/router.js";
import { health } from "./health.js";
import * as anime from "./anime.js";
import * as profiles from "./profiles.js";
import * as settings from "./settings.js";
import * as themes from "./themes.js";
import * as uploads from "./uploads.js";

// Every API endpoint is listed here; ":id" parts become params for the handler
export const matchRoute = createRouter([
  { path: "/api/health", handler: health },

  { path: "/api/anime", handler: anime.list },
  { path: "/api/anime/:id", handler: anime.detail },

  { path: "/api/profiles", handler: profiles.list },
  { method: "POST", path: "/api/profiles", handler: profiles.create },
  { method: "DELETE", path: "/api/profiles/:id", handler: profiles.remove },
  { path: "/api/profiles/:id/theme", handler: themes.getForProfile },
  { method: "PUT", path: "/api/profiles/:id/theme", handler: themes.saveForProfile },

  { path: "/api/settings", handler: settings.get },
  { method: "PUT", path: "/api/settings", handler: settings.update },

  { path: "/api/themes", handler: themes.listAll },
  { method: "POST", path: "/api/themes", handler: themes.create },
  { method: "POST", path: "/api/themes/validate", handler: themes.validate },
  { method: "DELETE", path: "/api/themes/:id", handler: themes.remove },

  { method: "POST", path: "/api/uploads", handler: uploads.create },
  { path: "/api/uploads/:file", handler: uploads.serve },
]);
