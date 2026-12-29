/**
 * Livro 3D sem biblioteca. Só três peças existem no DOM ao mesmo tempo:
 * página esquerda, página direita e uma folha que vira. A folha é feita de
 * tiras encadeadas; cada tira gira um pouco em relação à anterior, e é isso
 * que curva o papel durante a virada.
 */
const TIRAS = 7;
const CURVA = 8; // graus a mais por tira no meio da virada
const seta = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const el = (classe, pai) => { const d = document.createElement('div'); d.className = classe; pai?.append(d); return d; };

export function montar(raiz, abrirZoom) {
  const galeria = raiz.querySelector('.galeria');
  const paginas = [...galeria.querySelectorAll('li')].map((li) => {
    const img = li.querySelector('img');
    return { src: img.getAttribute('src'), grande: li.querySelector('a').href, alt: img.alt, titulo: li.querySelector('span').textContent, w: +img.getAttribute('width'), h: +img.getAttribute('height') };
  });
  if (paginas.length < 2 || !CSS.supports('transform-style', 'preserve-3d')) return;
  const proporcao = paginas[0].h / paginas[0].w;

  const caixa = document.createElement('div');
  caixa.innerHTML = `
    <div class="palco" tabindex="0" role="group" aria-roledescription="livro" aria-label="Amostra do e-book. Use as setas do teclado para virar e Enter para ampliar.">
      <div class="pag pag--esq"><div class="pag__sombra"></div></div>
      <div class="pag pag--dir"><div class="pag__sombra"></div></div>
      <div class="folha" hidden></div>
    </div>
    <div class="livro__barra">
      <button type="button" data-virar="-1" aria-label="Página anterior">${seta('M15 5l-7 7 7 7')}</button>
      <p class="livro__pos" aria-live="polite"></p>
      <button type="button" data-virar="1" aria-label="Próxima página">${seta('M9 5l7 7-7 7')}</button>
      <button type="button" data-ampliar aria-label="Ampliar página">${seta('M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6')}</button>
    </div>
    <p class="livro__dica"></p>`;
  const q = (s) => caixa.querySelector(s);
  const palco = q('.palco'), esq = q('.pag--esq'), dir = q('.pag--dir'), folha = q('.folha');
  const pos = q('.livro__pos'), dica = q('.livro__dica'), lupa = q('[data-ampliar]');
  const [bAnt, bProx] = caixa.querySelectorAll('[data-virar]');

  // Folha curva
  const tiras = [];
  let pai = folha;
  for (let i = 0; i < TIRAS; i++) {
    const t = el('tira', pai);
    t.style.width = i ? '100%' : `${100 / TIRAS}%`;
    const frente = el('face face--frente', t), verso = el('face face--verso', t);
    for (const f of [frente, verso]) f.style.backgroundSize = `${TIRAS * 100}% 100%`;
    frente.style.backgroundPositionX = `${(i / (TIRAS - 1)) * 100}%`;
    verso.style.backgroundPositionX = `${100 - (i / (TIRAS - 1)) * 100}%`;
    tiras.push({ t, frente, verso });
    pai = t;
  }

  let dupla = false; // duas páginas abertas (tela larga)
  let atual = 0; // no celular: índice da página; na dupla: índice da abertura
  let virada = null; // { sentido, p }
  let quadro = 0;

  const ultimo = () => (dupla ? Math.ceil((paginas.length - 1) / 2) : paginas.length - 1);
  const par = (n) => (dupla ? [paginas[2 * n - 1], paginas[2 * n]] : [undefined, paginas[n]]);
  const fundo = (p) => (p ? `url("${p.src}")` : 'none');
  const carregadas = new Set();
  const carregar = (p) => {
    if (!p || carregadas.has(p.src)) return;
    carregadas.add(p.src);
    new Image().src = p.src;
  };

  function por(no, p) {
    no.style.backgroundImage = fundo(p);
    no.style.visibility = p ? 'visible' : 'hidden';
  }

  function repouso() {
    const [e, d] = par(atual);
    por(esq, e);
    por(dir, d);
    folha.hidden = true;
    for (const s of [esq, dir]) s.firstElementChild.style.opacity = 0;
    const vistas = [e, d].filter(Boolean);
    const nums = vistas.map((p) => paginas.indexOf(p) + 1);
    const html = `<strong>${vistas.map((p) => p.titulo).join(' e ')}</strong>${nums.length > 1 ? `Páginas ${nums.join(' e ')}` : `Página ${nums[0]}`} de ${paginas.length}`;
    if (pos.innerHTML !== html) pos.innerHTML = html;
    // Espessura das folhas de cada lado, como num livro de verdade
    const maco = (n) => (n > 0 ? `${Math.min(12, 3 + n * 1.1).toFixed(1)}px` : '0px');
    const iDir = d ? paginas.indexOf(d) : paginas.length;
    const iEsq = e ? paginas.indexOf(e) : -1;
    palco.style.setProperty('--maco-dir', maco(paginas.length - 1 - iDir));
    palco.style.setProperty('--maco-esq', maco(iEsq));
    palco.toggleAttribute('data-capa', iDir === 0);
    bAnt.disabled = atual === 0;
    bProx.disabled = atual === ultimo();
    centralizar(atual);
    for (const n of [atual - 1, atual + 1]) if (n >= 0 && n <= ultimo()) par(n).forEach(carregar);
  }

  // Livro fechado (capa ou contracapa) fica no centro da tela
  function centralizar(n) {
    const [e, d] = par(n);
    palco.style.translate = !dupla || (e && d) ? '0 0' : e ? '25% 0' : '-25% 0';
  }

  /** p vai de 0 (folha à direita) a 1 (folha à esquerda). */
  function desenhar(p) {
    const s = Math.sin(Math.PI * p);
    const base = -180 * p + (CURVA * s * (TIRAS - 1)) / 2;
    tiras.forEach(({ t, frente, verso }, i) => {
      t.style.transform = `rotateY(${i ? -CURVA * s : base}deg)`;
      // Cada tira começa no tom em que a anterior termina, para a sombra ficar contínua
      const f = (k) => (0.42 * s * (0.35 + 0.65 * k)).toFixed(3), v = (k) => (0.3 * s * (1 - 0.6 * k)).toFixed(3);
      const [k0, k1] = [i / TIRAS, (i + 1) / TIRAS];
      frente.style.setProperty('--a', f(k0)); frente.style.setProperty('--b', f(k1));
      verso.style.setProperty('--a', v(k1)); verso.style.setProperty('--b', v(k0));
    });
    dir.firstElementChild.style.opacity = 0.5 * Math.max(0, 1 - p * 1.6);
    esq.firstElementChild.style.opacity = 0.5 * Math.max(0, (p - 0.4) * 1.6) * (1 - p);
  }

  function comecar(sentido) {
    const alvo = atual + sentido;
    if (virada || alvo < 0 || alvo > ultimo()) return false;
    const [antes, depois] = sentido > 0 ? [atual, alvo] : [alvo, atual];
    const [e] = par(antes), [verso, d] = par(depois), frente = par(antes)[1];
    por(esq, e);
    por(dir, d);
    for (const f of tiras) {
      for (const [no, p] of [[f.frente, frente], [f.verso, verso]]) {
        no.style.backgroundImage = fundo(p);
        no.style.backgroundColor = p ? 'transparent' : '';
      }
    }
    virada = { sentido, alvo, p: sentido > 0 ? 0 : 1 };
    desenhar(virada.p);
    folha.hidden = false;
    centralizar(alvo);
    return true;
  }

  function concluir(completa) {
    const v = virada;
    const fim = (v.sentido > 0) === completa ? 1 : 0;
    const ini = v.p, dist = Math.abs(fim - ini), dur = 180 + 560 * dist;
    if (!completa) centralizar(atual);
    let t0;
    cancelAnimationFrame(quadro);
    const passo = (t) => {
      t0 ??= t;
      const x = Math.min(1, (t - t0) / dur);
      const suave = x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
      v.p = ini + (fim - ini) * suave;
      desenhar(v.p);
      if (x < 1) { quadro = requestAnimationFrame(passo); return; }
      if (completa) atual = v.alvo;
      virada = null;
      repouso();
    };
    quadro = requestAnimationFrame(passo);
  }

  const virar = (s) => { if (comecar(s)) concluir(true); };

  /** Na primeira vez que o livro aparece, a capa levanta um pouco e volta: mostra que abre. */
  function espiar() {
    if (atual !== 0 || virada || gesto || !comecar(1)) return;
    const v = virada;
    let t0;
    const passo = (t) => {
      if (virada !== v) return; // o leitor assumiu no meio
      t0 ??= t;
      const x = Math.min(1, (t - t0) / 650);
      v.p = 0.24 * Math.sin((Math.PI / 2) * x);
      desenhar(v.p);
      if (x < 1) quadro = requestAnimationFrame(passo);
      else concluir(false);
    };
    quadro = requestAnimationFrame(passo);
  }

  function ampliar(x) {
    const [e, d] = par(atual);
    const r = palco.getBoundingClientRect();
    const p = dupla && e && (!d || (x !== undefined && x < r.left + r.width / 2)) ? e : d;
    abrirZoom(p.grande, p.alt);
  }

  /* Toque e mouse */
  let gesto = null;
  let toque = null;
  palco.addEventListener('pointerdown', (e) => {
    if (e.button || virada) return;
    gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
  });
  palco.addEventListener('pointermove', (e) => {
    if (!gesto || e.pointerId !== gesto.id) return;
    const dx = e.clientX - gesto.x;
    if (!gesto.vira) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - gesto.y)) return;
      if (!comecar(dx < 0 ? 1 : -1)) { gesto = null; return; }
      gesto.vira = true;
      palco.setPointerCapture(e.pointerId);
    }
    const curso = dir.offsetWidth * (dupla ? 1.7 : 1.05);
    const andou = Math.min(1, Math.max(0, (-dx * virada.sentido) / curso));
    virada.p = virada.sentido > 0 ? andou : 1 - andou;
    desenhar(virada.p);
  });
  const soltar = (e) => {
    if (!gesto || e.pointerId !== gesto.id) return;
    const g = gesto;
    gesto = null;
    if (g.vira) {
      const andou = virada.sentido > 0 ? virada.p : 1 - virada.p;
      const rapido = e.timeStamp - g.t < 300;
      return concluir(e.type === 'pointerup' && (andou > 0.32 || (rapido && andou > 0.06)));
    }
    if (e.type !== 'pointerup' || Math.hypot(e.clientX - g.x, e.clientY - g.y) > 8) return;
    toque = { tipo: e.pointerType };
  };
  // Age no click (e não no pointerup) para o mesmo toque não atingir o que abrir por cima.
  // Celular: tocar amplia. Mouse: clicar na metade direita ou esquerda vira.
  palco.addEventListener('click', (e) => {
    const t = toque;
    toque = null;
    if (!t) return;
    if (t.tipo !== 'mouse') return ampliar(e.clientX);
    const r = palco.getBoundingClientRect();
    virar(e.clientX > r.left + r.width / 2 ? 1 : -1);
  });
  palco.addEventListener('pointerup', soltar);
  palco.addEventListener('pointercancel', soltar);
  palco.addEventListener('dragstart', (e) => e.preventDefault());

  palco.addEventListener('keydown', (e) => {
    const acao = { ArrowRight: () => virar(1), PageDown: () => virar(1), ArrowLeft: () => virar(-1), PageUp: () => virar(-1), Enter: () => ampliar(), ' ': () => virar(1) }[e.key];
    if (acao) { e.preventDefault(); acao(); }
  });
  caixa.querySelectorAll('[data-virar]').forEach((b) => b.addEventListener('click', () => virar(+b.dataset.virar)));
  lupa.addEventListener('click', () => ampliar());

  /* Tamanho */
  function medir() {
    const larguraUtil = raiz.clientWidth;
    const nova = larguraUtil >= 700;
    const altMax = Math.max(320, Math.min(innerHeight * 0.72, 680));
    // Reserva 14px de cada lado para o bloco de folhas
    const pw = Math.floor(Math.min(nova ? (larguraUtil - 28) / 2 : Math.min(larguraUtil - 14, 420), altMax / proporcao));
    if (nova !== dupla) {
      // mantém o leitor na mesma página ao girar a tela
      if (virada) { cancelAnimationFrame(quadro); virada = null; gesto = null; }
      atual = nova ? Math.ceil(atual / 2) : Math.min(atual * 2, paginas.length - 1);
      dupla = nova;
    }
    palco.style.setProperty('--pw', `${pw}px`);
    palco.style.setProperty('--larg', `${pw * (dupla ? 2 : 1)}px`);
    palco.style.setProperty('--alt', `${Math.round(pw * proporcao)}px`);
    dica.textContent = matchMedia('(pointer: coarse)').matches
      ? 'Deslize para virar. Toque para ampliar.'
      : 'Clique, arraste ou use as setas para virar. A lupa amplia.';
    if (!virada) repouso();
  }

  galeria.before(caixa);
  try {
    medir();
  } catch (erro) {
    caixa.remove();
    throw erro;
  }
  galeria.hidden = true;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setTimeout(espiar, 450);
    }, { threshold: 0.6 });
    io.observe(palco);
  }
  let larguraAnterior = raiz.clientWidth;
  new ResizeObserver(() => {
    if (raiz.clientWidth === larguraAnterior) return;
    larguraAnterior = raiz.clientWidth;
    medir();
  }).observe(raiz);
}
