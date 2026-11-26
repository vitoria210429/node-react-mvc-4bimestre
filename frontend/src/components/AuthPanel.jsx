import { useState } from "react";
import axios from "axios";

export default function AuthPanel({ onLogin }) {
  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");
    setMensagem("");
    setCarregando(true);

    try {
      const rota = modo === "login" ? "/usuarios/login" : "/usuarios/cadastrar";
      const dados = modo === "login" ? { email, senha } : { nome, email, senha };
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const resposta = await axios.post(`${apiUrl}${rota}`, dados);

      if (modo === "cadastrar") {
        setMensagem("Cadastro realizado. Agora faça login.");
        setModo("login");
        setNome("");
        setSenha("");
      } else {
        onLogin(resposta.data);
      }
    } catch (erroApi) {
      setErro(erroApi.response?.data?.message || "Falha de comunicação com a API.");
    } finally {
      setCarregando(false);
    }
  }

  function trocarModo(novoModo) {
    setModo(novoModo);
    setErro("");
    setMensagem("");
  }

  return (
    <section className="panel">
      <p className="eyebrow">Área do usuário</p>
      <h2>{modo === "login" ? "Entrar" : "Criar conta"}</h2>

      <div className="tabs" role="tablist">
        <button type="button" className={modo === "login" ? "active" : ""} onClick={() => trocarModo("login")}>
          Login
        </button>
        <button type="button" className={modo === "cadastro" ? "active" : ""} onClick={() => trocarModo("cadastro")}>
          Cadastro
        </button>
      </div>

      <form onSubmit={enviar}>
        {modo === "cadastro" && (
          <label>
            Nome
            <input value={nome} onChange={(evento) => setNome(evento.target.value)} placeholder="Seu nome" required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} placeholder="email@exemplo.com" required />
        </label>
        <label>
          Senha
          <input type="password" minLength={8} value={senha} onChange={(evento) => setSenha(evento.target.value)} placeholder="Mínimo 8 caracteres" required />
        </label>
        <button className="primary" type="submit" disabled={carregando}>
          {carregando ? "Enviando..." : modo === "login" ? "Entrar" : "Cadastrar"}
        </button>
      </form>

      {mensagem && <p className="alert success" role="status">{mensagem}</p>}
      {erro && <p className="alert error" role="alert">{erro}</p>}
    </section>
  );
}
