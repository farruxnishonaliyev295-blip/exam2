import pool from "../config/database.config.js";

export const createLikes = async (req, res) => {
    const { id: post_id } = req.params;
    const { user_id } = req.body;

    const { rows } = await pool.query(
      `INSERT INTO likes(post_id, user_id)
       VALUES($1, $2)
       ON CONFLICT (post_id, user_id) DO NOTHING
       RETURNING *`,
      [post_id, user_id]
    );
    res.status(201).json({
      success: true,
      message: "Post liked",
      data: rows[0],
    });

};

export const deleteLikes = async (req, res) => {
    const { id: post_id } = req.params;
    const { user_id } = req.body;

    const result = await pool.query(
      `DELETE FROM likes 
       WHERE post_id = $1 AND user_id = $2`,
      [post_id, user_id]
    );

    res.json({
      success: true,
      data: result.rows,
    });
};