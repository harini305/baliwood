// Makes WebP web copies of the original Baliwood Bingin photos. Originals are never modified.
// Hero stills 2–4 are frames of the resort's own drone video IMG_0107 (1440×1080). That video
// carries a baked-in ~45% black overlay (white walls peak at 138/255), so its web copies are
// multiplied back by 1.8 to restore the daylight exposure of the photo shoot.
import sharp from 'sharp';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const SRC = 'docs/source-audit/original-assets';
const STILLS = 'docs/source-audit/video-stills';
const OUT = 'public/images';
mkdirSync(OUT, { recursive: true });

const HERO = [1920, 1440, 960];
const MID = [1280, 800];
const CARD = [960, 640];
const TILE = [720, 480];
const SMALL = [640];

// name: [source path, widths, options]
const list = {
  // §1 hero (1920 photo + three HD stills of the drone video)
  'hero-courtyard': [`${SRC}/2025_02_the-villa.jpg`, HERO],
  'hero-pool-steps': [`${STILLS}/IMG_0107_5.5s.png`, HERO, { lift: 1.8 }],
  'hero-courtyard-b': [`${STILLS}/IMG_0107_17s.png`, HERO, { lift: 1.8 }],
  'hero-pool-b': [`${STILLS}/IMG_0107_8s.png`, HERO, { lift: 1.8 }],
  // §2 resort explorer
  'resort-shala': [`${SRC}/2026_01_3.webp`, MID],
  'resort-spa': [`${SRC}/2025_02_The-Baliwood-Bingin-45.jpeg`, MID],
  'resort-pool': [`${SRC}/2025_04_baliwood-bingin14.jpeg`, MID],
  'resort-lounge': [`${SRC}/2025_02_The-Baliwood-Bingin-56.jpeg`, MID],
  'resort-entrance': [`${SRC}/2025_02_The-Baliwood-Bingin-46.jpeg`, SMALL],
  // §3 room covers
  'room-balcony': [`${SRC}/2025_02_Deluxe-studio.jpg`, CARD],
  'room-garden': [`${SRC}/2025_02_Premium-double-room-with-terrace.jpg`, CARD],
  'room-poolside': [`${SRC}/2025_02_The-Baliwood-Bingin-14.jpeg`, CARD],
  'room-twin': [`${SRC}/2025_02_Superior-twin-room-with-balcony.jpg`, CARD],
  'room-suite': [`${SRC}/2025_02_Baliwood-Pool-Suites.jpg`, CARD],
  // §4 villa
  'villa-poster': [`${STILLS}/IMG_0107_8s.png`, [1440], { lift: 1.8 }],
  'villa-kitchen': [`${SRC}/2025_02_The-Baliwood-Bingin-53.jpeg`, SMALL],
  'villa-lounge': [`${SRC}/2025_02_The-Baliwood-Bingin-57.jpeg`, SMALL],
  'villa-aerial': [`${SRC}/2025_04_baliwood-bingin10.jpeg`, SMALL],
  // §5 wellness panels
  'well-yoga': [`${SRC}/2025_04_baliwood-bingin1-2.jpeg`, MID],
  'well-spa': [`${SRC}/2025_02_The-Baliwood-Bingin-52.jpeg`, MID],
  'well-retreats': [`${SRC}/2025_04_baliwood-bingin5-1.jpeg`, MID],
  'well-occasions': [`${SRC}/2025_02_The-Baliwood-Bingin-55.jpeg`, MID],
  // §6 Bingin mosaic
  'bingin-surf': [`${SRC}/2024_08_DSC1164-3-Large.jpeg`, TILE],
  'bingin-sunset-swim': [`${SRC}/2024_08_DSC8500-Large.jpeg`, TILE],
  'bingin-cliffs': [`${SRC}/2024_08_DSC2180-Large.jpeg`, TILE],
  'bingin-reef': [`${SRC}/2024_08_DJI_0705-Large-2.jpeg`, TILE],
  'bingin-cave': [`${SRC}/2024_08_DSC0229-Large.jpeg`, TILE],
  'bingin-sunset': [`${SRC}/2024_08_DSC1266-Large.jpeg`, TILE],
  // §7
  'stay-entrance': [`${SRC}/2025_02_The-Baliwood-Bingin-46.jpeg`, MID],
};

// Room galleries (7 photos each, from the room pages) for the lightbox.
const content = JSON.parse(readFileSync('docs/source-audit/data/site-content.json', 'utf8'));
for (const room of content.rooms) {
  room.gallery.forEach((file, i) => {
    list[`gal-${room.id}-${i + 1}`] = [`${SRC}/${file}`, [1280, 360]];
  });
}

const report = [];
for (const [name, [src, widths, opts = {}]] of Object.entries(list)) {
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    let img = sharp(src).rotate().resize({ width, withoutEnlargement: true });
    if (opts.lift) img = img.linear(opts.lift, 0);
    const out = path.join(OUT, `${name}-${w}.webp`);
    const info = await img.webp({ quality: w >= 1280 ? 80 : 82, effort: 5 }).toFile(out);
    report.push(`${name}-${w}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }
}

// Logo: transparent original, trimmed, two heights.
for (const h of [120, 240]) {
  await sharp(`${SRC}/2024_04_B-logo-e1723036510818.png`).resize({ height: h }).webp({ quality: 90 }).toFile(path.join(OUT, `logo-b-${h}.webp`));
}
await sharp(`${SRC}/2024_04_B-logo-e1723036510818.png`).png().toFile(path.join(OUT, 'logo-b.png'));
console.log(report.join('\n'));
console.log(report.length, 'files');
