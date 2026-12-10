// Dev helper: one contact sheet of a shot folder's tiles. node scripts/sheet.mjs <tiles dir> <out.jpg>
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
const [dir, out, cols = 2] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort();
const W = 720, H = 450, C = Number(cols), R = Math.ceil(files.length / C);
const tiles = await Promise.all(files.map(async (f, i) => ({ input: await sharp(`${dir}/${f}`).resize(W, H).toBuffer(), left: (i % C) * W, top: Math.floor(i / C) * H })));
await sharp({ create: { width: W * C, height: H * R, channels: 3, background: '#000' } }).composite(tiles).jpeg({ quality: 78 }).toFile(out);
console.log(out, files.length);
