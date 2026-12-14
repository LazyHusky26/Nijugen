import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/api.js";

// Built-in and saved themes; clicking one loads it into the editor
export default function PresetPanel({ theme, onPick }) {
  const [presets, setPresets] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState(null);

  const load = useCallback(() => api("/themes").then(setPresets), []);
  useEffect(() => {
    load();
  }, [load]);

  async function handleSave(e) {
    e.preventDefault();
    try {
      await api("/themes", { method: "POST", body: { name, theme } });
      setName("");
      setError(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    await api(`/themes/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface p-4">
      <h3 className="font-semibold">Presets</h3>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <span key={preset.id} className="flex items-center overflow-hidden rounded-lg bg-bg text-sm">
            <button onClick={() => onPick(preset.theme)} className="flex items-center gap-2 px-3 py-1.5 hover:text-accent">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.theme.colors.accent }} />
              {preset.name}
            </button>
            {!preset.builtIn && (
              <button onClick={() => handleDelete(preset.id)} aria-label={`Delete ${preset.name}`} className="px-2 text-muted hover:text-red-400">
                ×
              </button>
            )}
          </span>
        ))}
      </div>
      <form onSubmit={handleSave} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          placeholder="Save current look as..."
          className="flex-1 rounded-lg bg-bg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-accent"
        />
        <button className="rounded-lg bg-bg px-4 py-1.5 text-sm hover:text-accent">Save preset</button>
      </form>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
