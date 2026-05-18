const db = require("../config/db");

// ADD COMMENT
const addComment = (comment, userId, postId, callback) => {
  const sql =
    "INSERT INTO comments (comment, user_id, post_id) VALUES (?, ?, ?)";

  db.query(sql, [comment, userId, postId], callback);
};

// GET COMMENTS BY POST
const getCommentsByPost = (postId, callback) => {
  const sql = `
    SELECT comments.*, users.name
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.post_id = ?
    ORDER BY comments.created_at DESC
  `;

  db.query(sql, [postId], callback);
};

module.exports = {
  addComment,
  getCommentsByPost,
};