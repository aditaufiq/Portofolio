// Optimasi gambar karya untuk web.
// Pakai: node scripts/prepare-assets.mjs <folder-berisi-file-mentah>
// Menghasilkan public/works/<slug>.webp (lightbox) dan <slug>-tex.webp (tekstur 3D, lebih kecil).
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

const raw = process.argv[2];
if (!raw) {
  console.error('Usage: node scripts/prepare-assets.mjs <raw-dir>');
  process.exit(1);
}

const out = path.resolve('public/works');
const media = path.resolve('public/media');
await mkdir(out, { recursive: true });
await mkdir(media, { recursive: true });

// file mentah -> slug (+ crop opsional dalam piksel sumber)
const images = [
  { src: 'lies.jpg', slug: 'lies' },
  { src: 'dkv.png', slug: 'getaway-car' },
  { src: 'foto2.jpg', slug: 'show-with-glow' },
  { src: 'foto3.jpg', slug: 'byrslf' },
  { src: 'foto1.jpg', slug: 'indos-burger' },
  { src: 'fastfashion-p1.png', slug: 'fast-fashion' },
  { src: 'printad2023-p1.png', slug: 'dont-waste-me', crop: { left: 152, top: 152, width: 952, height: 1346 } },
  { src: 'toogood-p1.png', slug: 'too-good-to-waste' },
  { src: 'finalist.png', slug: 'proof-finalist' },
];

for (const img of images) {
  let base = sharp(path.join(raw, img.src)).rotate();
  if (img.crop) base = base.extract(img.crop);
  const buf = await base.toBuffer();
  await sharp(buf)
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${img.slug}.webp`));
  await sharp(buf)
    .resize({ width: 768, height: 768, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(out, `${img.slug}-tex.webp`));
  console.log('ok', img.slug);
}

for (const [src, dest] of [
  ['milo.mp4', 'milo-animation.mp4'],
  ['radio-ilm.mp3', 'radio-ilm.mp3'],
  ['radio-komersil.mp3', 'radio-komersil.mp3'],
]) {
  await copyFile(path.join(raw, src), path.join(media, dest));
  console.log('ok', dest);
}
