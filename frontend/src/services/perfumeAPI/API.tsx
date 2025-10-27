import api from "../Utils";

// ============================================
// 📦 TYPES & INTERFACES
// ============================================

// Brand
export interface Brand {
  _id: string;
  brandName: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Comment
export interface Comment {
  _id: string;
  member: {
    _id: string;
    name: string;
    email: string;
  };
  content: string;
  rating?: number;
  createdAt: string;
}

// Perfume
export interface Perfume {
  _id: string;
  perfumeName: string;
  brand: Brand | string; // Populated or ObjectId
  uri: string[]; // Array of image URLs
  price: number;
  volume: number;
  concentration: "EDT" | "EDP" | "Extrait" | "Cologne";
  targetAudience: "male" | "female" | "unisex";
  ingredients?: string; // ✅ FIXED: Changed from "" to string
  description?: string;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

// Request Types
export interface CreatePerfumeRequest {
  perfumeName: string;
  brand: string; // Brand ObjectId
  uri: string[];
  price: number;
  volume: number;
  concentration: "EDT" | "EDP" | "Extrait" | "Cologne";
  targetAudience: "male" | "female" | "unisex";
  description?: string;
  ingredients?: string; // ✅ Optional field
}

export interface UpdatePerfumeRequest {
  perfumeName?: string;
  brand?: string;
  uri?: string[];
  price?: number;
  volume?: number;
  concentration?: "EDT" | "EDP" | "Extrait" | "Cologne";
  targetAudience?: "male" | "female" | "unisex";
  description?: string;
  ingredients?: string; // ✅ Optional field
}

export interface PerfumeFilterQuery {
  search?: string;
  brand?: string;
  targetAudience?: "male" | "female" | "unisex";
  priceRange?: string; // e.g., "0-100"
}

// Response Types
export interface PerfumeListResponse {
  success: boolean;
  count: number;
  data: Perfume[];
}

export interface PerfumeDetailResponse {
  success: boolean;
  data: Perfume;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: Perfume;
}

// ============================================
// 🌸 PERFUME API METHODS (Public & Admin)
// ============================================

/**
 * Get all perfumes with optional filters
 * GET /api/perfumes
 */
export const getAllPerfumes = async (
  filters?: PerfumeFilterQuery
): Promise<PerfumeListResponse> => {
  try {
    const params = new URLSearchParams();

    if (filters?.search) params.append("search", filters.search);
    if (filters?.brand) params.append("brand", filters.brand);
    if (filters?.targetAudience)
      params.append("targetAudience", filters.targetAudience);
    if (filters?.priceRange) params.append("priceRange", filters.priceRange);

    const response = await api.get<PerfumeListResponse>(
      `/perfumes?${params.toString()}`
    );
    return response.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to fetch perfumes",
      }
    );
  }
};

/**
 * Get single perfume by ID
 * GET /api/perfumes/:id
 */
export const getPerfumeById = async (perfumeId: string): Promise<Perfume> => {
  try {
    const response = await api.get<PerfumeDetailResponse>(
      `/perfumes/${perfumeId}`
    );
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || { success: false, message: "Perfume not found" }
    );
  }
};

/**
 * Create new perfume (Admin only)
 * POST /api/perfumes
 */
export const createPerfume = async (
  data: CreatePerfumeRequest
): Promise<Perfume> => {
  try {
    const response = await api.post<ApiResponse>("/perfumes", data);
    if (!response.data.data) {
      throw new Error("No data returned");
    }
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to create perfume",
      }
    );
  }
};

/**
 * Update perfume (Admin only)
 * PUT /api/perfumes/:id
 */
export const updatePerfume = async (
  perfumeId: string,
  data: UpdatePerfumeRequest
): Promise<Perfume> => {
  try {
    const response = await api.put<ApiResponse>(`/perfumes/${perfumeId}`, data);
    if (!response.data.data) {
      throw new Error("No data returned");
    }
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to update perfume",
      }
    );
  }
};

/**
 * Delete perfume (Admin only)
 * DELETE /api/perfumes/:id
 */
export const deletePerfume = async (
  perfumeId: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await api.delete<ApiResponse>(`/perfumes/${perfumeId}`);
    return {
      success: response.data.success,
      message: response.data.message,
    };
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to delete perfume",
      }
    );
  }
};

// ============================================
// 🔍 FILTER & SEARCH HELPERS
// ============================================

/**
 * Search perfumes by name
 * GET /api/perfumes?search=...
 */
export const searchPerfumes = async (
  searchTerm: string
): Promise<Perfume[]> => {
  try {
    const response = await getAllPerfumes({ search: searchTerm });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { success: false, message: "Search failed" };
  }
};

/**
 * Filter perfumes by brand
 * GET /api/perfumes?brand=...
 */
export const getPerfumesByBrand = async (
  brandId: string
): Promise<Perfume[]> => {
  try {
    const response = await getAllPerfumes({ brand: brandId });
    return response.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to filter by brand",
      }
    );
  }
};

/**
 * Filter perfumes by target audience
 * GET /api/perfumes?targetAudience=...
 */
export const getPerfumesByAudience = async (
  audience: "male" | "female" | "unisex"
): Promise<Perfume[]> => {
  try {
    const response = await getAllPerfumes({ targetAudience: audience });
    return response.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to filter by audience",
      }
    );
  }
};

/**
 * Filter perfumes by price range
 * GET /api/perfumes?priceRange=min-max
 */
export const getPerfumesByPriceRange = async (
  minPrice: number,
  maxPrice: number
): Promise<Perfume[]> => {
  try {
    const response = await getAllPerfumes({
      priceRange: `${minPrice}-${maxPrice}`,
    });
    return response.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to filter by price",
      }
    );
  }
};

// ============================================
// 💬 COMMENT API METHODS (Member Protected)
// ============================================

/**
 * Add comment to perfume
 * POST /api/perfumes/:id/comments
 */
export const addComment = async (
  perfumeId: string,
  data: {
    content: string;
    rating?: number;
  }
): Promise<Comment> => {
  try {
    const response = await api.post<{
      success: boolean;
      message: string;
      data: Comment;
    }>(`/perfumes/${perfumeId}/comments`, data);
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to add comment",
      }
    );
  }
};

/**
 * Update user's own comment
 * PUT /api/perfumes/:id/comments/:commentId
 */
export const updateComment = async (
  perfumeId: string,
  commentId: string,
  data: {
    content: string;
    rating?: number;
  }
): Promise<Comment> => {
  try {
    const response = await api.put<{
      success: boolean;
      message: string;
      data: Comment;
    }>(`/perfumes/${perfumeId}/comments/${commentId}`, data);
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to update comment",
      }
    );
  }
};

/**
 * Delete user's own comment
 * DELETE /api/perfumes/:id/comments/:commentId
 */
export const deleteComment = async (
  perfumeId: string,
  commentId: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await api.delete<{
      success: boolean;
      message: string;
    }>(`/perfumes/${perfumeId}/comments/${commentId}`);
    return response.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to delete comment",
      }
    );
  }
};

// ============================================
// 📤 DEFAULT EXPORT
// ============================================
export default {
  // Public & Admin CRUD
  getAllPerfumes,
  getPerfumeById,
  createPerfume,
  updatePerfume,
  deletePerfume,

  // Filters & Search
  searchPerfumes,
  getPerfumesByBrand,
  getPerfumesByAudience,
  getPerfumesByPriceRange,

  // Comments
  addComment,
  updateComment,
  deleteComment,
};
