// pages/Admin/AdminDashboard.tsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaGem,
  FaBox,
  FaTags,
  FaUsers,
  FaChartLine,
  FaCrown,
  FaSignOutAlt,
  FaArrowLeft,
  FaPlus,
  FaSpinner,
  FaShieldAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { getAllPerfumes } from "../../services/perfumeAPI/API";
import { getAllBrands } from "../../services/brandAPI/API";
import { logout } from "../../services/userAPI/auth/API";
import { getAllMembers } from "../../services/adminAPI/API";
import { useAuth } from "../../hook/useAuth";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPerfumes: 0,
    totalBrands: 0,
    totalMembers: 0,
    totalAdmins: 0,
  });

  useEffect(() => {
    if (!user || !user.isAdmin) {
      toast.error("❌ Access denied. Admin only.");
      navigate("/");
      return;
    }

    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [perfumesData, brandsData, membersData] = await Promise.all([
        getAllPerfumes(),
        getAllBrands(),
        getAllMembers(),
      ]);

      const adminCount = membersData.filter((m) => m.isAdmin).length;

      setStats({
        totalPerfumes: perfumesData.count,
        totalBrands: brandsData.length,
        totalMembers: membersData.length,
        totalAdmins: adminCount,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      toast.error("❌ Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("✅ Logged out successfully");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center">
        <FaSpinner className="text-amber-600 text-6xl animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Header */}
      <div className="bg-white border-b border-amber-200 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                <FaShieldAlt className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-amber-900">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-amber-700/70">
                  Welcome back, {user?.name}
                </p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-2">
              <Link
                to="/admin/perfumes"
                className="flex items-center space-x-2 px-4 py-2 text-amber-800 hover:bg-amber-100 rounded-lg transition-all duration-300 font-semibold"
              >
                <FaGem className="text-amber-600" />
                <span>Perfumes</span>
              </Link>
              <Link
                to="/admin/brands"
                className="flex items-center space-x-2 px-4 py-2 text-amber-800 hover:bg-amber-100 rounded-lg transition-all duration-300 font-semibold"
              >
                <FaTags className="text-amber-600" />
                <span>Brands</span>
              </Link>
              <Link
                to="/admin/collectors"
                className="flex items-center space-x-2 px-4 py-2 text-amber-800 hover:bg-amber-100 rounded-lg transition-all duration-300 font-semibold"
              >
                <FaUsers className="text-amber-600" />
                <span>Collectors</span>
              </Link>
            </nav>

            <div className="flex items-center space-x-3">
              <Link
                to="/"
                className="flex items-center space-x-2 px-4 py-2 text-amber-700 hover:text-amber-900 transition-colors duration-300 font-semibold"
              >
                <FaArrowLeft />
                <span className="hidden sm:inline">Store</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all duration-300 font-semibold"
              >
                <FaSignOutAlt />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 rounded-3xl p-8 mb-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-400/10 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

          <div className="relative flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2 tracking-wide">
                Welcome to Admin Panel
              </h2>
              <p className="text-white/90 text-lg">
                Manage your perfume store from here
              </p>
            </div>
            <FaCrown className="text-white text-7xl opacity-20" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Perfumes */}
          <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                <FaGem className="text-white text-2xl" />
              </div>
              <FaChartLine className="text-green-500 text-2xl" />
            </div>
            <h3 className="text-amber-700/70 text-sm font-semibold mb-1">
              Total Perfumes
            </h3>
            <p className="text-amber-900 text-4xl font-bold">
              {stats.totalPerfumes}
            </p>
          </div>

          {/* Total Brands */}
          <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-md">
                <FaTags className="text-white text-2xl" />
              </div>
              <FaChartLine className="text-green-500 text-2xl" />
            </div>
            <h3 className="text-amber-700/70 text-sm font-semibold mb-1">
              Total Brands
            </h3>
            <p className="text-amber-900 text-4xl font-bold">
              {stats.totalBrands}
            </p>
          </div>

          {/* Total Members */}
          <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <FaUsers className="text-white text-2xl" />
              </div>
              <FaChartLine className="text-green-500 text-2xl" />
            </div>
            <h3 className="text-amber-700/70 text-sm font-semibold mb-1">
              Total Members
            </h3>
            <p className="text-amber-900 text-4xl font-bold">
              {stats.totalMembers}
            </p>
          </div>

          {/* Total Admins */}
          <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-md">
                <FaShieldAlt className="text-white text-2xl" />
              </div>
              <FaCrown className="text-yellow-500 text-2xl" />
            </div>
            <h3 className="text-amber-700/70 text-sm font-semibold mb-1">
              Total Admins
            </h3>
            <p className="text-amber-900 text-4xl font-bold">
              {stats.totalAdmins}
            </p>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Manage Perfumes */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 overflow-hidden hover:border-purple-400 transition-all duration-300 group shadow-xl">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6">
              <FaGem className="text-white text-5xl mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Perfumes</h3>
              <p className="text-white/90 text-sm">Manage perfume catalog</p>
            </div>
            <div className="p-6 space-y-3 bg-amber-50/30">
              <Link
                to="/admin/perfumes"
                className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-purple-50 border border-amber-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <FaBox className="text-purple-600" />
                  <span className="text-amber-900 font-semibold">
                    View All Perfumes
                  </span>
                </div>
                <span className="text-amber-600 group-hover:text-purple-600 transition-colors font-bold">
                  →
                </span>
              </Link>
              <Link
                to="/admin/perfumes"
                className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-purple-50 border border-amber-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <FaPlus className="text-purple-600" />
                  <span className="text-amber-900 font-semibold">
                    Add New Perfume
                  </span>
                </div>
                <span className="text-amber-600 group-hover:text-purple-600 transition-colors font-bold">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Manage Brands */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 overflow-hidden hover:border-pink-400 transition-all duration-300 group shadow-xl">
            <div className="bg-gradient-to-r from-pink-600 to-pink-700 p-6">
              <FaTags className="text-white text-5xl mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Brands</h3>
              <p className="text-white/90 text-sm">Manage brand catalog</p>
            </div>
            <div className="p-6 space-y-3 bg-amber-50/30">
              <Link
                to="/admin/brands"
                className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-pink-50 border border-amber-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <FaBox className="text-pink-600" />
                  <span className="text-amber-900 font-semibold">
                    View All Brands
                  </span>
                </div>
                <span className="text-amber-600 group-hover:text-pink-600 transition-colors font-bold">
                  →
                </span>
              </Link>
              <Link
                to="/admin/brands"
                className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-pink-50 border border-amber-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <FaPlus className="text-pink-600" />
                  <span className="text-amber-900 font-semibold">
                    Add New Brand
                  </span>
                </div>
                <span className="text-amber-600 group-hover:text-pink-600 transition-colors font-bold">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Manage Collectors */}
          <div className="bg-white rounded-3xl border-2 border-amber-200 overflow-hidden hover:border-blue-400 transition-all duration-300 group shadow-xl">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
              <FaUsers className="text-white text-5xl mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Collectors</h3>
              <p className="text-white/90 text-sm">Manage members</p>
            </div>
            <div className="p-6 space-y-3 bg-amber-50/30">
              <Link
                to="/admin/collectors"
                className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-blue-50 border border-amber-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <FaUsers className="text-blue-600" />
                  <span className="text-amber-900 font-semibold">
                    View All Members
                  </span>
                </div>
                <span className="text-amber-600 group-hover:text-blue-600 transition-colors font-bold">
                  →
                </span>
              </Link>
              <div className="p-4 bg-amber-100 rounded-xl opacity-60 cursor-not-allowed border border-amber-200 shadow-sm">
                <div className="flex items-center space-x-3">
                  <FaPlus className="text-amber-500" />
                  <span className="text-amber-700 font-semibold">
                    Members Self-Register
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-3xl p-8 border-2 border-amber-200 shadow-lg">
          <h3 className="text-amber-900 font-bold text-xl mb-6 flex items-center gap-2">
            <FaShieldAlt className="text-amber-600" />
            Quick Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-amber-800">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="font-medium">
                Click on any card to view and manage items
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-pink-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="font-medium">
                Use the "Add New" buttons to create new entries
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="font-medium">
                Stats update automatically after changes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
