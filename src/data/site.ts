// Dados gerais do site: título, links e ficha do produto.

export const site = {
  titulo: 'Painel do Custo da Folha de Pagamento do Poder Executivo do Tocantins',
  tituloCurto: 'Painel do Custo da Folha',
  descricao:
    'Produto técnico-tecnológico do Mestrado Profissional em Governança e Transformação Digital (PPGGTD/UFT): ' +
    'o custo da folha do Executivo do Tocantins extraído do Ergon, conferido ao centavo, num painel web com ' +
    'previsão do custo e assistente com inteligência artificial local.',
  url: 'https://ptt.ogprata.com.br',
};

/** Painel publicado. O link já leva a chave de acesso da demonstração. */
export const linkPainel = 'https://comais01.taild285a4.ts.net/#chave=kRVyN0K9vHZoiyx7_wJc9TDEFi8PnYSA';

export const pdf = {
  href: '/painel-custo-folha_relatorio-tecnico.pdf',
  arquivo: 'painel-custo-folha_relatorio-tecnico.pdf',
  paginas: 110,
  tamanho: '8,6 MB',
  edicao: '04/12/2026',
  versao: 'b7780d9',
};

export const ficha = {
  autores: ['Gabriel Prata', 'Marcelo Lisboa', 'Thiago Campos'],
  orientador: 'Prof. Dr. Gentil Veloso Barbosa',
  programa: 'Mestrado Profissional em Governança e Transformação Digital (PPGGTD)',
  universidade: 'Universidade Federal do Tocantins (UFT)',
  linha: 'Modelagem Computacional para Transformação Digital',
  demandante:
    'Secretaria da Administração do Estado do Tocantins (SECAD/TO), Gerência de Conformidade da Folha de Pagamento',
  tipo: 'Software/Aplicativo (produto técnico-tecnológico, tipologia CAPES)',
  local: 'Palmas – TO, dezembro de 2026',
};

/** Itens do menu lateral, agrupados como no painel. */
export const menu = [
  {
    grupo: 'Apresentação',
    itens: [
      { id: 'inicio', rotulo: 'Início', icone: 'casa' },
      { id: 'contexto', rotulo: 'Contexto e problema', icone: 'alvo' },
      { id: 'objetivos', rotulo: 'Objetivos e método', icone: 'lista' },
    ],
  },
  {
    grupo: 'Solução',
    itens: [
      { id: 'fluxo', rotulo: 'Fluxo e arquitetura', icone: 'fluxo' },
      { id: 'dados', rotulo: 'Dados e conferência', icone: 'banco' },
      { id: 'painel', rotulo: 'O painel', icone: 'tela' },
      { id: 'previsao', rotulo: 'Previsão', icone: 'tendencia' },
      { id: 'assistente', rotulo: 'Assistente com IA', icone: 'conversa' },
      { id: 'relatorios', rotulo: 'Relatórios e inflação', icone: 'documento' },
    ],
  },
  {
    grupo: 'Avaliação',
    itens: [
      { id: 'qualidade', rotulo: 'Qualidade e segurança', icone: 'escudo' },
      { id: 'resultados', rotulo: 'Resultados', icone: 'grafico' },
    ],
  },
  {
    grupo: 'Documento',
    itens: [
      { id: 'documento', rotulo: 'Relatório completo', icone: 'pdf' },
      { id: 'referencias', rotulo: 'Referências', icone: 'livro' },
    ],
  },
] as const;
