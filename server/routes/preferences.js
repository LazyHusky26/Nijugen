import { getPreferences, updatePreferences } from "../storage/preferences.js";

export async function get(req, { params }) {
  return Response.json(await getPreferences(params.id));
}

export async function update(req, { params }) {
  return Response.json(await updatePreferences(params.id, await req.json()));
}
