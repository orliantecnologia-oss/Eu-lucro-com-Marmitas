/** Servidor local simples, com URLs limpas e os mesmos cabeçalhos da Vercel. */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const base = path.resolve(process.argv[2] ?? 'dist');
const porta = Number(process.env.PORT ?? 4173);
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };
const gerais = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url))).headers.find((h) => h.source === '/(.*)').headers;

createServer((req, res) => {
  const rota = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const candidatos = [rota === '/' ? '/index.html' : rota, `${rota}.html`].map((r) => path.join(base, r));
  const achou = candidatos.find((f) => f.startsWith(base) && existsSync(f) && statSync(f).isFile());
  const arquivo = achou ?? path.join(base, '404.html');
  for (const { key, value } of gerais) res.setHeader(key, value);
  const texto = /\.(html|js|svg|txt|xml)$/.test(arquivo) && /gzip/.test(req.headers['accept-encoding'] ?? '');
  if (texto) res.setHeader('Content-Encoding', 'gzip');
  res.writeHead(achou ? 200 : 404, { 'Content-Type': tipos[path.extname(arquivo)] ?? 'application/octet-stream' });
  const corpo = readFileSync(arquivo);
  res.end(texto ? gzipSync(corpo) : corpo);
}).listen(porta, '127.0.0.1', () => console.log(`http://localhost:${porta}`));
