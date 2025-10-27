// services/userAPI/auth/API.ts
import api from "../../Utils";

// ============================================
// 📋 TYPES
// ============================================
export interface User {
  id: string;
  email: string;
  name: string;
  YOB?: number;
  gender?: string;
  isAdmin: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  YOB?: number;
  gender?: string;
}

export interface UpdateProfileRequest {
  name?: string;
  YOB?: number;
  gender?: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

// ============================================
// 🔄 HELPER: Dispatch Auth Change Event
// ============================================
const dispatchAuthChange = () => {
  window.dispatchEvent(new Event("auth-change"));
};

// ============================================
// 🔐 AUTH FUNCTIONS
// ============================================

// Login
export const login = async (email: string, password: string) => {
  try {
    const response = await api.post("/auth/login", { email, password });

    if (response.data.success) {
      // ✅ Backend returns: { success, message, data: { member, token } }
      const { token, member } = response.data.data;

      // Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(member));

      // ✅ Dispatch event for same tab sync
      dispatchAuthChange();

      return { user: member, token };
    }

    throw new Error(response.data.message || "Login failed");
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Login failed"
    );
  }
};

// Register
export const register = async (userData: RegisterRequest) => {
  try {
    const response = await api.post("/auth/register", userData);

    if (response.data.success) {
      // ✅ Backend returns: { success, message, data: { member, token } }
      const { token, member } = response.data.data;

      // Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(member));

      // ✅ Dispatch event for same tab sync
      dispatchAuthChange();

      return { user: member, token };
    }

    throw new Error(response.data.message || "Registration failed");
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Registration failed"
    );
  }
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // ✅ Dispatch event for same tab sync
  dispatchAuthChange();
};

// Get Current User from localStorage
export const getCurrentUser = (): User | null => {
  try {
    const userStr = localStorage.getItem("user");
    if (!userStr || userStr === "undefined" || userStr === "null") {
      return null;
    }

    const user = JSON.parse(userStr);

    // Return user with proper structure
    return {
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      YOB: user.YOB,
      gender: user.gender,
      isAdmin: user.isAdmin || false,
    };
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return null;
  }
};

// Get Token
export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getToken() && !!getCurrentUser();
};

// Check if user is admin
export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.isAdmin === true;
};

// ============================================
// 👤 PROFILE FUNCTIONS
// ============================================

// Get Profile
export const getProfile = async (): Promise<User> => {
  try {
    const response = await api.get("/auth/me");

    if (response.data.success) {
      const userData = response.data.data;

      // Update localStorage with fresh data
      const updatedUser = {
        _id: userData._id,
        id: userData._id,
        email: userData.email,
        name: userData.name,
        YOB: userData.YOB,
        gender: userData.gender,
        isAdmin: userData.isAdmin || false,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      // ✅ Dispatch event for same tab sync
      dispatchAuthChange();

      return {
        id: userData._id,
        email: userData.email,
        name: userData.name,
        YOB: userData.YOB,
        gender: userData.gender,
        isAdmin: userData.isAdmin || false,
      };
    }

    throw new Error(response.data.message || "Failed to get profile");
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Failed to get profile"
    );
  }
};

// Update Profile
export const updateProfile = async (
  data: UpdateProfileRequest
): Promise<User> => {
  try {
    const response = await api.put("/auth/profile", data);

    if (response.data.success) {
      // ✅ Backend returns: { success, message, data: { member } }
      const userData = response.data.data.member;

      // Update localStorage with new data
      const updatedUser = {
        _id: userData._id,
        id: userData._id,
        email: userData.email,
        name: userData.name,
        YOB: userData.YOB,
        gender: userData.gender,
        isAdmin: userData.isAdmin || false,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      // ✅ Dispatch event for same tab sync
      dispatchAuthChange();

      return {
        id: userData._id,
        email: userData.email,
        name: userData.name,
        YOB: userData.YOB,
        gender: userData.gender,
        isAdmin: userData.isAdmin || false,
      };
    }

    throw new Error(response.data.message || "Failed to update profile");
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Failed to update profile"
    );
  }
};

// Change Password
export const changePassword = async (
  data: ChangePasswordRequest
): Promise<void> => {
  try {
    // ✅ Backend expects: currentPassword, newPassword
    const response = await api.put("/auth/change-password", {
      currentPassword: data.oldPassword, // ✅ Map oldPassword to currentPassword
      newPassword: data.newPassword,
    });

    if (response.data.success) {
      return;
    }

    throw new Error(response.data.message || "Failed to change password");
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Failed to change password"
    );
  }
};

// ============================================
// 🔄 REFRESH USER DATA
// ============================================
export const refreshUserData = async (): Promise<User | null> => {
  try {
    const token = getToken();
    if (!token) return null;

    return await getProfile();
  } catch (error) {
    console.error("Failed to refresh user data:", error);
    return getCurrentUser();
  }
};
