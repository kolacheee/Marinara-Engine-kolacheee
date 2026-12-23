// @ts-nocheck
// What a blow, a spell or a breath looks like on the 3D board: sparks, flames, ice, lightning, webs. Everything is
// small painted shapes drawn in one go; each element is a recipe of colours and shapes. Places are in board space
// (x right, y away from the viewer, z up, one unit to a square), times in seconds.
import * as THREE from 'three';

const { sin, cos, random, PI, min, max } = Math, MAX = 1400;
const rnd = (a = 1, b = 0) => b + random() * (a - b), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/** the painted shapes, by number, as the shader draws them */
const SHAPE = { glow: 0, flame: 1, puff: 2, spark: 3, shard: 4, ring: 5, leaf: 6, plus: 7, drop: 8, streak: 9, arc: 10, web: 11, rune: 12, skull: 13, note: 14, bubble: 15 };

const VERT = `attribute vec3 aPos; attribute vec4 aLook; attribute vec4 aCol; attribute vec4 aMore; varying vec2 vP; varying vec4 vCol; flat varying vec2 vKind; varying float vAge;
void main() { vP = position.xy * 2.; vCol = aCol; vKind = vec2(aLook.z, aMore.x); vAge = aMore.w; float c = cos(aLook.y), s = sin(aLook.y); vec2 q = position.xy * vec2(aMore.y, 1.) * aLook.x; q = vec2(q.x * c - q.y * s, q.x * s + q.y * c);
  if (aLook.w > .5) gl_Position = projectionMatrix * modelViewMatrix * vec4(aPos + vec3(q, 0.), 1.);
  else { vec4 m = modelViewMatrix * vec4(aPos, 1.); m.xy += q * length(modelViewMatrix[0].xyz); m.z += aMore.z * length(modelViewMatrix[0].xyz); gl_Position = projectionMatrix * m; } }`;
const FRAG = `varying vec2 vP; varying vec4 vCol; flat varying vec2 vKind; varying float vAge;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() { vec2 p = vP; float r = length(p), a = 0., hot = 0.; int k = int(vKind.x + .5);
  if (k == 0) { a = pow(max(0., 1. - r), 2.2); hot = smoothstep(.45, .0, r); }
  else if (k == 1) { p.x += .13 * sin(p.y * 5. + vAge * 14. + vCol.r * 40.) * smoothstep(-.4, .8, p.y); float w = .6 * (1. - .94 * smoothstep(-.35, .95, p.y)), h = p.y > -.35 ? 1.32 : .6; float d = length(vec2(p.x / w, (p.y + .35) / h)); a = smoothstep(1., .55, d); hot = smoothstep(.75, .15, d + max(0., p.y) * .4) * .8; }
  else if (k == 2) { float an = atan(p.y, p.x), e = .78 + .1 * sin(an * 5. + vAge * 2. + vKind.y * 6.); a = smoothstep(e, e - .08, r); hot = smoothstep(.1, -.1, length(p - vec2(-.22, .28)) - .5) * .5; }
  else if (k == 3) { a = smoothstep(1., .1, abs(p.x) * 6. + abs(p.y)); hot = a; }
  else if (k == 4) { float d = max(abs(p.x) * 2.3 + abs(p.y) * .9, abs(p.y)); a = smoothstep(.96, .88, d); hot = p.x < 0. ? .75 : .1; }
  else if (k == 5) { float w = .1 + .1 * (1. - vAge); a = smoothstep(w, 0., abs(r - .84)) + .16 * smoothstep(1., .3, r) * step(r, .9); hot = smoothstep(w * .5, 0., abs(r - .84)); }
  else if (k == 6) { float w = .42 * (1. - p.y * p.y); a = smoothstep(w, w - .06, abs(p.x)) * step(abs(p.y), .98); hot = p.x > .0 ? .45 : 0.; }
  else if (k == 7) { float d = min(max(abs(p.x) * 3.4, abs(p.y)), max(abs(p.y) * 3.4, abs(p.x))); a = smoothstep(.92, .82, d); hot = smoothstep(.6, .4, d); }
  else if (k == 8) { float y = p.y + .25, w = y > 0. ? .56 * (1. - y / 1.2) : sqrt(max(0., .32 - y * y)); a = smoothstep(w, w - .07, abs(p.x)) * step(-.82, p.y) * step(p.y, .94); hot = smoothstep(.2, .12, length(p - vec2(-.18, -.3))); }
  else if (k == 9) { a = smoothstep(1., .5, abs(p.x)) * smoothstep(1., .8, abs(p.y)); hot = smoothstep(.45, .2, abs(p.x)); }
  else if (k == 10) { float an = atan(p.y, p.x) / 3.14159, w = .3 * smoothstep(.62, .0, abs(an)) ; float d = abs(r - .78 + w * .35); float far = smoothstep(vAge * 1.5 - .5, vAge * 1.5 - .15, an * .5 + .5) ; a = smoothstep(w * .5 + .01, w * .5 - .05, d) * step(abs(an), .62) * far; hot = smoothstep(w * .3, 0., abs(r - .84)); }
  else if (k == 11) { float an = atan(p.y, p.x), s = abs(fract(an / 6.28318 * 9.) - .5) * 2.; float spokes = smoothstep(.1 / max(r, .12), 0., (1. - s) * .7), rings = smoothstep(.16, .0, abs(fract(r * 4.2 + .13 * sin(s * 3.14159)) - .5)); a = max(spokes, rings) * step(r, .97); hot = 1.; }
  else if (k == 12) { float an = atan(p.y, p.x) + vAge * 1.4; float o = smoothstep(.035, 0., abs(r - .93)) + smoothstep(.028, 0., abs(r - .7)); vec2 q = vec2(cos(an), sin(an)) * r; float t1 = max(abs(q.x) * .866 + q.y * .5, -q.y), t2 = max(abs(q.x) * .866 - q.y * .5, q.y); o += smoothstep(.028, 0., abs(t1 - .35)) + smoothstep(.028, 0., abs(t2 - .35)); float tick = step(.8, fract(an * 3.8197)) * step(.74, r) * step(r, .89); a = min(1., o * step(r, .97) + tick * .8 + .1 * step(r, .93)); hot = .6; }
  else if (k == 13) { vec2 q = p; float d = length(q - vec2(0., .2)) - .62; d = min(d, max(abs(q.x) - .34, abs(q.y + .45) - .32)); a = smoothstep(.05, -.02, d); vec2 e = vec2(abs(q.x) - .26, q.y - .12); if (length(e) < .19 || length(q - vec2(0., -.18)) < .08 || (q.y < -.45 && fract(q.x * 4.5 + .5) < .22)) a *= .1; hot = .5; }
  else if (k == 14) { float d = length((p - vec2(-.3, -.55)) * vec2(1., 1.35)) - .3; d = min(d, max(abs(p.x + .04) - .055, abs(p.y - .1) - .68)); d = min(d, max(abs(p.y - .62 + .5 * (p.x)) - .13, abs(p.x - .2) - .3)); a = smoothstep(.03, -.02, d); hot = .5; }
  else { a = smoothstep(.12, 0., abs(r - .82)) * .9 + .14 * step(r, .82) + smoothstep(.18, .08, length(p - vec2(-.35, .4))); hot = .6; }
  a *= vCol.a; if (a < .004) discard; vec3 white = k == 1 ? vec3(1., .86, .42) : vec3(1.); vec3 c = mix(vCol.rgb, mix(vCol.rgb * 1.25 + vec3(.06, .05, .02), white, k == 1 ? .85 : .4), hot) * .82; gl_FragColor = vec4(c * a, a * (1. - vKind.y)); }`;

/** Colours and shapes of each kind of harm or help. `body` what it is made of, `add` how much it shines (0 paint, 1 light). */
export const ELEMENTS = {
  fire: { c: ['#ff6a14', '#ff9a20', '#e03a12'], body: 'flame', add: 0.3, rise: 1.1, smoke: '#3a3030', light: '#ff8a30' },
  ice: { c: ['#bfeaff', '#7cc8f4', '#eefaff'], body: 'shard', add: 0.35, rise: -0.6, smoke: '#d8f0fc', light: '#9adcff' },
  lightning: { c: ['#ffe98a', '#fff6c8', '#9cc4ff'], body: 'spark', add: 1, rise: 0, light: '#ffe98a' },
  thunder: { c: ['#b8c8f0', '#e4ecff', '#8a9ad0'], body: 'ring', add: 0.6, rise: 0, light: '#c0ccff' },
  acid: { c: ['#a8e03a', '#d2f060', '#6cae22'], body: 'drop', add: 0.2, rise: -2.2, smoke: '#a8c858', light: '#b8f050' },
  poison: { c: ['#8a5cc0', '#6cb04a', '#a880d8'], body: 'puff', add: 0.05, rise: 0.5, smoke: '#7a6a9c', light: '#a070e0' },
  necrotic: { c: ['#5a2a78', '#2e1a40', '#8a48b0'], body: 'puff', add: 0.1, rise: 0.8, smoke: '#2a2036', light: '#9048d0' },
  radiant: { c: ['#fff0b0', '#ffd860', '#ffffff'], body: 'spark', add: 1, rise: 0.9, light: '#ffe9a0' },
  psychic: { c: ['#ff80c8', '#c878ff', '#ffc0e8'], body: 'ring', add: 0.7, rise: 0.3, light: '#ff90e0' },
  force: { c: ['#a8a0ff', '#e0dcff', '#7c70f0'], body: 'shard', add: 0.7, rise: 0.2, light: '#b0a8ff' },
  water: { c: ['#5cb0e8', '#a8dcf8', '#3a80c8'], body: 'drop', add: 0.1, rise: -2.6, light: '#80c8f0' },
  wind: { c: ['#d8f0e4', '#ffffff', '#a8d8c4'], body: 'arc', add: 0.4, rise: 0.4, light: '#d8fff0' },
  earth: { c: ['#a07c50', '#7c5c3a', '#c8a878'], body: 'shard', add: 0, rise: -3, smoke: '#a8906c', light: '#d8b888' },
  nature: { c: ['#6cb04a', '#a0d060', '#3e8038'], body: 'leaf', add: 0, rise: -0.4, light: '#a0e070' },
  heal: { c: ['#7cf0a0', '#d0ffd8', '#40c878'], body: 'plus', add: 0.6, rise: 1, light: '#90ffb0' },
  tech: { c: ['#50e8ff', '#c0fbff', '#ff50b0'], body: 'spark', add: 1, rise: 0, light: '#60f0ff' },
  blood: { c: ['#a81c28', '#7c1420', '#d03a40'], body: 'drop', add: 0, rise: -2.8, light: '#ff5050' },
  physical: { c: ['#fff4d8', '#ffd890', '#ffffff'], body: 'spark', add: 0.8, rise: 0, light: '#ffe8c0' },
};
const ALIKE = { cold: 'ice', frost: 'ice', electric: 'lightning', electro: 'lightning', shock: 'lightning', storm: 'lightning', sonic: 'thunder', sound: 'thunder', corrosive: 'acid', toxic: 'poison', venom: 'poison', shadow: 'necrotic', dark: 'necrotic', darkness: 'necrotic', death: 'necrotic', void: 'necrotic', curse: 'necrotic', light: 'radiant', holy: 'radiant', divine: 'radiant', mind: 'psychic', mental: 'psychic', arcane: 'force', magic: 'force', energy: 'tech', plasma: 'tech', laser: 'tech', digital: 'tech', cyber: 'tech', hydro: 'water', air: 'wind', stone: 'earth', rock: 'earth', geo: 'earth', metal: 'physical', plant: 'nature', wood: 'nature', dendro: 'nature', healing: 'heal', bludgeoning: 'physical', piercing: 'physical', slashing: 'physical', pyro: 'fire', cryo: 'ice', anemo: 'wind' };
const WORDS = [['fire', /fire|flame|burn|scorch|ember|blaz|inferno|pyre|magma|lava|heat|cinder|hellish/i], ['ice', /ice|frost|cold|freez|snow|glaci|rime|chill|winter/i], ['lightning', /lightning|shock|electr|spark|bolt of|volt|storm|tesla|taser/i], ['thunder', /thunder|sonic|shatter|scream|shriek|boom/i], ['acid', /acid|corro|bile|melt|caustic/i], ['poison', /poison|venom|tox|gas|spore|stench|plague|disease|miasma/i], ['necrotic', /necro|drain|wither|death|grave|shadow|dark|curse|blight|hex|vampir|eldritch/i], ['radiant', /radian|holy|sacred|divine|sun|light|smite|guiding|bless/i], ['psychic', /psych|mind|mental|mock|dissonant|confus|charm|fear|nightmare/i], ['heal', /heal|cure|mend|restor|first aid|salve|tend/i], ['water', /water|wave|tide|aqua|splash|drown/i], ['wind', /wind|gust|gale|air|breeze|tornado/i], ['earth', /stone|rock|earth|quake|boulder|sand|mud/i], ['nature', /thorn|vine|root|leaf|entangle|bramble|nature|plant|seed/i], ['tech', /laser|plasma|beam|nano|hack|glitch|emp|drone|blaster/i], ['force', /force|arcane|magic|missile|rune|mana|telekin/i]];
/** The element something is of: by its own word, else by what it is called; null when it is plain. */
export function elementOf(word, name = '') { const w = String(word ?? '').toLowerCase(); if (ELEMENTS[w]) return w; if (ALIKE[w]) return ALIKE[w]; for (const [k, re] of WORDS) if (re.test(w) || re.test(name)) return k; return null; }

export function mountEffects(root, { low = false } = {}) {
  const g = new THREE.InstancedBufferGeometry(), N = low ? 500 : MAX; g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = {}; for (const [n, k] of [['aPos', 3], ['aLook', 4], ['aCol', 4], ['aMore', 4]]) { A[n] = new THREE.InstancedBufferAttribute(new Float32Array(N * k), k).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, A[n]); }
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 20; root.add(mesh); const light = new THREE.PointLight(0xffffff, 0, 5, 1.6); root.add(light);
  let P = []; const later = [], C = new THREE.Color(), glow = { t: 0, d: 1, i: 0 }; let shake = 0;
  const tint = (c) => { C.set(c); return [C.r, C.g, C.b]; };
  /** one painted shape: at, v (speed), g (pull), life, size [from, to], shape, colour, add, turn, spin, along (points where it flies), flat (lies on the ground), wide */
  const bit = (o) => { if (P.length >= N) P.shift(); P.push({ t: 0, life: 0.6, size: [0.2, 0.1], a: 1, turn: 0, spin: 0, g: 0, drag: 0, wide: 1, near: 0, add: 0, ...o, v: o.v ?? V(), at: o.at.clone(), c: tint(o.c ?? '#fff'), k: SHAPE[o.shape ?? 'glow'] }); };
  const after = (t, f) => { t <= 0 ? f() : later.push([t, f]); };
  const flash = (at, c, i = 5, d = 0.35) => { light.position.copy(at); light.color.set(c); glow.t = d; glow.d = d; glow.i = i; };
  const E = (e) => ELEMENTS[e] ?? ELEMENTS.physical, pick = (a) => a[Math.floor(random() * a.length)], some = (n) => Math.max(1, Math.round(n * (low ? 0.45 : 1)));
  const out = (s = 1) => { const a = rnd(2 * PI), z = rnd(1, -0.35), r = Math.sqrt(max(0, 1 - z * z)); return V(cos(a) * r, sin(a) * r, z).multiplyScalar(s); };
  const spray = (at, el, n, speed, size, life = 0.55, more = {}) => { const e = E(el); for (let i = 0; i < some(n); i++) bit({ at: at.clone().add(out(0.06)), v: out(speed * rnd(1.2, 0.4)).add(V(0, 0, e.rise * 0.3)), g: e.rise, drag: 2.4, life: life * rnd(1.3, 0.6), size: [size * rnd(1.2, 0.6), size * 0.15], shape: e.body === 'ring' || e.body === 'arc' ? 'spark' : e.body, c: pick(e.c), add: e.add, along: e.body === 'spark' || e.body === 'ring' || e.body === 'arc' || e.body === 'shard' || e.body === 'drop', turn: rnd(6), spin: e.body === 'leaf' || e.body === 'shard' ? rnd(8, -8) : 0, ...more }); };
  const api = {
    /** the shimmer a blade leaves: at the target, seen from the front, tilted */
    slash(at, tilt = 0.5, size = 0.8, c = '#fff6e0', two) { bit({ at, shape: 'arc', c, add: 0.7, life: 0.24, size: [size, size * 1.18], turn: tilt, near: 0.5 }); if (two) after(0.09, () => api.slash(at, tilt + PI * 0.75, size, c)); },
    /** something landing: element null is a plain blow */
    impact(at, el, size = 1, crit = false) { const e = E(el), big = size * (crit ? 1.5 : 1); bit({ at, shape: 'glow', c: e.light, a: 0.7, add: 1, life: 0.16, size: [0.3 * big, 0.62 * big], near: 0.4 }); bit({ at, shape: 'ring', c: e.c[1], a: 0.7, add: 0.6, life: 0.24, size: [0.15 * big, 0.6 * big], near: 0.4 }); spray(at, el, 11 * big, 2.2 * big, (el ? 0.17 : 0.13) * size, 0.42, { near: 0.35 }); if (e.smoke) for (let i = 0; i < some(4); i++) bit({ at: at.clone().add(out(0.15)), v: V(rnd(0.3, -0.3), rnd(0.3, -0.3), 0.5), life: rnd(1, 0.6), size: [0.18 * big, 0.42 * big], shape: 'puff', c: e.smoke, a: 0.55 }); flash(at, e.light, el ? 5 : 2, 0.3); if (crit) { for (let i = 0; i < 6; i++) bit({ at, shape: 'spark', c: '#fff', add: 1, life: 0.3, size: [0.95 * size, 0.3], turn: i / 6 * PI + 0.3, near: 0.5 }); shake = max(shake, 0.1); } },
    miss(at) { for (let i = 0; i < 3; i++) bit({ at: at.clone().add(V(rnd(0.2, -0.2), 0, rnd(0.3, -0.2))), shape: 'arc', c: '#ffffff', a: 0.4, add: 0.3, life: 0.25, size: [0.5, 0.75], turn: rnd(1, -1) }); },
    /** a thing in flight; kind: arrow, bullet, knife, orb (of its element), beam, boulder, web, spit. Calls done when it lands. */
    fly(from, to, kind, el, done) {
      const d = to.clone().sub(from), L = d.length(), e = E(el), dir = d.clone().normalize();
      if (kind === 'beam' || (kind === 'orb' && el === 'lightning')) { api.zap(from, to, el ?? 'tech', kind === 'beam'); after(0.07, () => done?.()); return 0.07; }
      const speed = { arrow: 13, bullet: 30, knife: 10, orb: 8, boulder: 7, web: 9, spit: 8, missile: 7 }[kind] ?? 9, T = max(0.05, L / speed), arc = { arrow: 0.05, boulder: 0.28, spit: 0.16, knife: 0.08, web: 0.1, missile: 0.3 }[kind] ?? 0, side = V(-dir.y, dir.x, 0).multiplyScalar(kind === 'missile' ? rnd(0.6, -0.6) : 0);
      let t = 0; const place = (u) => from.clone().lerp(to, u).add(V(0, 0, sin(PI * u) * L * arc)).addScaledVector(side, sin(PI * u));
      const go = (dt) => { t += dt; const u = min(1, t / T), at = place(u), v = place(min(1, u + 0.02)).sub(place(max(0, u - 0.02))).normalize();
        if (kind === 'arrow' || kind === 'knife') { bit({ at, v: v.clone().multiplyScalar(0.001), along: 1, shape: 'streak', c: kind === 'arrow' ? '#8a6238' : '#dfe6ee', life: 0.001, size: [kind === 'arrow' ? 0.55 : 0.3, 0.3], wide: kind === 'arrow' ? 0.07 : 0.2 }); bit({ at: at.clone().addScaledVector(v, kind === 'arrow' ? 0.27 : 0), v: v.clone().multiplyScalar(0.001), along: 1, shape: 'shard', c: '#dfe6ee', life: 0.001, size: [0.13, 0.13] }); if (el) spray(at, el, 1, 0.3, 0.14, 0.3); }
        else if (kind === 'bullet') bit({ at, v: v.clone().multiplyScalar(0.001), along: 1, shape: 'spark', c: el ? e.c[1] : '#ffe8a0', add: 1, life: 0.03, size: [0.7, 0.5] });
        else if (kind === 'boulder') { bit({ at, shape: 'puff', c: '#8a7c6a', life: 0.001, size: [0.5, 0.5], turn: t * 8 }); bit({ at, shape: 'puff', c: '#b0a48e', a: 0.6, life: 0.3, size: [0.2, 0.05] }); }
        else if (kind === 'web') { bit({ at, shape: 'web', c: '#f4f4f0', life: 0.001, size: [0.2 + u * 0.7, 0.2 + u * 0.7], turn: t * 4 }); bit({ at, v: v.clone().multiplyScalar(0.001), along: 1, shape: 'streak', c: '#f4f4f0', a: 0.7, life: 0.25, size: [0.4, 0.4], wide: 0.03 }); }
        else { bit({ at, shape: 'glow', c: e.light, a: 0.6, add: 1, life: 0.001, size: [0.6, 0.6] }); bit({ at, shape: el === 'fire' ? 'flame' : e.body === 'puff' ? 'puff' : 'glow', c: e.c[0], add: e.add, life: 0.001, size: [0.36, 0.36], turn: Math.atan2(-v.x, v.z || 0.001) }); spray(at, el ?? 'force', 2, 0.5, 0.17, 0.35); light.position.copy(at); light.color.set(e.light); glow.t = glow.d = 0.12; glow.i = 3; }
        if (u >= 1) { done?.(); return false; } return true; };
      running.push(go); return T; },
    /** lightning, or a straight beam of light */
    zap(from, to, el, straight = false) { const e = E(el), L = from.distanceTo(to), n = straight ? 1 : max(4, Math.round(L * 4)); for (let k = 0; k < (straight ? 1 : 3); k++) after(k * 0.05, () => { let a = from.clone(); for (let i = 1; i <= n; i++) { const b = from.clone().lerp(to, i / n); if (i < n) b.add(out(0.16)); const d = b.clone().sub(a), l = d.length(); bit({ at: a.clone().add(b).multiplyScalar(0.5), v: d.multiplyScalar(0.001), along: 1, shape: 'streak', c: e.c[0], add: 1, life: straight ? 0.18 : 0.11, size: [l * 1.12, l * 1.12], wide: (straight ? 0.13 : 0.1) / max(0.2, l), near: 0.1 }); a = b; } }); flash(to, e.light, 7, 0.25); bit({ at: from, shape: 'glow', c: e.light, add: 1, life: 0.16, size: [0.5, 0.2] }); },
    /** a breath: from the jaws, towards a point, spreading. seconds: how long it lasts */
    breath(from, to, el, seconds = 0.8, wide = 0.4) { let t = 0, owed = 0; const e = E(el ?? 'fire'); running.push((dt) => { t += dt; owed += dt * (low ? 70 : 170); const a = from(), b = to(), d = b.clone().sub(a), L = d.length(); d.normalize(); const side = V(-d.y, d.x, 0); while (owed > 1) { owed--; const s = rnd(1, -1), v = d.clone().addScaledVector(side, s * wide).add(V(0, 0, rnd(0.2, -0.1))).multiplyScalar(L / 0.42 * rnd(1.1, 0.75)), life = rnd(0.5, 0.34); bit({ at: a.clone().add(out(0.05)), v, drag: 1.1, g: e.rise * 0.7, life, size: [0.16, rnd(0.78, 0.42) * (e.body === 'flame' || e.body === 'puff' ? 1.15 : 0.7)], shape: e.body === 'ring' || e.body === 'arc' ? 'puff' : e.body, c: pick(e.c), add: e.add, a: 0.95, along: e.body === 'spark' || e.body === 'shard' || e.body === 'drop', turn: e.body === 'flame' ? Math.atan2(-v.x, (v.y + v.z) * 0.6) + rnd(0.5, -0.5) : rnd(6), spin: e.body === 'flame' ? 0 : rnd(4, -4) }); if (random() < 0.3) bit({ at: a, v: v.clone().multiplyScalar(0.92), drag: 1.1, life, size: [0.25, 1], shape: 'glow', c: e.c[0], a: 0.3, add: 0.5 }); if (random() < 0.1) bit({ at: a, v: v.clone().multiplyScalar(0.8), drag: 1, life: life * 1.8, size: [0.2, 0.7], shape: 'puff', c: e.smoke ?? e.c[2], a: 0.3 }); if (el === 'lightning' && random() < 0.05) api.zap(a, a.clone().addScaledVector(d, L).add(out(0.3)), 'lightning'); } light.position.copy(a.lerp(b, 0.5)); light.color.set(e.light); glow.t = glow.d = 0.15; glow.i = 6; return t < seconds; }); },
    /** a spell being gathered: a circle on the ground and motes drawn in */
    gather(at, el, seconds = 0.7, size = 1) { const e = E(el ?? 'force'), foot = V(at.x, at.y, at.z + 0.02); bit({ at: foot, shape: 'rune', c: e.c[0], add: 0.7, life: seconds + 0.35, size: [size * 1.1, size * 1.3], flat: 1, fade: 0.2 }); let owed = 0, t = 0; running.push((dt) => { t += dt; owed += dt * 34; while (owed > 1) { owed--; const a = rnd(2 * PI), r = size * rnd(0.8, 0.45), p = V(at.x + cos(a) * r, at.y + sin(a) * r, at.z + rnd(0.5)); bit({ at: p, v: V(-cos(a) * r * 1.3, -sin(a) * r * 1.3, 0.9), life: 0.5, size: [0.12, 0.03], shape: 'spark', along: 1, c: pick(e.c), add: 1 }); } return t < seconds; }); flash(V(at.x, at.y, at.z + 0.6), e.light, 1.3, seconds); },
    /** out in every direction along the ground */
    nova(at, el, size = 2) { const e = E(el ?? 'force'); for (const k of [0, 0.09]) after(k, () => bit({ at: V(at.x, at.y, at.z + 0.04), shape: 'ring', c: e.c[k ? 1 : 0], add: 0.7, life: 0.5, size: [0.3, size * 2.1], flat: 1 })); for (let i = 0; i < some(26); i++) { const a = i / 26 * 2 * PI + rnd(0.2); bit({ at: V(at.x, at.y, at.z + 0.15), v: V(cos(a) * size * 2.4, sin(a) * size * 2.4, rnd(0.9)), drag: 1.8, g: e.rise * 0.6, life: rnd(0.7, 0.4), size: [0.34, 0.1], shape: e.body === 'ring' || e.body === 'arc' ? 'spark' : e.body, along: e.body !== 'flame' && e.body !== 'puff' && e.body !== 'plus', c: pick(e.c), add: e.add }); } flash(V(at.x, at.y, at.z + 0.6), e.light, 7, 0.4); shake = max(shake, 0.09); },
    /** a blast of an area: how big, in squares across the middle */
    blast(at, el, size = 2) { const e = E(el ?? 'fire'); bit({ at, shape: 'glow', c: e.light, a: 0.6, add: 1, life: 0.3, size: [size * 0.5, size * 1.3] }); api.nova(V(at.x, at.y, at.z), el, size * 0.7); for (let i = 0; i < some(30); i++) { const p = at.clone().add(V(rnd(size, -size) * 0.45, rnd(size, -size) * 0.45, rnd(0.5))); after(rnd(0.16), () => bit({ at: p, v: V(0, 0, max(0.3, e.rise) * rnd(1.2, 0.5)), life: rnd(0.8, 0.4), size: [rnd(0.6, 0.35), 0.12], shape: e.body === 'ring' || e.body === 'arc' ? 'puff' : e.body, c: pick(e.c), add: e.add, turn: rnd(0.4, -0.4) })); } if (e.smoke) for (let i = 0; i < some(9); i++) after(0.15 + rnd(0.2), () => bit({ at: at.clone().add(V(rnd(size, -size) * 0.35, rnd(size, -size) * 0.35, 0.3)), v: V(0, 0, 0.6), life: 1.1, size: [0.4, 0.95], shape: 'puff', c: e.smoke, a: 0.4 })); shake = max(shake, 0.14); },
    /** help: motes that rise round somebody */
    bless(at, el = 'heal', size = 1) { const e = E(el); bit({ at: V(at.x, at.y, at.z + 0.03), shape: 'ring', c: e.c[0], add: 0.7, life: 0.7, size: [size * 0.4, size * 1.3], flat: 1 }); for (let i = 0; i < some(18); i++) after(rnd(0.5), () => { const a = rnd(2 * PI); bit({ at: V(at.x + cos(a) * 0.36 * size, at.y + sin(a) * 0.3 * size, at.z + rnd(0.5)), v: V(0, 0, rnd(1.1, 0.6)), life: rnd(0.9, 0.6), size: [0.17, 0.05], shape: e.body === 'ring' || e.body === 'arc' ? 'spark' : e.body, c: pick(e.c), add: e.add, near: 0.3 }); }); flash(V(at.x, at.y, at.z + 0.5), e.light, 3, 0.6); },
    /** harm that settles on somebody: a mark over the head for a condition */
    mark(at, shape, c, n = 3) { for (let i = 0; i < n; i++) after(i * 0.14, () => bit({ at: at.clone().add(V(rnd(0.2, -0.2), 0, 0)), v: V(rnd(0.15, -0.15), 0, 0.5), life: 0.9, size: [0.12, 0.26], shape, c, a: 0.95, near: 0.5, add: 0.1 })); },
    web(at, size = 1) { bit({ at: V(at.x, at.y, at.z + 0.35), shape: 'web', c: '#f8f8f4', a: 0.85, life: 1.5, size: [size * 0.7, size * 1.05], near: 0.45 }); bit({ at: V(at.x, at.y, at.z + 0.03), shape: 'web', c: '#f0f0ea', a: 0.8, life: 1.8, size: [size, size * 1.3], flat: 1 }); },
    dust(at, size = 1, n = 9, c = '#b8a88c') { for (let i = 0; i < some(n); i++) { const a = i / n * 2 * PI + rnd(0.5); bit({ at: V(at.x + cos(a) * 0.15 * size, at.y + sin(a) * 0.15 * size, at.z + 0.08), v: V(cos(a) * size * 1.1, sin(a) * size * 1.1, 0.35), drag: 3, life: rnd(0.7, 0.45), size: [0.12 * size, 0.36 * size], shape: 'puff', c, a: 0.6 }); } },
    /** the shout itself: rings from a mouth */
    shout(at, c = '#ffffff', size = 1) { for (let i = 0; i < 4; i++) after(i * 0.13, () => bit({ at, shape: 'ring', c, add: 0.4, a: 0.7, life: 0.5, size: [0.15, 1.8 * size], near: 0.3 })); shake = max(shake, 0.05 * size); },
    /** gone, or come: a puff that hides somebody */
    poof(at, el, size = 1) { const e = E(el ?? 'force'); for (let i = 0; i < some(14); i++) bit({ at: at.clone().add(out(0.22 * size)), v: out(0.7), drag: 2, life: rnd(0.7, 0.4), size: [0.3 * size, 0.55 * size], shape: 'puff', c: pick(e.c), a: 0.8, add: e.add * 0.5 }); spray(at, el ?? 'force', 14, 1.6, 0.14); },
    get shake() { return shake; },
    step(dt) {
      for (let i = later.length - 1; i >= 0; i--) if ((later[i][0] -= dt) <= 0) { const f = later[i][1]; later.splice(i, 1); f(); }
      for (let i = running.length - 1; i >= 0; i--) if (!running[i](dt)) running.splice(i, 1);
      shake = max(0, shake - dt * 0.35); glow.t = max(0, glow.t - dt); light.userData.base = glow.i * (glow.t / glow.d); light.visible = glow.t > 0;
      let n = 0; const keep = []; const pos = A.aPos.array, look = A.aLook.array, col = A.aCol.array, more = A.aMore.array;
      for (const p of P) { if (p.t > p.life && p.t > 0) continue; const u = min(1, p.t / p.life), k = p.drag ? Math.exp(-p.drag * dt) : 1; if (n < N) { pos.set([p.at.x, p.at.y, p.at.z], n * 3); const s = p.size[0] + (p.size[1] - p.size[0]) * (1 - (1 - u) ** 2); let turn = p.turn; if (p.along) turn = Math.atan2(p.v.z * 0.8 + p.v.y * 0.59, p.v.x) - PI / 2; look.set([s, turn, p.k, p.flat ? 1 : 0], n * 4); const fade = min(1, (p.fade ? p.t / p.fade : 1), (1 - u) * 2.4); col.set([...p.c, p.a * (p.life < 0.005 ? 1 : fade)], n * 4); more.set([p.add, p.wide, p.near, u], n * 4); n++; }
        p.t += Math.max(dt, 1e-4); p.at.addScaledVector(p.v, dt); p.v.multiplyScalar(k); p.v.z += p.g * dt; if (p.at.z < 0 && p.g < 0) { p.at.z = 0; p.v.multiplyScalar(0.3); } p.turn += p.spin * dt; keep.push(p); }
      P = keep; g.instanceCount = n; for (const k in A) A[k].needsUpdate = true; mesh.visible = n > 0; },
    light, later: after,
    dispose() { mesh.removeFromParent(); light.removeFromParent(); g.dispose(); mat.dispose(); },
  };
  const running = [];
  return api;
}
