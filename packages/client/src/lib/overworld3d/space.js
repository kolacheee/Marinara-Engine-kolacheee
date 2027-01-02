// Space-opera overworld: the same HD-2D diorama, but the map is a star chart. A dark pixel starfield floor (three
// parallax star layers, stepped dust, a faint sector grid) dips into gravity wells with a black hole and accretion disc
// at their heart; nebula cells carry terraced translucent pixel clouds; asteroid cells carry drifting instanced rocks.
// Every 'world' place is a planet or a wheel habitat with stations, ships, moons and rings chosen by rank and tags;
// systems are stars; links are dashed hyperspace lanes with ships travelling along them; sites are wrecks and
// hollowed asteroids. Textures: tools/tex_space.py -> assets/m/space.
import * as THREE from 'three';
import { Kit, box, cyl, spire, TD } from './kit.js';
import { mat, tex } from './mats.js';
import { C, LID } from './worldmap.js';
import { worldPlanetTypes } from '@marinara-engine/shared';
import { fbm, hash2, rng, strSeed } from './noise.js';
import { wheel } from './grand-settings.js';
import { shipCourier, shipFreighter, shipHauler, defence, tradeHub } from './refined-new.js';

const SPACE_LOOKS = new Set(['space', 'nebula', 'asteroids', 'gravity_well']);
export function isSpace(data) { let n = 0; for (const l of data.look) if (SPACE_LOOKS.has(l)) n++; return n > data.look.length * .6; }

const BG = 0x06081a;
const lin = (hex) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const pal = (l) => `vec3[${l.length}](${l.map(lin).join(',')})`;
const NEB = [['#1c0c3a', '#34125a', '#561a78', '#802690', '#b03a98', '#d860a0'], ['#08203a', '#0a3452', '#0c5068', '#147478', '#2a9c8c', '#5cc8a4'], ['#1a1030', '#2c1a48', '#48285e', '#6a3a70', '#94547c', '#c07a8c']];
const GLSL = `
  float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * vn(p); p = p * 2.03 + 17.; a *= .5; } return v / .9375; }
  float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
  float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
  const vec3 NEB[18] = ${pal(NEB.flat())};
  uniform sampler2D tMask; uniform vec2 uSize; uniform vec3 uFog; uniform float uT;
  vec4 mk(vec2 p){ vec2 e = smoothstep(vec2(0.), vec2(9.), p) * smoothstep(vec2(0.), vec2(9.), uSize - p); return texture2D(tMask, p / uSize) * e.x * e.y; }
  vec2 warp(vec2 tp){ return tp + (vec2(vn(tp * .21), vn(tp * .21 + 41.)) - .5) * 3.4 + (vec2(vn(tp * .06 + 7.), vn(tp * .06 + 83.)) - .5) * 9.; }   // the wide second sway breaks a nebula's edge along a row of cells into bays and capes
  int nebSel(vec2 tp, float by){ float s = vn(tp * .028 + 3.) + (by - .5) * .05; return s < .42 ? 0 : s < .58 ? 1 : 2; }
  float fogF(vec3 wp){ return smoothstep(80., 200., distance(wp, cameraPosition)); }`;
const VS = 'varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';

// ---- kit helpers: frames with any rotation, material keys ('tex', 'tex#hex', '#hex'; flags after '!': e glow, d double, a cut-out)
const fx = (m) => ({ m, apply(g) { g.applyMatrix4(m); return g; } });
const F0 = () => fx(new THREE.Matrix4());
const sub = (F, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => fx(F.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, s, s))));
function smat(key) {
  const [base, fl = ''] = key.split('!'); const [name, hex] = base.split('#'); const o = { color: hex ? parseInt(hex, 16) : 0xffffff };
  if (fl.includes('d')) o.double = true; if (fl.includes('a')) o.alpha = true;
  if (fl.includes('e')) { if (name) { o.emissive = 0xffffff; o.ei = 1.15; o.emap = name + '_e'; } else { o.emissive = o.color; o.ei = 1.9; } }
  return mat(name || null, o);
}
// the derelict condition (kit variant 'derelict'): stations gone dark, hulls grimed, one light in seven left burning emergency red
let DERELICT = false;
function derelictKit(K) {
  const b = new Map(), add = (k, g) => { let a = b.get(k); if (!a) b.set(k, (a = [])); a.push(g); };
  for (const [key, list] of K.b) list.forEach((g, i) => {
    if (key.includes('!e')) add(((i * 7 + key.length * 3) % 7) === 0 ? '#d83020!e' : '#1a1c20!d', g);
    else add(/^[a-z]/.test(key) && !key.includes('#') ? key.replace(/(!\w+)?$/, '#9a968e$1') : key, g);
  });
  K.b = b; return K;
}
const done = (K, shadow = true) => { if (DERELICT) derelictKit(K); const g = K.mesh(smat); g.traverse((m) => { if (m.isMesh) { m.castShadow = shadow; m.receiveShadow = shadow; } }); return g; };
function torus(K, F, key, R, r, arc = Math.PI * 2, tubeSegs = 6, a0 = 0) {
  const g = new THREE.TorusGeometry(R, r, tubeSegs, Math.max(6, Math.round(28 * arc / 6.283)), arc); const uv = g.attributes.uv;
  const U = Math.max(1, Math.round(arc * R * TD / 32)), V = Math.max(1, Math.round(6.283 * r * TD / 32));
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * U, uv.getY(i) * V);
  g.rotateZ(a0); g.rotateX(Math.PI / 2); K.push(key, F.apply(g));
}
function dish(K, F, r, x, y, z, rx = 0, rz = 0) {
  const D = sub(F, x, y, z, rx, 0, rz); const g = new THREE.ConeGeometry(r, r * .5, 10, 1, true); g.rotateX(Math.PI); g.translate(0, r * .25, 0);
  K.push('space/hull_w!d', D.apply(g)); box(K, D, '#8894a8', .02, r * .55, .02, 0, 0, 0); box(K, D, '#ffd070!e', .04, .04, .04, 0, r * .55, 0);
}
const glow = (K, F, hex, w, h, d, x, y, z) => box(K, F, `#${hex}!e`, w, h, d, x, y, z);

// ---- ships (nose toward +x)
const SHIPS = [shipCourier, (K, F) => shipFreighter(K, F, 3, 1), shipHauler, (K, F) => shipFreighter(K, F, 4, 3)];

// ---- stations
function outpost(K, F) {
  cyl(K, F, 'space/win_w!e', .13, .13, .4, 0, -.2, 0, 8); cyl(K, F, 'space/hull_b', .16, .16, .05, 0, .2, 0, 8); cyl(K, F, 'space/hull_b', .16, .1, .08, 0, -.28, 0, 8);
  box(K, F, 'space/hull_b', .9, .025, .03, 0, 0, 0); for (const sx of [-1, 1]) box(K, F, 'space/solar', .3, .015, .2, sx * .34, -.01, 0);
  dish(K, F, .12, 0, .25, 0, .5); glow(K, F, '60ff90', .04, .04, .04, 0, -.33, 0);
}
function research(K, F) {
  cyl(K, F, 'space/win_w!e', .14, .14, .36, 0, -.18, 0, 8); torus(K, F, 'space/hull_t', .32, .045); box(K, F, 'space/hull_b', .64, .03, .04, 0, -.015, 0); box(K, F, 'space/hull_b', .64, .03, .04, 0, -.015, 0, Math.PI / 2);
  box(K, F, 'space/hull_b', 1.1, .04, .04, 0, -.3, 0); dish(K, F, .2, -.55, -.26, 0, .3, .5); dish(K, F, .16, .55, -.26, 0, .4, -.6);
  cyl(K, F, 'space/hull_a', .05, .05, .2, 0, .18, 0, 6); dish(K, F, .3, 0, .38, 0, .55, -.2); glow(K, F, '80e8ff', .04, .04, .04, 0, -.42, 0);
}
function agri(K, F) {
  cyl(K, F, 'space/hull_w', .07, .07, 1.0, 0, -.5, 0, 8);
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, x = Math.cos(a) * .27, z = Math.sin(a) * .27; cyl(K, F, 'space/dome!e', .17, .17, .5, x, -.25, z, 8); cyl(K, F, 'space/hull_a', .18, .18, .05, x, .25, z, 8); cyl(K, F, 'space/hull_a', .18, .18, .05, x, -.3, z, 8); }
  cyl(K, F, 'space/hull_b', .12, .12, .1, 0, .5, 0, 8); cyl(K, F, 'space/hull_b', .1, .1, .08, 0, -.58, 0, 8);
  for (const sx of [-1, 1]) box(K, F, 'space/solar', .5, .015, .24, sx * .34, .44, 0);
}
function port(K, F) {   // a landing deck: pads with parked couriers, a control tower, running lights
  cyl(K, F, 'space/hull_b', .56, .56, .08, 0, -.04, 0, 6); cyl(K, F, 'space/hull_a', .47, .47, .03, 0, .04, 0, 6); cyl(K, F, 'space/hull_b', .22, .14, .16, 0, -.2, 0, 6); glow(K, F, '60d8ff', .1, .03, .1, 0, -.23, 0);
  cyl(K, F, 'space/win_w!e', .09, .09, .3, -.26, .07, -.14, 8); cyl(K, F, 'space/hull_o', .12, .12, .04, -.26, .37, -.14, 8); box(K, F, '#c8d4dc', .02, .22, .02, -.26, .41, -.14); glow(K, F, 'ff5040', .04, .04, .04, -.26, .63, -.14);
  for (const [x, z, ry, on] of [[.2, -.2, .4, 1], [.18, .22, -.3, 1], [-.2, .25, 1.2, 0]]) { box(K, F, 'space/hull_o', .2, .012, .2, x, .07, z, ry); if (on) shipCourier(K, sub(F, x, .14, z, 0, ry, 0, .75)); }
  for (let i = 0; i < 6; i++) { const a = i * 1.047; glow(K, F, i % 2 ? '60ff90' : 'ffd070', .04, .04, .04, Math.cos(a) * .52, .04, Math.sin(a) * .52); }
}
function shipyard(K, F) {
  for (const sz of [-1, 1]) box(K, F, 'space/truss!ad', 2.0, .52, .02, 0, -.26, sz * .32); box(K, F, 'space/truss!ad', 2.0, .02, .66, 0, .26, 0); box(K, F, 'space/truss!ad', 2.0, .02, .66, 0, -.28, 0);
  for (const sx of [-1, 0, 1]) for (const sz of [-1, 1]) box(K, F, 'space/hull_b', .06, .6, .06, sx * 1.0, -.3, sz * .32);
  box(K, F, 'space/hull_w', .8, .2, .26, .3, -.1, 0); box(K, F, 'space/hull_w', .3, .14, .16, .82, -.07, 0); box(K, F, 'space/hull_o', .3, .06, .3, .2, .1, 0);
  for (let i = 0; i < 6; i++) box(K, F, 'space/hull_b', .025, .22, .28, -.15 - i * .12, -.11, 0); box(K, F, 'space/hull_b', .8, .04, .04, -.45, -.02, 0);
  for (let i = 0; i < 5; i++) glow(K, F, 'ffd070', .04, .03, .04, -.8 + i * .4, .22, .3);
  box(K, F, 'space/hull_o', .16, .12, .16, -.6, .28, 0); box(K, F, 'space/hull_b', .04, .04, .5, -.6, .34, .1); cyl(K, F, 'space/win_a!e', .12, .12, .26, 1.0, .28, 0, 8);
}
function jumpGate(K, F) {   // a lit ring held in four jaws, its field drawn taut across it, tugs' lamps leading in
  const V = sub(F, 0, 0, 0, Math.PI / 2 - .2, 0, .25); torus(K, V, 'space/hull_b', .95, .11, Math.PI * 2, 6); torus(K, V, 'space/hull_a', .82, .045, Math.PI * 2, 6);
  for (const [R, r, c] of [[.76, .018, '#b8f4ff!c'], [.5, .012, '#60c8ff!c'], [.26, .01, '#a080ff!c']]) torus(K, V, c, R, r, Math.PI * 2, 4);
  for (let i = 0; i < 6; i++) { const a = i * 1.047; cyl(K, sub(V, 0, 0, 0, 0, 0, a), '#60c8ff!c', .006, .006, 1.5, 0, -.75, 0, 4); }
  for (let i = 0; i < 4; i++) { const J = sub(V, 0, 0, 0, 0, -i * Math.PI / 2 - .785, 0); box(K, J, 'space/hull_a', .34, .26, .3, 1.05, -.13, 0); box(K, J, 'space/hull_o', .2, .3, .12, 1.0, -.15, 0); box(K, J, 'space/hull_b', .14, .1, .5, 1.24, -.05, 0); glow(K, J, '60d8ff', .06, .32, .04, .9, -.16, 0); box(K, J, 'space/solar', .5, .015, .24, 1.55, 0, 0); }
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) glow(K, V, i % 2 ? 'ffd070' : '60ff90', .035, .035, .035, s * .5, .3 + i * .16, 0);
}
function capitol(K, F) {   // a seat of government in orbit: a domed city on a disc, spires, a ring of courts, banners of light
  cyl(K, F, 'space/hull_w', .82, .82, .07, 0, -.04, 0, 16); cyl(K, F, 'space/hull_b', .8, .34, .3, 0, -.34, 0, 12); cyl(K, F, 'space/win_w!e', .3, .3, .16, 0, -.48, 0, 10); cyl(K, F, 'space/hull_b', .26, .04, .5, 0, -.96, 0, 8); glow(K, F, '60d8ff', .06, .06, .06, 0, -1.02, 0);
  torus(K, F, 'space/hull_o', .82, .03, Math.PI * 2, 5); torus(K, sub(F, 0, -.14, 0), 'space/win_w!e', 1.12, .06, Math.PI * 2, 6); for (let i = 0; i < 8; i++) { const S = sub(F, 0, -.14, 0, 0, i * .785, 0); box(K, S, 'space/hull_b', .36, .03, .05, .96, -.015, 0); if (i % 2) { box(K, S, 'space/hull_w', .14, .16, .14, 1.12, -.02, 0); glow(K, S, 'ffd070', .03, .05, .03, 1.12, .15, 0); } }
  const T = [[0, 0, .15, .85], [.26, .1, .09, .5], [-.22, .18, .1, .56], [.12, -.27, .08, .44], [-.25, -.17, .08, .4], [.02, .34, .07, .3], [.42, -.16, .07, .26], [-.46, .02, .07, .28]]; for (const [x, z, w, h] of T) { cyl(K, F, 'space/win_w!e', w, w * .8, h, x, .03, z, 8); cyl(K, F, 'space/hull_w', w * 1.15, w * 1.15, .03, x, .03 + h * .55, z, 8); spire(K, F, 'space/hull_o', w * .85, w * 2.2, x, .03 + h, z, 8); }
  for (let i = 0; i < 10; i++) { const a = i * .628; box(K, F, 'space/hull_w', .12, .1, .12, Math.cos(a) * .62, .03, Math.sin(a) * .62, -a); if (i % 2) glow(K, F, 'ffd070', .02, .22, .02, Math.cos(a) * .74, .03, Math.sin(a) * .74); }
}
function megastructure(K, F, R) {
  const V = sub(F, 0, 0, 0, Math.PI / 2 - .25, 0, .2);   // the ring stands up, facing the viewer
  let a = R() * 6.28; for (const len of [1.9, 1.1, .7, 1.2]) { torus(K, V, 'space/ruin!e', 1.25, .11, len, 4, a); a += len + .25 + R() * .25; }
  torus(K, V, 'space/ruin!e', .8, .05, 2.2, 4, R() * 6); torus(K, V, 'space/ruin!e', .8, .05, 1.4, 4, 3 + R() * 2);
  spire(K, F, 'space/ruin!e', .16, .85, 0, .02, 0, 4); spire(K, sub(F, 0, 0, 0, Math.PI), 'space/ruin!e', .16, .85, 0, .02, 0, 4); glow(K, sub(F, 0, 0, 0, 0, .785), '70ffe8', .1, .1, .1, 0, -.05, 0);
  for (let i = 0; i < 7; i++) { const g = new THREE.OctahedronGeometry(.07 + R() * .1); g.scale(1, 1.6 + R() * 1.6, 1); const b = R() * 6.28, d = 1.0 + R() * .6; K.push('space/ruin!e', sub(F, Math.cos(b) * d, Math.sin(b) * d * .9, (R() - .5) * .5, R() * 3, R() * 3, R() * 3).apply(g)); }
}
function wreck(K, F, R) {   // a warship broken amidships: bow and stern adrift at a kink, ribs bared at the tear, a debris cloud between
  const A = sub(F, .78, .06, .04, .22, .14, .1), B = sub(F, -.72, -.1, -.04, -.1, -.22, -.14);
  box(K, A, 'space/hull_a', 1.0, .24, .34, 0, -.12, 0); box(K, A, 'space/hull_a', .3, .18, .24, .64, -.09, 0); box(K, A, 'space/hull_b', .2, .12, .14, .88, -.06, 0); box(K, A, 'space/hull_o', .5, .03, .36, .1, .12, 0);
  box(K, A, 'space/win_w', .3, .1, .18, -.1, .15, 0); box(K, A, 'space/hull_b', .5, .05, .6, .15, -.03, 0); glow(K, A, 'ff4030', .04, .04, .04, .98, -.02, 0);
  for (let i = 0; i < 4; i++) box(K, A, 'space/hull_b', .03, .22 - i * .035, .32 - i * .03, -.56 - i * .1, -.11, 0);
  box(K, B, 'space/hull_a', .9, .28, .4, 0, -.14, 0); box(K, B, 'space/hull_b', .26, .38, .52, -.56, -.19, 0); box(K, B, 'space/hull_o', .4, .03, .42, -.1, .14, 0); box(K, B, 'space/hull_b', .34, .3, .04, -.3, .14, 0);
  for (const sz of [-1, 0, 1]) { cyl(K, sub(B, -.72, 0, sz * .16, 0, 0, Math.PI / 2), 'space/hull_b', .07, .09, .1, 0, -.05, 0, 6); }
  glow(K, B, '40b0d0', .03, .08, .08, -.7, -.04, .16); box(K, B, 'space/hull_b', .5, .05, .7, 0, -.03, 0);
  for (let i = 0; i < 4; i++) box(K, B, 'space/hull_b', .03, .26 - i * .04, .38 - i * .04, .5 + i * .1, -.13 - i * .01, 0, i * .08);
  for (let i = 0; i < 12; i++) box(K, sub(F, (R() - .5) * .7, (R() - .5) * .7, (R() - .5) * 1.0, R() * 3, R() * 3, R() * 3), R() < .5 ? 'space/hull_b' : 'space/hull_a', .05 + R() * .12, .02 + R() * .03, .05 + R() * .1, 0, 0, 0);
}

// ---- rocks: a displaced icosphere, flat-shaded, each face planar-mapped at the rock texture's texel size
function rockGeo(seed, detail, size, squash = [1, .78, .88]) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, v = new THREE.Vector3(), uv = [];
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const q = [Math.round(v.x * 50), Math.round(v.y * 50), Math.round(v.z * 50)];
    const n = fbm(q[0] * .035 + q[2] * .021 + seed, q[1] * .035 - q[2] * .017 + seed * 1.7, seed, 3) + .35 * hash2(q[0] + q[2] * 131, q[1], seed);
    v.multiplyScalar(.5 + n * .8); p.setXYZ(i, v.x * squash[0], v.y * squash[1], v.z * squash[2]); }
  const k = size * TD / 64, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); n.crossVectors(b.clone().sub(a), c.clone().sub(a));
    const ax = Math.abs(n.x) > Math.abs(n.y) && Math.abs(n.x) > Math.abs(n.z) ? 0 : Math.abs(n.y) > Math.abs(n.z) ? 1 : 2;
    for (const q of [a, b, c]) uv.push((ax === 0 ? q.z : q.x) * k, (ax === 1 ? q.z : q.y) * k); }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
function bigRock(K, F, key, size, seed) { const g = rockGeo(seed, 2, size); g.scale(size, size, size); K.push(key, F.apply(g)); }

// ---- planets
const TYPES = { terran_a: { atm: 0x6ab0ff, clouds: 1 }, terran_b: { atm: 0x70d0c0, clouds: 1 }, ocean: { atm: 0x60c0ff, clouds: 1 }, desert: { atm: 0xf0b070 }, ice: { atm: 0xc0e8ff }, lava: { atm: 0xff6030, e: 1 },
  barren: {}, rust: { atm: 0xe09070 }, gas_a: { atm: 0xf0d0a0, gas: 1, ring: 'ring_a' }, gas_b: { atm: 0x70c8f0, gas: 1, ring: 'ring_b' }, gas_c: { atm: 0xe080d0, gas: 1, ring: 'ring_c' }, toxic: { atm: 0xd0e060 } };
// atmosphere: a hard-edged pixel limb, not a soft halo. Per fragment, the view ray's closest approach to the planet
// centre (in planet radii) picks a band: a thin lit haze inside the limb, a bright rim, a fainter outer shell; band edges
// are broken by a 2x2-pixel ordered dither, and the night side drops a band. Bands only, no smooth falloff.
const SUN = { value: new THREE.Vector3(30, 55, 38).normalize() };   // main.js keeps the key light at this offset from its target
function atmMat(hex, r) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uC: { value: new THREE.Color(hex) }, uR: { value: r }, uSun: SUN },
    vertexShader: 'varying vec3 vWP; varying vec3 vC; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vC = (modelMatrix * vec4(0., 0., 0., 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vWP; varying vec3 vC; uniform vec3 uC, uSun; uniform float uR;
      float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); } float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); }
      void main(){ vec3 V = normalize(vWP - cameraPosition), oc = vC - cameraPosition; float tc = dot(oc, V); vec3 cp = cameraPosition + V * tc;
        float d = length(cp - vC) / uR, th = (b4(gl_FragCoord.xy * .5) - .5) * .018;
        vec3 n = normalize(cp - vC); float lit = dot(n, uSun) + (b4(gl_FragCoord.xy * .5) - .5) * .25;
        int band = d < .935 + th ? -1 : d < 1. ? 0 : d < 1.022 + th ? 1 : d < 1.06 + th ? 2 : -1;
        if (band < 0 || (lit < -.25 && band != 1) || lit < -.6) discard;
        vec3 c = band == 0 ? uC * .55 : band == 1 ? mix(uC, vec3(1.), .35) * 1.05 : uC * .6; float a = band == 0 ? .35 : band == 1 ? .9 : .45;
        if (lit < .15) { c *= .6; a *= .75; }
        gl_FragColor = vec4(c, a); }` });
}
function planet(type, r, R, anim, o = {}) {
  const T = TYPES[type], g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt); tilt.rotation.set(-.6 + R() * .25, 0, (R() - .5) * .7);
  // the map whose texel density lands nearest the stations' (TD / 1.35 .. TD per unit)
  const [, sfx] = [[128, '_s'], [192, '_m'], [256, ''], [384, '_l']].reduce((b, c) => Math.abs(Math.log(c[0] / (6.283 * r * 22))) < Math.abs(Math.log(b[0] / (6.283 * r * 22))) ? c : b), name = 'space/' + type + sfx;
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), mat(name, T.e ? { rough: 1, emissive: 0xffffff, ei: .85, emap: name + '_e' } : { rough: 1 }));
  m.castShadow = m.receiveShadow = true; tilt.add(m); const sp = (.025 + R() * .03) * (T.gas ? 1.6 : 1); anim.push((t) => { m.rotation.y = t * sp; });
  if (T.clouds) { const c = new THREE.Mesh(new THREE.SphereGeometry(r * 1.025, 40, 24), mat('space/clouds' + sfx, { alpha: true, rough: 1 })); c.receiveShadow = true; tilt.add(c); anim.push((t) => { c.rotation.y = t * sp * 1.6 + 1; }); }
  if (T.atm) { const a = new THREE.Mesh(new THREE.SphereGeometry(r * 1.075, 48, 28), atmMat(T.atm, r)); a.renderOrder = 4; g.add(a); }
  if (o.ring ?? (T.gas ? R() < .75 : R() < .12)) {
    const r0 = r * 1.35, r1 = r * (2.0 + R() * .3), rg = new THREE.RingGeometry(r0, r1, 64, 1), p = rg.attributes.position, uv = rg.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - r0) / (r1 - r0), .5);
    rg.rotateX(-Math.PI / 2); const rm = new THREE.Mesh(rg, mat('space/' + (T.ring || 'ring_c'), { alpha: true, double: true, rough: 1 })); rm.castShadow = rm.receiveShadow = true; tilt.add(rm); g.userData.ringR = r1;
  }
  g.userData.tilt = tilt; return g;
}
/** A piece of wreckage: a bent hull plate or two and a snapped strut, dark metal with a scorched edge, tumbling slowly. */
const DEBRIS_M = [new THREE.MeshStandardMaterial({ color: 0x4a4c52, metalness: .5, roughness: .6, flatShading: true }), new THREE.MeshStandardMaterial({ color: 0x2a2624, roughness: .9, flatShading: true })];
function debris(R, anim) {
  const g = new THREE.Group();
  for (let i = 0, n = 1 + Math.floor(R() * 3); i < n; i++) { const w = .08 + R() * .16, m = new THREE.Mesh(new THREE.BoxGeometry(w, .012 + R() * .02, w * (.4 + R() * .6)), DEBRIS_M[R() < .75 ? 0 : 1]);
    m.position.set((R() - .5) * .14, (R() - .5) * .06, (R() - .5) * .14); m.rotation.set(R() * 3, R() * 3, R() * 3); m.castShadow = true; g.add(m); }
  if (R() < .6) { const st = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .16 + R() * .12, 5), DEBRIS_M[0]); st.rotation.set(R() * 3, 0, R() * 3); g.add(st); }
  const sx = (R() - .5) * .6, sz = (R() - .5) * .6; anim.push((t) => { g.rotation.x = t * sx; g.rotation.z = t * sz; });
  return g;
}
function moon(r, R, anim) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), mat('space/moon_' + 'abc'[Math.floor(R() * 3)], { rough: 1 })); m.castShadow = m.receiveShadow = true; const s = .1 + R() * .1; anim.push((t) => { m.rotation.y = t * s; }); return m; }

export async function build(W, opt) {
  DERELICT = W.data?.variant === 'derelict';
  const { GW, GH, UW, UH, seed } = W, root = new THREE.Group(), anim = [], U = { uT: { value: 0 } };
  // ---- cell indicators (padded grid) and their smooth samplers
  const ind = (name) => { const f = new Float32Array(GW * GH); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) f[y * GW + x] = W.cl(x, y) === LID[name] ? 1 : 0; return f; };
  const NEBI = ind('nebula'), ASTI = ind('asteroids'), WELI = ind('gravity_well');
  const cellAt = (f, cx, cy) => f[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))];
  const edge = (x, z) => { const s = (a) => { const t = Math.max(0, Math.min(1, a / 9)); return t * t * (3 - 2 * t); }; return s(x) * s(UW - x) * s(z) * s(UH - z); };
  const bil = (f, x, z) => { const gx = x / C - .5, gz = z / C - .5, x0 = Math.floor(gx), z0 = Math.floor(gz), fx = gx - x0, fz = gz - z0;
    return ((cellAt(f, x0, z0) * (1 - fx) + cellAt(f, x0 + 1, z0) * fx) * (1 - fz) + (cellAt(f, x0, z0 + 1) * (1 - fx) + cellAt(f, x0 + 1, z0 + 1) * fx) * fz) * edge(x, z); };
  const md = new Uint8Array(GW * GH * 4); for (let i = 0; i < GW * GH; i++) { md[i * 4] = NEBI[i] * 255; md[i * 4 + 1] = ASTI[i] * 255; md[i * 4 + 2] = WELI[i] * 255; md[i * 4 + 3] = 255; }
  const tMask = new THREE.DataTexture(md, GW, GH, THREE.RGBAFormat); tMask.magFilter = tMask.minFilter = THREE.LinearFilter; tMask.needsUpdate = true;
  Object.assign(U, { tMask: { value: tMask }, uSize: { value: new THREE.Vector2(UW, UH) }, uFog: { value: new THREE.Color(BG) } });

  // ---- gravity wells: connected cells; a broad basin plus a funnel at each well's deepest cell
  const wells = [];
  { const seen = new Uint8Array(GW * GH), depth = new Float32Array(GW * GH).fill(1e9), q = [];
    for (let k = 0; k < GW * GH; k++) if (!WELI[k]) { depth[k] = 0; q.push(k); }
    for (let h = 0; h < q.length; h++) { const k = q[h], x = k % GW, y = (k / GW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const n = ny * GW + nx; if (depth[n] > depth[k] + 1) { depth[n] = depth[k] + 1; q.push(n); } } }
    for (let k = 0; k < GW * GH; k++) { if (!WELI[k] || seen[k]) continue; const cells = [k]; seen[k] = 1;
      for (let h = 0; h < cells.length; h++) { const c = cells[h], x = c % GW, y = (c / GW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const n = ny * GW + nx; if (WELI[n] && !seen[n]) { seen[n] = 1; cells.push(n); } } }
      let mx = 0, mz = 0; for (const c of cells) { mx += c % GW; mz += (c / GW) | 0; } mx /= cells.length; mz /= cells.length;
      let best = cells[0], bv = -1; for (const c of cells) { const v = depth[c] * 3 - Math.hypot(c % GW - mx, ((c / GW) | 0) - mz) * .5; if (v > bv) { bv = v; best = c; } }
      const n = cells.length, big = n >= 40, x = (best % GW + .5) * C, z = (((best / GW) | 0) + .5) * C; if (edge(x, z) < .9) continue;
      wells.push({ x, z, n, A: big ? 4.4 : n >= 6 ? 1.7 : 1.0, r0: big ? 3.4 : n >= 6 ? 1.9 : 1.2, R: big ? 3.6 : n >= 6 ? 1.7 : 1.0 }); }
    wells.sort((a, b) => b.n - a.n); wells.length = Math.min(4, wells.length); }
  const HW = UW + 1, HH = UH + 1, HF = new Float32Array(HW * HH);
  { let f = new Float32Array(HW * HH); for (let j = 0; j < HH; j++) for (let i = 0; i < HW; i++) f[j * HW + i] = bil(WELI, i, j);
    const r = 5, t = new Float32Array(HW * HH);
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < HH; j++) for (let i = 0; i < HW; i++) { let s = 0; for (let d = -r; d <= r; d++) s += f[j * HW + Math.max(0, Math.min(HW - 1, i + d))]; t[j * HW + i] = s / (2 * r + 1); }
      for (let j = 0; j < HH; j++) for (let i = 0; i < HW; i++) { let s = 0; for (let d = -r; d <= r; d++) s += t[Math.max(0, Math.min(HH - 1, j + d)) * HW + i]; f[j * HW + i] = s / (2 * r + 1); } }
    for (let j = 0; j < HH; j++) for (let i = 0; i < HW; i++) { const b = Math.max(0, Math.min(1, (f[j * HW + i] - .12) / .8)); let h = -1.5 * b * b * (3 - 2 * b);
      for (const w of wells) h -= w.A / (1 + ((i - w.x) ** 2 + (j - w.z) ** 2) / (w.r0 * w.r0));
      HF[j * HW + i] = h * edge(i, j); } }
  const floorH = (x, z) => { if (x < 0 || z < 0 || x >= UW || z >= UH) return 0; const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j;
    return (HF[j * HW + i] * (1 - fx) + HF[j * HW + i + 1] * fx) * (1 - fz) + (HF[(j + 1) * HW + i] * (1 - fx) + HF[(j + 1) * HW + i + 1] * fx) * fz; };
  W.heightAt = floorH;

  // ---- the floor
  { const cores = wells.map((w) => new THREE.Vector4(w.x, w.z, w.R, 1)); while (cores.length < 4) cores.push(new THREE.Vector4(0, 0, 1, 0));
    const fm = new THREE.ShaderMaterial({ uniforms: { ...U, uCore: { value: cores } }, vertexShader: VS, fragmentShader: `varying vec3 vWP; uniform vec4 uCore[4]; ${GLSL}
      const vec3 BGR[5] = ${pal(['#05060f', '#070919', '#0a0c24', '#0f0f30', '#15143c'])};
      vec3 starL(vec2 tc, float sd, float dens, float farView){
        dens *= mix(1., .12, farView);
        float h = h21(tc + sd); vec3 c = vec3(0.);
        float k = h21(tc * 1.7 + sd + 3.); vec3 tint = k < .5 ? vec3(.78, .86, 1.) : k < .8 ? vec3(1., .94, .78) : vec3(1., .72, .62);
        if (h > 1. - dens * .0045) { float b = h > 1. - dens * .00035 ? 1.25 : h > 1. - dens * .0013 ? .55 : .2; if (b > 1.) b *= .7 + .3 * step(.35, fract(uT * .35 + k * 9.)); c = tint * b; }
        else { float nb = max(max(h21(tc + vec2(1, 0) + sd), h21(tc - vec2(1, 0) + sd)), max(h21(tc + vec2(0, 1) + sd), h21(tc - vec2(0, 1) + sd))); if (nb > 1. - dens * .00035) c = vec3(.5, .6, .9) * .4; }
        return c * mix(1., .22, farView); }
      void main(){
        vec2 tc = floor(vWP.xz * 16.), tp = (tc + .5) / 16.; float by = bayer4(tc); vec4 m = mk(warp(tp));
        float farView = smoothstep(35., 100., distance(vWP, cameraPosition));
        float n = fbm(tp * .03 + 7.) * .65 + fbm(tp * .11 + 31.) * .35;
        vec3 col = BGR[int(clamp(floor((n - .36) / .07 + by * .9), 0., 4.))];
        int ps = nebSel(tp, by); float ng = m.r + (by - .5) * .3;
        if (ng > .3) col = mix(col, NEB[ps * 6], ng > .75 ? .55 : .3);
        if (m.g + (by - .5) * .35 > .45) { col += ${lin('#1a120e')}; float dh = h21(tc + 91.); if (dh > mix(.99, .9995, farView)) col = mix(dh > .997 ? ${lin('#8a7864')} : ${lin('#4e4240')}, col, farView * .8); }
        vec3 V = normalize(vWP - cameraPosition); float k = 1. / max(.25, -V.y);
        vec3 st = starL(tc, 0., 1., farView) + starL(floor((vWP.xz + V.xz * 7. * k) * 16.), 17., .8, farView) * .55 + starL(floor((vWP.xz + V.xz * 18. * k) * 16.), 43., .7, farView) * .3;
        col += st * (1. - .5 * smoothstep(.3, .8, m.r));
        // sector grid: a line per cell, stronger every fourth; in a well it brightens and gains a dotted unit grid
        float wm = smoothstep(.15, .7, m.b);
        float g1 = (mod(tc.x, 64.) < .5 || mod(tc.y, 64.) < .5) ? 1. : 0., g4 = (mod(tc.x, 256.) < .5 || mod(tc.y, 256.) < .5) ? 1. : 0.;
        float gu = ((mod(tc.x, 16.) < .5 && mod(tc.y, 4.) < 1.5) || (mod(tc.y, 16.) < .5 && mod(tc.x, 4.) < 1.5)) ? 1. : 0.;
        col += ${lin('#2a3c8c')} * (g1 * .05 + g4 * .08) * (1. + wm * 5.) + ${lin('#5a48d8')} * gu * wm * .3;
        // matter spiralling into each well: dashes along log-spiral arms, stepping inward
        for (int i = 0; i < 4; i++) { vec4 c = uCore[i]; if (c.w < .5) continue; vec2 dl = tp - c.xy; float r = length(dl); if (r > c.z * 10. || r < c.z * .9) continue;
          float a = atan(dl.y, dl.x) / 6.2832, lr = log(r / c.z), N = 40., arm = a * N + lr * 9., ai = mod(floor(arm), N), af = fract(arm);
          float al = lr * 7. + uT * .22 + h21(vec2(ai, 3. + float(i))) * 9., seg = floor(al), sf = fract(al);
          float on = step(.6, h21(vec2(ai * 7. + seg, seg * 3. + float(i)))) * step(sf, .5);
          float line = step(abs(af - .5), max(.075 / (6.2832 * r / N), .03)) * on;
          float heat = clamp(1. - (r - c.z) / (c.z * 6.), 0., 1.), fade = smoothstep(c.z * 10., c.z * 5., r);
          col += mix(${lin('#4838c8')}, ${lin('#ffa040')}, heat * heat) * line * fade * (.35 + heat * 1.3); }
        gl_FragColor = vec4(mix(col, uFog, fogF(vWP)), 1.); }` });
    const g = new THREE.PlaneGeometry(UW, UH, UW, UH); g.rotateX(-Math.PI / 2); g.translate(UW / 2, 0, UH / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, floorH(Math.min(UW - .001, p.getX(i)), Math.min(UH - .001, p.getZ(i))));
    root.add(new THREE.Mesh(g, fm));
    for (const [w, h, x, z] of [[UW + 700, 350, UW / 2, -175], [UW + 700, 350, UW / 2, UH + 175], [350, UH, -175, UH / 2], [350, UH, UW + 175, UH / 2]]) { const o = new THREE.PlaneGeometry(w, h); o.rotateX(-Math.PI / 2); o.translate(x, 0, z); root.add(new THREE.Mesh(o, fm)); } }

  // ---- black holes: an accretion disc of pixel ringlets (each ring turning at its own speed), a dark core, a photon ring
  const bills = [];
  for (const w of wells) {
    const y = floorH(w.x + w.R * 1.05, w.z) + .3, g = new THREE.Group(); g.position.set(w.x, y, w.z); root.add(g);
    const dm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: U.uT, uR: { value: w.R } }, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vP; uniform float uT, uR; ${GLSL.split('const vec3 NEB')[0]} const vec3 HOT[5] = ${pal(['#5a1030', '#b02828', '#f06020', '#ffb040', '#fff0c0'])};
      void main(){ vec2 q = (floor(vP.xz * 16.) + .5) / 16.; float r = length(q) / uR, a = atan(q.y, q.x) / 6.2832; if (r < .3 || r > 1.) discard;
        float bi = floor(r * uR * 5.), M = floor(5. + bi * 1.6), sp = .012 / pow(r, 1.5);
        float seg = mod(floor((a + uT * sp + bi * .37) * M), M), h = h21(vec2(seg, bi + 5.)); if (h < .12 + r * r * .5) discard;
        float heat = 1. - (r - .3) / .7; int k = int(clamp(floor(heat * 4.4 + h * 1.4 - .4), 0., 4.));
        gl_FragColor = vec4(HOT[k] * (.65 + heat * .45), 1.); }` });
    const disc = new THREE.Mesh(new THREE.RingGeometry(w.R * .28, w.R, 48, 1).rotateX(-Math.PI / 2), dm); disc.rotation.set(.1, 0, .08); g.add(disc);
    g.add(new THREE.Mesh(new THREE.SphereGeometry(w.R * .27, 24, 16), new THREE.MeshBasicMaterial({ color: 0x000000 })));
    const pr = new THREE.Mesh(new THREE.TorusGeometry(w.R * .285, w.R * .014 + .012, 4, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.2, .8) })); g.add(pr); bills.push(pr);
    const L = new THREE.PointLight(0xff9040, 30 * w.R, 12 * w.R, 2); L.position.set(0, 1.2, 0); g.add(L);
  }

  // ---- nebulae: six stacked sheets, each showing the cloud where it is denser than the sheet's level (pixel terraces)
  { const quads = []; for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { let on = 0; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) on += cellAt(NEBI, x + dx, y + dy); if (on) quads.push(x, y); }   // three cells out: the warped cloud reaches past one, and was cut off there in a straight line (space playtest 2027-01-02)
    const pos = new Float32Array(quads.length / 2 * 18); for (let q = 0, o = 0; q < quads.length; q += 2) { const x0 = quads[q] * C, z0 = quads[q + 1] * C, x1 = x0 + C, z1 = z0 + C; pos.set([x0, 0, z0, x0, 0, z1, x1, 0, z1, x0, 0, z0, x1, 0, z1, x1, 0, z0], o); o += 18; }
    const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    for (let k = 0; k < 6; k++) {
      const nm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uK: { value: k } }, vertexShader: VS, fragmentShader: `varying vec3 vWP; uniform float uK; ${GLSL}
        void main(){ vec2 tc = floor(vWP.xz * 16.), tp = (tc + .5) / 16.; float by = bayer4(tc); float m = mk(warp(tp)).r;
          vec2 q = tp + vec2(uT * .05, uT * .02) + uK * vec2(.37, -.23);
          float w = fbm(q * .09 + uK * .13), d = fbm(q * .16 + vec2(w * 2.2, -w * 1.7) + 9.) * .8 + fbm(tp * .5 + uK * 3.1) * .2;
          float dens = d + (m - .5) * .8 + (by - .5) * .07, th = .6 + uK * .075;
          if (dens < th) discard;
          int ps = nebSel(tp, by); vec3 col = NEB[ps * 6 + int(uK)];
          float farView = smoothstep(35., 100., distance(vWP, cameraPosition));
          float a = .2 + uK * .03; if (uK > 2.5 && h21(tc + uK * 7.) > mix(.9975, .9999, farView)) { col = mix(vec3(1.2, 1.15, 1.1), col, farView * .9); a = mix(1., a, farView); }
          gl_FragColor = vec4(mix(col, uFog, fogF(vWP)), a); }` });
      const mesh = new THREE.Mesh(ng, nm); mesh.position.y = .28 + k * .25; mesh.renderOrder = 10 + k; mesh.frustumCulled = false; root.add(mesh);
    } }

  // ---- places
  const P = new Map(), discs = [], later = [], R0 = rng(seed + 77), keep = [];   // keep: [x, z, r] discs the rocks stay out of
  const shipMesh = SHIPS.map((f) => { const K = new Kit(); f(K, F0()); return done(K); });
  const ship = (i) => { const g = shipMesh[i % shipMesh.length].clone(); g.scale.setScalar(1.8); return g; };   // readable from d 16 to 40
  const marker = (g, r, col, dbl) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(.7), transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const add = (geo) => { const pa = geo.attributes.position, { x: gx, y: gy, z: gz } = g.position;   // drape over the floor (well slopes)
      const k = g.scale.x; for (let i = 0; i < pa.count; i++) pa.setY(i, (floorH(gx + pa.getX(i) * k, gz + pa.getZ(i) * k) - gy + .07) / k);
      const x = new THREE.Mesh(geo, m); x.renderOrder = 2; g.add(x); };
    add(new THREE.RingGeometry(r - .03, r + .03, 96).rotateX(-Math.PI / 2)); if (dbl) add(new THREE.RingGeometry(r + .15, r + .18, 96).rotateX(-Math.PI / 2));
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, t = new THREE.PlaneGeometry(i % 3 ? .12 : .3, .05).rotateX(-Math.PI / 2).rotateY(-a).translate(Math.cos(a) * (r - (i % 3 ? .1 : .19)), 0, Math.sin(a) * (r - (i % 3 ? .1 : .19))); add(t); } };
  const pin = (g, y, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.06, y, .06), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(.9), transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.y = y / 2 + .07; g.add(m); };
  const orbiter = (parent, obj, rad, speed, phase, incl = 0, y = 0, roll = incl * .6) => { const tilt = new THREE.Group(), piv = new THREE.Group(); tilt.rotation.set(incl, 0, roll); tilt.add(piv); piv.add(obj); obj.position.set(rad, y, 0); parent.add(tilt); anim.push((t) => { piv.rotation.y = phase + t * speed; }); return obj; };
  const long = (o) => { o.userData.long = true; return o; };
  const station = (fn, ...a) => { const K = new Kit({ low: W.low }); fn(K, F0(), ...a); const g = done(K); g.scale.setScalar(1.35); return g; };

  for (const p of W.data.places) {
    const [x, z] = W.cellPos(p.at.x, p.at.y), y0 = floorH(x, z), R = rng(strSeed(p.id) ^ (seed * 977)), g = new THREE.Group(); g.position.set(x, y0, z);
    if (p.layer === 'world') {
      const rank = p.rank | 0, tags = p.tags || [], hab = p.size === 'habitat'; let r, body, cy, orb;
      if (hab) {   // a wheel habitat, spinning on a tilted axis
        r = 1.5; cy = 1.9; body = new THREE.Group(); const tl = new THREE.Group(), w = station(wheel, 1.05); tl.rotation.set(-.3, 0, .25 + R() * .2); tl.add(w); body.add(tl); anim.push((t) => { w.rotation.y = t * .12; }); orb = 2.1;
      } else {
        // the planet's type is the shared pick (colony towns take their weather from it); one draw kept so the rest stays as it was
        R(); const type0 = worldPlanetTypes(W.data.places, seed).get(p.id) || 'barren';
        // the derelict's worlds are dead ones: no blue-green living planet under a dead station (panel 2027-01-01)
        const type = DERELICT ? ({ terran_a: 'barren', terran_b: 'rust', ocean: 'ice', toxic: 'rust' })[type0] ?? type0 : type0;
        r = [.8, 1.05, 1, 1.6, 2.4][rank] * (.94 + R() * .12) * (TYPES[type].gas ? 1.3 : 1); cy = r + .5;
        body = planet(type, r, R, anim, rank === 4 ? { ring: false } : {}); orb = Math.max(r * 1.22 + .5, (body.userData.ringR || 0) + .45);
      }
      body.position.y = cy; g.add(body);
      const sats = [];   // things in orbit, inner to outer
      if (hab) sats.push([moon(.36 + R() * .1, R, anim), .05]);
      else if (rank <= 1 && !tags.length) sats.push([station(outpost), .09]);
      if (rank === 3) sats.push([station(wheel, .42), .07]);
      if (rank === 4) { const K = new Kit(), rr = r * 1.55; torus(K, F0(), 'space/hull_a', rr, .08, Math.PI * 2, 6);
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, A = sub(F0(), Math.cos(a) * rr, 0, Math.sin(a) * rr, 0, -a);
          if (i % 3 === 0) { box(K, A, 'space/win_w!e', .3, .2, .5, 0, -.1, 0); box(K, A, 'space/hull_o', .34, .04, .3, 0, .1, 0); glow(K, A, 'ffd070', .05, .05, .05, .2, .12, 0); }
          else { box(K, A, 'space/hull_b', .16, .12, .2, 0, -.06, 0); box(K, A, 'space/solar', .5, .015, .22, .3, 0, 0); } }
        const ringM = done(K); body.userData.tilt.add(ringM); anim.push((t) => { ringM.rotation.y = t * .03; });
        sats.push([long(station(shipyard)), .035], [station(wheel, .5), .05]); }
      for (const t of tags) {
        if (t === 'agriculture') sats.push([station(agri), .08]);
        if (t === 'trade_hub') sats.push([station(tradeHub, R), .07], [ship(1), -.16], [ship(3), .13]);
        if (t === 'research_station') sats.push([station(research), .07]);
        if (t === 'spaceport') sats.push([station(port), .06], [ship(0), .22], [ship(0), -.19], [ship(1), .15]);
        if (t === 'shipyard' && rank !== 4) sats.push([long(station(shipyard)), .035]);
        if (t === 'capital') sats.push([station(capitol), .05]);
        if (t === 'jump_gate') sats.push([station(jumpGate), .04], [ship(1), .14]);
        if (t === 'frontier') sats.push([station(defence), .08], [station(defence), .08]);
      }
      const nm = hab ? 0 : rank >= 3 ? 1 + (R() < .5) : R() < .3 ? 1 : 0; for (let i = 0; i < nm; i++) sats.push([moon(.16 + R() * .14 + rank * .025, R, anim), .04 + R() * .04]);
      // a derelict's wreckage drifting on its orbits: torn hull plates and snapped struts round every station (panel 2027-01-01)
      if (DERELICT) for (let i = 0, n = 3 + rank; i < n; i++) sats.push([debris(R, anim), (R() < .5 ? 1 : -1) * (.02 + R() * .05)]);
      // orbits with clearance: everything sits on shells around the body's centre. The body (atmosphere, rings, ring
      // station) fills the inner sphere; each lane is a shell wide enough for its members' boxes (long hulls fly
      // tangentially), shells are GAP apart, and a lane's members share one angular speed, evenly spaced, so they never meet.
      const GAP = .3, ctr = new THREE.Vector3(), v3 = new THREE.Vector3(), box3 = new THREE.Box3();
      body.position.set(0, 0, 0); body.updateMatrixWorld(true); let prev = 0;
      body.traverse((m) => { if (!m.isMesh) return; const pa = m.geometry.attributes.position; for (let i = 0; i < pa.count; i++) prev = Math.max(prev, v3.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld).length()); });
      prev = Math.max(prev, r * 1.55);   // lanes in front of / behind the body stay off its disc on screen (52 deg pitch, lean below)
      body.position.y = cy;
      const items = sats.map(([o, sp]) => { const isShip = Math.abs(sp) > .1, long = o.userData.long; o.rotation.y = isShip || long ? Math.PI / 2 : 0; o.position.set(0, 0, 0); o.updateMatrixWorld(true); box3.setFromObject(o);
        return { o, isShip, x0: box3.min.x, x1: box3.max.x, t: Math.max(-box3.min.z, box3.max.z), h: Math.max(-box3.min.y, box3.max.y) }; });
      items.sort((a, b) => a.isShip - b.isShip);
      const lanes = []; let ln = null;
      const radOf = (L, it) => prev + GAP + Math.max(L ? L.inn : 0, it ? -it.x0 : 0);
      const close = () => { if (!ln) return; ln.rad = prev + GAP + ln.inn; let out = 0; for (const it of ln.m) out = Math.max(out, Math.hypot(ln.rad + it.x1, it.t, it.h)); prev = out; lanes.push(ln); ln = null; };
      for (const it of items) {
        if (ln && ln.isShip === it.isShip) { const rad = radOf(ln, it), tw = Math.max(ln.tw, 2 * it.t + .5); if ((ln.m.length + 1) * tw <= 6.283 * rad * .8) { ln.m.push(it); ln.inn = Math.max(ln.inn, -it.x0); ln.tw = tw; continue; } }
        close(); ln = { m: [it], inn: -it.x0, tw: 2 * it.t + .5, isShip: it.isShip, incl: (R() - .5) * .22 }; }
      close();
      // the whole orbit system leans toward the camera (far side lower, never into the floor), so lanes behind the body
      // do not climb over the marker circle on screen; the circle clears every lane's on-screen reach at the default pitch
      const hm = Math.max(.2, ...items.map((it) => it.h)), th = Math.max(.06, Math.min(.2, (cy - .45 - hm) / Math.max(1, prev))), COT = 1 / Math.tan(THREE.MathUtils.degToRad(52));
      for (const L of lanes) { const w = (L.isShip ? .9 : .32) / L.rad * (R() < .2 ? -1 : 1), ph = R() * 6.28; L.incl = -th + (R() - .5) * .06;
        L.m.forEach((it, k) => { if (it.isShip) it.o.rotation.y = w > 0 ? Math.PI / 2 : -Math.PI / 2;
          const piv = new THREE.Group(); piv.position.y = cy; g.add(piv); orbiter(piv, it.o, L.rad, w, ph + k * 6.283 / L.m.length, L.incl, 0, (R() - .5) * .1); }); }
      let ringR = prev + .35;   // the marker circle: outside every lane's reach, as seen from the default camera
      for (const L of lanes) for (const it of L.m) { const out = Math.hypot(L.rad + it.x1, it.t), up = (cy + it.h) * COT;
        ringR = Math.max(ringR, Math.hypot(out, up) + .3, out * Math.cos(th) + (cy + it.h - out * Math.sin(th)) * COT + .3); }
      if (tags.includes('mining')) {   // a rig on an ore rock beside the body, haulers shuttling between them, arcing over the lanes
        const K = new Kit(), F = F0(); bigRock(K, F, 'space/rock_ore', .6, R() * 99); box(K, F, 'space/truss!ad', .16, .6, .16, .05, .3, 0); box(K, F, 'space/hull_o', .26, .14, .26, .05, .32, 0); glow(K, F, 'ffd070', .05, .05, .05, .05, .9, 0); box(K, F, 'space/hull_b', .36, .06, .2, -.26, .34, .1); glow(K, F, '60ff90', .04, .04, .04, -.4, .4, .1); box(K, F, 'space/hull_a', .2, .16, .14, .3, .26, -.1);
        const rig = done(K), a = .55 + R() * .5, d = prev + GAP + .85; rig.position.set(Math.cos(a) * d, cy * .7, Math.sin(a) * d); g.add(rig); anim.push((t) => { rig.rotation.y = t * .04; });
        const A = rig.position.clone().add(new THREE.Vector3(0, .5, 0)), dir = A.clone().sub(new THREE.Vector3(0, cy, 0)).normalize(), B = new THREE.Vector3(0, cy, 0).add(dir.clone().multiplyScalar(r * 1.15)), yaw = -Math.atan2(dir.z, dir.x);
        const lift = 1.3 + lanes.length * .35;
        for (let i = 0; i < 2; i++) { const s = ship(2); g.add(s); anim.push((t) => { const u = (t * .07 + i * .5) % 1, k = u < .5 ? u * 2 : 2 - u * 2, e = k * k * (3 - 2 * k); s.position.lerpVectors(B, A, e); s.position.y += Math.pow(Math.sin(e * Math.PI), .35) * lift; s.rotation.y = u < .5 ? yaw : yaw + Math.PI; }); }
        ringR = Math.max(ringR, d + 1.15, Math.hypot(d + .85, (cy * .7 + 1) * COT) + .3);
      }
      if (tags.includes('ancient_ruins')) {   // the alien ring floats beside the system, clear of its marker circle
        const ms = station(megastructure, R), d = ringR + 2.5, pid = p.id; g.add(ms); anim.push((t) => { ms.position.y = 2.1 + Math.sin(t * .5 + x) * .08; });
        later.unshift(() => {   // on the side with most room: away from other circles and from the lanes leaving this place
          const segs = W.data.links.filter((L) => L.from === pid || L.to === pid).map((L) => P.get(L.from === pid ? L.to : L.from)).filter(Boolean);
          let best = -1e9, bx = 0, bz = 0;
          for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, mx = x + Math.cos(a) * d, mz = z + Math.sin(a) * d; let sc = 9;
            for (const [n, ox, oz, or] of discs) if (n !== p.name) sc = Math.min(sc, Math.hypot(mx - ox, mz - oz) - or - 2.2);
            for (const o of segs) { const ux = o.x - x, uz = o.z - z, l2 = ux * ux + uz * uz, t = Math.max(0, Math.min(1, ((mx - x) * ux + (mz - z) * uz) / l2)); sc = Math.min(sc, Math.hypot(mx - x - ux * t, mz - z - uz * t) - 2.2); }
            if (mz < z) sc -= .5;   // prefer the near side, where it does not hide behind the planet
            if (sc > best) { best = sc; bx = mx - x; bz = mz - z; } }
          ms.position.set(bx, 2.1, bz); keep.push([x + bx, z + bz, 2.4]); discs.push([p.name + ' ruin', x + bx, z + bz, 2.0]); }); }
      const col = rank === 4 ? 0xffd070 : rank >= 2 ? 0x70d0ff : 0x4890d8; marker(g, ringR, col, rank >= 3); pin(g, cy - r - .1, col);
      P.set(p.id, { x, z, r: ringR + (rank >= 3 ? .25 : 0) }); discs.push([p.name, x, z, ringR + (rank >= 3 ? .18 : 0)]); keep.push([x, z, ringR + .5]);
    } else if (p.layer === 'system') {   // a star (none where the place sits in a gravity well: the black hole is its heart)
      if (bil(WELI, x, z) > .5) continue;
      const tint = [[2.6, 2.0, 1.0], [2.8, 1.3, .7], [1.5, 2.0, 2.9], [2.5, 2.3, 2.0], [2.7, 1.7, .8]][Math.floor(R() * 5)], r = 1.45 + R() * .45, cy = r + .9, c = new THREE.Color(...tint.map((v) => v * .44));   // under the bloom knee, so the granulation still reads
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshBasicMaterial({ map: tex('space/star'), color: c })); s.position.y = cy; g.add(s); anim.push((t) => { s.rotation.y = t * .05; });
      // corona: a camera-facing card of hard pixel bands (16 texels per unit, like the floor), ordered-dithered at each
      // band edge, with stepped four-point rays; additive, so it brightens the starfield behind without a soft blur
      const CR = r * 2.6, cm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT, uC: { value: new THREE.Color(...tint.map((v) => v / 2.9)) }, uR: { value: r }, uS: { value: CR } },
        vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `varying vec2 vP; uniform vec3 uC; uniform float uR, uS, uT;
          float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); } float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); }
          void main(){ vec2 tc = floor(vP * 16.), q = (tc + .5) / 16.; float d = length(q) / uR, by = b4(tc) - .5, fl = .5 + .5 * sin(uT * .8 + atan(q.y, q.x) * 5.);
            float k = d < 1.1 + by * .08 ? .5 : d < 1.28 + by * .12 ? .26 : d < 1.6 + by * .18 + fl * .06 ? .12 : d < 2.2 + by * .3 ? .045 : 0.;
            vec2 aq = abs(q) / uR; float ray = 0.;
            if (min(aq.x, aq.y) < .045) ray = max(aq.x, aq.y) < 1.6 ? .24 : max(aq.x, aq.y) < 2.2 ? .09 : 0.;
            float v = max(k, ray); if (v <= 0. || d < .97) discard; gl_FragColor = vec4(uC * v, 1.); }` });
      const card = new THREE.Mesh(new THREE.PlaneGeometry(CR * 2, CR * 2), cm); card.position.y = cy; card.renderOrder = 20; g.add(card); bills.push(card);
      // a warm pool on the floor below: stepped rings, so the star reads as the system's heart even from far out
      const fm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(...tint.map((v) => v / 2.9)) }, uR: { value: r * 3.6 } },
        vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `varying vec2 vP; uniform vec3 uC; uniform float uR;
          float b2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); } float b4(vec2 a){ return b2(.5 * a) * .25 + b2(a); }
          void main(){ vec2 tc = floor(vP * 16.); float d = length((tc + .5) / 16.) / uR + (b4(tc) - .5) * .07; float v = d < .38 ? .2 : d < .62 ? .12 : d < 1. ? .055 : 0.;
            if (v <= 0.) discard; gl_FragColor = vec4(uC * v, 1.); }` });
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(r * 7.4, r * 7.4).rotateX(-Math.PI / 2), fm); pool.position.y = .05; pool.renderOrder = 1; g.add(pool);
      const L = new THREE.PointLight(new THREE.Color(...tint.map((v) => v / 2.9)), 220, 46, 2); L.position.y = cy; g.add(L);
      later.push(() => { let mr = r * 2.2; for (const [, bx, bz, br] of discs) mr = Math.min(mr, Math.hypot(bx - x, bz - z) - br - .5);   // clear of the worlds' circles
        let free = 1e9; for (const [, bx, bz, br] of discs) free = Math.min(free, Math.hypot(bx - x, bz - z) - br);
        const k = Math.max(.6, Math.min(1, mr / (r * 1.25))); fm.uniforms.uR.value = Math.max(r * 1.5, Math.min(r * 3.6, free / k - .3));   // the floor pool stops short of neighbours g.scale.setScalar(k); mr = Math.max(r * 1.25 * k, mr);   // crowded: a smaller star
        marker(g, mr / k, 0xffc060); keep.push([x, z, mr + .3]); discs.push([p.name, x, z, mr]); });
    } else if (p.site) {   // dungeon sites: a broken hulk, or a hollowed asteroid with lit tunnel mouths
      const K = new Kit(), F = F0(); let m;
      if (/tunnel|mine|cave/i.test(p.words ?? p.name)) { bigRock(K, F, 'space/rock_a', .85, R() * 99);
        for (const [a, e] of [[.9, .1], [1.7, .5], [2.3, -.25], [1.3, -.5]]) { const T = sub(F, Math.cos(a) * Math.cos(e) * .62, Math.sin(e) * .5, Math.sin(a) * Math.cos(e) * .62, 0, -a + Math.PI / 2, 0); const TT = sub(T, 0, 0, 0, Math.PI / 2 - e); cyl(K, TT, 'space/hull_b', .17, .17, .12, 0, 0, 0, 8); cyl(K, TT, '#ffb040!e', .11, .11, .125, 0, 0, 0, 8); }
        box(K, F, 'space/truss!ad', .1, .5, .1, -.2, .5, .1); glow(K, F, 'ff5040', .04, .04, .04, -.2, 1.0, .1); m = done(K); anim.push((t) => { m.rotation.y = Math.sin(t * .1) * .15; });
      } else { wreck(K, F, R); m = done(K); m.rotation.set(.1, .25 + R() * .5, .12); m.scale.setScalar(1.45); anim.push((t) => { m.rotation.y += .0004; m.position.y = 1.5 + Math.sin(t * .4 + z) * .06; }); }
      m.position.y = 1.5; g.add(m); marker(g, 1.35, 0xff9040); discs.push([p.name, x, z, 1.35]); pin(g, .7, 0xff9040); keep.push([x, z, 1.7]);
    } else continue;
    root.add(g);
  }

  for (const f of later) f();
  for (let i = 0; i < discs.length; i++) for (let j = i + 1; j < discs.length; j++) { const [a, ax, az, ar] = discs[i], [b, bx, bz, br] = discs[j], gap = Math.hypot(ax - bx, az - bz) - ar - br;
    if (gap < .4) console.log('[space] marker overlap', a, '|', b, gap.toFixed(2)); }
  // ---- hyperspace lanes: a dashed light strip between the places' rings, ships along some of them
  const lanePts = [];
  // A party between two stations stands on the lane as it is drawn (it bends, and starts at a place's ring), low over it; at a place it stays above it.
  W.partyShip = () => ship(0);   // what the party flies between worlds
  W.onLane = (x, z) => {
    for (const p of P.values()) if (Math.hypot(p.x - x, p.z - z) < Math.min(p.r * .4, 3)) return null;
    let best = null, far = 12;
    for (let i = 0; i < lanePts.length; i += 2) { const d = Math.hypot(lanePts[i] - x, lanePts[i + 1] - z); if (d < far) { far = d; best = [lanePts[i], lanePts[i + 1]]; } }
    return best;
  };
  { const lm = (col, gate) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.uT, uC: { value: new THREE.Color(col) } },
      vertexShader: 'attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vS; uniform vec3 uC; uniform float uT; void main(){ float s = floor(vS.x * 16.) / 16., d = fract(s * ${gate ? '.5' : '.9'} - uT * ${gate ? '.9' : '.4'});
        float core = step(abs(vS.y), .3), dash = ${gate ? '.55 + .45 * step(d, .25)' : 'step(d, .55)'}; gl_FragColor = vec4(uC * (core * dash * 1.7 + .07 + .07 * step(abs(vS.y), .65)), 1.); }` });
    const mats = { jump_lane: lm(0x38b8ff, false), gate: lm(0xb070ff, true) };
    const seen = new Set(); let li = 0;
    for (const L of W.data.links) { const a = P.get(L.from), b = P.get(L.to); if (!a || !b) continue; const key = [L.from, L.to].sort().join('|'); if (seen.has(key)) continue; seen.add(key);
      const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len; if (len < a.r + b.r + 1) continue;
      const s = [a.x + ux * a.r, a.z + uz * a.r], e = [b.x - ux * b.r, b.z - uz * b.r], bend = (hash2(li, 7, seed) - .5) * .22 * len, mid = [(s[0] + e[0]) / 2 - uz * bend, (s[1] + e[1]) / 2 + ux * bend];
      const n = Math.ceil(len / .6), pts = [], pos = [], aS = [], idx = [], hw = .15; let acc = 0;
      for (let i = 0; i <= n; i++) { const t = i / n, px = (1 - t) * (1 - t) * s[0] + 2 * t * (1 - t) * mid[0] + t * t * e[0], pz = (1 - t) * (1 - t) * s[1] + 2 * t * (1 - t) * mid[1] + t * t * e[1]; pts.push(new THREE.Vector3(px, floorH(px, pz) + .09, pz)); }
      for (let i = 0; i <= n; i++) { const p = pts[i], q = pts[Math.min(n, i + 1)], o = pts[Math.max(0, i - 1)], tx = q.x - o.x, tz = q.z - o.z, tl = Math.hypot(tx, tz) || 1; if (i) acc += p.distanceTo(pts[i - 1]);
        pos.push(p.x - tz / tl * hw, p.y, p.z + tx / tl * hw, p.x + tz / tl * hw, p.y, p.z - tx / tl * hw); aS.push(acc, -1, acc, 1); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); lanePts.push(p.x, p.z); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(aS, 2)); g.setIndex(idx);
      const mesh = new THREE.Mesh(g, mats[L.way] || mats.jump_lane); mesh.renderOrder = 3; root.add(mesh);
      if (L.way === 'gate') for (const [pt, o] of [[pts[0], pts[1]], [pts[n], pts[n - 1]]]) {   // a ring gate at each end
        const K = new Kit(), F = sub(F0(), 0, 0, 0, 0, 0, Math.PI / 2); torus(K, F, 'space/hull_b', .62, .09, Math.PI * 2, 6); torus(K, F, 'space/hull_t', .62, .1, .5, 6, .3); torus(K, F, 'space/hull_t', .62, .1, .5, 6, 2.4); torus(K, F, 'space/hull_t', .62, .1, .5, 6, 4.5);
        for (let i = 0; i < 6; i++) { const a2 = i * 1.047; glow(K, F0(), 'c090ff', .05, .05, .05, 0, Math.sin(a2) * .74 - .025, Math.cos(a2) * .74); }
        const gt = done(K); gt.position.set(pt.x, pt.y + .85, pt.z); gt.rotation.y = -Math.atan2(o.z - pt.z, o.x - pt.x); root.add(gt);
        const hz = new THREE.Mesh(new THREE.CircleGeometry(.54, 20).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.9, .5, 1.6), transparent: true, opacity: .55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })); gt.add(hz); keep.push([pt.x, pt.z, 1.2]); }
      const ns = hash2(li, 3, seed) < .7 ? (len > 30 ? 2 : 1) : 0;
      for (let k = 0; k < ns; k++) { const sh = ship(Math.floor(hash2(li, k + 11, seed) * 4)), sp = (.5 + hash2(li, k, seed) * .5) / acc, ph = hash2(li, k + 5, seed), side = k ? -1 : 1; root.add(sh);
        anim.push((t) => { const u = (ph + t * sp) % 2, f = u < 1 ? u : 2 - u, fi = Math.min(n - 1, Math.floor(f * n)), ft = f * n - fi, a2 = pts[fi], b2 = pts[fi + 1], dir = u < 1 ? 1 : -1, tx = (b2.x - a2.x), tz = (b2.z - a2.z), tl = Math.hypot(tx, tz) || 1;
          sh.position.set(a2.x + tx * ft - tz / tl * .45 * side * dir, a2.y + (b2.y - a2.y) * ft + .6, a2.z + tz * ft + tx / tl * .45 * side * dir); sh.rotation.y = -Math.atan2(tz * dir, tx * dir); }); }
      li++; }
  }

  // ---- asteroid fields: instanced rocks in three size classes, each tumbling slowly
  { const classes = [{ n: 0, s: [.09, .2], det: 1, y: [.15, 2.3] }, { n: 0, s: [.24, .46], det: 1, y: [.45, 1.9] }, { n: 0, s: [.55, 1.0], det: 2, y: [.9, 1.7] }], items = [[], [], []];
    const tries = Math.round(UW * UH * 3), near = (x, z, d) => { for (let i = 0; i < lanePts.length; i += 2) if (Math.abs(lanePts[i] - x) < d && Math.abs(lanePts[i + 1] - z) < d) return true; return false; };
    for (let t = 0; t < tries; t++) { const x = R0() * UW, z = R0() * UH, a = bil(ASTI, x, z); if (a < .25) continue;
      if (a - .5 + (fbm(x * .16, z * .16, seed + 5, 3) - .5) * 1.5 < R0() * .35) continue;
      // rocks stream in curved belts rather than an even scatter: keep the crests of a warped band field
      { const bw = Math.abs(Math.sin((x * .42 + z * .2) * .6 + fbm(x * .04, z * .04, seed + 9, 2) * 6)); if (bw < .45 + R0() * .2) continue; }
      const u = R0(), ci = u < .76 ? 0 : u < .965 ? 1 : 2, c = classes[ci], s = c.s[0] + (c.s[1] - c.s[0]) * R0() ** 1.5;
      if (keep.some(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) < kr + s) || (ci > 0 && near(x, z, .5 + s))) continue;
      if (ci === 2 && items[2].some((o) => Math.hypot(o.x - x, o.z - z) < 2.6)) continue;
      items[ci].push({ x, z, y: floorH(x, z) + c.y[0] + (c.y[1] - c.y[0]) * R0(), s, v: Math.floor(R0() * 4), ax: new THREE.Vector3(R0() - .5, R0() - .5, R0() - .5).normalize(), sp: (R0() - .5) * (ci === 0 ? .5 : ci === 1 ? .25 : .08), ph: R0() * 6.28, tone: R0() }); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), col = new THREE.Color(), meshes = [];
    items.forEach((list, ci) => { for (let v = 0; v < 4; v++) { const sub2 = list.filter((o) => o.v === v); if (!sub2.length) continue; const c = classes[ci];
      const im = new THREE.InstancedMesh(rockGeo(v * 7.3 + ci * 31 + 1, c.det, (c.s[0] + c.s[1]) / 2, [1, .7 + v * .07, .8 + (v % 2) * .15]), new THREE.MeshStandardMaterial({ map: tex(v === 3 ? 'space/rock_b' : 'space/rock_a'), roughness: 1, flatShading: true }), sub2.length);
      im.castShadow = im.receiveShadow = true; im.frustumCulled = false; sub2.forEach((o, i) => { col.setRGB(1.0 + o.tone * .3, .96 + o.tone * .27, .9 + o.tone * .25); im.setColorAt(i, col); }); im.instanceColor.needsUpdate = true; im.instanceColor.setUsage(THREE.DynamicDrawUsage); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); root.add(im); meshes.push([im, sub2, ci]); } });
    anim.push((t, cam) => { for (const [im, list, ci] of meshes) { const reduction = ci === 0 ? 1 : ci === 1 ? .85 : .2; for (let i = 0; i < list.length; i++) { const o = list[i]; Q.setFromAxisAngle(o.ax, o.ph + t * o.sp); V.set(o.x, o.y + Math.sin(t * .3 + o.ph) * .05, o.z); // Fine debris vanishes first; larger belt rocks remain subdued silhouettes.
          const d = V.distanceTo(cam.position), fade = THREE.MathUtils.smoothstep(d, 35 + o.tone * 25, 70 + o.tone * 30), scale = o.s * (1 - fade * reduction);
          S.setScalar(scale); M.compose(V, Q, S); im.setMatrixAt(i, M);
          col.setRGB(1 + o.tone * .3, .96 + o.tone * .27, .9 + o.tone * .25).multiplyScalar(1 - fade * .65); im.setColorAt(i, col);
        } im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; } });
    // dust: a drift of fine grit over the field's floor, so the belt reads as one region from far out
    { const dust = []; for (let t = 0; t < UW * UH * 6; t++) { const x = R0() * UW, z = R0() * UH, a = bil(ASTI, x, z); if (a < .3 || R0() > a) continue;
        if (Math.abs(Math.sin((x * .42 + z * .2) * .6 + fbm(x * .04, z * .04, seed + 9, 2) * 6)) < .3 + R0() * .3) continue; dust.push([x, z]); }
      if (dust.length) { const g = new THREE.PlaneGeometry(.055, .055); g.rotateX(-Math.PI / 2);
        const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x6a6878, transparent: true, opacity: .3, depthWrite: false, fog: true }), dust.length);
        dust.forEach(([x, z], i) => { const k = R0(); M.compose(V.set(x, floorH(x, z) + .04 + R0() * .4, z), Q.identity(), S.setScalar(.6 + R0() * 1.2)); im.setMatrixAt(i, M); im.setColorAt(i, col.setRGB(.9 + k * .3, .8 + k * .25, .7 + k * .2)); });
        im.frustumCulled = false; root.add(im);
        // The dust is already shuffled by the seeded generator, so a prefix thins it evenly.
        anim.push((t, cam) => { const farView = THREE.MathUtils.smoothstep(Math.abs(cam.position.y), 25, 70); im.count = Math.round(dust.length * (1 - farView * .95)); im.material.opacity = .3 * (1 - farView * .85); });
      } }
    console.log('[space] rocks', items.map((l) => l.length).join('/'), 'wells', wells.length);
  }

  return { group: root, floorH, wells: wells.map(({ x, z }) => ({ x, z })),
    tick(t, cam) { U.uT.value = t; for (const f of anim) f(t, cam); for (const b of bills) b.quaternion.copy(cam.quaternion); },
    // the scene's look: black sky, a cool key light with little fill, so bodies keep a dark side
    light(scene, sun) { scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 80, 200); sun.color.set(0xfff2e0); sun.intensity = 2.7;
      scene.traverse((o) => { if (o.isHemisphereLight) { o.color.set(0x7888d8); o.groundColor.set(0x382850); o.intensity = 1.0; } if (o.isAmbientLight) { o.color.set(0x404878); o.intensity = .45; } });
      if (DERELICT) { scene.background = new THREE.Color(0x020308); scene.fog.color.set(0x020308); sun.color.set(0xc8d0e0); sun.intensity = 1.1; scene.traverse((o) => { if (o.isHemisphereLight) o.intensity = .3; if (o.isAmbientLight) o.intensity = .18; }); } },   // the dead sector: a far, weak sun
    bloom: [.36, .45, .9] };
}
