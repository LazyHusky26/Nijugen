import { join } from "node:path";

// Bun loads .env automatically; this is the one place we read it
export const env = {
  port: Number(process.env.PORT) || 3001,
  // Listens on this computer only; set HOST=0.0.0.0 (and ALLOWED_HOSTS) to open it to your network on purpose
  host: process.env.HOST || "127.0.0.1",
  allowedHosts: (process.env.ALLOWED_HOSTS || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean),
  isProd: process.env.NODE_ENV === "production",
  dataDir: process.env.DATA_DIR || join(import.meta.dir, "..", "..", "data"),
};
