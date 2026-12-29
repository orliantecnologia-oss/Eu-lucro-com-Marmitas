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

  marca: 'Eu Lucro com Marmita',
  instagram: 'eulucrocommarmitas',
  suporte: 'rodrigotechpro@gmail.com',

  produto: 'Marmita Lucrativa',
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
  capa: { arquivo: 'PREENCHER', largura: 800, altura: 1130, alt: 'Capa do e-book Marmita Lucrativa: 72 Cardápios Prontos para Vender' },

  // Fotos reais de marmitas. Pelo menos uma.
  fotos: [
    { arquivo: 'PREENCHER', largura: 1200, altura: 900, alt: 'PREENCHER' },
  ],

  // Imagem 1200x630 com a capa, para compartilhamento.
  og: 'PREENCHER',

  // Páginas reais, na ordem do livro virtual. A primeira é a capa.
  livro: {
    largura: 800,
    altura: 1130,
    paginas: [
      { arquivo: 'PREENCHER', grande: 'PREENCHER', titulo: 'Capa', alt: 'Capa do e-book' },
      { arquivo: 'PREENCHER', grande: 'PREENCHER', titulo: 'Índice', alt: 'PREENCHER' },
      ...Array.from({ length: 7 }, (_, i) => ({
        arquivo: 'PREENCHER', grande: 'PREENCHER', titulo: `Ficha de exemplo ${i + 1}`, alt: 'PREENCHER',
      })),
      { arquivo: 'PREENCHER', grande: 'PREENCHER', titulo: 'Bônus', alt: 'PREENCHER' },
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
