// Converts the source pictures in assets-src/ into responsive WebP files under public/img/
// and writes public/img/manifest.json ({ name: { w, h, widths } }) for the templates.
// Run: npm run images (after adding or replacing a picture). Outputs are committed.
// Add a picture: put the source in assets-src/, add one line to JOBS, run npm run images.
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';

// [name, source (first that exists), widths, options]
const JOBS = [
  ['portrait', ['assets-src/photos/portrait-final.png', 'assets-src/photos/portrait-retouched.png'], [480, 800, 1200]],
  ['lens-aurora', ['assets-src/lens/aurora-2560.png', 'assets-src/lens/aurora.jpg'], [800, 1440, 2560]],
  ['lens-alps', ['assets-src/lens/alps-2048.png', 'assets-src/lens/alps.jpg'], [640, 1024, 2048]],
  ['lens-church', ['assets-src/lens/castle.jpg'], [480, 768]],
  ['lens-clock', ['assets-src/lens/clock.png'], [640, 1280, 1642]],
  ['lens-nordic', ['assets-src/lens/nordic.jpg'], [640, 1086]],
  ['lens-newton', ['assets-src/lens/newton.jpg'], [480, 768]],
  ['lens-goosefair', ['assets-src/lens/goosefair.jpg'], [640, 1280, 2048]],
  ['lens-path', ['assets-src/lens/path.jpg'], [480, 768]],
  ['lens-square', ['assets-src/lens/pd.jpg'], [640, 1024]],
  ['fig-sic-finesse', ['assets-src/research/sic-finesse-bias.png'], [800, 1400, 2200]],
  ['fig-lunar-cone', ['assets-src/research/lunar-mc-cone.png'], [800, 1400, 2400]],
  ['fig-lunar-fraction', ['assets-src/research/lunar-elevator-fraction.png'], [800, 1400, 2357]],
  ['shot-ctffr-single', ['assets-src/projects/ctffr-single.png'], [720, 1440]],
  ['shot-ctffr-batch', ['assets-src/projects/ctffr-batch.png'], [720, 1440]],
  ['shot-vibeswitch', ['assets-src/projects/vibeswitch-hero.png'], [640, 1280]],
  ['shot-hervengeance', ['assets-src/projects/her-vengeance.png'], [720, 1440]],
  ...['aurora', 'departure-board', 'halftone-dawn', 'honu-lagoon', 'koi-mosaic', 'night-reef', 'paper-garden'].map((s) => [
    `vibe-${s}`, [`assets-src/projects/vibe-${s}.webp`], [800],
  ]),
];

await mkdir('public/img', { recursive: true });
const manifest = {};
for (const [name, sources, widths, opts = {}] of JOBS) {
  const src = sources.find((s) => existsSync(s));
  if (!src) { console.warn(`skip ${name}: no source yet (${sources[0]})`); continue; }
  const meta = await sharp(src).rotate().metadata();
  const W = meta.autoOrient?.width ?? meta.width, H = meta.autoOrient?.height ?? meta.height;
  const ws = widths.filter((w) => w <= W);
  if (!ws.length) ws.push(W);
  for (const w of ws) {
    let p = sharp(src).rotate().resize({ width: w });
    if (opts.flatten) p = p.flatten({ background: opts.flatten });
    await p.webp({ quality: w > 1500 ? 74 : 80 }).toFile(`public/img/${name}-${w}.webp`);
  }
  manifest[name] = { w: W, h: H, widths: ws, src };
  console.log(`${name}: ${ws.join(', ')} from ${src}`);
}
await writeFile('public/img/manifest.json', JSON.stringify(manifest, null, 1));
