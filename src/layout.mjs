export const reais = (n) => 'R$\u00a0' + n.toFixed(2).replace('.', ',');

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Botão de compra. Todo link com data-checkout recebe UTMs e dispara CliqueCheckout. */
export const cta = (site, texto, local, extra = '') =>
  `<a class="btn ${extra}" href="${site.checkout}" data-checkout="${local}">${texto}</a>`;

export function documento({ site, url, caminho, titulo, descricao, corpo, css, tipo = 'legal', og, preload = '', jsonld, noindex }) {
  const canonica = url + caminho;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonica}">`}
<meta name="theme-color" content="#0c3526">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(site.marca)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${canonica}">
${og ? `<meta property="og:image" content="${url}/img/${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="preload" href="/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<style>${css}</style>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body data-pagina="${tipo}" data-pixel="${site.pixelId}" data-valor="${site.preco.toFixed(2)}" data-produto="${esc(site.pixelProduto ?? site.produto)}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${corpo}
${bannerCookies()}
<script type="module" src="/js/app.js"></script>
</body>
</html>
`;
}

const bannerCookies = () => `
<section class="cookies" id="cookies" aria-label="Aviso de cookies" hidden>
  <p>Podemos usar cookies da Meta para medir nossos anúncios? <a href="/privacidade">Saiba mais</a></p>
  <div class="cookies__acoes">
    <button type="button" class="btn-cookie" data-cookies="recusado">Recusar</button>
    <button type="button" class="btn-cookie btn-cookie--sim" data-cookies="aceito">Aceitar</button>
  </div>
</section>`;

export const marca = `
<svg class="marca__icone" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="5" width="28" height="22" rx="6" fill="#ff7d1f"/><rect x="6" y="9" width="9" height="14" rx="3" fill="#0c3526"/><rect x="17" y="9" width="9" height="6" rx="2.5" fill="#fbf3e2"/><rect x="17" y="17" width="9" height="6" rx="2.5" fill="#0c3526"/></svg>`;

export function rodape(site) {
  return `
<footer class="rodape" id="rodape">
  <div class="miolo rodape__grade">
    <div>
      <p class="marca">${marca}<span>${esc(site.marca)}</span></p>
      <p><a href="https://www.instagram.com/${site.instagram}/" rel="noopener">@${site.instagram}</a></p>
    </div>
    <div>
      <h2>${esc(site.produto)}</h2>
      <p>${esc(site.subtitulo)}. E-book digital com entrega pela Cakto.</p>
      <p>Suporte: <a href="mailto:${site.suporte}">${site.suporte}</a></p>
    </div>
    <nav aria-label="Páginas legais">
      <h2>Informações</h2>
      <ul>
        <li><a href="/privacidade">Política de privacidade</a></li>
        <li><a href="/termos">Termos de uso e reembolso</a></li>
        <li><button type="button" class="link" data-cookies="abrir">Preferências de cookies</button></li>
      </ul>
    </nav>
  </div>
  <p class="miolo rodape__nota">© ${new Date().getFullYear()} ${esc(site.produto)}${site.marca !== site.produto ? ` · ${esc(site.marca)}` : ''}. Todos os direitos reservados. Proibida a reprodução ou revenda do material.</p>
  <p class="miolo rodape__nota">Este material é educativo e não garante faturamento ou resultado de vendas. Pagamento e entrega processados pela Cakto. Esta página não é do Instagram, do Facebook nem da Meta, e não tem vínculo com essas empresas.</p>
</footer>`;
}
