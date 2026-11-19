/* Todo o texto do site fica aqui; as páginas só montam o layout. */
export const PESSOA = {
  nome: "Lucas Tenorio Moreira Silva",
  funcao: "Desenvolvedor full stack",
  local: "Recife, PE",
  email: "lucas.tmsilva@ufpe.br",
  github: "Lutms",
  linkedin: "https://www.linkedin.com/in/lucastmsilva/",
};

export const PROJETOS = [
  {
    id: "loja",
    titulo: "Sistema web para uma loja de ferramentas",
    texto:
      "Catálogo online com busca e filtro por categoria, carrinho e checkout com pagamento pelo Mercado Pago, confirmado por webhook. Um painel com login permite que os funcionários cadastrem produtos e acompanhem pedidos. Entreguei um MVP primeiro e ajustei as funcionalidades a cada reunião com o cliente.",
    tecnologias: "React (Vite), Node.js (funções serverless), Back4App, Mercado Pago e Vercel",
    suaParte: null,
    imagem: {
      src: "/assets/images/loja-ferramentas.png",
      largura: 822,
      altura: 768,
      alt: "Tela de acesso à área do funcionário da Ratão das Ferramentas, com campos de usuário e senha.",
      legenda: "Ratão das Ferramentas — área do funcionário.",
    },
  },
  {
    id: "marketplace",
    titulo: "Marketplace para pequenos produtores do Cabo de Santo Agostinho",
    texto:
      "Muitos produtores têm pouca familiaridade com ferramentas digitais, então o marketplace usa o WhatsApp. Por lá, uma IA conversa com o produtor, faz perguntas sobre o produto e permite que ele publique um post sem fazer login. A IA também modera o conteúdo. Projeto em equipe.",
    tecnologias: "WhatsApp e Claude (Anthropic)",
    // PREENCHER: sua parte no projeto. Enquanto for null, nada aparece na página.
    suaParte: null,
  },
];

export const PROFISSIONAL = [
  {
    periodo: "Desde mar. 2026", cargo: "Professor de programação, jogos e robótica", onde: "CNA Idiomas, Piedade (PE)",
    texto: "Aulas de programação e lógica para alunos Kids, Teens e Young, com Python, JavaScript e Roblox Studio, em projetos práticos e com gamificação."
  },
  {
    periodo: "Desde out. 2025", cargo: "Technology Resident, Educational Solutions & UX", onde: "Porto Digital",
    texto: "Pesquisa com usuários (campo e formulários), discovery, ideação, protótipos no Figma e pitches para banca avaliadora."
  },
  {
    periodo: "2017 a 2018", cargo: "Monitor e assistente de robótica e TI", onde: "EREM Santos Dumont",
    texto: "Aulas de robótica e programação com LEGO NXT e manutenção de computadores: instalação, formatação e suporte de hardware e software."
  },
];

export const ACADEMICA = [
  { periodo: "Em andamento", cargo: "Sistemas para Internet", onde: "Universidade Católica de Pernambuco (UNICAP)", texto: "" },
  { periodo: "Pausa", cargo: "Engenharia Mecânica", onde: "Universidade Federal de Pernambuco (UFPE)", texto: "" },
  { periodo: "Em andamento", cargo: "Engenharia Eletrônica", onde: "Universidade Federal de Pernambuco (UFPE)", texto: "" },
  {
    periodo: "2019", cargo: "Chassi e estruturas, Capibarib-E Racing", onde: "UFPE, Fórmula SAE",
    texto: "Modelagem de componentes em CAD (SolidWorks) para um protótipo automotivo elétrico, com documentação técnica."
  },
];

export const CURSOS = [
  "Programação Avançada C++(poo) (UFPE)",
  "Forense e Antiforense Digital (UFPE)",
  "Imersão Front-End (Alura)",
  "Imersão Dev (Alura)",
  "Python (Rocketseat)",
];

