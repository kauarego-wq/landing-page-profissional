import { pessoa } from '../dados.js'

function Inicio() {
  return (
    <section id="inicio" className="secao inicio">
      <div className="container inicio-conteudo">
        <div className="inicio-texto">
          <h1>{pessoa.nome}</h1>
          <p className="titulo-profissional">{pessoa.titulo}</p>
          <p>{pessoa.frase}</p>
          <div className="botoes">
            <a className="botao botao-principal" href="#projetos">Ver projetos</a>
            <a className="botao botao-secundario" href="#contato">Entrar em contato</a>
          </div>
        </div>
        <img className="foto" src={pessoa.foto} alt={pessoa.fotoAlt} />
      </div>
    </section>
  )
}

export default Inicio
