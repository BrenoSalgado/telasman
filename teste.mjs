// npm test  -> confere cálculo, mensagem, links, SEO e dados estruturados do site gerado
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict';
import { calcular, mensagem, pedidoPronto, linhaPronto, pedidoJunto, padraoMalha } from './src/comum.js'; import { prontos } from './src/prontos.mjs'; import { empresa as E, usos, videos } from './src/dados.mjs';
const erros = []; const t = (n, f) => { try { f(); } catch (e) { erros.push(`${n}: ${e.message.split('\n')[0]}`); } };

t('trecho reto de 40 m', () => { const c = calcular({ lados: [40], altura: 1.5 }); assert.equal(c.postes, 17); assert.equal(c.telaFolga, 42); assert.equal(c.fiadas, 3); });
t('lote 12 x 30 com portão', () => { const c = calcular({ lados: [12, 30, 12, 30], altura: 1.8, portoes: 1, vao: 3 }); assert.equal(c.tela, 81); assert.equal(c.postes, 34); assert.equal(c.escoras, 14); });
t('contagem bate com o desenho', () => { for (const a of [1, 7, 12.5, 25, 25.1, 60, 333]) for (const b of [5, 30, 101]) for (const p of [0, 1, 3]) for (const lados of [[a], [a, b], [a, b, a], [a, b, a, b], [a, b, 9, 14, 3.3]]) { const c = calcular({ lados, portoes: p, vao: 1.2 }); assert.equal(c.pontos.length, c.postes, `${lados} p${p}`); assert.ok(c.tela > 0); } });
t('portão maior que o lado não quebra', () => { const c = calcular({ lados: [3], portoes: 4, vao: 5 }); assert.equal(c.portoes, 0); });
t('mensagem', () => { const p = { malha: 7.5, altura: 2, lados: [12.5, 8], portoes: 1, vao: 3, extras: ['Entrega'], cidade: 'Catalão', nome: 'Ana' }; const m = mensagem(p, calcular(p), { uso: 'Quadra', fio: 'BWG 12 (2,77 mm)' }); for (const x of ['7,5', '2,00 m', '20,5 m no total (12,5 + 8)', 'vão de 3,00 m', 'Entrega', 'Catalão', 'Ana']) assert.ok(m.includes(x), x); });
t('sem medida, o portão continua no pedido', () => { const p = { malha: 5, altura: 2, lados: [0], portoes: 2, vao: 4 }, m = mensagem(p, calcular(p), { uso: 'x', fio: 'y' }); assert.ok(m.includes('ainda vou medir') && m.includes('2, com vãos de 4,00 m') && !m.includes('Estimativa')); });
t('malha e arame indicados pelo dono', () => { for (const [k, m, f] of [['terreno', 8, '12'], ['galinheiro', 4, '16'], ['canil', 8, '12'], ['sitio', 8, '12'], ['empresa', 8, '12'], ['quadra', 8, '12'], ['beach', 5, '14']]) { assert.equal(usos[k].malha, m, k); assert.equal(usos[k].fio, f, k); } });
t('produtos que o dono passou', () => { const l = prontos.map(x => [x.pedido, x.alturas?.join(), x.fios?.join(), x.rolo].filter(Boolean).join(' | ')); assert.deepEqual(l, ['Alambrado malha 8, fio 12', 'Alambrado malha 5, fio 14', 'Alambrado malha 2, fio 18', 'Tela mangueirão | 0.8,1,1.2,1.5,1.8 | 18,16 | 50', 'Poste para alambrado, 9,5 x 9,5 cm, 3 m', 'Poste esticador, 12 x 12 cm, 3 m', 'Poste escora, 9 x 9 cm, 2 m']); });
t('beach tennis com 5 m, sem poste de 3 m na estimativa', () => { assert.equal(usos.beach.altura, 5); const p = { malha: 5, altura: 5, lados: [72], portoes: 0, vao: 3 }, m = mensagem(p, calcular(p), { uso: 'x', fio: 'y' }); assert.ok(m.includes('5,00 m') && m.includes('apoios') && !m.includes('escoras')); });
t('pedido com vários produtos', () => { const l = [linhaPronto('Alambrado malha 8, fio 12', { alt: 1.8, comp: 40 }), linhaPronto('Tela mangueirão', { alt: 1.2, fio: '16', qtd: 2, rolo: 50 }), linhaPronto('Poste escora', { qtd: 0 })]; assert.deepEqual(l, ['Alambrado malha 8, fio 12: altura 1,80 m, 40 m de comprimento', 'Tela mangueirão fio 16, 1,20 m de altura: 2 rolos de 50 m', 'Poste escora: quantidade a informar']); assert.ok(pedidoJunto(l).includes('3. Poste escora')); const p = { malha: 8, altura: 1.8, lados: [10], portoes: 0, vao: 3, itens: l }; assert.ok(mensagem(p, calcular(p), { uso: 'x', fio: 'y' }).includes('1. Alambrado')); });
t('cotação de produto', () => { const a = pedidoPronto('Alambrado', { alt: 1.8, comp: 40 }); assert.ok(a.includes('1,80 m') && a.includes('40 m')); assert.ok(pedidoPronto('M', { alt: .8, fio: '16', qtd: 3, rolo: 50 }).includes('3 rolos de 50 m (150 m no total)')); assert.ok(pedidoPronto('P', { qtd: 0 }).includes('vou informar')); assert.ok(pedidoPronto('P', { qtd: 17 }).includes('17 postes')); });
t('história da fábrica', () => { const h = fs.readFileSync('site/nossa-historia/index.html', 'utf8'), i = fs.readFileSync('site/index.html', 'utf8'); for (const x of [E.fundador, 'Cemig', 'poste de concreto', 'desde 2013']) { assert.ok(h.includes(x), x); assert.ok(i.includes(x), 'inicial sem ' + x); } assert.ok(i.includes('"foundingDate":"2013"')); for (const v of Object.values(videos)) assert.ok(h.includes(`data-video="${v.id}"`) && h.includes(`embed/${v.id}`), 'vídeo ' + v.id); assert.ok(!/<iframe/.test(h + i), 'vídeo só carrega depois do toque'); });
t('padrão de malha sem NaN', () => assert.ok(!padraoMalha('a', 5, .2).includes('NaN')));

const pags = []; (function anda(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) anda(p); else if (f.name.endsWith('.html')) pags.push(p); } })('site');
const tit = new Map(), des = new Map(), h1s = new Map(), alvo = new Set(), urls = new Set(pags.map(p => '/' + path.relative('site', p).replaceAll('\\', '/').replace(/index\.html$/, '')));
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
for (const p of pags) {
  const h = fs.readFileSync(p, 'utf8'), u = '/' + path.relative('site', p).replaceAll('\\', '/').replace(/index\.html$/, ''), x = m => erros.push(`${u} ${m}`), n404 = u === '/404.html';
  const ti = dec(h.match(/<title>(.*?)<\/title>/)[1]), de = dec(h.match(/name="description" content="(.*?)"/)[1]), h1 = [...h.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)];
  if (ti.length > 65) x(`título com ${ti.length} letras`); if (!n404 && (de.length < 100 || de.length > 160)) x(`descrição com ${de.length} letras`);
  if (tit.has(ti)) x('título repetido de ' + tit.get(ti)); tit.set(ti, u); if (des.has(de)) x('descrição repetida'); des.set(de, u);
  if (h1.length !== 1) x(`${h1.length} H1`); else { if (h1s.has(h1[0][1])) x('H1 repetido'); h1s.set(h1[0][1], u); }
  if (/undefined|NaN|\{\{|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) x('texto quebrado (undefined, NaN ou {{)');
  if (/mour[ãõao]/i.test(h)) x('use sempre a palavra poste');
  if (/\bcasas?\b/i.test(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ''))) x('use terreno, não casa');
  if (/R\$\s?\d/.test(h)) x('não mostrar preço');
  if (/name="total"[^>]*value=/.test(h)) x('o total de metros deve começar em branco, senão o cliente envia uma medida que não escolheu');
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { x('JSON-LD inválido'); } }
  if (!n404 && !h.includes(`<link rel="canonical" href="${E.site}${u}">`)) x('canonical errado');
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/alt="[^"]+"/.test(m[0])) x('imagem sem alt: ' + m[0].slice(0, 80));
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]); const rep = ids.filter((v, i) => ids.indexOf(v) !== i); if (rep.length) x('id repetido: ' + [...new Set(rep)]);
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) { const l = dec(m[1]);
    if (l.startsWith('#')) { if (!ids.includes(l.slice(1))) x('âncora sem destino ' + l); continue; }
    if (l.includes('wa.me') && !l.includes(E.whatsapp)) x('WhatsApp errado ' + l);
    if (!l.startsWith('/')) continue; const c = decodeURIComponent(l.split(/[?#]/)[0]); alvo.add(c + '>' + u); if (c.endsWith('/') ? !urls.has(c) : !fs.existsSync('site' + c)) x('link quebrado ' + l); }
}
const mapaSite = fs.readFileSync('site/sitemap.xml', 'utf8'); for (const u of urls) if (u !== '/404.html') { if (!mapaSite.includes(`<loc>${E.site}${u}</loc>`)) erros.push('fora do sitemap: ' + u); if (u !== '/' && ![...alvo].some(a => a.startsWith(u + '>') && !a.endsWith('>' + u))) erros.push('página sem link de entrada: ' + u); }
for (const f of ['compartilhar.jpg', 'favicon.ico', '.htaccess', '_headers', 'robots.txt', 'letras/archivo.woff2', 'letras/alfa-slab-one.woff2', 'letras/archivo-italico.woff2']) if (!fs.existsSync('site/' + f)) erros.push('falta o arquivo ' + f);
if (erros.length) { console.error(`${erros.length} problema(s):\n- ` + erros.join('\n- ')); process.exit(1); }
console.log(`Tudo certo: ${pags.length} páginas conferidas.`);
