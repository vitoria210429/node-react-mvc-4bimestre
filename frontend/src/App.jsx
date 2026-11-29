import { useEffect, useState } from "react";
import axios from "axios";
import AuthPanel from "./components/AuthPanel";
import FilmeForm from "./components/FilmeForm";
import FilmeCard from "./components/FilmeCard";
import "./App.css";

function App() {
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem("usuario");
    return salvo ? JSON.parse(salvo) : null;
  });
  const [filmes, setFilmes] = useState([]);
  const [filmeEditando, setFilmeEditando] = useState(null);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000" });

  async function listarFilmes() {
    setCarregando(true);
    setErro("");
    try {
      const resposta = await api.get("/filmes");
      setFilmes(resposta.data);
    } catch (erroApi) {
      setErro(
        erroApi.response?.data?.message
          || "Falha de comunicação com a API. Verifique se o backend está em execução em http://localhost:3000."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    listarFilmes();
  }, []);

  function loginConcluido(dados) {
    localStorage.setItem("token", dados.token);
    localStorage.setItem("usuario", JSON.stringify(dados.usuario));
    setUsuario(dados.usuario);
    setMensagem(`Bem-vindo, ${dados.usuario.nome}!`);
  }

  function sair() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUsuario(null);
    setFilmeEditando(null);
    setMensagem("Sessão encerrada.");
  }

  async function salvarFilme(dados) {
    setCarregando(true);
    setErro("");
    setMensagem("");
    const token = localStorage.getItem("token");

    try {
      if (filmeEditando) {
        await api.put(`/filmes/${filmeEditando.id}`, dados, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMensagem("Filme atualizado com sucesso.");
      } else {
        await api.post("/filmes", dados, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMensagem("Filme cadastrado com sucesso.");
      }
      setFilmeEditando(null);
      await listarFilmes();
    } catch (erroApi) {
      if (erroApi.response?.status === 401) setErro("Sessão expirada. Faça login novamente.");
      else setErro(erroApi.response?.data?.message || "Falha de comunicação com a API.");
    } finally {
      setCarregando(false);
    }
  }

  async function excluirFilme(id) {
    setCarregando(true);
    setErro("");
    setMensagem("");
    try {
      await api.delete(`/filmes/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setMensagem("Filme removido com sucesso.");
      await listarFilmes();
    } catch (erroApi) {
      if (erroApi.response?.status === 401) setErro("Sessão expirada. Faça login novamente.");
      else setErro(erroApi.response?.data?.message || "Falha de comunicação com a API.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <span className="brand-mark">CF</span>
          <strong>Catálogo de Filmes</strong>
        </div>
        {usuario && (
          <div className="usuario">
            <span>{usuario.nome}</span>
            <button type="button" onClick={sair}>Sair</button>
          </div>
        )}
      </header>

      <main className="layout">
        <aside>
          {!usuario ? (
            <AuthPanel onLogin={loginConcluido} />
          ) : (
            <FilmeForm
              filme={filmeEditando}
              carregando={carregando}
              aoCancelar={() => setFilmeEditando(null)}
              aoSalvar={salvarFilme}
            />
          )}
        </aside>

        <section className="catalogo">
          <div className="catalogo-header">
            <div>
              <p className="eyebrow">Acervo</p>
              <h1>Filmes cadastrados</h1>
            </div>
            <span className="contador">{filmes.length} filme{filmes.length !== 1 ? "s" : ""}</span>
          </div>

          {mensagem && <p className="alert success" role="status">{mensagem}</p>}
          {erro && <p className="alert error" role="alert">{erro}</p>}
          {carregando && <p className="loading">Carregando...</p>}

          {!carregando && filmes.length === 0 && (
            <div className="empty">Nenhum filme encontrado.</div>
          )}

          <div className="filmes-grid">
            {filmes.map((filme) => (
              <FilmeCard
                key={filme.id}
                filme={filme}
                autenticado={Boolean(usuario)}
                aoEditar={() => setFilmeEditando(filme)}
                aoExcluir={() => excluirFilme(filme.id)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
