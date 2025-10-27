// components/BrandModal.tsx
import React, { useState, useEffect } from "react";
import { FaTimes, FaSpinner, FaSave } from "react-icons/fa";
import { toast } from "react-toastify";
import {
  createBrand,
  updateBrand,
  type Brand,
} from "../../../../services/brandAPI/API";

interface BrandModalProps {
  brand: Brand | null;
  onClose: () => void;
}

const BrandModal: React.FC<BrandModalProps> = ({ brand, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [originalBrandName, setOriginalBrandName] = useState("");

  useEffect(() => {
    if (brand) {
      setBrandName(brand.brandName);
      setOriginalBrandName(brand.brandName);
    }
  }, [brand]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!brandName.trim()) {
      toast.error("❌ Please enter a brand name");
      return;
    }

    // ✅ Check for changes
    if (brand && brandName.trim() === originalBrandName) {
      toast.info("ℹ️ No changes detected");
      return;
    }

    setLoading(true);

    try {
      if (brand) {
        await updateBrand(brand._id, { brandName: brandName.trim() });
        toast.success("✅ Brand updated successfully!");
      } else {
        await createBrand({ brandName: brandName.trim() });
        toast.success("✅ Brand created successfully!");
      }
      onClose();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to save brand"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl border-2 border-amber-200 w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-600 to-pink-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {brand ? "Edit Brand" : "Create New Brand"}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <FaTimes />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 bg-amber-50/30">
          <div>
            <label className="block text-amber-900 font-bold mb-2">
              Brand Name *
            </label>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-amber-200 rounded-xl text-amber-900 placeholder-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all duration-300"
              placeholder="Enter brand name (e.g., Chanel, Dior)"
              autoFocus
            />
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-pink-600 to-pink-700 text-white py-4 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>{brand ? "Update" : "Create"} Brand</span>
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
        </form>
      </div>
    </div>
  );
};

export default BrandModal;
