// @ts-nocheck
// Below deck on the company's ship (shared features/ships/interior.ts shipDeck): the deck is drawn like rooms a world
// maker drew by hand (rooms-by-hand.js), built by the interior scene and walked the same way a house is (interior3d.js
// makeWalk): WASD or a click to walk, the near walls cut low, and out by the ladder at the foot of the passage.
import * as THREE from 'three';
import { buildInterior, makeWalk } from './interior3d.js';
import { addFittings, addClutter, fadeTalls, deckRise, deckBreaks } from './ship-fittings.js';
import { planByHand } from './rooms-by-hand.js';
import { styleBedrooms } from './room-flair.js';
import { kitModels } from './kits.js';
import { preloadGLB, GLB_NAMES, HASGLB, hd2dAsset } from './models.js';
import { assetPacksReady } from '../asset-packs.js';

const DIRS = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };

/**
 * Mounts the deck in `host`. `deck` is the shared ShipDeck, `kit` the setting's interior kit (kits.js interiorKitFor),
 * `sheets` the party's walking sheets, `onRoom(index)` is told each room the party walks into, `onExit()` when it
 * climbs the ladder. `dark` lights it by lamps only (a derelict). Returns { dispose }.
 */
export async function mountShipDeck(host, { deck, kit = null, sheets = null, onRoom, onExit, onHatch, onCell, dark = false, sleepers = null } = {}) {
  await assetPacksReady();
  const wanted = kit ? kitModels(kit) : GLB_NAMES.filter((name) => !name.startsWith('kit_'));
  await preloadGLB([...wanted].filter((name) => !HASGLB(name)));
  const plan = planByHand(deck);
  // the rooms by their ship names: the plan's cells run from the deck's first floor column and up from its last floor row
  const x0 = Math.min(...deck.rooms.map((room) => room.x)), bottom = deck.height - 2;
  const roomAt = (X, Y) => { const x = X + x0, y = bottom - Y, cell = y * deck.width + x;
    for (let i = deck.rooms.length - 1; i >= 0; i--) { const q = deck.rooms[i]; if (q.cells ? q.cells.includes(cell) : x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) return i; } return -1; };
  // below deck: portholes in the ship's sides (the far side and the two ends; the near side is cut low and not seen),
  // and every room decked (plank or plate, interior3d.js inShip)
  plan.aboard = deck.era || 'sea';
  plan.noGangplank = true;   // the way ashore is a rope ladder down to the ship's boat (ship-fittings.js addHull)
  const top = !!deck.open;
  if (top) {
    // the top deck (topdeck.ts): the weather deck open to the sky inside its bulwarks; a wheelhouse or a bridge roofed,
    // windowed on the open air
    plan.topdeck = plan.aboard;
    for (const F of plan.floors) { F.windows = deck.kind === 'space' ? (F.windows || []).filter((w) => w.side !== 'f').map((w) => ({ ...w, kind: 'port' })) : [];
      F.rooms.forEach((q, i) => { q.floor = 'boards'; if (deck.open[i]) q.open = true; });
      // a wheelhouse looks out over the deck: a window on every other cell of its walls
      if (deck.kind !== 'space') F.rooms.forEach((q, i) => { if (deck.open[i]) return; const doorsE = new Set(F.doors.map((d) => d.e)), add = (e, side) => { if (!doorsE.has(e)) F.windows.push({ e, side }); };
        for (let x = q.x0; x <= q.x1; x += 2) { add(`h,${x},${q.y1 + 1}`, 'b'); add(`h,${x},${q.y0}`, 'f'); }
        for (let y = q.y0; y <= q.y1; y += 2) add(`v,${q.x1 + 1},${y}`, 'r'); }); }
  } else for (const F of plan.floors) { F.windows = (F.windows || []).filter((w) => w.side !== 'f').map((w) => ({ ...w, kind: 'port' })); for (const q of F.rooms) q.floor = 'boards'; }
  // the members' rooms dressed to their taste, as a company house's are (room-flair.js): each berth room with its own
  // sleepers (the Beds tab's assignment), so the captain's things go in the captain's cabin
  const flaired = new Set();
  if (sleepers?.some((group) => group.length)) for (const F of plan.floors) {
    const firstCell = (q) => { for (let Y = q.y0; Y <= q.y1; Y++) for (let X = q.x0; X <= q.x1; X++) if (!q.has || q.has(X, Y)) return [X, Y]; return [q.x0, q.y0]; };
    F.rooms.forEach((q) => { q.id = roomAt(...firstCell(q)); if (deck.berths?.[q.id]) q.use = 'bedroom'; });
    for (const p of F.props) p.room = roomAt(p.x, p.y);
    for (const q of F.rooms) { const group = sleepers[q.id]; if (!group?.length) continue;
      if (styleBedrooms({ floors: [{ ...F, rooms: [q] }] }, [group]).length) flaired.add(q.id); } }
  plan.zone = (f, X, Y) => { const i = roomAt(X, Y); return i >= 0 ? [deck.names[i], ''] : null; };
  const I = buildInterior(plan, { kit, day: !dark, shadows: true });
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const rg = g.createRadialGradient(32, 32, 4, 32, 32, 32); rg.addColorStop(0, 'rgba(0,0,0,0.55)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c); })();
  const tex = ['knight', 'mage', 'rogue', 'cleric'].map((name) => { const t = new THREE.TextureLoader().load(hd2dAsset('cx/spr/' + name + '.png')); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; });
  // the fittings on the top deck, and the sea round the hull; none can be walked through but the hatch
  let hatchAt = null, talls = [];
  // the raised decks (topdeck.ts): what stands on them stands higher, the party climbs their stairs, their breaks are walls
  const cellW = (x, y) => [x - x0 + .5, I.Di - (bottom - y) - .5];
  const rise = top && deck.kind !== 'space' ? deckRise(deck, { cell: cellW, Di: I.Di }) : null, lift = rise ? (x, y) => rise(...cellW(x, y)) : () => 0;
  if (rise) I.levels.get(0).segs.push(...deckBreaks(deck, { cell: cellW }));
  { const cell = (x, y) => [x - x0 + .5, I.Di - (bottom - y) - .5], L = I.levels.get(0);
    for (const [x, y] of addClutter(I.scene, flaired.size ? { ...deck, belongings: (deck.belongings || []).filter((b) => b.own || !flaired.has(roomAt(b.x - x0, bottom - b.y))) } : deck, { cell, era: plan.aboard, lift }).blocks) L.block.add(`${x - x0},${bottom - y}`); }
  if (deck.fittings?.length) { const cell = (x, y) => [x - x0 + .5, I.Di - (bottom - y) - .5], cells = [];
    for (let y = 0; y < deck.height; y++) for (let x = 0; x < deck.width; x++) if (deck.ground[y * deck.width + x] !== '#') cells.push(cell(x, y));
    const made = addFittings(I.scene, deck, { cell, cells, era: plan.aboard, lift }); const L = I.levels.get(0); talls = made.talls;
    for (const [x, y] of made.blocks) L.block.add(`${x - x0},${bottom - y}`); if (top) hatchAt = [deck.hatch.x - x0, bottom - deck.hatch.y]; }
  const W = makeWalk(I, tex, { blob, sheets, day: !dark, ...(rise && { rise }) });
  W.enter();
  host.__deckWalk = { walkTo: (x, y) => W.walkTo(x, y), hatch: () => hatchAt, zoom: (z) => { zEff = z; } };   // for the browser checks (scripts drive the walk)

  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', outline: 'none' });
  renderer.domElement.tabIndex = 0;
  host.prepend(renderer.domElement);
  setTimeout(() => renderer.domElement.focus({ preventScroll: true }), 0);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  let zEff = 1.1;
  const size = () => { const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size();
  const resize = new ResizeObserver(size); resize.observe(host);

  const keys = new Set();
  const down = (e) => { if (W.press(e.code)) { e.preventDefault(); return; } if (DIRS[e.code]) { keys.add(e.code); e.preventDefault(); } };
  const up = (e) => keys.delete(e.code);
  const blur = () => keys.clear();
  renderer.domElement.addEventListener('keydown', down); renderer.domElement.addEventListener('keyup', up); renderer.domElement.addEventListener('blur', blur);
  // a click on the floor walks there
  const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const click = (e) => { const r = renderer.domElement.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
    if (ray.ray.intersectPlane(ground, hit)) { const X = Math.floor(hit.x), Y = Math.floor(I.Di - hit.z);
      // build mode aboard: a click picks a cell of the deck (its own coordinates) instead of walking there
      if (!onCell?.(X + x0, bottom - Y)) W.walkTo(X, Y); }
    renderer.domElement.focus({ preventScroll: true }); };
  renderer.domElement.addEventListener('pointerdown', click);

  let last = performance.now(), frame = 0, gone = false, room = -2, first = true;
  const loop = (now) => { if (gone) return; frame = requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    let vx = 0, vy = 0; for (const k of keys) { vx += DIRS[k][0]; vy += DIRS[k][1]; }
    W.tick(dt, [vx, vy]);
    const at = roomAt(Math.floor(W.lead.pos.x), Math.floor(I.Di - W.lead.pos.y)); if (at !== room) { room = at; onRoom?.(at); }
    if (hatchAt && !gone && Math.floor(W.lead.pos.x) === hatchAt[0] && Math.floor(I.Di - W.lead.pos.y) === hatchAt[1]) { gone = true; onHatch?.(); return; }
    if (talls.length) fadeTalls(talls, W.lead.pos.x, W.lead.pos.y);
    cam.position.lerp(W.camGoal(zEff), first ? 1 : Math.min(1, dt * 5)); first = false; W.lookAt(cam, zEff);
    renderer.render(I.scene, cam);
    if (W.exited) { gone = true; onExit?.(); } };
  frame = requestAnimationFrame(loop);

  // build mode aboard: a glowing square on the cell of the piece the player holds (deck coordinates), or none
  const held = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.52, 4, 1), new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.9, depthTest: false }));
  held.rotation.set(-Math.PI / 2, 0, Math.PI / 4); held.renderOrder = 10; held.visible = false; I.scene.add(held);
  return {
    mark(x, y) { if (x == null || y == null) { held.visible = false; return; } const [cx, cz] = cellW(x, y); held.position.set(cx, 0.04, cz); held.visible = true; },
    dispose() { gone = true; cancelAnimationFrame(frame); resize.disconnect(); renderer.domElement.removeEventListener('keydown', down); renderer.domElement.removeEventListener('keyup', up);
      renderer.domElement.removeEventListener('blur', blur); renderer.domElement.removeEventListener('pointerdown', click); W.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
