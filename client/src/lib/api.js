// Every call to our own server goes through here
export async function api(path) {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
