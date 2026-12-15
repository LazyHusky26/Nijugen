import { Link } from "react-router-dom";
import { useProfile } from "../../hooks/useProfile.js";
import { btn } from "../../lib/styles.js";
import ProfileAvatar from "../profile/ProfileAvatar.jsx";
import { SettingRow, SettingsCard } from "./SettingsCard.jsx";

// Your photo, name and color are edited on the profile page; this is the way there
export default function ProfileSettings() {
  const { activeProfile } = useProfile();

  return (
    <SettingsCard title="Profile" description="How you appear on the “Who's watching?” screen.">
      <SettingRow title={activeProfile.name} description="Change your photo, name and color, and see your stats.">
        <div className="flex items-center gap-3">
          <ProfileAvatar profile={activeProfile} size="h-10 w-10 text-base" />
          <Link to="/profile" className={`${btn} inline-block`}>Open profile</Link>
        </div>
      </SettingRow>
    </SettingsCard>
  );
}
