// Converts PNG images in /public to optimized WebP (run: npm run images)
import sharp from 'sharp';
import { readdir, unlink } from 'node:fs/promises';
import path from 'node:path';

const jobs = [
  { dir: 'public', files: ['pf1.png', 'pf2.png'], width: 900 },
  { dir: 'public/projects', files: null, width: 1400 },
];

for (const { dir, files, width } of jobs) {
  const list = files ?? (await readdir(dir)).filter((f) => f.endsWith('.png'));
  for (const f of list) {
    const src = path.join(dir, f);
    const out = src.replace(/\.png$/, '.webp');
    const info = await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    await unlink(src);
    console.log(`${src} -> ${out} (${Math.round(info.size / 1024)} KB)`);
  }
}
