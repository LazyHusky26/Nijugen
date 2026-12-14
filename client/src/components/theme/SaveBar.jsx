import { btn, btnPrimary, btnQuiet } from "../../lib/styles.js";

// Floats at the bottom while there are unsaved changes
export default function SaveBar({ builtIn, onRevert, onSave, onSaveAsNew }) {
  return (
    <div className="nj-slide-up fixed bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-text/15 bg-surface px-4 py-2.5 shadow-xl shadow-black/30">
      <span className="text-sm">{builtIn ? "Built-in themes can't be changed" : "Unsaved changes"}</span>
      <button onClick={onRevert} className={btnQuiet}>Revert</button>
      {builtIn ? (
        <button onClick={onSaveAsNew} className={btnPrimary}>Save as new theme</button>
      ) : (
        <>
          <button onClick={onSaveAsNew} className={btn}>Save as new</button>
          <button onClick={onSave} className={btnPrimary}>Save</button>
        </>
      )}
    </div>
  );
}
