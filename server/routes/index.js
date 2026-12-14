import { health } from "./health.js";

// Maps "/api/..." paths to handlers; new routes get added here
export const routes = {
  "/api/health": health,
};
