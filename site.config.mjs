/**
 * Único arquivo que você precisa editar para trocar dados da página.
 *
 * Todo campo com "PREENCHER" bloqueia o build de publicação (npm run build).
 * Não troque por dado inventado: use a informação real ou, nos campos que
 * aceitam, `null` para não exibir.
 */
export const site = {
  // Na Vercel o endereço vem da própria plataforma (VERCEL_PROJECT_PRODUCTION_URL).
  urlPadrao: 'http://localhost:4173',

  marca: 'Eu Lucro com Marmitas',
  instagram: 'eulucrocommarmitas',
  suporte: 'rodrigotechpro@gmail.com',

  produto: 'Eu Lucro com Marmitas',
  // Nome enviado ao Pixel (content_name). Mantido para não quebrar conversões e públicos já criados.
  pixelProduto: 'Marmita Lucrativa',
  subtitulo: '72 Cardápios Prontos para Vender',

  checkout: 'https://pay.cakto.com.br/q9wd4kn_1574918',
  preco: 27.9,
  taxa: 0.99,
  garantiaDias: 7,

  pixelId: '1175075588266403',

  vendedor: {
    // Nome completo de quem vende. Obrigatório.
    nome: 'Rodrigo Gomes de Oliveira',
    // Ex.: 'CPF 000.000.000-00'. Use null para não exibir.
    documento: 'CPF 129.683.557-08',
    // Endereço ou cidade/UF para contato. Use null para não exibir.
    endereco: 'Rua Amado Cerqueira Bastos, 35, Centro, Itaperuna/RJ, CEP 28300-000',
  },

  // Data exibida nas páginas legais.
  legaisAtualizadoEm: '29 de dezembro de 2026',
};

/**
 * Material real do produto. Os arquivos ficam em public/img.
 * largura/altura em pixels do arquivo. "grande" é a versão do zoom.
 */
export const material = {
  capa: { arquivo: 'capa.webp', largura: 800, altura: 1130, alt: 'Capa do e-book Eu Lucro com Marmitas: 72 Cardápios Prontos para Vender' },

  // Fotos de marmitas. A primeira aparece na página.
  // ilustrativa: true mostra a legenda "Imagem ilustrativa" (obrigatório para foto gerada por IA).
  fotos: [
    { arquivo: 'foto-marmita.webp', largura: 1200, altura: 900, ilustrativa: true, alt: 'Marmita com frango grelhado fatiado, arroz, feijão, legumes salteados e salada de folhas com tomate' },
  ],

  // Imagem 1200x630 com a capa, para compartilhamento.
  og: 'og.jpg',

  // Páginas reais do PDF, na ordem do livro virtual. A primeira é a capa.
  livro: {
    largura: 800,
    altura: 1130,
    paginas: [
      { arquivo: 'capa.webp', grande: 'livro-00-grande.webp', titulo: 'Capa', alt: 'Capa do e-book' },
      { arquivo: 'livro-01.webp', grande: 'livro-01-grande.webp', titulo: 'Índice', alt: 'Índice por proteína: seis categorias com 12 cardápios cada' },
      ...[
        ['1 e 2', 'frango'], ['13 e 14', 'carne bovina'], ['25 e 26', 'suíno e linguiça'],
        ['37 e 38', 'peixe e frutos do mar'], ['49 e 50', 'ovos, massas e sem carne'], ['61 e 62', 'clássicos brasileiros'],
      ].map(([n, cat], i) => ({
        arquivo: `livro-0${i + 2}.webp`, grande: `livro-0${i + 2}-grande.webp`,
        titulo: `Fichas ${n}`, alt: `Página com as fichas ${n}, de ${cat}`,
      })),
      { arquivo: 'livro-08.webp', grande: 'livro-08-grande.webp', titulo: 'Semana modelo', alt: 'Semana modelo com um cardápio para cada dia' },
      { arquivo: 'livro-09.webp', grande: 'livro-09-grande.webp', titulo: 'Bônus', alt: 'Capas dos 9 bônus incluídos' },
    ],
  },
};

export const bonus = [
  ['Custos e precificação', 'Para calcular o custo de cada marmita e definir o preço de venda.', 'Inclui planilha'],
  ['Controle de caixa', 'Para registrar o que entra e o que sai da sua operação.', 'Inclui planilha'],
  ['Temperos por quilo', 'Quanto tempero usar conforme o peso do alimento.', null],
  ['Lucro sem desperdício', 'Para aproveitar melhor os ingredientes e jogar menos fora.', null],
  ['Vendas no WhatsApp e Instagram', 'Para divulgar o cardápio e atender pedidos nos dois canais.', null],
  ['Etiquetas e cardápio semanal', 'Para identificar as marmitas e apresentar a semana ao cliente.', null],
  ['30 molhos', 'Para variar o sabor sem trocar o prato inteiro.', null],
  ['Saladas no pote', 'Para oferecer salada montada em pote.', null],
  ['Saladas proteicas', 'Para ter opções de salada com proteína.', null],
];
