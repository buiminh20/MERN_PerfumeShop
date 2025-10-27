const express = require('express');
const router = express.Router();
const {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand
} = require('../controllers/brandController');
const { protect } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/requireAdmin');

// Public routes
router.get('/', getAllBrands);
router.get('/:id', getBrandById);

// Admin only routes
router.post('/', protect, requireAdmin, createBrand);
router.put('/:id', protect, requireAdmin, updateBrand);
router.delete('/:id', protect, requireAdmin, deleteBrand);

module.exports = router;

