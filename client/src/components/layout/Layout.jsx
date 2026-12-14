import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";

// Shared frame around every page; the current page renders where <Outlet /> is
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      {/* Keyed by path so each new page eases in */}
      <main key={pathname} className="nj-enter mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}
