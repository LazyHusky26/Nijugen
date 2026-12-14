import { useState } from "react";
import { btn, btnPrimary, inputClass } from "../../lib/styles.js";
import ColorPicker, { PROFILE_COLORS } from "./ColorPicker.jsx";
import ProfileAvatar from "./ProfileAvatar.jsx";

// Make a new profile: the avatar previews your choices as you make them
export default function ProfileForm({ onCreate, onCancel }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(PROFILE_COLORS[0]);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await onCreate({ name, color });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="nj-glass-strong nj-slide-up flex w-80 max-w-full flex-col items-center gap-5 rounded-2xl p-6">
      <ProfileAvatar profile={{ name, color }} size="h-24 w-24 text-4xl transition-colors duration-200" />
      <input
        autoFocus
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError(null);
        }}
        maxLength={24}
        placeholder="Profile name"
        aria-label="Profile name"
        className={`${inputClass} text-center`}
      />
      <ColorPicker value={color} onChange={setColor} />
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <div className="flex w-full gap-2">
        <button type="submit" disabled={!name.trim() || busy} className={`${btnPrimary} flex-1 py-2.5`}>Create profile</button>
        {onCancel && <button type="button" onClick={onCancel} className={`${btn} px-4`}>Cancel</button>}
      </div>
    </form>
  );
}
