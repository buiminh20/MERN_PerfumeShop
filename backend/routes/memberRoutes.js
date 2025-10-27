const express = require('express');
const router = express.Router();
const {
  getAllMembers,
  getMemberById,
  updateMemberProfile,
  deleteMember
} = require('../controllers/memberController');
const { protect } = require('../middleware/auth');
const { requireAdmin, requireOwnerOnly } = require('../middleware/requireAdmin');

// Admin only route - get all members (collectors endpoint)
router.get('/', protect, requireAdmin, getAllMembers);

// Protected routes
router.get('/:id', protect, getMemberById);

// Owner only routes - even admin cannot modify
router.put('/:id', protect, requireOwnerOnly, updateMemberProfile);
router.delete('/:id', protect, requireOwnerOnly, deleteMember);

module.exports = router;

