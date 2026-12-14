import { join } from "node:path";
import { env } from "./config/env.js";
import { matchRoute } from "./routes/index.js";

const distDir = join(import.meta.dir, "..", "client", "dist");

const server = Bun.serve({
  port: env.port,
  async fetch(req) {
    const url = new URL(req.url);
    const { pathname } = url;

    const route = matchRoute(req.method, pathname);
    if (route) {
      try {
        return await route.handler(req, { params: route.params, query: url.searchParams });
      } catch (err) {
        if (!err.status) console.error(err);
        return Response.json({ error: err.message }, { status: err.status ?? 500 });
      }
    }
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
