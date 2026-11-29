export const pessoa = {
  nome: 'Kauã Fernandes do Rêgo',
  titulo: 'Técnico em Informática',
  frase: 'Crio sites com React e ajudo pessoas e empresas com suporte técnico e redes.',
  foto: '/perfil.svg',
  fotoAlt: 'Ilustração de uma pessoa em frente a um fundo azul-escuro',
  cidade: 'Pau dos Ferros',
  estado: 'RN',
  sobre:
    'Sou estudante do curso Técnico Integrado em Informática do IFRN, Campus Pau dos Ferros. Gosto de transformar ideias em páginas e sistemas que funcionam bem no celular e no computador.',
  objetivo: 'Meu objetivo é conseguir o primeiro estágio em desenvolvimento web.',
  ano: 2026,
}


export const menu = [
  { id: 1, texto: 'Início', href: '#inicio' },
  { id: 2, texto: 'Sobre', href: '#sobre' },
  { id: 3, texto: 'Serviços', href: '#servicos' },
  { id: 4, texto: 'Habilidades', href: '#habilidades' },
  { id: 5, texto: 'Projetos', href: '#projetos' },
  { id: 6, texto: 'Trajetória', href: '#trajetoria' },
  { id: 7, texto: 'Contato', href: '#contato' },
]

export const servicos = [
  { id: 1, nome: 'Criação de sites', descricao: 'Páginas e sistemas web responsivos, feitos com HTML, CSS, JavaScript e React.' },
  { id: 2, nome: 'Manutenção de computadores', descricao: 'Limpeza, troca de peças, formatação e instalação de programas.' },
  { id: 3, nome: 'Redes', descricao: 'Configuração de roteadores, Wi-Fi e redes locais para casa e pequenos escritórios.' },
  { id: 4, nome: 'Suporte técnico', descricao: 'Ajuda para resolver problemas do dia a dia com computadores, impressoras e sistemas.' },
]


export const habilidades = [
  { id: 1, grupo: 'Desenvolvimento', itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'] },
  { id: 2, grupo: 'Infraestrutura', itens: ['Montagem de computadores', 'Redes locais', 'Windows', 'Linux'] },
  { id: 3, grupo: 'Ferramentas', itens: ['Git e GitHub', 'VS Code', 'Vercel', 'Figma'] },
  { id: 4, grupo: 'Comportamentais', itens: ['Trabalho em equipe', 'Comunicação', 'Organização', 'Vontade de aprender'] },
]

// Mínimo de 3 projetos. Deixe online: '' se não existir versão online.
export const projetos = [
  {
    id: 1,
    nome: 'Achados e Perdidos IFRN',
    descricao: 'Front-end de um sistema para registrar e procurar objetos perdidos no campus.',
    tecnologias: ['React', 'Vite', 'JavaScript', 'API REST'],
    imagem: '/projeto-1.svg',
    alt: 'Ilustração de uma janela de navegador representando o sistema Achados e Perdidos',
    codigo: 'https://github.com/SEU-USUARIO/achados-front',
    online: '',
  },
  {
    id: 2,
    nome: 'NOME DO PROJETO 2',
    descricao: 'DESCREVA em uma ou duas frases o que o projeto faz.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    imagem: '/projeto-2.svg',
    alt: 'Ilustração de uma janela de navegador representando o projeto 2',
    codigo: 'https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO',
    online: '',
  },
  {
    id: 3,
    nome: 'Projeto Integrador',
    descricao: 'DESCREVA o Projeto Integrador: tema, equipe e o que você fez.',
    tecnologias: ['TECNOLOGIAS', 'USADAS'],
    imagem: '/projeto-3.svg',
    alt: 'Ilustração de uma janela de navegador representando o Projeto Integrador',
    codigo: 'https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO',
    online: '',
  },
]

// Linha do tempo
export const trajetoria = [
  { id: 1, periodo: '2024', titulo: 'Entrada no curso', descricao: 'Comecei o Técnico Integrado em Informática no IFRN, Campus Pau dos Ferros.' },
  { id: 2, periodo: '2025', titulo: 'Primeiros projetos', descricao: 'Fiz os primeiros sites com HTML, CSS e JavaScript.' },
  { id: 3, periodo: '2026', titulo: 'Projeto Integrador', descricao: 'Trabalhei em equipe em um projeto que juntou várias disciplinas.' },
  { id: 4, periodo: 'Próximos passos', titulo: 'Primeiro estágio', descricao: 'Quero estagiar em desenvolvimento web e continuar aprendendo.' },
]

// Contatos: só e-mail e perfis profissionais
export const contatos = [
  { id: 1, nome: 'E-mail', texto: 'kaua.rego@escolar.ifrn.edu.br', link: 'mailto:kaua.rego@escolar.ifrn.edu.br' },
  { id: 2, nome: 'LinkedIn', texto: 'linkedin.com/in/SEU-PERFIL', link: 'https://www.linkedin.com/in/SEU-PERFIL' },
  { id: 3, nome: 'GitHub', texto: 'https://github.com/kauarego-wq', link: 'https://github.com/kauarego-wq' },
]
