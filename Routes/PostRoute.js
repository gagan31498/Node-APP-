const express = require('express');
const router = express.Router();
const { protect } = require('../MiddleWare/MiddlewareAuth');
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
} = require('../Controller/PostController');

// All post routes are protected (require JWT token)
router.route('/')
  .post(protect, createPost)
  .get(protect, getPosts);

router.route('/:id')
  .get(protect, getPostById)
  .put(protect, updatePost)
  .delete(protect, deletePost);

module.exports = router;
