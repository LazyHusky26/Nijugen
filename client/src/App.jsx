import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProfileProvider } from "./context/ProfileContext.jsx";
import { useProfile } from "./hooks/useProfile.js";
import Layout from "./components/layout/Layout.jsx";
import Loading from "./components/ui/Loading.jsx";
import HomePage from "./pages/HomePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import AnimeDetailPage from "./pages/AnimeDetailPage.jsx";
import ProfilePickerPage from "./pages/ProfilePickerPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Shows the profile picker until someone is selected, then the real app
function ProfileGate() {
  const { activeProfile, loading } = useProfile();
  if (loading) return <Loading />;
  if (!activeProfile) return <ProfilePickerPage />;

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/anime/:id" element={<AnimeDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <ProfileGate />
      </BrowserRouter>
    </ProfileProvider>
  );
}
