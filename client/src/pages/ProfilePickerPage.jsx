import { useState } from "react";
import { useProfile } from "../hooks/useProfile.js";
import { useToast } from "../hooks/useToast.js";
import { btnQuiet } from "../lib/styles.js";
import ProfileAvatar from "../components/profile/ProfileAvatar.jsx";
import ProfileForm from "../components/profile/ProfileForm.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import Icon from "../components/ui/Icon.jsx";

// "Who's watching?", shown whenever no profile is selected
export default function ProfilePickerPage() {
  const { profiles, selectProfile, createProfile, deleteProfile } = useProfile();
  const toast = useToast();
  const [creating, setCreating] = useState(profiles.length === 0);
  const [managing, setManaging] = useState(false);
  const [deleting, setDeleting] = useState(null);

  async function handleCreate(data) {
    const profile = await createProfile(data);
    await selectProfile(profile.id);
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-10 overflow-hidden px-4 py-12">
      <div aria-hidden className="nj-rainbow-bg pointer-events-none absolute left-1/2 top-[-6rem] h-[22rem] w-[52rem] max-w-full -translate-x-1/2 rounded-full opacity-25 blur-[110px]" />

      <div className="nj-slide-up relative flex flex-col items-center gap-2 text-center">
        <p className="nj-rainbow-text text-sm font-semibold uppercase tracking-[0.3em]">Nijugen</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          {creating ? (profiles.length ? "New profile" : "Make your profile") : managing ? "Manage profiles" : "Who's watching?"}
        </h1>
      </div>

      <div className="relative">
        {creating ? (
          <ProfileForm onCreate={handleCreate} onCancel={profiles.length ? () => setCreating(false) : null} />
        ) : (
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-8">
            {profiles.map((profile, i) => (
              <button
                key={profile.id}
                onClick={() => (managing ? setDeleting(profile) : selectProfile(profile.id))}
                className="nj-slide-up group flex w-28 flex-col items-center gap-3 rounded-2xl p-2"
                style={{ animationDelay: `${60 + i * 60}ms`, animationFillMode: "backwards" }}
              >
                <span className="relative">
                  <ProfileAvatar profile={profile} size="h-24 w-24 text-4xl shadow-xl shadow-black/30 transition duration-200 group-hover:scale-105 group-hover:ring-4 group-hover:ring-text/20 group-active:scale-95" />
                  {managing && (
                    <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 text-white">
                      <Icon name="trash" size={26} />
                    </span>
                  )}
                </span>
                <span className="max-w-full truncate text-sm text-muted transition-colors group-hover:text-text">{profile.name}</span>
              </button>
            ))}
            {!managing && (
              <button
                onClick={() => setCreating(true)}
                className="nj-slide-up group flex w-28 flex-col items-center gap-3 rounded-2xl p-2"
                style={{ animationDelay: `${60 + profiles.length * 60}ms`, animationFillMode: "backwards" }}
              >
                <span className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-text/25 text-muted transition duration-200 group-hover:scale-105 group-hover:border-accent group-hover:text-accent group-active:scale-95">
                  <Icon name="plus" size={32} />
                </span>
                <span className="text-sm text-muted transition-colors group-hover:text-text">Add profile</span>
              </button>
            )}
          </div>
        )}
      </div>

      {!creating && profiles.length > 0 && (
        <button onClick={() => setManaging(!managing)} className={`${btnQuiet} relative`}>
          {managing ? "Done" : "Manage profiles"}
        </button>
      )}

      {deleting && (
        <ConfirmDialog
          title={`Delete ${deleting.name}?`}
          message="This removes the profile with its My List, history and settings. It can't be undone."
          confirmLabel="Delete profile"
          danger
          onConfirm={() => deleteProfile(deleting.id).then(() => toast(`Deleted ${deleting.name}`)).catch((err) => toast(err.message, "error"))}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
