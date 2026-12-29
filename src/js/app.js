const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const { pagina, pixel, valor, produto } = document.body.dataset;
const landing = pagina === 'home';
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Origem da visita: vai da URL para o checkout, sem guardar nada ---------- */
const origem = [...new URLSearchParams(location.search)].filter(([k]) =>
  /^(utm_[a-z_]+|fbclid|gclid|ttclid|src|sck|xcod)$/i.test(k));

function comOrigem(href) {
  const u = new URL(href, location.href);
  for (const [k, v] of origem) u.searchParams.set(k, v);
  return u.href;
}
if (origem.length) {
  $$('a[data-checkout], a[href^="/"]').forEach((a) => {
    if (!a.getAttribute('href').startsWith('/img/')) a.href = comOrigem(a.href);
  });
}

/* ---------- Consentimento e Pixel ---------- */
const CHAVE = 'ml-cookies';
const ler = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
const gravar = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegação privada */ } };
let consentido = ler() === 'aceito';
let pixelLigado = false;

function ligarPixel() {
  if (!landing || !consentido || pixelLigado) return;
  pixelLigado = true;
  const n = (window.fbq = function (...a) { n.callMethod ? n.callMethod(...a) : n.queue.push(a); });
  window._fbq = n;
  Object.assign(n, { push: n, loaded: true, version: '2.0', queue: [] });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(s);
  // Sem eventos automáticos: só os três definidos aqui.
  fbq('set', 'autoConfig', false, pixel);
  fbq('init', pixel);
  fbq('track', 'PageView');
  fbq('track', 'ViewContent', { content_name: produto, content_type: 'product', value: Number(valor), currency: 'BRL' });
}

function apagarCookiesMeta() {
  const partes = location.hostname.split('.');
  const dominios = [''].concat(partes.map((_, i) => `;domain=.${partes.slice(i).join('.')}`));
  for (const nome of ['_fbp', '_fbc'])
    for (const d of dominios) document.cookie = `${nome}=;path=/;max-age=0${d}`;
}

const aviso = $('#cookies');
function decidir(v) {
  const tinha = consentido;
  gravar(v);
  consentido = v === 'aceito';
  aviso.hidden = true;
  if (consentido) return ligarPixel();
  apagarCookiesMeta();
  if (tinha && pixelLigado) { fbq('consent', 'revoke'); location.reload(); }
}
$$('[data-cookies]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.cookies !== 'abrir') return decidir(b.dataset.cookies);
  aviso.hidden = false;
  $('button', aviso).focus();
}));
aviso.hidden = ler() !== null;
ligarPixel();

/* Um CliqueCheckout por clique; toques repetidos em sequência não duplicam. */
let ultimo = -Infinity;
function clique(e) {
  const a = e.target.closest?.('a[data-checkout]');
  if (!a || (e.type === 'auxclick' && e.button !== 1)) return;
  if (!pixelLigado || !consentido || e.timeStamp - ultimo < 1500) return;
  ultimo = e.timeStamp;
  fbq('trackCustom', 'CliqueCheckout', { local: a.dataset.checkout, content_name: produto, value: Number(valor), currency: 'BRL' });
}
document.addEventListener('click', clique);
document.addEventListener('auxclick', clique);

if (landing) iniciarLanding();

function iniciarLanding() {
  /* Barra fixa: aparece depois do botão do hero, some no rodapé */
  const barra = $('#barra');
  let passouHero = false, noRodape = false;
  const atualizar = () => {
    const on = passouHero && !noRodape;
    barra.classList.toggle('barra--on', on);
    barra.inert = !on;
    const visivel = on && getComputedStyle(barra).display !== 'none';
    document.documentElement.style.setProperty('--barra', visivel ? barra.offsetHeight + 'px' : '0px');
  };
  new IntersectionObserver(([e]) => { passouHero = !e.isIntersecting && e.boundingClientRect.top < 0; atualizar(); }).observe($('.hero .btn'));
  new IntersectionObserver(([e]) => { noRodape = e.isIntersecting || e.boundingClientRect.top < 0; atualizar(); }).observe($('#rodape'));

  /* Revelação e contadores (o número final já está no HTML) */
  if (!menosMovimento.matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('visto');
      $$('[data-conta]', e.target).forEach(contar);
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('[data-surge]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add('visto'); else io.observe(el);
    });
    document.documentElement.classList.add('anima');
  }

  carrossel();

  /* Livro: só carrega perto da seção; se falhar, a galeria continua no lugar.
     Aparece também com "reduzir movimento": a virada só acontece quando a pessoa pede. */
  const livro = $('#livro');
  const ioLivro = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    ioLivro.disconnect();
    import('./livro.js').then((m) => m.montar(livro, abrirZoom)).catch((erro) => console.warn('Livro 3D indisponível, usando galeria.', erro));
  }, { rootMargin: '700px 0px' });
  ioLivro.observe(livro);
  $('#galeria').addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    abrirZoom(a.href, $('img', a).alt);
  });
  iniciarZoom();
}

function contar(el) {
  const fim = Number(el.dataset.conta), t0 = performance.now();
  const passo = (t) => {
    const p = Math.min(1, Math.max(0, (t - t0) / 900));
    el.textContent = Math.round(fim * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function carrossel() {
  const trilho = $('#trilho'), pos = $('#trilho-pos'), setas = $('[data-setas]');
  const itens = [...trilho.children];
  const [ant, prox] = [$('[data-anterior]'), $('[data-proximo]')];
  setas.hidden = pos.hidden = false;
  const passo = () => itens[1].offsetLeft - itens[0].offsetLeft;
  const atualizar = () => {
    const fim = trilho.scrollLeft >= trilho.scrollWidth - trilho.clientWidth - 4;
    const i = fim ? itens.length - 1 : Math.round(trilho.scrollLeft / passo());
    const t = `Bônus ${i + 1} de ${itens.length}`;
    if (pos.textContent !== t) pos.textContent = t;
    ant.disabled = trilho.scrollLeft < 4;
    prox.disabled = fim;
  };
  const ir = (d) => trilho.scrollBy({ left: d * passo(), behavior: menosMovimento.matches ? 'auto' : 'smooth' });
  ant.addEventListener('click', () => ir(-1));
  prox.addEventListener('click', () => ir(1));
  let quadro;
  trilho.addEventListener('scroll', () => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(atualizar); }, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
}

function abrirZoom(src, alt) {
  const d = $('#zoom'), img = $('#zoom-img');
  img.src = src;
  img.alt = alt;
  d.classList.remove('zoom--maior');
  $('[data-zoom="escala"]').textContent = 'Ampliar mais';
  d.showModal();
  $('.zoom__area').scrollTo(0, 0);
}
function iniciarZoom() {
  const d = $('#zoom'), b = $('[data-zoom="escala"]');
  const alternar = () => { b.textContent = d.classList.toggle('zoom--maior') ? 'Ver inteira' : 'Ampliar mais'; };
  b.addEventListener('click', alternar);
  $('#zoom-img').addEventListener('click', alternar);
  $('[data-zoom="fechar"]').addEventListener('click', () => d.close());
}
