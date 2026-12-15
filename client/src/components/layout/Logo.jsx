import { Link } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme.js";
import BrandMark from "../brand/BrandMark.jsx";
import Wordmark from "../brand/Wordmark.jsx";

// The mark and name, styled by the active theme's brand settings
export default function Logo() {
  const { theme } = useTheme();

  return (
    <Link to="/" className="group flex items-center gap-2 rounded-lg px-1.5 py-1" aria-label="Nijugen home">
      <BrandMark brand={theme.brand} size={30} />
      <Wordmark brand={theme.brand} className="text-lg font-semibold tracking-tight" />
    </Link>
  );
}
