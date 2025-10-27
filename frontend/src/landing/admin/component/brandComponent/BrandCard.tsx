// components/BrandCard.tsx
import React from "react";
import { FaEdit, FaTrash, FaTags, FaBox } from "react-icons/fa";
import type { Brand } from "../../../../services/brandAPI/API";

interface BrandCardProps {
  brand: Brand;
  perfumeCount: number;
  onEdit: (brand: Brand) => void;
  onDelete: (brandId: string, hasPerfumes: boolean) => void;
}

const BrandCard: React.FC<BrandCardProps> = ({
  brand,
  perfumeCount,
  onEdit,
  onDelete,
}) => {
  const hasPerfumes = perfumeCount > 0;

  return (
    <div className="group bg-white rounded-2xl border-2 border-amber-200 overflow-hidden hover:border-amber-400 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
      {/* Header with gradient */}
      <div className="bg-gradient-to-br from-pink-600 to-pink-700 p-6 relative">
        <div className="flex items-center justify-between">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg">
            <FaTags className="text-white text-3xl" />
          </div>
          {hasPerfumes && (
            <div className="bg-yellow-500 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
              <span className="text-xs font-bold text-white">IN USE</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 bg-amber-50/30">
        <h3 className="text-xl font-bold text-amber-900 mb-4 group-hover:text-pink-600 transition-colors duration-300">
          {brand.brandName}
        </h3>

        {/* Stats */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex items-center space-x-2 text-amber-700">
            <FaBox className="text-pink-600" />
            <span className="text-sm font-semibold">
              {perfumeCount} Perfume{perfumeCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Date Info */}
        <div className="text-xs text-amber-600 mb-6 bg-amber-100 px-3 py-2 rounded-lg font-mono">
          Created: {new Date(brand.createdAt).toLocaleDateString()}
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={() => onEdit(brand)}
            className="flex-1 flex items-center justify-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            <FaEdit />
            <span>Edit</span>
          </button>
          <button
            onClick={() => onDelete(brand._id, hasPerfumes)}
            disabled={hasPerfumes}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-md ${
              hasPerfumes
                ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
                : "bg-red-500 hover:bg-red-600 text-white"
            }`}
            title={
              hasPerfumes
                ? "Cannot delete: This brand has perfumes"
                : "Delete brand"
            }
          >
            <FaTrash />
            <span>Delete</span>
          </button>
        </div>

        {hasPerfumes && (
          <p className="text-xs text-yellow-600 mt-3 text-center font-semibold bg-yellow-100 py-2 rounded-lg">
            Remove all perfumes before deleting
          </p>
        )}
      </div>
    </div>
  );
};

export default BrandCard;
