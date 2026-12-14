import { usePreferences } from "../hooks/usePreferences.js";
import { useToast } from "../hooks/useToast.js";
import Segmented from "../components/ui/Segmented.jsx";
import Switch from "../components/ui/Switch.jsx";

function Row({ title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-6 border-t border-text/10 py-4 first:border-t-0">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-muted">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { prefs, updatePreferences } = usePreferences();
  const toast = useToast();
  const update = (patch) => updatePreferences(patch).catch((err) => toast(err.message, "error"));

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="text-sm text-muted">Saved for this profile only.</p>

      <h2 className="mb-1 mt-8 text-sm font-semibold">Effects</h2>
      <Row title="Background effects" description="Show the animated effect from your theme.">
        <Switch label="Background effects" checked={prefs.effects} onChange={(effects) => update({ effects })} />
      </Row>
      <Row title="Effect quality" description="Low draws fewer particles at a lower frame rate, which helps on slower computers.">
        <div className="w-40 flex-none">
          <Segmented
            label="Effect quality"
            options={[["high", "High"], ["low", "Low"]]}
            value={prefs.effectsQuality}
            onChange={(effectsQuality) => update({ effectsQuality })}
          />
        </div>
      </Row>
    </div>
  );
}
