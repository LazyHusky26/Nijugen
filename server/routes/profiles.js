import { listProfiles, createProfile, editProfile, deleteProfile } from "../storage/profiles.js";
import { getSettings, updateSettings } from "../storage/settings.js";

export async function list() {
  return Response.json(await listProfiles());
}

export async function create(req) {
  const profile = await createProfile(await req.json());
  return Response.json(profile, { status: 201 });
}

export async function edit(req, { params }) {
  return Response.json(await editProfile(params.id, await req.json()));
}

export async function remove(req, { params }) {
  await deleteProfile(params.id);
  // If the deleted profile was active, nobody is active anymore
  if ((await getSettings()).activeProfileId === params.id) {
    await updateSettings({ activeProfileId: null });
  }
  return Response.json({ ok: true });
}
