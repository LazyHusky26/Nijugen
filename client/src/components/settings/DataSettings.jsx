import { useState } from "react";
import { useLibrary } from "../../hooks/useLibrary.js";
import { useProfile } from "../../hooks/useProfile.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";
import { btn, btnDanger } from "../../lib/styles.js";
import ConfirmDialog from "../ui/ConfirmDialog.jsx";
import { SettingRow, SettingsCard } from "./SettingsCard.jsx";

// Clear this profile's lists or delete the profile; anything permanent asks first
export default function DataSettings() {
  const { saved, recent, watching, clearSaved, clearRecent, clearWatching } = useLibrary();
  const { activeProfile, deleteProfile } = useProfile();
  const toast = useToast();
  const [asking, setAsking] = useState(null);

  const run = (action, message) => () => action().then(() => message && toast(message)).catch((err) => toast(err.message, "error"));

  const questions = {
    list: {
      title: "Clear My List?",
      message: `This removes all ${saved.length} saved anime from your list.`,
      confirmLabel: "Clear list",
      onConfirm: run(clearSaved, "My List cleared"),
    },
    activity: {
      title: "Reset activity stats?",
      message: "This clears the episode counts, genres, streaks and charts on your profile page. Your lists and watch history stay.",
      confirmLabel: "Reset stats",
      onConfirm: run(() => api(`/api/profiles/${activeProfile.id}/activity`, { method: "DELETE" }), "Activity stats reset"),
    },
    profile: {
      title: `Delete ${activeProfile.name}?`,
      message: "This removes the profile with its My List, history, settings and themes choice. It can't be undone.",
      confirmLabel: "Delete profile",
      onConfirm: run(() => deleteProfile(activeProfile.id)),
    },
  };

  return (
    <SettingsCard title="Your data" description="Everything is stored on this computer.">
      <SettingRow title="Watch history" description={watching.length ? `${watching.length} anime in Continue watching.` : "Nothing watched yet."} disabled={!watching.length}>
        <button onClick={run(clearWatching, "Watch history cleared")} disabled={!watching.length} className={btn}>Clear</button>
      </SettingRow>
      <SettingRow title="Recently viewed" description={recent.length ? `${recent.length} anime in your history.` : "Nothing in your history."} disabled={!recent.length}>
        <button onClick={run(clearRecent, "History cleared")} disabled={!recent.length} className={btn}>Clear</button>
      </SettingRow>
      <SettingRow title="My List" description={saved.length ? `${saved.length} saved anime.` : "Nothing saved."} disabled={!saved.length}>
        <button onClick={() => setAsking("list")} disabled={!saved.length} className={btn}>Clear</button>
      </SettingRow>
      <SettingRow title="Activity stats" description="The numbers on your profile page: episodes, genres and streaks.">
        <button onClick={() => setAsking("activity")} className={btn}>Reset</button>
      </SettingRow>
      <SettingRow title="Delete this profile" description="Removes it and everything saved under it.">
        <button onClick={() => setAsking("profile")} className={btnDanger}>Delete</button>
      </SettingRow>

      {asking && <ConfirmDialog {...questions[asking]} danger onClose={() => setAsking(null)} />}
    </SettingsCard>
  );
}
