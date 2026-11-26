import { useEffect, useState } from "react";

const vazio = { titulo: "", genero: "", anoLancamento: "", diretor: "", sinopse: "" };

export default function FilmeForm({ filme, carregando, aoSalvar, aoCancelar }) {
  const [dados, setDados] = useState(vazio);

  useEffect(() => {
    setDados(filme ? {
      titulo: filme.titulo,
      genero: filme.genero,
      anoLancamento: String(filme.anoLancamento),
      diretor: filme.diretor,
      sinopse: filme.sinopse
    } : vazio);
  }, [filme]);

  function alterar(evento) {
    setDados({ ...dados, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();
    aoSalvar(dados);
  }

  return (
    <section className="panel">
      <p className="eyebrow">{filme ? "Editar registro" : "Novo registro"}</p>
      <h2>{filme ? "Editar filme" : "Cadastrar filme"}</h2>
      <form onSubmit={enviar}>
        <label>Título<input name="titulo" value={dados.titulo} onChange={alterar} required /></label>
        <label>Gênero<input name="genero" value={dados.genero} onChange={alterar} required /></label>
        <label>Ano de lançamento<input name="anoLancamento" type="number" min="1888" max="2100" value={dados.anoLancamento} onChange={alterar} required /></label>
        <label>Diretor<input name="diretor" value={dados.diretor} onChange={alterar} required /></label>
        <label>Sinopse<textarea name="sinopse" value={dados.sinopse} onChange={alterar} required /></label>
        <button className="primary" type="submit" disabled={carregando}>
          {carregando ? "Salvando..." : filme ? "Salvar alterações" : "Cadastrar filme"}
        </button>
        {filme && <button className="secondary" type="button" onClick={aoCancelar}>Cancelar</button>}
      </form>
    </section>
  );
}
