const express = require("express");

const {
  createComment,
  fetchComments,
} = require("../controllers/commentController");

const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// add comment
router.post("/:postId", verifyToken, createComment);

// get comments
router.get("/:postId", fetchComments);

module.exports = router;