import { esc, marca, reais, rodape } from './layout.mjs';

const pagina = (site, titulo, conteudo) => `
<header class="topo"><div class="miolo topo__linha"><a class="marca" href="/">${marca}<span>${esc(site.marca)}</span></a><a class="topo__link" href="/">Voltar</a></div></header>
<main id="conteudo" class="legal"><div class="miolo miolo--texto"><h1>${titulo}</h1>${conteudo}</div></main>
${rodape(site)}`;

const quem = ({ vendedor: v, suporte }) =>
  `${esc(v.nome)}${v.documento ? `, ${esc(v.documento)}` : ''}${v.endereco ? `, ${esc(v.endereco)}` : ''}, e-mail <a href="mailto:${suporte}">${suporte}</a>`;

export const privacidade = (site) => pagina(site, 'Política de privacidade', `
<p class="legal__data">Atualizada em ${site.legaisAtualizadoEm}.</p>
<h2>Quem é responsável</h2>
<p>O responsável pelos dados tratados nesta página é ${quem(site)}.</p>
<h2>O que coletamos nesta página</h2>
<p>Esta página não tem formulário e não pede nome, e-mail ou telefone.</p>
<ul>
<li><strong>Dados técnicos de acesso.</strong> A Vercel, que hospeda o site, registra dados como endereço IP, navegador e horário para entregar a página e mantê-la segura (legítimo interesse).</li>
<li><strong>Sua escolha de cookies.</strong> Fica guardada no seu navegador para não perguntarmos de novo.</li>
<li><strong>Cookies e dados do Pixel da Meta, só se você aceitar.</strong> Registram a visita, a visualização da oferta e o clique no botão de compra, para medir e melhorar anúncios. A base legal é o seu consentimento. A Meta pode tratar esses dados fora do Brasil, conforme a política dela.</li>
</ul>
<p>Se você recusar, o Pixel não é carregado e a página funciona do mesmo jeito.</p>
<h2>Links com origem da visita</h2>
<p>Quando você chega por um anúncio ou link de divulgação, o endereço pode trazer códigos de origem (como utm_source e fbclid). Repassamos esses códigos ao endereço do checkout para saber de onde veio a compra. Não os guardamos no seu navegador.</p>
<h2>Compra</h2>
<p>O pagamento acontece no site da Cakto, que coleta os dados necessários para cobrar e entregar o produto, segundo a política dela. Recebemos da plataforma os dados do pedido para entrega, suporte e reembolso.</p>
<h2>Como mudar sua escolha</h2>
<p><button type="button" class="link" data-cookies="abrir">Abrir preferências de cookies</button>. Se você recusar depois de ter aceitado, o Pixel deixa de ser carregado e os cookies dele neste site são apagados.</p>
<h2>Seus direitos</h2>
<p>A Lei Geral de Proteção de Dados (Lei 13.709/2018) permite confirmar o tratamento, acessar, corrigir e excluir seus dados, pedir informações sobre compartilhamento e retirar o consentimento. Escreva para <a href="mailto:${site.suporte}">${site.suporte}</a>. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
`);

export const termos = (site) => pagina(site, 'Termos de uso e reembolso', `
<p class="legal__data">Atualizados em ${site.legaisAtualizadoEm}.</p>
<h2>Quem vende</h2>
<p>${quem(site)}.</p>
<h2>O produto</h2>
<p>${esc(site.produto)}: ${esc(site.subtitulo)} é um material digital, acompanhado de 9 bônus digitais. Nenhum item físico é enviado.</p>
<h2>Preço</h2>
<p>O material custa ${reais(site.preco)}. O checkout acrescenta ${reais(site.taxa)} de taxa da plataforma, com total de ${reais(site.preco + site.taxa)}. O checkout pode mostrar um produto adicional opcional, que vem desmarcado.</p>
<h2>Entrega</h2>
<p>O acesso é enviado pela Cakto, por e-mail ou WhatsApp, após a confirmação do pagamento.</p>
<h2>Garantia e reembolso</h2>
<p>Você pode desistir da compra e pedir a devolução do valor pago em até ${site.garantiaDias} dias, sem precisar justificar, como prevê o art. 49 do Código de Defesa do Consumidor. Escreva para <a href="mailto:${site.suporte}">${site.suporte}</a> com o e-mail usado na compra.</p>
<h2>Uso do material</h2>
<p>Você pode usar os cardápios para preparar e vender suas marmitas. Não é permitido revender, compartilhar ou publicar o e-book, as planilhas ou os bônus.</p>
<h2>Limites</h2>
<p>O material é educativo. Ele não garante vendas, faturamento ou lucro, e não substitui orientação de nutricionista, contador ou da vigilância sanitária. Cabe a você cumprir as regras de higiene, rotulagem e licenciamento do seu município e verificar alergias e restrições dos seus clientes.</p>
`);

export const naoEncontrada = (site) => pagina(site, 'Página não encontrada', `
<p>O endereço que você abriu não existe ou mudou de lugar.</p>
<p><a class="btn" href="/">Ir para a página inicial</a></p>`);
