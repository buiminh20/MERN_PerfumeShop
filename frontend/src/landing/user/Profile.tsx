// pages/Profile/Profile.tsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaBirthdayCake,
  FaVenusMars,
  FaEdit,
  FaSave,
  FaTimes,
  FaSpinner,
  FaKey,
  FaArrowLeft,
  FaShieldAlt,
  FaCrown,
} from "react-icons/fa";
import { toast } from "react-toastify";
import {
  getProfile,
  updateProfile,
  type User,
} from "../../services/userAPI/auth/API";
import Header from "./component/Header";
import { useAuth } from "../../hook/useAuth";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileData, setProfileData] = useState<User | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    YOB: 0,
    gender: "",
  });

  // ✅ Fix: Separate initial auth check from data fetching
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Only fetch if we don't have profile data yet
    if (!profileData) {
      fetchProfile();
    }
  }, [user]); // ✅ Only depend on user, not navigate or profileData

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const userData = await getProfile();
      setProfileData(userData);
      setFormData({
        name: userData.name || "",
        YOB: userData.YOB || 0,
        gender: userData.gender || "",
      });
    } catch (err: any) {
      toast.error(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    if (profileData) {
      setFormData({
        name: profileData.name || "",
        YOB: profileData.YOB || 0,
        gender: profileData.gender || "",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check if there are any changes
    const hasChanges =
      formData.name !== profileData?.name ||
      formData.YOB !== (profileData?.YOB || 0) ||
      formData.gender !== (profileData?.gender || "");

    if (!hasChanges) {
      toast.info("ℹ️ No changes detected");
      return;
    }

    setSaving(true);

    try {
      const profileUpdateData: any = {
        name: formData.name,
      };

      if (formData.YOB && formData.YOB > 0) {
        profileUpdateData.YOB = formData.YOB;
      }

      if (formData.gender && formData.gender !== "") {
        profileUpdateData.gender =
          formData.gender.charAt(0).toUpperCase() +
          formData.gender.slice(1).toLowerCase();
      }

      const updatedUser = await updateProfile(profileUpdateData);
      setProfileData(updatedUser);
      setFormData({
        name: updatedUser.name || "",
        YOB: updatedUser.YOB || 0,
        gender: updatedUser.gender || "",
      });

      toast.success("✅ Profile updated successfully!");
      setShowEditModal(false);
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to update profile"}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
        <Header />
        <div className="flex flex-col items-center justify-center py-20">
          <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
          <p className="text-amber-800 text-lg font-medium">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!user || !profileData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-amber-800 hover:text-amber-600 mb-6 transition-colors duration-300 font-semibold"
        >
          <FaArrowLeft />
          <span>Back to Store</span>
        </Link>

        <div className="max-w-3xl mx-auto">
          {/* Profile Header Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6 border border-amber-100">
            <div
              className={`h-32 ${
                user.isAdmin
                  ? "bg-gradient-to-r from-yellow-500 to-amber-600"
                  : "bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700"
              }`}
            ></div>

            <div className="relative px-8 pb-8">
              {/* Avatar */}
              <div className="absolute -top-16 left-8">
                <div
                  className={`w-32 h-32 rounded-full border-4 border-white shadow-xl flex items-center justify-center ${
                    user.isAdmin
                      ? "bg-gradient-to-br from-yellow-500 to-amber-600"
                      : "bg-gradient-to-br from-amber-600 to-yellow-600"
                  }`}
                >
                  {user.isAdmin ? (
                    <FaCrown className="text-white text-5xl" />
                  ) : (
                    <FaUser className="text-white text-5xl" />
                  )}
                </div>
              </div>

              <div className="pt-20">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-amber-900 mb-2">
                      {profileData.name}
                    </h1>
                    {user.isAdmin && (
                      <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
                        <FaCrown />
                        <span>Administrator</span>
                      </div>
                    )}
                    <p className="text-amber-700/70">{profileData.email}</p>
                  </div>

                  <button
                    onClick={handleEdit}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold"
                  >
                    <FaEdit />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Information Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6 border border-amber-100">
            <h2 className="text-2xl font-bold text-amber-900 mb-6">
              Profile Information
            </h2>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center space-x-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <FaEnvelope className="text-amber-600 text-2xl" />
                <div className="flex-1">
                  <p className="text-sm text-amber-700/70 mb-1">
                    Email Address
                  </p>
                  <p className="text-amber-900 font-semibold">
                    {profileData.email}
                  </p>
                </div>
              </div>

              {/* Name */}
              <div className="flex items-center space-x-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <FaUser className="text-amber-600 text-2xl" />
                <div className="flex-1">
                  <p className="text-sm text-amber-700/70 mb-1">Full Name</p>
                  <p className="text-amber-900 font-semibold">
                    {profileData.name}
                  </p>
                </div>
              </div>

              {/* Year of Birth */}
              <div className="flex items-center space-x-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <FaBirthdayCake className="text-amber-600 text-2xl" />
                <div className="flex-1">
                  <p className="text-sm text-amber-700/70 mb-1">
                    Year of Birth
                  </p>
                  <p className="text-amber-900 font-semibold">
                    {profileData.YOB ? (
                      <>
                        {profileData.YOB} (
                        {new Date().getFullYear() - profileData.YOB} years old)
                      </>
                    ) : (
                      "Not specified"
                    )}
                  </p>
                </div>
              </div>

              {/* Gender */}
              <div className="flex items-center space-x-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <FaVenusMars className="text-amber-600 text-2xl" />
                <div className="flex-1">
                  <p className="text-sm text-amber-700/70 mb-1">Gender</p>
                  <p className="text-amber-900 font-semibold capitalize">
                    {profileData.gender || "Not specified"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6 border-2 border-red-200">
            <h2 className="text-2xl font-bold text-red-600 mb-6">
              Security Settings
            </h2>

            <Link
              to="/change-password"
              className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl hover:shadow-lg transition-all duration-300 group border border-red-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center">
                  <FaKey className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-red-600 group-hover:text-orange-600 transition-colors">
                    Change Password
                  </h3>
                  <p className="text-sm text-red-600/70">
                    Update your account password
                  </p>
                </div>
              </div>
              <div className="text-red-600 text-2xl">→</div>
            </Link>
          </div>

          {/* Account Info */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-amber-100">
            <h2 className="text-2xl font-bold text-amber-900 mb-6">
              Account Information
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-3 border-b border-amber-100">
                <span className="text-amber-700/70 font-semibold">
                  User ID:
                </span>
                <span className="font-mono text-amber-900">
                  {profileData.id}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-amber-100">
                <span className="text-amber-700/70 font-semibold">
                  Account Type:
                </span>
                <span className="capitalize">
                  {user.isAdmin ? (
                    <span className="flex items-center space-x-1 text-yellow-600 font-bold">
                      <FaShieldAlt />
                      <span>Administrator</span>
                    </span>
                  ) : (
                    <span className="text-amber-900 font-semibold">Member</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-amber-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Edit Profile</h2>
              <button
                onClick={handleCloseModal}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors duration-300"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Name */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-semibold text-amber-900 mb-2">
                  <FaUser className="text-amber-600" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Year of Birth */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-semibold text-amber-900 mb-2">
                  <FaBirthdayCake className="text-amber-600" />
                  <span>Year of Birth</span>
                </label>
                <input
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={formData.YOB || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      YOB: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                  placeholder="Enter your birth year (e.g., 1990)"
                />
                {formData.YOB && formData.YOB > 0 && (
                  <p className="text-xs text-amber-700/70 mt-2">
                    You are {new Date().getFullYear() - formData.YOB} years old
                  </p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-semibold text-amber-900 mb-2">
                  <FaVenusMars className="text-amber-600" />
                  <span>Gender</span>
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 cursor-pointer bg-white"
                >
                  <option value="">Prefer not to say</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                >
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <FaSave />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={saving}
                  className="px-6 py-3 bg-amber-100 text-amber-800 rounded-xl hover:bg-amber-200 transition-colors duration-300 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
