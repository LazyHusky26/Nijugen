import { useState } from "react";
import { btnPrimary, btnQuiet } from "../../lib/styles.js";
import ConfirmDialog from "../ui/ConfirmDialog.jsx";

// The name and actions for the selected theme
export default function ThemeToolbar({ item, name, active, onName, actions }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-text/10 pb-5">
      <div className="min-w-0 flex-1">
        <input
          value={name}
          onChange={(e) => onName(e.target.value)}
          disabled={item.builtIn}
          maxLength={40}
          aria-label="Theme name"
          className="-mx-2 w-full max-w-md rounded-md bg-transparent px-2 py-1 text-2xl font-bold outline-none hover:bg-surface focus:bg-surface focus:ring-2 focus:ring-accent disabled:hover:bg-transparent"
        />
        <p className="text-sm text-muted">
          {item.builtIn ? "Built-in" : "Custom"}
          {active && " · In use"}
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        {active ? (
          <span className="px-3 text-sm text-muted">In use</span>
        ) : (
          <button onClick={() => actions.apply(item.id)} className={btnPrimary}>Use this theme</button>
        )}
        <button onClick={() => actions.duplicate(item)} className={btnQuiet}>Duplicate</button>
        <button onClick={() => actions.export(item)} className={btnQuiet}>Export</button>
        {!item.builtIn && (
          <button onClick={() => setConfirming(true)} className={`${btnQuiet} hover:text-red-400`}>Delete</button>
        )}
      </div>

      {confirming && (
        <ConfirmDialog
          title={`Delete “${item.name}”?`}
          message="This removes the theme from your library. Anyone using it goes back to Dark."
          confirmLabel="Delete theme"
          danger
          onConfirm={() => actions.remove(item.id)}
          onClose={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
