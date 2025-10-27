// components/PerfumeCard.tsx
import React from "react";
import { FaEdit, FaTrash, FaStar, FaEye, FaLeaf } from "react-icons/fa";
import type { Perfume } from "../../../../services/perfumeAPI/API";

interface PerfumeCardProps {
  perfume: Perfume;
  onEdit?: (perfume: Perfume) => void;
  onDelete?: (perfumeId: string) => void;
  onView?: (perfumeId: string) => void;
  showActions?: boolean;
}

const PerfumeCard: React.FC<PerfumeCardProps> = ({
  perfume,
  onEdit,
  onDelete,
  onView,
  showActions = true,
}) => {
  return (
    <div className="group bg-white rounded-2xl border-2 border-amber-200 overflow-hidden hover:border-amber-400 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl">
      {/* Image */}
      <div className="relative h-56 bg-gradient-to-br from-amber-100 to-yellow-100 overflow-hidden">
        <img
          src={perfume.uri[0] || "/placeholder.png"}
          alt={perfume.perfumeName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          <span className="bg-purple-600 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
            {perfume.concentration}
          </span>
          <span className="bg-pink-600 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold capitalize shadow-md">
            {perfume.targetAudience}
          </span>
        </div>

        {/* Actions Overlay */}
        {showActions && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
            {onView && (
              <button
                onClick={() => onView(perfume._id)}
                className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                title="View Details"
              >
                <FaEye />
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(perfume)}
                className="w-12 h-12 bg-yellow-500 hover:bg-yellow-600 rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                title="Edit"
              >
                <FaEdit />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(perfume._id)}
                className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                title="Delete"
              >
                <FaTrash />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 bg-amber-50/30">
        <h3 className="text-lg font-bold text-amber-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors duration-300">
          {perfume.perfumeName}
        </h3>

        <p className="text-sm text-amber-700/70 mb-3 font-medium">
          {typeof perfume.brand === "object"
            ? perfume.brand?.brandName
            : "Unknown Brand"}
        </p>

        {/* Price & Volume */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-amber-700">
            ${perfume.price}
          </span>
          <span className="text-sm text-amber-600 font-semibold bg-amber-100 px-3 py-1 rounded-full">
            {perfume.volume}ml
          </span>
        </div>

        {/* Ingredients Section */}
        {perfume.ingredients && (
          <div className="mb-4 p-3 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <FaLeaf className="text-green-600 text-sm" />
              <span className="text-xs font-bold text-green-800 uppercase">
                Ingredients
              </span>
            </div>
            <p className="text-xs text-green-700 line-clamp-2">
              {perfume.ingredients}
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-amber-200">
          <div className="flex items-center space-x-1 text-yellow-500">
            <FaStar />
            <span className="text-sm text-amber-700 font-semibold">
              {perfume.comments?.length || 0} reviews
            </span>
          </div>
          <span className="text-xs text-amber-600 font-mono bg-amber-100 px-2 py-1 rounded">
            {perfume._id.slice(-6)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PerfumeCard;
