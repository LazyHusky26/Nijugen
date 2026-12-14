import { validateTheme } from "../services/themes/validate.js";
import { getProfileTheme, saveProfileTheme, listPresets, createPreset, deletePreset } from "../storage/themes.js";

export async function getForProfile(req, { params }) {
  return Response.json(await getProfileTheme(params.id));
}

export async function saveForProfile(req, { params }) {
  return Response.json(await saveProfileTheme(params.id, await req.json()));
}

export async function listAll() {
  return Response.json(await listPresets());
}

export async function create(req) {
  return Response.json(await createPreset(await req.json()), { status: 201 });
}

export async function remove(req, { params }) {
  await deletePreset(params.id);
  return Response.json({ ok: true });
}

// Lets the JSON editor check imported themes without saving them
export async function validate(req) {
  return Response.json(validateTheme(await req.json()));
}
