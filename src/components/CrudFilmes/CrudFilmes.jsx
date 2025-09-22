import { useEffect, useState } from "react";
import axios from "axios";
import "./CrudFilmes.css";

export default function CrudFilmes() {
  const [filmes, setFilmes] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    diretor: "",
    ano_lancamento: "",
    duracao_minutos: "",
    sinopse: "",
    id_categoria: ""
  });
  const [editId, setEditId] = useState(null);

  const API_FILMES = "http://localhost:3000/filmes";
  const API_CATEGORIAS = "http://localhost:3000/categorias";

  const carregar = async () => {
    const res = await axios.get(API_FILMES);
    setFilmes(res.data);
    const catRes = await axios.get(API_CATEGORIAS);
    setCategorias(catRes.data);
  };

  const salvar = async () => {
    if (editId) {
      await axios.put(`${API_FILMES}/${editId}`, form);
    } else {
      await axios.post(API_FILMES, form);
    }
    setForm({ titulo: "", diretor: "", ano_lancamento: "", duracao_minutos: "", sinopse: "", id_categoria: "" });
    setEditId(null);
    carregar();
  };

  const editar = (filme) => {
    setForm(filme);
    setEditId(filme.id_filme);
  };

  const excluir = async (id) => {
    await axios.delete(`${API_FILMES}/${id}`);
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="crud-container">
      <h2>Gerenciar Filmes</h2>
      <input
        type="text"
        placeholder="Título"
        value={form.titulo}
        onChange={(e) => setForm({ ...form, titulo: e.target.value })}
      />
      <input
        type="text"
        placeholder="Diretor"
        value={form.diretor}
        onChange={(e) => setForm({ ...form, diretor: e.target.value })}
      />
      <input
        type="number"
        placeholder="Ano"
        value={form.ano_lancamento}
        onChange={(e) => setForm({ ...form, ano_lancamento: e.target.value })}
      />
      <input
        type="number"
        placeholder="Duração (min)"
        value={form.duracao_minutos}
        onChange={(e) => setForm({ ...form, duracao_minutos: e.target.value })}
      />
      <textarea
        placeholder="Sinopse"
        value={form.sinopse}
        onChange={(e) => setForm({ ...form, sinopse: e.target.value })}
      />
      <select
        value={form.id_categoria}
        onChange={(e) => setForm({ ...form, id_categoria: e.target.value })}
      >
        <option value="">Selecione a categoria</option>
        {categorias.map((c) => (
          <option key={c.id_categoria} value={c.id_categoria}>
            {c.nome}
          </option>
        ))}
      </select>
      <button onClick={salvar}>{editId ? "Atualizar" : "Adicionar"}</button>

      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Diretor</th>
            <th>Ano</th>
            <th>Duração</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {filmes.map((f) => (
            <tr key={f.id_filme}>
              <td>{f.titulo}</td>
              <td>{f.diretor}</td>
              <td>{f.ano_lancamento}</td>
              <td>{f.duracao_minutos}</td>
              <td>{f.categoria}</td>
              <td>
                <button onClick={() => editar(f)}>✏️</button>
                <button onClick={() => excluir(f.id_filme)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
