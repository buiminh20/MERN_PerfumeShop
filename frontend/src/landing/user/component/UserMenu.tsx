// components/UserMenu.tsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaChevronDown,
  FaSignOutAlt,
  FaShieldAlt,
  FaCrown,
  FaGem,
} from "react-icons/fa";
import { logout } from "../../../services/userAPI/auth/API";
import { useAuth } from "../../../hook/useAuth";
// import { useAuth } from "../../../hooks/useAuth";

const UserMenu: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth(); // ✅ Single source of truth
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/login");
  };

  // ✅ Not logged in - Show Login/Signup buttons
  if (!user) {
    return (
      <div className="flex items-center space-x-4">
        <Link
          to="/login"
          className="flex items-center space-x-2 px-6 py-2 text-amber-800 hover:text-amber-600 font-semibold transition-colors duration-300 border border-amber-200 rounded-lg hover:bg-amber-50"
        >
          <FaUser />
          <span>Login</span>
        </Link>
        <Link
          to="/register"
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold"
        >
          <FaGem />
          <span>Sign Up</span>
        </Link>
      </div>
    );
  }

  // ✅ Logged in - Show User Dropdown
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-5 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-xl hover:shadow-xl transition-all duration-300 group border border-amber-500/30"
      >
        {/* User Avatar */}
        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center ring-2 ring-white/30">
          {user.isAdmin ? (
            <FaCrown className="text-white text-sm" />
          ) : (
            <FaUser className="text-white text-sm" />
          )}
        </div>

        {/* User Info */}
        <div className="text-left hidden md:block">
          <p className="text-sm font-bold tracking-wide">{user.name}</p>
          <p className="text-xs opacity-90 font-medium">
            {user.isAdmin ? "Administrator" : "Member"}
          </p>
        </div>

        {/* Dropdown Icon */}
        <FaChevronDown
          className={`text-sm transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-amber-200/50 overflow-hidden z-50 animate-fadeIn">
          {/* User Info Header */}
          <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 px-5 py-5 text-white relative overflow-hidden">
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
            </div>

            <div className="relative flex items-center space-x-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center ring-4 ring-white/30">
                {user.isAdmin ? (
                  <FaCrown className="text-2xl text-white" />
                ) : (
                  <FaUser className="text-2xl text-white" />
                )}
              </div>
              <div>
                <p className="font-bold text-base tracking-wide">{user.name}</p>
                <p className="text-xs opacity-90 font-medium mt-1">
                  {user.email}
                </p>
                {user.isAdmin && (
                  <div className="mt-2 inline-flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold">
                    <FaShieldAlt />
                    <span>ADMIN ACCESS</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* Profile */}
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 px-5 py-3 hover:bg-amber-50 transition-colors duration-200 text-gray-700 group"
            >
              <FaUser className="text-amber-600 group-hover:text-amber-700 transition-colors" />
              <span className="font-semibold">My Profile</span>
            </Link>

            {/* Admin Dashboard (Only for Admins) */}
            {user.isAdmin && (
              <>
                <div className="border-t border-amber-100 my-2"></div>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-3 px-5 py-3 hover:bg-amber-50 transition-colors duration-200 text-gray-700 group"
                >
                  <FaShieldAlt className="text-yellow-600 group-hover:text-yellow-700 transition-colors" />
                  <span className="font-semibold">Admin Dashboard</span>
                </Link>
              </>
            )}

            {/* Logout */}
            <div className="border-t border-amber-100 my-2"></div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-5 py-3 hover:bg-red-50 transition-colors duration-200 text-red-600 group"
            >
              <FaSignOutAlt className="group-hover:text-red-700 transition-colors" />
              <span className="font-semibold">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
