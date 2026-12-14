import { join } from "node:path";
import { env } from "./config/env.js";
import { pruneCache } from "./lib/cache.js";
import { guardRequest } from "./lib/guard.js";
import { matchRoute } from "./routes/index.js";

const distDir = join(import.meta.dir, "..", "client", "dist");

// Sent with every response: no framing by other sites and no content-type guessing
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

// Known errors say what went wrong; anything unexpected is logged here and not shown to the browser
function fail(err) {
  const known = typeof err.status === "number";
  const status = known ? err.status : err instanceof SyntaxError ? 400 : 500;
  if (status === 500) console.error(err);
  const message = known ? err.message : status === 400 ? "Invalid JSON" : "Something went wrong on the server";
  return Response.json({ error: message }, { status });
}

async function handle(req) {
  const url = new URL(req.url);
  const { pathname } = url;

  try {
    guardRequest(req);
  } catch (err) {
    return fail(err);
  }

  const route = matchRoute(req.method, pathname);
  if (route) {
    try {
      return await route.handler(req, { params: route.params, query: url.searchParams });
    } catch (err) {
      return fail(err);
    }
  }
  if (pathname.startsWith("/api/")) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  // Everything else is the built React app (used after `bun run build`)
  const file = Bun.file(join(distDir, pathname));
  if (pathname !== "/" && (await file.exists())) return new Response(file);
  return new Response(Bun.file(join(distDir, "index.html")));
}

const server = Bun.serve({
  hostname: env.host,
  port: env.port,
  async fetch(req) {
    const res = await handle(req);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.headers.set(name, value);
    return res;
  },
});

// Old cached AniList answers are cleared now and then so the cache folder can't grow forever
pruneCache().catch(() => {});
setInterval(() => pruneCache().catch(() => {}), 60 * 60 * 1000).unref();

console.log(`Nijugen server running at http://${env.host === "127.0.0.1" ? "localhost" : env.host}:${server.port}`);
