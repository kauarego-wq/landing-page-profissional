import { pessoa } from '../dados.js'

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container texto-estreito">
        <h2>Sobre mim</h2>
        <p>{pessoa.sobre}</p>
        <p>Moro em {pessoa.cidade}, {pessoa.estado}. {pessoa.objetivo}</p>
      </div>
    </section>
  )
}

export default Sobre
