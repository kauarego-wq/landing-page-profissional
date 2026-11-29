function CardProjeto({ projeto }) {
  return (
    <article className="card-projeto">
      <img src={projeto.imagem} alt={projeto.alt} />
      <div className="card-projeto-corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="links">
          <a href={projeto.codigo} target="_blank" rel="noreferrer">Código no GitHub</a>
          {}
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noreferrer">Versão online</a>
          )}
        </div>
      </div>
    </article>
  )
}

export default CardProjeto
