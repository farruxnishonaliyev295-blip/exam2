import pool from "../config/database.config.js";

export const createPosts = async (req, res) => {
    const { title, content, user_id } = req.body;

    const { rows: data } = await pool.query(`INSERT INTO posts (title, content, user_id) VALUES ($1,$2,$3)`,
        [title, content, user_id]
    );

    res.status(201).json({
        success: true,
        data,
    });
};

export const getAllPosts = async (req, res) => {
    const {
      limit = 10,
      page = 1,
      search,
      sortField = "created_at",
      sortOrder = "desc"
    } = req.query;

    const offset = (page - 1) * limit;

    let values = [];
    let where = "";

    if (search) {
      values.push(`%${search}%`);
      where = `WHERE p.title ILIKE $${values.length} OR p.content ILIKE $${values.length}`;
    }

    const query = `
      SELECT p.*, u.name,
      COUNT(DISTINCT l.user_id) AS likes_count,
      COUNT(DISTINCT c.id) AS comments_count
      FROM posts p
      JOIN users u ON u.id = p.user_id
      LEFT JOIN likes l ON l.post_id = p.id
      LEFT JOIN comments c ON c.post_id = p.id
      ${where}
      GROUP BY p.id, u.name
      ORDER BY ${sortField} ${sortOrder}
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2}
    `;

    values.push(limit, offset);

    const { rows } = await pool.query(query, values);

    res.json(rows);
};

export const getOnePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await pool.query(
      `SELECT p.*, u.name
       FROM posts p
       JOIN users u ON u.id = p.user_id
       WHERE p.id = $1`,
      [id]
    );

    if (!post.rows.length) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comments = await pool.query(
      `SELECT c.*, u.name
       FROM comments c
       JOIN users u ON u.id = c.user_id
       WHERE c.post_id = $1`,
      [id]
    );

    res.json({
      post: post.rows[0],
      comments: comments.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updatePosts = async (req, res) => {
  const { id } = req.params;
  const { title, content, user_id } = req.body;

  await pool.query(
    "UPDATE posts SET title=$1, content=$2, user_id=$3 WHERE id=$4",
    [title, content, user_id, id]
  );

  res.json({ message: "posts updated" });
};

export const daletePosts =async (req,res) =>{
    const {id} = req.params;

    await pool.query(`DELETE FROM posts WHERE id =$1`,[id]);

    res.status(204).json()
};

