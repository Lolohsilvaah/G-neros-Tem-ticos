import {pool} from "../db.js";

export const getFilmes = async (req, res) => {
  const [rows] = await pool.query(`
    SELECT f.id_filme, f.titulo, f.diretor, f.ano_lancamento, f.duracao_minutos, f.sinopse, c.nome AS categoria
    FROM filmes f
    LEFT JOIN categorias c ON f.id_categoria = c.id_categoria
  `);
  res.json(rows);
};

export const getFilmeById = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM filmes WHERE id_filme = ?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ message: "Filme não encontrado" });
  res.json(rows[0]);
};

export const createFilme = async (req, res) => {
  const { titulo, diretor, ano_lancamento, duracao_minutos, sinopse, id_categoria } = req.body;
  const [result] = await pool.query(
    "INSERT INTO filmes (titulo, diretor, ano_lancamento, duracao_minutos, sinopse, id_categoria) VALUES (?, ?, ?, ?, ?, ?)",
    [titulo, diretor, ano_lancamento, duracao_minutos, sinopse, id_categoria]
  );
  res.json({ id: result.insertId, titulo });
};

export const updateFilme = async (req, res) => {
  const { titulo, diretor, ano_lancamento, duracao_minutos, sinopse, id_categoria } = req.body;
  await pool.query(
    "UPDATE filmes SET titulo=?, diretor=?, ano_lancamento=?, duracao_minutos=?, sinopse=?, id_categoria=? WHERE id_filme=?",
    [titulo, diretor, ano_lancamento, duracao_minutos, sinopse, id_categoria, req.params.id]
  );
  res.json({ message: "Filme atualizado" });
};

export const deleteFilme = async (req, res) => {
  await pool.query("DELETE FROM filmes WHERE id_filme = ?", [req.params.id]);
  res.json({ message: "Filme removido" });
};
