import { useId, useState } from "react";

// A settings group that folds away; `hint` summarizes it while it's closed
export default function Section({ title, hint, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();

  return (
    <section className="border-t border-text/10 first:border-t-0">
      <h3>
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={bodyId}
          className="flex w-full items-center gap-3 py-3.5 text-left text-sm font-semibold transition-colors hover:text-accent"
        >
          <span className="flex-1">{title}</span>
          {!open && hint && <span className="flex items-center text-xs font-normal text-muted">{hint}</span>}
          <svg
            viewBox="0 0 16 16"
            className={`h-4 w-4 flex-none text-muted transition-transform duration-200 ${open ? "rotate-90" : ""}`}
            aria-hidden
          >
            <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>
      {/* Animates open/closed by growing a grid row; `inert` keeps hidden controls out of the tab order */}
      <div
        id={bodyId}
        inert={open ? undefined : true}
        className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="-mx-1 overflow-hidden px-1">
          <div className="pb-5 pt-1">{children}</div>
        </div>
      </div>
    </section>
  );
}
