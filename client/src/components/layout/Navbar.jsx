import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PAGE_WIDTH } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import Logo from "./Logo.jsx";
import NavLinks from "./NavLinks.jsx";
import ProfileMenu from "./ProfileMenu.jsx";
import SearchBox from "./SearchBox.jsx";

// A floating frosted bar. The glass is its own layer so dropdowns inside can blur what's behind them too
export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-10 px-3 pt-3">
      <div className={`relative mx-auto ${PAGE_WIDTH}`}>
        <div aria-hidden className="nj-glass absolute inset-0 overflow-hidden rounded-xl shadow-lg shadow-black/10">
          <div className="nj-rainbow-bg nj-brand-line absolute inset-x-0 bottom-0 h-px" />
        </div>

        <div className="relative flex items-center gap-2 px-3 py-2 md:gap-3">
          <Logo />
          <NavLinks className="ml-2 hidden items-center gap-1 md:flex" />
          <div className="flex min-w-0 flex-1 justify-end md:justify-center">
            <SearchBox />
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Menu"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-text/10 hover:text-text md:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <ProfileMenu />
        </div>

        {menuOpen && (
          <div className="nj-glass-strong nj-pop absolute inset-x-0 top-full mt-2 origin-top rounded-xl p-2 shadow-2xl shadow-black/40 md:hidden">
            <NavLinks className="flex flex-col gap-1" onNavigate={() => setMenuOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
}
