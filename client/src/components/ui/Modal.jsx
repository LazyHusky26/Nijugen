import { useCallback, useEffect, useId, useRef, useState } from "react";

// A pop-up built on the browser's <dialog>, which traps focus and closes on Esc.
// Mount it to open it; `onClose` runs after the closing animation. `children` can be a function that receives `close`.
export default function Modal({ title, onClose, children, width = "26rem" }) {
  const ref = useRef(null);
  const closing = useRef(false);
  const [closingState, setClosingState] = useState(false);
  const titleId = useId();

  useEffect(() => {
    ref.current.showModal();
  }, []);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setClosingState(true);
    setTimeout(onClose, 150);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      data-closing={closingState || undefined}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // Clicks on the dimmed area land on the <dialog> itself
      onClick={(e) => e.target === ref.current && close()}
      style={{ width: `min(${width}, calc(100vw - 2rem))` }}
      className="nj-modal m-auto rounded-xl border border-text/15 bg-surface p-0 text-text shadow-2xl shadow-black/40 backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-5">
        <h2 id={titleId} className="text-lg font-bold">{title}</h2>
        {typeof children === "function" ? children(close) : children}
      </div>
    </dialog>
  );
}
