import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const directory = "public/images/optimized";
await fs.mkdir(directory, { recursive: true });
const manifest = {};
for (const file of (await fs.readdir("public/images")).sort()) {
  if (!/\.(webp|jpe?g|png)$/i.test(file) || /zalo|qr/i.test(file)) continue;
  const bytes = await fs.readFile(path.join("public/images", file));
  const meta = await sharp(bytes).metadata();
  if (!meta.width || !meta.height) continue;
  const variants = [];
  for (const width of [...new Set([320, 640, 960, Math.min(meta.width, 1600)].filter(w => w <= meta.width))].sort((a,b) => a-b)) {
    const result = await sharp(bytes).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const hash = createHash("sha256").update(result).digest("hex").slice(0,12);
    const name = `${path.parse(file).name}-${width}-${hash}.webp`;
    await fs.writeFile(path.join(directory, name), result);
    variants.push({ width, src: `/images/optimized/${name}` });
  }
  manifest[`/images/${file}`] = { width: meta.width, height: meta.height, src: variants.at(-1).src, srcSet: variants.map(v => `${v.src} ${v.width}w`).join(", ") };
}
const share = await sharp("public/og.png").jpeg({ quality: 85, mozjpeg: true }).toBuffer();
const shareName = `share-${createHash("sha256").update(share).digest("hex").slice(0,12)}.jpg`;
await fs.writeFile(path.join(directory, shareName), share);
await fs.writeFile("lib/image-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
await fs.writeFile("lib/share-image.json", JSON.stringify({ url: `/images/optimized/${shareName}`, width: 1734, height: 907, bytes: share.length }, null, 2) + "\n");
console.log(JSON.stringify({ images: Object.keys(manifest).length, shareBytes: share.length }));
