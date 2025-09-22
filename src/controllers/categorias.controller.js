import {pool} from "../db.js";

export const getCategorias = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM categorias");
  res.json(rows);
};

export const getCategoriaById = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM categorias WHERE id_categoria = ?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ message: "Categoria não encontrada" });
  res.json(rows[0]);
};

export const createCategoria = async (req, res) => {
  const { nome } = req.body;
  const [result] = await pool.query("INSERT INTO categorias (nome) VALUES (?)", [nome]);
  res.json({ id: result.insertId, nome });
};

export const updateCategoria = async (req, res) => {
  const { nome } = req.body;
  await pool.query("UPDATE categorias SET nome = ? WHERE id_categoria = ?", [nome, req.params.id]);
  res.json({ message: "Categoria atualizada" });
};

export const deleteCategoria = async (req, res) => {
  await pool.query("DELETE FROM categorias WHERE id_categoria = ?", [req.params.id]);
  res.json({ message: "Categoria removida" });
};
