// Bakes public/signature-writing.webp: public/signature.webp uncovered along the pen path, in writing order.
// Run from the project root: node scripts/bake-signature.mjs [folder for check images]
import { readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(process.cwd() + "/package.json");
const sharp = createRequire(require.resolve("next/package.json"))("sharp"); // Next's own copy
const ts = require("typescript");
const js = ts.transpileModule(readFileSync("lib/penletters.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { write } = await import("data:text/javascript," + encodeURIComponent(js));

const LEAD = 0.25, WRITE = 2.3, FPS = 30; // seconds before the pen lands, seconds of writing

const { data: ink, info } = await sharp("public/signature.webp").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, K = W / 1280; // the image is a 1280 x 300 drawing, scaled
const strokes = write("Vidhu Prakash T P", 1280 - 14, 240, 0.8).map((s) => s.map(([x, y]) => [x * K, y * K]));

// The order a hand uses: the dot of the i after its word. Words end after these stroke numbers.
const order = [0, 1, 3, 4, 5, 6, 7, 2, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
const wordEnds = new Set([2, 18, 20]);

// Time every point of the path: slower in tight turns, and at the start and end of each stroke.
const samples = [];
let t = 0, tip = null;
for (const n of order) {
  const p = [];
  for (let i = 1; i < strokes[n].length; i++) {
    const [ax, ay] = strokes[n][i - 1], [bx, by] = strokes[n][i];
    const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 1.5));
    for (let k = i === 1 ? 0 : 1; k <= steps; k++) p.push([ax + ((bx - ax) * k) / steps, ay + ((by - ay) * k) / steps]);
  }
  if (tip) t += 0.3 + Math.hypot(p[0][0] - tip[0], p[0][1] - tip[1]) / 500; // pen in the air (arbitrary units)
  const along = [0];
  for (let i = 1; i < p.length; i++) along[i] = along[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  const len = along.at(-1);
  for (let i = 0; i < p.length; i++) {
    if (i) {
      const a = p[Math.max(0, i - 4)], b = p[i - 1], c = p[Math.min(p.length - 1, i + 3)];
      let turn = Math.abs(Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]));
      if (turn > Math.PI) turn = 2 * Math.PI - turn;
      const ease = 0.45 + 0.55 * Math.min(1, along[i] / 14, (len - along[i]) / 14 + 0.3);
      t += ((along[i] - along[i - 1]) * (1 + turn * 1.4)) / (100 * ease);
    }
    samples.push([p[i][0], p[i][1], t]);
  }
  tip = p.at(-1);
  if (wordEnds.has(n)) t += 0.9;
}

// Each inked pixel appears when the pen passes the nearest point of its path.
const when = new Float32Array(W * H);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    if (!ink[(y * W + x) * 4 + 3]) continue;
    let best = Infinity, at = 0;
    for (const [sx, sy, st] of samples) {
      const d = (sx - x) ** 2 + (sy - y) ** 2;
      if (d < best) { best = d; at = st; }
    }
    when[y * W + x] = (at / t) * WRITE;
  }

const count = Math.ceil(WRITE * FPS) + 1; // frame 0 is blank
const frames = Buffer.alloc(W * H * 4 * count);
for (let f = 1; f < count; f++) {
  const now = (f / (count - 1)) * WRITE, base = f * W * H * 4;
  for (let i = 0; i < W * H; i++)
    if (ink[i * 4 + 3] && when[i] <= now) ink.copy(frames, base + i * 4, i * 4, i * 4 + 4);
}
const delay = Array.from({ length: count }, (_, f) => (f ? Math.round(1000 / FPS) : LEAD * 1000));
const out = "public/signature-writing.webp";
await sharp(frames, { raw: { width: W, height: H * count, channels: 4, pageHeight: H }, limitInputPixels: false })
  .webp({ loop: 1, delay, quality: 60, alphaQuality: 60, effort: 6 })
  .toFile(out);
const meta = await sharp(out, { animated: true }).metadata();
console.log({ frames: meta.pages, plays: meta.loop, bytes: statSync(out).size, ms: meta.delay.reduce((a, b) => a + b, 0) });

// For a human eye: the path over the image, and six frames.
const dir = process.argv[2];
if (dir) {
  const path = strokes.map((s) => `<polyline fill="none" stroke="#ff3b00" stroke-width="1.2" points="${s.map((q) => q.join(",")).join(" ")}"/>`).join("");
  await sharp("public/signature.webp").flatten({ background: "#100e0d" }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${path}</svg>`) }]).png().toFile(dir + "/overlay.png");
  const shots = await Promise.all(
    [0.12, 0.3, 0.5, 0.72, 0.9, 1].map(async (q, i) => {
      const f = Math.round(q * (count - 1));
      const input = await sharp(frames.subarray(f * W * H * 4, (f + 1) * W * H * 4), { raw: { width: W, height: H, channels: 4 } }).flatten({ background: "#100e0d" }).png().toBuffer();
      return { input, left: 0, top: i * H };
    }),
  );
  await sharp({ create: { width: W, height: H * shots.length, channels: 3, background: "#100e0d" } }).composite(shots).png().toFile(dir + "/frames.png");
}
