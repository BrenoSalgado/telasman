// Produtos prontos para cotar, com as medidas que o dono passou em 20/12/2026. Sem preço: tudo vai para cotação no WhatsApp.
// Para trocar uma foto: ponha o arquivo novo em src/img com o mesmo nome. Sem "img", o cartão mostra o desenho da malha.
const ilustra = 'Foto ilustrativa';
export const prontos = [
  { id: 'alambrado-8', tipo: 'alambrado', url: '/tela-de-alambrado/', malha: 8, mm: 2.77, nome: 'Alambrado malha 8', pedido: 'Alambrado malha 8, fio 12', linha: 'Fio 12, arame de 2,77 mm', uso: 'Terreno, canil, empresa, sítio e quadra de futebol', img: ['rolo-alambrado-malha-8', 'Rolos de tela de alambrado da Telasman carregados no caminhão'] },
  { id: 'alambrado-5', tipo: 'alambrado', url: '/tela-de-alambrado/', malha: 5, mm: 2.1, nome: 'Alambrado malha 5', pedido: 'Alambrado malha 5, fio 14', linha: 'Fio 14, arame de 2,10 mm', uso: 'Beach tennis, galinheiro e cão pequeno', img: ['rolo-alambrado-malha-5', 'Rolos de tela de alambrado no pátio da Telasman'] },
  { id: 'alambrado-2', tipo: 'alambrado', url: '/tela-de-alambrado/', malha: 2, mm: 1.24, nome: 'Alambrado malha 2', pedido: 'Alambrado malha 2, fio 18', linha: 'Fio 18, arame de 1,24 mm', uso: 'Pintinho, codorna e viveiro' },
  { id: 'mangueirao', tipo: 'rolo', url: '/tela-para-mangueirao/', rolo: 50, alturas: [0.8, 1, 1.2, 1.5, 1.8], fios: ['18', '16'], nome: 'Tela mangueirão', pedido: 'Tela mangueirão', linha: 'Rolo de 50 m', uso: 'Porco, cabrito e outras criações', img: ['produto-mangueirao', 'Tela de furo em seis lados contra o céu', ilustra] },
  { id: 'poste-alambrado', tipo: 'poste', url: '/postes-de-concreto-para-cerca/', nome: 'Poste para alambrado', pedido: 'Poste para alambrado, 9,5 x 9,5 cm, 3 m', linha: '9,5 x 9,5 cm, 3 m de comprimento', uso: 'Vai no meio da cerca e segura a tela', img: ['poste-para-alambrado', 'Pilha de postes de concreto para alambrado no pátio da Telasman'] },
  { id: 'poste-esticador', tipo: 'poste', url: '/postes-de-concreto-para-cerca/', nome: 'Poste esticador', pedido: 'Poste esticador, 12 x 12 cm, 3 m', linha: '12 x 12 cm, 3 m de comprimento', uso: 'Vai nos cantos, nas pontas e ao lado do portão', img: ['poste-esticador', 'Poste de concreto no canto de uma cerca de alambrado'] },
  { id: 'poste-escora', tipo: 'poste', url: '/postes-de-concreto-para-cerca/', nome: 'Poste escora', pedido: 'Poste escora, 9 x 9 cm, 2 m', linha: '9 x 9 cm, 2 m de comprimento', uso: 'Apoia o esticador, na diagonal', img: ['poste-escora', 'Escora de concreto apoiando o poste do canto, atrás da tela'] },
];

// Quais produtos aparecem em cada página. Sem "ids", aparecem todos.
const postes = ['poste-alambrado', 'poste-esticador', 'poste-escora'], cerca = ['alambrado-8', ...postes];
const padrao = 'Junte a tela e os postes e mande uma mensagem só. Para outra malha ou outro arame, monte o pedido mais abaixo.';
const cidade = nome => ({ tit: 'Telas e postes para ' + nome, txt: 'Preencha a medida e peça a cotação. Na conversa, diga se quer retirar na fábrica ou receber.' });
export const vitrines = {
  '/tela-de-alambrado/': { tit: 'Alambrado em três malhas', txt: 'Altura e comprimento sob medida. Para outra malha ou outro arame, monte o pedido mais abaixo.', ids: ['alambrado-8', 'alambrado-5', 'alambrado-2'] },
  '/tela-para-mangueirao/': { tit: 'Escolha a altura, o fio e os rolos', txt: 'Junte os postes ao pedido e mande tudo em uma mensagem só.', ids: ['mangueirao', ...postes] },
  '/postes-de-concreto-para-cerca/': { tit: 'Três postes, três medidas', txt: 'Diga quantos precisa de cada um. Se não souber, o montador mais abaixo faz a conta.', ids: postes },
  '/cerca-de-alambrado/': { tit: 'O que vai na cerca', txt: padrao, ids: cerca },
  '/cerca-para-terreno/': { tit: 'Tela e postes para terreno', txt: padrao, ids: cerca },
  '/cerca-para-empresa-e-galpao/': { tit: 'Tela e postes para empresa e galpão', txt: padrao, ids: cerca },
  '/cerca-para-sitio-e-fazenda/': { tit: 'Telas e postes para o sítio', txt: padrao, ids: ['alambrado-8', 'mangueirao', ...postes, 'alambrado-5', 'alambrado-2'] },
  '/tela-para-galinheiro/': { tit: 'Telas para galinheiro', txt: 'Malha 5 para ave adulta e malha 2 para pintinho. Para malha 4 com arame 16, monte o pedido mais abaixo.', ids: ['alambrado-5', 'alambrado-2', 'poste-alambrado'] },
  '/tela-para-canil/': { tit: 'Telas para canil', txt: 'Malha 8 para cão médio e grande, malha 5 para filhote e raça pequena.', ids: ['alambrado-8', 'alambrado-5', 'poste-alambrado'] },
  '/telas-em-araguari/': cidade('Araguari'), '/telas-em-uberlandia/': cidade('Uberlândia'), '/telas-em-catalao/': cidade('Catalão'), '/telas-em-tupaciguara/': cidade('Tupaciguara'), '/telas-em-monte-carmelo/': cidade('Monte Carmelo'),
};
