import { toCustom } from "../../lib/effects/presets.js";
import { btnPrimary } from "../../lib/styles.js";
import { usePreferences } from "../../hooks/usePreferences.js";
import Modal from "../ui/Modal.jsx";
import EffectTransfer from "./EffectTransfer.jsx";
import LayerList from "./LayerList.jsx";
import ThemePreview from "./ThemePreview.jsx";

// A space of its own for building an effect from layers, with a live preview beside the controls
export default function EffectMakerDialog({ theme, onChange, onClose }) {
  const { prefs } = usePreferences();
  const effect = theme.effect;

  return (
    <Modal
      title="Effect maker"
      width="60rem"
      onClose={onClose}
      // Importing a built-in effect turns it into a custom one so its layers can be edited here
      headerActions={<EffectTransfer effect={effect} onImport={(imported) => onChange(toCustom(imported))} />}
    >
      {(close) => (
        <>
          <div className="mt-5 grid gap-6 md:grid-cols-[22rem_1fr]">
            <div className="md:sticky md:top-0 md:self-start">
              <ThemePreview theme={theme} animate quality={prefs.effectsQuality} />
            </div>
            <LayerList layers={effect.layers} onChange={(layers) => onChange({ ...effect, layers })} />
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={close} className={btnPrimary}>Done</button>
          </div>
        </>
      )}
    </Modal>
  );
}
