# Site da Telasman

**No ar: [www.telasman.com.br](https://www.telasman.com.br)**

Site da Fábrica de Telas Telasman, de Araguari (MG). A fábrica faz tela de alambrado da malha 2 à malha 10, tela mangueirão, postes de concreto e portões. No site, o cliente monta o pedido e ele chega pronto no WhatsApp da fábrica, para cotação.

<p align="center">
  <a href="https://www.telasman.com.br"><img src="docs/prints/computador-inicio.webp" alt="Página inicial do site da Telasman no computador" width="72%"></a>
  &nbsp;
  <a href="https://www.telasman.com.br/#montar"><img src="docs/prints/celular-montador.webp" alt="Montador de tela no celular, com o desenho da cerca em escala" width="23.5%"></a>
</p>

## O que tem

- 30 páginas: produtos, usos (terreno, galinheiro, canil, quadras, sítio, empresa), cidades da região, guias de compra e a história da fábrica.
- Montador de pedido: o cliente escolhe o uso, a malha, o arame, a altura e os metros. O desenho da cerca muda junto, em escala, e o site estima postes, esticadores e escoras. A mensagem sai pronta para o WhatsApp.
- Vitrine dos produtos prontos, com "Juntar ao pedido" para cotar vários itens em uma mensagem só.
- SEO local: título e descrição próprios em cada página, dados estruturados (empresa, perguntas, vídeos, trilha), sitemap e imagem de compartilhamento.
- Vídeos do YouTube que só carregam depois do toque, para o site continuar leve.
- Sem framework e sem dependências: um script Node gera HTML, CSS e JavaScript prontos.

## Como rodar

Precisa do Node 22 ou mais novo.

```
npm run dev     # gera o site e abre em http://localhost:4321
npm test        # confere cálculos, mensagem, links, títulos e dados estruturados
npm run build   # gera o site pronto na pasta site/
```

## Onde mexer

- `src/dados.mjs`: dados da empresa, malha e arame por uso, cidades e vídeos
- `src/prontos.mjs`: produtos da vitrine
- `src/usos-e-produtos.mjs` e `src/cidades-e-guias.mjs`: textos das páginas
- `build.mjs` e `src/internas.mjs`: modelo das páginas
- `src/comum.js`: cálculo, desenho e mensagem do WhatsApp
- `src/app.js`: menu, montador, pedido e vídeos
- `src/estilo.css`: visual

## Publicação

Publicado na Cloudflare em www.telasman.com.br: a cada envio, roda `node build.mjs && node teste.mjs` e publica a pasta `site` (veja `wrangler.jsonc`). Se um teste falhar, o site não muda.

## Créditos

- As fotos marcadas no site como ilustrativas vêm do Unsplash. As outras fotos, os vídeos, a marca e os textos são da Telasman e não podem ser reutilizados.
- Fontes Alfa Slab One e Archivo, sob a licença SIL Open Font License. Os textos das licenças estão em `src/estatico/letras/`.
