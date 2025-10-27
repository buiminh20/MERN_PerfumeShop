// pages/Admin/AdminCollectors.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaSearch,
  FaSpinner,
  FaExclamationCircle,
  FaUsers,
  FaCrown,
  FaUser,
  FaInfoCircle,
  FaShieldAlt,
  FaSortUp,
  FaSortDown,
  FaSort,
  FaGem,
  FaTags,
  FaSignOutAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { getAllMembers, type Member } from "../../../services/adminAPI/API";
import { logout } from "../../../services/userAPI/auth/API";
import { useAuth } from "../../../hook/useAuth";
// import { useAuth } from "../../../hooks/useAuth";

type SortField = "name" | "email" | "createdAt" | "YOB";
type SortOrder = "asc" | "desc";

const AdminCollectors: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth(); // ✅ Use hook
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState<"all" | "admin" | "member">(
    "all"
  );

  // Sorting states
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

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
      const membersData = await getAllMembers();
      setMembers(membersData);
    } catch (err: any) {
      setError(err.message || "Failed to load members");
      toast.error(`❌ ${err.message || "Failed to load members"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("✅ Logged out successfully");
    navigate("/login");
  };

  // Sorting function
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Filter and sort members
  const filteredMembers = members
    .filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRole =
        filterRole === "all" ||
        (filterRole === "admin" && member.isAdmin) ||
        (filterRole === "member" && !member.isAdmin);

      return matchesSearch && matchesRole;
    })
    .sort((a, b) => {
      let aValue: any = a[sortField];
      let bValue: any = b[sortField];

      if (sortField === "createdAt") {
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
      }

      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Calculate statistics
  const stats = {
    total: members.length,
    admins: members.filter((m) => m.isAdmin).length,
    members: members.filter((m) => !m.isAdmin).length,
  };

  const SortIcon: React.FC<{ field: SortField }> = ({ field }) => {
    if (sortField !== field) {
      return <FaSort className="text-amber-400" />;
    }
    return sortOrder === "asc" ? (
      <FaSortUp className="text-blue-600" />
    ) : (
      <FaSortDown className="text-blue-600" />
    );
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
                className="flex items-center space-x-2 px-4 py-2 bg-amber-100 text-amber-900 rounded-lg font-semibold"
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
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 mb-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <FaUsers className="text-white text-4xl" />
                <h2 className="text-3xl font-bold text-white">
                  Members & Collectors
                </h2>
              </div>
              <p className="text-white/90">{stats.total} Total Users</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-100 border-2 border-blue-300 rounded-3xl p-4 mb-8 flex items-start space-x-3">
          <FaInfoCircle className="text-blue-600 text-xl mt-1 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-bold mb-1">Member Management</p>
            <p>
              View all registered members and administrators. Members can only
              manage their own profiles through the member routes.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 p-6 mb-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <FaSearch className="absolute left-4 top-4 text-amber-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                className="w-full pl-12 pr-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 placeholder-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Role Filter */}
            <select
              className="px-4 py-3 bg-amber-50/50 border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as any)}
            >
              <option value="all">All Users</option>
              <option value="admin">Admins Only</option>
              <option value="member">Members Only</option>
            </select>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-2">
              <FaUsers className="text-blue-600 text-2xl" />
              <h3 className="text-amber-700/70 text-sm font-semibold">
                Total Users
              </h3>
            </div>
            <p className="text-4xl font-bold text-amber-900">{stats.total}</p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-2">
              <FaCrown className="text-yellow-500 text-2xl" />
              <h3 className="text-amber-700/70 text-sm font-semibold">
                Administrators
              </h3>
            </div>
            <p className="text-4xl font-bold text-yellow-600">{stats.admins}</p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-amber-200 p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-2">
              <FaUser className="text-blue-600 text-2xl" />
              <h3 className="text-amber-700/70 text-sm font-semibold">
                Members
              </h3>
            </div>
            <p className="text-4xl font-bold text-blue-600">{stats.members}</p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
            <p className="text-amber-800 text-lg font-medium">
              Loading members...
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

        {/* Members Table */}
        {!loading && !error && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-900">
                {filteredMembers.length} User
                {filteredMembers.length !== 1 ? "s" : ""} Found
              </h2>
            </div>

            {filteredMembers.length === 0 ? (
              <div className="text-center py-20">
                <FaExclamationCircle className="text-amber-400 text-6xl mx-auto mb-4" />
                <p className="text-amber-800 text-xl mb-6">
                  {searchTerm
                    ? "No members found matching your search."
                    : "No members found."}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border-2 border-amber-200 overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-amber-100 border-b border-amber-200">
                        <th className="px-6 py-4 text-left">
                          <button
                            onClick={() => handleSort("name")}
                            className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300 font-bold"
                          >
                            <span>Name</span>
                            <SortIcon field="name" />
                          </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <button
                            onClick={() => handleSort("email")}
                            className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300 font-bold"
                          >
                            <span>Email</span>
                            <SortIcon field="email" />
                          </button>
                        </th>
                        <th className="px-6 py-4 text-left">
                          <button
                            onClick={() => handleSort("YOB")}
                            className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300 font-bold"
                          >
                            <span>Age</span>
                            <SortIcon field="YOB" />
                          </button>
                        </th>
                        <th className="px-6 py-4 text-left text-amber-800 font-bold">
                          Gender
                        </th>
                        <th className="px-6 py-4 text-left text-amber-800 font-bold">
                          Role
                        </th>
                        <th className="px-6 py-4 text-left">
                          <button
                            onClick={() => handleSort("createdAt")}
                            className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300 font-bold"
                          >
                            <span>Joined</span>
                            <SortIcon field="createdAt" />
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.map((member, index) => (
                        <tr
                          key={member._id}
                          className={`border-b border-amber-100 hover:bg-amber-50 transition-colors duration-300 ${
                            index % 2 === 0 ? "bg-amber-50/30" : "bg-white"
                          }`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                                <FaUser className="text-white text-sm" />
                              </div>
                              <div>
                                <p className="text-amber-900 font-bold">
                                  {member.name}
                                </p>
                                <p className="text-xs text-amber-600 font-mono">
                                  ID: {member._id.slice(-8)}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-amber-800">
                            {member.email}
                          </td>
                          <td className="px-6 py-4 text-amber-800">
                            {member.YOB
                              ? `${new Date().getFullYear() - member.YOB} years`
                              : "N/A"}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-amber-800 capitalize font-semibold">
                              {member.gender || "N/A"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {member.isAdmin ? (
                              <div className="inline-flex items-center space-x-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold border border-yellow-300">
                                <FaShieldAlt className="text-xs" />
                                <span>Admin</span>
                              </div>
                            ) : (
                              <div className="inline-flex items-center space-x-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold border border-blue-300">
                                <FaUser className="text-xs" />
                                <span>Member</span>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 text-amber-800 text-sm font-semibold">
                            {new Date(member.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer */}
                <div className="bg-amber-100 px-6 py-4 border-t border-amber-200">
                  <p className="text-sm text-amber-800 font-semibold">
                    Showing {filteredMembers.length} of {members.length} total
                    users
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminCollectors;
