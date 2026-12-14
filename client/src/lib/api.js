// Every call to our own server goes through here; `body` is sent as JSON
export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? `Request failed: ${res.status}`);
  return json;
}

// Sends an image file as the raw request body; resolves to { file }
export async function uploadImage(file) {
  const res = await fetch("/api/uploads", { method: "POST", headers: { "Content-Type": file.type }, body: file });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? "Upload failed");
  return json;
}
