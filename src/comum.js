// Usado no build e no navegador: cálculo de material, desenho da malha e mensagem do WhatsApp.
export const num = (n, c = 2) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });
export const metros = n => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m';

export const ESP = 2.5, REFORCO = 25;
// Recebe os metros a cercar: um total só ([84]) ou cada pedaço reto ([12, 30, 12, 30]), em qualquer formato de terreno.
// Divide cada pedaço em vãos de até 2,5 m, com reforço a cada 25 m. Devolve quantidades e a posição de cada poste.
export function calcular({ lados = [], altura = 1.5, portoes = 0, vao = 3 }) {
  lados = lados.filter(l => l > 0); vao = Math.max(.6, vao || 3); portoes = Math.max(0, Math.floor(portoes) || 0);
  const n = lados.length, fechado = n === 4 && lados[0] === lados[2] && lados[1] === lados[3];
  let ip = lados.findIndex(l => l - 1 >= portoes * vao); if (ip < 0) ip = lados.indexOf(Math.max(...lados)); // pedaço que recebe os portões
  portoes = n ? Math.max(0, Math.min(portoes, Math.floor((lados[ip] - 1) / vao))) : 0;
  let tela = 0, linha = 0, reforco = 0; const pontos = [];
  lados.forEach((lado, i) => {
    const g = i === ip ? portoes : 0, util = lado - g * vao, s = util / (g + 1);
    tela += util; let x = 0; pontos.push({ lado: i, x: 0, tipo: 'canto' });
    for (let k = 0; k <= g; k++) {
      const vaos = Math.max(1, Math.ceil(s / ESP - 1e-9)), r = Math.max(0, Math.ceil(s / REFORCO - 1e-9) - 1);
      const meio = new Set(Array.from({ length: r }, (_, j) => Math.round((j + 1) * vaos / (r + 1))));
      for (let j = 1; j < vaos; j++) pontos.push({ lado: i, x: x + j * s / vaos, tipo: meio.has(j) ? 'reforco' : 'linha' });
      reforco += r; linha += Math.max(0, vaos - 1 - r); x += s;
      if (k < g) { pontos.push({ lado: i, x, tipo: 'portao' }, { lado: i, x: x + vao, tipo: 'portao' }); x += vao; }
    }
    if (i === n - 1 && !fechado) pontos.push({ lado: i, x: lado, tipo: 'canto' });
  });
  const cantos = n ? n + !fechado : 0, fiadas = altura >= 2 ? 4 : 3;
  return {
    perimetro: lados.reduce((a, b) => a + b, 0), portoes, vao, tela, telaFolga: Math.ceil(tela * 1.03 - 1e-9), area: tela * 1.03 * altura,
    linha, reforco, esticadores: cantos + portoes * 2 + reforco, postes: linha + cantos + portoes * 2 + reforco,
    escoras: n * 2 + portoes * 2 + reforco * 2, fiadas, arame: Math.ceil(tela * fiadas * 1.05 - 1e-9), pontos, lados,
  };
}

// Padrão de tela losango com os arames entrelaçados. lado = abertura da malha, w = espessura.
export function padraoMalha(id, lado, w, cores = ['#5d6675', '#c9d0da', '#ffffff'], attrs = '') {
  const d = lado * Math.SQRT1_2, e = w * .62, f = n => +n.toFixed(3);
  const esp = (k, y0, y1) => { // espiral k entre x=k*d e (k+1)*d
    let p = '';
    for (let j = y0; j <= y1; j++) {
      const dir = ((j + k) % 2 + 2) % 2 === 1;
      p += (p ? 'L' : 'M') + f(dir ? (k + 1) * d + e : k * d - e) + ' ' + f(j * d);
    }
    return p;
  };
  const tr = p => `<path d="${p}" stroke="${cores[0]}" stroke-width="${f(w * 1.12)}"/><path d="${p}" stroke="${cores[1]}" stroke-width="${f(w * .74)}"/><path d="${p}" stroke="${cores[2]}" stroke-width="${f(w * .2)}" transform="translate(${f(-w * .14)} ${f(-w * .14)})"/>`;
  let s = '';
  for (let k = -1; k <= 2; k++) s += tr(esp(k, -1, 3));
  const c = e * 3.2; // laçada: a espiral da esquerda passa por cima na parte de baixo
  for (const [x, y] of [[d, d], [0, 0], [2 * d, 0], [0, 2 * d], [2 * d, 2 * d]]) s += tr(`M${f(x + e)} ${f(y)}L${f(x + e - c)} ${f(y + c * d / (d + 2 * e))}`);
  return `<pattern id="${id}" width="${f(2 * d)}" height="${f(2 * d)}" patternUnits="userSpaceOnUse" ${attrs}><g fill="none" stroke-linejoin="round" stroke-linecap="round">${s}</g></pattern>`;
}

// Vista de perto, em escala: 84 x 56 cm de tela com uma silhueta atrás para comparar (unidade: cm).
const SILHUETA = {
  bola: ['Bola de futebol de 22 cm', '<circle cx="42" cy="-11" r="11" transform="translate(0 0)"/><path d="M42-15.500 46-12.600 44.500-8H39.500L38-12.600ZM42-15.500V-21.800M46-12.600 51.800-15M44.500-8 48-2.200M39.500-8 36-2.200M38-12.600 32.200-15" fill="none" stroke="#1733b5" stroke-width=".7"/>'],
  galinha: ['Galinha e pintinho', '<g transform="translate(34 0)"><path d="M-13-18C-21-22-25-31-21-36-16-31-10-30-4-27 4-24 6-30 8-36 9-41 16-41 17-35L21-33.500 17-32C17-26 17-21 14-15 10-7-8-6-13-18Z"/><path d="M8.500-38.500C7-43 10-43 10.500-40.500 11-45 14-44 13.500-40.500 16-43 17-41 15.500-38Z"/><path d="M-1-9V0M5-9V0M-3 0H2M3 0H8" stroke="#dcec13" stroke-width="1.100" fill="none"/><circle cx="13.500" cy="-35.500" r=".8" fill="#1733b5"/><path d="M-8-20C-4-26 4-24 6-18 1-12-5-13-8-20Z" fill="none" stroke="#1733b5" stroke-width=".7"/></g><g transform="translate(64 0)"><ellipse cx="0" cy="-4" rx="3.600" ry="2.900"/><circle cx="2.600" cy="-7" r="2"/><path d="M4.400-7.400 6-6.800 4.400-6.300ZM-.8-1.500V0M1-1.500V0" stroke="#dcec13" stroke-width=".4"/></g>'],
  raquete: ['Raquete e bola de beach tennis', '<g transform="translate(34 -1) rotate(14)"><path d="M-2.200 0V-17C-2.200-21-11-24-11-35-11-43-6-48 0-48S11-43 11-35C11-24 2.200-21 2.200-17V0Z"/><g fill="#1733b5"><circle cx="-4.500" cy="-40" r=".9"/><circle cx="0" cy="-41" r=".9"/><circle cx="4.500" cy="-40" r=".9"/><circle cx="-5.500" cy="-35" r=".9"/><circle cx="0" cy="-36" r=".9"/><circle cx="5.500" cy="-35" r=".9"/><circle cx="-3.500" cy="-30.500" r=".9"/><circle cx="3.500" cy="-30.500" r=".9"/></g></g><circle cx="60" cy="-3.250" r="3.250"/>'],
  cachorro: ['Cachorro de 45 cm de altura', '<g transform="translate(40 0)"><path d="M-13 0C-19-2-18-15-10-21-4-26 0-29 2-35 3-43 14-45 17-39L24-36C26-34 25-31 22-31L15-30C14-25 13-19 13-13L13.500-2 17-1.500V0H8L7-13C4-9 2-5 5 0Z"/><path d="M-13-2C-21-1-26-7-24-13" stroke="#dcec13" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M6-41C0-42-1-33 2-29 7-31 9-36 8.500-41" fill="none" stroke="#1733b5" stroke-width=".8"/><circle cx="14" cy="-38" r=".9" fill="#1733b5"/><path d="M3.500-28.500C7-26 11-26 14.500-28" fill="none" stroke="#1733b5" stroke-width="1.300"/></g>'],
};
export const legendaPerto = obj => SILHUETA[obj][0];
export function desenhoPerto({ malha, mm, obj, id = 'pt' }) {
  return `<defs>${padraoMalha(id, malha, mm / 10, ['#0a1148', '#c4ccd8', '#ffffff'])}</defs>
<rect width="84" height="56" fill="#1733b5"/><path d="M0 51H84V56H0Z" fill="#0b1458"/>
<g transform="translate(0 51.500)" fill="#dcec13">${SILHUETA[obj][1]}</g>
<rect width="84" height="56" fill="url(#${id})"/>`;
}

// Cerca inteira, em escala (cm), com uma pessoa de 1,70 m e postes a cada 2,5 m.
export function desenhoCerca({ altura, malha, mm, id = 'ce' }) {
  const h = altura * 100, H = Math.max(h, 175) + 60, W = Math.round(H * 2.1), chao = H - 22, t = H / 17, px = W * .5 - 125;
  let postes = '';
  for (let x = W * .5 - 2500; x < W + 20; x += 250) if (x > -12) postes += `<path d="M${x - 7} ${chao + 2}V${chao - h - 8}h14V${chao + 2}Z" fill="#fff"/><path d="M${x + 2} ${chao + 2}V${chao - h - 8}h5V${chao + 2}Z" fill="#b9c2d6"/>`;
  return { viewBox: `0 0 ${W} ${H}`, svg: `<defs>${padraoMalha(id, malha, Math.max(mm / 10, H / 560), ['#0a1148', '#c4ccd8', '#fff'])}</defs>
<rect width="${W}" height="${H}" fill="#1733b5"/><rect y="${chao}" width="${W}" height="${H - chao}" fill="#0b1458"/>
<g transform="translate(${px} ${chao})" fill="#dcec13"><circle cy="-157" r="13"/><path d="M-17-138C-10-144 10-144 17-138L23-84C23-79 16-78 15-83L12-112 11-2C11 1 2 1 2-2L0-70-2-2C-2 1-11 1-11-2L-12-112-15-83C-16-78-23-79-23-84Z"/></g>
<rect y="${chao - h}" width="${W}" height="${h}" fill="url(#${id})"/>${postes}
<g stroke="#dcec13" stroke-width="${H / 110}" fill="none"><path d="M${px + 250} ${chao}V${chao - h}M${px + 236} ${chao}h28M${px + 236} ${chao - h}h28"/></g>
<g transform="translate(${px + 250 - t * 2.6} ${chao - h / 2})"><rect y="${-t}" width="${t * 5.2}" height="${t * 2}" rx="${t * .25}" fill="#dcec13"/><text x="${t * 2.6}" y="${t * .4}" text-anchor="middle" font-size="${t * 1.15}" font-weight="800" fill="#0b1458" font-family="Archivo,Arial,sans-serif">${metros(altura)}</text></g>` };
}

export function mensagem(p, c, nomes) {
  const l = ['Olá, Telasman! Vim pelo site e quero um orçamento de tela sob medida.', ''], total = c.perimetro;
  l.push(`*Para:* ${nomes.uso}`, `*Malha:* ${num(p.malha)}`, `*Arame:* ${nomes.fio}`, `*Altura:* ${metros(p.altura)}`);
  l.push(`*Quanto vai cercar:* ${total ? `${num(total)} m no total${c.lados.length > 1 ? ` (${c.lados.map(x => num(x)).join(' + ')})` : ''}` : 'ainda vou medir'}`);
  if (p.portoes) l.push(`*Portão:* ${p.portoes === 1 ? '1, com vão' : p.portoes + ', com vãos'} de ${metros(c.vao)}`);
  if (p.extras?.length) l.push(`*Também quero cotar:* ${p.extras.join(', ')}`);
  if (p.cidade) l.push(`*Cidade:* ${p.cidade}`);
  if (p.nome) l.push(`*Nome:* ${p.nome}`);
  if (p.obs) l.push(`*Observação:* ${p.obs}`);
  if (p.itens?.length) l.push('', '*E também:*', ...p.itens.map((t, i) => `${i + 1}. ${t}`));
  // o poste da fábrica tem 3 m: acima de 2,50 m a cerca pede outra estrutura, então vai só o total
  if (total) l.push('', `_Estimativa do site: ${num(c.area, 0)} m² de tela${p.altura > 2.5 ? ` e cerca de ${c.postes} apoios` : `, ${c.linha} postes de alambrado, ${c.esticadores} esticadores e ${c.escoras} escoras`}._`);
  return l.join('\n');
}

// Produto pronto: a mensagem e o resumo do cartão saem dos campos que ele tem.
export function pedidoPronto(nome, { alt, comp, fio, qtd, rolo }) {
  const l = ['Olá, Telasman! Vim pelo site e quero cotar:', '', `*Produto:* ${nome}`], q = 'vou informar';
  if (alt !== undefined) l.push(`*Altura:* ${alt ? metros(alt) : q}`);
  if (fio) l.push(`*Fio:* ${fio}`);
  if (comp !== undefined) l.push(`*Comprimento:* ${comp ? num(comp) + ' m' : q}`);
  if (qtd !== undefined) l.push(`*Quantidade:* ${!qtd ? q : rolo ? `${qtd} ${qtd > 1 ? 'rolos' : 'rolo'} de ${rolo} m${qtd > 1 ? ` (${num(qtd * rolo)} m no total)` : ''}` : `${qtd} ${qtd > 1 ? 'postes' : 'poste'}`}`);
  return [...l, '', 'Qual o preço e o prazo?'].join('\n');
}
export const resumoPronto = ({ alt, comp, qtd, rolo }) => rolo ? (qtd ? `${qtd} ${qtd > 1 ? 'rolos dão' : 'rolo dá'} ${num(qtd * rolo)} m de tela` : `Rolo de ${rolo} m`)
  : comp !== undefined ? (alt && comp ? `${num(alt * comp, 1)} m² de tela` : 'Altura e comprimento sob medida') : qtd ? `${qtd} ${qtd > 1 ? 'postes' : 'poste'} no pedido` : 'Não sabe quantos? A conta está mais abaixo.';
// Pedido com vários produtos: cada item vira uma linha numerada.
export function linhaPronto(nome, { alt, comp, fio, qtd, rolo }) {
  if (comp !== undefined) return `${nome}: ${alt || comp ? `${alt ? `altura ${metros(alt)}` : 'altura a informar'}, ${comp ? `${num(comp)} m de comprimento` : 'comprimento a informar'}` : 'altura e comprimento a informar'}`;
  if (rolo) return `${nome} fio ${fio}, ${metros(alt)} de altura: ${qtd ? `${qtd} ${qtd > 1 ? 'rolos' : 'rolo'} de ${rolo} m` : 'rolos a informar'}`;
  return `${nome}: ${qtd ? `${qtd} ${qtd > 1 ? 'postes' : 'poste'}` : 'quantidade a informar'}`;
}
export const pedidoJunto = itens => ['Olá, Telasman! Vim pelo site e quero cotar:', '', ...itens.map((t, i) => `${i + 1}. ${t}`), '', 'Qual o preço e o prazo?'].join('\n');
