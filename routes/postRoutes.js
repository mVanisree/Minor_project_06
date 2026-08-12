const express = require("express");

const router = express.Router();

const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost
} = require("../controllers/postController");

const validatePost = require("../middleware/validatePost");

// Create a post
router.post("/", validatePost, createPost);

// Get all posts
router.get("/", getAllPosts);

// Get single post
router.get("/:id", getPostById);

// Update post
router.put("/:id", validatePost, updatePost);

// Delete post
router.delete("/:id", deletePost);

module.exports = router;