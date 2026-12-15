import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme.js";
import { useLibrary } from "../../hooks/useLibrary.js";
import { usePreferences } from "../../hooks/usePreferences.js";
import BackgroundEffects from "../effects/BackgroundEffects.jsx";
import ListPicker from "../lists/ListPicker.jsx";
import { PAGE_WIDTH } from "../../lib/styles.js";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";

// Shared frame around every page; the current page renders where <Outlet /> is
export default function Layout() {
  const { pathname, hash } = useLocation();
  const { theme } = useTheme();
  const { prefs } = usePreferences();
  const { picking, closePicker } = useLibrary();
  // No effects over the video page, so nothing competes with the player
  const showEffects = prefs.effects && !pathname.startsWith("/watch") && (prefs.effectsScope === "all" || pathname === "/");

  // A new page starts at the top, or at the section a #link names
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      {/* Never catches clicks. Behind the page by default (z -1, after the background layer in body::before so a gradient or image doesn't cover it),
          or over it (above the navbar, below the save bar and toasts) when the theme asks */}
      {showEffects && (
        <div aria-hidden className={`pointer-events-none fixed inset-0 ${theme.effect.overlay ? "z-[15]" : "z-[-1]"}`}>
          <BackgroundEffects effect={theme.effect} quality={prefs.effectsQuality} />
        </div>
      )}
      <Navbar />
      {/* Keyed by path so each new page eases in */}
      <main key={pathname} className={`nj-enter mx-auto ${PAGE_WIDTH} px-4 py-8`}>
        <Outlet />
      </main>
      <Footer />
      {picking && <ListPicker anime={picking} onClose={closePicker} />}
    </>
  );
}
