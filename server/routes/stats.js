import { HttpError } from "../lib/errors.js";
import { PERIODS } from "../lib/periods.js";
import { periodStats } from "../services/stats.js";
import { clearActivity, getActivity } from "../storage/activity.js";

// ?period=week|month|year (this week, month or year so far)
export async function get(req, { params, query }) {
  const period = query.get("period") ?? "week";
  if (!PERIODS.includes(period)) throw new HttpError(400, `period must be one of ${PERIODS.join(", ")}`);
  return Response.json(periodStats(await getActivity(params.id), period));
}

export async function reset(req, { params }) {
  await clearActivity(params.id);
  return Response.json({ ok: true });
}
