// Stops the server; the short delay lets this response reach the browser first
export function quit() {
  setTimeout(() => process.exit(0), 300);
  return Response.json({ ok: true });
}
