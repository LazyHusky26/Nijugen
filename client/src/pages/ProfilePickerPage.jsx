import { useState } from "react";
import { useProfile } from "../hooks/useProfile.js";
import ProfileAvatar from "../components/profile/ProfileAvatar.jsx";
import ProfileForm from "../components/profile/ProfileForm.jsx";

// "Who's watching?" screen, shown whenever no profile is selected
export default function ProfilePickerPage() {
  const { profiles, selectProfile, createProfile, deleteProfile } = useProfile();
  const [creating, setCreating] = useState(profiles.length === 0);
  const [managing, setManaging] = useState(false);

  async function handleCreate(data) {
    const profile = await createProfile(data);
    await selectProfile(profile.id);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-3xl font-bold">
        {creating ? "Create your profile" : "Who's watching?"}
      </h1>

      {creating ? (
        <ProfileForm onCreate={handleCreate} onCancel={profiles.length ? () => setCreating(false) : null} />
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-6">
            {profiles.map((profile) => (
              <div key={profile.id} className="flex w-28 flex-col items-center gap-2">
                <button onClick={() => (managing ? deleteProfile(profile.id) : selectProfile(profile.id))}>
                  <ProfileAvatar profile={profile} size="h-24 w-24 text-4xl" />
                </button>
                <span className="text-sm">{managing ? `Delete ${profile.name}?` : profile.name}</span>
              </div>
            ))}
            <button onClick={() => setCreating(true)} className="flex w-28 flex-col items-center gap-2">
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-surface text-4xl text-muted">+</span>
              <span className="text-sm text-muted">Add profile</span>
            </button>
          </div>
          <button onClick={() => setManaging((m) => !m)} className="text-sm text-muted hover:text-text">
            {managing ? "Done" : "Manage profiles"}
          </button>
        </>
      )}
    </div>
  );
}
