import pool from "../config/database.config.js";

export const createComments = async (req, res) => {

    const { text, post_id, user_id } = req.body;

    const { rows } = await pool.query(
      `INSERT INTO comments(text, post_id, user_id) 
       VALUES($1,$2,$3) 
       RETURNING *`,
      [text, post_id, user_id]
    );

    res.status(201).json({
      success: true,
      data: rows[0],
    })
};

export const getPostsComments = async (req, res) => {

    const { id } = req.params;

    const { rows } = await pool.query(
      `SELECT * FROM comments WHERE post_id = $1`,
      [id]
    );

    res.json({
      success: true,
      data: rows,
    });
};

export const deleteComments = async (req, res) => {

    const { id } = req.params;

    await pool.query(`DELETE FROM comments WHERE id = $1`, [id]);

    res.status(200).json({
      success: true,
      data,
    });
};