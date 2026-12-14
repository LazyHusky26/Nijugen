import { createContext, useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";

export const ProfileContext = createContext(null);

// Holds the profile list and who's watching, so any component can read them
export function ProfileProvider({ children }) {
  const [profiles, setProfiles] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api("/profiles"), api("/settings")])
      .then(([list, settings]) => {
        setProfiles(list);
        setActiveId(settings.activeProfileId);
      })
      .finally(() => setLoading(false));
  }, []);

  const selectProfile = useCallback(async (id) => {
    await api("/settings", { method: "PUT", body: { activeProfileId: id } });
    setActiveId(id);
  }, []);

  const createProfile = useCallback(async (data) => {
    const profile = await api("/profiles", { method: "POST", body: data });
    setProfiles((list) => [...list, profile]);
    return profile;
  }, []);

  const updateProfile = useCallback(async (id, patch) => {
    const profile = await api(`/profiles/${id}`, { method: "PUT", body: patch });
    setProfiles((list) => list.map((p) => (p.id === id ? profile : p)));
    return profile;
  }, []);

  const deleteProfile = useCallback(async (id) => {
    await api(`/profiles/${id}`, { method: "DELETE" });
    setProfiles((list) => list.filter((p) => p.id !== id));
    setActiveId((current) => (current === id ? null : current));
  }, []);

  const activeProfile = profiles.find((p) => p.id === activeId) ?? null;

  return (
    <ProfileContext.Provider
      value={{ profiles, activeProfile, loading, selectProfile, createProfile, updateProfile, deleteProfile }}
    >
      {children}
    </ProfileContext.Provider>
  );
}
