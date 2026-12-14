import { HttpError } from "../lib/errors.js";
import { validateEffect } from "../services/themes/validate.js";

// Checks an imported effect without saving it; accepts an exported effect file, a theme file, or a bare effect
export async function validate(req) {
  const body = await req.json();
  const input = body?.effect ?? body?.theme?.effect ?? body;
  if (!input || typeof input !== "object" || !("preset" in input)) {
    throw new HttpError(400, "That doesn't look like an effect file");
  }
  return Response.json(validateEffect(input));
}
