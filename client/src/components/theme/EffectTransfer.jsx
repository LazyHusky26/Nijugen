import { useState } from "react";
import { api } from "../../lib/api.js";
import { downloadJson, fileSafe } from "../../lib/download.js";
import { EFFECT_PRESETS, toCustom } from "../../lib/effects/presets.js";
import { btn } from "../../lib/styles.js";
import { useToast } from "../../hooks/useToast.js";
import ImportDialog from "./ImportDialog.jsx";

// Export the current effect to a file, or import one (the server checks it before it's used)
export default function EffectTransfer({ effect, onImport }) {
  const toast = useToast();
  const [importing, setImporting] = useState(false);

  function exportEffect() {
    const name = EFFECT_PRESETS[effect.preset]?.label ?? "Custom effect";
    // Built-in effects are exported as their layers, so the file works on its own
    downloadJson(`${fileSafe(name)}.nijugen-effect.json`, { app: "nijugen", type: "effect", version: 1, name, effect: toCustom(effect) });
    toast(`Exported “${name}”`);
  }

  async function importFile(file) {
    let data;
    try {
      data = JSON.parse(await file.text());
    } catch {
      throw new Error("That file isn't valid JSON.");
    }
    onImport(await api("/effects/validate", { method: "POST", body: data }));
    toast("Effect imported");
  }

  return (
    <>
      <div className="flex gap-2">
        <button onClick={() => setImporting(true)} className={btn}>Import effect</button>
        <button onClick={exportEffect} disabled={effect.preset === "none"} className={btn}>Export effect</button>
      </div>
      {importing && (
        <ImportDialog
          title="Import an effect"
          hint="Pick an effect file someone exported from Nijugen."
          onImport={importFile}
          onClose={() => setImporting(false)}
        />
      )}
    </>
  );
}
