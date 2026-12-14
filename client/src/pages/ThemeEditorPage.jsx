import { useEffect, useRef, useState } from "react";
import { useTheme } from "../hooks/useTheme.js";
import PresetPanel from "../components/theme/PresetPanel.jsx";
import VisualEditor from "../components/theme/VisualEditor.jsx";
import JsonEditor from "../components/theme/JsonEditor.jsx";

export default function ThemeEditorPage() {
  const { savedTheme, saveTheme, applyTheme } = useTheme();
  const [draft, setDraft] = useState(savedTheme);
  const [tab, setTab] = useState("visual");
  const [message, setMessage] = useState(null);

  // Every change is shown live on the site; leaving without saving restores the saved theme
  const savedRef = useRef(savedTheme);
  savedRef.current = savedTheme;
  useEffect(() => applyTheme(draft), [draft, applyTheme]);
  useEffect(() => () => applyTheme(savedRef.current), [applyTheme]);

  async function handleSave() {
    try {
      setDraft(await saveTheme(draft));
      setMessage("Theme saved");
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Customize</h1>
        <div className="flex items-center gap-3">
          {message && <span className="text-sm text-muted">{message}</span>}
          <button onClick={() => setDraft(savedTheme)} className="rounded-lg bg-surface px-4 py-2 text-sm">
            Revert
          </button>
          <button onClick={handleSave} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
            Save theme
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <PresetPanel theme={draft} onPick={setDraft} />

        <div className="flex gap-2">
          {[["visual", "Visual"], ["json", "JSON"]].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-lg px-4 py-1.5 text-sm ${tab === id ? "bg-accent text-white" : "bg-surface"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "visual" ? (
          <VisualEditor theme={draft} onChange={setDraft} />
        ) : (
          <JsonEditor key={JSON.stringify(draft)} theme={draft} onApply={setDraft} />
        )}
      </div>
    </div>
  );
}
