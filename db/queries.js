const pool = require("./pool");

exports.createUser = async ({ firstName, lastName, email, hashedPassword }) => {
  const { rows } = await pool.query(
    "INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
    [firstName, lastName, email, hashedPassword],
  );
  return rows[0];
};

exports.getAllPosts = async () => {
  const { rows } = await pool.query(
    `SELECT posts.id,
        posts.title,
        posts.text,
        posts.created_at,
        users.first_name,
        users.last_name
        FROM posts
        JOIN users ON users.id = posts.user_id
        ORDER BY posts.created_at DESC`,
  );
  return rows;
};

exports.insertNewPost = async (title, text, user_id) => {
  await pool.query(
    "INSERT INTO posts ( title, text, user_id) VALUES ($1, $2, $3)",
    [title, text, user_id],
  );
};

exports.deletePost = async (id) => {
  await pool.query("DELETE from posts WHERE id = $1", [id]);
};

exports.getUserByEmail = async (email) => {
  const { rows } = await pool.query(
    "SELECT email FROM users WHERE email = $1",
    [email],
  );
  return rows[0];
};

exports.updateMembershipStatus = async (userId) => {
  const { rows } = await pool.query(
    "UPDATE users SET is_member = true WHERE id = $1 RETURNING *",
    [userId],
  );
  return rows[0];
};
