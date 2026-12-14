import { themeVars } from "../../lib/theme.js";
import BackgroundEffects from "../effects/BackgroundEffects.jsx";
import BrandMark from "../brand/BrandMark.jsx";
import PreviewHome from "./PreviewHome.jsx";

const SWATCH_DEPTHS = [135, 175, 215];

// Small thumbnail used in the theme rail: the same pieces as the real home page, tiny
function Thumbnail({ brand }) {
  return (
    <div className="p-2">
      <div className="nj-glass relative flex items-center gap-1.5 overflow-hidden rounded-md px-1.5 py-1">
        <BrandMark brand={brand} size={13} />
        <span className="h-2 flex-1 rounded bg-text/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="nj-rainbow-bg nj-brand-line absolute inset-x-0 bottom-0 h-px" />
      </div>
      <div className="relative mt-1.5 h-9 overflow-hidden rounded-md ring-1 ring-text/10" style={{ backgroundImage: "linear-gradient(150deg, var(--nj-accent), var(--nj-surface))" }}>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-bg via-bg/60 to-transparent" />
        <span className="nj-rainbow-bg absolute left-1.5 top-1.5 h-[3px] w-6 rounded-full" />
        <span className="absolute bottom-1.5 left-1.5 h-1.5 w-8 rounded-full bg-text/70" />
      </div>
      <div className="mt-1.5 grid grid-cols-4 gap-1">
        {SWATCH_DEPTHS.concat(95).map((angle) => (
          <div key={angle} className="aspect-[2/3] rounded" style={{ backgroundImage: `linear-gradient(${angle}deg, var(--nj-accent), var(--nj-surface))` }} />
        ))}
      </div>
    </div>
  );
}

// The theme applied to this box only (as CSS variables), so it never touches the real page
export default function ThemePreview({ theme, compact = false, covers, animate = false, quality }) {
  return (
    <div
      style={{
        ...themeVars(theme),
        fontFamily: "var(--nj-font)",
        backgroundColor: "var(--nj-bg)",
        color: "var(--nj-text)",
      }}
      className="nj-preview relative isolate w-full overflow-hidden rounded-lg border border-text/10 text-left"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "var(--nj-bg-image)",
          backgroundSize: "cover",
          backgroundPosition: "var(--nj-bg-pos)",
          filter: "blur(var(--nj-bg-blur))",
          transform: "scale(1.1)",
        }}
      />
      {animate && (
        <div aria-hidden className={`pointer-events-none absolute inset-0 ${theme.effect.overlay ? "z-10" : "-z-10"}`}>
          <BackgroundEffects effect={theme.effect} quality={quality} />
        </div>
      )}
      {compact ? <Thumbnail brand={theme.brand} /> : <PreviewHome covers={covers} brand={theme.brand} />}
    </div>
  );
}
