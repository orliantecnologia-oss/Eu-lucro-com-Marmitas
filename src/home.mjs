import { cta, esc, marca, reais, rodape } from './layout.mjs';

const campos = [
  ['Prato', 'O que vai no centro da marmita.'],
  ['Acompanhamento', 'O que completa sem brigar com o prato.'],
  ['Salada', 'A parte fresca, já combinada.'],
  ['Porção', 'Peso-alvo de cada parte: proteína, acompanhamento e salada.'],
  ['Variação', 'Versão econômica, sem glúten, menos sódio ou para congelar.'],
  ['Montagem', 'Uma dica de montagem e conservação por ficha.'],
  ['Custo', 'Espaço para você anotar quanto gastou.'],
];

const perguntas = (s, total) => [
  ['Como recebo o material?', 'O acesso é enviado pela Cakto por e-mail ou WhatsApp assim que o pagamento é confirmado. Confira se digitou os dois corretamente no checkout.'],
  ['É um livro físico?', 'Não. É um e-book digital. Você abre as fichas no celular ou imprime as que quiser usar na cozinha.'],
  ['Serve para quem ainda não começou a vender?', 'Serve. As fichas já trazem as combinações montadas, e os bônus tratam de custo, preço, caixa e divulgação.'],
  [`Por que o total no checkout é ${reais(total)}?`, `O material custa ${reais(s.preco)} e a plataforma de pagamento cobra uma taxa de ${reais(s.taxa)}. O total é ${reais(total)}.`],
  ['Vai aparecer alguma oferta a mais no checkout?', 'Sim, uma opcional: 30 Cardápios Fitness e Leves, por R$\u00a012,90. Ela vem desmarcada. Se não quiser, é só deixar como está.'],
  ['O material garante que vou vender ou lucrar?', 'Não. Ele resolve a variação e a organização do cardápio. O resultado depende do seu preço, da sua divulgação, da sua região e do seu trabalho.'],
  ['E se eu não gostar?', `Você tem ${s.garantiaDias} dias a partir da compra para pedir o reembolso. Escreva para ${s.suporte}.`],
];

export function home({ site, material, bonus }) {
  const total = site.preco + site.taxa;
  const { capa, livro, fotos } = material;
  const foto = fotos[0];
  const img = (a, extra = 'loading="lazy" decoding="async"') =>
    `<img src="/img/${a.arquivo}" width="${a.largura}" height="${a.altura}" alt="${esc(a.alt)}" ${extra}>`;
  const livroCapa = (extra) => `<div class="mockup"><div class="mockup__livro">${img(capa, extra)}</div><p class="selo"><strong>9</strong> bônus</p></div>`;

  return `
<header class="topo">
  <div class="miolo topo__linha">
    <p class="marca">${marca}<span>${esc(site.marca)}</span></p>
    <a class="topo__link" href="#oferta">Ver oferta</a>
  </div>
</header>
<main id="conteudo">

<section class="hero" id="hero">
  <div class="miolo hero__grade">
    <div class="hero__texto">
      <h1>Pare de travar no cardápio da marmita</h1>
      <p class="hero__sub">Tenha 72 combinações prontas para vender, com prato, acompanhamento e salada já combinados, porção-alvo e campo para anotar o custo.</p>
    </div>
    <div class="hero__produto">
      ${livroCapa('fetchpriority="high"')}
      <ul class="selos">
        <li><strong data-conta="72">72</strong> cardápios completos</li>
        <li><strong data-conta="9">9</strong> bônus inclusos</li>
        <li><strong data-conta="7">7</strong> dias de garantia</li>
      </ul>
    </div>
    <div class="hero__acao">
      ${cta(site, 'Quero os 72 cardápios', 'hero')}
      <p class="preco-nota">${reais(site.preco)} + ${reais(site.taxa)} de taxa. Total: ${reais(total)}</p>
      <p class="hero__prova"><a href="#por-dentro">Veja páginas reais antes de comprar</a></p>
    </div>
  </div>
</section>

<section class="bloco dor">
  <div class="miolo">
    <h2 data-surge>Cozinhar você sabe. O que cansa é decidir.</h2>
    <ul class="dor__lista">
      <li data-surge><h3>O cardápio vive se repetindo</h3><p>O cliente pergunta “o que tem hoje?” e a resposta é a mesma da semana passada.</p></li>
      <li data-surge><h3>Todo dia começa do zero</h3><p>Pensar em prato, acompanhamento e salada toma o tempo de cozinhar e entregar.</p></li>
      <li data-surge><h3>O custo fica no chute</h3><p>Sem anotar quanto gastou em cada marmita, é difícil saber quanto sobra.</p></li>
    </ul>
  </div>
</section>

<section class="bloco solucao">
  <div class="miolo solucao__grade">
    <div data-surge>
      <h2>Cada ficha já traz a marmita resolvida</h2>
      <p>O e-book ${esc(site.produto)} reúne 72 combinações completas, organizadas por proteína. Você escolhe a ficha, separa os ingredientes e monta.</p>
      ${foto ? `<figure class="foto">${img(foto)}${foto.ilustrativa ? '<figcaption>Imagem ilustrativa</figcaption>' : ''}</figure>` : ''}
    </div>
    <dl class="ficha" data-surge>
      ${campos.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('\n      ')}
    </dl>
    <div class="solucao__cta">${cta(site, 'Quero as fichas prontas', 'solucao')}</div>
  </div>
</section>

<section class="bloco dentro" id="por-dentro">
  <div class="miolo">
    <h2 data-surge>Veja por dentro</h2>
    <p class="dentro__sub">Folheie páginas reais do e-book.</p>
    <div class="livro" id="livro" style="--proporcao:${livro.largura}/${livro.altura}">
      <ol class="galeria" id="galeria" tabindex="0" aria-label="Páginas de amostra">
        ${livro.paginas.map((p, i) => `<li><a href="/img/${p.grande}" data-pagina-livro="${i}"><img src="/img/${p.arquivo}" width="${livro.largura}" height="${livro.altura}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></a><span>${esc(p.titulo)}</span></li>`).join('\n        ')}
      </ol>
    </div>
    <div class="centro">${cta(site, 'Quero o e-book completo', 'livro')}</div>
  </div>
</section>

<section class="bloco recebe">
  <div class="miolo">
    <h2 data-surge>O que você recebe</h2>
    <ul class="bandeja">
      <li class="bandeja__grande" data-surge><strong data-conta="72">72</strong><h3>cardápios completos</h3><p>Prato, acompanhamento, salada, porção-alvo, variação, dica de montagem e campo de custo.</p></li>
      <li data-surge><h3>Separados por proteína</h3><p>Você parte do que tem na geladeira ou do que está com bom preço.</p></li>
      <li data-surge><h3>Fichas padronizadas</h3><p>Para abrir no celular ou imprimir e deixar na cozinha.</p></li>
      <li data-surge><h3>Semana modelo</h3><p>Um exemplo de como distribuir os cardápios nos dias.</p></li>
      <li class="bandeja__bonus" data-surge><h3>9 bônus</h3><p>Custos, caixa, temperos, vendas, etiquetas, molhos e saladas.</p></li>
    </ul>
  </div>
</section>

<section class="bloco bonus" id="bonus">
  <div class="miolo">
    <div class="bonus__cabeca">
      <h2 data-surge>9 bônus inclusos no mesmo valor</h2>
      <div class="setas" data-setas hidden>
        <button type="button" data-anterior aria-label="Bônus anterior" aria-controls="trilho">${seta('esq')}</button>
        <button type="button" data-proximo aria-label="Próximo bônus" aria-controls="trilho">${seta('dir')}</button>
      </div>
    </div>
    <ol class="trilho" id="trilho" tabindex="0" aria-label="Lista de bônus">
      ${bonus.map(([t, d, tag], i) => `<li class="cartao"><span class="cartao__n" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p>${tag ? `<p class="cartao__tag">${tag}</p>` : ''}</li>`).join('\n      ')}
    </ol>
    <p class="trilho__pos" id="trilho-pos" aria-live="polite" hidden></p>
    <div class="centro">${cta(site, 'Quero o e-book com os 9 bônus', 'bonus')}</div>
  </div>
</section>

<section class="bloco quem">
  <div class="miolo quem__grade">
    <div class="quem__sim" data-surge>
      <h2>É para você se</h2>
      <ul>
        <li>vende marmita e quer variar sem inventar todo dia</li>
        <li>quer começar a vender e não sabe montar o cardápio</li>
        <li>prefere uma ficha direta a um curso longo</li>
        <li>quer anotar o custo do que prepara</li>
      </ul>
    </div>
    <div class="quem__nao" data-surge>
      <h2>Não é para você se</h2>
      <ul>
        <li>procura promessa de renda ou dinheiro rápido</li>
        <li>espera receber marmitas prontas ou livro impresso</li>
        <li>precisa de dieta com prescrição de nutricionista</li>
      </ul>
    </div>
  </div>
</section>

<section class="bloco passos">
  <div class="miolo">
    <h2 data-surge>Como funciona</h2>
    <ol class="passos__lista">
      <li data-surge><h3>Compre pela Cakto</h3><p>Você conclui o pagamento no checkout seguro da plataforma.</p></li>
      <li data-surge><h3>Receba o acesso</h3><p>Ele chega por e-mail ou WhatsApp assim que o pagamento é confirmado.</p></li>
      <li data-surge><h3>Escolha a ficha e monte</h3><p>Abra no celular ou imprima, e coloque no cardápio da semana.</p></li>
    </ol>
  </div>
</section>

<section class="bloco oferta" id="oferta">
  <div class="miolo oferta__grade">
    <div class="oferta__produto" data-surge>
      <h2>Leve tudo de uma vez</h2>
      ${livroCapa('loading="lazy" decoding="async"')}
    </div>
    <div class="comanda" data-surge>
      <h3>${esc(site.produto)}</h3>
      <p class="comanda__sub">${esc(site.subtitulo)}</p>
      <ul class="comanda__itens">
        <li>72 cardápios completos em fichas padronizadas</li>
        <li>Semana modelo</li>
        ${bonus.map(([t, , tag]) => `<li>Bônus: ${t.charAt(0).toLowerCase() + t.slice(1)}${tag ? ' + planilha' : ''}</li>`).join('\n        ')}
      </ul>
      <dl class="comanda__conta">
        <div><dt>Material completo</dt><dd>${reais(site.preco)}</dd></div>
        <div><dt>Taxa da plataforma</dt><dd>${reais(site.taxa)}</dd></div>
        <div class="comanda__total"><dt>Total</dt><dd>${reais(total)}</dd></div>
      </dl>
      ${cta(site, 'Comprar agora', 'oferta')}
      <p class="comanda__nota">Entrega imediata após a confirmação do pagamento. Garantia de ${site.garantiaDias} dias.</p>
    </div>
  </div>
</section>

<section class="bloco garantia">
  <div class="miolo garantia__grade" data-surge>
    <p class="garantia__n" aria-hidden="true"><strong>${site.garantiaDias}</strong> dias</p>
    <div>
      <h2>Garantia de ${site.garantiaDias} dias</h2>
      <p>Abra o material, veja as fichas e decida com calma. Se não servir para você, peça o reembolso em até ${site.garantiaDias} dias após a compra pelo e-mail <a href="mailto:${site.suporte}">${site.suporte}</a>.</p>
      ${cta(site, 'Quero testar por 7 dias', 'garantia')}
    </div>
  </div>
</section>

<section class="bloco faq" id="duvidas">
  <div class="miolo faq__grade">
    <h2 data-surge>Dúvidas frequentes</h2>
    <div class="faq__lista">
      ${perguntas(site, total).map(([p, r]) => `<details name="faq"><summary>${p}</summary><p>${r}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="bloco final" id="final">
  <div class="miolo">
    <h2 data-surge>O cardápio da próxima semana pode sair hoje</h2>
    <p>72 combinações, semana modelo e 9 bônus por ${reais(site.preco)} (total de ${reais(total)} com a taxa).</p>
    ${cta(site, 'Quero os 72 cardápios', 'final')}
  </div>
</section>
</main>
${rodape(site)}
<div class="barra" id="barra" inert>
  <p><strong>${reais(site.preco)}</strong><span>+ ${reais(site.taxa)} de taxa</span></p>
  ${cta(site, 'Quero os cardápios', 'barra-fixa', 'btn--barra')}
</div>
<dialog class="zoom" id="zoom" aria-label="Página ampliada">
  <div class="zoom__area" tabindex="0"><img alt="" id="zoom-img"></div>
  <div class="zoom__acoes">
    <button type="button" data-zoom="escala">Ampliar mais</button>
    <button type="button" data-zoom="fechar">Fechar</button>
  </div>
</dialog>`;
}

function seta(lado) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${lado === 'esq' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
