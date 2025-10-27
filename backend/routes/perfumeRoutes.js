const express = require('express');
const router = express.Router();
const {
  getAllPerfumes,
  getPerfumeById,
  createPerfume,
  updatePerfume,
  deletePerfume,
  addComment,
  updateComment,
  deleteComment
} = require('../controllers/perfumeController');
const { protect } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/requireAdmin');

// Public routes
router.get('/', getAllPerfumes);
router.get('/:id', getPerfumeById);

// Admin only routes (CRUD perfumes)
router.post('/', protect, requireAdmin, createPerfume);
router.put('/:id', protect, requireAdmin, updatePerfume);
router.delete('/:id', protect, requireAdmin, deletePerfume);

// Member routes (Comments/Feedback)
router.post('/:id/comments', protect, addComment);
router.put('/:id/comments/:commentId', protect, updateComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);

module.exports = router;

