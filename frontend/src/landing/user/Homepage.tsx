import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaFilter,
  FaStar,
  FaSpinner,
  FaExclamationCircle,
  FaGem,
  FaAward,
} from "react-icons/fa";
import heroImg from "../../assets/homepage/herosection.png";
import { getAllBrands, type Brand } from "../../services/brandAPI/API";
import {
  getAllPerfumes,
  type Perfume,
  type PerfumeFilterQuery,
} from "../../services/perfumeAPI/API";
import Footer from "./component/Footer";
import Header from "./component/Header";

const Homepage: React.FC = () => {
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [filters, setFilters] = useState<PerfumeFilterQuery>({
    search: "",
    brand: "",
    targetAudience: undefined,
  });

  useEffect(() => {
    fetchData();
  }, []);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* ========== HERO SECTION ========== */}
        <div className="relative bg-gradient-to-r from-amber-900 via-yellow-800 to-amber-900 rounded-3xl shadow-2xl mb-12 overflow-hidden">
          {/* Background Image with Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage: `url(${heroImg})`,
            }}
          ></div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-600/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/10 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>

          {/* Content */}
          <div className="relative px-8 py-20 md:py-28 text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                <FaGem className="text-5xl text-yellow-200" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in tracking-wide">
              Mickeo Parfum
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light tracking-wide max-w-3xl mx-auto">
              Discover your signature scent from our curated collection of
              premium fragrances
            </p>

            {/* Stats */}
            <div className="flex justify-center space-x-6">
              <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl border border-white/20">
                <p className="text-4xl font-bold text-yellow-200">
                  {perfumes.length}
                </p>
                <p className="text-sm uppercase tracking-widest mt-1">
                  Perfumes
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl border border-white/20">
                <p className="text-4xl font-bold text-yellow-200">
                  {brands.length}
                </p>
                <p className="text-sm uppercase tracking-widest mt-1">Brands</p>
              </div>
            </div>
          </div>
        </div>

        {/* ========== SEARCH & FILTER ========== */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-amber-100">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-amber-600 to-yellow-600 p-3 rounded-xl mr-4">
              <FaFilter className="text-white text-xl" />
            </div>
            <h2 className="text-3xl font-bold text-amber-900">
              Find Your Perfect Fragrance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="relative">
              <FaSearch className="absolute left-4 top-4 text-amber-400" />
              <input
                type="text"
                placeholder="Search by name..."
                className="w-full pl-12 pr-4 py-3 border-2 border-amber-200 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                value={filters.search || ""}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
              />
            </div>

            {/* Brand Filter */}
            <select
              className="px-4 py-3 border-2 border-amber-200 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer bg-white"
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
              className="px-4 py-3 border-2 border-amber-200 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer bg-white"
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
                className="flex-1 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white py-3 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Search
              </button>
              <button
                onClick={handleReset}
                className="px-6 bg-amber-100 text-amber-800 py-3 rounded-xl font-semibold hover:bg-amber-200 transition-colors duration-300"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* ========== LOADING STATE ========== */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
            <p className="text-amber-800 text-lg font-medium">
              Loading perfumes...
            </p>
          </div>
        )}

        {/* ========== ERROR STATE ========== */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center">
              <FaExclamationCircle className="text-red-500 text-3xl mr-4" />
              <div>
                <h3 className="text-red-800 font-bold text-lg">Error</h3>
                <p className="text-red-600">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* ========== PERFUMES GRID ========== */}
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-amber-900">
                {perfumes.length} Fragrance{perfumes.length !== 1 ? "s" : ""}{" "}
                Found
              </h2>
            </div>

            {perfumes.length === 0 ? (
              <div className="text-center py-20">
                <FaExclamationCircle className="text-amber-300 text-6xl mx-auto mb-4" />
                <p className="text-amber-700 text-xl">
                  No perfumes found. Try adjusting your filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {perfumes.map((perfume) => (
                  <Link
                    key={perfume._id}
                    to={`/perfume/${perfume._id}`}
                    className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-amber-100"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden h-56 bg-gradient-to-br from-amber-50 to-yellow-50">
                      <img
                        src={perfume.uri[0] || "/placeholder.png"}
                        alt={perfume.perfumeName}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 right-3 flex justify-between">
                        <span className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          {perfume.concentration}
                        </span>
                        <span className="bg-white/90 backdrop-blur-sm text-amber-800 px-3 py-1 rounded-full text-xs font-bold shadow-lg capitalize">
                          {perfume.targetAudience}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-amber-900 mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors duration-300">
                        {perfume.perfumeName}
                      </h3>

                      <p className="text-sm text-amber-700/70 mb-3 font-medium">
                        {perfume.brand?.brandName || "Unknown Brand"}
                      </p>

                      <div className="flex items-center space-x-2 mb-4">
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                          {perfume.volume}ml
                        </span>
                        {perfume.comments && perfume.comments.length > 0 && (
                          <span className="flex items-center space-x-1 text-yellow-600 text-xs font-semibold">
                            <FaStar />
                            <span>{perfume.comments.length} reviews</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                        <span className="text-2xl font-bold text-amber-700">
                          ${perfume.price}
                        </span>
                        <button className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                          View Details
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ========== FOOTER ========== */}
      <Footer />
    </div>
  );
};

export default Homepage;
