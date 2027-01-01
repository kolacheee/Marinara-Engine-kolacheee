// @ts-nocheck
// Each gathering node looks like what it gives and where it lies (the owner 2027-01-01: rocks with differently coloured
// bodies and veins, different plants for herbs and crops, different trees for woodcutting). The rock's body is the
// ground's own stone (sandstone in the desert, mossy granite in the woods, basalt in the wastes), its veins the ore's
// (rust-red iron, green and orange copper, pale titanium); the herb is a plant of that ground; the crop is the crop
// named; a timber spot is a standing tree of the land's kind with logs cut at its foot. Fine ground shows more veins
// and flowers, land with plenty shows more of it. Returns false where the setting keeps its own look (nodes.js).
import * as THREE from 'three';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .8, metalness: 0, flatShading: true, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}) });
const glow = (c, e, ei = .8) => M(c, { emissive: e, ei, rough: .4 });
const put = (g, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; g.add(o); return o; };

// ---------------------------------------------------------------- stone: the ground's, then the ore's veins
/** body, darker body, and a cover on top (moss, snow, sand) or none */
const STONE = {
  granite: [0x8a8680, 0x6c6862], slate: [0x5c6068, 0x44484e], sandstone: [0xc49a6a, 0xa87c50], redrock: [0xa4603e, 0x7c4430],
  basalt: [0x48443f, 0x34312e], chalk: [0xd8d2c4, 0xb8b2a2], marshstone: [0x5a5e4c, 0x44483a], shale: [0x6e6258, 0x54483f],
};
const GROUND_STONE = {
  desert: ['sandstone', 'redrock'], scrub: ['redrock', 'sandstone', 'shale'], hills: ['granite', 'shale', 'chalk'], mountains: ['granite', 'slate'],
  snow: ['slate', 'granite'], forest: ['granite', 'slate'], conifer_forest: ['slate', 'granite'], autumn_forest: ['granite', 'shale'], jungle: ['basalt', 'granite'],
  marsh: ['marshstone'], wasteland: ['basalt', 'redrock'], dead_forest: ['basalt', 'shale'], craters: ['basalt'], ruins: ['chalk', 'granite'],
  plains: ['granite', 'chalk', 'shale'], grass: ['granite', 'chalk'], farmland: ['chalk', 'shale'],
};
const COVER = { forest: 0x4e7a34, conifer_forest: 0x3e6a34, jungle: 0x3a7a2a, autumn_forest: 0x8a7a30, marsh: 0x5a7038, snow: 0xf0f4f8, desert: 0xd8b880 };
/** an ore's streaks (stain on the rock) and what glints in them; glow: a mineral that shines by itself */
const VEINS = [
  [/iron|scrap iron|ore chunks/i, { stain: 0x8a3a22, fleck: 0x3a3436, shine: 0x9a8a84 }],
  [/copper/i, { stain: 0x3a9a78, fleck: 0xd8803a, shine: 0xe89a50 }],
  [/titanium/i, { stain: 0xb8c0c8, fleck: 0xe8ecf0, shine: 0xf4f8ff }],
  [/lead/i, { stain: 0x6a7078, fleck: 0x4a4e56, shine: 0x9aa0a8 }],
  [/silver/i, { stain: 0x9aa4ac, fleck: 0xe8eef4, shine: 0xffffff }],
  [/gold/i, { stain: 0xb08a30, fleck: 0xf0c840, shine: 0xffe070 }],
  [/jade/i, { stain: 0x3a8a5a, fleck: 0x70d8a0, glow: 0x30a070 }],
  [/quartz|crystal/i, { stain: 0xc8c8d8, fleck: 0xf0f0ff, glow: 0x8080c0 }],
  [/iridium/i, { stain: 0x7a8aa8, fleck: 0xc8d8ff, glow: 0x4060c0 }],
];
const veinOf = (item) => VEINS.find(([re]) => re.test(item ?? ''))?.[1] ?? VEINS[0][1];

// A rock made face by face: a lumpy ball whose faces take the stone's colour, a cover where they face the sky, and the
// ore's stain where they cross a vein (a band through the rock), some of it glinting.
const PAINT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0, flatShading: true }); PAINT.userData.painted = true;
const bump = (x, y, z, s) => Math.sin(x * 5.1 + s) * Math.cos(y * 4.3 - s * 1.7) * Math.sin(z * 4.7 + s * .6) + .5 * Math.sin(x * 9.7 - s) * Math.sin(y * 11.3 + s * 2.1) * Math.cos(z * 8.9 + s);
function rock(g, { at, size, s, tint, paint, fine = 1 }) {
  const geo = new THREE.IcosahedronGeometry(1, fine), p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + bump(v.x, v.y, v.z, s) * .16; p.setXYZ(i, v.x * k * size[0], Math.max(v.y * k * size[1], -size[1] * .25), v.z * k * size[2]); }
  geo.computeVertexNormals();
  const n = p.count, c = new Float32Array(n * 3), col = new THREE.Color(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3(), M3 = new THREE.Vector3();
  for (let f = 0; f < n; f += 3) { A.fromBufferAttribute(p, f); B.fromBufferAttribute(p, f + 1); C.fromBufferAttribute(p, f + 2); M3.copy(A).add(B).add(C).divideScalar(3);
    N.subVectors(C, B).cross(M3.copy(A).sub(B)).normalize(); M3.copy(A).add(B).add(C).divideScalar(3);
    paint(col, M3, N, f / 3, size[1]); const j = ((f * 7919) % 13) / 13 * tint - tint / 2; col.offsetHSL(0, 0, j);
    for (let q = 0; q < 3; q++) col.toArray(c, (f + q) * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const o = new THREE.Mesh(geo, PAINT); o.position.set(...at); o.castShadow = true; g.add(o); return o;
}
function ore(g, L) {
  const kinds = GROUND_STONE[L.ground] ?? ['granite', 'slate', 'shale'], [body, dark] = STONE[kinds[Math.floor(L.r() * kinds.length)]], V = veinOf(L.item), r = L.r;
  const big = L.amount === 'plenty' ? 1.15 : L.amount === 'scarce' ? .85 : 1, cover = COVER[L.ground], wide = L.quality === 'fine' ? .016 : L.quality === 'crude' ? .008 : .012;
  // two or three bands through the rock for veins, each a plane at some tilt
  const bands = Array.from({ length: L.quality === 'fine' ? 3 : 2 }, () => ({ n: new THREE.Vector3(r() - .5, r() * .8 - .4, r() - .5).normalize(), d: (r() - .5) * .08 }));
  const bodyC = new THREE.Color(body), darkC = new THREE.Color(dark), coverC = cover && new THREE.Color(cover), stain = new THREE.Color(V.stain), fleck = new THREE.Color(V.fleck);
  const paint = (veins) => (col, m, nrm, f, h) => {
    const inVein = veins && !L.taken && bands.some((b) => Math.abs(m.dot(b.n) - b.d) < wide);
    if (inVein) col.copy(((f * 37) % 7) === 0 ? fleck : stain);
    else if (coverC && nrm.y > .6 && m.y > h * .35) col.copy(coverC);
    else col.copy(darkC).lerp(bodyC, Math.min(1, Math.max(0, .35 + m.y / h * .6 + nrm.y * .2)));
  };
  const shape = Math.floor(r() * 3), s = r() * 20;
  // a rounded boulder, a tall outcrop leaning over, or a low shelf of split stone
  const main = shape === 0 ? { size: [.19, .15, .16], at: [0, .1, 0] } : shape === 1 ? { size: [.13, .24, .12], at: [0, .17, 0] } : { size: [.22, .09, .17], at: [0, .06, 0] };
  main.size = main.size.map((x) => x * big); main.at[1] *= big;
  const o = rock(g, { ...main, s, tint: .06, fine: 3, paint: paint(true) }); if (shape === 1) o.rotation.z = (r() - .5) * .5;
  const bits = [[.19, .04, .1, .07], [-.16, .03, .12, .055]]; if (L.amount === 'plenty') bits.push([-.14, .05, -.13, .09]);
  for (const [x, y, z, k] of bits) rock(g, { at: [x * big, y, z * big], size: [k, k * .75, k * .9], s: s + x * 30, tint: .08, paint: paint(L.amount === 'plenty') });
  if (L.taken) { for (let i = 0; i < 4; i++) rock(g, { at: [(r() - .5) * .3, .015, (r() - .5) * .3], size: [.03, .02, .03], s: i * 3, tint: .05, paint: paint(false) }); return true; }
  // crystals where a vein comes out, fewer on poor ground; a shining mineral glows faintly
  const Cr = V.glow ? glow(V.fleck, V.glow, .9) : M(V.shine ?? V.fleck, { rough: .2 }), k = L.quality === 'fine' ? 4 : L.quality === 'crude' ? 1 : 2;
  for (let i = 0; i < k; i++) { const b = bands[i % bands.length], a = r() * Math.PI * 2, dir = new THREE.Vector3(Math.cos(a), .5 + r() * .5, Math.sin(a)).normalize();
    const along = dir.clone().sub(b.n.clone().multiplyScalar(dir.dot(b.n))).normalize(), sz = main.size, at = new THREE.Vector3(along.x * sz[0], along.y * sz[1], along.z * sz[2]).multiplyScalar(.92).add(new THREE.Vector3(...main.at));
    for (let q = 0; q < 3; q++) { const c = put(g, new THREE.OctahedronGeometry(.016 + r() * .01, 0), Cr, at.x + (r() - .5) * .03, at.y + (r() - .5) * .02, at.z + (r() - .5) * .03); c.scale.y = 2.2; c.lookAt(c.position.clone().add(along)); c.rotateX(Math.PI / 2); } }
  return true;
}

// ---------------------------------------------------------------- herbs: a plant of the ground
const spike = (g, stem, bloom, x, z, h, r) => { put(g, new THREE.CylinderGeometry(.006, .008, h, 4), stem, x, h / 2, z, (r() - .5) * .3, 0, (r() - .5) * .3); for (let k = 0; k < 4; k++) put(g, new THREE.SphereGeometry(.014, 5, 3), bloom, x, h * (.6 + k * .12), z); };
const leaf = (g, m, x, z, a, len, w, tilt) => { const o = put(g, new THREE.SphereGeometry(1, 6, 3), m, x + Math.cos(a) * len * .5, .02 + len * Math.sin(tilt) * .4, z + Math.sin(a) * len * .5, 0, -a, tilt); o.scale.set(len * .55, .008, w); return o; };
/** per ground: [kind, leaf, leaf2, bloom] */
const PLANTS = {
  forest: [['fern', 0x3e7a34, 0x5a9a44], ['bell', 0x4a8a3a, 0x3e6e30, 0x8aa0e8], ['flower', 0x4f8a3a, 0x6aa848, 0xf4f0e8]],
  conifer_forest: [['fern', 0x3a6a34, 0x4e8040], ['berry', 0x3e6a38, 0x2e5a2e, 0xc02838]],
  autumn_forest: [['fern', 0x9a7a30, 0xb08a3a], ['berry', 0x7a6a30, 0x5a5a2a, 0xc03828]],
  jungle: [['broad', 0x2e7a2a, 0x4a9a34, 0xe0403a], ['broad', 0x3a8a30, 0x2a6a28, 0xf0a030]],
  grass: [['spike', 0x5a9a44, 0x4a8a3a, 0x9a70d8], ['flower', 0x5a9a44, 0x6aa848, 0xf0d040], ['flower', 0x5a9a44, 0x4a8a3a, 0xe8f0f8]],
  plains: [['spike', 0x6a9a48, 0x5a8a40, 0xa078d0], ['flower', 0x6a9a48, 0x7aa850, 0xf0c838]],
  farmland: [['flower', 0x5a9a44, 0x6aa848, 0xf0f0f0], ['spike', 0x5a9a44, 0x4a8a3a, 0x9a70d8]],
  hills: [['cushion', 0x6a8a4a, 0x5a7a40, 0xc080d0], ['spike', 0x6a8a4a, 0x5a7a40, 0xa070d0]],
  mountains: [['cushion', 0x5a7a48, 0x4a6a40, 0xf0f0f8], ['cushion', 0x5a7a48, 0x4a6a40, 0x80a0f0]],
  marsh: [['reed', 0x6a8a40, 0x8a9a50, 0xf0d030], ['reed', 0x5a7a3a, 0x7a8a48, 0x7a5030]],
  desert: [['sage', 0x9aa888, 0x8a9878, 0xd0c0f0], ['succulent', 0x6a9a7a, 0x5a8a6a, 0xf07090]],
  scrub: [['sage', 0x8a9a70, 0x7a8a60, 0xe0d060], ['sage', 0x9aa888, 0x8a9878, 0xc0a0e0]],
  snow: [['cushion', 0x4e6e48, 0x3e5e40, 0xffffff], ['berry', 0x3e5e3a, 0x2e4e2e, 0xd02838]],
  wasteland: [['sage', 0x7a7a58, 0x6a6a48, 0xc8c060]], dead_forest: [['fern', 0x6a6a48, 0x5a5a40]], ruins: [['flower', 0x5a8a40, 0x4a7a38, 0xe8e0f0]],
};
function herb(g, L) {
  const list = PLANTS[L.ground] ?? PLANTS.grass, [kind, c1, c2, c3 = 0xf0f0f0] = list[Math.floor(L.r() * list.length)], r = L.r;
  const A = M(L.taken ? 0x7a7a50 : c1), Bm = M(L.taken ? 0x6a6a48 : c2), F = M(c3, { emissive: c3, ei: .15 }), many = L.amount === 'plenty' ? 1.4 : L.amount === 'scarce' ? .7 : 1, n = Math.round((L.taken ? 3 : 7) * many), blooms = L.quality === 'fine' ? 1 : L.quality === 'crude' ? .4 : .7;
  put(g, new THREE.CylinderGeometry(.16, .18, .012, 9), M(0x5a4a34), 0, .006, 0);
  for (let i = 0; i < n; i++) { const a = i * 2.4 + r() * .5, d = .03 + (i % 3) * .045, x = Math.cos(a) * d, z = Math.sin(a) * d, h = L.taken ? .03 : .07 + r() * .07, m = i % 2 ? A : Bm;
    if (kind === 'fern') { for (let k = 0; k < 3; k++) leaf(g, m, x, z, a + k * 2.1, .16 + r() * .05, .035, .6); }
    else if (kind === 'broad') { leaf(g, m, x, z, a, .2, .07, .4); if (!L.taken && r() < blooms * .5) put(g, new THREE.ConeGeometry(.02, .05, 5), F, x, h + .02, z, Math.PI); }
    else if (kind === 'reed') { put(g, new THREE.CylinderGeometry(.004, .007, h * 2.4, 4), m, x, h * 1.2, z, (r() - .5) * .25, 0, (r() - .5) * .25); if (!L.taken && i % 3 === 0) put(g, kind === 'reed' && c3 === 0x7a5030 ? new THREE.CylinderGeometry(.012, .012, .05, 5) : new THREE.SphereGeometry(.018, 6, 3), F, x, h * 2.3, z); }
    else if (kind === 'cushion') { put(g, new THREE.SphereGeometry(.045, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2), m, x, 0, z).scale.set(1, .7, 1); if (!L.taken && r() < blooms) for (let k = 0; k < 3; k++) put(g, new THREE.SphereGeometry(.009, 4, 3), F, x + (r() - .5) * .06, .03, z + (r() - .5) * .06); }
    else if (kind === 'sage') { put(g, new THREE.DodecahedronGeometry(.05, 0), m, x, .04, z).scale.set(1, .8 + r() * .4, 1); if (!L.taken && r() < blooms * .6) spike(g, m, F, x, z, .12, r); }
    else if (kind === 'succulent') { for (let k = 0; k < 5; k++) put(g, new THREE.ConeGeometry(.014, .07, 4), m, x, .03, z, Math.cos(k * 1.26) * .6, 0, Math.sin(k * 1.26) * .6); if (!L.taken && i === 0) put(g, new THREE.SphereGeometry(.02, 6, 4), F, x, .07, z); }
    else if (kind === 'berry') { put(g, new THREE.DodecahedronGeometry(.045, 0), m, x, .045, z); if (!L.taken && r() < blooms) for (let k = 0; k < 3; k++) put(g, new THREE.SphereGeometry(.011, 5, 3), F, x + Math.cos(k * 2) * .035, .05 + k * .01, z + Math.sin(k * 2) * .035); }
    else if (kind === 'spike') { for (let k = 0; k < 2; k++) leaf(g, m, x, z, a + k * 3, .09, .02, .3); if (!L.taken && r() < blooms) spike(g, m, F, x, z, .13 + r() * .05, r); }
    else { for (let k = 0; k < 3; k++) leaf(g, m, x, z, a + k * 2.1, .08, .03, .35); if (!L.taken && r() < blooms) { put(g, new THREE.CylinderGeometry(.004, .005, h, 4), m, x, h / 2, z); for (let k = 0; k < 5; k++) put(g, new THREE.SphereGeometry(.012, 4, 3), F, x + Math.cos(k * 1.26) * .014, h, z + Math.sin(k * 1.26) * .014); put(g, new THREE.SphereGeometry(.009, 4, 3), M(0xf0c030), x, h + .006, z); } } }
  return true;
}

// ---------------------------------------------------------------- crops: the crop named
function crop(g, L) {
  const item = L.item ?? '', r = L.r, soil = M(0x5a4430), taken = L.taken;
  const rows = (z) => put(g, new THREE.BoxGeometry(.4, .03, .07), soil, 0, .015, z);
  if (/potato|tuber/i.test(item)) { // earthed-up rows of leafy potato plants, a few white or purple flowers, tubers turned up
    const Lf = M(taken ? 0x7a7a50 : 0x4a8a38), Fl = M(/hardy/i.test(item) ? 0xe8e0c8 : 0xc8a0e0);
    for (const z of [-.12, 0, .12]) { rows(z); for (let i = 0; i < 4; i++) { const x = -.15 + i * .1; put(g, new THREE.DodecahedronGeometry(taken ? .025 : .05, 0), Lf, x, .05, z).scale.y = .7; if (!taken && r() < .5) put(g, new THREE.SphereGeometry(.012, 5, 3), Fl, x, .09, z); } }
    if (taken) for (let i = 0; i < 5; i++) put(g, new THREE.SphereGeometry(.018, 5, 4), M(0xb89060), -.15 + r() * .3, .03, -.12 + r() * .24);
    return true;
  }
  if (/corn|maize/i.test(item)) { // tall stalks with long leaves and cobs in their husks, tassels on top
    const St = M(taken ? 0x9a8850 : 0x6a9a3a), Cob = M(0xe8c850), Hu = M(0x9ab048), Ta = M(0xc8a860);
    for (const z of [-.1, .1]) { rows(z); for (let i = 0; i < 4; i++) { const x = -.15 + i * .1, h = taken ? .06 : .34 + r() * .06; put(g, new THREE.CylinderGeometry(.006, .009, h, 5), St, x, h / 2, z);
      if (taken) continue; for (let k = 0; k < 3; k++) leaf(g, St, x, z, k * 2.1 + i, .14, .02, -.5).position.y = .1 + k * .08; put(g, new THREE.CylinderGeometry(.002, .012, .05, 4), Ta, x, h + .02, z);
      put(g, new THREE.CapsuleGeometry(.014, .04, 2, 6), r() < .5 ? Hu : Cob, x + .02, h * .5, z, 0, 0, .35); } }
    return true;
  }
  if (/cabbage|kale/i.test(item)) { // round heads of leaves (kale: tall frilled blue-green leaves)
    const kale = /kale/i.test(item), Lf = M(taken ? 0x7a7a50 : kale ? 0x3a6a5a : 0x8ab868), In = M(kale ? 0x2e5a4a : 0xc8e0a0);
    for (const z of [-.12, 0, .12]) { rows(z); for (let i = 0; i < 4; i++) { const x = -.15 + i * .1; if (taken) { put(g, new THREE.CylinderGeometry(.012, .015, .03, 5), Lf, x, .03, z); continue; }
      if (kale) for (let k = 0; k < 5; k++) leaf(g, Lf, x, z, k * 1.26 + i, .1, .03, 1.1);
      else { put(g, new THREE.SphereGeometry(.042, 8, 6), In, x, .05, z); for (let k = 0; k < 4; k++) leaf(g, Lf, x, z, k * 1.57 + i, .11, .04, .25); } } }
    return true;
  }
  if (/leek|asparagus|bamboo shoot/i.test(item)) { // upright stems: leeks' white shafts with fanned blue-green tops, asparagus spears, bamboo shoots' husked cones
    const kind = /leek/i.test(item) ? 'leek' : /asparagus/i.test(item) ? 'asp' : 'shoot';
    for (const z of [-.12, 0, .12]) { rows(z); for (let i = 0; i < 5; i++) { const x = -.16 + i * .08 + (r() - .5) * .02; if (taken) { put(g, new THREE.CylinderGeometry(.008, .008, .02, 4), M(0x7a7a50), x, .03, z); continue; }
      if (kind === 'leek') { put(g, new THREE.CylinderGeometry(.013, .015, .07, 6), M(0xe8ecd8), x, .06, z); for (let k = 0; k < 3; k++) put(g, new THREE.BoxGeometry(.03, .1, .006), M(0x4a7a6a), x, .14, z, (k - 1) * .35, i, 0); }
      else if (kind === 'asp') { const h = .06 + r() * .05; put(g, new THREE.CylinderGeometry(.006, .008, h, 5), M(0x7a9a48), x, .03 + h / 2, z); put(g, new THREE.ConeGeometry(.01, .02, 5), M(0x8a6a8a), x, .04 + h, z); }
      else put(g, new THREE.ConeGeometry(.028, .09, 6), M(0xb09a5a), x, .07, z); } }
    return true;
  }
  if (/pea/i.test(item)) { // vines up sticks, pods hanging
    const St = M(0x8a6a44), V = M(taken ? 0x7a7a50 : 0x5a9a40), P = M(0x7ac058);
    for (const z of [-.1, .1]) { rows(z); for (let i = 0; i < 3; i++) { const x = -.12 + i * .12; put(g, new THREE.CylinderGeometry(.005, .005, .26, 4), St, x, .16, z, 0, 0, .12); if (taken) continue;
      for (let k = 0; k < 4; k++) { put(g, new THREE.DodecahedronGeometry(.03, 0), V, x + (r() - .5) * .04, .07 + k * .05, z + (r() - .5) * .03); if (k % 2) put(g, new THREE.CapsuleGeometry(.008, .03, 2, 5), P, x + .025, .06 + k * .05, z); } } }
    return true;
  }
  if (/turnip|frost root/i.test(item)) { // leaf rosettes over purple-topped white roots showing at the soil
    const Lf = M(taken ? 0x7a7a50 : 0x5a9a44), Top = M(/frost/i.test(item) ? 0xc8b8a0 : 0xa05a9a), Wh = M(0xf0ece0);
    for (const z of [-.12, 0, .12]) { rows(z); for (let i = 0; i < 4; i++) { const x = -.15 + i * .1; put(g, new THREE.SphereGeometry(.022, 7, 5), Wh, x, .03, z); put(g, new THREE.SphereGeometry(.02, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2), Top, x, .04, z);
      if (!taken) for (let k = 0; k < 4; k++) leaf(g, Lf, x, z, k * 1.57 + i, .09, .024, .9); } }
    return true;
  }
  if (/bitter greens/i.test(item)) { // a patch of ragged dandelion-like leaves
    const Lf = M(taken ? 0x7a7a50 : 0x6a8a3a);
    for (const z of [-.12, 0, .12]) { rows(z); if (!taken) for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) leaf(g, Lf, -.15 + i * .1, z, k * 1.26 + i, .08, .02, .45); }
    return true;
  }
  return false;   // barley, rice, hardy tubers and greens under lamps: nodes.js draws them
}

// ---------------------------------------------------------------- timber: a standing tree of the land, logs at its foot
const TREES = {
  forest: ['oak', 'oak', 'birch'], conifer_forest: ['pine', 'spruce'], autumn_forest: ['maple', 'oak_autumn', 'birch_autumn'], jungle: ['palm', 'broadleaf'],
  marsh: ['willow'], desert: ['palm'], scrub: ['acacia', 'pine'], hills: ['oak', 'pine'], mountains: ['spruce', 'pine'], snow: ['spruce_snow'],
  grass: ['oak', 'birch'], plains: ['oak', 'acacia'], farmland: ['oak'], wasteland: ['dead'], dead_forest: ['dead'], ruins: ['oak'],
};
function tree(g, kind, r, taken) {
  const bark = { birch: 0xe8e4dc, birch_autumn: 0xe8e4dc, palm: 0x9a7a50, dead: 0x6a6258, acacia: 0x6a4a30, willow: 0x5a4a3a }[kind] ?? 0x5a4030, Bk = M(bark), x = -.06, z = -.04;
  if (taken) { put(g, new THREE.CylinderGeometry(.045, .055, .06, 8), Bk, x, .03, z); put(g, new THREE.CylinderGeometry(.044, .044, .006, 8), M(0xd8b080), x, .063, z); return; }
  const h = kind === 'palm' ? .42 : kind.startsWith('spruce') || kind === 'pine' ? .22 : .3;
  put(g, new THREE.CylinderGeometry(.025, .04, h, 7), Bk, x + (kind === 'palm' ? .03 : 0), h / 2, z, 0, 0, kind === 'palm' ? -.12 : 0);
  if (kind.startsWith('birch')) for (let k = 0; k < 4; k++) put(g, new THREE.BoxGeometry(.052, .008, .052), M(0x2a2624), x, .05 + k * .06, z, 0, k, 0);
  const crown = (c, y, s) => put(g, new THREE.DodecahedronGeometry(s, 1), M(c), x + (r() - .5) * .04, y, z + (r() - .5) * .04);
  if (kind === 'oak') { crown(0x3e7a30, h + .08, .14); crown(0x4a8a38, h + .02, .1).position.x += .08; crown(0x36702a, h + .04, .1).position.x -= .08; }
  else if (kind === 'oak_autumn') { crown(0xc06a28, h + .08, .14); crown(0xd89030, h + .02, .1).position.x += .08; crown(0xa04a20, h + .04, .1).position.x -= .08; }
  else if (kind === 'maple') { crown(0xc02a20, h + .08, .14); crown(0xe04a28, h + .02, .1).position.x += .07; crown(0xa82018, h + .04, .09).position.x -= .07; }
  else if (kind === 'birch') { crown(0x7ab04a, h + .07, .1); crown(0x8ac058, h + .14, .08); }
  else if (kind === 'birch_autumn') { crown(0xe8c040, h + .07, .1); crown(0xf0d050, h + .14, .08); }
  else if (kind === 'broadleaf') { crown(0x2a7028, h + .06, .15); crown(0x3a8a30, h + .12, .1); }
  else if (kind === 'willow') { crown(0x6a9a48, h + .06, .14).scale.y = .8; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; put(g, new THREE.BoxGeometry(.012, .2, .012), M(0x7aa850), x + Math.cos(a) * .12, h - .04, z + Math.sin(a) * .12); } }
  else if (kind === 'pine' || kind.startsWith('spruce')) { const snow = kind === 'spruce_snow', c = kind === 'pine' ? 0x3a6a34 : 0x2a5a30; for (let k = 0; k < 3; k++) { put(g, new THREE.ConeGeometry(.15 - k * .035, .2, 7), M(c), x, h + k * .11, z); if (snow) put(g, new THREE.ConeGeometry(.11 - k * .03, .07, 7), M(0xf0f4f8), x, h + k * .11 + .07, z); } }
  else if (kind === 'palm') { for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; put(g, new THREE.SphereGeometry(1, 6, 3), M(0x4a8a34), x + .06 + Math.cos(a) * .1, h + .01, z + Math.sin(a) * .1, 0, -a, -.4).scale.set(.12, .008, .035); } }
  else if (kind === 'acacia') { for (let k = 0; k < 5; k++) { const a = k * 1.26; put(g, new THREE.DodecahedronGeometry(.08, 1), M(k % 2 ? 0x6a8a38 : 0x5a7a30), x + Math.cos(a) * .09, h + .05, z + Math.sin(a) * .09).scale.y = .35; } put(g, new THREE.DodecahedronGeometry(.08, 1), M(0x6a8a38), x, h + .07, z).scale.y = .4; }
  else if (kind === 'dead') { for (let k = 0; k < 4; k++) { const a = k * 1.6; put(g, new THREE.CylinderGeometry(.006, .014, .14, 4), Bk, x + Math.cos(a) * .04, h - .02 + k * .02, z + Math.sin(a) * .04, Math.sin(a) * .8, 0, -Math.cos(a) * .8); } }
}
function timber(g, L) {
  if (L.fam !== 'medieval' && L.fam !== 'modern') return false;   // bamboo, pallets, pipe bundles stay the setting's own
  const kinds = TREES[L.ground] ?? ['oak'], kind = kinds[Math.floor(L.r() * kinds.length)], bark = { birch: 0xe8e4dc, birch_autumn: 0xe8e4dc, palm: 0x9a7a50, dead: 0x6a6258 }[kind] ?? 0x6a4a2e;
  tree(g, kind, L.r, L.taken);
  const Lg = M(bark), E = M(0xd8b080), PAINT = M(0xff7a20, { emissive: 0x602000, ei: .4 }), n = L.taken ? 1 : L.amount === 'plenty' ? 4 : L.amount === 'scarce' ? 2 : 3;
  // logs cut at its foot, stacked two and one (three and two where there is plenty), their light ends towards the tree's side
  const spots = [[-.035, 0], [.03, 0], [.095, 0], [-.003, 1], [.062, 1]].slice(0, n === 4 ? 5 : n === 3 ? 3 : n);
  for (const [zz, up] of spots) { const y = .032 + up * .058, at = [.12 + zz, y, .1];
    put(g, new THREE.CylinderGeometry(.031, .033, .22, 9), Lg, ...at, Math.PI / 2, 0, 0);
    for (const sd of [-1, 1]) put(g, new THREE.CylinderGeometry(.027, .027, .004, 9), L.fam === 'modern' && sd > 0 ? PAINT : E, at[0], y, at[2] + sd * .111, Math.PI / 2, 0, 0); }
  return true;
}

/** fam: the setting's node style; n: the node (item, quality, amount); ground: the map's look at it; r: its seeded random */
export function nodeLook(g, kind, fam, n, ground, taken, r) {
  const L = { fam, item: n.item, quality: n.quality, amount: n.amount, ground, taken, r };
  if (kind === 'ore') return fam === 'scrap' || fam === 'space' ? false : ore(g, L);
  if (kind === 'herb') return fam === 'medieval' || fam === 'modern' ? herb(g, L) : false;
  if (kind === 'crop') return crop(g, L);
  if (kind === 'timber') return timber(g, L);
  return false;
}
