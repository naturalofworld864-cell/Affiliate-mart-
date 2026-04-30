const express = require('express');
const router = express.Router();
const validate = require('../middleware/validate');
const { authenticate, requireAdmin } = require('../middleware/auth');
const {
  getProducts,
  getCategories,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  productValidation,
  searchValidation,
} = require('../controllers/productController');

router.get('/', searchValidation, validate, getProducts);
router.get('/categories', getCategories);
router.get('/:slug', getProductBySlug);
router.post('/', authenticate, requireAdmin, productValidation, validate, createProduct);
router.put('/:id', authenticate, requireAdmin, updateProduct);
router.delete('/:id', authenticate, requireAdmin, deleteProduct);
router.post('/:id/reviews', authenticate, addReview);

module.exports = router;
