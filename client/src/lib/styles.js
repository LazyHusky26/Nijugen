// Shared button looks; each steps on hover and presses on click
const base = "rounded-lg text-sm transition active:translate-y-px disabled:pointer-events-none disabled:opacity-40";

export const btn = `${base} border border-text/15 px-3 py-1.5 hover:border-text/40 hover:bg-surface`;
export const btnPrimary = `${base} bg-accent px-3.5 py-1.5 font-semibold text-white hover:brightness-110`;
export const btnDanger = `${base} bg-red-500 px-3.5 py-1.5 font-semibold text-white hover:brightness-110`;
export const btnQuiet = `${base} px-2.5 py-1.5 text-muted hover:bg-surface hover:text-text`;

export const selectClass = "rounded-lg bg-surface px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-accent";
