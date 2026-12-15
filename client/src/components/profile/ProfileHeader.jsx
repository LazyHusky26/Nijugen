import { useRef, useState } from "react";
import { useProfile } from "../../hooks/useProfile.js";
import { useToast } from "../../hooks/useToast.js";
import { btn, btnPrimary, inputClass } from "../../lib/styles.js";
import Icon from "../ui/Icon.jsx";
import AvatarEditor from "./AvatarEditor.jsx";
import ColorPicker from "./ColorPicker.jsx";
import ProfileAvatar from "./ProfileAvatar.jsx";

// The top of the profile page: change the picture, name and color. The picture previews your changes before you save them
export default function ProfileHeader() {
  const { activeProfile, updateProfile } = useProfile();
  const toast = useToast();
  const [name, setName] = useState(activeProfile.name);
  const [color, setColor] = useState(activeProfile.color);
  const [busy, setBusy] = useState(false);
  const [picked, setPicked] = useState(null); // the photo chosen for the editor
  const fileInput = useRef(null);
  const dirty = name.trim() !== activeProfile.name || color !== activeProfile.color;
  const since = new Date(activeProfile.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" });

  async function saveDetails(e) {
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

  const savePhoto = async (file) => {
    await updateProfile(activeProfile.id, { avatar: file });
    toast("Photo updated");
  };

  const removePhoto = () =>
    updateProfile(activeProfile.id, { avatar: null }).then(() => toast("Photo removed")).catch((err) => toast(err.message, "error"));

  return (
    <section className="nj-glass relative overflow-hidden rounded-2xl p-5 md:p-7">
      {/* A soft wash of the chosen color, so the color picker has a visible effect */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-30 transition-colors duration-300"
        style={{ backgroundImage: `linear-gradient(180deg, ${color}, transparent)` }}
      />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative flex-none self-start">
          <ProfileAvatar profile={{ ...activeProfile, name, color }} size="h-28 w-28 text-5xl shadow-xl shadow-black/30 transition-colors duration-200" />
          <button
            type="button"
            onClick={() => fileInput.current.click()}
            aria-label="Change photo"
            className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-2 ring-bg transition hover:brightness-110 active:scale-90"
          >
            <Icon name="camera" size={16} />
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = ""; // so choosing the same photo again still counts
              if (file) setPicked(file);
            }}
          />
        </div>

        <form onSubmit={saveDetails} className="flex min-w-0 flex-1 flex-col gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} aria-label="Profile name" className={`${inputClass} max-w-sm text-base font-semibold`} />
          <ColorPicker value={color} onChange={setColor} className="justify-start" />
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={!dirty || !name.trim() || busy} className={`${btnPrimary} px-4 py-2`}>Save</button>
            {activeProfile.avatar && <button type="button" onClick={removePhoto} className={`${btn} px-4 py-2`}>Remove photo</button>}
            <span className="text-xs text-muted">Member since {since}</span>
          </div>
        </form>
      </div>

      {picked && <AvatarEditor file={picked} onSave={savePhoto} onClose={() => setPicked(null)} />}
    </section>
  );
}
