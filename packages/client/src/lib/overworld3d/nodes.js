// Gathering nodes on the map (gameplay plan foundation, shared gather.ts places them): a small model per kind
// (a herb tuft with flowers, an ore rock with glinting crystals, a log pile, a salvage heap), a slow sparkle over
// each node that can be taken, and a ring under the one the party stands by (the interaction outline). A node
// taken and not grown back shows bare (stub, rubble) with no sparkle.
import * as THREE from 'three';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .8, metalness: 0, flatShading: true, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}) });
const box = (g, m, w, h, d, x, y, z, ry = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.rotation.y = ry; b.castShadow = true; g.add(b); return b; };

const FAM = {
  herb: { leaf: 0x4f8a3a, leaf2: 0x6aa848, bloom: 0xe8d8ff, spark: 0xb8ffb0 },
  ore: { rock: 0x7a746c, rock2: 0x5e5852, gem: 0x7ad8ff, spark: 0xbfefff },
  timber: { log: 0x7a5232, end: 0xd8b080, spark: 0xffe0a0 },
  salvage: { crate: 0x8a6a3a, sheet: 0x8a9098, rust: 0x9a5a2a, spark: 0xffd080 },
};

function model(kind, fam, taken, r) {
  const g = new THREE.Group();
  if (kind === 'herb') {
    const L = M(taken ? 0x7a7a50 : FAM.herb.leaf), L2 = M(taken ? 0x6a6a48 : FAM.herb.leaf2);
    for (let i = 0; i < (taken ? 3 : 7); i++) { const a = i * 2.4 + r() * .5, d = .04 + (i % 3) * .05, h = taken ? .03 : .08 + r() * .06; box(g, i % 2 ? L : L2, .06, h, .06, Math.cos(a) * d, 0, Math.sin(a) * d, a); }
    if (!taken) { const B = M(fam === 'eastern' ? 0xffd0e0 : FAM.herb.bloom, { emissive: 0x403050, ei: .5 }); for (let i = 0; i < 4; i++) { const a = i * 1.7; box(g, B, .035, .035, .035, Math.cos(a) * .09, .13 + (i % 2) * .03, Math.sin(a) * .09); } }
  } else if (kind === 'ore') {
    const R = M(FAM.ore.rock), R2 = M(FAM.ore.rock2);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.16, 0), R); rock.scale.set(1.2, .8, 1); rock.position.y = .08; rock.castShadow = true; g.add(rock);
    const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(.09, 0), R2); r2.position.set(.15, .04, .06); g.add(r2);
    if (!taken) { const G = M(fam === 'scrap' ? 0xd88a40 : FAM.ore.gem, { emissive: fam === 'scrap' ? 0x803a10 : 0x2a7aa0, ei: .9, rough: .3 });
      for (const [x, y, z, s] of [[.04, .2, -.02, .05], [-.08, .16, .06, .04], [.1, .14, .1, .035]]) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(s, 0), G); c.position.set(x, y, z); c.scale.y = 1.8; g.add(c); } }
  } else if (kind === 'timber') {
    const Lg = M(FAM.timber.log), E = M(FAM.timber.end);
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .1, 8), Lg); stump.position.set(.14, .05, .08); g.add(stump);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .01, 8), E); top.position.set(.14, .105, .08); g.add(top);
    if (!taken) for (const [y, z] of [[.04, -.05], [.04, .05], [.11, 0]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .3, 7), Lg); l.rotation.z = Math.PI / 2; l.position.set(-.04, y, z); l.castShadow = true; g.add(l);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(.044, 7), E); e.rotation.y = s * Math.PI / 2; e.position.set(-.04 + s * .151, y, z); g.add(e); } }
  } else {
    const Cr = M(fam === 'space' || fam === 'neon' ? 0x5a6470 : FAM.salvage.crate), S = M(FAM.salvage.sheet), Ru = M(FAM.salvage.rust);
    box(g, Ru, .26, .03, .18, 0, 0, 0, .3); box(g, S, .2, .02, .14, .02, .03, .02, -.4);
    if (!taken) { box(g, Cr, .14, .12, .12, -.06, .05, -.02, .2); box(g, S, .03, .16, .03, .1, .02, -.06); box(g, M(0xffc040, { emissive: 0x806010, ei: .6 }), .05, .02, .05, -.06, .17, -.02); }
  }
  return g;
}

export function buildNodes(W, nodes, cellToWorld, fam) {
  const group = new THREE.Group(); group.name = 'gather-nodes';
  const spark = new THREE.Group(); group.add(spark);
  const byId = new Map();
  const sparkMat = new THREE.SpriteMaterial({ color: 0xffffff, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending });
  { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(7, 2, 2, 12); x.fillRect(2, 7, 12, 2); x.fillRect(6, 6, 4, 4); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; sparkMat.map = t; }
  const ring = new THREE.Mesh(new THREE.RingGeometry(.34, .4, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .85, depthWrite: false }));
  ring.visible = false; group.add(ring);
  let seed = 1; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const draw = (n) => {
    const old = byId.get(n.id); if (old) { group.remove(old.obj); if (old.sp) spark.remove(old.sp); }
    const [x, z] = cellToWorld(n.at.x, n.at.y), y = W.heightAt(x, z) - .02;
    seed = (Number(n.id.slice(1)) || 1) % 2147483646 + 1;
    const obj = model(n.kind, fam, !!n.taken, r); obj.position.set(x, y, z); obj.rotation.y = r() * 6.28; obj.scale.setScalar(2.2); group.add(obj);
    let sp = null;
    if (!n.taken) { sp = new THREE.Sprite(sparkMat.clone()); sp.material.color.set(FAM[n.kind]?.spark ?? 0xffffff); sp.position.set(x, y + .55, z); sp.scale.setScalar(.16); sp.userData.ph = r() * 6.28; spark.add(sp); }
    byId.set(n.id, { n, obj, sp, x, y, z });
  };
  for (const n of nodes) draw(n);
  let active = null;
  return {
    group,
    set(list) { const keep = new Set(list.map((n) => n.id)); for (const [id, e] of byId) if (!keep.has(id)) { group.remove(e.obj); if (e.sp) spark.remove(e.sp); byId.delete(id); }
      for (const n of list) { const e = byId.get(n.id); if (!e || !!e.n.taken !== !!n.taken) draw(n); } },
    // the node the party stands by (within reach, in cells), not taken
    near(cx, cy, reach) { let best = null, bd = reach; for (const e of byId.values()) { if (e.n.taken) continue; const d = Math.hypot(e.n.at.x - cx, e.n.at.y - cy); if (d <= bd) { bd = d; best = e.n; } } return best; },
    list() { return [...byId.values()].map((e) => ({ id: e.n.id, at: e.n.at, taken: !!e.n.taken })); },
    setActive(id) { active = id ? byId.get(id) ?? null : null; ring.visible = !!active; if (active) ring.position.set(active.x, active.y + .05, active.z); },
    tick(t) {
      for (const e of byId.values()) if (e.sp) { const k = .5 + .5 * Math.sin(t * 2.2 + e.sp.userData.ph); e.sp.material.opacity = .25 + k * .75; e.sp.position.y = e.y + .5 + k * .08; e.sp.material.rotation = t * .6; }
      if (active) { const k = .5 + .5 * Math.sin(t * 4); ring.material.opacity = .45 + k * .45; ring.scale.setScalar(1 + k * .06); }
    },
  };
}
