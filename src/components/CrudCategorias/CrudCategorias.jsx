import { useEffect, useState } from "react";
import axios from "axios";
import "./CrudCategorias.css";

export default function CrudCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [nome, setNome] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:3000/categorias";

  const carregar = async () => {
    const res = await axios.get(API_URL);
    setCategorias(res.data);
  };

  const salvar = async () => {
    if (editId) {
      await axios.put(`${API_URL}/${editId}`, { nome });
    } else {
      await axios.post(API_URL, { nome });
    }
    setNome("");
    setEditId(null);
    carregar();
  };

  const editar = (cat) => {
    setNome(cat.nome);
    setEditId(cat.id_categoria);
  };

  const excluir = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="crud-container">
      <h2>Gerenciar Categorias</h2>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome da categoria"
      />
      <button onClick={salvar}>{editId ? "Atualizar" : "Adicionar"}</button>

      <ul>
        {categorias.map((cat) => (
          <li key={cat.id_categoria}>
            {cat.nome}
            <button onClick={() => editar(cat)}>✏️</button>
            <button onClick={() => excluir(cat.id_categoria)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
