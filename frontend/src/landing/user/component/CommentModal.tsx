// components/CommentModal.tsx
import React, { useState, useEffect } from "react";
import { FaTimes, FaSpinner, FaSave, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

interface CommentModalProps {
  perfumeId: string;
  existingComment?: {
    _id: string;
    content: string;
    rating: number;
  } | null;
  onClose: () => void;
  onSubmit: (data: { content: string; rating: number }) => Promise<void>;
}

const CommentModal: React.FC<CommentModalProps> = ({
  perfumeId,
  existingComment,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(existingComment?.rating || 3);
  const [content, setContent] = useState(existingComment?.content || "");
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error("Please write a comment");
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ content: content.trim(), rating });
      toast.success(
        existingComment
          ? "✅ Comment updated successfully!"
          : "✅ Comment added successfully!"
      );
      onClose();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to save comment"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {existingComment ? "Edit Your Review" : "Write a Review"}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors duration-300"
          >
            <FaTimes />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Your Rating (1-3 stars)
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="focus:outline-none transform hover:scale-110 transition-transform duration-200"
                >
                  <FaStar
                    className={`text-4xl ${
                      star <= (hoveredRating || rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-4 text-lg font-semibold text-gray-700">
                {rating} {rating === 1 ? "Star" : "Stars"}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              1 = Poor, 2 = Good, 3 = Excellent
            </p>
          </div>

          {/* Comment Content */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Review
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition-all duration-300 resize-none"
              placeholder="Share your thoughts about this perfume..."
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {content.length} / 500 characters
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>{existingComment ? "Update" : "Submit"} Review</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors duration-300 font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommentModal;
