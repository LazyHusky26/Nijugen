import { useState } from "react";
import { api } from "../../lib/api.js";

// Edit the theme as raw JSON; imported/pasted JSON is checked by the server before it's applied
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

  async function handleImport(e) {
    const file = e.target.files[0];
    if (file) setText(await file.text());
  }

  function handleDownload() {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: "nijugen-theme.json" });
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        rows={22}
        className="rounded-xl bg-surface p-3 font-mono text-xs outline-none focus:ring-2 focus:ring-accent"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={handleApply} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
          Apply JSON
        </button>
        <button onClick={handleDownload} className="rounded-lg bg-surface px-4 py-2 text-sm">
          Download
        </button>
        <label className="cursor-pointer rounded-lg bg-surface px-4 py-2 text-sm">
          Import file
          <input type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
        </label>
      </div>
    </div>
  );
}
