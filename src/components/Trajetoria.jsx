import { trajetoria } from '../dados.js'

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container texto-estreito">
        <h2>Trajetória</h2>
        <ol className="linha-do-tempo">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <span className="periodo">{marco.periodo}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Trajetoria
