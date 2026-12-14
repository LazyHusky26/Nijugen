import { HttpError } from "../lib/errors.js";
import { saveUpload, uploadPath, UPLOAD_NAME } from "../storage/uploads.js";

// The image is sent as the raw request body
export async function create(req) {
  const type = req.headers.get("content-type")?.split(";")[0];
  return Response.json(await saveUpload(await req.arrayBuffer(), type), { status: 201 });
}

export async function serve(req, { params }) {
  if (!UPLOAD_NAME.test(params.file)) throw new HttpError(400, "Invalid file name");
  const file = Bun.file(uploadPath(params.file));
  if (!(await file.exists())) throw new HttpError(404, "Not found");
  return new Response(file, { headers: { "Cache-Control": "public, max-age=31536000, immutable" } });
}
