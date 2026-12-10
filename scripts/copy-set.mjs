// Lead's small fixes after a writer ticket: node scripts/copy-set.mjs <file.yaml> <fixes.json>
// fixes.json: [["dotted.path.0.key", "new value"], ...]. Keeps the rest of the file as written.
import { readFileSync, writeFileSync } from 'node:fs';
import YAML from 'yaml';
const [file, fixes] = process.argv.slice(2);
const doc = YAML.parseDocument(readFileSync(file, 'utf8'));
for (const [p, v] of JSON.parse(readFileSync(fixes, 'utf8'))) {
  const keys = p.split('.').map((k) => (/^\d+$/.test(k) ? Number(k) : k));
  if (!doc.hasIn(keys)) throw new Error(`no such key: ${p}`);
  doc.setIn(keys, v);
}
writeFileSync(file, doc.toString({ lineWidth: 0 }));
console.log(`${file}: ${JSON.parse(readFileSync(fixes, 'utf8')).length} fixes`);
