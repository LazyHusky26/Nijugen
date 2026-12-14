// Shared button looks; each steps on hover and presses on click
const base = "rounded-lg text-sm transition active:translate-y-px disabled:pointer-events-none disabled:opacity-40";

export const btn = `${base} border border-text/15 bg-text/5 px-3 py-1.5 hover:border-text/30 hover:bg-text/10`;
export const btnPrimary = `${base} bg-accent px-3.5 py-1.5 font-semibold text-white shadow-lg shadow-accent/25 hover:brightness-110`;
export const btnDanger = `${base} bg-red-500 px-3.5 py-1.5 font-semibold text-white hover:brightness-110`;
export const btnQuiet = `${base} px-2.5 py-1.5 text-muted hover:bg-surface hover:text-text`;

export const selectClass = "w-full appearance-none rounded-lg border border-text/10 bg-text/5 py-2 pl-3 pr-8 text-sm outline-none transition hover:border-text/25 focus:border-accent/60";
export const inputClass = "w-full rounded-lg border border-text/10 bg-text/5 px-3 py-2 text-sm outline-none transition placeholder:text-muted hover:border-text/25 focus:border-accent/60";

// How wide the page may grow: 1280px as before, then wider steps so big screens use their space
export const PAGE_WIDTH = "max-w-7xl 2xl:max-w-[1600px] min-[1920px]:max-w-[1840px] min-[2400px]:max-w-[2200px]";
