import { join } from "node:path";
import { env } from "./config/env.js";
import { routes } from "./routes/index.js";

const distDir = join(import.meta.dir, "..", "client", "dist");

const server = Bun.serve({
  port: env.port,
  async fetch(req) {
    const { pathname } = new URL(req.url);

    const handler = routes[pathname];
    if (handler) return handler(req);
    if (pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    // Everything else is the built React app (used after `bun run build`)
    const file = Bun.file(join(distDir, pathname));
    if (pathname !== "/" && (await file.exists())) return new Response(file);
    return new Response(Bun.file(join(distDir, "index.html")));
  },
});

console.log(`Nijugen server running at http://localhost:${server.port}`);
