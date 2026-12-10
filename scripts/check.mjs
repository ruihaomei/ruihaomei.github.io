// Checks the built site in dist/ and the content it came from. Read-only; run after a build.
// Usage: node scripts/check.mjs   (npm run check builds first). Exits 1 on any error.
//   a. copy: content/copy/en.yaml and zh.yaml have the same key paths and list lengths
//   b. numbers: every number in the visible text of each page is listed in site.yaml `numbers`
//      (exempt: years 2000-2030, DOIs, patent, article and page numbers, SHA-256, text in <code>)
//   c. privacy: the deny-list below finds nothing in dist HTML, the JS bundle, content/ or cv-src/*.tex
//      (the owner's phone number is matched against a hash; it is never written in this file)
//   d. links: every internal href/src/srcset resolves to a file in dist/ (mailto: and https: are skipped);
//      warns when a same-origin URL in <head> metadata (canonical, hreflang, og:image) is missing
//   e. a11y: every <img> has an alt attribute; <html> has a lang attribute
//   f. images: warns about files in dist/img over 400 KB
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, sep } from 'node:path';
import { scryptSync } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { NUM_RE } from '../src/templates/lib.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const errors = [], warnings = [];
const err = (check, msg) => errors.push([check, msg]);
const warn = (check, msg) => warnings.push([check, msg]);
const read = (p) => readFileSync(p, 'utf8');
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => statSync(f).isFile()) : []);
const urlOf = (f) => '/' + f.slice('dist/'.length).split(sep).join('/').replace(/index\.html$/, '');

if (!existsSync('dist/index.html')) {
  console.error('check: dist/index.html not found. Run npm run build first.');
  process.exit(1);
}
const site = YAML.parse(read('content/site.yaml'));
const distFiles = files('dist');
const pages = distFiles.filter((f) => f.endsWith('index.html') && !f.startsWith(join('dist', 'assets'))).sort();
const shells = [...pages, ...(existsSync('dist/404.html') ? ['dist/404.html'] : [])];

// --- HTML helpers -------------------------------------------------------------------------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', middot: '·', ndash: '–', mdash: '—', hellip: '…', rarr: '→', larr: '←', times: '×', minus: '−', le: '≤', ge: '≥', deg: '°', reg: '®', trade: '™' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return ENT[e.toLowerCase()] ?? m;
});
// a start or end tag, allowing ">" inside quoted attribute values
const TAG = /<\/?([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
const ATTR = /([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
const attrs = (s) => Object.fromEntries([...s.matchAll(ATTR)].map((m) => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? m[4] ?? '')]));
const noComments = (html) => html.replace(/<!--[\s\S]*?-->/g, ' ');
const tags = (html) => [...noComments(html).replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2\s*>)/gi, '$1$3').matchAll(TAG)]
  .filter((m) => m[0][1] !== '/').map((m) => ({ name: m[1].toLowerCase(), attrs: attrs(m[2]) }));
const visibleText = (html) => decode(noComments(html)
  .replace(/<(script|style|code)\b[\s\S]*?<\/\1\s*>/gi, ' ')
  .replace(TAG, ' ')).replace(/\s+/g, ' ');

// --- a. copy: en and zh have the same keys and list lengths ---------------------------------
let copyKeys = 0;
{
  const flat = (o, p = '', out = {}) => { if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) flat(v, p ? `${p}.${k}` : k, out); } else out[p] = o; return out; };
  const lists = (o, p = '', out = {}) => { if (Array.isArray(o)) out[p] = o.length; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) lists(v, p ? `${p}.${k}` : k, out); return out; };
  const en = YAML.parse(read('content/copy/en.yaml')), zh = YAML.parse(read('content/copy/zh.yaml'));
  const fe = flat(en), fz = flat(zh), le = lists(en), lz = lists(zh);
  copyKeys = Object.keys(fe).length;
  for (const [p, n] of Object.entries(le)) if (p in lz && lz[p] !== n) err('copy', `list ${p || '(root)'} has ${n} items in en.yaml, ${lz[p]} in zh.yaml`);
  const listDiff = (p) => Object.keys(le).some((l) => p.startsWith(l + '.') && l in lz && le[l] !== lz[l]);
  for (const k of Object.keys(fe)) if (!(k in fz) && !listDiff(k)) err('copy', `${k} is in en.yaml but not in zh.yaml`);
  for (const k of Object.keys(fz)) if (!(k in fe) && !listDiff(k)) err('copy', `${k} is in zh.yaml but not in en.yaml`);
}

// --- the owner's phone number (used by b and c) ------------------------------------------------
// The owner's mobile number is stored only as a scrypt hash, so this public file does not publish
// it. Every run of digits (spaces, dots, dashes, brackets or "+" between them) is tested from each
// digit group, with and without a leading 86 / 0086.
const PHONE_HASH = 'a4e6297eed6df69f1ff52d128b80a53e';
const hashCache = new Map();
const isPhone = (d) => {
  if (!hashCache.has(d)) hashCache.set(d, scryptSync(d, 'ruihaomei.github.io/check', 16, { N: 2 ** 14, r: 8, p: 1 }).toString('hex') === PHONE_HASH);
  return hashCache.get(d);
};
// returns every digit run in text that is the number, as [index, run]
const phoneRuns = (text) => {
  const hits = [];
  for (const run of text.matchAll(/\d(?:[\s().+-]{0,3}\d)+/g)) {
    const groups = run[0].split(/[^\d]+/);
    const digits = groups.join('');
    if (digits.length < 11) continue;
    find: for (let i = 0, at = 0; i < groups.length; at += groups[i].length, i++) {
      for (const skip of [0, 2, 4]) {
        if (skip && !digits.startsWith(skip === 2 ? '86' : '0086', at)) continue;
        const d = digits.slice(at + skip, at + skip + 11);
        if (d.length === 11 && d[0] === '1' && isPhone(d)) { hits.push([run.index, run[0]]); break find; }
      }
    }
  }
  return hits;
};
// so that the numbers check never repeats the number in its messages
const maskPhone = (text) => phoneRuns(text).reverse().reduce((t, [i, r]) => t.slice(0, i) + '[phone number]' + t.slice(i + r.length), text);

// --- b. numbers in visible text -------------------------------------------------------------
const allowed = new Set((site.numbers || []).map(String));
const EXEMPT = [
  /\b10\.\d{4,9}\/[^\s<>"]+/g, // DOI
  /\bZL(?:\s*[\dX.])+/g, // patent number: ZL 2026 1 0721002.2
  /\b(?:Art(?:icle)?\.?(?:\s*no\.?)?|文章编号)\s*\d+/gi, // article number: Article 123283
  /\bpp?\.\s*\d+(?:\s*[–-]\s*\d+)?/g, // page range: pp. 857–863
  /\bSHA-?\d+/gi, // hash names: SHA-256
];
const unknown = new Map(); // number -> pages
for (const f of pages) {
  let text = maskPhone(visibleText(read(f)));
  for (const re of EXEMPT) text = text.replace(re, (m) => ' '.repeat(m.length));
  const seen = new Set();
  for (const m of text.matchAll(NUM_RE)) {
    const n = m[0].replace(/,+$/, '');
    if (allowed.has(n) || (/^\d{4}$/.test(n) && +n >= 2000 && +n <= 2030)) continue;
    if (seen.has(n)) continue;
    seen.add(n);
    const ctx = text.slice(Math.max(0, m.index - 40), m.index + n.length + 40).trim();
    err('numbers', `${n} on ${urlOf(f)} is not in site.yaml numbers: "…${ctx}…"`);
    unknown.set(n, [...(unknown.get(n) || []), urlOf(f)]);
  }
}

// --- c. privacy deny-list -------------------------------------------------------------------
const DENY = [
  ['phone number', { exec: (t) => { const h = phoneRuns(t)[0]; return h && { index: h[0], 0: h[1] }; } }],
  ['+86 country code', /\+\s*86(?!\d)/],
  ['"nationality"', /nationality/i],
  ['"国籍"', /国籍/], ['"籍贯"', /籍贯/], ['"政治面貌"', /政治面貌/], ['"党员"', /党员/],
  ['"GRE"', /\bGRE\b/], ['"IELTS"', /\bIELTS\b/i], ['"雅思"', /雅思/],
  ['"(native)"', /\(\s*native\s*\)/i], ['"母语"', /母语/], ['"现居"', /现居/],
  ['"clash-once"', /clash[\s_-]?once/i],
];
const scanned = [
  ...distFiles.filter((f) => f.endsWith('.html')),
  ...distFiles.filter((f) => f.startsWith(join('dist', 'js')) && f.endsWith('.js')),
  ...files('content').filter((f) => /\.(ya?ml|css|md|json|txt)$/.test(f)),
  ...files('cv-src').filter((f) => f.endsWith('.tex')),
];
for (const f of scanned) {
  const raw = read(f), text = f.endsWith('.html') ? decode(raw) : raw;
  for (const [label, re] of DENY) {
    const m = re.exec(text);
    if (!m) continue;
    const line = text.slice(0, m.index).split('\n').length;
    // digits are masked so a message (and a public CI log) never repeats a number or a score
    err('privacy', `${label} in ${f}:${line}: "${text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30).replace(/\d/g, '#').replace(/\s+/g, ' ').trim()}"`);
  }
}

// --- d. internal links ----------------------------------------------------------------------
const missing = new Map(); // target -> pages
let linkCount = 0;
const resolves = (pathname) => {
  let p;
  try { p = decodeURIComponent(pathname); } catch { return false; }
  const f = join('dist', p);
  if (!f.startsWith('dist' + sep) && f !== 'dist') return false;
  if (existsSync(f) && statSync(f).isDirectory()) return existsSync(join(f, 'index.html'));
  return existsSync(f) && statSync(f).isFile();
};
for (const f of shells) {
  const base = new URL(urlOf(f === 'dist/404.html' ? 'dist/404/index.html' : f), 'http://site.local');
  for (const { attrs: a } of tags(read(f))) {
    const urls = [a.href, a.src, ...(a.srcset ? a.srcset.split(',').map((s) => s.trim().split(/\s+/)[0]) : [])].filter(Boolean);
    for (const u of urls) {
      if (u.startsWith('#') || /^[a-z][a-z\d+.-]*:/i.test(u) || u.startsWith('//')) continue; // fragment, mailto:, https:, data:
      linkCount++;
      const target = new URL(u, base);
      if (resolves(target.pathname)) continue;
      missing.set(target.pathname, [...new Set([...(missing.get(target.pathname) || []), urlOf(f)])]);
    }
  }
}
const fromList = (from) => (from.length > 4 ? `${from.slice(0, 4).join(', ')} and ${from.length - 4} more` : from.join(', '));
for (const [t, from] of missing) err('links', `${t} does not exist in dist/ (linked from ${fromList(from)})`);
// <head> metadata (canonical, hreflang, og:image) uses absolute URLs on this site's origin. Other
// https: links on the origin may be separate project sites (/vibeswitch/), so these only warn.
const metaMissing = new Map();
for (const f of shells) {
  for (const { name, attrs: a } of tags(read(f))) {
    const u = name === 'meta' ? a.content : name === 'link' ? a.href : null;
    if (!u || !u.startsWith(site.origin + '/')) continue;
    const p = new URL(u).pathname;
    if (!resolves(p)) metaMissing.set(p, [...new Set([...(metaMissing.get(p) || []), urlOf(f)])]);
  }
}
for (const [t, from] of metaMissing) warn('links', `${site.origin}${t} (in <head> metadata) does not exist in dist/ (on ${fromList(from)})`);

// --- e. alt text and lang -------------------------------------------------------------------
let imgCount = 0;
for (const f of shells) {
  const all = tags(read(f));
  const html = all.find((t) => t.name === 'html');
  if (!html || !html.attrs.lang) err('a11y', `${urlOf(f)}: <html> has no lang attribute`);
  for (const t of all.filter((t) => t.name === 'img')) {
    imgCount++;
    if (!('alt' in t.attrs)) err('a11y', `${urlOf(f)}: <img src="${t.attrs.src || '?'}"> has no alt attribute`);
  }
}

// --- f. image weight ------------------------------------------------------------------------
const LIMIT = 400 * 1024;
const heavy = files('dist/img').filter((f) => statSync(f).size > LIMIT);
for (const f of heavy) warn('images', `${f} is ${Math.round(statSync(f).size / 1024)} KB (over 400 KB)`);

// --- summary --------------------------------------------------------------------------------
const line = (c, note) => {
  const e = errors.filter(([k]) => k === c).length, w = warnings.filter(([k]) => k === c).length;
  const state = [e && `${e} error${e > 1 ? 's' : ''}`, w && `${w} warning${w > 1 ? 's' : ''}`].filter(Boolean).join(', ') || 'ok';
  console.log(`  ${c.padEnd(9)} ${state.padEnd(20)} ${note}`);
};
console.log(`check: ${pages.length} pages in dist/`);
line('copy', `${copyKeys} keys in en.yaml`);
line('numbers', unknown.size ? `unlisted: ${[...unknown.keys()].join(', ')}` : `${allowed.size} listed in site.yaml`);
line('privacy', `${scanned.length} files scanned`);
line('links', `${linkCount} internal links`);
line('a11y', `${imgCount} images`);
line('images', 'limit 400 KB');
for (const [k, m] of errors) console.log(`ERROR ${k}: ${m}`);
for (const [k, m] of warnings) console.log(`WARN  ${k}: ${m}`);
console.log(errors.length ? `\n${errors.length} error(s), ${warnings.length} warning(s)` : `\nall checks passed (${warnings.length} warning(s))`);
process.exit(errors.length ? 1 : 0);
