// Servidor simples para ver o site no computador: npm run dev
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const raiz = path.resolve('site');
const tipos = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.xml':'application/xml', '.txt':'text/plain; charset=utf-8', '.webmanifest':'application/manifest+json' };
http.createServer((q, r) => {
  let f = path.join(raiz, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(raiz)) { r.writeHead(403); return r.end(); }
  if (fs.statSync(f, { throwIfNoEntry: false })?.isDirectory()) f = path.join(f, 'index.html');
  // lê de uma vez e responde 503 se o arquivo sumir no meio da geração do site, para o servidor não cair
  let ok = fs.existsSync(f), corpo; if (!ok) f = path.join(raiz, '404.html');
  try { corpo = fs.readFileSync(f); } catch { r.writeHead(503, { 'content-type': 'text/plain; charset=utf-8', 'refresh': '1' }); return r.end('Gerando o site. Recarregue em alguns segundos.'); }
  r.writeHead(ok ? 200 : 404, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(corpo);
}).listen(4321, '127.0.0.1', () => console.log('http://localhost:4321'));
