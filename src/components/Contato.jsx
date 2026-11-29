import { contatos } from '../dados.js'

function Contato() {
  return (
    <section id="contato" className="secao secao-clara">
      <div className="container texto-estreito">
        <h2>Contato</h2>
        <p>Vamos conversar sobre estágio, projetos ou serviços?</p>
        <ul className="lista-contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <strong>{contato.nome}:</strong>{' '}
              <a href={contato.link} target="_blank" rel="noreferrer">{contato.texto}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contato
