// Small helpers shared by every template. Templates are plain functions that return HTML strings.

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Join an array of strings or nested arrays, skipping empties.
export const join = (...parts) => parts.flat(Infinity).filter((p) => p !== false && p != null && p !== '').join('\n');

// Site-root path for a language: path('/research/', 'zh') -> '/zh/research/'.
export const path = (p, lang) => (lang === 'zh' ? '/zh' + (p === '/' ? '/' : p) : p);

// Resolve a link key from site.yaml (e.g. "doi_measurement") or pass a URL through.
export const href = (site, key) => (key && site.links[key]) || key || '#';

export const isExternal = (url) => /^https?:\/\//.test(url) && !url.startsWith('https://ruihaomei.github.io/') ;
export const ext = (url) => (isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : '');

export const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
export const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const burger = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

// A responsive <img> for an image produced by scripts/images.mjs (public/img/<name>-<w>.webp).
export function img(imgs, name, alt, { sizes = '(max-width: 639px) 100vw, 50vw', cls = '', eager = false, style = '', subject = '' } = {}) {
  const meta = imgs[name];
  if (!meta) throw new Error(`image "${name}" is missing: run npm run images`);
  const srcset = meta.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  const src = `/img/${name}-${meta.widths[meta.widths.length - 1]}.webp`;
  return `<img${cls ? ` class="${cls}"` : ''} src="${src}" srcset="${srcset}" sizes="${sizes}" width="${meta.w}" height="${meta.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${style ? ` style="${style}"` : ''} data-source="client" data-subject="${esc(subject || alt)}">`;
}

// Inline-able number check helper used by check.mjs as well.
export const NUM_RE = /\d[\d,]*(?:\.\d+)?/g;
