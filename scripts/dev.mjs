// Local preview. Builds once, rebuilds when content/, src/ or public/ change, and serves dist/ at
// http://localhost:4321 the way GitHub Pages does (folder -> index.html, unknown path -> 404.html).
// Usage: npm run dev                 build, watch and serve
//        npm run preview             (node scripts/dev.mjs --no-build) serve dist/ as it is: no build, no watch
//        PORT=4400 npm run dev       another port
import http from 'node:http';
import { spawn } from 'node:child_process';
import { watch, createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const NO_BUILD = process.argv.includes('--no-build');
const PORT = Number(process.env.PORT) || 4321;
const DIST = resolve('dist');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.ttf': 'font/ttf', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.wasm': 'application/wasm',
};

// --- build (one at a time; a change during a build queues one more) ---------------------------
let building = null, again = false;
function build() {
  if (building) { again = true; return building; }
  const t0 = Date.now();
  building = new Promise((done) => {
    spawn(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' }).on('exit', (code) => {
      console.log(code === 0 ? `dev: built in ${Date.now() - t0} ms` : `dev: build failed (exit ${code}); fix it and save again`);
      building = null;
      if (again) { again = false; build(); }
      done(code);
    });
  });
  return building;
}

// --- watch -------------------------------------------------------------------------------------
// public/img/manifest.json is rewritten by every `npm run images`; rebuild only if its content changed.
const MANIFEST = join('public', 'img', 'manifest.json');
let manifest = existsSync(MANIFEST) ? readFileSync(MANIFEST, 'utf8') : '';
const IGNORE = /(^|[/\\])(\.DS_Store|\.#[^/\\]*|[^/\\]*~|[^/\\]*\.sw[px])$/;
const watchers = [];
function watchSources() {
  let timer = null;
  const changed = new Set();
  for (const dir of ['content', 'src', 'public']) {
    if (!existsSync(dir)) continue;
    watchers.push(watch(dir, { recursive: true }, (_event, name) => {
      const file = name ? join(dir, name.toString()) : dir;
      if (IGNORE.test(file)) return;
      if (file === MANIFEST) {
        const now = existsSync(MANIFEST) ? readFileSync(MANIFEST, 'utf8') : '';
        if (now === manifest) return;
        manifest = now;
      }
      changed.add(file);
      clearTimeout(timer);
      timer = setTimeout(() => {
        const list = [...changed];
        changed.clear();
        console.log(`dev: ${list.slice(0, 3).join(', ')}${list.length > 3 ? ` and ${list.length - 3} more` : ''} changed, rebuilding`);
        build();
      }, 300);
    }));
  }
}

// --- serve -------------------------------------------------------------------------------------
const stat = (f) => { try { return statSync(f); } catch { return null; } };
function send(req, res, file, status) {
  const st = stat(file);
  res.writeHead(status, { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-store' });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).on('error', () => res.destroy()).pipe(res);
}
function notFound(req, res, pathname) {
  console.log(`dev: 404 ${pathname}`);
  const page = join(DIST, '404.html');
  if (stat(page)?.isFile()) return send(req, res, page, 404);
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end(`404: ${pathname}\n(dist/404.html is missing: run npm run build)\n`);
}
const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  const url = new URL(req.url, 'http://localhost');
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { return res.writeHead(400).end(); }
  let file = resolve(DIST, '.' + pathname);
  if (file !== DIST && !file.startsWith(DIST + sep)) return notFound(req, res, pathname);
  if (stat(file)?.isDirectory()) {
    if (!pathname.endsWith('/')) return res.writeHead(301, { Location: url.pathname + '/' + url.search }).end(); // as GitHub Pages does
    file = join(file, 'index.html');
  }
  if (!stat(file)?.isFile()) return notFound(req, res, pathname);
  send(req, res, file, 200);
});
server.on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `dev: port ${PORT} is in use (another dev server?); try PORT=${PORT + 1} npm run dev` : e);
  process.exit(1);
});

// --- start -------------------------------------------------------------------------------------
if (!NO_BUILD) await build();
if (!existsSync(join(DIST, 'index.html'))) console.warn('dev: dist/index.html is missing; run npm run build');
server.listen(PORT, () => {
  console.log(`dev: serving dist/ at http://localhost:${PORT}/ ${NO_BUILD ? '(--no-build: no build, no watch)' : '(watching content/, src/, public/)'}`);
  if (!NO_BUILD) watchSources();
});
const stop = () => { watchers.forEach((w) => w.close()); server.close(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
