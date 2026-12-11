// Builds the static site into dist/: renders every page in both languages from content/,
// copies public/ (design kit, fonts, images, CVs), bundles src/fx/*.ts into /js/site.js.
// Usage: node scripts/build.mjs   (npm run build). Never edit dist/ by hand.
import { readFile, writeFile, mkdir, cp, rm, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import YAML from 'yaml';
import * as esbuild from 'esbuild';
import { page } from '../src/templates/layout.mjs';
import { home } from '../src/templates/home.mjs';
import * as W from '../src/templates/worlds.mjs';

const read = async (p) => YAML.parse(await readFile(p, 'utf8'));
const site = await read('content/site.yaml');
const events = await read('content/events.yaml');
const imgs = existsSync('public/img/manifest.json') ? JSON.parse(await readFile('public/img/manifest.json', 'utf8')) : {};
const theme = {};
for (const f of await readdir('content/themes')) theme[f.replace('.css', '')] = await readFile(`content/themes/${f}`, 'utf8');
const langs = ['en', ...(existsSync('content/copy/zh.yaml') ? ['zh'] : [])];
const copy = {};
for (const l of langs) copy[l] = await read(`content/copy/${l}.yaml`);

// page id -> [path, theme, world id, nav current, moments, deal summary, render]
const PAGES = [
  ['home', '/', 'home', 'home', null, ['liquid-hover', 'counter-rolls'], 'hero split; palette owner set: sky blue, white, hot pink (70/25/5); type instrument; radius soft; buttons tonal; nav-mega; footer-dark; close-type; rhythm space; mark initial', home],
  ['research', '/research/', 'research', 'research', 'research', ['pinned-chapters'], 'hero centred; palette cobalt, paper, lime (70/25/5); the effect: thin-film interference ground in the hero window', W.research],
  ['industry', '/industry/', 'industry', 'industry', 'industry', [], 'hero triptych; palette emerald, paper, gold (70/25/5)', W.industry],
  ['tools', '/open-source/', 'tools', 'tools', 'tools', [], 'hero collage; palette sunflower, paper and navy, cobalt (70/25/5)', W.tools],
  ['aptuni', '/aptuni/', 'aptuni', 'aptuni', 'aptuni', [], "hero split; palette Aptuni's own brand colours, light main, navy bands, cyan accent", W.aptuni],
  ['lens', '/lens/', 'lens', 'lens', 'lens', [], 'hero photo; palette darkroom cherry, paper, amber (70/25/5)', W.lens],
  ['people', '/people/', 'people', 'people', 'people', [], 'hero collage; palette terracotta, paper, sunshine (70/25/5)', W.people],
  ['cv', '/cv/', 'home', 'cv', null, [], 'hero statement', W.cvPage],
  ['notfound', '/404/', 'home', 'notfound', null, [], 'hero statement', W.notFound],
];

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
await mkdir('dist/css', { recursive: true });
await cp('src/styles/site.css', 'dist/css/site.css');

for (const lang of langs) {
  const t = copy[lang];
  for (const [id, p, th, world, current, moments, deal, render] of PAGES) {
    const pagePath = lang === 'zh' ? '/zh' + p : p;
    const body = render({ site, t, lang, imgs, events });
    const html = page({ site, t, lang, page: id, theme: theme[th], moments, world, current, pagePath, body, deal });
    const dir = `dist${pagePath}`;
    await mkdir(dir, { recursive: true });
    await writeFile(`${dir}index.html`, html);
    if (id === 'notfound' && lang === 'en') await writeFile('dist/404.html', html);
  }
}

await esbuild.build({
  entryPoints: ['src/fx/site.ts'], bundle: true, format: 'esm', minify: true, target: 'es2020',
  outfile: 'dist/js/site.js', logLevel: 'warning', legalComments: 'none',
});
await writeFile('dist/.nojekyll', '');
console.log(`built ${langs.length * PAGES.length} pages (${langs.join(', ')}) into dist/`);
