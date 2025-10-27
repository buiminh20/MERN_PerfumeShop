// pages/Admin/AdminPerfumes.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaPlus,
  FaSearch,
  FaFilter,
  FaSpinner,
  FaExclamationCircle,
  FaGem,
  FaTags,
  FaUsers,
  FaShieldAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import {
  getAllPerfumes,
  deletePerfume,
  type Perfume,
  type PerfumeFilterQuery,
} from "../../../services/perfumeAPI/API";
import { getAllBrands, type Brand } from "../../../services/brandAPI/API";
import { logout } from "../../../services/userAPI/auth/API";
// import { useAuth } from "../../../hooks/useAuth";
import PerfumeCard from "./perfumeComponent/PerfumeCard";
import PerfumeModal from "./perfumeComponent/PerfumeModal";
import { useAuth } from "../../../hook/useAuth";

const AdminPerfumes: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth(); // ✅ Use hook
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingPerfume, setEditingPerfume] = useState<Perfume | null>(null);

  // Filter states
  const [filters, setFilters] = useState<PerfumeFilterQuery>({
    search: "",
    brand: "",
    targetAudience: undefined,
  });

  useEffect(() => {
    if (!user || !user.isAdmin) {
      toast.error("❌ Access denied. Admin only.");
      navigate("/");
      return;
    }

    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [perfumesData, brandsData] = await Promise.all([
        getAllPerfumes(filters),
        getAllBrands(),
      ]);
      setPerfumes(perfumesData.data);
      setBrands(brandsData);
    } catch (err: any) {
      setError(err.message || "Failed to load perfumes");
      toast.error(`❌ ${err.message || "Failed to load perfumes"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const response = await getAllPerfumes(filters);
      setPerfumes(response.data);
    } catch (err: any) {
      setError(err.message || "Search failed");
      toast.error(`❌ ${err.message || "Search failed"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFilters({
      search: "",
      brand: "",
      targetAudience: undefined,
    });
    fetchData();
  };

  const handleCreate = () => {
    setEditingPerfume(null);
    setShowModal(true);
  };

  const handleEdit = (perfume: Perfume) => {
    setEditingPerfume(perfume);
    setShowModal(true);
  };

  const handleDelete = async (perfumeId: string) => {
    if (!window.confirm("Are you sure you want to delete this perfume?")) {
      return;
    }

    try {
      await deletePerfume(perfumeId);
      toast.success("✅ Perfume deleted successfully!");
      fetchData();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to delete perfume"}`);
    }
  };

  const handleView = (perfumeId: string) => {
    navigate(`/perfume/${perfumeId}`);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingPerfume(null);
    fetchData();
  };

  const handleLogout = () => {
    logout();
    toast.success("✅ Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Header with Navigation */}
      <div className="bg-white border-b border-amber-200 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="w-10 h-10 bg-amber-100 hover:bg-amber-200 rounded-lg flex items-center justify-center text-amber-800 transition-colors duration-300"
              >
                <FaArrowLeft />
              </button>
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 rounded-xl flex items-center justify-center shadow-lg">
                <FaShieldAlt className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-amber-900">
                  Admin Panel
                </h1>
                <p className="text-sm text-amber-700/70">
                  Welcome, {user?.name}
                </p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-2">
              <Link
                to="/admin/perfumes"
                className="flex items-center space-x-2 px-4 py-2 bg-amber-100 text-amber-900 rounded-lg font-semibold"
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

            {/* Actions */}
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
        {/* Page Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl p-8 mb-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <FaGem className="text-white text-4xl" />
                <h2 className="text-3xl font-bold text-white">
                  Perfume Management
                </h2>
              </div>
              <p className="text-white/90">
                Manage your perfume catalog and inventory
              </p>
            </div>
            <button
              onClick={handleCreate}
              className="flex items-center space-x-2 px-6 py-3 bg-white text-purple-700 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-bold"
            >
              <FaPlus />
              <span>Add New Perfume</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Section */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 mb-8 shadow-lg">
          <div className="flex items-center mb-6">
            <FaFilter className="text-purple-600 text-xl mr-3" />
            <h3 className="text-xl font-bold text-amber-900">
              Search & Filter
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <FaSearch className="absolute left-4 top-4 text-amber-400" />
              <input
                type="text"
                placeholder="Search by name..."
                className="w-full pl-12 pr-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 placeholder-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                value={filters.search || ""}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
              />
            </div>

            {/* Brand Filter */}
            <select
              className="px-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer"
              value={filters.brand || ""}
              onChange={(e) =>
                setFilters({ ...filters, brand: e.target.value })
              }
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.brandName}
                </option>
              ))}
            </select>

            {/* Target Audience Filter */}
            <select
              className="px-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer"
              value={filters.targetAudience || ""}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  targetAudience: e.target.value as any,
                })
              }
            >
              <option value="">All Audiences</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="unisex">Unisex</option>
            </select>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={handleSearch}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:shadow-lg text-white py-3 rounded-xl font-bold transition-all duration-300"
              >
                Search
              </button>
              <button
                onClick={handleReset}
                className="px-6 bg-amber-100 hover:bg-amber-200 text-amber-800 py-3 rounded-xl font-bold transition-colors duration-300"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
            <p className="text-amber-800 text-lg font-medium">
              Loading perfumes...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border-2 border-red-300 rounded-3xl p-6 mb-8">
            <div className="flex items-center">
              <FaExclamationCircle className="text-red-600 text-3xl mr-4" />
              <div>
                <h3 className="text-red-800 font-bold text-lg">Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Perfumes Grid */}
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-900">
                {perfumes.length} Perfume{perfumes.length !== 1 ? "s" : ""}{" "}
                Found
              </h2>
            </div>

            {perfumes.length === 0 ? (
              <div className="text-center py-20">
                <FaExclamationCircle className="text-amber-400 text-6xl mx-auto mb-4" />
                <p className="text-amber-800 text-xl mb-6">
                  No perfumes found. Create your first perfume!
                </p>
                <button
                  onClick={handleCreate}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-bold"
                >
                  <FaPlus />
                  <span>Add New Perfume</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {perfumes.map((perfume) => (
                  <PerfumeCard
                    key={perfume._id}
                    perfume={perfume}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                    showActions={true}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <PerfumeModal
          perfume={editingPerfume}
          brands={brands}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default AdminPerfumes;
