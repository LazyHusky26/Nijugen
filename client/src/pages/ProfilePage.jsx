import { useState } from "react";
import { useFetch } from "../hooks/useFetch.js";
import { useProfile } from "../hooks/useProfile.js";
import { formatTime } from "../lib/stats.js";
import ActivityChart from "../components/profile/ActivityChart.jsx";
import CollectionStats from "../components/profile/CollectionStats.jsx";
import GenreLeaderboard from "../components/profile/GenreLeaderboard.jsx";
import ProfileHeader from "../components/profile/ProfileHeader.jsx";
import TopAnime from "../components/profile/TopAnime.jsx";
import Segmented from "../components/ui/Segmented.jsx";

const PERIODS = [["week", "This week"], ["month", "This month"], ["year", "This year"]];
const PERIOD_NAME = { week: "this week", month: "this month", year: "this year" };

function Tile({ label, value, hint }) {
  return (
    <div className="nj-glass rounded-2xl p-4 md:p-5">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1.5 text-3xl font-extrabold tabular-nums tracking-tight">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <section className="nj-glass rounded-2xl p-5">
      <h2 className="mb-5 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}

// Your photo, name and color, plus what you've been watching this week, month or year
export default function ProfilePage() {
  const { activeProfile } = useProfile();
  const [period, setPeriod] = useState("week");
  const { data: stats, loading, error } = useFetch(`/api/profiles/${activeProfile.id}/stats?period=${period}`);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5">
      <h1 className="sr-only">Profile</h1>
      <ProfileHeader />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Your activity</h2>
        <div className="w-full sm:w-72"><Segmented label="Time period" options={PERIODS} value={period} onChange={setPeriod} /></div>
      </div>

      {error ? (
        <div role="alert" className="nj-glass rounded-2xl p-6 text-center">
          <p className="font-semibold">Couldn't load your activity</p>
          <p className="mt-1 text-sm text-muted">{error.message}. If you just updated Nijugen, restart it and refresh this page.</p>
        </div>
      ) : !stats ? (
        <p role="status" className="py-10 text-center text-sm text-muted">Loading…</p>
      ) : (
        <div className={`flex flex-col gap-5 transition-opacity ${loading ? "opacity-60" : ""}`}>
          {!stats.episodes && (
            <div className="nj-glass rounded-2xl p-6 text-center">
              <p className="font-semibold">Nothing {PERIOD_NAME[period]} yet</p>
              <p className="mt-1 text-sm text-muted">Open an episode and your genres, streak and charts start filling in here.</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Tile label="Episodes opened" value={stats.episodes} />
            <Tile label="Time watching" value={formatTime(stats.minutes)} hint="about, from episode lengths" />
            <Tile label="Anime watched" value={stats.animeCount} />
            <Tile label="Day streak" value={stats.streak.current} hint={`Best: ${stats.streak.best}`} />
          </div>

          <Card title={`Favorite genres ${PERIOD_NAME[period]}`}>
            <GenreLeaderboard key={period} genres={stats.genres} />
          </Card>

          <div className="grid gap-5 md:grid-cols-5">
            <div className="md:col-span-3">
              <Card title={period === "year" ? "Episodes per month" : "Episodes per day"}>
                <ActivityChart key={period} chart={stats.chart} period={period} />
              </Card>
            </div>
            <div className="md:col-span-2">
              <Card title="Most watched"><TopAnime top={stats.top} /></Card>
            </div>
          </div>
        </div>
      )}

      <Card title="Your collection"><CollectionStats /></Card>
      <p className="pb-4 text-center text-xs text-muted">Counts episodes you open here, from the day you started using Nijugen. Time is estimated from episode lengths.</p>
    </div>
  );
}
