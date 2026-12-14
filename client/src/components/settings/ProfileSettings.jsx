import { useState } from "react";
import { useProfile } from "../../hooks/useProfile.js";
import { useToast } from "../../hooks/useToast.js";
import { btnPrimary, inputClass } from "../../lib/styles.js";
import ColorPicker from "../profile/ColorPicker.jsx";
import ProfileAvatar from "../profile/ProfileAvatar.jsx";
import { SettingsCard } from "./SettingsCard.jsx";

// Rename the profile or change its color; the avatar previews the change before you save
export default function ProfileSettings() {
  const { activeProfile, updateProfile } = useProfile();
  const toast = useToast();
  const [name, setName] = useState(activeProfile.name);
  const [color, setColor] = useState(activeProfile.color);
  const [busy, setBusy] = useState(false);
  const dirty = name.trim() !== activeProfile.name || color !== activeProfile.color;

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const saved = await updateProfile(activeProfile.id, { name, color });
      setName(saved.name);
      toast("Profile saved");
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SettingsCard title="Profile" description="How you appear on the “Who's watching?” screen.">
      <form onSubmit={save} className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <ProfileAvatar profile={{ name, color }} size="h-20 w-20 text-3xl transition-colors duration-200" />
        <div className="flex flex-1 flex-col gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} aria-label="Profile name" className={inputClass} />
          <div className="flex justify-start"><ColorPicker value={color} onChange={setColor} /></div>
        </div>
        <button type="submit" disabled={!dirty || !name.trim() || busy} className={`${btnPrimary} self-start px-4 py-2 sm:self-center`}>Save</button>
      </form>
    </SettingsCard>
  );
}
