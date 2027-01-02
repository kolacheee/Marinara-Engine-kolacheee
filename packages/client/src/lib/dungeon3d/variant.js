// Sub-settings in the dungeons (owner 2027-01-02: dungeons must support the new sub-settings, zombie, Wild West and such).
// A sub-setting's kit is drawn from its family's sets (a zombie city's sewer is the wasteland's sewer, a Wild West jail the
// 1920s one), then this layer changes its colours and light and adds what its condition leaves: ivy, moss and roots where
// the dead took the city, frost and icicles in a nuclear winter, standing water in a drowned world, cobwebs and cold light
// in a haunted place, red emergency light on a dead station.
import * as THREE from 'three';

/** Each sub-setting kit: the setting whose sets it is drawn from, and its layer (the kit's `variant`). */
export const SUB_KITS = {
  zombie_outbreak: ['post_apocalyptic', 'overgrown'],
  nuclear_winter: ['post_apocalyptic', 'frozen'],
  drowned_world: ['post_apocalyptic', 'flooded'],
  derelict_space: ['space_opera', 'derelict'],
  gothic_horror: ['high_fantasy', 'haunted'],
  small_town_horror: ['modern_day', 'haunted'],
  wild_west: ['the_1920s', 'western'],
  victorian: ['the_1920s', 'victorian'],
  norse_saga: ['high_fantasy', 'norse'],
  arabian_nights: ['high_fantasy', 'arabian'],
  pirate_isles: ['high_fantasy', 'pirate'],
  feudal_japan: ['wuxia_xianxia', 'japanese'],
  joseon_korea: ['wuxia_xianxia', 'korean'],
};
/** A kit the game made itself (no starter kit's id) is drawn from its art family's sets. */
export const FAMILY_SETTING = { fantasy: 'high_fantasy', wuxia: 'wuxia_xianxia', modern: 'modern_day', jazz_age: 'the_1920s', scifi: 'space_opera', wasteland: 'post_apocalyptic' };

/** The setting a scene draws from and its layer, from the game's kit id (and its variant, when the kit names one). */
export function subSetting(setting, variant) {
  const sub = SUB_KITS[setting];
  return sub ? { setting: sub[0], variant: variant || sub[1] } : { setting, variant: variant || null };
}

const OWN_SURFACES = {   // (textures are warm already: the tints take the red out, or the warm lamps and bloom turn them orange)
  western: { wall: 'm/wood_v', floor: 'm/board', wallTint: 0xc4c6c8, floorTint: 0xc8c6c2, cap: 0x3a3028 },
  victorian: { wall: 'm/brick_a', floor: 'm/setts', wallTint: 0x9c9a9a, floorTint: 0x9a9894, cap: 0x222020 },
  norse: { wall: 'm/wood_v', floor: 'm/dirt', wallTint: 0x9a9c9c, floorTint: 0xb4aca0, cap: 0x2c2620, stone: { wall: 'm/stone_big', wallTint: 0x98a4aa } },
  arabian: { wall: 'm/plaster_ochre', floor: 'm/pave', wallTint: 0xf2eadc, floorTint: 0xf0e0c8, cap: 0x7a6248 },
  japanese: { wall: 'm/plaster_white', floor: 'm/floor_wood', wallTint: 0xe8e2d6, floorTint: 0xb4b0a8, cap: 0x2a2420, stone: { wall: 'm/stone_smooth', floor: 'm/pave', wallTint: 0xb4b0a8, floorTint: 0xa8a49c } },
  korean: { wall: 'm/plaster_cream', floor: 'm/floor_wood', wallTint: 0xece4d4, floorTint: 0xb4aca0, cap: 0x3a3430, stone: { wall: 'm/stone_block', floor: 'm/pave', wallTint: 0xb8b4ac, floorTint: 0xa8a49c } },
  pirate: { wall: 'm/board', floor: 'm/floor_wood', wallTint: 0xb8bcc0, floorTint: 0xbcbcbc, cap: 0x302820 },
};

const mix = (a, b, t) => (a === undefined ? a : new THREE.Color(a).lerp(new THREE.Color(b), t).getHex());
const tint = (look, wall, floor, tw, tf = tw) => ({ ...look, wallTint: mix(look.wallTint ?? 0xffffff, wall, tw), floorTint: mix(look.floorTint ?? 0xffffff, floor, tf) });

/** A look's colours and light under a sub-setting's layer. */
export function variantLook(look, variant, tex, setId = '') {
  const stoneSet = /crypt|temple|catacomb/.test(setId);
  if (!variant) return look;
  // a built place of its own kind gets its own walls and floor, not the family's with a tint: plank walls in the Wild
  // West, soot-dark brick in a Victorian cellar, timber and turf in a Norse hall, plastered sandstone in an Arabian one, a
  // ship's boards in a pirate hold (caves and stations keep their rock and hull)
  const own0 = !look.cave && !look.station && !look.land && tex && OWN_SURFACES[variant], own = own0 && (own0.stone && stoneSet ? { ...own0, ...own0.stone } : own0);   /* a Norse barrow or temple is stone, its halls timber */
  if (own) look = { ...look, wall: () => tex(own.wall), floor: () => tex(own.floor), wallTint: own.wallTint, floorTint: own.floorTint, ...(own.cap ? { cap: own.cap } : {}) };
  const amb = (c, k = 1) => [c, look.amb?.[1] ?? 0x201a14, (look.amb?.[2] ?? 1) * k];
  switch (variant) {
    case 'overgrown': return { ...tint(look, 0x7e9468, 0x6e8058, .28, .32), amb: amb(mix(look.amb?.[0] ?? 0xa0a090, 0xa8c890, .4)), fog: 0x050905 };
    case 'frozen': return { ...tint(look, 0xdce8f4, 0xe8eef6, .45, .6), amb: amb(0xb4c8ec, 1.1), lamp: 0xd8ecff, fog: 0x0a1018, liquid: 0x9cc4dc, liquidGlow: 0 };
    case 'flooded': return { ...tint(look, 0x5a7068, 0x3a4c48, .3, .5), amb: amb(0x90b0b0, .95), fog: 0x040a0a, liquid: 0x2a4a44 };
    case 'haunted': return { ...tint(look, 0x8a8a9c, 0x7a7a88, .3), amb: amb(0x9aa0c8, .85), lamp: 0xb8d0ff, fog: 0x0a0a12 };
    case 'derelict': return { ...tint(look, 0x6a6a70, 0x5a5a60, .25), amb: amb(0x8a7070, .6), lamp: 0xff4030, strips: 0x602018, derelict: true };
    case 'western': return { ...(own ? look : tint(look, 0xc89a6a, 0xa07a50, .4)), amb: amb(0xc4c0b4), lamp: 0xffb878 };
    case 'victorian': return { ...(own ? look : tint(look, 0x8a5e4c, 0x5a4a40, .3)), amb: amb(0xb0a090, .9), lamp: 0xffd8a0, fog: 0x0a0806 };
    case 'norse': return { ...(own ? look : tint(look, 0x8a6a4a, 0x6a5a48, .35)), amb: amb(0xa8a49c), lamp: 0xffa860 };
    case 'arabian': return { ...(own ? look : tint(look, 0xe8c890, 0xd8b080, .4)), amb: amb(0xd0c8b8, 1.05), lamp: 0xffc080 };
    case 'pirate': return { ...(own ? look : tint(look, 0x7a5a3a, 0x6a5034, .3)), amb: amb(0xa0a890), liquid: 0x1a5a6a };
    case 'japanese': return { ...(own ? look : tint(look, 0xd8c8a8, 0x9a8468, .2)), lamp: 0xffd0a0 };
    case 'korean': return { ...(own ? look : tint(look, 0xe0d0b8, 0xa08a70, .2)), lamp: 0xffd0a0 };
    default: return look;
  }
}

/** A texture drawn once: a spider's web in a corner, frost over a floor. */
const drawn = {};
function canvasTex(key, size, draw) {
  if (drawn[key]) return drawn[key];
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (drawn[key] = t);
}
const webTex = () => canvasTex('web', 256, (g, n) => {   // a corner web: spokes from the corner, the spiral strung between them
  g.strokeStyle = 'rgba(240,242,250,.85)'; g.lineWidth = 1.6; const spokes = 7, R = n * .96;
  for (let i = 0; i <= spokes; i++) { const a = (i / spokes) * Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); g.stroke(); }
  g.lineWidth = 1.1;
  for (let r = n * .12; r < R; r += n * .085) { g.beginPath(); for (let i = 0; i <= spokes; i++) { const a = (i / spokes) * Math.PI / 2, rr = r * (1 + Math.sin(i * 2.3 + r) * .04), x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i) g.quadraticCurveTo(Math.cos(a - .1) * rr * .93, Math.sin(a - .1) * rr * .93, x, y); else g.moveTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(240,242,250,.5)'; g.beginPath(); g.moveTo(n * .6, n * .2); g.lineTo(n * .95, n * .9); g.stroke();   // a torn strand
});
const frostTex = () => canvasTex('frost', 256, (g, n) => {   // rime: a fine white crust, thicker in soft patches (value noise, tiling)
  const rnd = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
  const noise = (x, y, cells, k) => { const fx = x / n * cells, fy = y / n * cells, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, s = (t) => t * t * (3 - 2 * t);
    const at = (a, b) => rnd(((a % cells) + cells) % cells, ((b % cells) + cells) % cells, k);
    return (at(i, j) * (1 - s(u)) + at(i + 1, j) * s(u)) * (1 - s(v)) + (at(i, j + 1) * (1 - s(u)) + at(i + 1, j + 1) * s(u)) * s(v); };
  const img = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const patch = noise(x, y, 4, 1) * .65 + noise(x, y, 9, 2) * .35, grain = rnd(x, y, 3);
    const a = Math.max(0, Math.min(1, (patch - .32) * 1.6 + (grain - .5) * .35)); const i = (y * n + x) * 4;
    img.data[i] = 226; img.data[i + 1] = 234; img.data[i + 2] = 244; img.data[i + 3] = a * 200;
  }
  g.putImageData(img, 0, 0);
});

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .9, side: o.side ?? THREE.FrontSide, transparent: !!o.opacity, opacity: o.opacity ?? 1, depthWrite: !o.opacity, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.glow ?? 1 } : {}) });

const floorBox = (map, floor) => { let x0 = map.width, y0 = map.height, x1 = 0, y1 = 0; for (let y = 0; y < map.height; y++) for (let x = 0; x < map.width; x++) if (floor(x, y)) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1); } return x1 > x0 ? [x0, y0, x1, y1] : null; };

/**
 * What a sub-setting's condition leaves in a level. `hangers` are groups on a wall's face, by the wall's row, for the
 * scene to hide where it cuts that wall down in front of the party.
 */
export function dressVariant(ctx) {
  const { scene, map, G, solid, P, hash, addLight, variant, wh, today, inset = 0 } = ctx, MW = map.width, MH = map.height, hangers = [];
  if (!variant) return { hangers };
  const floor = (x, y) => G(x, y) === 'floor';
  const faceWall = (x, y) => floor(x, y) && solid(x, y - 1);   // a wall north of this cell, its face toward the camera
  const add = (o, x, y) => { o.position.x += x; o.position.z += y; scene.add(o); return o; };
  const hang = (g, x, y) => { g.position.set(x, 0, y + inset); scene.add(g); hangers.push({ g, wy: y - 1 }); };
  /* a cove's or mine's own pieces where the party comes in, so the first view already shows whose place it is (the sample panel: pirate cove props were never seen at arrival) */
  const used = new Set(), byEntry = (pieces) => { const e = map.entrance; if (!e) return 0; const spots = [];
    for (let y = Math.max(1, e.y - 5); y <= Math.min(MH - 2, e.y + 5); y++) for (let x = Math.max(1, e.x - 5); x <= Math.min(MW - 2, e.x + 5); x++) { const d = Math.abs(x - e.x) + Math.abs(y - e.y); if (d < 2 || d > 6 || !floor(x, y) || P(x, y) >= 0 || !(solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1))) continue; spots.push({ x, y, d: d + hash(x, y, 990) * 2 }); }
    spots.sort((a, b) => a.d - b.d); let n = 0; for (const c of spots) { if (n >= 3) break; if ([...used].some((k) => Math.abs((k % MW) - c.x) + Math.abs(Math.floor(k / MW) - c.y) < 2)) continue; const g = new THREE.Group(); pieces[n % pieces.length](g, c.x, c.y); g.position.set(.5, 0, .5); g.rotation.y = Math.floor(hash(c.x, c.y, 991) * 4) * Math.PI / 2; g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); add(g, c.x, c.y); used.add(c.y * MW + c.x); n++; } return n; };
  if (variant === 'overgrown') {
    const moss = mat(0x34462a, { rough: 1, opacity: .6 }), leaf = mat(0x3e5a2a, { side: THREE.DoubleSide }), leaf2 = mat(0x56743a, { side: THREE.DoubleSide }), root = mat(0x4a3a28);
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      if (!floor(x, y)) continue;
      const nearWall = solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1);
      if (hash(x, y, 201) < (nearWall ? .4 : .1)) {   // moss and grass through the cracks
        const m = new THREE.Mesh(new THREE.CircleGeometry(.2 + hash(x, y, 202) * .2, 6), moss); m.rotation.x = -Math.PI / 2; m.rotation.z = hash(x, y, 205) * 3; m.scale.set(1.5, .6 + hash(x, y, 206) * .5, 1); m.position.set(.2 + hash(x, y, 203) * .6, .012, .2 + hash(x, y, 204) * .6); m.receiveShadow = true; add(m, x, y);
        if (P(x, y) < 0 && nearWall) for (let k = 0; k < 4; k++) { const t = new THREE.Mesh(new THREE.PlaneGeometry(.16, .14 + hash(x, y, 210 + k) * .14), k % 2 ? leaf : leaf2); t.position.set(.25 + hash(x + k, y, 211) * .5, .08, .25 + hash(x, y + k, 212) * .5); t.rotation.y = hash(x, y, 213 + k) * Math.PI; add(t, x, y); }
      }
      if (faceWall(x, y) && hash(x, y, 220) < .5) {   // ivy down the wall's face
        const g = new THREE.Group(), n = 2 + Math.floor(hash(x, y, 221) * 3), lg = new THREE.PlaneGeometry(.13, .11);
        for (let k = 0; k < n; k++) {   // each strand a run of leaves from the wall top down, thinning out
          const len = .6 + hash(x, y, 222 + k) * (wh - .5), sx = .12 + hash(x, y, 224 + k) * .76;
          for (let t = 0; t < len; t += .07) { const v = new THREE.Mesh(lg, hash(k, t * 100, x + y) < .5 ? leaf : leaf2); v.position.set(sx + Math.sin(t * 5 + k) * .06 + (hash(x + k, t * 50, 7) - .5) * .1, wh - .04 - t, .06 + hash(k, t * 90, 3) * .03); v.rotation.z = (hash(x, t * 70, k) - .5) * 1.4; v.scale.setScalar(1 - t / len * .45); g.add(v); }
        }
        hang(g, x, y);
      }
      if (faceWall(x, y) && hash(x, y, 230) < .12 && P(x, y) < 0) {   // a root out of the wall foot
        const r = new THREE.Mesh(new THREE.CylinderGeometry(.03, .06, .7, 5), root); r.rotation.set(Math.PI / 2.6, 0, (hash(x, y, 231) - .5)); r.position.set(.5, .06, .3); add(r, x, y);
      }
    }
  } else if (variant === 'frozen') {
    const rime = frostTex(), box = floorBox(map, floor);
    if (rime && box) { rime.wrapS = rime.wrapT = THREE.RepeatWrapping; rime.repeat.set((box[2] - box[0]) / 3, (box[3] - box[1]) / 3);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(box[2] - box[0], box[3] - box[1]), new THREE.MeshStandardMaterial({ map: rime, transparent: true, depthWrite: false, roughness: .5 })); f.rotation.x = -Math.PI / 2; f.position.set((box[0] + box[2]) / 2, .013, (box[1] + box[3]) / 2); f.renderOrder = 1; f.userData.noShadow = true; scene.add(f); }
    const snow = mat(0xc4ceda, { rough: .9 }), ice = mat(0xe4f2fc, { rough: .1, opacity: .9, emissive: 0x3a5a78, glow: .4 });
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      if (!floor(x, y)) continue;
      const nearWall = solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1);
      if (nearWall && P(x, y) < 0 && hash(x, y, 303) < .22) {   // snow blown in against the wall
        const d = new THREE.Mesh(new THREE.SphereGeometry(.35, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), snow); d.scale.set(1.2, .3 + hash(x, y, 304) * .25, .8);
        d.position.set(solid(x - 1, y) ? .25 : solid(x + 1, y) ? .75 : .5, 0, solid(x, y - 1) ? .25 : .75); d.receiveShadow = true; add(d, x, y);
      }
      if (faceWall(x, y) && hash(x, y, 310) < .55) {   // icicles along the top of the wall's face
        const g = new THREE.Group();
        for (let k = 0; k < 7; k++) { if (hash(x, y, 311 + k) < .25) continue; const len = .18 + hash(x, k, 312) * .55, c = new THREE.Mesh(new THREE.ConeGeometry(.045 + hash(k, y, 313) * .03, len, 5), ice); c.rotation.x = Math.PI; c.position.set(.07 + k * .145, wh - len / 2 - .02, .08); g.add(c); }
        hang(g, x, y);
      }
    }
  } else if (variant === 'flooded') {
    // standing water over every floor, a hand deep: one sheet under the walls, the props standing in it
    let x0 = MW, y0 = MH, x1 = 0, y1 = 0;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (floor(x, y)) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1); }
    if (x1 > x0) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), new THREE.MeshStandardMaterial({ color: 0x34605a, roughness: .05, metalness: .5, transparent: true, opacity: .72, depthWrite: false }));
      w.rotation.x = -Math.PI / 2; w.position.set((x0 + x1) / 2, .16, (y0 + y1) / 2); w.renderOrder = 2; w.userData.noShadow = true; scene.add(w);
      const scum = mat(0x4a5a3a, { rough: 1, opacity: .8 }), plank = mat(0x5a4632);
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
        if (!floor(x, y) || P(x, y) >= 0) continue;
        if (hash(x, y, 401) < .1) { const s = new THREE.Mesh(new THREE.CircleGeometry(.2 + hash(x, y, 402) * .25, 7), scum); s.rotation.x = -Math.PI / 2; s.position.set(.5, .165, .5); add(s, x, y); }
        else if (hash(x, y, 403) < .03) { const p = new THREE.Mesh(new THREE.BoxGeometry(.7, .04, .14), plank); p.rotation.y = hash(x, y, 404) * Math.PI; p.position.set(.5, .17, .5); add(p, x, y); }
        if (faceWall(x, y) && hash(x, y, 410) < .8) {   // the tide line on the wall
          const g = new THREE.Group(), l = new THREE.Mesh(new THREE.PlaneGeometry(1, .22), mat(0x2e3a30, { opacity: .55 })); l.position.set(.5, .36, .015); g.add(l); hang(g, x, y);
        }
      }
    }
  } else if (variant === 'haunted') {
    const blood = mat(0x6e1410, { rough: .9, opacity: .9 }), scratch = mat(0x1a1410, { opacity: .7 });
    const webT = webTex(), web = new THREE.MeshBasicMaterial({ map: webT, color: 0xdfe2ee, transparent: true, opacity: .8, side: THREE.DoubleSide, depthWrite: false }), webGeo = new THREE.PlaneGeometry(.9, .9).translate(.45, -.45, 0),   /* the web's corner (the texture's top left) at the origin */ wax = mat(0xe8e0d0), flame = mat(0x9ac4ff, { emissive: 0x7aa8ff, glow: 2 });
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      if (!floor(x, y)) continue;
      if (faceWall(x, y) && (solid(x - 1, y) || solid(x + 1, y)) && hash(x, y, 501) < .75) {   // webs across the corners
        const g = new THREE.Group(), left = solid(x - 1, y), m = new THREE.Mesh(webGeo, web);
        // the web strung across the corner, its corner up in the angle of the two walls
        m.rotation.y = left ? -Math.PI / 4 : -Math.PI * .75; m.position.set(left ? .03 : .97, wh - .03, .05); m.scale.setScalar(.8 + hash(x, y, 502) * .6); g.add(m);
        if (hash(x, y, 503) < .5) { const low = m.clone(); low.position.y = .9 + hash(x, y, 504) * .5; low.scale.setScalar(.6); g.add(low); }   // and lower, where a chair or a crate meets the wall
        hang(g, x, y);
      }
      if (P(x, y) < 0 && hash(x, y, 510) < .025) {   // a candle burning cold
        const c = new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .16, 6), wax); c.position.set(.5, .08, .5); add(c, x, y);
        const f = new THREE.Mesh(new THREE.SphereGeometry(.025, 6, 4), flame); f.scale.y = 1.8; f.position.set(.5, .2, .5); f.userData.noShadow = true; add(f, x, y);
        addLight?.(x + .5, .5, y + .5, .8, 3, 0x8ab4ff, 1);
      }
      if (!today) continue;
      // small-town horror (a haunted place of today): old blood smeared on the walls and pooled on the floor, scratch marks,
      // and one dropped flashlight still burning near the way in (the sub-settings sample: the horror read faint)
      if (faceWall(x, y) && hash(x, y, 520) < .18) {
        const g = new THREE.Group(), cx = .25 + hash(x, y, 523) * .5, cy = .85 + hash(x, y, 524) * .45, tilt = (hash(x, y, 525) - .5) * .5, dot = new THREE.CircleGeometry(1, 12); /* a smear is a swipe of blotches, not a board */
        for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(dot, blood), t = k / 5 - .5; b.scale.set(.05 + hash(x, k, 521) * .09, .04 + hash(k, y, 522) * .07, 1); b.position.set(cx + t * .5, cy + t * tilt + (hash(x + k, y, 528) - .5) * .08, .016 + k * .0005); g.add(b); }
        for (let k = 0; k < 3; k++) { if (hash(x, k, 529) < .3) continue; const d = new THREE.Mesh(new THREE.PlaneGeometry(.018, .15 + hash(x, k, 526) * .35), blood); d.position.set(cx - .15 + k * .14 + hash(k, y, 531) * .05, cy - .12 - hash(k, y, 527) * .2, .019); g.add(d); }
        hang(g, x, y);
      } else if (faceWall(x, y) && hash(x, y, 530) < .05) {
        const g = new THREE.Group(); for (let k = 0; k < 4; k++) { const sc = new THREE.Mesh(new THREE.PlaneGeometry(.02, .55), scratch); sc.position.set(.35 + k * .08, 1.1 - k * .03, .016); sc.rotation.z = .25; g.add(sc); } hang(g, x, y);
      }
      if (P(x, y) < 0 && hash(x, y, 540) < .06) { const dot = new THREE.CircleGeometry(1, 12), px = .3 + hash(x, y, 543) * .4, pz = .3 + hash(x, y, 544) * .4; for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(dot, blood); b.rotation.x = -Math.PI / 2; const r = (k ? .05 : .14) + hash(x, y, 541 + k) * (k ? .08 : .12); b.scale.set(r, r * (.6 + hash(y, x, 542 + k) * .5), 1); b.position.set(px + (k ? (hash(x, k, 545) - .5) * .45 : 0), .012 + k * .0005, pz + (k ? (hash(k, y, 546) - .5) * .35 : 0)); add(b, x, y); } }
    }
    const e = map.entrance;
    if (today && e) for (let d = 2; d < 6; d++) { const x = e.x + (d % 2 ? d : -d + 3), y = e.y + 1; if (!floor(x, y) || P(x, y) >= 0) continue;
      const g = new THREE.Group(), body = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .26, 8), mat(0x1a1a1c)); body.rotation.z = Math.PI / 2; body.position.y = .04; g.add(body); const lens = new THREE.Mesh(new THREE.CylinderGeometry(.05, .04, .05, 10), mat(0xfff4d0, { emissive: 0xfff0c0, glow: 2 })); lens.rotation.z = Math.PI / 2; lens.position.set(.15, .04, 0); g.add(lens);
      g.position.set(.5, 0, .5); g.rotation.y = hash(x, y, 550) * Math.PI * 2; add(g, x, y); addLight?.(x + .5 + Math.cos(g.rotation.y) * .6, .2, y + .5 - Math.sin(g.rotation.y) * .6, 1.4, 4, 0xfff0d0, 1); break; }
  } else if (variant === 'western' && (ctx.cave || /^cave_/.test(map.set || ''))) {
    // a Wild West cave is a worked mine: ore carts, lantern posts, stacked pit props and crates of blasting powder
    const wood = mat(0x6a4a2e), dark = mat(0x3a2818), iron = mat(0x3a3a3c, { rough: .6 }), ore = mat(0x8a6a50), red = mat(0x8a2a20), glass = mat(0xffd8a0, { emissive: 0xffb060, glow: 1.5 });
    const pieces = [
      (g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.7, .34, .46), iron); b.position.y = .32; g.add(b); const o = new THREE.Mesh(new THREE.DodecahedronGeometry(.2, 0), ore); o.position.y = .5; o.scale.set(1.4, .6, 1); g.add(o);   // an ore cart
        for (const [wx, wz] of [[-.24, -.24], [.24, -.24], [-.24, .24], [.24, .24]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .05, 10), dark); w.rotation.x = Math.PI / 2; w.position.set(wx, .1, wz); g.add(w); } },
      (g, x, y) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.5, .1), wood); p.position.y = .75; g.add(p); const arm = new THREE.Mesh(new THREE.BoxGeometry(.3, .06, .06), wood); arm.position.set(.12, 1.42, 0); g.add(arm);   // a lantern post
        const l = new THREE.Mesh(new THREE.BoxGeometry(.1, .14, .1), glass); l.position.set(.24, 1.3, 0); g.add(l); addLight?.(x + .74, 1.3, y + .5, 1.2, 4, 0xffb060, 1); },
      (g) => { for (let k = 0; k < 5; k++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .9, 6), wood); t.rotation.z = Math.PI / 2; t.position.set(0, .06 + Math.floor(k / 3) * .11, -.13 + (k % 3) * .13 + (k >= 3 ? .06 : 0)); g.add(t); } },   // stacked pit props
      (g) => { const c = new THREE.Mesh(new THREE.BoxGeometry(.46, .3, .34), wood); c.position.y = .15; g.add(c); const band = new THREE.Mesh(new THREE.BoxGeometry(.48, .07, .36), red); band.position.y = .22; g.add(band); },   // blasting powder
    ];
    let n = byEntry(pieces);
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) {
      if (!floor(x, y) || P(x, y) >= 0 || used.has(y * MW + x) || hash(x, y, 701) > .06) continue;
      if (!(solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1))) continue;   // against a wall, out of the way
      const g = new THREE.Group(); pieces[n++ % pieces.length](g, x, y); g.position.set(.5, 0, .5); g.rotation.y = Math.floor(hash(x, y, 702) * 4) * Math.PI / 2;
      g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); add(g, x, y);
    }
  } else if (variant === 'pirate' && (ctx.cave || /^cave_/.test(map.set || ''))) {
    // a pirate's cove: a rowboat drawn up by the water, kegs and crates of the haul, a lantern, coils of rope
    const wood = mat(0x6a4a30), dark = mat(0x3a2a1c), hoop = mat(0x3a3a3c, { rough: .6 }), rope = mat(0xa08a60), glass = mat(0xffd8a0, { emissive: 0xffb060, glow: 1.5 });
    const keg = (g, px, pz) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .4, 10), wood); k.position.set(px, .2, pz); g.add(k); for (const h of [.08, .32]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.172, .014, 4, 14), hoop); r.rotation.x = Math.PI / 2; r.position.set(px, h, pz); g.add(r); } };
    const pieces = [
      (g) => { keg(g, -.18, 0); keg(g, .18, 0); keg(g, 0, .3); },
      (g) => { const c = new THREE.Mesh(new THREE.BoxGeometry(.5, .36, .4), wood); c.position.y = .18; g.add(c); const c2 = new THREE.Mesh(new THREE.BoxGeometry(.36, .28, .3), dark); c2.position.set(.05, .5, 0); c2.rotation.y = .3; g.add(c2); },
      (g, x, y) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.2, .08), dark); p.position.y = .6; g.add(p); const l = new THREE.Mesh(new THREE.BoxGeometry(.11, .15, .11), glass); l.position.set(0, 1.28, 0); g.add(l); addLight?.(x + .5, 1.3, y + .5, 1.2, 4, 0xffb060, 1); },
      (g) => { for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.16 - k * .04, .03, 5, 14), rope); r.rotation.x = -Math.PI / 2; r.position.y = .03 + k * .05; g.add(r); } },
    ];
    let n = byEntry(pieces), boat = false;
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) {
      if (!floor(x, y) || P(x, y) >= 0 || used.has(y * MW + x)) continue;
      const byWater = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => G(x + dx, y + dy) === 'liquid');
      if (!boat && byWater && hash(x, y, 801) < .5) {   // the rowboat, drawn up with its bow to the water
        boat = true; const g = new THREE.Group(), hull = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 1.3, 10, 1, false, 0, Math.PI), wood); hull.rotation.set(0, 0, Math.PI / 2); hull.rotation.x = Math.PI; hull.position.y = .3; hull.scale.set(1, 1, .8); g.add(hull);
        const seat = new THREE.Mesh(new THREE.BoxGeometry(.08, .04, .48), dark); seat.position.y = .22; g.add(seat); g.rotation.y = byWater[0] ? 0 : Math.PI / 2; g.position.set(.5, 0, .5); add(g, x, y); continue;
      }
      if (hash(x, y, 802) > .07 || !(solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1))) continue;
      const g = new THREE.Group(); pieces[n++ % pieces.length](g, x, y); g.position.set(.5, 0, .5); g.rotation.y = hash(x, y, 803) * Math.PI;
      g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); add(g, x, y);
    }
  } else if (variant === 'derelict') {
    const cable = mat(0x1a1a1c), red = mat(0x601010, { emissive: 0xff2010, glow: 1.6 });
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      if (!faceWall(x, y)) continue;
      if (hash(x, y, 601) < .07) {   // an emergency lamp, still lit
        const g = new THREE.Group(), l = new THREE.Mesh(new THREE.BoxGeometry(.22, .1, .06), red); l.position.set(.5, wh - .35, .04); g.add(l); hang(g, x, y); addLight?.(x + .5, wh - .45, y + .3, 1.2, 4, 0xff3020, 1);
      } else if (hash(x, y, 602) < .12) {   // cables hanging out of the ceiling panel
        const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const len = .4 + hash(x, k, 603) * .7, c = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, len, 4), cable); c.position.set(.3 + k * .18, wh - len / 2, .06 + k * .02); c.rotation.z = (hash(x, y, 604 + k) - .5) * .4; g.add(c); } hang(g, x, y);
      }
    }
  }
  return { hangers };
}
