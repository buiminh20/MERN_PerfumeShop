// pages/Admin/AdminBrands.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaPlus,
  FaSearch,
  FaSpinner,
  FaExclamationCircle,
  FaTags,
  FaInfoCircle,
  FaGem,
  FaUsers,
  FaShieldAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import {
  getAllBrands,
  deleteBrand,
  type Brand,
} from "../../../services/brandAPI/API";
import { getAllPerfumes } from "../../../services/perfumeAPI/API";
import { logout } from "../../../services/userAPI/auth/API";
import { useAuth } from "../../../hook/useAuth";
import BrandCard from "./brandComponent/BrandCard";
import BrandModal from "./brandComponent/BrandModal";

const AdminBrands: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [perfumeCounts, setPerfumeCounts] = useState<Record<string, number>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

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
      const [brandsData, perfumesData] = await Promise.all([
        getAllBrands(),
        getAllPerfumes(),
      ]);

      setBrands(brandsData);

      // Count perfumes per brand
      const counts: Record<string, number> = {};
      perfumesData.data.forEach((perfume) => {
        if (!perfume.brand) return;

        const brandId =
          typeof perfume.brand === "object"
            ? perfume.brand?._id
            : perfume.brand;

        if (brandId && typeof brandId === "string") {
          counts[brandId] = (counts[brandId] || 0) + 1;
        }
      });

      setPerfumeCounts(counts);
    } catch (err: any) {
      setError(err.message || "Failed to load brands");
      toast.error(`❌ ${err.message || "Failed to load brands"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingBrand(null);
    setShowModal(true);
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setShowModal(true);
  };

  const handleDelete = async (brandId: string, hasPerfumes: boolean) => {
    if (hasPerfumes) {
      toast.warning(
        "⚠️ Cannot delete this brand! This brand has perfumes associated with it. Please remove or reassign all perfumes before deleting the brand.",
        {
          autoClose: 5000,
          position: "top-center",
        }
      );
      return;
    }

    if (
      !window.confirm(
        "Are you sure you want to delete this brand?\n\nThis action cannot be undone."
      )
    ) {
      return;
    }

    try {
      await deleteBrand(brandId);
      toast.success("✅ Brand deleted successfully!");
      fetchData();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to delete brand"}`);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingBrand(null);
    fetchData();
  };

  const handleLogout = () => {
    logout();
    toast.success("✅ Logged out successfully");
    navigate("/login");
  };

  // Filter brands by search term
  const filteredBrands = brands.filter((brand) =>
    brand.brandName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Header with Navigation */}
      <div className="bg-white border-b border-amber-200 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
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
                className="flex items-center space-x-2 px-4 py-2 bg-amber-100 text-amber-900 rounded-lg font-semibold"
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
        {/* Page Header */}
        <div className="bg-gradient-to-r from-pink-600 to-pink-700 rounded-3xl p-8 mb-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <FaTags className="text-white text-4xl" />
                <h2 className="text-3xl font-bold text-white">
                  Brand Management
                </h2>
              </div>
              <p className="text-white/90">Manage your brand catalog</p>
            </div>
            <button
              onClick={handleCreate}
              className="flex items-center space-x-2 px-6 py-3 bg-white text-pink-700 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-bold"
            >
              <FaPlus />
              <span>Add New Brand</span>
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-100 border-2 border-blue-300 rounded-3xl p-4 mb-8 flex items-start space-x-3">
          <FaInfoCircle className="text-blue-600 text-xl mt-1 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-bold mb-1">Brand Deletion Policy</p>
            <p>
              Brands that have perfumes associated with them cannot be deleted.
              Remove or reassign all perfumes before deleting a brand.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 mb-8 shadow-lg">
          <div className="relative">
            <FaSearch className="absolute left-4 top-4 text-amber-400" />
            <input
              type="text"
              placeholder="Search brands by name..."
              className="w-full pl-12 pr-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 placeholder-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
            <p className="text-amber-800 text-lg font-medium">
              Loading brands...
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

        {/* Brands Grid */}
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-900">
                {filteredBrands.length} Brand
                {filteredBrands.length !== 1 ? "s" : ""} Found
              </h2>
              <div className="text-sm text-amber-700 font-semibold bg-amber-100 px-4 py-2 rounded-full">
                Total Perfumes:{" "}
                {Object.values(perfumeCounts).reduce((a, b) => a + b, 0)}
              </div>
            </div>

            {filteredBrands.length === 0 ? (
              <div className="text-center py-20">
                <FaExclamationCircle className="text-amber-400 text-6xl mx-auto mb-4" />
                <p className="text-amber-800 text-xl mb-6">
                  {searchTerm
                    ? "No brands found matching your search."
                    : "No brands found. Create your first brand!"}
                </p>
                {!searchTerm && (
                  <button
                    onClick={handleCreate}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-pink-700 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-bold"
                  >
                    <FaPlus />
                    <span>Add New Brand</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredBrands.map((brand) => (
                  <BrandCard
                    key={brand._id}
                    brand={brand}
                    perfumeCount={perfumeCounts[brand._id] || 0}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Statistics */}
        {!loading && !error && brands.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
              <h3 className="text-amber-700/70 text-sm font-semibold mb-2">
                Total Brands
              </h3>
              <p className="text-4xl font-bold text-amber-900">
                {brands.length}
              </p>
            </div>
            <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
              <h3 className="text-amber-700/70 text-sm font-semibold mb-2">
                Brands With Products
              </h3>
              <p className="text-4xl font-bold text-green-600">
                {Object.keys(perfumeCounts).length}
              </p>
            </div>
            <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
              <h3 className="text-amber-700/70 text-sm font-semibold mb-2">
                Empty Brands
              </h3>
              <p className="text-4xl font-bold text-yellow-600">
                {brands.length - Object.keys(perfumeCounts).length}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <BrandModal brand={editingBrand} onClose={handleModalClose} />
      )}
    </div>
  );
};

export default AdminBrands;
