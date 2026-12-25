// @ts-nocheck
// What things are made of: fur, hide, scales, cloth, leather, metal. Each colour of a figure's palette names its stuff
// (in the palette's fourth channel); the shader then lays that stuff's own relief, gloss and grain over it, wherever the
// surface is, so nothing needs a picture painted for it.
const N = 256;

let seed = 1;
const dice = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
/** a picture that repeats without a seam: every stroke is drawn again across the edges it runs over */
function tile(start, base, draw) {
  return () => {
    seed = start;
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = `rgb(${base},0,128)`; g.fillRect(0, 0, N, N);
    draw(g, (x, y, r, one) => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -r && x + a < N + r && y + b > -r && y + b < N + r) { g.save(); g.translate(x + a, y + b); one(g); g.restore(); } });
    return c;
  };
}
const grey = (v, a = 1) => `rgba(${Math.round(Math.max(0, Math.min(255, v)))},0,128,${a})`;
/** hairs lying in clumps, all running down the picture */
const hairs = (start, n, len, wide, lean) => tile(start, 104, (g, wrap) => {
  for (let i = 0; i < n; i++) {
    const x = dice() * N, y = dice() * N, l = len * (0.6 + dice() * 0.7), w = wide * (0.5 + dice()), b = (Math.sin(x * 0.0491 * 2 + Math.sin(y * 0.0245) * 1.6) + (dice() - 0.5)) * lean, v = 70 + dice() * 120 + (i / n) * 20;
    wrap(x, y, l * 1.2, () => { const q = g.createLinearGradient(0, 0, 0, l); q.addColorStop(0, grey(v * 0.55, 0)); q.addColorStop(0.35, grey(v * 0.8, 0.75)); q.addColorStop(1, grey(v * 1.25, 0.95)); g.fillStyle = q; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(b - w, l * 0.6, b * 1.8, l); g.quadraticCurveTo(b + w, l * 0.6, w, 0); g.fill(); });
  }
});
/** rows of plates lapping over each other, tips down the picture */
const lapped = (start, cols, rows, tip, quill) => tile(start, 60, (g, wrap) => {
  const w = N / cols, h = N / rows;
  // from the bottom row up, so that each lies over the next; the bottom one again at the top, where the picture repeats
  for (const r of [...Array(rows).keys(), 0].map((q, i) => (i === rows ? -1 : q))) for (let c = 0; c < cols; c++) {
    if (r < 0 && !c) { g.beginPath(); g.rect(0, 0, N, h * tip); g.rect(0, N - h * 0.45, N, h); g.clip(); }
    const x = (c + (r > 0 && r % 2 ? 0.5 : 0)) * w, y = (rows - 1 - Math.max(0, r)) * h, v = 150 + dice() * 50;
    wrap(x, y, h * 3, () => {
      const L = h * tip, q = g.createLinearGradient(0, -h * 0.4, 0, L); q.addColorStop(0, grey(v * 0.35)); q.addColorStop(0.6, grey(v)); q.addColorStop(0.94, grey(v * 1.25)); q.addColorStop(1, grey(v * 0.8));
      g.fillStyle = q; g.beginPath(); g.moveTo(-w * 0.52, -h * 0.4); if (quill) { g.bezierCurveTo(-w * 0.56, L * 0.6, -w * 0.3, L * 0.95, 0, L); g.bezierCurveTo(w * 0.3, L * 0.95, w * 0.56, L * 0.6, w * 0.52, -h * 0.4); } else { g.bezierCurveTo(-w * 0.62, L * 0.42, -w * 0.2, L * 0.86, 0, L); g.bezierCurveTo(w * 0.2, L * 0.86, w * 0.62, L * 0.42, w * 0.52, -h * 0.4); } // a scale runs to a point
      g.fill(); g.strokeStyle = grey(40, quill ? 0.8 : 0.5); g.lineWidth = 1.4; g.stroke();
      if (quill) { g.strokeStyle = grey(v * 0.6, 0.8); g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, L * 0.9); g.stroke(); g.lineWidth = 0.7; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, L * (0.1 + i * 0.1)); g.lineTo(s * w * 0.42, L * (0.24 + i * 0.1)); g.stroke(); } }
    });
  }
});
/** every point's distance to the nearest two of n seeds, on a picture that repeats: cracks, pores, facets */
const cells = (start, n, value) => () => {
  seed = start;
  const P = Array.from({ length: n }, () => [dice() * N, dice() * N, dice()]), c = document.createElement('canvas'), G = 16, S = N / G, near = [];
  c.width = c.height = N;
  // only the seeds round each patch are asked
  for (let b = 0; b < G; b++) for (let a = 0; a < G; a++) { const x = (a + 0.5) * S, y = (b + 0.5) * S; near.push(P.map((p) => { const dx = ((p[0] - x + N * 1.5) % N) - N / 2, dy = ((p[1] - y + N * 1.5) % N) - N / 2; return [Math.hypot(dx, dy), p]; }).sort((q, r) => q[0] - r[0]).slice(0, 9).map((q) => q[1])); }
  const g = c.getContext('2d'), I = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let d = 1e9, e = 1e9, k = 0;
    for (const p of near[Math.floor(y / S) * G + Math.floor(x / S)]) { const dx = ((p[0] - x + N * 1.5) % N) - N / 2, dy = ((p[1] - y + N * 1.5) % N) - N / 2, r = Math.hypot(dx, dy); if (r < d) { e = d; d = r; k = p[2]; } else if (r < e) e = r; }
    const v = value(d, e, k, x, y), i = (y * N + x) * 4;
    I.data[i] = Math.max(0, Math.min(255, v)); I.data[i + 2] = 128; I.data[i + 3] = 255;
  }
  g.putImageData(I, 0, 0);
  return c;
};
const ripple = (x, y, a, b, p = 0) => Math.sin(((x * a + y * b) / N) * Math.PI * 2 + p);

/** the pictures: how high the surface lies (128 is even) */
export const RELIEF = {
  pelt: hairs(7, 2400, 62, 2.5, 8),
  nap: hairs(11, 2600, 34, 1.7, 3),
  hide: cells(3, 120, (d, e, k, x, y) => 90 + 62 * Math.min(1, (e - d) / 7) + 14 * ripple(x, y, 3, 1) * ripple(x, y, -1, 4) + k * 14),
  scale: lapped(5, 9, 10, 1.5, false),
  plume: lapped(9, 7, 8, 1.6, true),
  shell: cells(13, 60, (d, e, k, x, y) => 128 + 14 * ripple(x, y, 1, 2) * ripple(x, y, 3, -1) - 46 * Math.exp(-d * d / 5) + k * 6),
  rock: cells(17, 46, (d, e, k, x, y) => 96 + 60 * k + 30 * Math.min(1, (e - d) / 5) + 12 * ripple(x, y, 7, 3) * ripple(x, y, -4, 9) + (dice() - 0.5) * 22),
  // a coat as a brush lays it: broad locks with a light and a dark side
  locks: hairs(23, 420, 84, 9, 16),
  bark: hairs(19, 420, 120, 7, 12),
  // cloth that has been worn: long soft creases, a few of them sharp, over a fine weave
  drapery: tile(37, 128, (g, wrap) => {
    for (let i = 0; i < 54; i++) { const l = 60 + dice() * 90, w = 5 + dice() * 13, up = dice() < 0.5, turn = (dice() - 0.5) * 1.3, bend = (dice() - 0.5) * 40, a = 0.3 + dice() * 0.35; wrap(dice() * N, dice() * N, l, () => { g.rotate(turn); for (let k = 0; k < 5; k++) { const v = w * (1 - k / 5); g.fillStyle = grey(up ? 172 : 84, a / 5 * (1 + k * 0.5)); g.beginPath(); g.moveTo(0, -l / 2); g.quadraticCurveTo(bend + v, 0, 0, l / 2); g.quadraticCurveTo(bend - v, 0, 0, -l / 2); g.fill(); } }); }
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { g.fillStyle = grey((x + y) % 2 ? 150 : 106, 0.09); g.fillRect(x * 2, y * 2, 2, 2); }
  }),
  weft: tile(23, 128, (g) => { for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { g.fillStyle = grey(((x + y) % 2 ? 138 : 108) + (dice() - 0.5) * 34); g.fillRect(x * 4, y * 4, 4, 4); } }),
  grain: cells(29, 700, (d, e, k) => 104 + 34 * Math.min(1, (e - d) / 3) + k * 10),
// rolled steel: even, with hair-fine marks from polishing and a nick here and there
  hammered: tile(31, 128, (g, wrap) => { for (let i = 0; i < 26; i++) wrap(dice() * N, dice() * N, 70, () => { const r = 34 + dice() * 34, q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, grey(dice() < 0.5 ? 118 : 138, 0.5)); q.addColorStop(1, grey(128, 0)); g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); }); for (let i = 0; i < 260; i++) wrap(dice() * N, dice() * N, 60, () => { g.rotate((dice() - 0.5) * 0.5); g.strokeStyle = grey(dice() < 0.5 ? 104 : 150, 0.16); g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, 0); g.lineTo(18 + dice() * 38, 0); g.stroke(); }); }),
  // chain mail: every ring runs through the rows above and below, and the rows lean by turns
  rings: tile(41, 14, (g, wrap) => { const n = 10, w = N / n; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const lean = r % 2 ? 1 : -1; wrap((c + (r % 2 ? 0.5 : 0)) * w, r * w, w, () => { g.rotate(lean * 0.35); for (const [v, l, k] of [[18, 8.5, 1], [120, 6, 1], [225, 2.4, 0.9]]) { g.strokeStyle = grey(v); g.lineWidth = l; g.beginPath(); g.ellipse(l < 3 ? -1 : 0, l < 3 ? -1.4 : 0, w * 0.44, w * 0.56, 0, l < 3 ? Math.PI * 0.8 : 0, l < 3 ? Math.PI * 2.1 : 7); g.stroke(); } }); } }),
};
const NAMES = Object.keys(RELIEF);

/** picture, times it repeats in a metre, relief, how much it darkens and lightens, gloss (strength, sharpness), light round the edges, mirrors the sky */
const STUFF = {
  matte: ['nap', 4, 0, 0, 0.03, 12, 0.1, 0],
  fur: ['pelt', 3.6, 0.3, 0.44, 0.05, 14, 0.3, 0],
  nap: ['nap', 4.2, 0.05, 0.14, 0.07, 16, 0.2, 0],
  hide: ['hide', 2.6, 0.3, 0.2, 0.08, 18, 0.14, 0],
  pebble: ['hide', 6.5, 0.4, 0.26, 0.08, 20, 0.16, 0],
  scales: ['scale', 2.6, 0.34, 0.24, 0.16, 30, 0.16, 0],
  plumes: ['plume', 2.7, 0.45, 0.4, 0.07, 18, 0.22, 0],
  shell: ['shell', 2.6, 0.3, 0.16, 0.5, 46, 0.22, 0.12],
  stone: ['rock', 2.2, 0.9, 0.5, 0.04, 10, 0.08, 0],
  bark: ['bark', 2.0, 0.9, 0.6, 0.02, 10, 0.08, 0],
  husk: ['bark', 3.4, 0.16, 0.24, 0.1, 22, 0.14, 0],
  damp: ['grain', 5, 0.14, 0.1, 0.2, 30, 0.2, 0.02],
  slick: ['shell', 3.2, 0.12, 0.12, 0.36, 40, 0.24, 0.05],
  cloth: ['drapery', 2.4, 0.5, 0.2, 0.06, 14, 0.22, 0],
  leather: ['grain', 9, 0.3, 0.16, 0.2, 24, 0.14, 0.02],
  metal: ['hammered', 3.4, 0.05, 0.12, 0.95, 90, 0.26, 0.5],
  rings: ['rings', 6.4, 0.5, 0.85, 0.5, 40, 0.2, 0.2],
  scrap: ['hammered', 2.2, 0.16, 0.5, 0.6, 34, 0.18, 0.34],
  lacquer: ['hammered', 3, 0.02, 0.06, 0.5, 60, 0.22, 0.2],
  wood: ['bark', 5, 0.3, 0.3, 0.06, 16, 0.06, 0],
  horn: ['bark', 5, 0.14, 0.2, 0.26, 30, 0.12, 0.05],
  skin: ['grain', 9, 0.004, 0.015, 0.05, 16, 0.14, 0],
  chitin: ['bark', 2.6, 0.07, 0.16, 0.42, 40, 0.24, 0.07],
  keratin: ['bark', 2.6, 0.05, 0.12, 0.09, 26, 0.16, 0.02],
  coat: ['locks', 2.3, 0.22, 0.2, 0.04, 12, 0.26, 0],
};
const KEYS = Object.keys(STUFF);
/** which number the shader knows each stuff by */
export const NO = Object.fromEntries(KEYS.map((k, i) => [k, i]));
/** the palette's fourth channel for this stuff */
export const stuff = (name) => Math.max(0, KEYS.indexOf(name)) * 10;

const list = (i, f = (x) => x) => `float[${KEYS.length}](${KEYS.map((k) => Number(f(STUFF[k][i])).toFixed(3)).join(', ')})`;
/** the shader's side. first: the picture array's index of the first picture above */
/** where cloth creases, on somebody standing with their arms down: elbows, armpits, waist, knees, ankles; below the belt it hangs in long folds */
const FOLDS = `
float creases(vec3 p, bool sleeve) {
  float x = abs(p.x), s = p.x < 0. ? -1. : 1., arm = sleeve ? smoothstep(1.3, 1.22, p.y) : 0., b = atan(p.x * s - .148, p.z), a = atan(p.x, p.z), h = 0.; vec2 w = vec2(sin(p.y * 31. + cos(a) * 2.6 + sin(a)), sin(p.y * 17. - 2.4 * sin(a) - cos(a * 2.))), v = vec2(sin(p.y * 31. + b * 2. + s), sin(p.y * 17. - b * 3. - 2. * s));
  float e = p.y - 1.02; h += arm * ((sin(e * 120. + v.x * 1.3 + 1.6 * cos(b - 2.6)) * exp(-e * e / .0035) * (.55 + .45 * cos(b - 1.2))) + .45 * sin(e * 46. + b * 2. + v.y * 1.6) * smoothstep(.02, .1, abs(e)));
  float body = 1. - arm, t = p.y - .93; h += body * smoothstep(.79, .87, p.y) * (.8 * sin(t * 88. + w.x * 1.5 + 2.2 * cos(a * 2.)) * exp(-t * t / .0042) * (.4 + .6 * sin(a) * sin(a)) + .6 * sin((x * .8 - (p.y - 1.17)) * 95. + w.y) * exp(-(x - .1) * (x - .1) / .0016 - (p.y - 1.15) * (p.y - 1.15) / .005) + .3 * sin(a * 6. + w.x + t * 14.) * smoothstep(1.2, .95, p.y));
  float low = body * smoothstep(.86, .7, p.y), r = length(p.xz); float leg = low * smoothstep(.16, .12, length(vec2(x - .064, p.z))), k = p.y - .455, an = atan(x - .064, p.z); h += leg * (sin(k * 105. + w.x * 1.4 + cos(an) * 1.8) * exp(-k * k / .004) + .7 * sin(p.y * 90. + w.y * 2. + an) * smoothstep(.2, .1, p.y) + .35 * sin(k * 38. + an * 2. + w.y * 1.8)) * .8;
  h += (low - leg) * (.9 * sin(a * 11. + w.y * .7 + 1.3 * sin(p.y * 7. + cos(a))) + .4 * sin(a * 23. + w.x)) * smoothstep(.84, .5, p.y);
  return h * .5; }`;
export const surfaceGlsl = (first) => `${FOLDS}
const float sPic[${KEYS.length}] = ${list(0, (n) => first + NAMES.indexOf(n))}; const float sTimes[${KEYS.length}] = ${list(1)}; const float sHigh[${KEYS.length}] = ${list(2)}; const float sDeep[${KEYS.length}] = ${list(3)};
const float sGloss[${KEYS.length}] = ${list(4)}; const float sSharp[${KEYS.length}] = ${list(5)}; const float sEdge[${KEYS.length}] = ${list(6)}; const float sSky[${KEYS.length}] = ${list(7)};
/* the relief at this place, laid on from three sides; it runs back and down along a body, and down a leg */
float relief(int k, vec3 p, vec3 n, float leg) {
  vec3 w = abs(n); w *= w; w *= w; w /= w.x + w.y + w.z; float s = sTimes[k], l = sPic[k]; vec2 a = vec2(p.z * .5 - p.y * .866, p.z * -.866 - p.y * .5), b = vec2(p.z, -p.y);
  float x = mix(texture(uDet, vec3(a * s, l)).r, texture(uDet, vec3(b * s, l)).r, leg);
  return x * w.x + texture(uDet, vec3(vec2(p.x, -p.z) * s, l)).r * w.y + texture(uDet, vec3(vec2(p.x, -p.y) * s, l)).r * w.z; }
/* the normal, tipped by how the relief rises on screen */
vec3 tipped(vec3 n, vec3 view, float h, float k) { vec3 X = dFdx(view), Y = dFdy(view), a = cross(Y, n), b = cross(n, X); float d = dot(X, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * g + 1e-12); }
/* gloss, edge light and sky */
vec3 finish(int k, vec3 lit, vec3 col, vec3 n, vec3 v, vec3 L, vec3 up, vec3 sun, float h) {
  float f = 1. - max(0., dot(n, v)), bright = clamp(dot(lit, vec3(.33)) / max(.02, dot(col, vec3(.33))), 0., 1.4), day = clamp(dot(sun, vec3(.12)), 0., 1.); vec3 r = reflect(-v, n); float sky = dot(r, up);
  lit *= mix(1., .8, smoothstep(.6, 1., f));
  if (sSky[k] > 0.) lit = mix(lit, lit * (k == ${NO.metal} ? mix(mix(.24, .98, smoothstep(-.75, -.06, sky)), mix(.46, 1.28, smoothstep(0., .55, sky)), smoothstep(-.05, .05, sky)) : mix(.22, 1.3, smoothstep(-.35, .6, sky))) + col * smoothstep(.2, .45, sky) * (1. - smoothstep(.55, .8, sky)) * .5 * bright, sSky[k] * 1.6);
  float s = pow(max(0., dot(n, normalize(L + v))), sSharp[k]) * sGloss[k] * (.6 + .8 * h); lit += (k == ${NO.metal} || k == ${NO.rings} ? mix(col * 2.4, vec3(1.), .25) : mix(vec3(1.), col * 2., .35)) * s * bright * bright * 1.5 * day;
  lit += mix(col, vec3(.8, .86, 1.), .3) * f * f * f * sEdge[k] * (.45 + .55 * dot(n, up)) * bright; return lit; }
`;
