// One-off helper: resizes the original event photos into web-sized WebP files.
//
//   node scripts/optimize-images.mjs <folder-with-original-photos>
//
// Output goes to public/photos/<slug>-800.webp and <slug>-1600.webp.
// To add a photo: add a line to PHOTOS, run the script, then list the slug
// in content/site.ts.

import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// source file -> slug. `lift` brightens photos that were shot in dim light.
const PHOTOS = [
  { src: "hack5.jpg", slug: "heads-down" },
  { src: "hack3.jpg", slug: "hall" },
  { src: "hack8.jpg", slug: "red-hoodie" },
  { src: "hack9.jpg", slug: "cafeteria" },
  { src: "hack4.jpg", slug: "three-laptops" },
  { src: "hack2.jpg", slug: "final-words" },
  { src: "hack6.jpg", slug: "standing" },
  { src: "hack7.jpg", slug: "window-table" },
  { src: "DSC09730.jpg", slug: "headphones", lift: true },
  { src: "DSC09734.jpg", slug: "two-laptops", lift: true },
  { src: "DSC09738.jpg", slug: "long-table", lift: true },
  { src: "DSC09782.jpg", slug: "can-tower", lift: true },
  { src: "DSC09803.jpg", slug: "pairing", lift: true },
];

const WIDTHS = [800, 1600];
const sourceDir = process.argv[2];

if (!sourceDir) {
  console.error("Usage: node scripts/optimize-images.mjs <folder-with-original-photos>");
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "photos");
await mkdir(outDir, { recursive: true });

for (const { src, slug, lift } of PHOTOS) {
  const input = path.join(sourceDir, src);
  let size;
  for (const width of WIDTHS) {
    let image = sharp(input).rotate(); // honour EXIF orientation
    if (lift) image = image.normalise({ lower: 1, upper: 99 });
    const info = await image
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(outDir, `${slug}-${width}.webp`));
    size = info;
  }
  console.log(`${slug}: ${size.width}x${size.height}`);
}
