export const FONT_STACKS = {
  sans: 'ui-sans-serif, system-ui, "Segoe UI", sans-serif',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "Cascadia Code", Consolas, monospace',
  rounded: 'ui-rounded, Nunito, "Segoe UI", system-ui, sans-serif',
};

const VARS = ["--nj-bg", "--nj-surface", "--nj-text", "--nj-muted", "--nj-accent", "--nj-radius", "--nj-font", "--nj-bg-image"];

function hexToRgba(hex, alpha) {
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

// Setting these CSS variables on <html> restyles the whole site instantly
export function applyThemeToDom(theme) {
  const style = document.documentElement.style;
  const values = {
    "--nj-bg": theme.colors.bg,
    "--nj-surface": theme.colors.surface,
    "--nj-text": theme.colors.text,
    "--nj-muted": theme.colors.muted,
    "--nj-accent": theme.colors.accent,
    "--nj-radius": `${theme.radius}px`,
    "--nj-font": FONT_STACKS[theme.font],
    "--nj-bg-image": buildBackground(theme),
  };
  for (const [name, value] of Object.entries(values)) style.setProperty(name, value);
}

export function clearThemeFromDom() {
  VARS.forEach((name) => document.documentElement.style.removeProperty(name));
}
