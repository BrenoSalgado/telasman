// Desenhos técnicos fixos das páginas (o que muda com o pedido fica em comum.js)
import { padraoMalha, num } from './comum.js';
const T = 'font-family="Archivo,Arial,sans-serif" font-weight="700" fill="#fff" text-anchor="middle"';
const tela = id => `<defs>${padraoMalha(id, 11, 1.5, ['#0a1148', '#c4ccd8', '#fff'])}</defs>`;
const poste = (x, topo, pe, l = 22) => `<path d="M${x - l / 2} ${topo}h${l}V${pe}h${-l}Z" fill="#fff"/><path d="M${x + l * .12} ${topo}h${l * .38}V${pe}h${-l * .38}Z" fill="#b9c2d6"/>`;
const cota = (x1, y1, x2, y2) => { const v = x1 === x2, d = 9; return `<path d="M${x1} ${y1}L${x2} ${y2}${v ? `M${x1 - d} ${y1}h${2 * d}M${x2 - d} ${y2}h${2 * d}` : `M${x1} ${y1 - d}v${2 * d}M${x2} ${y2 - d}v${2 * d}`}" stroke="#dcec13" stroke-width="3" fill="none"/>`; };
const svg = (rot, c, h = 480) => `<svg viewBox="0 0 640 ${h}" role="img" aria-label="${rot}">${c}</svg>`;

export const desenhoVaos = () => svg('Trecho de cerca com postes a cada 2,5 metros e três fiadas de arame', `${tela('tv')}<rect width="640" height="480" fill="#0b1458"/><rect y="340" width="640" height="140" fill="#1733b5"/><rect y="130" width="640" height="210" fill="url(#tv)"/>
<g stroke="#dcec13" stroke-width="4"><path d="M0 136H640M0 235H640M0 334H640"/></g>${[70, 320, 570].map(x => poste(x, 118, 410)).join('')}${cota(70, 82, 320, 82)}${cota(320, 82, 570, 82)}
<g ${T} font-size="25" style="fill:#dcec13"><text x="195" y="64">2,5 m</text><text x="445" y="64">2,5 m</text></g><g ${T} font-size="20"><text x="195" y="386">50 a 60 cm no chão</text><text x="445" y="386">3 fiadas de arame</text></g>`);

export const desenhoRegua = malhas => svg('Amostras de malha na mesma escala', `<rect width="640" height="480" fill="#0b1458"/>${malhas.map((m, i) => { const x = 20 + i % 2 * 305, y = 20 + (i >> 1) * 225; return `<defs>${padraoMalha('g' + i, m * 6.5, 2.2, ['#0a1148', '#c4ccd8', '#fff'])}</defs><rect x="${x}" y="${y}" width="295" height="215" fill="#1733b5"/><rect x="${x}" y="${y}" width="295" height="215" fill="url(#g${i})"/><rect x="${x}" y="${y + 167}" width="150" height="48" fill="#dcec13"/><text x="${x + 75}" y="${y + 199}" ${T} font-size="23" style="fill:#0b1458">Malha ${num(m)}</text>`; }).join('')}`);

// Terreno visto de cima, em escala, com cada poste no lugar.
export function desenhoPlanta({ frente, fundo }, c) {
  const gira = fundo > frente, A = gira ? fundo : frente, B = gira ? frente : fundo; // lado maior na horizontal
  const k = Math.min(500 / A, 250 / B), w = A * k, h = B * k, x0 = (640 - w) / 2, y0 = (360 - h) / 2 + 4;
  const xy = (lado, d) => { const [a, b] = [[d, 0], [frente, d], [frente - d, fundo], [0, fundo - d]][lado]; return gira ? [x0 + b * k, y0 + a * k] : [x0 + a * k, y0 + (fundo - b) * k]; };
  const f = n => n.toFixed(1), seg = (p, q, e) => `<path d="M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}" ${e}/>`;
  let s = `<rect width="640" height="360" fill="#0b1458"/><rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(h)}" fill="#1733b5"/>`;
  c.lados.forEach((l, i) => { const ps = c.pontos.filter(p => p.lado === i); let ant = 0, g = 0;
    for (const p of ps) if (p.tipo === 'portao') { g++; if (g % 2) { s += seg(xy(i, ant), xy(i, p.x), 'stroke="#fff" stroke-width="3"'); } else { s += seg(xy(i, p.x - c.vao), xy(i, p.x), 'stroke="#dcec13" stroke-width="4" stroke-dasharray="5 5"'); ant = p.x; } }
    s += seg(xy(i, ant), xy(i, l), 'stroke="#fff" stroke-width="3"'); });
  const r = Math.max(2.5, Math.min(5, k * .5));
  for (const p of c.pontos) { const [x, y] = xy(p.lado, p.x), l = p.tipo === 'linha'; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(l ? r : r * 1.7)}" fill="${l ? '#fff' : '#dcec13'}"/>`; }
  const t = 'font-family="Archivo,Arial,sans-serif" font-size="22" font-weight="700" fill="#fff" text-anchor="middle"';
  return s + `<text x="320" y="${f(y0 - 16)}" ${t}>${num(A)} m</text><text transform="translate(${f(x0 - 18)} ${f(y0 + h / 2)}) rotate(-90)" ${t}>${num(B)} m</text>`;
}

// Malha vista de frente, em escala: 25 por 20 cm. Usada no cartão enquanto não há foto do produto.
export const desenhoMalha = ({ id, malha, mm, nome }) => `<svg viewBox="0 0 25 20" role="img" aria-label="Desenho em escala: ${nome}"><defs>${padraoMalha('ma-' + id, malha, mm / 10, ['#0a1148', '#c4ccd8', '#fff'])}</defs><rect width="25" height="20" fill="#1733b5"/><rect width="25" height="20" fill="url(#ma-${id})"/></svg>`;
