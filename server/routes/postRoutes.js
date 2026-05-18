const express = require("express");

const {
  addPost,
  fetchPosts,
  editPost,
  removePost,
} = require("../controllers/postController");

const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, addPost);
router.get("/", fetchPosts);
router.put("/:id", verifyToken, editPost);
router.delete("/:id", verifyToken, removePost);

module.exports = router;