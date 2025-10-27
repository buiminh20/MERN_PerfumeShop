import api from "../Utils";

// ============================================
// 📦 TYPES & INTERFACES
// ============================================

// Member/Collector
export interface Member {
  _id: string;
  email: string;
  name: string;
  YOB?: number;
  gender?: string;
  isAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

// Request Types
export interface UpdateMemberProfileRequest {
  name?: string;
  YOB?: number;
  gender?: string;
}

// Response Types
export interface MemberListResponse {
  success: boolean;
  count: number;
  data: Member[];
}

export interface MemberDetailResponse {
  success: boolean;
  data: Member;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: Member;
}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
}

// ============================================
// 👥 MEMBER API METHODS
// ============================================

/**
 * Get all members/collectors (Admin only)
 * GET /api/members
 */
export const getAllMembers = async (): Promise<Member[]> => {
  try {
    const response = await api.get<MemberListResponse>("/members");
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to fetch members",
      }
    );
  }
};

/**
 * Get member by ID (Protected)
 * GET /api/members/:id
 */
export const getMemberById = async (memberId: string): Promise<Member> => {
  try {
    const response = await api.get<MemberDetailResponse>(
      `/members/${memberId}`
    );
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || { success: false, message: "Member not found" }
    );
  }
};

/**
 * Update member profile (Owner only)
 * PUT /api/members/:id
 * Note: Only the owner can update their own profile
 */
export const updateMemberProfile = async (
  memberId: string,
  data: UpdateMemberProfileRequest
): Promise<Member> => {
  try {
    const response = await api.put<ApiResponse>(`/members/${memberId}`, data);
    if (!response.data.data) {
      throw new Error("No data returned");
    }
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to update profile",
      }
    );
  }
};

/**
 * Delete member account (Owner only)
 * DELETE /api/members/:id
 * Note: Only the owner can delete their own account
 */
export const deleteMember = async (
  memberId: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await api.delete<ApiResponse>(`/members/${memberId}`);
    return {
      success: response.data.success,
      message: response.data.message,
    };
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to delete member",
      }
    );
  }
};

// ============================================
// 📤 DEFAULT EXPORT
// ============================================
export default {
  getAllMembers,
  getMemberById,
  updateMemberProfile,
  deleteMember,
};
