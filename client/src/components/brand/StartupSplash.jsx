import { useEffect, useState } from "react";
import { usePreferences } from "../../hooks/usePreferences.js";
import { useTheme } from "../../hooks/useTheme.js";
import BrandMark from "./BrandMark.jsx";
import Wordmark from "./Wordmark.jsx";

const HOLD_MS = 1350; // how long the logo and name show before the screen fades away
const HOLD_REDUCED_MS = 500; // shorter when the person asked for less motion
const FADE_MS = 350; // keep in step with .nj-splash[data-leaving] in index.css

// Plays once each time it mounts, which is each time a profile is entered. A click or key press skips it
export default function StartupSplash() {
  const { prefs } = usePreferences();
  const { theme } = useTheme();
  const [phase, setPhase] = useState("show"); // show, then leaving, then gone
  const enabled = prefs.startupAnimation;

  const leave = () => setPhase((current) => (current === "show" ? "leaving" : current));

  useEffect(() => {
    if (!enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(leave, reduced ? HOLD_REDUCED_MS : HOLD_MS);
    return () => clearTimeout(timer);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || phase !== "show") return;
    window.addEventListener("keydown", leave);
    return () => window.removeEventListener("keydown", leave);
  }, [enabled, phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(() => setPhase("gone"), FADE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  if (!enabled || phase === "gone") return null;

  return (
    <div
      role="presentation"
      data-leaving={phase === "leaving" || undefined}
      onClick={leave}
      className="nj-splash fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-bg"
    >
      <div className="nj-splash-logo">
        <BrandMark brand={theme.brand} size={104} />
      </div>
      <Wordmark brand={theme.brand} className="nj-splash-name text-4xl font-semibold tracking-tight" />
    </div>
  );
}
