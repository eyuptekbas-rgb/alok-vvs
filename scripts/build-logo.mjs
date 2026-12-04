// Builds every logo derivative from the owner's new logo file:
//   public/brand/ALOK VVS Watermark-Free Logo.png   (source — never modified; note the spaces)
// Output (web-safe names, no spaces):
//   public/brand/alok-vvs-logo-v2.png            trimmed, full resolution (JSON-LD logo)
//   public/brand/alok-vvs-logo-v2-640.png        640 px wide (header, sharing card)
//   public/brand/alok-vvs-logo-v2-white-640.png  white version (640 px)
//   public/brand/alok-vvs-logo-v2-white.png      white version, full resolution (footer)
//   src/app/icon.png, src/app/apple-icon.png, public/icon-192.png, public/icon-512.png
//                                                the logo's own droplet, original colours
// Proportions are kept (only transparent margin is trimmed); transparency is kept.
// Usage: node scripts/build-logo.mjs
import sharp from "sharp";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "public", "brand", "ALOK VVS Watermark-Free Logo.png");
const brand = (f) => path.join(root, "public", "brand", f);

// 1. Trim the transparent margin (alpha threshold only — artwork untouched).
const trimmed = await sharp(source).ensureAlpha().trim({ threshold: 1 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
await sharp(trimmed.data).toFile(brand("alok-vvs-logo-v2.png"));
await sharp(trimmed.data).resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(brand("alok-vvs-logo-v2-640.png"));

// 2. White version: same alpha mask, every pixel white.
const { data, info } = await sharp(trimmed.data).resize({ width: 640 }).raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) data[i] = data[i + 1] = data[i + 2] = 255;
await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(brand("alok-vvs-logo-v2-white-640.png"));
// Full-resolution white version (the footer renders the logo up to 360 px wide → 720 px on 2× screens).
const full = await sharp(trimmed.data).raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < full.data.length; i += 4) full.data[i] = full.data[i + 1] = full.data[i + 2] = 255;
await sharp(full.data, { raw: full.info }).png({ compressionLevel: 9 }).toFile(brand("alok-vvs-logo-v2-white.png"));

// 3. Icons: the droplet from the source (measured box x 1849–2111, y 120–502), centred on white.
const droplet = await sharp(source).extract({ left: 1849, top: 120, width: 263, height: 383 }).png().toBuffer();
async function icon(size, file, padding = 0.14) {
  const inner = Math.round(size * (1 - 2 * padding));
  const glyph = await sharp(droplet).resize({ height: inner, width: inner, fit: "inside" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: glyph, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}
await icon(512, path.join(root, "src", "app", "icon.png"));
await icon(180, path.join(root, "src", "app", "apple-icon.png"));
await icon(192, path.join(root, "public", "icon-192.png"));
await icon(512, path.join(root, "public", "icon-512.png"));

console.log(`logo v2 ${trimmed.info.width}x${trimmed.info.height} (ratio ${(trimmed.info.width / trimmed.info.height).toFixed(4)}) + white + 4 icons`);
