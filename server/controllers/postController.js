const {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
} = require("../models/postModel");


// CREATE POST
const addPost = (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;

  createPost(title, content, userId, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Post created successfully" });
  });
};


// GET POSTS
const fetchPosts = (req, res) => {
  getAllPosts((err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};


// UPDATE POST
const editPost = (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  updatePost(id, title, content, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Post updated successfully" });
  });
};


// DELETE POST
const removePost = (req, res) => {
  const { id } = req.params;
  const userId = req.user.id; // from JWT

  deletePost(id, userId, (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(403).json({
        message: "You can only delete your own post",
      });
    }

    res.json({ message: "Post deleted successfully" });
  });
};


// EXPORT ALL
module.exports = {
  addPost,
  fetchPosts,
  editPost,
  removePost,
};