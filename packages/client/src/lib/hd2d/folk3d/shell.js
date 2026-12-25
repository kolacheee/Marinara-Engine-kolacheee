// @ts-nocheck
// A tortoise's shell. The plates are laid out on the shell as seen from above (u across, v along, both -1 to 1): five
// down the middle, four a side, a ring of small ones along the rim. The same plan raises them and colours them.
import { sheet, smooth } from './anime.js';
import { WORKSHOP } from './creatures.js';
import { TAILOR } from './folk.js';

const { put, tie } = WORKSHOP, { m, detail } = TAILOR, { abs, cos, hypot, max, min, sin, PI } = Math;
const RING = 0.9, RIM = 22, PLATES = [...[-0.76, -0.39, 0, 0.39, 0.76].map((v) => [0, v]), ...[-0.6, -0.2, 0.2, 0.6].flatMap((v) => [[-0.6, v * 0.92], [0.6, v * 0.92]])];
/** how far this place lies from the nearest seam, and how far out from the middle of its plate (0 to 1) */
function plate(u, v) {
  const r = hypot(u, v);
  if (r > RING) { const a = (Math.atan2(u, v) / (2 * PI)) * RIM, seam = ((0.5 - abs(a - Math.floor(a) - 0.5)) / RIM) * 2 * PI * r; return { e: min(r - RING, seam), out: 1 - min(1, seam / 0.12) }; }
  let one = 9, two = 9; for (const [x, y] of PLATES) { const d = hypot((u - x) * 1.12, v - y); if (d < one) { two = one; one = d; } else if (d < two) two = d; }
  const e = min((two - one) / 2, RING - r); return { e, out: one / (one + e) };
}
detail('carapace', ({ g }) => {
  const n = 256, I = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = (x + 0.5) / n * 2 - 1, v = 1 - (y + 0.5) / n * 2, { e, out } = plate(u * 1.04, v * 1.04), i = (y * n + x) * 4, ray = 0.5 + 0.5 * sin(Math.atan2(u, v) * 40 + out * 3);
    const dark = max(smooth(0.03, 0.012, e), 0.72 * smooth(0.5, 0.95, out) * (0.8 + 0.2 * ray)), ring = 0.5 + 0.5 * cos(out * 38);
    I.data[i] = 122 + 14 * smooth(0.45, 0.1, out) - 20 * ring * smooth(0.25, 0.5, out); I.data[i + 1] = 255 * dark; I.data[i + 3] = 255;
  }
  g.putImageData(I, 0, 0);
}, 0);

/** the shell over a body of this height; everything else in shoulder heights */
export const tortoiseshell = (h) => (p) => tie(p, 'hips', () => {
  // t: 0 on top, 1 at the rim, beyond it the edge rolls under
  const at = (w, t) => {
    const a = w * 2 * PI, r = min(1, t), s = sin(a), c = cos(a), u = s * r, v = c * r, { e } = plate(u, v), under = max(0, t - 1) / 0.14, flare = smooth(0.8, 1, r);
    const up = smooth(0, 0.12, e) * 0.03 * (1 - under), rim = 0.41 + 0.07 * smooth(0.55, 1, c) + 0.02 * smooth(0.6, 1, -c), wide = (1 + 0.075 * flare) * (1 - 0.2 * under);
    const y = rim + (1.06 - rim) * (1 - r ** 1.9) ** 0.86 + up * (1 - 0.6 * flare) - 0.075 * smooth(0, 0.6, under) + 0.03 * smooth(0.9, 1, r) * (1 - under);
    return [(0.565 * u * (1 + up * 0.8)) * wide * h, y * h, (0.79 * v * (1 + up * 0.8)) * wide * h];
  };
  const g = sheet(132, 60, (w, k) => at(w, (1 - k) ** 0.85 * 1.14)), P = g.attributes.uv;
  for (let i = 0; i < P.count; i++) { const a = P.getX(i) * 2 * PI, r = min(1, (1 - P.getY(i)) ** 0.85 * 1.14); P.setXY(i, 0.5 + (sin(a) * r) / 2.08, 0.5 + (cos(a) * r) / 2.08); }
  put(p, g, m('fur', 'carapace', 'dark'));
  // the pale belly plate, a little hollow
  put(p, sheet(28, 6, (w, k) => { const a = w * 2 * PI; return [0.47 * sin(a) * k * h, (0.2 + 0.14 * k ** 6) * h, 0.7 * cos(a) * k * h]; }), m('inner', 'plain'));
});
