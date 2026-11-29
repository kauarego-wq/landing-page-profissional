import { pessoa, menu } from '../dados.js'


function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <a className="logo" href="#inicio">{pessoa.nome}</a>
        <nav aria-label="Menu principal">
          <ul className="menu">
            {menu.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
