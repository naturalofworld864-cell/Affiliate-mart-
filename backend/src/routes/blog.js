const express = require('express');
const router = express.Router();
const validate = require('../middleware/validate');
const { authenticate, requireAdmin } = require('../middleware/auth');
const {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  blogValidation,
} = require('../controllers/blogController');

router.get('/', getPosts);
router.get('/:slug', getPostBySlug);
router.post('/', authenticate, requireAdmin, blogValidation, validate, createPost);
router.put('/:id', authenticate, requireAdmin, updatePost);
router.delete('/:id', authenticate, requireAdmin, deletePost);

module.exports = router;
