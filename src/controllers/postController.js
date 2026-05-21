const Post = require("../models/Post");

// GET /api/posts - anyone can read all published posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find({ published: true })
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(posts);
  } catch (err) {
    console.log("getAllPosts error:", err.message);
    res.status(500).json({ message: "server error" });
  }
};

// GET /api/posts/:id - get single post
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).select("-__v");

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};

// GET /api/posts/my/posts - get only my posts (protected)
const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user.id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};

// POST /api/posts - create a post (protected)
const createPost = async (req, res) => {
  const { title, content, category, published } = req.body;

  try {
    if (!title || !content) {
      return res.status(400).json({ message: "title and content are required" });
    }

    const post = await Post.create({
      author: req.user.id,
      authorName: req.user.name,
      title,
      content,
      category: category || "general",
      published: published !== undefined ? published : true,
    });

    res.status(201).json(post);
  } catch (err) {
    console.log("createPost error:", err.message);
    res.status(500).json({ message: "server error" });
  }
};

// PUT /api/posts/:id - update a post (protected, only author)
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    // only the author can update
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "you can only edit your own posts" });
    }

    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.log("updatePost error:", err.message);
    res.status(500).json({ message: "server error" });
  }
};

// DELETE /api/posts/:id - delete a post (protected, only author)
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "you can only delete your own posts" });
    }

    await post.deleteOne();
    res.json({ message: "post deleted" });
  } catch (err) {
    console.log("deletePost error:", err.message);
    res.status(500).json({ message: "server error" });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getMyPosts,
  createPost,
  updatePost,
  deletePost,
};
