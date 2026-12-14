import { themeVars } from "../../lib/theme.js";
import BackgroundEffects from "../effects/BackgroundEffects.jsx";
import PreviewHome from "./PreviewHome.jsx";

const SWATCH_DEPTHS = [135, 175, 215];

// Small thumbnail used in the theme rail
function Thumbnail() {
  return (
    <>
      <div className="flex items-center gap-2 border-b border-text/10 bg-bg/90 px-2 py-1.5">
        <span className="text-[10px] font-bold text-accent">Nijugen</span>
        <span className="h-3 flex-1 rounded bg-surface" />
      </div>
      <div className="p-2">
        <div className="grid grid-cols-3 gap-1.5">
          {SWATCH_DEPTHS.map((angle) => (
            <div
              key={angle}
              className="aspect-[2/3] rounded-md"
              style={{ backgroundImage: `linear-gradient(${angle}deg, var(--nj-accent), var(--nj-surface))` }}
            />
          ))}
        </div>
        <span className="mt-2 block h-4 w-14 rounded-md bg-accent" />
      </div>
    </>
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
      {compact ? <Thumbnail /> : <PreviewHome covers={covers} />}
    </div>
  );
}
