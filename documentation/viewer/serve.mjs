// A page opened as a file cannot read the Markdown beside it, and the HTML
// must not keep its own copy. This server lists and serves documentation/
// on every request so an edit shows up on refresh.
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = '0.0.0.0';
const PORT = 4173;
const viewerDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(viewerDir, '..', '..');
const docsRoot = path.join(repoRoot, 'documentation');
const fontsRoot = path.join(repoRoot, 'assets', 'fonts');

const KIND_BY_EXT = new Map([
  ['.md', 'md'],
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

const realDocsRoot = fs.realpathSync(docsRoot);

function inside(root, candidate) {
  const rel = path.relative(root, candidate);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function resolveInside(root, encodedRel) {
  let decoded;
  try {
    decoded = decodeURIComponent(encodedRel);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const abs = path.resolve(root, decoded);
  return inside(root, abs) ? abs : null;
}

function realInside(rootReal, abs) {
  let real;
  try {
    real = fs.realpathSync(abs);
  } catch {
    return null;
  }
  return inside(rootReal, real) ? real : null;
}

function listFiles() {
  const files = [];

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const abs = path.join(dir, entry.name);
      if (path.resolve(abs) === path.resolve(viewerDir)) continue;

      let stat;
      try {
        stat = fs.statSync(abs);
      } catch {
        continue;
      }
      const real = realInside(realDocsRoot, abs);
      if (!real) continue;

      const rel = path.relative(docsRoot, abs).split(path.sep).join('/');
      if (rel === 'viewer' || rel.startsWith('viewer/')) continue;

      if (stat.isDirectory()) {
        walk(abs);
        continue;
      }
      if (!stat.isFile()) continue;

      const kind = KIND_BY_EXT.get(path.extname(entry.name).toLowerCase());
      if (!kind) continue;
      files.push({
        path: rel,
        kind,
        mtimeMs: Math.round(stat.mtimeMs),
      });
    }
  }

  walk(docsRoot);
  files.sort((a, b) => a.path.localeCompare(b.path, 'en'));
  return files;
}

function fontCss() {
  let names = [];
  try {
    names = fs.readdirSync(fontsRoot).filter((name) => name.endsWith('.woff2'));
  } catch {
    return '/* Gilroy files are not in assets/fonts. */\n';
  }
  return names.map(fontFace).join('\n') + '\n';
}

function fontFace(file) {
  const lower = file.toLowerCase();
  let weight = 400;
  if (lower.includes('thin')) weight = 100;
  else if (lower.includes('extralight') || lower.includes('ultralight')) weight = 200;
  else if (lower.includes('light')) weight = 300;
  else if (lower.includes('medium')) weight = 500;
  else if (lower.includes('semibold') || lower.includes('semi-bold') || lower.includes('demibold')) weight = 600;
  else if (lower.includes('extrabold') || lower.includes('ultrabold')) weight = 800;
  else if (lower.includes('bold')) weight = 700;
  else if (lower.includes('black')) weight = 900;
  const style = lower.includes('italic') ? 'italic' : 'normal';
  return (
    `@font-face{font-family:"Gilroy";src:url("/fonts/${encodeURIComponent(file)}") ` +
    `format("woff2");font-weight:${weight};font-style:${style};font-display:swap;}`
  );
}

function send(res, status, body, type) {
  const payload = Buffer.isBuffer(body) ? body : Buffer.from(body);
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': payload.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy':
      "default-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; " +
      "base-uri 'self'; object-src 'none'; frame-ancestors 'none'",
    'X-Frame-Options': 'DENY',
  });
  res.end(payload);
}

function sendFile(res, abs) {
  fs.readFile(abs, (err, data) => {
    if (err) {
      send(res, err.code === 'ENOENT' ? 404 : 500, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    const ext = path.extname(abs).toLowerCase();
    send(res, 200, data, MIME[ext] || 'application/octet-stream');
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method not allowed', 'text/plain; charset=utf-8');
    return;
  }

  let url;
  try {
    url = new URL(req.url, `http://${HOST}:${PORT}`);
  } catch {
    send(res, 400, 'Bad request', 'text/plain; charset=utf-8');
    return;
  }

  if (url.pathname === '/api/index') {
    send(res, 200, JSON.stringify({ files: listFiles() }), 'application/json; charset=utf-8');
    return;
  }

  if (url.pathname === '/fonts.css') {
    send(res, 200, fontCss(), 'text/css; charset=utf-8');
    return;
  }

  if (url.pathname.startsWith('/fonts/')) {
    if (!fs.existsSync(fontsRoot)) {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    const name = path.basename(url.pathname);
    const abs = resolveInside(fontsRoot, name);
    const real = abs && realInside(fs.realpathSync(fontsRoot), abs);
    if (!real || !fs.statSync(real).isFile()) {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    sendFile(res, real);
    return;
  }

  if (url.pathname.startsWith('/raw/')) {
    const abs = resolveInside(docsRoot, url.pathname.slice('/raw/'.length));
    const real = abs && realInside(realDocsRoot, abs);
    if (!real) {
      send(res, abs ? 404 : 400, abs ? 'Not found' : 'Bad path', 'text/plain; charset=utf-8');
      return;
    }
    let stat;
    try {
      stat = fs.statSync(real);
    } catch {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    if (!stat.isFile()) {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    sendFile(res, real);
    return;
  }

  const rel = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
  const abs = resolveInside(viewerDir, rel);
  const realViewer = fs.realpathSync(viewerDir);
  const real = abs && realInside(realViewer, abs);
  if (!real) {
    send(res, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  let stat;
  try {
    stat = fs.statSync(real);
  } catch {
    send(res, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  if (!stat.isFile()) {
    send(res, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  sendFile(res, real);
});

server.listen(PORT, HOST, () => {
  const lines = [`This computer: http://127.0.0.1:${PORT}`];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const net of list || []) {
      const v4 = net.family === 'IPv4' || net.family === 4;
      if (!v4 || net.internal) continue;
      lines.push(`Other devices on this network: http://${net.address}:${PORT}`);
    }
  }
  process.stdout.write(`Documentation reader\n${lines.map((line) => `  ${line}`).join('\n')}\n`);
});
