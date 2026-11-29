// finish.py in Node (sharp, which Next already ships), for machines without numpy and scipy: cleans a Vision subject
// lift for a dark stage. Removes the white the soft edge picked up from the studio background, tightens the edge,
// recovers the true colour of partly transparent pixels, crops to the subject and writes WebP with alpha.
// Usage: node finish.mjs raw.png out.webp
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;
const at = (x, y) => y * W + x;

const alpha = new Float32Array(N);
for (let i = 0; i < N; i++) alpha[i] = data[i * 4 + 3] / 255;

// The outline band (within ~4 px of the background): near-white, grey pixels there are studio white the mask kept,
// so they fade out in proportion to how white they are. Product whites further in are untouched.
let solid = new Uint8Array(N);
for (let i = 0; i < N; i++) solid[i] = alpha[i] > 0.5 ? 1 : 0;
let inner = solid;
for (let k = 0; k < 4; k++) {
  const next = new Uint8Array(N);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = at(x, y);
      next[i] = inner[i] & inner[i - 1] & inner[i + 1] & inner[i - W] & inner[i + W];
    }
  }
  inner = next;
}
for (let i = 0; i < N; i++) {
  if (!solid[i] || inner[i]) continue;
  const r = data[i * 4];
  const g = data[i * 4 + 1];
  const b = data[i * 4 + 2];
  const light = Math.min(r, g, b);
  const grey = Math.max(r, g, b) - light < 18;
  if (!grey) continue;
  const fade = Math.min(1, Math.max(0, (light - 205) / 40));
  alpha[i] *= 1 - fade;
}

// A 2 x 2 minimum pulls the edge in by a pixel, then the soft edge tightens.
const eroded = new Float32Array(N);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    let m = alpha[at(x, y)];
    if (x > 0) m = Math.min(m, alpha[at(x - 1, y)]);
    if (y > 0) m = Math.min(m, alpha[at(x, y - 1)]);
    if (x > 0 && y > 0) m = Math.min(m, alpha[at(x - 1, y - 1)]);
    eroded[at(x, y)] = m;
  }
}

const out = Buffer.alloc(N * 4);
let x0 = W;
let y0 = H;
let x1 = -1;
let y1 = -1;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = at(x, y);
    const a = eroded[i];
    const a2 = Math.min(1, Math.max(0, (a - 0.12) / 0.88));
    for (let c = 0; c < 3; c++) {
      const v = data[i * 4 + c];
      // Pixels mixed with the white background: take the white back out.
      const fg = a > 0.98 ? v : (v - (1 - a) * 255) / Math.max(a, 1e-3);
      out[i * 4 + c] = Math.min(255, Math.max(0, Math.round(fg)));
    }
    out[i * 4 + 3] = Math.round(a2 * 255);
    if (a2 > 0) {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
  }
}
if (x1 < 0) throw new Error(`${input}: nothing left after cleaning`);

const crop = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .extract(crop)
  .webp({ quality: 88, alphaQuality: 100, effort: 6 })
  .toFile(output);
console.log(output, crop.width, crop.height);
