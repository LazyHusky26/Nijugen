import { useState } from "react";

// Long text clamped to a few lines with a toggle; short text is shown as is
export default function ReadMore({ text, limit = 320, className = "" }) {
  const [open, setOpen] = useState(false);
  const long = text.length > limit;

  return (
    <div className={className}>
      <p className={`whitespace-pre-line ${long && !open ? "line-clamp-4" : ""}`}>{text}</p>
      {long && (
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-1.5 text-sm font-medium text-accent transition hover:brightness-125">
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
