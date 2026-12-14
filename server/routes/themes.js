import { validateTheme } from "../services/themes/validate.js";
import { exportTheme, importTheme } from "../services/themes/transfer.js";
import {
  getActiveTheme,
  setActiveTheme,
  listThemes,
  createTheme,
  updateTheme,
  deleteTheme,
} from "../storage/themes.js";

export async function getActive(req, { params }) {
  return Response.json(await getActiveTheme(params.id));
}

export async function setActive(req, { params }) {
  const { themeId } = await req.json();
  return Response.json(await setActiveTheme(params.id, themeId));
}

export async function list() {
  return Response.json(await listThemes());
}

export async function create(req) {
  return Response.json(await createTheme(await req.json()), { status: 201 });
}

export async function update(req, { params }) {
  return Response.json(await updateTheme(params.id, await req.json()));
}

export async function remove(req, { params }) {
  await deleteTheme(params.id);
  return Response.json({ ok: true });
}

export async function exportOne(req, { params }) {
  return Response.json(await exportTheme(params.id));
}

export async function importOne(req) {
  return Response.json(await importTheme(await req.json()), { status: 201 });
}

// Lets the JSON editor check a theme without saving it
export async function validate(req) {
  return Response.json(validateTheme(await req.json()));
}
