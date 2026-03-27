import pool from "../config/database.config.js";

export const createUsers = async(req,res) =>{
    const {name, email} = req.body;
    const {rows:data} = await pool.query(`INSERT INTO users(name, email) VALUES($1,$2) `,
        [name,email]
    );

    res.status(201).json({
        success:true,
        data,
    });
};

export const getAllUsers = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT * FROM users`
  );
  res.json(rows);
};

export const getOneUser = async (req,res) =>{
    const {id} = req.params;

    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

    res.json({
        success:true,
        data:result.rows
   });
};