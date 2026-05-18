const db = require("../config/db");

// CREATE POST
const createPost = (title, content, userId, callback) => {
  const sql =
    "INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)";

  db.query(sql, [title, content, userId], callback);
};

// GET ALL POSTS
const getAllPosts = (callback) => {
  const sql = `
    SELECT posts.*, users.name
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.id DESC
  `;

  db.query(sql, callback);
};

// DELETE POST (SECURE)
const deletePost = (id, userId, callback) => {
  const sql = "DELETE FROM posts WHERE id=? AND user_id=?";

  db.query(sql, [id, userId], callback);
};

module.exports = {
  createPost,
  getAllPosts,
  deletePost,
};