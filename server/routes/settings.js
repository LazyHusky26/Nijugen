import { HttpError } from "../lib/errors.js";
import { getProfile } from "../storage/profiles.js";
import { getSettings, updateSettings } from "../storage/settings.js";

export async function get() {
  return Response.json(await getSettings());
}

export async function update(req) {
  const { activeProfileId } = await req.json();
  if (activeProfileId !== null && !(await getProfile(activeProfileId))) {
    throw new HttpError(404, "Profile not found");
  }
  return Response.json(await updateSettings({ activeProfileId }));
}
