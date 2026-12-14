import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

// Shared frame around every page; the current page renders where <Outlet /> is
export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}
