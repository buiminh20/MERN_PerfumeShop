// pages/User/PerfumeDetail.tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaStar,
  FaHeart,
  FaShoppingCart,
  FaSpinner,
  FaExclamationCircle,
  FaUser,
  FaCalendarAlt,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";
import { toast } from "react-toastify";
import {
  getPerfumeById,
  addComment,
  updateComment,
  deleteComment,
  type Perfume,
} from "../../services/perfumeAPI/API";
// import { useAuth } from "../../hooks/useAuth";
import Header from "./component/Header";
import CommentModal from "./component/CommentModal";
import detailBg from "../../assets/homepage/detail.png";
import { useAuth } from "../../hook/useAuth";

const PerfumeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useAuth(); // ✅ Use hook for realtime sync
  const [perfume, setPerfume] = useState<Perfume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Comment modal states
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [editingComment, setEditingComment] = useState<any>(null);

  useEffect(() => {
    if (id) {
      fetchPerfume();
    }
  }, [id]);

  const fetchPerfume = async () => {
    try {
      setLoading(true);
      const data = await getPerfumeById(id!);
      setPerfume(data);
    } catch (err: any) {
      setError(err.message || "Failed to load perfume");
      toast.error(`❌ ${err.message || "Failed to load perfume"}`);
    } finally {
      setLoading(false);
    }
  };

  // Check if current user has already commented
  const userComment = perfume?.comments?.find(
    (comment) => comment.author._id === user?.id
  );

  // Check if user is admin
  const isAdmin = user?.isAdmin === true;

  const handleAddComment = () => {
    if (!user) {
      toast.error("Please login to leave a review");
      navigate("/login");
      return;
    }

    if (isAdmin) {
      toast.warning("⚠️ Admins cannot leave reviews");
      return;
    }

    if (userComment) {
      toast.warning(
        "⚠️ You have already reviewed this perfume. You can edit your existing review."
      );
      return;
    }

    setEditingComment(null);
    setShowCommentModal(true);
  };

  const handleEditComment = (comment: any) => {
    setEditingComment(comment);
    setShowCommentModal(true);
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!window.confirm("Are you sure you want to delete your review?")) {
      return;
    }

    try {
      await deleteComment(id!, commentId);
      toast.success("✅ Review deleted successfully!");
      fetchPerfume();
    } catch (err: any) {
      toast.error(`❌ ${err.message || "Failed to delete review"}`);
    }
  };

  const handleCommentSubmit = async (data: {
    content: string;
    rating: number;
  }) => {
    if (editingComment) {
      await updateComment(id!, editingComment._id, data);
    } else {
      await addComment(id!, data);
    }
    fetchPerfume();
  };

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <div
          className="fixed inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${detailBg})` }}
        ></div>
        <div className="fixed inset-0 bg-white/80"></div>

        <div className="relative z-10">
          <Header />
          <div className="flex flex-col items-center justify-center py-20">
            <FaSpinner className="text-amber-600 text-6xl animate-spin mb-4" />
            <p className="text-amber-800 text-lg font-medium">
              Loading perfume details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !perfume) {
    return (
      <div className="min-h-screen relative">
        <div
          className="fixed inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${detailBg})` }}
        ></div>
        <div className="fixed inset-0 bg-white/80"></div>

        <div className="relative z-10">
          <Header />
          <div className="flex flex-col items-center justify-center py-20">
            <FaExclamationCircle className="text-red-500 text-6xl mb-4" />
            <p className="text-amber-800 text-xl mb-6">
              {error || "Perfume not found"}
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-lg hover:shadow-xl transition-all duration-300 font-semibold"
            >
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${detailBg})` }}
      ></div>
      <div className="fixed inset-0 bg-white/80"></div>

      <div className="relative z-10">
        <Header />

        <div className="container mx-auto px-4 py-8">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-amber-800 hover:text-amber-600 mb-6 transition-colors duration-300 font-semibold"
          >
            <FaArrowLeft />
            <span>Back to Store</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Product Image */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-amber-100">
              <img
                src={perfume.uri[0]}
                alt={perfume.perfumeName}
                className="w-full h-96 object-contain rounded-2xl"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-amber-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-4xl font-bold text-amber-900 mb-2">
                      {perfume.perfumeName}
                    </h1>
                    <p className="text-xl text-amber-700/70 font-medium">
                      {typeof perfume.brand === "object"
                        ? perfume.brand?.brandName
                        : "Unknown Brand"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <span className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full font-bold">
                    {perfume.concentration}
                  </span>
                  <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full font-bold capitalize">
                    {perfume.targetAudience}
                  </span>
                </div>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-amber-700">
                    ${perfume.price}
                  </span>
                  <span className="text-amber-700/70 ml-2 font-medium">
                    for {perfume.volume}ml
                  </span>
                </div>

                {perfume.description && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-amber-900 mb-2">
                      Description
                    </h3>
                    <p className="text-amber-800/80 leading-relaxed">
                      {perfume.description}
                    </p>
                  </div>
                )}

                {perfume.ingredients && (
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-amber-900 mb-2">
                      Ingredients
                    </h3>
                    <p className="text-amber-800/80 leading-relaxed">
                      {perfume.ingredients}
                    </p>
                  </div>
                )}

                <div className="flex space-x-4">
                  <button className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-bold">
                    <FaShoppingCart />
                    <span>Add to Cart</span>
                  </button>
                  <button className="px-6 py-4 bg-white border-2 border-amber-600 text-amber-600 rounded-xl hover:bg-amber-50 transition-all duration-300">
                    <FaHeart className="text-2xl" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-amber-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-amber-900">
                Customer Reviews ({perfume.comments?.length || 0})
              </h2>

              {user && !isAdmin && !userComment && (
                <button
                  onClick={handleAddComment}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-bold"
                >
                  <FaPlus />
                  <span>Write a Review</span>
                </button>
              )}

              {user && !isAdmin && userComment && (
                <button
                  onClick={() => handleEditComment(userComment)}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-bold"
                >
                  <FaEdit />
                  <span>Edit Your Review</span>
                </button>
              )}
            </div>

            {perfume.comments && perfume.comments.length > 0 ? (
              <div className="space-y-6">
                {perfume.comments.map((comment) => {
                  const isOwner = user?.id === comment.author._id;

                  return (
                    <div
                      key={comment._id}
                      className={`p-6 rounded-2xl border-2 ${
                        isOwner
                          ? "border-amber-300 bg-amber-50"
                          : "border-amber-200 bg-amber-50/30"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center">
                            <FaUser className="text-white" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="font-bold text-amber-900">
                                {comment.author.name}
                              </p>
                              {isOwner && (
                                <span className="px-2 py-1 bg-amber-600 text-white text-xs rounded-full font-bold">
                                  You
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-amber-700/70">
                              <FaCalendarAlt />
                              <span>
                                {new Date(
                                  comment.createdAt
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {isOwner && (
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditComment(comment)}
                              className="p-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors duration-300"
                              title="Edit"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteComment(comment._id)}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors duration-300"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(3)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={
                              i < comment.rating
                                ? "text-yellow-500 text-xl"
                                : "text-amber-200 text-xl"
                            }
                          />
                        ))}
                        <span className="ml-2 text-sm font-bold text-amber-800">
                          {comment.rating}/3 Stars
                        </span>
                      </div>

                      <p className="text-amber-900/90 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <FaUser className="text-amber-300 text-6xl mx-auto mb-4" />
                <p className="text-amber-700 text-lg mb-4">
                  No reviews yet. Be the first to review this perfume!
                </p>
                {user && !isAdmin && (
                  <button
                    onClick={handleAddComment}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 text-white rounded-lg hover:shadow-xl transition-all duration-300 font-bold"
                  >
                    <FaPlus />
                    <span>Write First Review</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showCommentModal && (
        <CommentModal
          perfumeId={id!}
          existingComment={editingComment}
          onClose={() => {
            setShowCommentModal(false);
            setEditingComment(null);
          }}
          onSubmit={handleCommentSubmit}
        />
      )}
    </div>
  );
};

export default PerfumeDetail;
