// Fetches the registered free-licensed photos and writes web-ready JPEGs to
// public/images (next/image serves AVIF/WebP from these at runtime).
// Also builds the transparent logo from the original "ALOK VVS logo.png".
// Usage: node scripts/optimize-images.mjs [path-to-original-logo.png]
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "images");
await mkdir(out, { recursive: true });

const mediaSource = await readFile(path.join(root, "src/content/media.ts"), "utf8");
const items = [...mediaSource.matchAll(/src: "\/images\/([^"]+)",\s*width: (\d+),\s*height: (\d+),[\s\S]*?origin: "([^"]+)"/g)];

for (const [, file, width, height, origin] of items) {
  const url = `${origin}?w=${width}&h=${height}&fit=crop&crop=entropy&fm=jpg&q=85`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${url}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await sharp(buffer)
    .resize(Number(width), Number(height), { fit: "cover" })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(path.join(out, file));
  console.log("image", file);
}

// Logo: crop away the scan frame, turn the near-white background transparent,
// keep the original artwork and colour untouched.
const logoSrc = process.argv[2];
if (logoSrc) {
  const { data, info } = await sharp(logoSrc).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.from(data);
  for (let i = 0; i < px.length; i += 4) {
    const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    // Ink pixels are blue (b clearly > r). Everything else that is light becomes transparent;
    // dark grey frame lines (r≈g≈b) are removed as well.
    const isInk = b - r > 40;
    if (!isInk) { px[i + 3] = 0; continue; }
    // Anti-aliased edges: alpha from distance to white.
    const alpha = Math.min(255, Math.max(0, Math.round((255 - lum) * 1.6)));
    px[i + 3] = alpha;
  }
  const transparent = sharp(px, { raw: info }).png();
  const trimmed = await sharp(await transparent.toBuffer()).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
  await writeFile(path.join(root, "public", "brand", "alok-vvs-logo.png"), trimmed.data);
  // Display-size versions for the header/footer.
  await sharp(trimmed.data).resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(path.join(root, "public", "brand", "alok-vvs-logo-640.png"));
  // White version for dark backgrounds (same artwork, recoloured).
  const { data: d2, info: i2 } = await sharp(trimmed.data).resize({ width: 640 }).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < d2.length; i += 4) { d2[i] = 255; d2[i + 1] = 255; d2[i + 2] = 255; }
  await sharp(d2, { raw: i2 }).png({ compressionLevel: 9 }).toFile(path.join(root, "public", "brand", "alok-vvs-logo-white-640.png"));
  console.log("logo", trimmed.info.width + "x" + trimmed.info.height);
}
