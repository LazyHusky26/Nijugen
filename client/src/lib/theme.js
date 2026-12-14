export const FONT_STACKS = {
  sans: 'ui-sans-serif, system-ui, "Segoe UI", sans-serif',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "Cascadia Code", Consolas, monospace',
  rounded: 'ui-rounded, Nunito, "Segoe UI", system-ui, sans-serif',
};

import { DEFAULT_BRAND, spectrumCss } from "./brand.js";

const VAR_NAMES = [
  "--nj-bg", "--nj-surface", "--nj-text", "--nj-muted", "--nj-accent",
  "--nj-radius", "--nj-font", "--nj-bg-image", "--nj-bg-blur", "--nj-bg-pos", "--nj-rainbow", "--nj-line-opacity",
];

export function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// The CSS `background-image` value for a theme's background settings
export function buildBackground({ background: bg, colors }) {
  if (bg.type === "gradient") return `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})`;
  if (bg.type === "image" && bg.image) {
    const dim = hexToRgba(colors.bg, bg.overlay / 100);
    return `linear-gradient(${dim}, ${dim}), url(/api/uploads/${bg.image})`;
  }
  return "none";
}

// A theme as CSS variables; used on <html> for the real site and on a <div> for previews
export function themeVars(theme) {
  const brand = theme.brand ?? DEFAULT_BRAND;
  return {
    "--nj-bg": theme.colors.bg,
    "--nj-surface": theme.colors.surface,
    "--nj-text": theme.colors.text,
    "--nj-muted": theme.colors.muted,
    "--nj-accent": theme.colors.accent,
    "--nj-radius": `${theme.radius}px`,
    "--nj-font": FONT_STACKS[theme.font],
    "--nj-bg-image": buildBackground(theme),
    "--nj-bg-blur": `${theme.background.blur ?? 0}px`,
    "--nj-bg-pos": theme.background.position ?? "center",
    "--nj-rainbow": spectrumCss(brand.colors),
    "--nj-line-opacity": brand.line ? "0.7" : "0",
  };
}

let fadeTimer;

export function applyThemeToDom(theme) {
  const root = document.documentElement;
  // Replacing a theme that's already showing fades the change in; the first load just appears
  if (root.style.getPropertyValue("--nj-bg")) {
    root.classList.add("theme-fading");
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => root.classList.remove("theme-fading"), 400);
  }
  const style = root.style;
  for (const [name, value] of Object.entries(themeVars(theme))) style.setProperty(name, value);
}

export function clearThemeFromDom() {
  VAR_NAMES.forEach((name) => document.documentElement.style.removeProperty(name));
}
