// serve-dist.mjs — статичный сервер Astro-билда для self-verify. Запуск: node scripts/serve-dist.mjs <dir> <port> [base]
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { gzipSync } from 'node:zlib'; // GitHub Pages/CDN стискають text/* — відтворюємо для чесного LH

const dir = process.argv[2] || 'dist';
const port = +(process.argv[3] || 4324);
const base = process.argv[4] || '/hive-studio/'; // Astro site под базовым путём GitHub Pages
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.xml': 'application/xml', '.md': 'text/markdown' };

createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = base;
  if (!p.startsWith(base)) { res.writeHead(404); res.end('out of base'); return; }
  let rel = p.slice(base.length).replace(/^\/+/, '');
  let f = join(dir, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404); res.end('nf: ' + rel); return; }
  // Как CDN/GitHub Pages для неизменяемых ассетов (Lighthouse cache-insight against this harness)
  const cache = /\.(jpg|jpeg|png|svg|webp|woff2?)$/i.test(f) || rel.startsWith('_astro/')
    ? 'public, max-age=31536000, immutable'
    : 'public, max-age=600';
  const body = readFileSync(f);
  const ct = MIME[extname(f)] || 'application/octet-stream';
  const headers = { 'Content-Type': ct, 'Cache-Control': cache };
  const out = /^text\/|javascript/.test(ct) && /gzip/.test(req.headers['accept-encoding'] || '')
    ? (headers['Content-Encoding'] = 'gzip', gzipSync(body))
    : body;
  res.writeHead(200, headers);
  res.end(out);
}).listen(port, '127.0.0.1', () => console.log('serving', dir, 'on http://127.0.0.1:' + port + base));
