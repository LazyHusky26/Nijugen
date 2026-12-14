import ServerStatus from "../components/ServerStatus.jsx";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2">
      <h1 className="text-4xl font-bold text-accent">Nijugen</h1>
      <ServerStatus />
    </main>
  );
}
