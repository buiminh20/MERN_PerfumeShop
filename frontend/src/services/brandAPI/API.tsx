// import api from '../index';

import api from "../Utils";

// ============================================
// 📦 TYPES & INTERFACES
// ============================================

// Brand
export interface Brand {
  _id: string;
  brandName: string;
  createdAt: string;
  updatedAt: string;
}

// Request Types
export interface CreateBrandRequest {
  brandName: string;
}

export interface UpdateBrandRequest {
  brandName: string;
}

// Response Types
export interface BrandListResponse {
  success: boolean;
  count: number;
  data: Brand[];
}

export interface BrandDetailResponse {
  success: boolean;
  data: Brand;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: Brand;
  error?: string;
}

// ============================================
// 🏷️ BRAND API METHODS
// ============================================

/**
 * Get all brands
 * GET /api/brands
 */
export const getAllBrands = async (): Promise<Brand[]> => {
  try {
    const response = await api.get<BrandListResponse>("/brands");
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to fetch brands",
      }
    );
  }
};

/**
 * Get single brand by ID
 * GET /api/brands/:brandId
 */
export const getBrandById = async (brandId: string): Promise<Brand> => {
  try {
    const response = await api.get<BrandDetailResponse>(`/brands/${brandId}`);
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || { success: false, message: "Brand not found" }
    );
  }
};

/**
 * Create new brand (Admin only)
 * POST /api/brands
 */
export const createBrand = async (data: CreateBrandRequest): Promise<Brand> => {
  try {
    const response = await api.post<ApiResponse>("/brands", data);
    if (!response.data.data) {
      throw new Error("No data returned");
    }
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to create brand",
      }
    );
  }
};

/**
 * Update brand (Admin only)
 * PUT /api/brands/:brandId
 */
export const updateBrand = async (
  brandId: string,
  data: UpdateBrandRequest
): Promise<Brand> => {
  try {
    const response = await api.put<ApiResponse>(`/brands/${brandId}`, data);
    if (!response.data.data) {
      throw new Error("No data returned");
    }
    return response.data.data;
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to update brand",
      }
    );
  }
};

/**
 * Delete brand (Admin only)
 * DELETE /api/brands/:brandId
 */
export const deleteBrand = async (
  brandId: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await api.delete<ApiResponse>(`/brands/${brandId}`);
    return {
      success: response.data.success,
      message: response.data.message,
    };
  } catch (error: any) {
    throw (
      error.response?.data || {
        success: false,
        message: "Failed to delete brand",
      }
    );
  }
};

// ============================================
// 📤 DEFAULT EXPORT
// ============================================
export default {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
};
