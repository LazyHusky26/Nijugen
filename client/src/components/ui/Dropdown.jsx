import { useCallback, useRef, useState } from "react";
import { useDismiss } from "../../hooks/useDismiss.js";
import { usePresence } from "../../hooks/usePresence.js";
import { selectClass } from "../../lib/styles.js";
import Icon from "./Icon.jsx";

// The shared shell of our dropdowns: a trigger showing `display`, and a frosted panel that pops in and out.
// `children` is a function that gets `close`. Click outside or Escape closes it; Tab leaves it.
export default function Dropdown({ label, display, highlight = false, disabled = false, panelClass = "left-0 right-0 origin-top", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const trigger = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const { mounted, closing } = usePresence(open);

  const onKeyDown = (e) => {
    if (e.key === "Escape") trigger.current?.focus();
    if (e.key === "Tab") close();
  };

  return (
    <div ref={ref} onKeyDown={onKeyDown} className="relative min-w-0">
      <button
        ref={trigger}
        onClick={() => setOpen(!open)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={`${selectClass} truncate text-left disabled:opacity-60 ${highlight ? "!border-accent/60" : ""}`}
      >
        {display}
      </button>
      <Icon name="chevronDown" size={14} className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />

      {mounted && (
        <div data-closing={closing || undefined} className={`nj-glass-strong nj-pop absolute top-full z-20 mt-2 rounded-xl p-2 shadow-2xl shadow-black/40 ${panelClass}`}>
          {children(close)}
        </div>
      )}
    </div>
  );
}
