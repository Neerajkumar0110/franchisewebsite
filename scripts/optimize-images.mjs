// One-time image pipeline: real product screenshots (captured from the live
// sites) → WebP in public/screenshots, logo + favicon + Open Graph image.
// Run: npm run images   (sources live in assets-src/)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'assets-src';
mkdirSync('public/screenshots', { recursive: true });

const shots = ['franchisex-home', 'clcone-login', 'aptitude', 'fx-become', 'fx-franchise', 'fx-services', 'fx-listbrand', 'fx-contact', 'clc-employee'];
for (const name of shots) {
  await sharp(`${SRC}/${name}.png`).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/screenshots/${name}.webp`);
  await sharp(`${SRC}/${name}.png`).resize({ width: 720 }).webp({ quality: 78 }).toFile(`public/screenshots/${name}-sm.webp`);
}

// logos (silver lettering for dark backgrounds, navy for light)
await sharp(`${SRC}/clc-logo-light.png`).resize({ height: 96 }).png({ compressionLevel: 9 }).toFile('src/assets/clc-logo-light.png');
await sharp(`${SRC}/clc-logo-dark.png`).resize({ height: 96 }).png({ compressionLevel: 9 }).toFile('src/assets/clc-logo-dark.png');
await sharp(`${SRC}/clc-mark.png`).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('src/assets/clc-mark.png');

// favicons
await sharp(`${SRC}/clc-mark.png`).resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon-32.png');
await sharp(`${SRC}/clc-mark.png`).resize(180, 180, { fit: 'contain', background: { r: 7, g: 11, b: 23, alpha: 1 } }).png().toFile('public/apple-touch-icon.png');

// Open Graph 1200×630: the logo on the site's ground, over a real screenshot
const bg = await sharp(`${SRC}/franchisex-home.png`).resize(1200, 630, { fit: 'cover', position: 'top' }).modulate({ brightness: 0.45 }).toBuffer();
const logo = await sharp(`${SRC}/clc-logo-light.png`).resize({ width: 640 }).toBuffer();
await sharp(bg).composite([{ input: logo, gravity: 'center' }]).jpeg({ quality: 84 }).toFile('public/og-image.jpg');
console.log('images done');
