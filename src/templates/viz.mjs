// Small SVG figures drawn from the real numbers in the copy. Colours come from CSS variables
// (--ink, --muted, --accent, --line), so each world's palette recolours them.
import { esc } from './lib.mjs';

const svg = (w, h, label, inner, cls = '') =>
  `<svg class="viz ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const text = (x, y, s, cls = 'viz-t', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${esc(s)}</text>`;

// Two ranges on one axis (nm): two-beam truncation 1.41–3.21 vs modelling choices 59.6.
export function metrology(v) {
  const X = (nm) => 24 + (nm / 64) * 352;
  return svg(400, 200, `${v.a}: 1.41–3.21 ${v.unit}. ${v.b}: 59.6 ${v.unit}.`, [
    text(24, 46, v.a), text(376, 46, `1.41–3.21 ${v.unit}`, 'viz-n', 'end'),
    `<rect x="${X(0)}" y="58" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="${X(1.41)}" y="58" width="${X(3.21) - X(1.41) + 4}" height="14" rx="7" class="viz-acc"/>`,
    text(24, 116, v.b), text(376, 116, `59.6 ${v.unit}`, 'viz-n', 'end'),
    `<rect x="${X(0)}" y="128" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="${X(0)}" y="128" width="${X(59.6) - X(0)}" height="14" rx="7" class="viz-ink"/>`,
    [0, 20, 40, 60].map((n) => `<line x1="${X(n)}" x2="${X(n)}" y1="152" y2="158" class="viz-tick"/>${text(X(n), 176, String(n), 'viz-s', 'middle')}`).join(''),
  ].join(''));
}

// 87 non-significant lesions; 45 cleared by the model; 0 by the stenosis rule.
export function ctffr(v) {
  const cols = 15, r = 6.5, gap = 23;
  let dots = '';
  for (let i = 0; i < 87; i++) {
    const cx = 32 + (i % cols) * gap, cy = 22 + Math.floor(i / cols) * gap;
    dots += `<circle cx="${cx}" cy="${cy}" r="${r}" class="${i < 45 ? 'viz-acc' : 'viz-hollow'}"/>`;
  }
  return svg(400, 212, `${v.a}: 45 of 87. ${v.b}: 0 of 87.`, [
    dots,
    `<circle cx="32" cy="168" r="6" class="viz-acc"/>`, text(46, 173, `${v.a}: 45`, 'viz-s'),
    `<circle cx="32" cy="194" r="6" class="viz-hollow"/>`, text(46, 199, `${v.b}: 0`, 'viz-s'),
  ].join(''));
}

// Two hospitals and the effective sample kept after reweighting (87.6%).
export function lumbar(v) {
  const R = 46, C = 2 * Math.PI * R, kept = 0.876;
  return svg(400, 200, `${v.a}: 1,001. ${v.b}: 835. ${v.c}: 87.6%.`, [
    `<rect x="16" y="40" width="168" height="52" rx="12" class="viz-box"/>`, text(32, 62, v.a, 'viz-s'), text(32, 82, '1,001', 'viz-n'),
    `<rect x="16" y="112" width="168" height="52" rx="12" class="viz-box"/>`, text(32, 134, v.b, 'viz-s'), text(32, 154, '835', 'viz-n'),
    `<path d="M192 66 H236 M192 138 H236 M236 66 V138 M236 102 H262" class="viz-line" fill="none"/>`,
    `<circle cx="318" cy="102" r="${R}" class="viz-ring-bg" fill="none"/>`,
    `<circle cx="318" cy="102" r="${R}" class="viz-ring" fill="none" stroke-dasharray="${(C * kept).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 318 102)"/>`,
    text(318, 108, '87.6%', 'viz-n', 'middle'), text(318, 172, v.c, 'viz-s', 'middle'),
  ].join(''));
}

// Earliest completion for 100 million tonnes: 210–981 years without failures, 244–1,153 with.
export function logistics(v) {
  const X = (y) => 24 + (y / 1200) * 352;
  return svg(400, 200, `${v.a}: 210–981 ${v.unit}. ${v.b}: 244–1,153 ${v.unit}.`, [
    text(24, 46, v.a), text(376, 46, `210–981`, 'viz-n', 'end'),
    `<rect x="${X(0)}" y="58" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="${X(210)}" y="58" width="${X(981) - X(210)}" height="14" rx="7" class="viz-ink"/>`,
    text(24, 116, v.b), text(376, 116, `244–1,153`, 'viz-n', 'end'),
    `<rect x="${X(0)}" y="128" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="${X(244)}" y="128" width="${X(1153) - X(244)}" height="14" rx="7" class="viz-acc"/>`,
    [0, 400, 800, 1200].map((n) => `<line x1="${X(n)}" x2="${X(n)}" y1="152" y2="158" class="viz-tick"/>${text(X(n), 176, n === 1200 ? `1,200 ${v.unit}` : n.toLocaleString('en'), 'viz-s', n === 1200 ? 'end' : 'middle')}`).join(''),
  ].join(''));
}

// Two bars on a 0–1 scale (accuracy, AUC...).
export function pairBars(a, av, b, bv, label, unit = '') {
  const X = (n) => 24 + n * 352;
  return svg(400, 160, `${label}. ${a}: ${av}. ${b}: ${bv}.`, [
    text(24, 34, a), text(376, 34, av, 'viz-n', 'end'),
    `<rect x="24" y="46" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="24" y="46" width="${X(parseFloat(av)) - 24}" height="14" rx="7" class="viz-ink"/>`,
    text(24, 98, b), text(376, 98, bv, 'viz-n', 'end'),
    `<rect x="24" y="110" width="352" height="14" rx="7" class="viz-track"/>`,
    `<rect x="24" y="110" width="${X(parseFloat(bv)) - 24}" height="14" rx="7" class="viz-acc"/>`,
    unit ? text(24, 152, unit, 'viz-s') : '',
  ].join(''));
}

// Stair traffic: 60% ascending, 40% descending.
export function stairs(v) {
  const W = 352, a = 0.6;
  return svg(400, 140, `${v.a} 60%, ${v.b} 40%.`, [
    `<rect x="24" y="40" width="${W * a - 3}" height="40" rx="10" class="viz-acc"/>`,
    `<rect x="${24 + W * a + 3}" y="40" width="${W * (1 - a) - 3}" height="40" rx="10" class="viz-ink-soft"/>`,
    text(36, 66, '60%', 'viz-n viz-on-acc'), text(24 + W * a + 15, 66, '40%', 'viz-n'),
    text(24, 108, v.a, 'viz-s'), text(376, 108, v.b, 'viz-s', 'end'),
  ].join(''));
}

// The 0–10 customer risk scale.
export function riskScale(v) {
  let cells = '';
  for (let i = 0; i <= 10; i++) cells += `<rect x="${24 + i * 32}" y="40" width="28" height="36" rx="6" class="viz-scale" style="--k:${i / 10}"/>${text(38 + i * 32, 96, String(i), 'viz-s', 'middle')}`;
  return svg(400, 130, `${v.label}: 0 to 10`, [cells, text(24, 28, v.low, 'viz-s'), text(376, 28, v.high, 'viz-s', 'end')].join(''));
}

// The two-hospital pipeline: A -> classifier -> reweighted training -> three horizons -> B.
export function lumbarDiagram(d) {
  const box = (x, y, w, h, s, cls = 'viz-box') => {
    const parts = String(s).split(/,\s+|，/);
    const lines = parts.map((p, i) => `<tspan x="${x + w / 2}" dy="${i ? 18 : 0}">${esc(p)}</tspan>`).join('');
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="${cls}"/><text x="${x + w / 2}" y="${y + h / 2 + 5 - (parts.length - 1) * 9}" class="viz-s" text-anchor="middle">${lines}</text>`;
  };
  return svg(640, 360, `${d.a} → ${d.b} → ${d.c} → ${d.d}, ${d.e}, ${d.f} → ${d.g}`, [
    box(24, 150, 150, 60, d.a), box(214, 150, 150, 60, d.b, 'viz-box viz-box--acc'), box(404, 60, 100, 48, d.d), box(404, 156, 100, 48, d.e), box(404, 252, 100, 48, d.f),
    `<path class="viz-line" fill="none" d="M174 180 H214 M364 180 H384 M384 84 V276 M384 84 H404 M384 180 H404 M384 276 H404 M504 84 H524 M504 180 H524 M504 276 H524 M524 84 V276"/>`,
    box(214, 266, 150, 44, d.c), `<path class="viz-line viz-line--dash" fill="none" d="M289 210 V266"/>`,
    text(568, 168, d.g.split(/,\s+|，/)[0], 'viz-n', 'middle'), text(568, 192, d.g.split(/,\s+|，/).slice(1).join(', ').trim(), 'viz-s', 'middle'),
    `<path class="viz-line" fill="none" d="M524 180 H540"/>`,
  ].join(''), 'viz--wide');
}

// River sites as a graph, upstream to downstream (a shape of the method, no data).
export function riverGraph(label) {
  const nodes = [[40, 60], [40, 150], [130, 105], [200, 40], [220, 160], [300, 100], [380, 70], [380, 150]];
  const edges = [[0, 2], [1, 2], [2, 5], [3, 5], [4, 5], [5, 6], [5, 7]];
  return svg(420, 200, label, [
    edges.map(([a, b]) => `<path class="viz-line" fill="none" marker-end="url(#rg-a)" d="M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}"/>`).join(''),
    `<defs><marker id="rg-a" viewBox="0 0 10 10" refX="16" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" class="viz-marker"/></marker></defs>`,
    nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" class="${i === 5 ? 'viz-acc' : 'viz-node'}"/>`).join(''),
  ].join(''));
}

// Aptuni's module graph: one vault, five modules.
export function moduleGraph(g) {
  const mods = [g.a, g.b, g.c, g.d, g.e];
  const cx = 210, cy = 130;
  const pts = mods.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [cx + Math.cos(a) * 140, cy + Math.sin(a) * 92]; });
  return svg(420, 260, `${g.root}: ${mods.join(', ')}`, [
    pts.map(([x, y]) => `<path class="viz-line" fill="none" d="M${cx} ${cy} L${x} ${y}"/>`).join(''),
    `<rect x="${cx - 70}" y="${cy - 22}" width="140" height="44" rx="22" class="viz-box viz-box--acc"/>${text(cx, cy + 5, g.root, 'viz-s viz-strong', 'middle')}`,
    pts.map(([x, y], i) => `<rect x="${x - 54}" y="${y - 17}" width="108" height="34" rx="17" class="viz-box"/>${text(x, y + 5, mods[i], 'viz-s', 'middle')}`).join(''),
  ].join(''));
}
