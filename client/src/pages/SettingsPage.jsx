import { Link } from "react-router-dom";
import { usePreferences } from "../hooks/usePreferences.js";
import { useToast } from "../hooks/useToast.js";
import { btn } from "../lib/styles.js";
import DataSettings from "../components/settings/DataSettings.jsx";
import QuitSettings from "../components/settings/QuitSettings.jsx";
import ProfileSettings from "../components/settings/ProfileSettings.jsx";
import StreamSettings from "../components/settings/StreamSettings.jsx";
import { SettingRow, SettingsCard } from "../components/settings/SettingsCard.jsx";
import Segmented from "../components/ui/Segmented.jsx";
import Switch from "../components/ui/Switch.jsx";

export default function SettingsPage() {
  const { prefs, updatePreferences } = usePreferences();
  const toast = useToast();
  const update = (patch) => updatePreferences(patch).catch((err) => toast(err.message, "error"));

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 2xl:max-w-4xl">
      <div className="mb-1">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted">These are saved for this profile only.</p>
      </div>

      <ProfileSettings />

      <SettingsCard title="Appearance" description="How the site looks and moves on this computer.">
        <SettingRow title="Theme" description="Colors, background, fonts and effects.">
          <Link to="/theme" className={`${btn} inline-block`}>Open themes</Link>
        </SettingRow>
        <SettingRow title="Startup animation" description="Play the logo animation when you open the site or switch profiles.">
          <Switch label="Startup animation" checked={prefs.startupAnimation} onChange={(startupAnimation) => update({ startupAnimation })} />
        </SettingRow>
        <SettingRow title="Background effects" description="Show the animated effect from your theme.">
          <Switch label="Background effects" checked={prefs.effects} onChange={(effects) => update({ effects })} />
        </SettingRow>
        <SettingRow title="Show effects on" description="Every page, or just the home page." disabled={!prefs.effects}>
          <div className="w-48">
            <Segmented
              label="Show effects on"
              options={[["all", "Every page"], ["home", "Home only"]]}
              value={prefs.effectsScope}
              onChange={(effectsScope) => update({ effectsScope })}
            />
          </div>
        </SettingRow>
        <SettingRow
          title="Effect quality"
          description="Low draws fewer particles at a lower frame rate, which helps on slower computers."
          disabled={!prefs.effects}
        >
          <div className="w-40">
            <Segmented
              label="Effect quality"
              options={[["high", "High"], ["low", "Low"]]}
              value={prefs.effectsQuality}
              onChange={(effectsQuality) => update({ effectsQuality })}
            />
          </div>
        </SettingRow>
      </SettingsCard>

      <StreamSettings />

      <DataSettings />

      <QuitSettings />
    </div>
  );
}
