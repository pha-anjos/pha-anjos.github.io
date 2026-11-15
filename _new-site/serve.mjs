import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '_site');
const port = Number(process.env.SITE_PREVIEW_PORT || 4200);
const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm' };

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('Run quarto render before starting the preview.');
  process.exit(1);
}

function serve(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Bad request'); return; }
  if (pathname.includes('\0')) { response.writeHead(400).end('Bad request'); return; }
  const target = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
  if (!target.startsWith(root + path.sep)) { response.writeHead(403).end('Forbidden'); return; }
  fs.stat(target, (error, stat) => {
    if (error || !stat.isFile()) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(target).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    if (request.method === 'HEAD') response.end();
    else fs.createReadStream(target).on('error', () => response.destroy()).pipe(response);
  });
}

const servers = [http.createServer(serve), http.createServer(serve)];
servers[0].on('error', error => { console.error(error.message); process.exit(1); });
servers[1].on('error', error => { if (error.code !== 'EAFNOSUPPORT' && error.code !== 'EADDRNOTAVAIL') console.error(error.message); });
servers[0].listen(port, '127.0.0.1', () => console.log(`Static preview: http://localhost:${port}/ (manual refresh only)`));
servers[1].listen({ port, host: '::1', ipv6Only: true });
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => { for (const server of servers) server.close(); });
}
