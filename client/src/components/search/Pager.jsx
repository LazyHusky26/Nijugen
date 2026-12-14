import { btn } from "../../lib/styles.js";

export default function Pager({ page, hasNext, onPage }) {
  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)} className={btn}>Previous</button>
      <span className="text-sm text-muted">Page {page}</span>
      <button disabled={!hasNext} onClick={() => onPage(page + 1)} className={btn}>Next</button>
    </nav>
  );
}
