import React from "react";
import { FaGem } from "react-icons/fa";
import { Link } from "react-router-dom";
import UserMenu from "./UserMenu";
import { useAuth } from "../../../hook/useAuth";

const Header: React.FC = () => {
  const user = useAuth();
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-amber-50 via-white to-amber-50 shadow-xl backdrop-blur-md bg-opacity-95 border-b border-amber-200/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>

              {/* Logo container */}
              <div className="relative bg-gradient-to-br from-amber-500 via-yellow-600 to-amber-700 p-3 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <FaGem className="text-white text-2xl" />
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 bg-clip-text text-transparent tracking-wide">
                Mickeo Parfum
              </h1>
              <p className="text-xs text-amber-700/70 tracking-widest uppercase font-medium">
                Luxury Fragrances
              </p>
            </div>
          </Link>

          <UserMenu />
        </div>
      </div>
    </nav>
  );
};

export default Header;
