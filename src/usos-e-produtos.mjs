const ilustra = 'Foto ilustrativa';
export const produtos = [
{ url: '/tela-de-alambrado/', nome: 'Tela de alambrado', tipo: 'produto', uso: 'terreno', pedido: 'tela de alambrado',
  titulo: 'Tela de alambrado sob medida em Araguari MG | Telasman',
  desc: 'Tela de alambrado de fábrica: malha 2 a 10, qualquer espessura de arame, na altura, comprimento e quantidade que você precisar. Peça pelo WhatsApp.',
  h1: 'Tela de alambrado na medida do seu pedido', intro: 'Você escolhe a malha, o arame, a altura e o comprimento. A fábrica produz nessa medida, em qualquer quantidade.',
  img: ['tela-de-alambrado-em-rolo', 'Rolo de tela de alambrado galvanizada da Telasman, visto de perto'],
  specs: [['Malha 2 a 10', 'Tamanho do furo', 'Malha menor fecha mais e gasta mais arame. Malha maior deixa a cerca leve e mais em conta.'], ['Qualquer arame', 'Espessura', 'Arame 16 para galinheiro, 12 para terreno, canil, quadra e empresa.'], ['Sob medida', 'Altura e comprimento', 'Sem medida fixa e sem quantidade mínima.']],
  texto: `<h2>O que é tela de alambrado</h2><p>É a tela de arame em losango, também chamada de tela losango ou simplesmente alambrado. Cada arame é dobrado em zigue-zague e enlaçado no vizinho. Por isso ela acompanha desnível, aceita emenda e pode ser esticada de novo se um dia afrouxar.</p>
<h2>Três escolhas definem o preço</h2><h3>Malha</h3><p>Com o mesmo arame, uma tela de malha 5 leva cerca do dobro do arame de uma malha 10. Feche a malha só até onde o uso pede.</p><h3>Arame</h3><p>A espessura é o que segura empurrão, bola e bicho. Na numeração BWG, número menor é arame mais grosso: o 12 é mais forte que o 14. Veja a <a href="/guias/espessura-do-arame-bwg/">tabela de espessuras</a>.</p><h3>Altura</h3><p>O preço acompanha a área. Uma cerca de 2 m gasta um terço a mais de tela do que uma de 1,50 m no mesmo comprimento.</p>
<h2>O que mais a cerca leva</h2><p>Além da tela, conte com <a href="/postes-de-concreto-para-cerca/">postes</a>, arame liso para esticar e, se tiver passagem, <a href="/portao-para-cerca/">portão</a>. O montador abaixo estima tudo a partir do comprimento.</p>`,
  lado: ['Antes de pedir', ['Para que vai servir a tela', 'Altura da cerca', 'Comprimento total, em metros', 'Cidade']],
  faq: [['Tela de alambrado enferruja?', 'O arame galvanizado tem uma camada de zinco que protege o aço. O que costuma encurtar a vida da tela é contato com terra molhada, corte sem proteção e tela frouxa raspando no poste.'], ['Dá para emendar com a tela que eu já tenho?', 'Dá, se a malha for a mesma. Mande no WhatsApp uma foto com uma régua ou trena encostada no furo para a fábrica conferir.'], ['Vocês vendem só um pedaço?', 'Vendemos qualquer quantidade.']],
  ver: ['/guias/qual-malha-escolher/', '/cerca-de-alambrado/', '/usos/'] },

{ url: '/tela-para-mangueirao/', nome: 'Tela mangueirão', tipo: 'produto', uso: 'sitio', pedido: 'tela mangueirão',
  titulo: 'Tela para mangueirão em Araguari MG, rolo de 50 m | Telasman',
  desc: 'Tela mangueirão em rolo de 50 m, fio 16 ou 18, nas alturas de 0,80 a 1,80 m. Para porco, cabrito e criação. Peça a cotação no WhatsApp.',
  h1: 'Tela mangueirão em rolo de 50 m', intro: 'São cinco alturas e dois fios. Escolha o seu e a cotação sai pronta no WhatsApp.',
  img: ['produto-mangueirao', 'Tela de furo em seis lados contra o céu', ilustra],
  mont: ['Prefere alambrado? Monte aqui', 'O alambrado sai na altura e no comprimento que você pedir. Para sítio, a indicação é malha 8 com arame 12.'],
  specs: [['0,80 a 1,80 m', 'Altura', 'Escolha entre 0,80, 1,00, 1,20, 1,50 e 1,80 m.'], ['Fio 16 ou 18', 'Espessura', 'O 16 tem 1,65 mm e o 18 tem 1,24 mm.'], ['50 m', 'Comprimento', 'É o tamanho de cada rolo.']],
  texto: `<h2>Qual altura escolher</h2><div class="rol"><table><thead><tr><th>Altura</th><th>Para</th></tr></thead><tbody><tr><td>0,80 m</td><td>Leitão e divisória baixa</td></tr><tr><td>1,00 e 1,20 m</td><td>Porco adulto</td></tr><tr><td>1,50 m</td><td>Cabrito e ovelha</td></tr><tr><td>1,80 m</td><td>Cercado que também precisa barrar cachorro</td></tr></tbody></table></div><p>É uma orientação. O tamanho e o gênio do animal mandam mais que a tabela. Para cabrito e ovelha, confirme com a fábrica se o furo serve, porque eles passam a cabeça e podem ficar presos.</p>
<h2>Fio 16 ou fio 18?</h2><p>No arame, número menor é mais grosso. O fio 16 tem cerca de 77% mais aço que o 18 no mesmo comprimento. Escolha o 16 para porco adulto e cerca que leva encosto. O 18 pesa menos e serve para leitão, divisória e criação pequena.</p>
<h2>Porco força por baixo</h2><p>Ele fuça e levanta a tela. Passe uma fiada de arame bem esticada rente ao chão e prenda em todos os postes, ou enterre uns 20 cm de tela. Ponha mais uma fiada no meio e outra em cima.</p>
<h2>Quantos rolos pedir</h2><p>Some os lados que vai fechar, tire a porteira e divida por 50. Um cercado com 120 m de volta pede três rolos: dois dão 100 m, e o terceiro cobre o que falta. A sobra serve para divisória ou remendo.</p>`,
  lado: ['Diga no pedido', ['Altura da tela', 'Fio 16 ou 18', 'Quantos rolos', 'Qual animal vai ficar dentro']],
  faq: [['Qual a diferença para o alambrado?', 'O alambrado é trançado em losango e sai em qualquer altura e comprimento. A tela mangueirão é mais leve e vem em rolo de 50 m, com cinco alturas. Veja o <a href="/guias/alambrado-ou-mangueirao/">guia que compara as duas</a>.'], ['Serve para galinheiro?', 'Serve para ave adulta. Pintinho passa pelo furo: para ele, peça alambrado malha 2.'], ['Posso comprar menos de 50 m?', 'Pergunte na conversa. Se quiser metragem exata, o alambrado é feito no comprimento que você pedir.']],
  ver: ['/cerca-para-sitio-e-fazenda/', '/guias/alambrado-ou-mangueirao/', '/postes-de-concreto-para-cerca/'] },

{ url: '/postes-de-concreto-para-cerca/', nome: 'Postes de concreto', tipo: 'produto', uso: 'terreno', extra: 'Postes de concreto', pedido: 'postes de concreto para cerca',
  titulo: 'Postes de concreto para cerca em Araguari MG | Telasman',
  desc: 'Poste de concreto para alambrado de 3 m, esticador de 12 x 12 cm e escora de 2 m, em Araguari. Diga quantos precisa e cote no WhatsApp.',
  h1: 'Postes de concreto para cerca e alambrado', intro: 'Poste para alambrado, esticador e escora. Diga quantos precisa de cada um e peça a cotação.',
  img: ['cerca-com-poste-de-concreto', 'Cerca de alambrado com poste de concreto no canto e escora na diagonal'],
  mont: ['Não sabe quantos postes? Faça a conta', 'Preencha os metros da cerca. O montador estima os postes e já escreve o pedido.'],
  specs: [['9,5 x 9,5 cm', 'Poste para alambrado, 3 m', 'Vai no meio do trecho e segura a tela.'], ['12 x 12 cm', 'Poste esticador, 3 m', 'Mais grosso. Vai nos cantos, nas pontas e ao lado do portão.'], ['9 x 9 cm', 'Poste escora, 2 m', 'Apoia o esticador na diagonal.']],
  texto: `<h2>Cada poste tem uma função</h2><p>O <strong>poste para alambrado</strong> fica no meio do trecho e mantém a tela em pé. O <strong>esticador</strong> aguenta a força da tela esticada. A <strong>escora</strong> impede que o esticador incline: no canto vão duas, uma para cada lado.</p>
<h2>Que altura de cerca cabe em um poste de 3 m</h2><p>Enterre de 50 a 60 cm. Sobram de 2,40 a 2,50 m acima do chão, o que atende cerca de 1,50, 1,80 e 2 m. Em terra fofa ou aterro, enterre mais e firme com concreto. Para cerca mais alta, fale com a fábrica antes.</p>
<h2>Quantos postes eu preciso?</h2><p>Num trecho reto, divida o comprimento por 2,5 e some um. São 40 m? Dá 17 postes: 14 de alambrado e 3 esticadores, um em cada ponta e um no meio. Canto e portão mudam a conta. No montador abaixo, some os lados para chegar mais perto do número final.</p>`,
  lado: ['Diga no pedido', ['Altura da cerca pronta', 'Comprimento de cada lado', 'Quantos cantos e portões', 'Se vai pôr arame farpado em cima']],
  faq: [['Posso pedir só os postes?', 'Pode. Escolha o poste, diga quantos e toque em “Cotar”. Para levar mais de um tipo, use “Juntar ao pedido” e mande tudo em uma mensagem.'], ['Vocês fazem poste em outra medida?', 'As medidas são as três desta página. Se precisar de outra, pergunte na conversa.'], ['Preciso concretar o buraco?', 'Nos cantos, nas pontas e ao lado do portão, é o recomendado, porque ali a tela puxa. Nos postes do meio, terra bem socada costuma resolver em solo firme.']],
  ver: ['/guias/distancia-entre-postes/', '/guias/como-calcular-material/', '/tela-de-alambrado/'] },

{ url: '/portao-para-cerca/', nome: 'Portões', tipo: 'produto', uso: 'terreno', portoes: 1, pedido: 'portão para cerca',
  titulo: 'Portão para cerca e alambrado em Araguari MG | Telasman',
  desc: 'Portão sob medida para cerca de tela, sítio, quadra e terreno. Saiba como medir o vão e peça o orçamento no WhatsApp da fábrica, em Araguari.',
  h1: 'Portão sob medida para a sua cerca', intro: 'Feito na largura do vão e na altura da tela, para a cerca e o portão terminarem na mesma linha.',
  img: ['portao-de-tela', 'Portão de tela de duas folhas em uma cerca de alambrado', ilustra],
  specs: [['1 m', 'Para passar a pé', 'Largura confortável para gente, carrinho de mão e bicicleta.'], ['3 m', 'Para passar carro', 'Dá folga para entrar sem raspar. Em rua estreita, deixe mais.'], ['4 m ou mais', 'Para caminhão e trator', 'Meça o implemento mais largo e some 50 cm de cada lado.']],
  texto: `<h2>Como medir o vão</h2><ol><li>Meça a largura entre os dois postes em três alturas: embaixo, no meio e em cima. Use a menor.</li><li>Meça a altura do chão até o topo da tela.</li><li>Veja se o chão tem caída. Se tiver, anote quantos centímetros de um lado para o outro.</li><li>Confira para que lado o portão pode abrir sem bater em carro, muro ou planta.</li></ol>
<h2>O poste do portão trabalha mais</h2><p>Ele segura o peso do portão e ainda o puxão da tela. Use esticador com escora dos dois lados e concrete a base. Portão que arrasta no chão, na maioria das vezes, é poste que cedeu.</p>
<h2>Peça junto com a cerca</h2><p>Assim a tela já desconta o vão e os postes saem na conta certa. No montador abaixo, escolha quantos portões e a largura de cada um.</p>`,
  lado: ['Mande no WhatsApp', ['Largura e altura do vão', 'Foto do lugar, de frente', 'O que precisa passar: pessoa, carro, caminhão', 'Para que lado abre']],
  faq: [['Vocês fazem só o portão, sem a tela?', 'Escreva isso na observação do pedido, com a largura e a altura do vão, e a fábrica responde.'], ['O portão pode ter a mesma malha da cerca?', 'Sim, e é o que deixa o conjunto com uma cara só. Informe a malha da cerca que você já tem.'], ['Já tenho os postes no lugar. Dá para fazer?', 'Dá. Meça o vão em três alturas e mande a menor medida com uma foto.']],
  ver: ['/cerca-de-alambrado/', '/postes-de-concreto-para-cerca/', '/cerca-para-sitio-e-fazenda/'] },

{ url: '/cerca-de-alambrado/', nome: 'Cerca completa', tipo: 'produto', uso: 'terreno', extra: 'Postes de concreto', pedido: 'cerca de alambrado completa',
  titulo: 'Cerca de alambrado completa: tela, postes e portão | Telasman',
  desc: 'Tela, postes de concreto, arame e portão no mesmo pedido. Informe quantos metros vai cercar e veja a lista de material da cerca.',
  h1: 'A cerca inteira em um pedido só', intro: 'Tela, postes de concreto, arame para esticar e portão, calculados pelos metros que você vai fechar.',
  img: ['cerca-com-poste-de-concreto', 'Cerca de alambrado nova com postes de concreto e escora'],
  specs: [['Tela', 'Fecha a área', 'Malha 2 a 10, no arame e na altura que você escolher.'], ['Postes', 'Seguram tudo', 'De concreto, a cada 2,5 m, com reforço nos cantos.'], ['Portão', 'Dá passagem', 'Na largura do vão e na altura da tela.']],
  texto: `<h2>A ordem certa da montagem</h2><ol><li>Marque o terreno com linha e estaca, e confira a divisa antes de furar.</li><li>Ponha primeiro os esticadores dos cantos e do portão, com escora.</li><li>Alinhe os postes do meio pela linha, a cada 2,5 m.</li><li>Passe as fiadas de arame liso e estique.</li><li>Desenrole a tela, prenda em uma ponta, estique e amarre nas fiadas e nos postes.</li><li>Deixe o portão por último, com a cerca já firme.</li></ol>
<h2>Onde a cerca costuma falhar</h2><p>Quase sempre no canto. Sem escora, o poste inclina, o arame afrouxa e a tela abre barriga no trecho todo. Se for economizar, não economize ali.</p>
<h2>Alambrado ou muro?</h2><p>O alambrado sobe mais rápido, deixa passar vento e luz e pode ser desmontado depois. O muro tira a visão de quem está fora. Muita gente combina os dois: mureta embaixo e tela em cima.</p>`,
  lado: ['A fábrica precisa saber', ['Total de metros a cercar', 'Altura da cerca', 'Quantos portões, e de que largura', 'Se o terreno tem desnível']],
  faq: [['Vocês instalam a cerca?', 'Marque “Instalação” no pedido e informe a cidade. A fábrica responde se atende o local.'], ['Posso comprar o material e montar por conta?', 'Pode. O montador diz quantos postes, esticadores e escoras levar, e o pedido já sai com essa lista.'], ['O terreno é inclinado. Muda alguma coisa?', 'A tela em losango acompanha desnível suave. Em rampa forte, a cerca sobe em degraus e gasta mais. Mande uma foto.']],
  ver: ['/guias/como-calcular-material/', '/tela-de-alambrado/', '/portao-para-cerca/'] },
];

export const paginasUso = [
{ url: '/cerca-para-terreno/', nome: 'Terreno', tipo: 'uso', uso: 'terreno', pedido: 'tela para cercar terreno',
  titulo: 'Tela para cercar terreno e lote em Araguari | Telasman',
  desc: 'Tela para cercar terreno e lote: malha 8, arame 12, na altura e na metragem que você precisa. Peça a cotação no WhatsApp da fábrica.',
  h1: 'Tela para cercar terreno e lote', intro: 'Some os metros que faltam fechar, escolha a altura e mande. A fábrica confere e responde com o preço.',
  img: ['cerca-para-terreno', 'Tela de alambrado em volta de um terreno com construção', ilustra],
  specs: [['Malha 8', 'Furo', 'Fecha a área toda sem pesar no arame.'], ['Arame 12', 'Espessura', 'São 2,77 mm. Aguenta encosto e não amassa fácil.'], ['1,80 a 2 m', 'Altura', 'Abaixo de 1,50 m a cerca marca a divisa, mas não segura ninguém.']],
  texto: `<h2>Quanto vai em um lote de 12 por 30 m</h2>{{LOTE}}
<h2>Antes de furar o primeiro buraco</h2><p>Confira os marcos do lote na matrícula ou com o loteamento. Se for dividir a cerca com o vizinho, combine antes o alinhamento e a conta. Em condomínio, veja se a regra interna limita altura ou tipo de fechamento na frente.</p>
<h2>Como medir um terreno torto</h2><p>Não precisa saber a área nem o formato. Ande pela linha onde a cerca vai passar, meça cada pedaço reto e some tudo. Desconte os lados que já têm muro. É esse total, em metros, que você coloca no pedido.</p>`,
  lado: ['Meça e mande', ['Total de metros a cercar', 'Altura da cerca', 'Largura do portão, se tiver', 'Uma foto do terreno']],
  faq: [['Já tenho muro em dois lados. Como calculo?', 'Meça e some só os lados que faltam fechar.'], ['Tela é mais barata que muro?', 'Em geral sai mais em conta e fica pronta antes. Para comparar, peça o preço da tela pela mesma metragem que cotou o muro.'], ['Dá para pôr planta na cerca?', 'Dá. A trepadeira fecha a visão, mas pesa e segura umidade. Nesse caso, peça arame mais grosso e firme bem os postes.']],
  ver: ['/cerca-de-alambrado/', '/portao-para-cerca/', '/guias/como-calcular-material/'] },

{ url: '/tela-para-galinheiro/', nome: 'Galinheiro', tipo: 'uso', uso: 'galinheiro', pedido: 'tela para galinheiro',
  titulo: 'Tela para galinheiro sob medida em Araguari MG | Telasman',
  desc: 'Tela para galinheiro em malha 4 ou 5 e arame 16, ou mais fechada para pintinho. Altura e metragem sob medida, direto da fábrica em Araguari.',
  h1: 'Tela para galinheiro na malha certa para as suas aves', intro: 'Malha 4 ou 5 para ave adulta, mais fechada para pintinho, sempre na altura e na metragem do seu cercado.',
  img: ['tela-para-galinheiro', 'Galinha carijó batendo as asas em um galinheiro', ilustra],
  specs: [['Malha 4 ou 5', 'Furo', 'Serve para ave adulta. Para pintinho, peça malha 2 ou 3.'], ['Arame 16', 'Espessura', 'Ave não força a tela. Se tem cachorro por perto, vale engrossar.'], ['1,80 m', 'Altura', 'Segura a maioria das aves e deixa você entrar em pé.']],
  texto: `<h2>Escolha pelo menor bicho</h2><p>O furo tem que ser menor que a cabeça da menor ave que vai ficar ali. Se você cria pintinho solto com as adultas, use malha 2 ou 3 pelo menos na parte de baixo. Um jeito de economizar é fechar mais só os primeiros 60 cm e usar malha 5 dali para cima.</p>
<h2>Proteja contra o que vem de fora</h2><p>Gambá, cachorro e lagarto entram por baixo. Enterre de 20 a 30 cm de tela ou faça uma mureta baixa em volta. Contra gavião, cubra por cima.</p>
<h2>Quanta tela comprar</h2><p>Some os lados e desconte a porta. Um galinheiro de 4 por 6 m tem 20 m de volta. Com porta de 1 m, são 19 m de tela, mais uma folga pequena para amarrar. Se vai cobrir, some a área de cima, que nesse caso é de 24 m².</p>`,
  lado: ['Para pedir certo', ['Cria pintinho ou só ave adulta', 'Total de metros em volta', 'Altura', 'Se vai cobrir por cima']],
  faq: [['Qual a malha para pintinho?', 'Malha 2 é a mais segura para pintinho novo. A partir da malha 4, ele passa ou fica preso.'], ['Galinha pula cerca de 1,50 m?', 'Raça pesada raramente. Raça leve e galinha caipira nova podem passar. Com 1,80 m o risco cai bastante, e aparar a ponta das penas de uma asa ajuda.'], ['Serve para codorna, pato e peru?', 'Serve. Para codorna, use a malha 2. Pato e peru ficam bem com malha 5.']],
  ver: ['/tela-para-canil/', '/guias/qual-malha-escolher/', '/cerca-para-sitio-e-fazenda/'] },

{ url: '/tela-para-canil/', nome: 'Canil', tipo: 'uso', uso: 'canil', pedido: 'tela para canil',
  titulo: 'Tela para canil reforçada, malha 8 arame 12 | Telasman',
  desc: 'Tela para canil em malha 8 e arame 12, que aguenta cachorro empurrando e mordendo. Altura e metragem sob medida, da fábrica em Araguari.',
  h1: 'Tela para canil que aguenta cachorro de verdade', intro: 'Cachorro empurra, morde e cava. Para ele, o que conta é arame grosso e tela bem presa embaixo.',
  img: ['tela-para-canil', 'Cachorro atrás de uma tela de alambrado', ilustra],
  specs: [['Malha 8', 'Furo', 'Boa para cão médio e grande. Para filhote ou raça pequena, feche para 4 ou 5.'], ['Arame 12', 'Espessura', 'São 2,77 mm. É o que segura mordida e empurrão.'], ['1,80 a 2,20 m', 'Altura', 'Cão atlético salta 1,50 m com facilidade.']],
  texto: `<h2>Arame vem antes da altura</h2><p>Cachorro que quer sair testa a tela no mesmo ponto, todo dia. Arame fino amassa, abre e ainda pode machucar. Por isso a nossa indicação começa no arame 12. Com ele, dá para abrir a malha para 8 sem perder força, e a tela não fica pesada nem cara demais.</p>
<h2>Quando fechar a malha</h2><p>Filhote e raça pequena passam a cabeça em furo grande. Se tiver algum no canil, peça malha 4 ou 5, ou feche só a parte de baixo. Na dúvida, diga a raça no pedido.</p>
<h2>Feche por baixo</h2><p>O melhor é a tela descer até um piso ou uma mureta de 30 a 40 cm. Em chão de terra, enterre 30 cm de tela ou passe uma fiada de arame rente ao solo, bem esticada e presa em todos os postes.</p>`,
  lado: ['Conte para a fábrica', ['Porte ou raça do cão', 'Total de metros em volta', 'Se o piso é de terra ou cimento', 'Largura do portão']],
  faq: [['Cachorro consegue morder e abrir a tela?', 'Arame fino, sim. Com arame 12 é bem difícil, desde que a tela esteja esticada.'], ['Precisa cobrir o canil?', 'Só se o cão escala. Uma alternativa é a ponta da cerca inclinada para dentro.'], ['Serve para gatil?', 'Para gato, peça malha 4 ou 5 e cubra em cima, porque ele sobe pela tela.']],
  ver: ['/portao-para-cerca/', '/tela-para-galinheiro/', '/guias/espessura-do-arame-bwg/'] },

{ url: '/tela-para-quadra/', nome: 'Quadra de futebol', tipo: 'uso', uso: 'quadra', pedido: 'tela para quadra de futebol',
  titulo: 'Tela para quadra de futebol e society sob medida | Telasman',
  desc: 'Tela para quadra de futebol, society e escolinha: malha 8, arame 12 e altura sob medida. Fábrica em Araguari, a 38 km de Uberlândia.',
  h1: 'Tela para quadra de futebol que segura o chute', intro: 'Malha 8 com arame 12 segura a bola e aguenta pancada. A altura depende do que existe atrás do gol.',
  img: ['tela-para-quadra', 'Quadra de futebol cercada com tela alta', ilustra],
  specs: [['Malha 8', 'Furo', 'A bola de futebol tem cerca de 22 cm, então não passa nem prende.'], ['Arame 12', 'Espessura', 'Aguenta bolada. Atrás do gol, dá para engrossar mais.'], ['4 a 6 m', 'Altura no fundo', 'Nas laterais, de 3 a 4 m costuma bastar.']],
  texto: `<h2>Fundo e lateral não são iguais</h2><p>A maior parte das bolas fortes vai para trás do gol. Faz sentido gastar mais ali, com tela mais alta, e baixar nas laterais. Se a quadra faz divisa com vizinho ou rua, suba as laterais também.</p>
<h2>Vento pesa em tela alta</h2><p>Quanto mais alta a cerca, maior o esforço na estrutura. Acima de 3 m, o comum é usar tubo de aço com base calculada para o local. Peça a tela para a fábrica e confira a estrutura com quem vai montar.</p>
<h2>Quanto de tela vai em uma quadra</h2><p>Uma quadra de 18 por 30 m tem 96 m de volta. Com 4 m de altura em toda ela, são 384 m² de tela, sem contar a folga. Se as laterais baixarem para 3 m, o total cai para 324 m².</p>`,
  lado: ['Tenha em mãos', ['Metros de tela no fundo e nas laterais', 'Altura de cada parte', 'Se já existe estrutura montada', 'Cidade da quadra']],
  faq: [['Dá para trocar só a tela e manter os tubos?', 'Dá. Meça a altura e o comprimento de cada painel e mande no WhatsApp.'], ['A mesma tela serve para vôlei e basquete?', 'Serve. As duas bolas são maiores que o furo da malha 8.'], ['E para beach tennis?', 'Não. A bola é pequena e passa. Para beach tennis, a indicação é malha 5, arame 14 e 5 m de altura.']],
  ver: ['/tela-para-quadra-de-beach-tennis/', '/telas-em-uberlandia/', '/guias/espessura-do-arame-bwg/'] },

{ url: '/tela-para-quadra-de-beach-tennis/', nome: 'Quadra de beach tennis', tipo: 'uso', uso: 'beach', pedido: 'tela para quadra de beach tennis',
  titulo: 'Tela para quadra de beach tennis, malha 5 | Telasman',
  desc: 'Tela para quadra de beach tennis em malha 5 e arame 14, com 5 m de altura ou na medida da sua arena. Direto da fábrica em Araguari, MG.',
  h1: 'Tela para quadra de beach tennis', intro: 'A bola é pequena e leve: pede furo menor e não precisa de arame tão grosso. Malha 5, arame 14 e 5 m de altura resolvem.',
  img: ['quadra-de-beach-tennis-cercada', 'Quadra de beach tennis de areia cercada com tela da Telasman', 'Serviço da Telasman'],
  specs: [['Malha 5', 'Furo', 'A bola tem perto de 6,5 cm e não passa.'], ['Arame 14', 'Espessura', 'Firme para a bola e para o vento, sem pesar na estrutura.'], ['5 m', 'Altura', 'É a mais usada. Se a sua arena for diferente, diga no pedido.']],
  texto: `<h2>Por que não usar a tela da quadra de futebol</h2><p>Na malha 8, a bola de beach tennis passa. Quem adapta uma quadra antiga descobre isso no primeiro jogo. Se for reaproveitar a estrutura, troque a tela pela malha 5 ou ponha uma segunda tela na parte que recebe bola.</p>
<h2>Quanto de tela vai em uma quadra</h2><p>A área de jogo em duplas tem 8 por 16 m. Com 3 m de recuo em toda a volta, o cercado fica com 14 por 22 m, o que dá 72 m de tela. Com 5 m de altura, são 360 m², sem a folga.</p>
<h2>Estrutura para 5 m</h2><p>Nessa altura o vento pesa, e o comum é usar tubo de aço com base calculada para o local. Peça a tela para a fábrica e confira a estrutura com quem vai montar.</p>
<h2>Várias quadras lado a lado</h2><p>Em arena com mais de uma quadra, conte a volta inteira uma vez só e some as divisórias entre elas. Divisória pode ser mais baixa. Mande um desenho simples, mesmo à mão, que a fábrica ajuda na conta.</p>
<h2>Cuidado com a areia</h2><p>Areia úmida encostada na tela acelera a ferrugem. Termine a tela em uma mureta ou tábua, alguns centímetros acima da areia, e ela dura mais.</p>`,
  lado: ['Para cotar a arena', ['Quantas quadras', 'Total de metros de tela', 'Altura do fundo e das laterais', 'Se já existe estrutura montada']],
  faq: [['Serve para tênis e para padel?', 'Para tênis, a malha 5 segura bem, porque a bola tem tamanho parecido. Padel usa painel e tela próprios da modalidade, então confirme a exigência antes.'], ['Posso usar malha 4?', 'Pode. A bola também não passa, e a tela leva mais arame. A malha 5 costuma ser suficiente.'], ['Vocês fazem o portão da quadra?', 'Fazemos portão. Informe a largura e a altura do vão no pedido.']],
  ver: ['/tela-para-quadra/', '/portao-para-cerca/', '/telas-em-uberlandia/'] },

{ url: '/cerca-para-sitio-e-fazenda/', nome: 'Sítio ou fazenda', tipo: 'uso', uso: 'sitio', pedido: 'tela para sítio ou fazenda',
  titulo: 'Tela e cerca para sítio e fazenda em Araguari | Telasman',
  desc: 'Tela para divisa, curral, horta e criação: malha 8 e arame 12 para o serviço pesado do sítio. Qualquer metragem, da fábrica em Araguari, MG.',
  h1: 'Tela para sítio e fazenda, da horta à divisa', intro: 'Para o serviço pesado do sítio, malha 8 com arame 12. Para bicho pequeno, uma malha mais fechada.',
  img: ['cerca-para-sitio-gado', 'Gado Nelore no pasto', ilustra],
  specs: [['Malha 8', 'Furo', 'Para divisa e animal grande. Criação pequena pede malha 4 ou 5.'], ['Arame 12', 'Espessura', 'Aguenta animal encostando e coçando na cerca.'], ['1,20 a 1,60 m', 'Altura', 'Curral e reprodutor pedem mais.']],
  texto: `<h2>Qual malha para cada lugar do sítio</h2><div class="rol"><table><thead><tr><th>Onde</th><th>Malha</th><th>Arame</th></tr></thead><tbody><tr><td>Divisa, pasto e beira de estrada</td><td>8</td><td>12</td></tr><tr><td>Canil</td><td>8</td><td>12</td></tr><tr><td>Horta e pomar</td><td>4 ou 5</td><td>16</td></tr><tr><td>Galinheiro</td><td>4 ou 5</td><td>16</td></tr><tr><td>Porco</td><td><a href="/tela-para-mangueirao/">Tela mangueirão</a></td><td>16 ou 18</td></tr></tbody></table></div><p>Para cabrito, ovelha e leitão, conte no pedido qual é o animal. Eles passam a cabeça em furo grande e podem ficar presos, então o furo costuma ser menor.</p>
<h2>Onde a tela vale a pena</h2><p>Em pasto grande só para gado, cerca de arame liso costuma sair mais em conta. A tela compensa onde precisa fechar de verdade: em volta da sede, na horta, no pomar, na represa com criança por perto, na beira de estrada e na criação pequena.</p>
<h2>Meça sem trena</h2><p>Para trecho longo, ande pela divisa com um aplicativo de mapa que mede distância ou confira na planta da propriedade. Marque as porteiras. Com isso a fábrica já passa uma estimativa.</p>`,
  lado: ['O que informar', ['Qual animal vai ficar dentro', 'Metros de cerca', 'Quantas porteiras ou portões', 'Cidade e se caminhão chega até o local']],
  faq: [['Tem limite de metragem?', 'Não. A fábrica atende qualquer quantidade.'], ['A tela acompanha morro?', 'Acompanha desnível suave. Em subida forte, coloque postes mais próximos e estique por trechos.'], ['Vocês têm os postes também?', 'Temos três: <a href="/postes-de-concreto-para-cerca/">para alambrado, esticador e escora</a>. Junte ao pedido com a tela.']],
  ver: ['/tela-para-mangueirao/', '/tela-para-galinheiro/', '/portao-para-cerca/', '/telas-em-monte-carmelo/'] },

{ url: '/cerca-para-empresa-e-galpao/', nome: 'Empresa ou galpão', tipo: 'uso', uso: 'empresa', pedido: 'tela para empresa',
  titulo: 'Alambrado para empresa, galpão e pátio | Telasman Araguari',
  desc: 'Tela de alambrado para empresa, galpão, pátio e obra em malha 8 e arame 12. Altura sob medida e qualquer metragem, da fábrica em Araguari, MG.',
  h1: 'Alambrado para empresa, galpão e pátio', intro: 'Fecha o pátio sem tirar a visão de quem cuida. Em obra ou área grande, a metragem sai inteira da fábrica.',
  img: ['cerca-para-empresa', 'Cerca de tela alta com arame farpado ao longo de uma via', ilustra],
  specs: [['Malha 8', 'Furo', 'Fecha área grande com bom rendimento de arame.'], ['Arame 12', 'Espessura', 'Arame grosso demora mais para cortar e não amassa fácil.'], ['2 a 2,50 m', 'Altura', 'O poste de 3 m vai até 2,50 m fora do chão. Arame farpado em cima pede uns 40 cm a mais.']],
  texto: `<h2>Cerca é a primeira barreira, não a única</h2><p>O alambrado atrasa quem tenta entrar e deixa a tentativa à vista. Ele rende mais com iluminação, mato baixo dos dois lados e câmera apontada para o portão e para os cantos.</p>
<h2>Detalhes que o projeto costuma esquecer</h2><ul><li><strong>Portão de serviço:</strong> um vão de 1 m ao lado do portão grande evita abrir tudo para uma pessoa.</li><li><strong>Batida de veículo:</strong> em área de manobra, ponha guia ou mureta antes da cerca.</li><li><strong>Expansão:</strong> se o pátio vai crescer, faça os trechos com começo e fim em esticador. Fica fácil desmontar e reaproveitar.</li></ul>
<h2>Para comprar com cotação</h2><p>Mande a metragem, a altura, a malha e a espessura do arame. Se tiver memorial ou planta, envie o arquivo no WhatsApp. Assim você compara fornecedores pela mesma especificação, não só pelo preço do metro.</p>`,
  lado: ['Para cotar rápido', ['Metragem e altura', 'Malha e arame, se já definidos', 'Vãos de portão', 'CNPJ e cidade da obra']],
  faq: [['Atendem obra e licitação?', 'A fábrica atende qualquer quantidade. Envie a especificação pelo WhatsApp para confirmar documentos e condições.'], ['O que é ponta virada?', 'É o poste com o topo inclinado, onde passam fiadas de arame farpado.'], ['Posso fechar só uma área dentro do galpão?', 'Pode. Tela interna separa almoxarifado, gás e máquinas sem tirar luz nem ventilação.']],
  ver: ['/postes-de-concreto-para-cerca/', '/portao-para-cerca/', '/telas-em-catalao/'] },
];
