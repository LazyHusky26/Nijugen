import { useState } from "react";
import { usePreferences } from "../../hooks/usePreferences.js";
import Segmented from "../ui/Segmented.jsx";
import ThemePreview from "./ThemePreview.jsx";
import VisualEditor from "./VisualEditor.jsx";
import JsonEditor from "./JsonEditor.jsx";

const MODES = [["visual", "Visual"], ["json", "JSON"]];

// Live preview on the left, controls on the right; edits a draft, nothing is saved here
export default function ThemeEditor({ draft, onChange, covers }) {
  const { prefs } = usePreferences();
  const [mode, setMode] = useState("visual");
  const setTheme = (theme) => onChange({ ...draft, theme });

  return (
    <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_21rem]">
      <div className="lg:sticky lg:top-20">
        <ThemePreview theme={draft.theme} covers={covers} animate quality={prefs.effectsQuality} />
      </div>

      <div className="flex flex-col gap-5">
        <Segmented label="Editor mode" options={MODES} value={mode} onChange={setMode} />
        {mode === "visual" ? (
          <VisualEditor theme={draft.theme} onChange={setTheme} />
        ) : (
          <JsonEditor key={JSON.stringify(draft.theme)} theme={draft.theme} onApply={setTheme} />
        )}
      </div>
    </div>
  );
}
