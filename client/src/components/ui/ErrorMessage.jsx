import { btn } from "../../lib/styles.js";

export default function ErrorMessage({ error }) {
  return (
    <div role="alert" className="nj-glass mx-auto my-10 max-w-md rounded-xl p-6 text-center">
      <p className="font-semibold">Something went wrong</p>
      <p className="mt-1 text-sm text-muted">{error?.message ?? "Unknown error"}</p>
      <button onClick={() => window.location.reload()} className={`${btn} mt-4`}>Try again</button>
    </div>
  );
}
