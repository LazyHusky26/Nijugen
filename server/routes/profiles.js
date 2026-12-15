import { listProfiles, getProfile, createProfile, editProfile, deleteProfile } from "../storage/profiles.js";
import { getSettings, updateSettings } from "../storage/settings.js";
import { removeImageIfUnused } from "../storage/themes.js";

export async function list() {
  return Response.json(await listProfiles());
}

export async function create(req) {
  const profile = await createProfile(await req.json());
  return Response.json(profile, { status: 201 });
}

export async function edit(req, { params }) {
  const before = await getProfile(params.id);
  const profile = await editProfile(params.id, await req.json());
  // A replaced or removed picture is deleted unless something else still uses it
  if (before?.avatar && before.avatar !== profile.avatar) await removeImageIfUnused(before.avatar);
  return Response.json(profile);
}

export async function remove(req, { params }) {
  const before = await getProfile(params.id);
  await deleteProfile(params.id);
  if (before?.avatar) await removeImageIfUnused(before.avatar);
  // If the deleted profile was active, nobody is active anymore
  if ((await getSettings()).activeProfileId === params.id) {
    await updateSettings({ activeProfileId: null });
  }
  return Response.json({ ok: true });
}
