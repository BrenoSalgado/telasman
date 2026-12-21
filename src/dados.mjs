// TUDO QUE MUDA NA EMPRESA FICA AQUI. Depois de editar: npm run build
export const empresa = {
  nome: 'Telasman',
  nomeCompleto: 'Fábrica de Telas Telasman',
  desde: 2013,                               // ano do registro da empresa: aparece na logomarca e na história
  fundador: 'Manoel de Carvalho Resende',
  site: 'https://www.telasman.com.br',      // domínio final, sem barra no fim
  whatsapp: '5534988247577',                 // recebe todos os pedidos de orçamento
  whatsappTexto: '(34) 98824-7577',
  telefone: '+5534991723331',                // só para ligação: já está na placa e no Google
  telefoneTexto: '(34) 99172-3331',
  email: 'telasmanfabrica@gmail.com',
  rua: 'Rua Tambu, 100',
  bairro: 'Beatriz',
  cidade: 'Araguari',
  uf: 'MG',
  cep: '38446-384',
  lat: -18.6737109, lng: -48.1767747,
  horario: 'Segunda a sexta, das 8h às 17h',
  abre: '08:00', fecha: '17:00',
  mapa: 'https://www.google.com/maps/search/?api=1&query=F%C3%A1brica%20de%20Telas%20Telasman%20Araguari%20MG',
  facebook: ['https://www.facebook.com/TELASPOSTES', 'https://www.facebook.com/fabricatelasman/'],
  googleVerificacao: '',                     // código do Google Search Console
};

export const fios = [
  { id: 'indicar', nome: 'Me indiquem', mm: 2.1 },
  { id: '18', nome: '18 (1,24 mm)', mm: 1.24 },
  { id: '16', nome: '16 (1,65 mm)', mm: 1.65 },
  { id: '14', nome: '14 (2,10 mm)', mm: 2.1 },
  { id: '12', nome: '12 (2,77 mm)', mm: 2.77 },
  { id: '10', nome: '10 (3,40 mm)', mm: 3.4 },
  { id: '8', nome: '8 (4,19 mm)', mm: 4.19 },
  { id: 'outro', nome: 'Outra espessura', mm: 2.5 },
];

// uso -> sugestão inicial do montador
export const usos = { // malha e arame indicados pela Telasman
  terreno:    { nome: 'Terreno',                url: '/cerca-para-terreno/',                malha: 8, fio: '12', altura: 1.8, obj: 'bola' },
  galinheiro: { nome: 'Galinheiro',             url: '/tela-para-galinheiro/',              malha: 4, fio: '16', altura: 1.8, obj: 'galinha' },
  canil:      { nome: 'Canil',                  url: '/tela-para-canil/',                   malha: 8, fio: '12', altura: 1.8, obj: 'cachorro' },
  sitio:      { nome: 'Sítio ou fazenda',       url: '/cerca-para-sitio-e-fazenda/',        malha: 8, fio: '12', altura: 1.5, obj: 'bola' },
  empresa:    { nome: 'Empresa ou galpão',      url: '/cerca-para-empresa-e-galpao/',       malha: 8, fio: '12', altura: 2,   obj: 'bola' },
  quadra:     { nome: 'Quadra de futebol',      url: '/tela-para-quadra/',                  malha: 8, fio: '12', altura: 4,   obj: 'bola' },
  beach:      { nome: 'Quadra de beach tennis', url: '/tela-para-quadra-de-beach-tennis/',  malha: 5, fio: '14', altura: 5,   obj: 'raquete' },
};

// distância por estrada a partir de Araguari (OpenStreetMap), coordenadas do IBGE
export const cidades = [
  { nome: 'Uberlândia', uf: 'MG', km: 38, min: 38, lat: -18.9141, lng: -48.2749, url: '/telas-em-uberlandia/' },
  { nome: 'Catalão', uf: 'GO', km: 78, min: 63, lat: -18.1656, lng: -47.944, url: '/telas-em-catalao/' },
  { nome: 'Tupaciguara', uf: 'MG', km: 68, min: 68, lat: -18.5866, lng: -48.6985, url: '/telas-em-tupaciguara/' },
  { nome: 'Monte Carmelo', uf: 'MG', km: 107, min: 100, lat: -18.7302, lng: -47.4912, url: '/telas-em-monte-carmelo/' },
  { nome: 'Anhanguera', uf: 'GO', km: 44, lat: -18.3339, lng: -48.2204 },
  { nome: 'Cascalho Rico', uf: 'MG', km: 50, lat: -18.5772, lng: -47.8716 },
  { nome: 'Indianópolis', uf: 'MG', km: 60, lat: -19.0341, lng: -47.9155 },
  { nome: 'Cumari', uf: 'GO', km: 68, lat: -18.2644, lng: -48.1511 },
  { nome: 'Estrela do Sul', uf: 'MG', km: 71, lat: -18.7399, lng: -47.6956 },
  { nome: 'Corumbaíba', uf: 'GO', km: 85, lat: -18.1415, lng: -48.5626 },
  { nome: 'Romaria', uf: 'MG', km: 88, lat: -18.8838, lng: -47.5782 },
  { nome: 'Monte Alegre de Minas', uf: 'MG', km: 103, lat: -18.869, lng: -48.881 },
];

// Vídeos do canal do dono no YouTube. Só carregam quando a pessoa toca para assistir.
export const videos = {
  fabrica: { id: 'sGbiWYVoM8c', img: 'video-fabrica-telasman', nome: 'A fábrica de telas Telasman por dentro', legenda: 'Manoel de Carvalho Resende, fundador da Telasman, na máquina de tela. Vídeo de 27 segundos.', alt: 'Manoel de Carvalho Resende, fundador da Telasman, ao lado da máquina de tela no galpão da fábrica', desc: 'A fachada, o galpão e o fundador, Manoel de Carvalho Resende, na máquina de tela de alambrado da Telasman, em Araguari, MG.', data: '2026-12-20T11:34:09-08:00', dura: 'PT27S' },
  maquina: { id: 'c7N1OphMG8U', img: 'video-maquina-de-tela', nome: 'Máquina de fazer tela de alambrado da Telasman', legenda: 'A máquina trançando a tela. Vídeo de 1 minuto.', alt: 'Tela de alambrado saindo da máquina na fábrica da Telasman', desc: 'O arame entra em rolo e sai trançado em tela de alambrado na máquina da Telasman, em Araguari, MG.', data: '2026-12-20T12:05:47-08:00', dura: 'PT1M' },
};
