import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme.js";
import { usePreferences } from "../../hooks/usePreferences.js";
import BackgroundEffects from "../effects/BackgroundEffects.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";

// Shared frame around every page; the current page renders where <Outlet /> is
export default function Layout() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const { prefs } = usePreferences();

  // A new page starts at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {/* Never catches clicks; sits behind the page, or over it (above the navbar, below the save bar and toasts) when the theme asks */}
      {prefs.effects && (
        <div aria-hidden className={`pointer-events-none fixed inset-0 ${theme.effect.overlay ? "z-[15]" : "-z-10"}`}>
          <BackgroundEffects effect={theme.effect} quality={prefs.effectsQuality} />
        </div>
      )}
      <Navbar />
      {/* Keyed by path so each new page eases in */}
      <main key={pathname} className="nj-enter mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
