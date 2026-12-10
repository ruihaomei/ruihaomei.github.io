// Lead's verification of a writer reply: key structure, list lengths, numbers, changed lines.
// Usage: node scripts/copy-diff.mjs <base.yaml> <candidate.yaml> [--show]
import { readFileSync } from 'node:fs';
import YAML from 'yaml';
const [a, b] = process.argv.slice(2);
const show = process.argv.includes('--show');
const A = YAML.parse(readFileSync(a, 'utf8')), B = YAML.parse(readFileSync(b, 'utf8'));
const site = YAML.parse(readFileSync('content/site.yaml', 'utf8'));
const flat = (o, p = '', out = {}) => { if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) flat(v, p ? `${p}.${k}` : k, out); } else out[p] = o; return out; };
const fa = flat(A), fb = flat(B);
const missing = Object.keys(fa).filter((k) => !(k in fb)), extra = Object.keys(fb).filter((k) => !(k in fa));
console.log(`keys: base ${Object.keys(fa).length}, candidate ${Object.keys(fb).length}; missing ${missing.length}, extra ${extra.length}`);
missing.slice(0, 40).forEach((k) => console.log('  MISSING', k));
extra.slice(0, 40).forEach((k) => console.log('  EXTRA  ', k));
const nums = new Set(site.numbers);
const re = /\d[\d,]*(?:\.\d+)?/g;
let bad = 0;
for (const [k, v] of Object.entries(fb)) {
  if (typeof v !== 'string' || /(^|\.)(href|src|id)$/.test(k)) continue;
  for (const n of v.match(re) || []) {
    const clean = n.replace(/,$/, '');
    if (/^(20[0-3]\d)$/.test(clean) || nums.has(clean)) continue;
    if (/ZL 2026|pp\. 857|123283|SHA-256|0721002|0750651|Article/.test(v) && /^(1|0721002\.2|0750651\.5|857|863|123283|256)$/.test(clean)) continue;
    bad++; console.log(`  NUMBER ${clean} in ${k}: ${v.slice(0, 90)}`);
  }
}
console.log(`unlisted numbers: ${bad}`);
if (show) for (const k of Object.keys(fa)) if (k in fb && fa[k] !== fb[k] && typeof fa[k] === 'string') console.log(`\n~ ${k}\n  - ${fa[k]}\n  + ${fb[k]}`);
