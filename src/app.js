// Interação do site: menu e montador de tela. Este arquivo é unido ao comum.js no build.
const $ = (s, e = document) => e.querySelector(s);
const menu = $('.menu');
menu?.addEventListener('click', () => { const on = $('#nav').classList.toggle('on'); menu.setAttribute('aria-expanded', on); });

// Pedido com vários produtos. Fica só neste aparelho, até fechar a aba.
const pedido = { itens: [], muda: [] };
try { pedido.itens = JSON.parse(sessionStorage.getItem('pedido') || '[]').filter(x => x && typeof x.texto === 'string'); } catch {}
const gravaPedido = () => { try { sessionStorage.setItem('pedido', JSON.stringify(pedido.itens)); } catch {} pedido.muda.forEach(g => g()); };

const f = $('#montador');
if (f) {
  const D = JSON.parse($('#dados-montador').textContent), q = new URLSearchParams(location.search), mexeu = new Set(); // só a altura digitada pela pessoa é preservada
  const n = k => parseFloat(String(f.elements[k].value).replace(',', '.')) || 0;
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const aplicaUso = u => { const p = D.usos[u]; if (!p) return; for (const k of ['malha', 'fio', 'altura']) if (k !== 'altura' || !mexeu.has(k)) f.elements[k].value = p[k]; };
  if (D.usos[q.get('uso')]) { f.elements.uso.value = q.get('uso'); aplicaUso(q.get('uso')); }
  if (q.get('cidade')) f.elements.cidade.value = q.get('cidade').slice(0, 60);

  const partes = () => [...f.querySelectorAll('[name=lado]')].map(e => parseFloat(e.value.replace(',', '.')) || 0).filter(v => v > 0);
  const ler = () => {
    const uso = f.elements.uso.value;
    return { uso, malha: lim(n('malha'), 2, 10), fio: f.elements.fio.value, altura: lim(n('altura') || 1, .3, 12),
      lados: partes().length ? partes() : [Math.max(0, n('total'))], portoes: n('portoes'), vao: n('vao') || 3,
      extras: [...f.querySelectorAll('[name=extras]:checked')].map(e => e.value), cidade: f.elements.cidade.value.trim(), nome: f.elements.nome.value.trim(), obs: f.elements.obs.value.trim(), itens: pedido.itens.map(x => x.texto) };
  };
  const pinta = () => {
    const p = ler(), fio = D.fios.find(x => x.id === p.fio), uso = D.usos[p.uso];
    $('#f-vao').hidden = !p.portoes;
    $('#v-malha').textContent = num(p.malha);
    $('#d-perto').innerHTML = desenhoPerto({ malha: p.malha, mm: fio.mm, obj: uso.obj });
    $('#l-perto').textContent = `Desenho em escala: ${legendaPerto(uso.obj).toLowerCase()} atrás da malha ${num(p.malha)}, e a cerca com uma pessoa de 1,70 m.`;
    const c2 = desenhoCerca({ altura: p.altura, malha: p.malha, mm: fio.mm }); $('#d-cerca').setAttribute('viewBox', c2.viewBox); $('#d-cerca').innerHTML = c2.svg;
    const c = calcular(p), m = mensagem(p, c, { uso: uso.nome, fio: fio.nome });
    for (const [k, v] of Object.entries({ area: num(c.area, 0) + ' m²', postes: c.postes, arame: num(c.arame, 0) + ' m' })) $('#c-' + k).textContent = v;
    $('#conta').hidden = !c.perimetro;
    $('#estima').textContent = c.perimetro ? p.altura > 2.5 ? 'Estimativa com um apoio a cada 2,5 m. Nessa altura o comum é usar tubo de aço: confira a estrutura com quem vai montar.' : `São ${c.linha} postes para alambrado, ${c.esticadores} esticadores e ${c.escoras} escoras, com um poste a cada 2,5 m. Canto e desnível mudam a conta, e a fábrica confere no orçamento.` : 'Preencha os metros e veja aqui quanta tela, quantos postes e quanto arame vai usar.';
    $('#msg').textContent = m.replace(/[*_]/g, '');
    $('#enviar').href = `https://wa.me/${D.whats}?text=${encodeURIComponent(m)}`;
  };
  f.addEventListener('input', e => {
    const k = e.target.name;
    if (k === 'uso') aplicaUso(e.target.value); else mexeu.add(k);
    if (k === 'lado') f.elements.total.value = +partes().reduce((a, b) => a + b, 0).toFixed(2); // a soma dos lados preenche o total
    if (k === 'total') f.querySelectorAll('[name=lado]').forEach(x => { x.value = ''; });
    pinta();
  });
  $('#mais-lado').addEventListener('click', () => {
    const l = $('#lados'), novo = l.lastElementChild.cloneNode(true), i = l.children.length + 1;
    novo.firstChild.textContent = 'Lado ' + i; novo.querySelector('input').value = ''; l.append(novo); novo.querySelector('input').focus();
  });
  f.addEventListener('submit', e => { e.preventDefault(); $('#enviar').click(); });
  pedido.muda.push(pinta); pinta();
}

// Contato: o mapa do Google só carrega se a pessoa pedir.
$('#ver-mapa')?.addEventListener('click', e => { const i = document.createElement('iframe'); i.src = e.currentTarget.dataset.src; i.title = 'Mapa da fábrica'; i.loading = 'lazy'; i.className = 'mapa-google'; e.currentTarget.replaceWith(i); });

// Produtos prontos: o que a pessoa preenche no cartão entra na mensagem de cotação.
for (const r of document.querySelectorAll('.rolo')) {
  const c = k => $(`[name=${k}]`, r), n = k => c(k) ? Math.max(0, parseFloat(c(k).value.replace(',', '.')) || 0) : undefined, bt = $('a.bt', r), base = bt.href.split('?')[0], junta = $('.junta', r);
  let d;
  const pinta = () => {
    d = { alt: n('alt'), comp: n('comp'), fio: c('fio')?.value, qtd: c('qtd') ? Math.floor(n('qtd')) : undefined, rolo: +r.dataset.rolo || 0 };
    $('.tot', r).textContent = resumoPronto(d);
    bt.href = base + '?text=' + encodeURIComponent(pedidoPronto(r.dataset.nome, d));
  };
  r.addEventListener('input', pinta); pinta();
  junta.addEventListener('click', () => {
    const chave = [r.id, d.alt, d.fio, d.comp].join('|'), texto = linhaPronto(r.dataset.nome, d), i = pedido.itens.findIndex(x => x.chave === chave);
    if (i < 0) pedido.itens.push({ chave, texto }); else pedido.itens[i].texto = texto; // mesmo produto e medida: vale a última quantidade
    gravaPedido(); junta.textContent = 'Está no pedido'; setTimeout(() => { junta.textContent = '+ Juntar ao pedido'; }, 1800);
  });
}
// Painel do pedido: aparece quando há pelo menos um item.
{
  const caixa = $('#pedido'), lista = $('ul', caixa), abre = $('button', caixa), vai = $('a.bt', caixa), base = vai.href.split('?')[0];
  const mostra = on => { lista.hidden = !on; abre.setAttribute('aria-expanded', on); };
  const pinta = () => {
    const n = pedido.itens.length; caixa.hidden = !n; document.body.classList.toggle('tem-pedido', n > 0); if (!n) mostra(false);
    $('span', abre).textContent = `${n} ${n === 1 ? 'item' : 'itens'} no pedido`;
    vai.href = base + '?text=' + encodeURIComponent(pedidoJunto(pedido.itens.map(x => x.texto)));
    lista.replaceChildren(...pedido.itens.map((x, i) => { const li = document.createElement('li'), t = document.createElement('span'), b = document.createElement('button'); t.textContent = x.texto; b.type = 'button'; b.textContent = 'Tirar'; b.setAttribute('aria-label', 'Tirar do pedido: ' + x.texto); b.addEventListener('click', () => { pedido.itens.splice(i, 1); gravaPedido(); ($('li button', lista) || abre).focus(); }); li.append(t, b); return li; }));
  };
  abre.addEventListener('click', () => mostra(lista.hidden)); pedido.muda.push(pinta); pinta();
}
for (const s of document.querySelectorAll('.vitrine:has(.setas)')) {
  const t = $('.trilho', s), bs = s.querySelectorAll('[data-rola]');
  const fim = () => { bs[0].disabled = t.scrollLeft < 4; bs[1].disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 4; };
  for (const b of bs) b.addEventListener('click', () => t.scrollBy({ left: b.dataset.rola * t.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
  t.addEventListener('scroll', fim, { passive: true }); addEventListener('resize', fim); fim();
}

// Vídeo: o YouTube só entra na página depois do toque. Sem JavaScript, o link abre o vídeo no YouTube. Abrir um fecha o outro.
let tocando;
document.querySelectorAll('[data-video]').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); const i = document.createElement('iframe');
  i.src = `https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0&playsinline=1`; i.title = a.dataset.nome; i.className = 'video'; i.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; i.allowFullscreen = true; i.tabIndex = 0;
  tocando?.i.replaceWith(tocando.a); a.replaceWith(i); tocando = { i, a }; i.focus();
}));
