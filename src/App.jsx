import Cabecalho from './components/Cabecalho.jsx'
import Inicio from './components/Inicio.jsx'
import Sobre from './components/Sobre.jsx'
import Servicos from './components/Servicos.jsx'
import Habilidades from './components/Habilidades.jsx'
import Projetos from './components/Projetos.jsx'
import Trajetoria from './components/Trajetoria.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'


function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Inicio />
        <Sobre />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Trajetoria />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}

export default App
