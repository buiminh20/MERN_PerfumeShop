// pages/Profile/ChangePassword.tsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaKey,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaSpinner,
  FaArrowLeft,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { toast } from "react-toastify";
import {
  changePassword,
  getCurrentUser,
} from "../../services/userAPI/auth/API";
import Header from "../../landing/user/component/Header";
// import Header from "../User/component/Header";

const ChangePassword: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Check if user is authenticated
  React.useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      toast.error("Please login first");
      navigate("/login");
    }
  }, [navigate]);

  const validateForm = (): boolean => {
    const newErrors = {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    };

    let isValid = true;

    // Validate current password
    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
      isValid = false;
    }

    // Validate new password
    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
      isValid = false;
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
      isValid = false;
    } else if (formData.newPassword === formData.currentPassword) {
      newErrors.newPassword =
        "New password must be different from current password";
      isValid = false;
    }

    // Validate confirm password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password";
      isValid = false;
    } else if (formData.confirmPassword !== formData.newPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      toast.success("✅ Password changed successfully!");

      // Clear form
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      // Redirect to profile after 1 second
      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to change password"}`);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    setErrors({ ...errors, [name]: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/profile"
          className="inline-flex items-center space-x-2 text-amber-800 hover:text-amber-600 mb-6 transition-colors duration-300 font-semibold"
        >
          <FaArrowLeft />
          <span>Back to Profile</span>
        </Link>

        <div className="max-w-2xl mx-auto">
          {/* Header Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6 border border-amber-100">
            <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 p-8">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <FaKey className="text-white text-3xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    Change Password
                  </h1>
                  <p className="text-white/90">
                    Update your account password for better security
                  </p>
                </div>
              </div>
            </div>

            {/* Security Tips */}
            <div className="p-6 bg-amber-50 border-b border-amber-100">
              <div className="flex items-start space-x-3">
                <FaShieldAlt className="text-amber-600 text-xl mt-1 flex-shrink-0" />
                <div className="text-sm text-amber-900">
                  <p className="font-bold mb-2">Password Security Tips:</p>
                  <ul className="list-disc list-inside space-y-1 text-amber-800">
                    <li>Use at least 6 characters</li>
                    <li>Mix uppercase and lowercase letters</li>
                    <li>Include numbers and special characters</li>
                    <li>Don't reuse old passwords</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-2xl p-8 border border-amber-100"
          >
            <div className="space-y-6">
              {/* Current Password */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-bold text-amber-900 mb-2">
                  <FaLock className="text-amber-600" />
                  <span>Current Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.currentPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                        : "border-amber-200 focus:border-amber-500 focus:ring-amber-200"
                    }`}
                    placeholder="Enter your current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-400 hover:text-amber-600 transition-colors duration-300"
                  >
                    {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.currentPassword && (
                  <p className="text-red-500 text-xs mt-1 font-semibold">
                    {errors.currentPassword}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-bold text-amber-900 mb-2">
                  <FaLock className="text-amber-600" />
                  <span>New Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.newPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                        : "border-amber-200 focus:border-amber-500 focus:ring-amber-200"
                    }`}
                    placeholder="Enter your new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-400 hover:text-amber-600 transition-colors duration-300"
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.newPassword && (
                  <p className="text-red-500 text-xs mt-1 font-semibold">
                    {errors.newPassword}
                  </p>
                )}
                {formData.newPassword && !errors.newPassword && (
                  <div className="mt-2">
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="flex-1 bg-amber-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            formData.newPassword.length < 6
                              ? "bg-red-500 w-1/3"
                              : formData.newPassword.length < 10
                              ? "bg-yellow-500 w-2/3"
                              : "bg-green-500 w-full"
                          }`}
                        ></div>
                      </div>
                      <span
                        className={`font-bold ${
                          formData.newPassword.length < 6
                            ? "text-red-500"
                            : formData.newPassword.length < 10
                            ? "text-yellow-500"
                            : "text-green-500"
                        }`}
                      >
                        {formData.newPassword.length < 6
                          ? "Weak"
                          : formData.newPassword.length < 10
                          ? "Medium"
                          : "Strong"}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-bold text-amber-900 mb-2">
                  <FaCheckCircle className="text-amber-600" />
                  <span>Confirm New Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.confirmPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                        : "border-amber-200 focus:border-amber-500 focus:ring-amber-200"
                    }`}
                    placeholder="Confirm your new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-400 hover:text-amber-600 transition-colors duration-300"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1 font-semibold">
                    {errors.confirmPassword}
                  </p>
                )}
                {formData.confirmPassword &&
                  formData.newPassword === formData.confirmPassword &&
                  !errors.confirmPassword && (
                    <p className="text-green-500 text-xs mt-1 flex items-center space-x-1 font-semibold">
                      <FaCheckCircle />
                      <span>Passwords match!</span>
                    </p>
                  )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg"
                >
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Changing Password...</span>
                    </>
                  ) : (
                    <>
                      <FaSave />
                      <span>Change Password</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
