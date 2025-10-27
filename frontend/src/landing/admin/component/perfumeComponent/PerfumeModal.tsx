// components/PerfumeModal.tsx
import React, { useState, useEffect } from "react";
import { FaTimes, FaSpinner, FaSave } from "react-icons/fa";
import { toast } from "react-toastify";
import {
  createPerfume,
  updatePerfume,
  type Perfume,
  type CreatePerfumeRequest,
} from "../../../../services/perfumeAPI/API";
import type { Brand } from "../../../../services/brandAPI/API";

interface PerfumeModalProps {
  perfume: Perfume | null;
  brands: Brand[];
  onClose: () => void;
}

const PerfumeModal: React.FC<PerfumeModalProps> = ({
  perfume,
  brands,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreatePerfumeRequest>({
    perfumeName: "",
    brand: "",
    uri: [""],
    price: 0,
    volume: 0,
    concentration: "EDT",
    targetAudience: "unisex",
    description: "",
    ingredients: "",
  });

  // ✅ Store original data for comparison
  const [originalData, setOriginalData] = useState<CreatePerfumeRequest | null>(
    null
  );

  useEffect(() => {
    if (perfume) {
      const data = {
        perfumeName: perfume.perfumeName,
        brand: typeof perfume.brand === "object" ? perfume.brand._id : "",
        uri: perfume.uri,
        price: perfume.price,
        volume: perfume.volume,
        concentration: perfume.concentration,
        targetAudience: perfume.targetAudience,
        description: perfume.description || "",
        ingredients: perfume.ingredients || "",
      };
      setFormData(data);
      setOriginalData(data); // ✅ Store original
    }
  }, [perfume]);

  // ✅ Check if data has changed
  const hasChanges = (): boolean => {
    if (!perfume || !originalData) return true; // New perfume

    return (
      formData.perfumeName !== originalData.perfumeName ||
      formData.brand !== originalData.brand ||
      formData.uri[0] !== originalData.uri[0] ||
      formData.price !== originalData.price ||
      formData.volume !== originalData.volume ||
      formData.concentration !== originalData.concentration ||
      formData.targetAudience !== originalData.targetAudience ||
      formData.description !== originalData.description ||
      formData.ingredients !== originalData.ingredients
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Check for changes
    if (!hasChanges()) {
      toast.info("ℹ️ No changes detected");
      return;
    }

    setLoading(true);

    try {
      if (perfume) {
        await updatePerfume(perfume._id, formData);
        toast.success("✅ Perfume updated successfully!");
      } else {
        await createPerfume(formData);
        toast.success("✅ Perfume created successfully!");
      }
      onClose();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to save perfume"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {/* ✅ Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(217, 119, 6, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #d97706, #f59e0b);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #b45309, #d97706);
        }
        /* Firefox */
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #d97706 rgba(217, 119, 6, 0.1);
        }
      `}</style>

      <div className="bg-white rounded-3xl border-2 border-amber-200 w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header - Fixed */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 flex items-center justify-between flex-shrink-0">
          <h2 className="text-2xl font-bold text-white">
            {perfume ? "Edit Perfume" : "Create New Perfume"}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <FaTimes />
          </button>
        </div>

        {/* Form - Scrollable with Custom Scrollbar */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto custom-scrollbar"
        >
          <div className="p-6 space-y-4 bg-amber-50/30">
            {/* Perfume Name */}
            <div>
              <label className="block text-amber-900 font-bold mb-2">
                Perfume Name *
              </label>
              <input
                type="text"
                required
                value={formData.perfumeName}
                onChange={(e) =>
                  setFormData({ ...formData, perfumeName: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                placeholder="Enter perfume name"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="block text-amber-900 font-bold mb-2">
                Brand *
              </label>
              <select
                required
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
              >
                <option value="">Select a brand</option>
                {brands.map((brand) => (
                  <option key={brand._id} value={brand._id}>
                    {brand.brandName}
                  </option>
                ))}
              </select>
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-amber-900 font-bold mb-2">
                Image URL *
              </label>
              <input
                type="url"
                required
                value={formData.uri[0]}
                onChange={(e) =>
                  setFormData({ ...formData, uri: [e.target.value] })
                }
                className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Price & Volume */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-amber-900 font-bold mb-2">
                  Price ($) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: parseFloat(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-amber-900 font-bold mb-2">
                  Volume (ml) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.volume}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      volume: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                />
              </div>
            </div>

            {/* Concentration & Target Audience */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-amber-900 font-bold mb-2">
                  Concentration *
                </label>
                <select
                  required
                  value={formData.concentration}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      concentration: e.target.value as any,
                    })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                >
                  <option value="EDT">EDT</option>
                  <option value="EDP">EDP</option>
                  <option value="Extrait">Extrait</option>
                  <option value="Cologne">Cologne</option>
                </select>
              </div>
              <div>
                <label className="block text-amber-900 font-bold mb-2">
                  Target Audience *
                </label>
                <select
                  required
                  value={formData.targetAudience}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      targetAudience: e.target.value as any,
                    })
                  }
                  className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-amber-900 font-bold mb-2">
                Description
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 resize-none"
                placeholder="Enter perfume description..."
              />
            </div>

            {/* Ingredients */}
            <div>
              <label className="block text-amber-900 font-bold mb-2">
                Ingredients
              </label>
              <textarea
                rows={3}
                value={formData.ingredients}
                onChange={(e) =>
                  setFormData({ ...formData, ingredients: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300 resize-none"
                placeholder="Enter main ingredients or notes (e.g., Bergamot, Jasmine, Vanilla, Sandalwood)"
              />
            </div>

            {/* Submit Buttons - Inside scrollable area */}
            <div className="flex space-x-4 pt-4 pb-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <FaSave />
                    <span>{perfume ? "Update" : "Create"} Perfume</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="px-8 bg-amber-100 hover:bg-amber-200 text-amber-800 py-4 rounded-xl font-bold transition-colors duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PerfumeModal;
