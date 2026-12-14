import { useState } from "react";
import { api } from "../../lib/api.js";
import { btnPrimary } from "../../lib/styles.js";

// Edit the theme as raw JSON; the server checks it before it's applied to the draft
export default function JsonEditor({ theme, onApply }) {
  const [text, setText] = useState(JSON.stringify(theme, null, 2));
  const [error, setError] = useState(null);

  async function handleApply() {
    try {
      onApply(await api("/themes/validate", { method: "POST", body: JSON.parse(text) }));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        rows={22}
        aria-label="Theme JSON"
        className="rounded-lg border border-text/15 bg-surface p-3 font-mono text-[11px] leading-relaxed outline-none focus:border-accent"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button onClick={handleApply} className={`${btnPrimary} self-start`}>Apply JSON</button>
    </div>
  );
}
