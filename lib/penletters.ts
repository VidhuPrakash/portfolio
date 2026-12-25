// The pen strokes public/signature.webp was made from. The app no longer imports this.
type Stroke = [number, number][];

// Single-stroke letters tall, loose, leaning right.
// Each entry is [advance width, strokes]. Baseline is 0, up is negative, "x,y" pairs.
const GLYPHS: Record<string, [number, ...string[]]> = {
  S: [70, "66,-172 40,-194 10,-168 16,-128 50,-96 62,-52 40,-4 -4,-10"],
  o: [68, "46,-98 16,-86 4,-40 22,-2 52,-12 62,-56 48,-98 24,-90"],
  f: [52, "74,-198 50,-218 32,-170 26,-60 14,46", "-2,-92 56,-110"],
  t: [54, "32,-178 24,-60 30,-8 58,-22", "-2,-112 58,-128"],
  w: [104, "0,-96 8,-22 26,2 48,-72 60,-12 82,0 108,-104"],
  a: [76, "56,-84 30,-100 6,-60 8,-8 32,-10 56,-88 52,-26 62,2 82,-16"],
  r: [52, "6,-102 14,-46 8,2", "11,-52 30,-94 62,-90"],
  e: [66, "8,-44 50,-64 48,-96 22,-98 4,-54 10,-8 40,2 70,-26"],
  E: [78, "80,-188 26,-184 18,-100 20,-4 78,-14", "18,-96 62,-108"],
  n: [74, "6,-102 14,-48 8,2", "11,-52 36,-96 56,-80 54,-18 76,-10"],
  g: [68, "56,-86 28,-98 6,-58 12,-14 38,-18 58,-92 56,0 44,66 16,84 0,54"],
  i: [34, "12,-100 12,-32 30,-8", "14,-146 22,-136"],
  K: [80, "14,-198 14,-90 6,2", "74,-180 40,-124 14,-88 44,-58 78,2"],
  l: [34, "12,-204 6,-80 12,-8 38,-12"],
  I: [70, "4,-184 66,-196", "38,-190 32,-90 30,-6", "0,0 60,-10"],
  d: [76, "56,-84 28,-98 6,-54 12,-6 36,-10 56,-80", "70,-218 56,-100 54,-20 78,-8"],
  V: [80, "6,-192 22,-100 36,-4 62,-92 96,-196"],
  h: [72, "48,-214 18,-150 10,-60 8,2", "12,-50 34,-94 56,-90 54,-44 56,-8 76,-16"],
  u: [74, "10,-100 4,-44 12,-8 36,-14 54,-56 60,-100 52,-44 58,-10 80,-18"],
  P: [72, "24,-190 18,-90 6,34", "12,-180 52,-196 80,-168 66,-122 18,-98"],
  k: [66, "44,-212 16,-140 8,2", "62,-96 38,-66 14,-46 34,-44 48,-16 72,-12"],
  s: [56, "56,-92 36,-100 18,-80 30,-56 48,-36 40,-10 4,-6"],
  T: [80, "-4,-180 40,-188 92,-198", "50,-188 40,-100 28,4"],
  ",": [28, "16,-12 20,0 2,34"],
  " ": [52],
};

const SCALE = 0.56;
const GAP = 24;
// Every line climbs to the right by this much.
const TILT = (-2.2 * Math.PI) / 180;
const hash = (n: number) => {
  const v = Math.sin(n * 91.73) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};

/** A smooth curve through the points (Catmull-Rom). */
function curve(p: Stroke): Stroke {
  if (p.length < 3) return p;
  const out: Stroke = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    for (let k = 1; k <= 6; k++) {
      const t = k / 6;
      const at = (j: 0 | 1) =>
        0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([at(0), at(1)]);
    }
  }
  return out;
}

/** Pen strokes for a line of text that ends at `right` on `baseline`. No two letters come out alike. */
export function write(text: string, right: number, baseline: number, scale = SCALE): Stroke[] {
  const chars = [...text].filter((c) => GLYPHS[c]);
  let x = right - chars.reduce((n, c) => n + (GLYPHS[c][0] + GAP) * scale, 0);
  const centre = (x + right) / 2;
  const out = chars.flatMap((c, n) => {
    const [width, ...strokes] = GLYPHS[c];
    const size = scale * (1 + hash(n + 3) * 0.14);
    const lift = hash(n + 11) * 7;
    const placed = strokes.map((stroke, s) =>
      curve(
        stroke.split(" ").map((pair, i): [number, number] => {
          const [px, py] = pair.split(",").map(Number);
          const seed = n * 31 + s * 7 + i;
          return [x + (px - py * 0.16) * size + hash(seed) * 4, baseline + lift + py * size + hash(seed + 500) * 4];
        }),
      ),
    );
    x += (width + GAP) * scale;
    return placed;
  });
  const cos = Math.cos(TILT), sin = Math.sin(TILT);
  return out.map((stroke) =>
    stroke.map(([px, py]): [number, number] => {
      const dx = px - centre, dy = py - baseline;
      return [centre + dx * cos - dy * sin, baseline + dx * sin + dy * cos];
    }),
  );
}
