import { env } from "../config/env.js";
import { HttpError } from "./errors.js";

const allowedHosts = new Set(["localhost", "127.0.0.1", "[::1]", ...env.allowedHosts]);

// Lets in only requests meant for this app on this computer. There are no accounts, so this is what keeps other websites out:
// - the Host header must be a local name (stops DNS rebinding, where a web page tricks the browser into treating this server as its own site)
// - a request that changes something must come from this same site (stops cross-site forms and scripts, which always send an Origin header)
export function guardRequest(req) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  if (!allowedHosts.has(host.replace(/:\d+$/, ""))) throw new HttpError(403, "Unknown host");

  if (req.method === "GET" || req.method === "HEAD") return;
  const origin = req.headers.get("origin");
  if (origin === null) return; // not a browser page (curl, scripts on this computer)

  let originHost = null;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {} // an Origin of "null" (sandboxed pages) is rejected below
  if (originHost !== host) throw new HttpError(403, "Cross-site request blocked");
}
