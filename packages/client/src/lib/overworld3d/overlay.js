// Map overlay: place names (HTML plates projected from 3D, sized by rank, region names when zoomed out) and the party
// marker (a standard with a pennant, a turning crystal and a pulsing ground ring). labels: false hides names,
// party [x, y] puts the party on a map cell (default: the start place's settlement, on its square).
import * as THREE from 'three';
import { creatureFacingToward, CREATURE_FACINGS } from '@marinara-engine/shared';
import { standIn } from '../hd2d/folk3d/stand-in.js';
import { follower, splitPet } from '../hd2d/folk3d/pet.js';
import { WORKING } from '../hd2d/folk3d/work.js';
import { upright } from '../hd2d/party-figures.js';
import { styleOf } from './styles.js';

const FONTS = { medieval: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif", eastern: "'Palatino Linotype', Palatino, Georgia, serif",
  scrap: "'Trebuchet MS', 'DejaVu Sans Condensed', sans-serif", modern: "'Helvetica Neue', Arial, 'DejaVu Sans', sans-serif",
  neon: "'Trebuchet MS', 'DejaVu Sans', sans-serif", space: "'Trebuchet MS', 'DejaVu Sans', sans-serif" };
const PLATE = { medieval: ['#f3e6c4', 'rgba(38,26,14,.72)', '#c8a25a'], eastern: ['#f6ecd6', 'rgba(70,18,14,.72)', '#d0a040'],
  scrap: ['#efe2c8', 'rgba(40,32,24,.75)', '#b07a3a'], modern: ['#ffffff', 'rgba(24,34,48,.72)', '#6a90c0'],
  neon: ['#d8fbff', 'rgba(16,8,32,.75)', '#ff3ad0'], space: ['#e0f0ff', 'rgba(8,12,30,.72)', '#6ac8ff'] };

// prototype worlds made without a naming pass carry stand-ins ("town 4", "settlement 10"): give those a name in the setting's
// manner (never in a game: its names are the ones the Engine shows everywhere else)
const SYL = {
  medieval: [['Ash', 'Bram', 'Cold', 'Dun', 'Eld', 'Fen', 'Gal', 'Hart', 'Kel', 'Lang', 'Mor', 'Nor', 'Oak', 'Red', 'Stan', 'Thorn', 'Wick', 'Wold'], ['by', 'ford', 'ham', 'ley', 'mere', 'stead', 'ton', 'well', 'wick', 'bury', 'dale', 'gate']],
  eastern: [['Bai', 'Chang', 'Dong', 'Feng', 'Gu', 'Hua', 'Jin', 'Lan', 'Long', 'Mei', 'Nan', 'Qing', 'Shan', 'Tai', 'Wu', 'Xi', 'Yun', 'Zhu'], ['an', 'cheng', 'du', 'he', 'kou', 'ling', 'men', 'ning', 'ping', 'shan', 'tang', 'zhou']],
  scrap: [['Rust', 'Dust', 'Ash', 'Bone', 'Tin', 'Grit', 'Salt', 'Burn', 'Scrap', 'Dry', 'Cinder', 'Slag'], [' Hollow', ' Yard', ' Flats', ' Camp', ' Wells', ' Gulch', ' Pit', ' Crossing', ' Hold', ' Row']],
  modern: [['Ash', 'Brook', 'Cedar', 'Elm', 'Fair', 'Glen', 'High', 'Lake', 'Maple', 'North', 'Oak', 'River', 'Spring', 'West'], ['field', 'ton', 'view', 'wood', 'dale', ' Park', ' Heights', ' Falls', 'ville', ' Point']],
  neon: [['Neo', 'Kowl', 'Vex', 'Arc', 'Hex', 'Zen', 'Grid', 'Lumen', 'Shin', 'Volt', 'Iso', 'Kai'], ['-9', ' Sprawl', ' Stack', ' Block', 'city', ' Ward', ' Arcade', ' Sector', 'port', ' Zero']],
  space: [['Ter', 'Vel', 'Kor', 'Ast', 'Hel', 'Nyx', 'Ori', 'Sol', 'Tau', 'Vega', 'Zan', 'Cyr'], ['ia', 'on', 'ara', 'is', 'us', ' Prime', ' Station', ' Reach', ' IV', ' Deep', 'ex', ' Gate']],
};
/** A small ship for a party at sea: a planked hull, a deck and one sail (a cabin instead, where engines are known). */
function sailboat(engine) {
  const o = new THREE.Group(), m = (c, more) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...more }), add = (geo, mat, x, y, z) => { const k = new THREE.Mesh(geo, mat); k.position.set(x, y, z); k.castShadow = true; o.add(k); return k; };
  const plan = (k) => { const s = new THREE.Shape(); s.moveTo(-.62 * k, -.2 * k); s.lineTo(.3 * k, -.22 * k); s.quadraticCurveTo(.62 * k, -.14 * k, .8 * k, 0); s.quadraticCurveTo(.62 * k, .14 * k, .3 * k, .22 * k); s.lineTo(-.62 * k, .2 * k); s.closePath(); return s; };
  const hull = add(new THREE.ExtrudeGeometry(plan(1), { depth: .26, bevelEnabled: false }), m(engine ? 0xd8dce0 : 0x6a4426), 0, -.06, 0); hull.rotation.x = -Math.PI / 2;
  const deck = add(new THREE.ShapeGeometry(plan(.9)), m(0xb08a58), 0, .21, 0); deck.rotation.x = -Math.PI / 2;
  if (engine) { add(new THREE.BoxGeometry(.38, .24, .26), m(0xf0f2f4), -.12, .33, 0); add(new THREE.BoxGeometry(.05, .1, .24), m(0x2a4a60, { metalness: .4, roughness: .3 }), .08, .37, 0); return o; }
  add(new THREE.BoxGeometry(.24, .12, .34), m(0x5a3a20), -.46, .26, 0);
  add(new THREE.CylinderGeometry(.018, .024, 1.25, 6), m(0x4a3018), .08, .82, 0);
  const sail = add(new THREE.PlaneGeometry(.62, .74, 6, 1), m(0xefe6d0, { side: THREE.DoubleSide }), .12, .92, 0), a = sail.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, .12 * (1 - (a.getX(i) / .31) ** 2)); sail.geometry.computeVertexNormals(); sail.rotation.y = Math.PI / 2 - .35;
  return o;
}

export function nameOf(name, id, fam) {
  if (!/^(town|settlement|village|city|world or station|station|place)\s*\d+$/i.test(String(name).trim())) return name;
  const [a, b] = SYL[fam] || SYL.medieval; let h = 2166136261; for (const c of String(id) + name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return a[h % a.length] + b[(h >>> 8) % b.length];
}

export function build(W, { scene, P, host, labels: show = true, party = null, partySheet = null, game = false, space }) {
  const fam = space ? 'space' : styleOf(W.data.family), [ink, bg, edge] = PLATE[fam] || PLATE.medieval, font = FONTS[fam] || FONTS.medieval;
  const root = document.createElement('div');
  root.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;';
  host.appendChild(root);
  const css = document.createElement('style');
  css.textContent = `.owl{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-family:${font};color:${ink};background:${bg};
    border:1px solid ${edge};border-radius:2px;padding:1px 7px 2px;letter-spacing:.04em;text-shadow:0 1px 0 rgba(0,0,0,.6);box-shadow:0 2px 6px rgba(0,0,0,.35)}
    .owl.r3,.owl.r4{font-variant:small-caps;letter-spacing:.08em}
    .owl.q{border-color:#ffd27a}.owl.q::before{content:'★ ';color:#ffd27a}
    .owl .n{display:block;font-size:11px;font-variant:normal;font-weight:400;letter-spacing:.02em;text-align:center;color:#ff9a7a}
    .owl .t{position:absolute;left:50%;bottom:-5px;width:0;height:0;border:4px solid transparent;border-top-color:${edge};border-bottom:0;transform:translateX(-50%)}
    .owg{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font-family:${font};font-style:italic;color:${ink};opacity:.82;
    letter-spacing:.32em;text-transform:uppercase;text-shadow:0 0 6px rgba(0,0,0,.85),0 1px 2px rgba(0,0,0,.9)}`;
  root.appendChild(css);
  const labels = [], covers = [];
  if (show) {
    const pts = space ? W.data.places.filter((p) => !p.site && p.depth === Math.max(...W.data.places.filter((q) => !q.site).map((q) => q.depth)))
      .map((p) => { const [x, z] = W.cellPos(p.at.x, p.at.y); return { name: p.name, id: p.id, x, y: 2.6, z, rank: p.rank ?? 1 }; })
      : (W.settlements || []).filter((s) => s.plan?.M).map((s) => ({ name: s.name, id: s.id, x: s.plan.M[0], y: s.ground + 2.6 + Math.min(4, s.rank) * .2, z: s.plan.M[1], rank: Math.min(4, s.rank) }));
    // a dungeon the story told of is on the map to be found: its name stands over it, as a town's does (Sonnet fantasy
    // playtest, 2026-12-25: it was in the list of places and nobody could tell where on the map)
    for (const p of W.data.places.filter((q) => q.words)) {
      const own = [...(W.sites || []).map((s) => ({ id: s.p.id, x: s.x, z: s.z })), ...(W.caves || [])].find((s) => s.id === p.id), [x, z] = own ? [own.x, own.z] : W.cellPos(p.at.x, p.at.y);
      pts.push({ name: p.name, id: p.id, x, y: Math.max(0, W.heightAt?.(x, z) ?? 0) + 2.6, z, rank: 2 });
    }
    // (a map of a few places names them all from any height: a hamlet its maker added had no name over it)
    const few = pts.length <= 24;
    for (const p of pts) {
      const el = document.createElement('div'); el.className = 'owl r' + p.rank; el.textContent = (game ? p.name : nameOf(p.name, p.id, fam));
      el.style.fontSize = [11, 12, 13, 15, 17][p.rank] + 'px'; if (p.rank >= 3) el.style.fontWeight = '600';
      const t = document.createElement('span'); t.className = 't'; el.appendChild(t); root.appendChild(el);
      labels.push({ el, id: p.id, rank: p.rank, name: p.name.toLowerCase(), v: new THREE.Vector3(p.x, p.y, p.z), min: [0, 0, 0, 0, 0][p.rank], max: few ? 999 : [26, 40, 70, 999, 999][p.rank] });
    }
    // regions (provinces / sectors): wide names, only from far out
    const depthOf = (l) => W.data.places.filter((p) => p.layer === l)[0]?.depth;
    const regLayer = W.data.places.some((p) => p.depth === 1 && !p.site) ? 1 : -1;
    // a region named like its one town (Tokyo in Tokyo) needs no second plate over it
    const towns = new Set(pts.map((p) => p.name.toLowerCase()));
    for (const p of W.data.places.filter((q) => q.depth === regLayer && !q.site && !towns.has(q.name.toLowerCase()))) {
      const [x, z] = W.cellPos(p.at.x, p.at.y), el = document.createElement('div'); el.className = 'owg'; el.textContent = (game ? p.name : nameOf(p.name, p.id, fam)); el.style.fontSize = '20px'; root.appendChild(el);
      labels.push({ el, v: new THREE.Vector3(x, Math.max(0, W.heightAt?.(x, z) ?? 0) + 2, z), min: 34, max: 999, region: true });
    }
    void depthOf;
  }

  // ---- party marker
  const g = new THREE.Group(), standard = new THREE.Group(); g.add(standard);
  let px, pz;
  if (party) [px, pz] = W.cellPos(party[0], party[1]);
  else {
    const st = W.data.places.find((p) => p.id === W.data.startId), s = (W.settlements || []).find((q) => q.id === st?.id) || (W.settlements || [])[0];
    if (s?.plan) [px, pz] = s.plan.M;   // in a town the party stands on its square
    else if (st) [px, pz] = W.cellPos(st.at.x, st.at.y);
  }
  let marker = null;
  if (px !== undefined) {
    const gy = space ? 4.9 : Math.max(W.heightAt(px, pz), 0);   // in space it hangs above the world's globe
    const gold = new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffb040, emissiveIntensity: 1.4, roughness: .35, metalness: .3 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: .9 });
    const cloth = new THREE.MeshStandardMaterial({ color: fam === 'neon' ? 0x30e0ff : fam === 'modern' ? 0x2a6ae0 : 0xc0302a, roughness: .8, side: THREE.DoubleSide,
      emissive: fam === 'neon' ? 0x108090 : 0x000000 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, 1.1, 6), wood); pole.position.y = .55; pole.castShadow = true;
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(.42, .26, 4, 1), cloth); flag.position.set(.22, .94, 0); flag.castShadow = true;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.13, 0), gold); gem.scale.y = 1.5; gem.position.y = 1.45; const gy0 = 1.45;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.32, .4, 32), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .8, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = .03;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, .06, 8), new THREE.MeshStandardMaterial({ color: 0x7a7066, roughness: .9 })); base.position.y = .03;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1.3, 6), new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: .55, depthWrite: false })); beam.position.y = .65;
    if (space) standard.add(gem); else { if (party || game) standard.add(pole, flag, base); else standard.add(beam); standard.add(gem, ring); } g.position.set(px, gy, pz); g.scale.setScalar(1.4); scene.add(g);
    marker = { flag, gem, ring, base: flag.geometry.attributes.position.array.slice() };
  }

  // The provider supplies an already validated sheet. Keep the standard visible until the texture loads.
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, alphaTest: .5 }));
  sprite.center.set(.5, 0); sprite.scale.set(.8, 1.6, 1); sprite.visible = false; g.add(sprite);
  let png = null, texture = null, body = null, pet = null, lead = null, helper = null, helping = null, disposed = false, facing = 'down', step = 0, lastTick = null;
  const lastParty = g.position.clone();
  // Between worlds the party is its ship, never a person adrift among the stars (space playtest, 2027-01-01).
  const vessel = space && marker ? W.partyShip?.() : null; if (vessel) { vessel.position.y = .55; standard.add(vessel); }
  // Out on the water the party is aboard, never walking the waves (playtest, 2027-01-02: at sea, and the map kept the
  // captain on dry land). A plain hull with one sail does for any setting; it shows where the marker stands on water.
  const boat = !space && marker ? sailboat(fam === 'neon' || fam === 'modern' || fam === 'scrap') : null; if (boat) { boat.visible = false; g.add(boat); }
  const afloat = () => { if (!boat) return; const at = W.isWater(g.position.x, g.position.z) && W.heightAt(g.position.x, g.position.z) < -.02; if (at === boat.visible) return;
    boat.visible = at; if (at) { if (body) body.root.visible = false; sprite.visible = false; standard.visible = false; } else { if (body) body.root.visible = true; else if (texture) sprite.visible = true; else standard.visible = true; } };
  const setPartySheet = (next) => {
    if (boat) boat.visible = false;   // (the next frame looks again)
    if (vessel || next === png || disposed) return;
    png = next; texture?.dispose(); texture = null; sprite.material.map = null; sprite.visible = false; standard.visible = true;
    const [sheet, beast] = splitPet(upright(next)); body?.drop(); body = standIn(sheet, next !== upright(next), true); lead = sheet; const person = body; pet?.drop(); pet = beast ? follower(beast, { size: g.scale.x * .95, instead: () => { if (person) person.root.visible = false; } }) : null; if (pet) scene.add(pet.root);
    if (body) { body.root.scale.setScalar(.95); body.root.visible = !!marker; standard.visible = !marker; g.add(body.root); return; }
    if (!next) return;
    const t = new THREE.TextureLoader().load(sheet, () => {
      if (disposed || texture !== t) { t.dispose(); return; }
      if (t.image.height >= 960) { t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; }   // the drawn people, seen from afar
      sprite.material.map = t; sprite.material.needsUpdate = true; sprite.visible = !!marker; standard.visible = false;
    }, undefined, () => { if (texture === t) { texture = null; sprite.visible = false; standard.visible = true; } t.dispose(); });
    t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1 / 3, 1 / 4); t.offset.set(1 / 3, 3 / 4); texture = t;
  };
  setPartySheet(partySheet);

  // the chosen place: a slow gold ring on the ground round it
  const pickRing = new THREE.Mesh(new THREE.RingGeometry(.92, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .75, depthWrite: false }));
  let dots = null;
  pickRing.rotation.x = -Math.PI / 2; pickRing.visible = false; pickRing.renderOrder = 2; scene.add(pickRing);
  const v = new THREE.Vector3();
  return {
    group: null,
    dispose() { disposed = true; helper?.drop(); body?.drop(); pet?.drop(); texture?.dispose(); sprite.material.dispose(); g.remove(sprite); root.remove(); },
    setPartySheet,
    /** Moves the party marker to a world point (x, z). */
    setParty(x, z, low = false) { g.position.set(x, space ? (low ? W.heightAt(x, z) + .2 : 4.9) : Math.max(W.heightAt(x, z), 0), z); },
    /** Stars the places open quests lead to, by name. */
    setQuests(names) { const want = new Set((names || []).map((n) => n.trim().toLowerCase().replace(/^the /, '')));
      for (const L of labels) if (L.name !== undefined) { L.el.classList.toggle('q', want.has(L.name.replace(/^the /, ''))); L.ew = undefined; } },
    /** A line under a place's name (an army before its walls), by the place's id. */
    setNotes(notes) { for (const L of labels) { if (L.id === undefined) continue; const text = notes?.[L.id] ?? ''; if ((L.note?.textContent ?? '') === text) continue;
      L.note?.remove(); L.note = null; L.ew = undefined; if (!text) continue; L.note = document.createElement('span'); L.note.className = 'n'; L.note.textContent = text; L.el.appendChild(L.note); } },
    /** Dots the way to the chosen place along world points [x, z], on the ground and over the water, or none. */
    setRoute(points) {
      if (dots) { scene.remove(dots); dots.geometry.dispose(); dots.material.dispose(); dots.dispose(); dots = null; }
      if (space || !points || points.length < 2) return;
      const at = []; let rest = 1;
      for (let i = 1; i < points.length && at.length < 900; i++) { const [ax, az] = points[i - 1], [bx, bz] = points[i], len = Math.hypot(bx - ax, bz - az);
        for (let d = rest; d <= len; d += 1.1) at.push([ax + (bx - ax) * d / len, az + (bz - az) * d / len]);
        rest = len < rest ? rest - len : 1.1 - (len - rest) % 1.1; }
      if (!at.length) return;
      dots = new THREE.InstancedMesh(new THREE.CircleGeometry(.17, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .9, depthWrite: false }), at.length);
      const m = new THREE.Matrix4(); at.forEach(([x, z], i) => dots.setMatrixAt(i, m.makeTranslation(x, Math.max(W.heightAt(x, z), 0) + .09, z)));
      dots.renderOrder = 2; dots.frustumCulled = false; scene.add(dots);
    },
    /** Rings the chosen place (world x, z and radius), or none. */
    setSelected(at) { pickRing.visible = !!at; if (at) { pickRing.position.set(at[0], Math.max(W.heightAt(at[0], at[1]), 0) + .06, at[1]); pickRing.scale.setScalar(at[2]); } },
    tick(t, cam) {
      const dx = g.position.x - lastParty.x, dz = g.position.z - lastParty.z, moving = Math.hypot(dx, dz) > 1e-6;
      if (vessel) { if (moving) { const turn = Math.atan2(-dz, dx) - vessel.rotation.y; vessel.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (lastTick === null ? 1 : Math.min(1, (t - lastTick) * 6)); } vessel.position.y = .55 + Math.sin(t * 1.4) * .03; }
      afloat(); if (boat?.visible) { if (moving) boat.rotation.y = Math.atan2(-dz, dx); boat.position.y = Math.sin(t * 1.3) * .03; boat.rotation.z = Math.sin(t * .9) * .03; }
      if (moving) facing = creatureFacingToward(dx, dz, facing);
      body?.step(lastTick === null ? 0 : Math.min(.05, t - lastTick), dx / g.scale.x, dz / g.scale.x, t);
      pet?.step(lastTick === null ? 0 : Math.min(.05, t - lastTick), g.position.x, g.position.y, g.position.z, !!marker);
      // somebody other than the leader at work (folk3d/work.js) steps out beside them for as long as it lasts
      const other = WORKING.now && WORKING.now.sheet !== lead ? WORKING.now.sheet : null;
      if (other !== helping) { helper?.root.removeFromParent(); helper?.drop(); helping = other; helper = other ? standIn(other, false, true) : null; if (helper) { helper.root.scale.setScalar(.95); helper.root.position.set(-.85, 0, .2); g.add(helper.root); } }
      if (helper) { helper.root.visible = !!marker; helper.step(lastTick === null ? 0 : Math.min(.05, t - lastTick), 0, 0); }
      step = moving ? step + (lastTick === null ? 0 : Math.min(.25, t - lastTick)) : 0;
      lastParty.copy(g.position); lastTick = t;
      if (sprite.visible && texture) { const frame = moving ? [0, 1, 2, 1][Math.floor(step / .15) % 4] : 1;
        texture.offset.set(frame / 3, (3 - CREATURE_FACINGS.indexOf(facing)) / 4); }
      if (pickRing.visible) pickRing.material.opacity = .55 + Math.sin(t * 3) * .2;
      if (marker) {
        marker.gem.rotation.y = t * 1.6; marker.gem.position.y = (body ? 1.85 : 1.45) + Math.sin(t * 2.2) * .06;
        const k = (t * .7) % 1; marker.ring.scale.setScalar(.7 + k * .9); marker.ring.material.opacity = .85 * (1 - k);
        const a = marker.flag.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x0 = marker.base[i * 3]; a.setZ(i, Math.sin(t * 5 + x0 * 9) * .04 * (x0 + .21)); } a.needsUpdate = true;
      }
      if (!labels.length) return;
      const w = host.clientWidth, h = host.clientHeight, d = P.d;
      // bigger places first; a plate that would overlap one already placed waits until the view opens up; region names
      // are kept whole on screen (slid in from the edges) and step below a town's plate they would lie over
      if (!labels.sorted) { labels.sort((a, b) => (a.region ? 1 : 0) - (b.region ? 1 : 0) || (b.rank ?? 0) - (a.rank ?? 0)); labels.sorted = true; }
      // the game's own windows over the map (party, place, quest): a plate steps out from under them
      if (game && (covers.wait = (covers.wait ?? 0) - 1) < 0) {
        covers.wait = 30; covers.length = 0; const at = host.getBoundingClientRect();
        for (const el of document.querySelectorAll('.gm-hudparty, .gm-place, .gm-quest')) { const r = el.getBoundingClientRect(); if (r.width) covers.push([r.left - at.left - 4, r.top - at.top - 4, r.right - at.left + 4, r.bottom - at.top + 4]); }
      }
      const boxes = [];
      for (const L of labels) {
        const on = d >= L.min && d <= L.max; if (!on) { L.el.style.display = 'none'; continue; }
        v.copy(L.v).project(cam); if (v.z > 1 || Math.abs(v.x) > (L.region ? 1.4 : 1.1) || Math.abs(v.y) > (L.region ? 1.3 : 1.1)) { L.el.style.display = 'none'; continue; }
        if (L.ew === undefined) { L.el.style.display = ''; L.ew = L.el.offsetWidth; L.eh = L.el.offsetHeight; }
        let x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
        if (L.region) { x = Math.max(L.ew / 2 + 6, Math.min(w - L.ew / 2 - 6, x)); y = Math.max(L.eh / 2 + 6, Math.min(h - L.eh / 2 - 6, y)); }
        if (L.region) for (let t = 0; t < 3; t++) {
          const under = boxes.find((b) => x - L.ew / 2 < b[2] && x + L.ew / 2 > b[0] && y - L.eh / 2 < b[3] && y + L.eh / 2 > b[1]); if (!under) break;
          y = under[3] + L.eh / 2 + 3;
        }
        const up = L.region ? L.eh / 2 : L.eh + 5, below = L.region ? L.eh / 2 : 2, over = covers.find((c) => x - L.ew / 2 < c[2] && x + L.ew / 2 > c[0] && y - up < c[3] && y + below > c[1]);
        if (over) y = over[1] > h / 2 ? over[1] - below : over[3] + up;
        const bx = [x - L.ew / 2 - 2, L.region ? y - L.eh / 2 : y - L.eh - 5, x + L.ew / 2 + 2, L.region ? y + L.eh / 2 : y + 2];
        if (!L.region && boxes.some((b) => bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1])) { L.el.style.display = 'none'; continue; }
        boxes.push(bx);
        L.el.style.display = ''; L.el.style.left = x.toFixed(1) + 'px'; L.el.style.top = y.toFixed(1) + 'px';
        const far = cam.position.distanceTo(L.v); L.el.style.opacity = L.region ? .82 : Math.max(.35, Math.min(1, 1.6 - far / 90)).toFixed(2);
      }
    },
  };
}
