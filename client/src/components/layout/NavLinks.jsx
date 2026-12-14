import { NavLink } from "react-router-dom";

const LINKS = [
  ["/search", "Browse"],
  ["/list", "My List"],
  ["/theme", "Theme"],
];

// The main pages; the current one is highlighted
export default function NavLinks({ onNavigate, className = "" }) {
  return (
    <nav aria-label="Main" className={className}>
      {LINKS.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `rounded-lg px-3 py-1.5 text-sm transition-colors ${isActive ? "nj-nav-active bg-text/10 text-text" : "text-muted hover:bg-text/5 hover:text-text"}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
