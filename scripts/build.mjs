/**
 * Gera o site estático. Sem dependências.
 *   npm run build    -> dist/     (publicação; falha se faltar dado ou material real)
 *   npm run previa   -> .previa/  (só para ver no computador, com avisos no lugar do que falta)
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as config from '../site.config.mjs';
import { documento } from '../src/layout.mjs';
import { home } from '../src/home.mjs';
import { naoEncontrada, privacidade, termos } from '../src/legais.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const previa = process.argv.includes('--previa');
const saida = path.join(raiz, previa ? '.previa' : 'dist');
const { site, bonus } = config;
const material = structuredClone(config.material);
const falta = (v) => /preencher/i.test(v ?? '');

/* ---------- Trava de publicação ---------- */
const problemas = [];
(function varrer(obj, onde) {
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string' && falta(v)) problemas.push(`${onde}.${k} está sem preencher`);
    else if (v && typeof v === 'object') varrer(v, `${onde}.${k}`);
  }
})({ site, material }, 'site.config');

const imagens = [material.capa.arquivo, material.og, ...material.fotos.map((f) => f.arquivo), ...material.livro.paginas.flatMap((p) => [p.arquivo, p.grande])];
for (const i of imagens) if (!falta(i) && !existsSync(path.join(raiz, 'public/img', i))) problemas.push(`arquivo não encontrado: public/img/${i}`);
if (!material.fotos.length) problemas.push('nenhuma foto de marmita em material.fotos');
if (material.livro.paginas.length < 9) problemas.push('o livro precisa de capa, índice, 6 a 8 fichas e página de bônus');

if (problemas.length && !previa) parar(problemas);

function parar(lista) {
  console.error(`\nTRAVA DE PUBLICAÇÃO: ${lista.length} pendência(s). Nada foi gerado para publicar.`);
  for (const p of lista) console.error('  - ' + p);
  console.error('\nComplete site.config.mjs com dados e material reais.\n');
  rmSync(saida, { recursive: true, force: true });
  process.exit(1);
}

/* ---------- Saída ---------- */
rmSync(saida, { recursive: true, force: true });
mkdirSync(saida, { recursive: true });
cpSync(path.join(raiz, 'public'), saida, { recursive: true });
cpSync(path.join(raiz, 'src/js'), path.join(saida, 'js'), { recursive: true });

if (previa) completarPrevia();

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = host ? `https://${host}` : site.urlPadrao;
const css = readFileSync(path.join(raiz, 'src/styles.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '');
const comum = { site, url, css, og: material.og };
const gravar = (nome, html) => writeFileSync(path.join(saida, nome), html);

gravar('index.html', documento({
  ...comum, caminho: '/', tipo: 'home',
  titulo: `${site.produto}: ${site.subtitulo}`,
  descricao: '72 cardápios de marmita com prato, acompanhamento, salada, porção, substituição e montagem. E-book digital com 9 bônus e garantia de 7 dias.',
  preload: `<link rel="preload" as="image" href="/img/${material.capa.arquivo}" fetchpriority="high">`,
  corpo: home({ site, material, bonus }),
  jsonld: {
    '@context': 'https://schema.org', '@type': 'Product', name: `${site.produto}: ${site.subtitulo}`,
    description: 'E-book digital com 72 cardápios completos de marmita e 9 bônus.', image: `${url}/img/${material.og}`,
    brand: { '@type': 'Brand', name: site.marca },
    offers: { '@type': 'Offer', price: site.preco.toFixed(2), priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url: `${url}/` },
  },
}));
gravar('privacidade.html', documento({ ...comum, caminho: '/privacidade', titulo: `Política de privacidade | ${site.marca}`, descricao: 'Como esta página trata dados e cookies.', corpo: privacidade(site) }));
gravar('termos.html', documento({ ...comum, caminho: '/termos', titulo: `Termos de uso e reembolso | ${site.marca}`, descricao: 'Condições de compra, entrega, garantia e uso do material.', corpo: termos(site) }));
gravar('404.html', documento({ ...comum, caminho: '/404', titulo: `Página não encontrada | ${site.marca}`, descricao: 'Endereço não encontrado.', corpo: naoEncontrada(site), noindex: true }));
gravar('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`);
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/privacidade', '/termos'].map((c) => `  <url><loc>${url}${c}</loc></url>`).join('\n')}\n</urlset>\n`);

if (!previa) {
  // Segunda checagem, no que realmente vai ao ar.
  const achados = [];
  (function andar(dir) {
    for (const n of readdirSync(dir)) {
      const p = path.join(dir, n);
      if (statSync(p).isDirectory()) andar(p);
      else if (/\.(html|js|css|txt|xml|json|svg)$/.test(n) && /preencher|placeholder|lorem ipsum/i.test(readFileSync(p, 'utf8'))) achados.push(`texto provisório em ${path.relative(saida, p)}`);
    }
  })(saida);
  if (achados.length) parar(achados);
}
console.log(`${previa ? 'Prévia' : 'Site'} em ${path.relative(raiz, saida)}/ (${url})`);
if (previa && problemas.length) console.log(`A publicação continua travada: ${problemas.length} pendência(s). Rode "npm run build" para ver a lista.`);

/** Na prévia, o que falta vira um aviso visível. Nunca vai para dist/. */
function completarPrevia() {
  const dir = path.join(saida, 'img');
  mkdirSync(dir, { recursive: true });
  const aviso = (nome, texto, w, h) => {
    const linhas = texto.split('|');
    writeFileSync(path.join(dir, nome), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#e9e4d6"/><rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="#8b8570" stroke-width="4" stroke-dasharray="18 14"/><text x="50%" y="${h / 2 - 20}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${w / 13}" fill="#5c5848">${linhas.map((l, i) => `<tspan x="50%" dy="${i ? w / 10 : 0}">${l}</tspan>`).join('')}</text></svg>`);
    return nome;
  };
  const usar = (o, campo, ...a) => { if (falta(o[campo])) o[campo] = aviso(...a); };
  usar(material.capa, 'arquivo', 'previa-capa.svg', 'PENDENTE|capa real', material.capa.largura, material.capa.altura);
  usar(material, 'og', 'previa-og.svg', 'PENDENTE|imagem social', 1200, 630);
  material.fotos.forEach((f, i) => { usar(f, 'arquivo', `previa-foto-${i}.svg`, 'PENDENTE|foto real de marmita', f.largura, f.altura); if (falta(f.alt)) f.alt = 'Foto pendente'; });
  const { largura: w, altura: h, paginas } = material.livro;
  paginas.forEach((p, i) => {
    const t = `PENDENTE|${p.titulo}`;
    usar(p, 'arquivo', `previa-pag-${i}.svg`, t, w, h);
    usar(p, 'grande', `previa-pag-${i}.svg`, t, w, h);
    if (falta(p.alt)) p.alt = `${p.titulo} (pendente)`;
  });
}
