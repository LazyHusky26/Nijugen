import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProfileProvider } from "./context/ProfileContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { PreferencesProvider } from "./context/PreferencesContext.jsx";
import { LibraryProvider } from "./context/LibraryContext.jsx";
import { useProfile } from "./hooks/useProfile.js";
import StartupSplash from "./components/brand/StartupSplash.jsx";
import Layout from "./components/layout/Layout.jsx";
import Loading from "./components/ui/Loading.jsx";
import HomePage from "./pages/HomePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import AnimeDetailPage from "./pages/AnimeDetailPage.jsx";
import WatchPage from "./pages/WatchPage.jsx";
import MyListPage from "./pages/MyListPage.jsx";
import ThemesPage from "./pages/ThemesPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProfilePickerPage from "./pages/ProfilePickerPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Shows the profile picker until someone is selected, then the real app in their theme
function ProfileGate() {
  const { activeProfile, loading } = useProfile();
  if (loading) return <Loading />;
  if (!activeProfile) return <ProfilePickerPage />;

  return (
    // Keyed by profile so switching profiles reloads that person's preferences and theme
    <PreferencesProvider key={activeProfile.id} profileId={activeProfile.id}>
      <ThemeProvider profileId={activeProfile.id}>
        <LibraryProvider profileId={activeProfile.id}>
          {/* Plays each time a profile is entered; the site loads underneath it */}
          <StartupSplash />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/anime/:id" element={<AnimeDetailPage />} />
              <Route path="/watch/:id/:episode" element={<WatchPage />} />
              <Route path="/list/:listId?" element={<MyListPage />} />
              <Route path="/theme" element={<ThemesPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </LibraryProvider>
      </ThemeProvider>
    </PreferencesProvider>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <ProfileProvider>
        <BrowserRouter>
          <ProfileGate />
        </BrowserRouter>
      </ProfileProvider>
    </ToastProvider>
  );
}
