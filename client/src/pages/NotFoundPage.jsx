import { Link } from "react-router-dom";
import { btnPrimary } from "../lib/styles.js";

export default function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="nj-rainbow-text text-7xl font-bold tracking-tight">404</p>
      <h1 className="mt-3 text-xl font-semibold">That page doesn't exist</h1>
      <p className="mt-1 text-sm text-muted">The link may be old, or mistyped.</p>
      <Link to="/" className={`${btnPrimary} mt-6 inline-block px-5 py-2.5`}>Back home</Link>
    </div>
  );
}
