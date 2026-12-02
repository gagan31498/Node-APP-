const mongoose = require('mongoose');
const Post = require('../models/Post');

// @desc    Create a new post
// @route   POST /api/posts
const createPost = async (req, res) => {
  try {
    const { title, content } = req.body || {};

    // req.user is attached by MiddlewareAuth.protect
    const post = await Post.create({
      title,
      content,
      author: req.user._id,
      authorName: req.user.name
    });

    return res.status(201).json(post);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Get all posts
// @route   GET /api/posts
const getPosts = async (req, res) => {
  try {
    // Sort by newest first (-createdAt)
    const posts = await Post.find({}).sort({ createdAt: -1 });
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
const getPostById = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid Post ID' });
  }

  try {
    const post = await Post.findById(req.params.id);
    if (post) {
      return res.json(post);
    }
    return res.status(404).json({ message: 'Post not found' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Update a post (Only the author can update)
// @route   PUT /api/posts/:id
const updatePost = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid Post ID' });
  }

  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Security check: Only the author can update their own post
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    const { title, content } = req.body || {};
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;

    const updatedPost = await post.save();
    return res.json(updatedPost);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a post (Only the author can delete)
// @route   DELETE /api/posts/:id
const deletePost = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid Post ID' });
  }

  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Security check: Only the author can delete their own post
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    return res.json({ message: 'Post removed' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
};
