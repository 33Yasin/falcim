import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation(); // Hangi sayfada olduğumuzu anlamak için

  return (
    <nav className="p-4 border-b border-slate-700/50 shadow-lg bg-slate-950/50 sticky top-0 z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center max-w-5xl">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 mb-4 md:mb-0 hover:scale-105 transition-transform"
        >
          ✨ Falcım ✨
        </Link>

        {/* Menü Linkleri */}
        <div className="flex space-x-6">
          <Link
            to="/"
            className={`font-medium transition-colors ${location.pathname === "/" ? "text-amber-400" : "text-slate-400 hover:text-amber-200"}`}
          >
            Yeni Fal Bak
          </Link>
          <Link
            to="/history"
            className={`font-medium transition-colors ${location.pathname === "/history" ? "text-amber-400" : "text-slate-400 hover:text-amber-200"}`}
          >
            Geçmiş Fallarım
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
