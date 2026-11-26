export default function FilmeCard({ filme, autenticado, aoEditar, aoExcluir }) {
  return (
    <article className="filme-card">
      <div className="poster">
        <span>{filme.genero.slice(0, 1).toUpperCase()}</span>
      </div>
      <div className="filme-info">
        <div className="filme-meta">
          <span>{filme.genero}</span>
          <span>{filme.anoLancamento}</span>
        </div>
        <h3>{filme.titulo}</h3>
        <p className="diretor">Direção: {filme.diretor}</p>
        <p className="sinopse">{filme.sinopse}</p>
        {autenticado && (
          <div className="card-actions">
            <button type="button" onClick={aoEditar}>Editar</button>
            <button type="button" className="danger" onClick={aoExcluir}>Excluir</button>
          </div>
        )}
      </div>
    </article>
  );
}
