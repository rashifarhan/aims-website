// The fallback for a photo Vision cannot lift, or lifts wrongly (it takes the person on a face terminal's screen for
// the subject): cutout.py in Node (sharp). Flood fill from the borders through near-white pixels, a soft edge, the
// white taken back out of the edge, cropped to the product. Most studio shots stand the product on a mirror:
// `below` (0 to 1) cuts the reflection off under a straight bottom edge; `col:<from>` is for a product shot at an angle,
// whose bottom edge slants: from that row (inside the product) down, each column ends at its first run of studio white.
// Usage: node flood.mjs in.webp out.webp [below | col:from]
import sharp from "sharp";

const [input, output, cutArg = ""] = process.argv.slice(2);
const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;
const byColumn = cutArg.startsWith("col:");
const below = cutArg && !byColumn ? Math.round(Number(cutArg) * H) : H;

const white = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  const r = data[i * 3];
  const g = data[i * 3 + 1];
  const b = data[i * 3 + 2];
  const lo = Math.min(r, g, b);
  white[i] = lo > 236 && Math.max(r, g, b) - lo < 14 ? 1 : 0;
}
// Background: the white reachable from the border (white inside the product, a screen or a label, stays).
const bg = new Uint8Array(N);
const queue = new Int32Array(N);
let head = 0;
let tail = 0;
const seed = (i) => {
  if (white[i] && !bg[i]) {
    bg[i] = 1;
    queue[tail++] = i;
  }
};
for (let x = 0; x < W; x++) {
  seed(x);
  seed((H - 1) * W + x);
}
for (let y = 0; y < H; y++) {
  seed(y * W);
  seed(y * W + W - 1);
}
while (head < tail) {
  const i = queue[head++];
  const x = i % W;
  if (x > 0) seed(i - 1);
  if (x < W - 1) seed(i + 1);
  if (i >= W) seed(i - W);
  if (i < N - W) seed(i + W);
}
const mask = Buffer.alloc(N);
for (let i = 0; i < N; i++) mask[i] = bg[i] || Math.floor(i / W) >= below ? 0 : 255;
if (byColumn) {
  // Three light pixels in a row: a highlight on metal is rarely that tall, the gap above a reflection always is. The
  // gap is a little greyer than the open studio white where the product's shadow side meets it.
  const light = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) > 226;
  const from = Math.round(Number(cutArg.slice(4)) * H);
  const cuts = new Int32Array(W).fill(H);
  for (let x = 0; x < W; x++) {
    let run = 0;
    for (let y = from; y < H; y++) {
      run = light(y * W + x) ? run + 1 : 0;
      if (run === 3) {
        cuts[x] = y - 2;
        break;
      }
    }
  }
  // Where the reflection meets a dark side with no white between, a few columns run on into it: a median over 31
  // columns takes those spikes back to their neighbours' edge, and keeps any part of the product wider than 15 px.
  for (let x = 0; x < W; x++) {
    const near = Array.from(cuts.slice(Math.max(0, x - 15), x + 16)).sort((a, b) => a - b);
    const cut = Math.min(cuts[x], near[near.length >> 1]);
    for (let y = cut; y < H; y++) mask[y * W + x] = 0;
  }
}
// Scraps of a reflection the cut left behind stand apart from the product: keep each connected part at least 2 % the
// size of the largest one, and drop the rest.
{
  const part = new Int32Array(N).fill(-1);
  const sizes = [];
  for (let start = 0; start < N; start++) {
    if (!mask[start] || part[start] >= 0) continue;
    const id = sizes.length;
    let size = 0;
    head = 0;
    tail = 0;
    part[start] = id;
    queue[tail++] = start;
    while (head < tail) {
      const i = queue[head++];
      size++;
      const x = i % W;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j >= 0 && j < N && mask[j] && part[j] < 0) {
          part[j] = id;
          queue[tail++] = j;
        }
      }
    }
    sizes.push(size);
  }
  const keep = Math.max(...sizes) * 0.02;
  for (let i = 0; i < N; i++) if (mask[i] && sizes[part[i]] < keep) mask[i] = 0;
}
const soft = await sharp(mask, { raw: { width: W, height: H, channels: 1 } })
  .blur(1.2)
  .extractChannel(0)
  .raw()
  .toBuffer();

const out = Buffer.alloc(N * 4);
let x0 = W;
let y0 = H;
let x1 = -1;
let y1 = -1;
for (let i = 0; i < N; i++) {
  const a = soft[i] / 255;
  if (soft[i] > 8) {
    const x = i % W;
    const y = Math.floor(i / W);
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  for (let c = 0; c < 3; c++) {
    const v = data[i * 3 + c];
    const fg = a > 0.98 || a === 0 ? v : (v - (1 - a) * 255) / a;
    out[i * 4 + c] = Math.min(255, Math.max(0, Math.round(fg)));
  }
  out[i * 4 + 3] = soft[i];
}
if (x1 < 0) throw new Error(`${input}: no product found`);
const written = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
  .webp({ quality: 88, alphaQuality: 100, effort: 6 })
  .toFile(output);
console.log(output, written.width, written.height);
