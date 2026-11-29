import { pessoa } from '../dados.js'

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <p>{pessoa.nome} · {pessoa.cidade}, {pessoa.estado} · {pessoa.ano}</p>
      </div>
    </footer>
  )
}

export default Rodape
