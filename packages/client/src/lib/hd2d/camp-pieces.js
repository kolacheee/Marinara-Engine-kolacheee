/* global document */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// What stands on a lot where no house does: a circus's big top, tents, wagons people live in, booths. A place of the
// town named so ("The Elephant Tent") gets one, and every lot of a settlement that is a camp or a circus. Each stands on
// the ground over the middle of its footprint, its front to +z, like a building of an asset pack (town-scene.js swapIn).
import * as THREE from 'three';
import { worldTentKind } from '@marinara-engine/shared';

const CLOTH = new Map(), MAT = new Map();
/** Canvas in the town's own grain: a few shades of one colour in square pixels, with seams. */
function cloth(color, lit = 0) {
  const key = `${color},${lit}`; if (CLOTH.has(key)) return CLOTH.get(key);
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), base = new THREE.Color(color), hex = (k) => `#${base.clone().multiplyScalar(k).getHexString()}`;
  let s = color || 1; const rnd = () => (s = (Math.imul(s, 1103515245) + 12345) >>> 0) / 4294967296;
  x.fillStyle = hex(1); x.fillRect(0, 0, 32, 32); for (let i = 0; i < 190; i++) { x.fillStyle = hex([.86, .93, 1.07][Math.floor(rnd() * 3)]); x.fillRect(Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1 + Math.floor(rnd() * 2), 1); } x.fillStyle = hex(.78); x.fillRect(0, 15, 32, 1);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.magFilter = THREE.NearestFilter; map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const m = new THREE.MeshStandardMaterial({ map, roughness: 1, side: THREE.DoubleSide, ...(lit ? { emissive: 0xffc878, emissiveMap: map, emissiveIntensity: lit } : {}) }); CLOTH.set(key, m); return m;
}
const plain = (color, glow = 0, rough = .9) => { const k = `${color},${glow},${rough}`; if (!MAT.has(k)) MAT.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, ...(glow ? { emissive: color, emissiveIntensity: glow } : {}) })); return MAT.get(k); };
const SHOW = [[0xb8322c, 0xeadfc4], [0x2f5f8f, 0xeadfc4], [0xc8862a, 0xeadfc4], [0x3f7a52, 0xeadfc4]], PLAIN = [0xcdbf9c, 0xbfa97c, 0xa9a184, 0xd8cdb0], PAINT = [[0x8f2f2a, 0xe0b040], [0x2f6b58, 0xe8d8a0], [0x35558c, 0xe0b040], [0x7a3f78, 0xe8c860]];

/** A flat piece of cloth through three or four points, its weave about a cell wide. */
function sheet(pts, m, parent) {
  const g = new THREE.BufferGeometry(), v = pts.map((p) => new THREE.Vector3(...p)), ux = v[1].clone().sub(v[0]), wide = ux.length(), e = ux.clone().normalize(), up = v[v.length - 1].clone().sub(v[0]), n = new THREE.Vector3().crossVectors(ux, up).normalize(), f = new THREE.Vector3().crossVectors(n, e);
  const pos = [], uv = [], put = (p) => { pos.push(p.x, p.y, p.z); const q = p.clone().sub(v[0]); uv.push(q.dot(e), q.dot(f)); };
  for (const i of v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) put(v[i]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); void wide;
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh;
}

/** The piece of a kind ('bigtop', 'tent', 'wagon', 'booth') for a lot `w` cells wide on the street and `d` deep: { root, lights }. */
export function campPiece(kind, w, d, { seed = 0, show = false, day = true } = {}) {
  const g = new THREE.Group(), lights = [], wood = plain(0x7a5534), dark = plain(0x4a3020), rope = plain(0xb8a888), black = plain(0x17130f, 0, 1), glow = plain(0xffc46a, day ? .5 : 2.2);
  const box = (bw, h, bd, m, x, y, z, p = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, h, bd), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
  const rod = (a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), m); c.position.copy(A).lerp(B, .5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); c.castShadow = true; g.add(c); return c; };
  const pick = (list, k = 0) => list[(seed + k) % list.length];
  const flag = (y, m) => { rod([0, y, 0], [0, y + .75, 0], .025, dark); sheet([[0, y + .42, 0], [0, y + .74, 0], [.5, y + .58, .06]], m, g); };
  if (kind === 'bigtop') {
    // two rings of cloth up to a king pole, a wall below, a scalloped edge, guy ropes, lamps along the eaves
    const [a, b] = SHOW[0].map((c) => cloth(c)), N = 16, rx = Math.min(w, d * 1.35) / 2 - .25, rz = Math.min(d, w * 1.35) / 2 - .25, s = Math.max(.75, Math.min(1.7, Math.min(rx, rz) / 2)), wall = 1.15 * Math.min(1.25, s), mid = wall + .95 * s, top = wall + 2.1 * s;
    const at = (i, k, y) => { const t = ((i - .5) / N) * Math.PI * 2; return [Math.sin(t) * rx * k, y, Math.cos(t) * rz * k]; };
    for (let i = 0; i < N; i++) { const m = i % 2 ? b : a, n = i + 1, door = i === 0;
      if (!door) sheet([at(i, .97, 0), at(n, .97, 0), at(n, 1, wall), at(i, 1, wall)], i % 2 ? a : b, g);
      else { const [p, q, r, t] = [at(i, .97, 0), at(n, .97, 0), at(n, 1, wall), at(i, 1, wall)], in1 = (v, k) => [v[0] * k, v[1], v[2]];
        sheet([[p[0], 0, p[2] - .35], [q[0], 0, q[2] - .35], [r[0], wall, r[2] - .35], [t[0], wall, t[2] - .35]], black, g); sheet([p, in1(p, .55), in1(t, .12), t], b, g); sheet([in1(q, .55), q, r, in1(r, .12)], b, g); }
      sheet([at(i, 1.04, wall - .03), at(n, 1.04, wall - .03), at(n, .5, mid), at(i, .5, mid)], m, g); sheet([at(i, .5, mid), at(n, .5, mid), at(n, .03, top), at(i, .03, top)], m, g);
      const e0 = at(i, 1.045, wall - .03), e1 = at(n, 1.045, wall - .03), em = at(i + .5, 1.05, wall - .28); sheet([e0, e1, em], i % 2 ? a : b, g);
      if (i % 2 && i !== 1 && i !== N - 1) { const o = at(i, 1.04, wall), p = at(i, 1.18, 0); rod(o, p, .014, rope); box(.05, .16, .05, dark, p[0], .08, p[2]); }
      const l = at(i, 1.07, wall + .03); box(.07, .07, .07, glow, ...l); }
    flag(top - .05, a); const fz = rz + .1; for (const q of [-.62, .62]) rod([q * s, 0, fz + .45], [q * s, wall + .2, fz + .45], .04, dark); sheet([[-.7 * s, wall + .1, fz - .1], [.7 * s, wall + .1, fz - .1], [.7 * s, wall + .18, fz + .5], [-.7 * s, wall + .18, fz + .5]], a, g);
    lights.push({ at: [0, wall * .8, fz + .3], color: '#ffc46a', intensity: 3.4 });
  } else if (kind === 'tent') {
    // a wall tent, its gable and its door to the street
    const [c1, c2] = show ? pick(SHOW) : [pick(PLAIN), pick(PLAIN)], a = cloth(c1), b = cloth(c2), hw = Math.min(w * .44, 1.9), hl = Math.min(d * .44, 2.3), wall = .5 + hw * .28, top = wall + hw * .72, n = Math.max(3, Math.round(hl * 2 / .5)) | 1;
    for (let i = 0; i < n; i++) { const z0 = -hl + (i / n) * hl * 2, z1 = -hl + ((i + 1) / n) * hl * 2, m = show && i % 2 ? b : a;
      for (const q of [-1, 1]) { sheet([[q * hw, 0, z0], [q * hw, 0, z1], [q * hw, wall, z1], [q * hw, wall, z0]], show && i % 2 ? a : b, g); sheet([[q * (hw + .14), wall - .1, z0], [q * (hw + .14), wall - .1, z1], [0, top, z1], [0, top, z0]], m, g); } }
    for (const z of [-hl, hl]) { const gate = z > 0 ? Math.min(.42, hw * .45) : 0; for (const q of [-1, 1]) { sheet([[q * gate, 0, z], [q * hw, 0, z], [q * hw, wall, z], [q * gate * .25, top * .98, z]], b, g); } if (!gate) sheet([[-hw, wall, z], [hw, wall, z], [0, top, z]], b, g); else { sheet([[-hw, wall, z - .02], [hw, wall, z - .02], [0, top, z - .02]], b, g); sheet([[-gate, 0, z - .3], [gate, 0, z - .3], [gate, wall + .2, z - .3], [-gate, wall + .2, z - .3]], black, g); for (const q of [-1, 1]) sheet([[q * gate, 0, z + .01], [q * (gate + .3), 0, z + .12], [q * gate * .9, wall, z + .05]], a, g); } rod([0, 0, z], [0, top + .12, z], .03, dark); }
    for (const q of [-1, 1]) for (const z of [-hl * .8, 0, hl * .8]) { rod([q * (hw + .12), wall - .08, z], [q * (hw + .5), 0, z], .012, rope); box(.05, .13, .05, dark, q * (hw + .5), .06, z); }
    if (show) flag(top, a); box(.11, .15, .11, glow, gateLamp(hw), wall + .05, hl + .12); lights.push({ at: [gateLamp(hw), wall, hl + .3], color: '#ffc46a', intensity: 2.2 });
  } else if (kind === 'wagon') {
    // a living wagon: an arched roof, painted boards, its door and steps to the street
    const [c, trim] = pick(PAINT), body = plain(c, 0, .7), gold = plain(trim, day ? 0 : .15, .6), W = Math.min(w * .62, 1.25), L = Math.min(d * .74, 2.5), y0 = .55, H = 1.15;
    box(W * .8, .1, L + .1, dark, 0, y0 - .08, 0); box(W, H, L, body, 0, y0 + H / 2, 0); for (const q of [-1, 1]) for (const z of [-1, 1]) box(.07, H + .04, .07, gold, q * W / 2, y0 + H / 2, z * L / 2); for (const q of [-1, 1]) { box(.03, .06, L, gold, q * (W / 2 + .01), y0 + .32, 0); for (let i = 1; i < 7; i++) box(.02, H - .1, .025, plain(c, 0, 1), q * (W / 2 + .012), y0 + H / 2, -L / 2 + (i / 7) * L); }
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(W * .62, W * .62, L + .34, 12, 1, false, -Math.PI / 2, Math.PI), cloth(0x4e5a48)); roof.rotation.x = -Math.PI / 2; roof.scale.set(1, 1, .62); roof.position.set(0, y0 + H - .02, 0); roof.castShadow = true; g.add(roof);
    for (const q of [-1, 1]) for (const z of [-L * .3, L * .3]) { const r = z > 0 ? .33 : .4, k = new THREE.Group(); k.position.set(q * (W / 2 + .05), r, z); k.rotation.y = Math.PI / 2; const t = new THREE.Mesh(new THREE.TorusGeometry(r * .88, .045, 6, 16), gold); t.castShadow = true; k.add(t); for (let i = 0; i < 4; i++) { const s = box(r * 1.7, .045, .04, gold, 0, 0, 0, k); s.rotation.z = (i * Math.PI) / 4; } g.add(k); }
    for (const q of [-1, 1]) { box(.03, .42, .5, glow, q * (W / 2 + .015), y0 + .72, 0); for (const z of [-.36, .36]) box(.05, .5, .2, gold, q * (W / 2 + .025), y0 + .72, z); box(.06, .06, .9, gold, q * (W / 2 + .03), y0 + .46, 0); }
    box(.46, .88, .04, gold, 0, y0 + .5, L / 2 + .01); box(.38, .8, .05, dark, 0, y0 + .48, L / 2 + .02); box(.2, .2, .06, glow, 0, y0 + .68, L / 2 + .02); for (let i = 0; i < 3; i++) box(.5, .05, .17, wood, 0, y0 - .1 - i * .16, L / 2 + .12 + i * .17);
    box(.08, .5, .08, plain(0x2c2c30), W * .28, y0 + H + W * .38 + .12, -L * .28); for (const q of [-.16, .16]) rod([q, y0 - .1, -L / 2], [q * .7, .1, -L / 2 - .5], .03, wood);
    lights.push({ at: [0, y0 + 1, L / 2 + .4], color: '#ffc46a', intensity: 2.2 });
  } else {
    // a booth: a counter under a striped roof, its sign over it
    const [c1, c2] = pick(SHOW), a = cloth(c1), b = cloth(c2), W = Math.min(w * .78, 1.9), D = Math.min(d * .6, 1.3), H = 1.5, n = 7, body = plain(c1, 0, .8);
    box(W, .8, .08, body, 0, .4, D / 2); box(W + .12, .06, .34, wood, 0, .83, D / 2); box(W, H, .06, body, 0, H / 2, -D / 2); for (const q of [-1, 1]) { box(.06, H, D, body, q * W / 2, H / 2, 0); box(.09, H + .1, .09, plain(c2), q * W / 2, H / 2, D / 2); } for (let i = 0; i < 4; i++) box(.05, .7, .02, plain(c2), -W / 2 + ((i + .5) / 4) * W, .4, D / 2 + .05);
    box(W - .1, .05, .05, glow, 0, H - .1, D / 2 - .15); sheet([[-W / 2, .8, 0], [W / 2, .8, 0], [W / 2, H, 0], [-W / 2, H, 0]], black, g);
    for (let i = 0; i < n; i++) { const x0 = -W / 2 - .12 + (i / n) * (W + .24), x1 = -W / 2 - .12 + ((i + 1) / n) * (W + .24), m = i % 2 ? b : a; sheet([[x0, H, D / 2 + .42], [x1, H, D / 2 + .42], [x1, H + .62, 0], [x0, H + .62, 0]], m, g); sheet([[x0, H + .62, 0], [x1, H + .62, 0], [x1, H, -D / 2 - .15], [x0, H, -D / 2 - .15]], m, g); sheet([[x0, H, D / 2 + .42], [x1, H, D / 2 + .42], [(x0 + x1) / 2, H - .2, D / 2 + .43]], m, g); }
    for (const q of [-1, 1]) sheet([[q * W / 2, H, D / 2], [q * W / 2, H, -D / 2], [q * W / 2, H + .6, 0]], a, g); box(W * .7, .3, .05, plain(c2), 0, H + .3, D / 2 + .36); box(W * .6, .05, .06, body, 0, H + .3, D / 2 + .37);
    lights.push({ at: [0, H - .2, D / 2 + .4], color: '#ffc46a', intensity: 2.6 });
  }
  return { root: g, lights };
}
const gateLamp = (hw) => Math.min(.42, hw * .45) + .22;

/** What a lot of a camp holds, by the house's own number: a circus is wagons, tents and a booth or two. */
export function campLot(camp, n, front) {
  const k = Math.imul(n + 7, 2654435761) >>> 16;
  if (camp !== 'circus') return k % 6 === 0 ? 'camp:wagon' : 'camp:tent';
  return front && k % 3 === 0 ? 'camp:booth' : k % 5 < 3 ? 'camp:wagon' : 'camp:tent';
}

/** What each is called: to the Game Master, and over its door. */
export const CAMP_WORDS = { 'camp:bigtop': ['the big top', 'Big top'], 'camp:tent': ['a tent', 'Tent'], 'camp:wagon': ['a living wagon', 'Wagon'], 'camp:booth': ['a booth', 'Booth'] };

/** The one room inside, as a maker's drawing would give it (planByHand): a ring with benches round it, or a place to live. */
export function campRoom(kind, name = '') {
  const room = (width, height, use, furniture, door = Math.floor(width / 2)) => ({ buildingId: '', use, width, height, door: { x: door, y: height - 1 }, rooms: [{ x: 1, y: 1, w: width - 2, h: height - 2, use: 'main' }], furniture, decor: [], rugs: [], seats: {},
    ground: Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => (y === height - 1 && x === door ? 'D' : x === 0 || y === 0 || x === width - 1 || y === height - 1 ? '#' : '.')).join('')).join('') });
  const row = (kindOf, y, xs) => xs.map((x) => ({ x, y, kind: kindOf }));
  if (kind === 'bigtop') return room(17, 13, 'hall', [...[2, 3, 4, 5, 11, 12, 13, 14].flatMap((x) => [2, 4].map((y) => ({ x, y, kind: 'bench' }))), ...[6, 7, 8, 9].flatMap((y) => [2, 14].map((x) => ({ x, y, kind: 'bench' }))), ...[1, 15].flatMap((x) => [1, 11].map((y) => ({ x, y, kind: 'lamp' }))), { x: 7, y: 1, kind: 'crate' }, { x: 9, y: 1, kind: 'barrel' }]);
  if (kind === 'booth') return room(6, 5, 'shop', [...row('counter', 2, [1, 2]), { x: 4, y: 1, kind: 'shelf' }, { x: 1, y: 1, kind: 'chair' }, { x: 3, y: 1, kind: 'crate' }], 4);
  if (kind === 'wagon') return room(5, 7, 'home', [{ x: 1, y: 1, kind: 'bed' }, { x: 1, y: 2, kind: 'bed' }, { x: 3, y: 1, kind: 'drawers' }, { x: 3, y: 3, kind: 'table' }, { x: 3, y: 4, kind: 'chair' }, { x: 1, y: 4, kind: 'shelf' }, { x: 1, y: 5, kind: 'lamp' }]);
  // (an animal's tent has straw and barrels, no beds)
  if (/\b(?:elephants?|horses?|lions?|tigers?|bears?|camels?|animals?|beasts?|menagerie|stables?)\b/iu.test(name)) return room(10, 8, 'store', [...row('crate', 1, [1, 2]), ...row('barrel', 1, [7, 8]), { x: 1, y: 6, kind: 'barrel' }, { x: 8, y: 6, kind: 'lamp' }]);
  return room(8, 7, 'home', [{ x: 1, y: 1, kind: 'bed' }, { x: 1, y: 2, kind: 'bed' }, { x: 6, y: 1, kind: 'bed' }, { x: 6, y: 2, kind: 'bed' }, { x: 3, y: 1, kind: 'crate' }, { x: 4, y: 1, kind: 'drawers' }, { x: 3, y: 3, kind: 'table' }, { x: 4, y: 3, kind: 'table' }, { x: 3, y: 4, kind: 'chair' }, { x: 1, y: 5, kind: 'lamp' }]);
}

/** The room's plan with cloth for its walls and trodden ground for its floor, and a ring in a big top. */
export function tented(pl, kind, seed = 0, show = false) {
  const F = pl.floors[0], q = F.rooms[0]; F.windows = []; pl.tier = 'poor'; pl.field = true; if (kind === 'booth') return pl;
  q.floor = kind === 'wagon' ? 'boards' : 'earth'; if (kind === 'wagon') return pl;
  F.props.unshift({ type: 'tentwalls', x: q.x0, y: q.y0, w: pl.Wi, h: pl.Di, rot: 0, walk: 1, cloths: kind === 'bigtop' ? SHOW[0] : show ? SHOW[seed % SHOW.length] : [PLAIN[seed % PLAIN.length], PLAIN[seed % PLAIN.length]] });
  if (kind === 'bigtop') F.props.unshift({ type: 'circusring', x: 4, y: 1, w: 7, h: 6, rot: 0, walk: 1 });
  return pl;
}
/** The pieces only these rooms have (interior3d.js BUILD). */
export const tentPieces = {
  tentwalls: (w, d, o) => { const g = new THREE.Group(), [a, b] = (o?.p?.cloths || PLAIN).map((c) => cloth(c)), n = .12, H = 2.15, x0 = -w / 2 + n, x1 = w / 2 - n, z0 = -d / 2 + n, z1 = d / 2 - .05;
    const nx = Math.max(1, Math.round(w / .8)), nz = Math.max(1, Math.round(d / .8)); for (let i = 0; i < nx; i++) { const p = x0 + (i / nx) * (x1 - x0), q = x0 + ((i + 1) / nx) * (x1 - x0); sheet([[p, 0, z0], [q, 0, z0], [q, H, z0], [p, H, z0]], i % 2 ? b : a, g); }
    for (const x of [x0, x1]) for (let i = 0; i < nz; i++) { const p = z0 + (i / nz) * (z1 - z0), q = z0 + ((i + 1) / nz) * (z1 - z0); sheet([[x, 0, p], [x, 0, q], [x, H, q], [x, H, p]], i % 2 ? b : a, g); }
    for (const x of [x0 + .06, x1 - .06]) for (const z of [z0 + .06, 0]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.045, .05, H, 6), plain(0x6a4a2c)); c.position.set(x, H / 2, z); c.castShadow = true; g.add(c); } return g; },
  circusring: (w, d) => { const g = new THREE.Group(), r = Math.min(w, d) / 2 - .1, floor = new THREE.Mesh(new THREE.CircleGeometry(r, 28).rotateX(-Math.PI / 2), cloth(0xc49a5c)); floor.position.y = .025; floor.receiveShadow = true; g.add(floor);
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; if (Math.cos(a) > .94) continue; const b = new THREE.Mesh(new THREE.BoxGeometry(r * .226, .2, .16), plain(i % 2 ? 0xb8322c : 0xeadfc4)); b.position.set(Math.sin(a) * r, .1, Math.cos(a) * r); b.rotation.y = a; b.castShadow = b.receiveShadow = true; g.add(b); } return g; },
};

/** The camp's piece for a building of this name, as the scene's ownBuildings say it, or null for one with a roof. */
export const campNamed = (name) => { const kind = name && worldTentKind(name); return kind ? `camp:${kind}` : null; };
