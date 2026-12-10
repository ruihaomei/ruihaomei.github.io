// The line map: one main line (research) and five branches, drawn from content/site.yaml `lines`
// and content/events.yaml. A new event appears as a station; a new line in site.yaml appears as a
// new branch. Stations are links (focusable); /js/site.js adds the hover card.
import { esc, path, href } from './lib.mjs';
import { worldPath } from './layout.mjs';

const W = 1280, H = 336, L = 24, R = 1100, MAIN_Y = 150;
const T0 = 2023 + 8 / 12, T1 = 2027 + 6 / 12; // Sep 2023 to Jul 2027
const LANE = { industry: 38, people: 94, aptuni: 206, tools: 254, lens: 302 };
const tOf = (d) => { const [y, m] = d.split('-').map(Number); return y + (m - 1) / 12; };
const X = (d) => L + ((tOf(d) - T0) / (T1 - T0)) * (R - L);
const NOW = '2026-12';

export function lineMap({ site, events, t, lang }) {
  const names = t.common.line_names;
  const lines = site.lines;
  const end = X(NOW) + 14, endF = R;
  let paths = '', forks = '', labels = '', stations = '';
  const geom = {};
  for (const ln of lines) {
    if (ln.main) {
      const x0 = X(ln.from);
      geom[ln.id] = { y: MAIN_Y, x0, fx: x0, main: true };
      paths += `<path class="lm-line lm-line--main" style="--c:${ln.colour}" d="M${x0} ${MAIN_Y} H${end}"/><path class="lm-line lm-line--main lm-line--future" style="--c:${ln.colour}" d="M${end} ${MAIN_Y} H${endF}"/>`;
    } else {
      const y = LANE[ln.id] ?? 340, fx = X(ln.from), dy = Math.abs(y - MAIN_Y), x1 = fx + Math.min(dy * 0.6, Math.max(18, end - fx - 24));
      geom[ln.id] = { y, fx, x1 };
      paths += `<path class="lm-line" data-line="${ln.id}" style="--c:${ln.colour}" d="M${fx} ${MAIN_Y} L${x1} ${y} H${end}"/><path class="lm-line lm-line--future" data-line="${ln.id}" style="--c:${ln.colour}" d="M${end} ${y} H${endF}"/>`;
      forks += `<circle class="lm-fork" cx="${fx}" cy="${MAIN_Y}" r="7"/>`;
    }
    const g = geom[ln.id];
    labels += `<a class="lm-label" href="${worldPath(ln.id, lang)}" data-line="${ln.id}"><text x="${endF + 16}" y="${g.y + 5}">${esc(names[ln.id])}</text></a>`;
  }
  // stations: place on the line at the event's date; on the diagonal if the date falls there
  const seen = {};
  for (const e of events) {
    const g = geom[e.line]; if (!g) continue;
    let x = X(e.date), y = g.y;
    if (!g.main && x < g.x1) { const k = Math.max(0, (x - g.fx) / (g.x1 - g.fx)); y = MAIN_Y + (g.y - MAIN_Y) * k; }
    const key = `${e.line}${Math.round(x / 10)}`; seen[key] = (seen[key] || 0) + 1; if (seen[key] > 1) x += (seen[key] - 1) * 14;
    const when = e.when || fmtDate(e.date, lang);
    const tip = `${when} · ${e[lang]}`;
    const link = e.href ? href(site, e.href) : worldPath(e.line, lang);
    const extA = /^https?:/.test(link) ? ' target="_blank" rel="noopener noreferrer"' : '';
    stations += `<a class="lm-st" href="${link}"${extA} data-line="${e.line}" data-tip="${esc(tip)}" aria-label="${esc(tip)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" style="--c:${(lines.find((l) => l.id === e.line) || {}).colour}"/><title>${esc(tip)}</title></a>`;
  }
  let years = '';
  for (let yv = 2024; yv <= 2027; yv++) { const x = X(`${yv}-01`); years += `<line class="lm-year" x1="${x}" x2="${x}" y1="24" y2="${H - 30}"/><text class="lm-year-t" x="${x + 6}" y="${H - 12}">${yv}</text>`; }
  const svg = `<svg class="lm" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(t.home.lines.map_label)}">${years}${paths}${forks}${stations}${labels}</svg>`;
  // phone and no-room fallback: a plain list of lines with their latest station
  const list = lines.map((ln) => {
    const last = [...events].filter((e) => e.line === ln.id).sort((a, b) => tOf(b.date) - tOf(a.date))[0];
    return `<li style="--c:${ln.colour}"><a href="${worldPath(ln.id, lang)}"><span class="lm-dot" aria-hidden="true"></span><b>${esc(names[ln.id])}</b>${last ? `<span>${esc(last.when || fmtDate(last.date, lang))} · ${esc(last[lang])}</span>` : ''}</a></li>`;
  }).join('');
  return `<div class="lm-wrap" data-linemap>${svg}<div class="lm-tip" aria-hidden="true"></div></div><ul class="lm-list">${list}</ul>`;
}

export function fmtDate(d, lang) {
  const [y, m] = d.split('-').map(Number);
  if (lang === 'zh') return `${y} 年 ${m} 月`;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
