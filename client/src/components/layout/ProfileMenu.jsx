import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDismiss } from "../../hooks/useDismiss.js";
import { useProfile } from "../../hooks/useProfile.js";
import ProfileAvatar from "../profile/ProfileAvatar.jsx";
import Icon from "../ui/Icon.jsx";

const itemClass = "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-text/10";

// The avatar in the navbar; opens a small menu with Settings and Switch profile
export default function ProfileMenu() {
  const { activeProfile, selectProfile } = useProfile();
  const { pathname } = useLocation();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useDismiss(ref, open, close);
  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <div ref={ref} className="relative flex-none">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${activeProfile.name}, account menu`}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-text/10"
      >
        <ProfileAvatar profile={activeProfile} />
        <Icon name="chevronDown" size={14} className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="nj-glass-strong nj-pop absolute right-0 top-full z-20 mt-2 w-60 origin-top-right rounded-xl p-1.5 shadow-2xl shadow-black/40">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <ProfileAvatar profile={activeProfile} size="h-10 w-10 text-base" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{activeProfile.name}</p>
              <p className="text-xs text-muted">Watching now</p>
            </div>
          </div>
          <div className="my-1 h-px bg-text/10" />
          <Link to="/profile" className={itemClass}><Icon name="user" className="text-muted" />Profile</Link>
          <Link to="/list" className={itemClass}><Icon name="bookmark" className="text-muted" />My List</Link>
          <Link to="/theme" className={itemClass}><Icon name="drop" className="text-muted" />Theme</Link>
          <Link to="/settings" className={itemClass}><Icon name="sliders" className="text-muted" />Settings</Link>
          <div className="my-1 h-px bg-text/10" />
          <button onClick={() => selectProfile(null)} className={itemClass}><Icon name="swap" className="text-muted" />Switch profile</button>
        </div>
      )}
    </div>
  );
}
