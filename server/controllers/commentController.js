const {
  addComment,
  getCommentsByPost,
} = require("../models/commentModel");

// ADD COMMENT
const createComment = (req, res) => {
  const { comment } = req.body;
  const { postId } = req.params;
  const userId = req.user.id;

  addComment(comment, userId, postId, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Comment added successfully" });
  });
};

// GET COMMENTS
const fetchComments = (req, res) => {
  const { postId } = req.params;

  getCommentsByPost(postId, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

module.exports = {
  createComment,
  fetchComments,
};