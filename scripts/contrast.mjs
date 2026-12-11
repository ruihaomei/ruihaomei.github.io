// Contrast of every text pair in each world palette: node scripts/contrast.mjs [world]
// Body text needs 7:1 (the design gate's rule), captions and labels 4.5:1, a button's text 4.5:1.
import { readFileSync, readdirSync } from 'node:fs';
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const L = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * lin(n >> 16 & 255) + 0.7152 * lin(n >> 8 & 255) + 0.0722 * lin(n & 255); };
const C = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const PAIRS = [ // [text, ground, need]
  ['p-ink', 'p-bg', 7], ['p-muted', 'p-bg', 4.5], ['p-ink', 'p-surface', 7], ['p-action-ink', 'p-action', 4.5],
  ['p-inv-ink', 'p-inv-bg', 7], ['p-inv-muted', 'p-inv-bg', 4.5], ['p-inv-action-ink', 'p-inv-action', 4.5],
  ['ground-ink', 'ground-bg', 7], ['ground-muted', 'ground-surface', 4.5], ['ground-accent', 'ground-surface', 4.5],
];
let bad = 0;
for (const f of readdirSync('content/themes').filter((x) => !process.argv[2] || x === `${process.argv[2]}.css`)) {
  const v = {};
  for (const m of readFileSync(`content/themes/${f}`, 'utf8').matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)) v[m[1]] = m[2];
  const row = PAIRS.map(([a, b, need]) => { const c = C(v[a], v[b]); if (c < need) bad++; return `${c < need ? '✗' : ' '} ${a}/${b} ${c.toFixed(2)}`; });
  console.log(`${f}\n  ${row.join('\n  ')}`);
}
console.log(bad ? `${bad} pair(s) below their need` : 'all pairs pass');
process.exit(bad ? 1 : 0);
