import { Link } from "react-router-dom";

// 二 is the first character of 二次元 (nijigen, "the 2D world"): two bars, the lower one longer
export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2 rounded-lg px-1.5 py-1" aria-label="Nijugen home">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className="text-accent">
        <rect x="6" y="6.5" width="12" height="3.4" rx="1.7" fill="currentColor" className="origin-center transition-transform duration-300 group-hover:-translate-x-0.5" />
        <rect x="3" y="14.1" width="18" height="3.4" rx="1.7" fill="currentColor" className="origin-center transition-transform duration-300 group-hover:translate-x-0.5" />
      </svg>
      <span className="text-lg font-semibold tracking-tight">Nijugen</span>
    </Link>
  );
}
