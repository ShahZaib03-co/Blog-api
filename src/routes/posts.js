const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const {
  getAllPosts,
  getPostById,
  getMyPosts,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");

// public routes
router.get("/", getAllPosts);
router.get("/:id", getPostById);

// protected routes
router.get("/my/posts", protect, getMyPosts);
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
