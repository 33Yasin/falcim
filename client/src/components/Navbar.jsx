import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("falcim_user"));
  const isAuthenticated = !!localStorage.getItem("falcim_token");

  const handleLogout = () => {
    localStorage.removeItem("falcim_token");
    localStorage.removeItem("falcim_user");
    navigate("/auth");
    window.location.reload();
  };

  return (
    <nav className="p-6 bg-transparent">
      <div className="container mx-auto flex justify-between items-center max-w-6xl">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <img src={logo} alt="Falcim Logo" className="h-12 w-auto" />
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link
            to="/"
            className={`transition-colors border-b-2 pb-1 ${
              location.pathname === "/"
                ? "border-[#6B5B95] text-[#2C2A3D]"
                : "border-transparent text-[#747182] hover:text-[#2C2A3D]"
            }`}
          >
            Günlük Fal
          </Link>
          <Link
            to="/history"
            className={`transition-colors border-b-2 pb-1 ${
              location.pathname === "/history"
                ? "border-[#6B5B95] text-[#2C2A3D]"
                : "border-transparent text-[#747182] hover:text-[#2C2A3D]"
            }`}
          >
            Arşiv
          </Link>
        </div>

        {/* Auth Button */}
        <div>
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="text-white bg-[#6B5B95] hover:bg-[#584980] px-6 py-2 rounded-full text-sm font-medium transition-all shadow-sm"
            >
              Çıkış Yap
            </button>
          ) : (
            <Link
              to="/auth"
              className="text-white bg-[#6B5B95] hover:bg-[#584980] px-6 py-2 rounded-full text-sm font-medium transition-all shadow-sm"
            >
              Giriş Yap
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
