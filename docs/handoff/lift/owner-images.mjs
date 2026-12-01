// Swaps the owner's transparent product images (1 Dec 2026) into the repo. Run from the repository root:
//   node docs/handoff/lift/owner-images.mjs <catalog folder> && node docs/handoff/lift/manifest.mjs
// then update the cut-out sizes in src/components/inside/showcase.ts and src/components/products-inside/stages.ts.
import { createRequire } from "node:module";
import { readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const repo = process.cwd();
const require = createRequire(path.join(repo, "package.json"));
const sharp = require("sharp");

const SRC = path.resolve(process.argv[2] ?? "AIMS-UAE-transparent-product-catalog") + "/";
const CAP = 1200;
const KEEP = new Set(["speedface-v5l-p", "zkteco-speedface-v5l-qr", "speedface-v5l"]);
const CUTOUT_ALIAS = { "zkteco-tl800": "zkteco-tl800-wi-fi-smart-digital-lock" };

// slug -> absolute png path (primary views only)
const csv = readFileSync(SRC + "product-index.csv", "utf8")
  .replace(/^﻿/, "")
  .trim()
  .split(/\r?\n/);
const header = csv[0].split(",");
const parseLine = (l) => {
  const out = [];
  let cur = "",
    q = false;
  for (const ch of l) {
    if (ch === '"') q = !q;
    else if (ch === "," && !q) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
};
const map = { product: {}, software: {} };
for (const line of csv.slice(1)) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [header[i], v]));
  if (r.View !== "Primary") continue;
  const seg = r["Product page"].replace(/\/$/, "").split("/");
  const kind = seg.at(-2) === "product" ? "product" : "software";
  map[kind][seg.at(-1)] = SRC + r["PNG path"];
}

/** Trimmed, capped RGBA buffer of the new image. */
async function load(file) {
  const img = sharp(file).ensureAlpha();
  const { width, height } = await img.metadata();
  const long = Math.max(width, height);
  const pipe =
    long > CAP
      ? img.resize({ width: width >= height ? CAP : null, height: height > width ? CAP : null, kernel: "lanczos3" })
      : img;
  const { data, info } = await pipe.png().toBuffer({ resolveWithObject: true });
  return { buf: data, w: info.width, h: info.height };
}

/** Bounding box of the product in an old studio photo (non-white, non-transparent pixels). */
async function oldBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width,
    y0 = info.height,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
      if (a > 24 && Math.min(r, g, b) < 238) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  return { W: info.width, H: info.height, box: x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } };
}

/** The new image contained in the old photo's product box, on a transparent canvas of the recorded size. */
async function canvasLike(newFile, oldFile, W, H, out) {
  const old = await oldBox(oldFile);
  if (old.W !== W || old.H !== H) console.warn("size mismatch", oldFile, old.W, old.H, W, H);
  const box = old.box ?? { x: W * 0.05, y: H * 0.05, w: W * 0.9, h: H * 0.9 };
  const n = await sharp(newFile).metadata();
  const k = Math.min(box.w / n.width, box.h / n.height);
  const w = Math.max(1, Math.round(n.width * k)),
    h = Math.max(1, Math.round(n.height * k));
  const piece = await sharp(newFile).ensureAlpha().resize(w, h, { kernel: "lanczos3" }).png().toBuffer();
  const left = Math.round(Math.min(Math.max(box.x + (box.w - w) / 2, 0), W - w));
  const top = Math.round(Math.min(Math.max(box.y + (box.h - h) / 2, 0), H - h));
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: piece, left, top }])
    .webp({ quality: 88, alphaQuality: 100, effort: 6 })
    .toFile(out);
}

const report = { cutouts: {}, productCutouts: 0, products: 0, software: 0, skipped: [] };

// 1. Stage cut-outs (PNG)
for (const f of readdirSync("public/images/cutouts").filter((f) => f.endsWith(".png"))) {
  const name = f.slice(0, -4);
  const slug = CUTOUT_ALIAS[name] ?? name;
  if (KEEP.has(name) || KEEP.has(slug)) {
    report.skipped.push(`cutouts/${f}`);
    continue;
  }
  const src = map.product[slug];
  if (!src) {
    report.skipped.push(`cutouts/${f} (no source)`);
    continue;
  }
  const { buf, w, h } = await load(src);
  await sharp(buf).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(`public/images/cutouts/${f}`);
  report.cutouts[name] = [w, h];
}

// 2. Product-page cut-outs (WebP, tight)
for (const f of readdirSync("public/images/product-cutouts").filter((f) => f.endsWith(".webp"))) {
  const name = f.slice(0, -5);
  if (KEEP.has(name)) {
    report.skipped.push(`product-cutouts/${f}`);
    continue;
  }
  const src = map.product[name];
  if (!src) {
    report.skipped.push(`product-cutouts/${f} (no source)`);
    continue;
  }
  const { buf } = await load(src);
  await sharp(buf).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(`public/images/product-cutouts/${f}`);
  report.productCutouts++;
}

// 3. Catalogue photos, kept at the size content/*.json records
const products = JSON.parse(readFileSync("content/products.json", "utf8"));
for (const p of products) {
  if (KEEP.has(p.slug)) {
    report.skipped.push(`products/${p.slug}`);
    continue;
  }
  const im = p.images[0];
  const src = map.product[p.slug];
  if (!im || !src) {
    report.skipped.push(`products/${p.slug} (no source)`);
    continue;
  }
  const file = path.join("public", im.src);
  const tmp = file + ".old";
  writeFileSync(tmp, readFileSync(file));
  await canvasLike(src, tmp, im.width, im.height, file);
  unlinkSync(tmp);
  report.products++;
}
const software = JSON.parse(readFileSync("content/software.json", "utf8"));
for (const s of software) {
  const src = map.software[s.slug];
  if (!s.image || !src) {
    report.skipped.push(`software/${s.slug} (no source)`);
    continue;
  }
  const file = path.join("public", s.image.src);
  const tmp = file + ".old";
  writeFileSync(tmp, readFileSync(file));
  await canvasLike(src, tmp, s.image.width, s.image.height, file);
  unlinkSync(tmp);
  report.software++;
}
console.log(JSON.stringify(report, null, 1));
