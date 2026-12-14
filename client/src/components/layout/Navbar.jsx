import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProfile } from "../../hooks/useProfile.js";
import ProfileAvatar from "../profile/ProfileAvatar.jsx";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { activeProfile, selectProfile } = useProfile();

  function handleSubmit(e) {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-10 border-b border-text/10 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
        <Link to="/" className="text-2xl font-bold text-accent">
          Nijugen
        </Link>
        <form onSubmit={handleSubmit} className="flex-1">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anime..."
            className="w-full max-w-md rounded-lg bg-surface px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
          />
        </form>
        <Link to="/search" className="text-sm text-muted hover:text-text">
          Browse
        </Link>
        <Link to="/list" className="text-sm text-muted hover:text-text">
          My List
        </Link>
        <Link to="/theme" className="text-sm text-muted hover:text-text">
          Theme
        </Link>
        <Link to="/settings" className="text-sm text-muted hover:text-text">
          Settings
        </Link>
        <button
          onClick={() => selectProfile(null)}
          title={`${activeProfile.name} (click to switch profile)`}
          className="flex items-center gap-2 text-sm text-muted hover:text-text"
        >
          <ProfileAvatar profile={activeProfile} />
          Switch
        </button>
      </div>
    </header>
  );
}
