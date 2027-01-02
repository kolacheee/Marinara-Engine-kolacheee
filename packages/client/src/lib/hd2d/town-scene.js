// @ts-nocheck
// ──────────────────────────────────────────────
// HD-2D town view (fork): the walkable 3D town or city a settlement opens as. Ported from the standalone
// prototype page: the page's script is the body of mountHd2dTown, its controls replaced by the Engine's.
// ──────────────────────────────────────────────
import { lookWords } from './folk3d/look-words.js';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { compileAhead } from './compile-ahead.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { kitModels, setKitPeriod, kitPeriod } from './kits.js';
import { venueOf, planVenue, musicDoor, MUSIC_ROOM, fitStations, fitHeld, companyTradeRoom } from './venues.js';
import { tickHeld } from './held-pieces.js';
import { isDwelling } from './dwellings.js';
import { venueFront } from './venue-fronts.js';
import { companyPiece, COMPANY_PIECES, PEN_KINDS, penAnimals } from './company-pieces.js';
import { mergeStill } from './merge-static.js';
import { worded } from '../dungeon3d/prop-words.js';
import { buildPiece } from '../dungeon3d/underground/index.js';
import { styleBedrooms, FLAIR_LABELS } from './room-flair.js';
import { whyNot as whyNotPiece, pieceAt, movePiece, sellPiece, snapshot, restore, decorRooms, placeNew, roomWants, roomOf, applyWalls, splitAt, joinable, spotFor, newPiece, roomUse } from './build-mode.js';
import { buildingCataloguePiece, buildingPieceMovable, buildingRoomChangePrice } from '@marinara-engine/shared';
import { planInterior, cellarSteps, kitRoomNames, kitDress, lootPlan, MODERN_KITS, ROOM, PROP } from './interior.js';
import { buildInterior, makeWalk, furniturePiece } from './interior3d.js';
import { CHANNELS, channelsIn, surfacePicture } from './tint.js';
import { kitPieceLabel, plainPieceLabel } from './build-labels.js';
const CHAN = new Map();
import { planChurch } from './church.js';
import { PLANNERS } from './buildings.js';
import { planGuild, planKeep } from './civic.js';
import { planGate, planMill, planSmelter } from './works.js';
import { assetModel, standIn } from '../asset-packs.js';
import { build, tex, M, plain, box, flame, preloadGLB, hd2dAsset, cloneGLB, GLB_NAMES, HASGLB } from './models.js';
import { raiseDead, walkDead, dropDead } from './dead-walk.js';
import { MW, MH, rngOf, WATERK, WALKK, BASES, RANKS, plan, carve } from './towngen.js';
import { plan2, townOf, prepareCity } from './gen2/adapt.js';
import { K as GK, isWater as gWater } from './gen2/grid.js';
import { realSpot, stationName } from './gen2/cityturn.js';
import { streetsBelow } from './gen2/below.js';
import { buildRails, railTraffic } from './town-rails.js';
import { buildShell, buildCross, buildTenter } from './shell3d.js';
import { has3dFolk, townFolk } from './folk3d/town-folk.js';
import { pastimes } from './folk3d/pastimes.js';
import { audience, bandIn, bandPlace, feastAct, lineUp, musicStyle, playsAt, streetActs } from './folk3d/music.js';
import { PLAYING, setPlaying } from './folk3d/work.js';
import { playing as playedWith } from './folk3d/instruments.js';
import { blockAt, roundOf, stayAt } from './rounds.js';
import { chairsIn, peopleIndoors } from './indoors.js';
import { planByHand } from './rooms-by-hand.js';
import { rigNormals } from './folk3d/folk.js';
import { figurePlane, PARTY_FIGURES, markLead, partySlots, partyFigure, setFigureSheet, dropFigure, stepFigure } from './party-figures.js';
import { crowdOf, standing, KID_SCALE, PX, CELL_W, CELL_H } from './people.js';
import { extKitFor, sweptSlope, sweptGable, towerTop } from './extkits.js';

// A town gate's open passage, in cells: as wide as the road the plan runs through it (a main avenue is three), never less than
// two. The gatehouse's towers stand either side of it (playtest, 2026-12-23: Fengling's avenue ran into a tower on its third lane).
export const gatePassage = (G) => Math.max(2, G.wide || 2);

export async function mountHd2dTown(host, opts = {}) {
const hostW = () => Math.max(1, host.clientWidth), hostH = () => Math.max(1, host.clientHeight);
const listeners = []; const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); listeners.push([t, ev, fn, o]); };
let paused = false, disposed = false, partySheets = opts.partySheets ?? null;
// keys move the party only while the town view holds the focus, so typing in the chat never walks it
// (a button pressed in a side panel keeps the focus: letters mean nothing to it, so the walking keys still walk)
const owns = (e) => { if (paused) return false; const on = document.activeElement; return on === renderer.domElement || on === document.body || (/^Key[WASDE]$/.test(e?.code ?? '') && !e.ctrlKey && !e.metaKey && !e.altKey && !!on && !on.matches?.('input, textarea, select, [contenteditable], [contenteditable] *') && !on.closest('[aria-modal="true"]')); };   // (a pressed button that left the page leaves the focus on nothing: the keys are the town's again)
host.insertAdjacentHTML('beforeend', `<div data-h2="where" class="hd2d-where"></div><canvas data-h2="sky" class="hd2d-sky" width="760" height="78" hidden></canvas><div data-h2="fade" class="hd2d-fade"></div><div data-h2="prompt" class="gm-skin gm-prompt hd2d-prompt" hidden></div><div data-h2="tap" class="hd2d-tap off"></div><div data-h2="busy" class="hd2d-busy">${opts.busyText || 'Building town…'}</div>`);
const $ = (id) => host.querySelector('[data-h2="' + id + '"]');
setKitPeriod(opts.townKit);
const DERELICT = opts.mood === 'derelict';
const VICT = opts.mood === 'victorian';   // the Victorian period over the 1920s streets: no motorcars, carts and horses instead   // the derelict condition (dead stations): always dark, the lamps emergency red, colour drained
const XK = ((k) => k && DERELICT ? { ...k, lampC: 0xff3a28 } : k)(extKitFor(opts.townKit || opts.kit));
const HAUNT = opts.mood === 'haunted';   // the haunted condition (gothic, small-town horror): a grey dusk, mist close in, colour drained in the grade   // a setting's town exterior kit (null = the medieval town); townKit: a period's own streets over a shared interior kit (the 1920s over the modern flat)
const NM = (s) => (XK?.rename ? XK.rename(s) : s);   // a name as the setting says it
const LC = XK?.lampC ?? 0xffb060;   // the setting's lamp light (warm in the old world, cyan in the stacks, cold white in the hab)

// A walled town district built from a seeded street plan: perimeter blocks of narrow houses along the streets, yards
// inside, a square with church, guildhall, fountain and stalls, and the town wall with its gate. Same camera, light and
// post as the dungeon walk; the houses are real 3D shells wearing 32-texel-per-unit pixel textures.

globalThis.ASSET_V = 1;
await preloadGLB(['barrel', 'crate_sacks', 'tree_1', 'tree_2', 'tree_3', 'well', 'column', 'statue']);
const renderer = new THREE.WebGLRenderer({ antialias: false });
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
host.prepend(renderer.domElement); renderer.domElement.style.position = 'absolute'; renderer.domElement.style.inset = '0';
// the station's alert lighting at the edges of the view (space weather: wxBeacons), over the scene and under the UI
const alertGlow = document.createElement('div'); Object.assign(alertGlow.style, { position: 'absolute', inset: '0', pointerEvents: 'none', opacity: '0' }); renderer.domElement.after(alertGlow);
// the game view takes keyboard focus (not the page or a control), so held letters never reach the OS text system (Mac accent picker)
renderer.domElement.tabIndex = 0; renderer.domElement.style.outline = 'none'; renderer.domElement.setAttribute('inputmode', 'none'); if (opts.focus !== false) setTimeout(() => renderer.domElement.focus({ preventScroll: true }), 0);
const S = { hour: 10, seed: 1, day: true, hq: true, zoom: 1.35, season: 'summer', basis: 'market', rank: 3, gen: 2, planted: false, ground: 'hill', place: 'town', city: '' };
S.gen = 2; S.place = 'town'; S.rank = Math.min(2, +S.rank || 0);   // the old town and city generators are retired: every town and city comes from gen2
const save = () => { opts.onSave?.({ tcell: S.tcell, hour: S.hour }); };

const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const rg = g.createRadialGradient(32, 32, 4, 32, 32, 32); rg.addColorStop(0, 'rgba(0,0,0,0.55)'); rg.addColorStop(.6, 'rgba(0,0,0,0.3)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c); })();
const charTex = {}; for (const n of ['knight', 'mage', 'rogue', 'cleric']) { const t = new THREE.TextureLoader().load(hd2dAsset('cx/spr/' + n + '.png')); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; charTex[n] = t; }

// ---------- see-through: anything between the party and the camera dithers away (screen-door, so shadows stay) ----------
const HK = 20;   // a city plan's height unit in world units
const U = { party: { value: new THREE.Vector3() }, cam: { value: new THREE.Vector3() }, inner: { value: .6 }, tail: { value: new THREE.Vector3() }, p1: { value: new THREE.Vector3() }, p2: { value: new THREE.Vector3() }, walk: { value: null }, inside: { value: 0 }, wide: { value: 0 } };
function seeThrough(m, hard = false, foot = true, extra = 0, ground = false) {
  if (!hard && m.isMeshStandardMaterial && !m.transparent && !m.alphaTest) m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh) => { sh.uniforms.uParty = U.party; sh.uniforms.uCam = U.cam; sh.uniforms.uInner = U.inner; sh.uniforms.uTail = U.tail; sh.uniforms.uP1 = U.p1; sh.uniforms.uP2 = U.p2; sh.uniforms.uWalk = U.walk; sh.uniforms.uIn = U.inside; sh.uniforms.uWide = U.wide;
    sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vWp; attribute vec4 aAnc; varying vec4 vAnc;\nvoid main() {')
      .replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 wp4 = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwp4 = instanceMatrix * wp4;\n#endif\nvWp = (modelMatrix * wp4).xyz; vAnc = aAnc.w < 0. ? vec4((modelMatrix * vec4(aAnc.xyz, 1.)).xyz, aAnc.w) : vec4(0., 0., 0., 1.); }');
    if (m.side === THREE.DoubleSide) sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  if (!gl_FrontFacing) gl_FragColor.rgb = diffuseColor.rgb * uInner;');
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', `
uniform vec3 uParty; uniform vec3 uCam; uniform float uInner; uniform vec3 uTail; uniform vec3 uP1; uniform vec3 uP2; uniform sampler2D uWalk; uniform float uIn; uniform float uWide; varying vec3 vWp; varying vec4 vAnc;
float walkAt(vec3 q) { if (q.x < -${MW}. || q.z < -${MH}. || q.x >= ${2 * MW}. || q.z >= ${2 * MH}.) return .5; return texture2D(uWalk, vec2((q.x + ${MW}.) / ${3 * MW}., (q.z + ${MH}.) / ${3 * MH}.)).r; }
float gAt(vec3 q) { if (q.x < -${MW}. || q.z < -${MH}. || q.x >= ${2 * MW}. || q.z >= ${2 * MH}.) return 0.; return texture2D(uWalk, vec2((q.x + ${MW}.) / ${3 * MW}., (q.z + ${MH}.) / ${3 * MH}.)).g; }
// the cut only opens what hides walkable ground (or someone standing on it): never the floor or walls inside a house
bool opensWalk(vec3 wp, bool loose) { vec3 d = wp - uCam; if (d.y >= 0.) return false; float gb = uParty.y - .8;
  // walk the ray down: open if it reaches walkable space at standing height before it meets a house floor
  for (int k = 0; k < 4; k++) { float h = k == 0 ? 1.4 : k == 1 ? .7 : k == 2 ? .32 : 0.; if (wp.y < h + gb + .05) continue; vec3 q = uCam + d * ((h + gb - uCam.y) / d.y);
    float lim = uIn > .5 ? .75 : .25; if (walkAt(q) > lim) return true; if (k == 2 && !loose) return false;
    // a low stub, sill or floor at the path's level: open it when the path is just beyond, so the ground shows through instead of a ledge of the building
    if (k == 3 || loose) { vec3 hd = normalize(vec3(d.x, 0., d.z)); if (walkAt(q + hd * .5) > lim || walkAt(q + hd) > lim) return true; } } return false; }
// raised ground (a yard or terrace up the slope from the party) opens only where the path lies right behind it, so the cut never shows the sky under it; only well above the party, as stepped streets sit up to half a unit off the smooth height
float groundGate(vec3 wp) { float gb = uParty.y - .8; vec3 d = wp - uCam; if (d.y >= 0. || wp.y < gb + .6) return 0.; vec3 q = uCam + d * ((gb - uCam.y) / d.y); return walkAt(q) > .25 ? 1. : 0.; }
vec2 coneD(vec3 tgt, vec3 wp, float g) { vec3 ax = tgt - uCam; float total = length(ax); ax /= total; vec3 bv = wp - uCam; float along = dot(bv, ax);
  // how far in front of the party this point stands, measured on the ground plane toward the camera: a low ledge right in front of their feet counts as in front (along the slanted view line it fell behind the raised target)
  vec2 hz = tgt.xz - uCam.xz; vec3 pp = (bv - ax * along) * total / max(along, .01); vec3 rt = normalize(vec3(-ax.z, 0., ax.x)); float lat = dot(pp, rt), vert = length(pp - rt * lat); lat = max(abs(lat) - g, 0.); vert = max(vert - g, 0.);
  // a slot, not a disc: up and down it reaches the sprite's head and feet, sideways only a little past the sprite, so in side view the houses along the street stay whole
  return vec2(1.28 * length(vec2(lat / .44, vert / 1.28)), dot(tgt.xz - wp.xz, hz / max(length(hz), .01))); }
float bayer4(vec2 p){ ivec2 q = ivec2(mod(p, 4.)); int i = q.x + q.y * 4;
  float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return (m[i] + .5) / 16.; }
void main() {
  { // cones from the camera to the leader, the middle of the party and the last follower: a round-ended slot in screen space, never a tube
    bool whole = vAnc.w < 0.; vec3 wp = whole ? vAnc.xyz : vWp; float grow = whole ? -vAnc.w : 0.;
    vec3 o = vec3(0., .55, 0.); vec2 c0 = coneD(uParty + o, wp, grow), c1 = coneD(uP1 + o, wp, grow), c2 = coneD(uTail + o, wp, grow), c3 = coneD(uP2 + o, wp, grow);
    float dd = c0.x, t = c0.y; if (c1.x < dd) { dd = c1.x; t = c1.y; } if (c2.x < dd) { dd = c2.x; t = c2.y; } if (c3.x < dd) { dd = c3.x; t = c3.y; }
    // nothing behind the party is ever cut (the far side of the town wall, roofs past the party): only what stands between them and the camera
    if (max(max(c0.y, c3.y), max(c1.y, c2.y)) < -.06) t = -1.;
    // inside the circle, everything standing between the camera and the party goes: walls, floors, counters, signs, upper storeys. Ground is never cut, so the path always shows
    float fade = (1. - smoothstep(1.28 + EXTRA + uWide, 1.4 + EXTRA + uWide, dd)) * step(-.06, t + grow * .6) * (GROUND ? groundGate(wp) : step(.08, wp.y - gAt(wp)));
    if (whole) { if (fade > .3) discard; } else if (fade > (HARD || !gl_FrontFacing ? .0 : .7) || (!HARD && fade > 0. && bayer4(gl_FragCoord.xy) < fade / .7)) discard; }`.replaceAll('HARD', hard ? 'true' : 'false').replace('FOOT', foot ? 'smoothstep(.2, .3, wp.y - min(gAt(wp), uParty.y - .8))' : '1.').replaceAll('EXTRA', extra.toFixed(2)).replaceAll('GROUND', ground ? 'true' : 'false')); };
  m.customProgramCacheKey = () => 'see' + hard + foot + extra + ground; return m; }

/** A loaded model's material, cut open before the party as the town's own walls are. One copy per material. */
const SEEN = new WeakMap(), seenThrough = (m) => { if (!SEEN.has(m)) SEEN.set(m, seeThrough(m.clone(), true)); return SEEN.get(m); };

// ---------- geometry buckets, merged per material ----------
const TEXDIM = { stained: [32, 32], roof_snow: [48, 40], plaster_cream: [128, 128], plaster_ochre: [128, 128], plaster_rose: [128, 128], plaster_white: [128, 128], roof_terra: [48, 40], roof_brown: [48, 40], ridge_terra: [48, 40], ridge_brown: [48, 40] };
function Buckets() {
  const B = {};
  let grp = null, lift = null, instead = null, tint = null; const add = (key, geo) => { if (instead) { geo.computeBoundingBox(); instead.union(geo.boundingBox); geo.dispose(); return; }   // a NaN texture coordinate (a bad size passed by a caller) blacks out the whole frame through the post passes: zero it
    const ua = geo.attributes.uv?.array; if (ua && ua.some((v) => !Number.isFinite(v))) { for (let i = 0; i < ua.length; i++) if (!Number.isFinite(ua[i])) ua[i] = 0; } if (lift !== null) geo.userData.dy = lift;
    // a building's own colours (colour channels, owner 2026-12-31): its limewash, roof, doors and timbers tinted in the vertices
    const tc = tint && tint(key); if (tc) { const n = geo.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set(tc, i * 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); key = key + '~t'; }
    (B[key] = B[key] || []).push(geo); if (grp) grp.push(geo); };
  // everything built inside fn vanishes from the see-through cut as one piece (lamp posts, signs, banners, chimneys)
  const group = (fn) => { const prev = grp; grp = []; fn(); const gs = grp; grp = prev; const bb = new THREE.Box3(); for (const g of gs) { g.computeBoundingBox(); bb.union(g.boundingBox); }
    const c = bb.getCenter(new THREE.Vector3()), r = bb.getSize(new THREE.Vector3()).length() / 2; for (const g of gs) g.userData.anc = [c.x, c.y, c.z, r]; for (const g of gs) g.userData.whole = true; if (prev) prev.push(...gs); };
  // a quad from four corners (counter-clockwise seen from outside); u runs along p0->p1, v along p0->p3, in texels
  const quad = (key, p0, p1, p2, p3, tw = 64, th = 64, uo = 0, vo = 0) => {
    const dim = TEXDIM[key.split('#')[0]]; if (dim) { tw = dim[0]; th = dim[1]; }
    const g = new THREE.BufferGeometry(), A = [p0, p1, p2, p0, p2, p3];
    const ua = new THREE.Vector3().subVectors(p1, p0), va = new THREE.Vector3().subVectors(p3, p0), ul = ua.length(), vl = va.length(); ua.normalize(); va.normalize();
    const n = new THREE.Vector3().crossVectors(ua, va).normalize();
    const pos = [], nor = [], uv = [];
    for (const p of A) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); const d = new THREE.Vector3().subVectors(p, p0); uv.push(uo + d.dot(ua) * 32 / tw, vo + d.dot(va) * 32 / th); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    add(key, g); };
  // a 3- or 4-corner face turned to face the point `toward` (turned round keeping its first corner, so a quad whose top edge closed to a point keeps a real first edge)
  const quadF = (key, pts, toward) => { const [a, b, c] = pts, n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)), m = pts.reduce((q, p) => q.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const ps = n.dot(new THREE.Vector3().subVectors(toward, m)) < 0 ? [pts[0], ...pts.slice(1).reverse()] : pts; if (ps.length === 3) tri(key, ps[0], ps[1], ps[2], 32, 32); else quad(key, ps[0], ps[1], ps[2], ps[3], 32, 32); };
  const tri = (key, p0, p1, p2, tw = 64, th = 64, uo = 0, vo = 0) => {
    const dim = TEXDIM[key.split('#')[0]]; if (dim) { tw = dim[0]; th = dim[1]; }
    const g = new THREE.BufferGeometry(), ua = new THREE.Vector3().subVectors(p1, p0).normalize(), e2 = new THREE.Vector3().subVectors(p2, p0);
    const n = new THREE.Vector3().crossVectors(ua, e2).normalize(), va = new THREE.Vector3().crossVectors(n, ua);
    const pos = [], nor = [], uv = [];
    for (const p of [p0, p1, p2]) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); const d = new THREE.Vector3().subVectors(p, p0); uv.push(uo + d.dot(ua) * 32 / tw, vo + d.dot(va) * 32 / th); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    add(key, g); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // an axis-aligned box in world coordinates with world-anchored UVs (textures run on across neighbours); skip: faces to leave out
  const cube = (key, x0, y0, z0, x1, y1, z1, tw = 32, th = 32, skip = '') => {
    { const dim = TEXDIM[key.split('#')[0]]; if (dim) { tw = dim[0]; th = dim[1]; } }
    const n0 = (B[key] || []).length;
    if (!skip.includes('n')) quad(key, V(x1, y0, z0), V(x0, y0, z0), V(x0, y1, z0), V(x1, y1, z0), tw, th, -x1 * 32 / tw, y0 * 32 / th);
    if (!skip.includes('s')) quad(key, V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1), tw, th, x0 * 32 / tw, y0 * 32 / th);
    if (!skip.includes('w')) quad(key, V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0), tw, th, z0 * 32 / tw, y0 * 32 / th);
    if (!skip.includes('e')) quad(key, V(x1, y0, z1), V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1), tw, th, -z1 * 32 / tw, y0 * 32 / th);
    if (!skip.includes('t')) quad(key, V(x0, y1, z1), V(x1, y1, z1), V(x1, y1, z0), V(x0, y1, z0), tw, th, x0 * 32 / tw, -z1 * 32 / th);
    if (!skip.includes('b')) quad(key, V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1), tw, th);
    const L = B[key], anc = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2]; if (L) for (let i = L.length - 1; i >= n0 && L[i].userData.anc === undefined; i--) L[i].userData.anc = anc;
  };
  // any three.js geometry placed with a matrix (cylinders, cones, rotated beams)
  const geo = (key, g0, mtx) => { let g = g0.index ? g0.toNonIndexed() : g0; g.applyMatrix4(mtx); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); add(key, g); };
  return { B, quad, quadF, tri, cube, geo, V, group, setLift: (v) => { lift = v; }, get lift() { return lift; }, setTint: (fn) => { tint = fn || null; },
    /** From here on nothing is drawn, only measured (a pack's building stands there instead), until it is called with false: that gives the box it filled. */
    measure: (on) => { const was = instead; instead = on ? new THREE.Box3() : null; return was; } };
}

// ---------- materials ----------
const MATC = {}; function mats(day, season) { const k = day + season + (opts.townKit || opts.kit || ''); return MATC[k] || (MATC[k] = derelictMats(mats0(day, season))); }
// a derelict station's windows mostly dark, its light strips and lamps the red of emergency power
function derelictMats(M) { if (!DERELICT) return M;
  for (const [k, m] of Object.entries(M)) { if (!m?.emissive || !(m.emissiveIntensity > 0)) continue;
    if (k === 'glass_lit') { m.emissive.set(0x5a1008); m.emissiveIntensity = .5; m.color?.set(0x1a1a1e); }
    else if (/^(lamp|neon|strip|light)/.test(k)) { m.emissive.set(0xff3020); m.emissiveIntensity *= .7; } }
  return M; }
function mats0(day, season) {
  const T = (n, o = {}) => { const m = new THREE.MeshStandardMaterial({ map: tex('m/' + n), roughness: o.rough ?? .9, color: o.color ?? 0xffffff, metalness: o.metal ?? 0 });
    if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; } return seeThrough(m, false, true, o.extra ?? 0); };
  const P = (c, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: o.rough ?? .85, metalness: o.metal ?? 0 }); if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; } return seeThrough(m, false, !o.thin); };
  const snow = season === 'winter';
  const O = {
    plaster_cream: T('plaster_cream'), plaster_ochre: T('plaster_ochre'), plaster_rose: T('plaster_rose'), plaster_white: T('plaster_white'),
    ashlar: T('ashlar', { color: 0xe8e0d4 }), ashlar_dark: T('ashlar', { color: 0xb8b0a8 }), brick: T('brick_a'), brick_old: T('brick_a', { color: 0xb49a8e }), beam: T('beam', { rough: .8, extra: .35 }),
    roof_terra: T('roof_terra'), roof_slate: T('roof_slate', { rough: .6 }), roof_brown: T('roof_brown'), roof_thatch: T('roof_thatch', { rough: 1 }),
    roof_snow: T('roof_snow', { rough: .9, color: 0xe4e8ee }),
    ridge_terra: T('roof_terra', { color: 0x9a8a80 }), ridge_slate: T('roof_slate', { color: 0x8890a0 }), ridge_brown: T('roof_brown', { color: 0x9a8a80 }), ridge_thatch: T('roof_thatch', { color: 0xa09080 }),
    wood: T('wood', { rough: .7, color: 0xb89a80 }), door: T('wood_v', { rough: .7, color: 0x9c7a60 }), shutter_g: T('wood_v', { color: 0x7fa08a }), shutter_b: T('wood_v', { color: 0x7d92b0 }), shutter_r: T('wood_v', { color: 0xb07a6a }),
    elsteel: P(0x4c574e, { metal: .25, rough: .7 }), eltie: T('wood', { rough: .9, color: 0x8a7462 }), elroof: P(snow ? 0xe4e8ee : 0x6a3a30, { rough: .8 }),   // an elevated railway's painted iron, and its platforms' roofs
    stone: T('stone_block', { color: 0xd8d0c4 }), iron: P(0x34323c, { metal: .6, rough: .45, thin: true }),
    glass: P(0x3a4a60, { rough: .2, metal: .35 }), glass_lit: P(0x3a2a18, { emissive: 0xffb45a, ei: day ? 0 : 1.7, rough: .4 }),
    dark: P(0x17130f, { rough: 1 }), cloth_red: T('cloth_red'), cloth_teal: T('cloth_teal'), cloth_linen: T('cloth_linen'), cloth_green: T('cloth_linen', { color: 0x8fb070 }), cloth_blue: T('cloth_linen', { color: 0x5a78b8 }), turf: snow ? P(0xeef2f6, { rough: .95 }) : T('grass', { color: 0xd8e0c8 }), cloth_ochre: T('cloth_linen', { color: 0xe0b060 }),
    lamp: P(0xffe0a0, { emissive: 0xffc070, ei: day ? .45 : 2.4, thin: true }), water: new THREE.MeshStandardMaterial({ map: snow ? null : tex('m/water'), roughness: snow ? .3 : .1, metalness: .2, color: snow ? 0xdde8f4 : 0x9ab8c8 }),
    lead: P(0x5a6070, { metal: .5, rough: .4 }), copper: P(0x6a9f8a, { metal: .25, rough: .6 }), gold: P(0xd8a840, { metal: .7, rough: .35 }),
    stained: (() => { const m = T('stained', { emissive: 0xffffff, ei: day ? .55 : 1.5, rough: .3, color: 0x9098a8 }); m.emissiveMap = m.map; return m; })(),
    floor: seeThrough(new THREE.MeshStandardMaterial({ map: tex('m/floor_wood'), color: 0xa88a72, roughness: .9 })), fl_r: P(0xc8403a), fl_y: P(0xe8c040), fl_w: P(0xf0ece0), fl_p: P(0xb070c0), fl_g: P(0x4a7a38, { rough: 1 }),
    dust: P(0xb39a78), ice: P(0xdcecff, { rough: .2, metal: .1 }), flags: T('pave', { color: snow ? 0xe8ecf2 : 0xc8c4bc }), path: T('path', { rough: 1, color: snow ? 0xe8ecf2 : 0xffffff }), soil: T(snow ? 'snow' : 'dirt', { rough: 1, color: snow ? 0xe6e9ef : 0xb8a898 }), spoil: T('dirt', { rough: 1, color: 0x8c847c }), boat_b: P(0x5a88b8), boat_r: P(0xb85a44), boat_g: P(0x5a9a68), boat_w: P(0xe8e2d4), boat_in: T('floor_wood', { color: 0xd8b890 }),
    net: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#5a4a3a'; for (let i = 0; i < 32; i += 4) { g.fillRect(i, 0, 1, 32); g.fillRect(0, i, 32, 1); }
      const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return seeThrough(new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide, roughness: 1 }), false, false); })(),
  };
  // a setting's kit replaces the finishes (before the roof and awning variants below are cloned from them)
  // (its timbers open a little wider than the walls, as the plain ones do, and dark ones catch some moonlight: they stood
  // as black bars and spikes round the cut-out at night, Sonnet wuxia playtest, 2026-12-23)
  if (XK) for (const [k, m] of Object.entries(XK.mats(day))) { const bar = /^(beam|ridge_)/.test(k); O[k] = seeThrough(m, false, true, bar ? .35 : 0);
    if (bar && !day && !m.map && m.color.getHSL({}).l < .3) { m.emissive = new THREE.Color(0x3a4460); m.emissiveIntensity = .28; } }
  // per-building roof variants: the same tiles fired or weathered a little differently
  const TINT = { roof_terra: [0xffffff, 0xf0d8c8, 0xe0c0b0, 0xfff0e0], roof_slate: [0xffffff, 0xd8dce8, 0xc8ccd8, 0xe8e0e0], roof_brown: [0xffffff, 0xe8d8c8, 0xd0c0b0, 0xf8e8d0], roof_thatch: [0xffffff, 0xe8e0c8, 0xd8ccb0, 0xf0e8d0] };
  for (const k of ['cloth_red', 'cloth_teal', 'cloth_green', 'cloth_ochre', 'cloth_linen']) { O['sc_' + k] = seeThrough(O[k].clone()); O['sc_' + k].side = THREE.FrontSide; }
  for (const [k, ts] of Object.entries(TINT)) ts.forEach((c, i) => { const m = O[k].clone(); m.color.setHex(c); seeThrough(m); O[k + '#' + i] = m; });
  return O;
}

/** White road paint, worn through in places. */
let ROADPAINT = null; const roadPaint = () => { if (ROADPAINT) return ROADPAINT; const c = document.createElement('canvas'); c.width = 4; c.height = 28; const g = c.getContext('2d'); g.fillStyle = '#d8d4c4'; g.fillRect(0, 0, 4, 28); g.fillStyle = '#b4b0a2'; for (const [x, y, w] of [[0, 3, 1], [2, 8, 2], [1, 15, 1], [3, 20, 1], [0, 24, 2]]) g.fillRect(x, y, w, 1); for (const [x, y, w] of [[0, 0, 1], [3, 12, 1], [0, 18, 1], [2, 27, 2]]) g.clearRect(x, y, w, 1);
  ROADPAINT = new THREE.CanvasTexture(c); ROADPAINT.magFilter = ROADPAINT.minFilter = THREE.NearestFilter; ROADPAINT.generateMipmaps = false; ROADPAINT.colorSpace = THREE.SRGBColorSpace; return ROADPAINT; };
// ---------- the town ----------
const FOLK = XK?.folk || XK?.name || 'medieval';
const PACK_SET = FOLK === 'korean' || FOLK === 'japanese' ? 'eastern' : FOLK;   // a setting's asset packs: hanbok folk, eastern packs   // whose drawings the townsfolk wear
let world = null;
/** Raises a map of the town. It pauses (yield) between houses and between steps, so a map beside the party's is raised a
 *  little each frame and never holds the picture; buildWorld() raises one in a single go. */
function buildWorld(...args) { const work = raiseWorld(...args); for (;;) { const step = work.next(); if (step.done) return step.value; } }
function* raiseWorld(spec, day, season, arriveAt) {
  // a lake's shore, not the sea's (fork): greener, still water, timber banks and jetties, no quays or tide
  const LAKE = !!(spec.lake || spec.csite === 'lake');
  if (XK?.walls && spec.gen === 2 && !spec.cpop) spec = { ...spec, wallMode: XK.walls, setting: XK.name };   // the setting's walls: a full ring, only round the old town, or none
  const seed = spec.seed, P = spec.gen === 2 ? plan2(spec) : plan(spec), { at: at0, I, sq, ch, gh, r, ri, pick } = P, inG = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
  // this map's own cells are read from P.g, so a cell the scene changes (a trimmed churchyard, a pruned lane) reads the same everywhere (1920s panel r15 2026-12-31: a churchyard lost its wall)
  const at = (x, y) => (inG(x, y) && P.g ? P.g[I(x, y)] : at0(x, y));
  const { lots, lotId } = P.carved || carve(P);
  yield;
  // ---------- ground height: a hill crowned by the church, falling to the water; every building stands on a level platform ----------
  const HA = spec.ground === 'flat' ? 0 : P.brief ? 1 : P.rank >= 2 ? 7.5 : P.rank === 1 ? 4.5 : 2;
  const mid = P.walls ? (() => { let sx = 0, sy = 0, n = 0; for (let i = 0; i < MW * MH; i++) if (P.walls.ins[i]) { sx += i % MW; sy += (i / MW) | 0; n++; } return n ? [sx / n, sy / n] : [MW / 2, MH / 2]; })() : sq ? [(sq.x0 + sq.x1) / 2, (sq.y0 + sq.y1) / 2] : [MW / 2, MH / 2];
  const crest = ch ? [(ch.x + ch.w / 2) * .55 + mid[0] * .45, (ch.y + ch.d / 2) * .55 + mid[1] * .45] : mid;   // the church takes the high ground, the town spreads down from it
  const LOWK = new Set(['river', 'sea', 'stream', 'quay', 'pier', 'beach']), FLATW = new Set(['river', 'sea', 'stream']);
  const wd = new Int16Array(MW * MH).fill(999); { const q = []; for (let i = 0; i < MW * MH; i++) if (LOWK.has(P.g[i])) { wd[i] = 0; q.push(i); }
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % MW, y = (i / MW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!inG(X, Y) || wd[I(X, Y)] <= wd[i] + 1) continue; wd[I(X, Y)] = wd[i] + 1; q.push(I(X, Y)); } } }
  const wdAt = (x, y) => wd[I(Math.min(MW - 1, Math.max(0, x)), Math.min(MH - 1, Math.max(0, y)))];
  const sstep = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const OX = 10, OY = 8, NW = MW + 20, NH = MH + 14, HN = new Float32Array((NW + 1) * (NH + 1));
  for (let cz = -OY; cz <= NH - OY; cz++) for (let cx = -OX; cx <= NW - OX; cx++) { const dx = cx - crest[0], dz = (cz - crest[1]) * 1.1, d2 = dx * dx + dz * dz;
    const w = Math.min(wdAt(cx, cz), wdAt(cx - 1, cz), wdAt(cx, cz - 1), wdAt(cx - 1, cz - 1));
    HN[(cz + OY) * (NW + 1) + cx + OX] = HA * sstep(1, 7, w) * (.7 * Math.exp(-d2 / (16 * 16)) + .3 * Math.exp(-d2 / (34 * 34))); }
  if (HA && P.brief) { // a city map: the plan's corner heights (shared with the neighbouring maps), relative to this map's lowest corner
    const C = P.brief.corners, lo = Math.min(...C);
    for (let cz = -OY; cz <= NH - OY; cz++) for (let cx = -OX; cx <= NW - OX; cx++) { const u = Math.min(1, Math.max(0, cx / MW)), v = Math.min(1, Math.max(0, cz / MH));
      const hb = (C[0] * (1 - u) + C[1] * u) * (1 - v) + (C[3] * (1 - u) + C[2] * u) * v, w = Math.min(wdAt(cx, cz), wdAt(cx - 1, cz), wdAt(cx, cz - 1), wdAt(cx - 1, cz - 1));
      HN[(cz + OY) * (NW + 1) + cx + OX] = (hb - lo) * HK * sstep(0, 4, w); } }
  // the market takes the flattest ground and the churchyard is levelled: both pull the slope flat around them, so the streets leaving them steepen instead
  const levelTo = (want, rad) => { const dist = new Float32Array(MW * MH).fill(99), q = []; let sx = 0, sz = 0, n = 0;
    for (let i = 0; i < MW * MH; i++) if (want(P.g[i])) { dist[i] = 0; q.push(i); sx += i % MW + .5; sz += ((i / MW) | 0) + .5; n++; } if (!n) return;
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % MW, y = (i / MW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!inG(X, Y) || dist[I(X, Y)] <= dist[i] + 1) continue; dist[I(X, Y)] = dist[i] + 1; q.push(I(X, Y)); } }
    const cx0 = Math.round(sx / n), cz0 = Math.round(sz / n), lv = HN[(cz0 + OY) * (NW + 1) + cx0 + OX];
    for (let cz = -OY; cz <= NH - OY; cz++) for (let cx = -OX; cx <= NW - OX; cx++) { let d = 99; for (const [ax, az] of [[cx, cz], [cx - 1, cz], [cx, cz - 1], [cx - 1, cz - 1]]) if (inG(ax, az)) d = Math.min(d, dist[I(ax, az)]);
      const w = 1 - sstep(0, rad, d), k = (cz + OY) * (NW + 1) + cx + OX; HN[k] = HN[k] * (1 - w) + lv * w; } };
  if (HA) { levelTo((k) => k === 'square', 5); levelTo((k) => k === 'church' || k === 'yardC', 2.5); }
  // upper town and lower town: in a walled hill town the upper ground (about the top two fifths) stands a storey higher behind a retaining wall,
  // with garden terraces along its edge; the streets cut ramps through it
  const dropLot = new Set();
  if (HA && P.rank >= 2 && P.walls && !P.walls.old && !P.brief) { const at0 = (cx, cz) => HN[(cz + OY) * (NW + 1) + cx + OX], C = 1.6, inW = (x, y) => inG(x, y) && P.walls.ins[I(x, y)];
    const hs = []; for (let cz = 0; cz <= MH; cz++) for (let cx = 0; cx <= MW; cx++) if (inW(cx, cz)) hs.push(at0(cx, cz)); hs.sort((a, b) => a - b); const Lc = hs[Math.floor(hs.length * .6)];
    const up = (cx, cz) => at0(cx, cz) > Lc && (inW(cx, cz) || inW(cx - 1, cz) || inW(cx, cz - 1) || inW(cx - 1, cz - 1));
    const lift = []; for (let cz = 0; cz <= MH; cz++) for (let cx = 0; cx <= MW; cx++) if (up(cx, cz)) lift.push((cz + OY) * (NW + 1) + cx + OX);
    const edge = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = P.g[I(x, y)]; if (!inW(x, y) || !(k === 'yard' || k === 'out' || k === 'field' || k === 'lot')) continue; const u = [up(x, y), up(x + 1, y), up(x, y + 1), up(x + 1, y + 1)]; if (u.some(Boolean) && !u.every(Boolean)) edge.push(I(x, y)); }
    for (const i of edge) { if (P.g[i] === 'lot' && lotId[i] >= 0) dropLot.add(lotId[i]); }
    for (let i = 0; i < MW * MH; i++) if (P.g[i] === 'lot' && dropLot.has(lotId[i])) P.g[i] = 'yard';
    for (const i of edge) P.g[i] = 'cliff';
    for (const k of lift) HN[k] += C; }
  // no slope steeper than a stepped lane can climb where people walk: neighbouring corners at most G apart (between two cells nobody walks, a step stays a wall)
  const walkC = (x, y) => !inG(x, y) || WALKK.has(P.g[I(x, y)]);
  if (HA) { const G = .42; for (let it = 0; it < 80; it++) { let moved = 0; for (let cz = 0; cz <= NH; cz++) for (let cx = 0; cx <= NW; cx++) { const a = cz * (NW + 1) + cx, wx = cx - OX, wz = cz - OY;
      for (const b of [cx < NW ? a + 1 : -1, cz < NH ? a + NW + 1 : -1]) { if (b < 0) continue; if (b === a + 1 ? !walkC(wx, wz - 1) && !walkC(wx, wz) : !walkC(wx - 1, wz) && !walkC(wx, wz)) continue; const d = HN[b] - HN[a], ex = Math.abs(d) - G; if (ex <= 0) continue; const m = Math.sign(d) * ex / 2; HN[a] += m; HN[b] -= m; moved++; } } if (!moved) break; } }
  const hn = (cx, cz) => HN[(Math.min(NH - OY, Math.max(-OY, cz)) + OY) * (NW + 1) + Math.min(NW - OX, Math.max(-OX, cx)) + OX];
  const hnF = (x, z) => { const x0 = Math.floor(x), z0 = Math.floor(z), fx = x - x0, fz = z - z0; return (hn(x0, z0) * (1 - fx) + hn(x0 + 1, z0) * fx) * (1 - fz) + (hn(x0, z0 + 1) * (1 - fx) + hn(x0 + 1, z0 + 1) * fx) * fz; };
  const flat = new Float32Array(MW * MH).fill(NaN), lotPlat = lots.map((L) => { const [fx, fz] = L.f === 'S' ? [L.x + L.w / 2, L.y + L.d] : L.f === 'N' ? [L.x + L.w / 2, L.y] : L.f === 'E' ? [L.x + L.w, L.y + L.d / 2] : [L.x, L.y + L.d / 2]; return Math.round(hnF(fx, fz) * 20) / 20; });
  const chPlat = ch ? Math.round(hnF(ch.cx, ch.y + ch.d) * 20) / 20 : 0, ghPlat = gh ? Math.round(hnF(gh.x + gh.w / 2, gh.y + gh.d) * 20) / 20 : 0;
  const bPlat = new Map(); if (P.BLDS) { const GB = P.bid; for (const b of P.BLDS) { const dd = b.doors.find((q) => !q.water) || { x: b.x0 + b.W / 2, y: b.y0 + b.H }; const v = Math.round(hnF(dd.x + .5, dd.y + .5) * 20) / 20; bPlat.set(b.id, v);
    for (let y = b.y0; y < b.y0 + b.H; y++) for (let x = b.x0; x < b.x0 + b.W; x++) if (inG(x, y) && GB[I(x, y)] === b.id && (P.g[I(x, y)] === 'bld' || P.g[I(x, y)] === 'court')) flat[I(x, y)] = v; } }
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y), k = P.g[i];
    if (k === 'lot' && lotId[i] >= 0) flat[i] = lotPlat[lotId[i]]; else if (k === 'church') flat[i] = chPlat; else if (k === 'guild') flat[i] = ghPlat;
    else if (FLATW.has(k)) flat[i] = 0; else if (k === 'ditch') flat[i] = Math.floor((hn(x, y) + hn(x + 1, y) + hn(x, y + 1) + hn(x + 1, y + 1)) / 4 / .6) * .6 - .15; else if (k === 'cliff') flat[i] = Math.max(hn(x, y), hn(x + 1, y), hn(x, y + 1), hn(x + 1, y + 1)); else if (k === 'wall' || k === 'works' || k === 'bridge' || k === 'pier') flat[i] = (hn(x, y) + hn(x + 1, y) + hn(x, y + 1) + hn(x + 1, y + 1)) / 4; }
  const flatAt = (x, y) => inG(x, y) ? flat[I(x, y)] : NaN;
  const cornerOf = (x, y, cx, cz) => { const f = flatAt(x, y); return f === f ? f : hn(cx, cz); };
  const hAt = (px, pz) => { const f = flatAt(Math.floor(px), Math.floor(pz)); return f === f ? f : hnF(px, pz); };
  const scene = new THREE.Scene();
  const sky = day ? (HAUNT ? 0x8e9a98 : 0xa9c4dc) : HAUNT ? 0x0a1014 : 0x0e1428; scene.background = new THREE.Color(sky); scene.fog = HAUNT ? new THREE.Fog(sky, 11, 28) : new THREE.Fog(sky, 18, 40);
  const Mt = mats(day, season), Bk = Buckets(), { quad, quadF, tri, cube, geo, V, group } = Bk;
  if (LAKE && !Mt.lakeWater) { Mt.lakeWater = Mt.water.clone(); if (season !== 'winter') { Mt.lakeWater.color.setHex(0x6f9c80); Mt.lakeWater.roughness = .05; } }
  // open water off a city of our own day: bright under the sky, not the deep green of a pond (a black Lake Michigan, 2026-12-26)
  if (spec.plan && !Mt.openWater) { Mt.openWater = Mt.water.clone(); Object.assign(Mt.openWater, { roughness: .35, metalness: 0, emissiveMap: Mt.water.map }); Mt.openWater.color.setHex(LAKE ? 0xc4e4f4 : 0xb8d4ec); Mt.openWater.emissive.setHex(day ? 0x4f9ac8 : 0x142c44); Mt.openWater.emissiveIntensity = day ? .9 : .5; }
  const snow = season === 'winter', autumn = season === 'autumn';
  const lights = [], solids = [], blockedCell = new Set(), openCell = new Set(), zoneName = new Map(), seatsAt = [];   // openCell: building cells the party may walk (the guildhall's arcade)
  const LK = XK?.lightK ?? 1, addLight = (x, y, z, power, dist, color = LC, prio = 1) => lights.push({ x, y: y + (Bk.lift ?? hAt(x, z)), z, power: power * LK, dist, color, prio });

  // ground: merged per texture, 4-cell texture span
  // a village compound keeps to the ground round its hall (eastern panels r8-r10 2026-12-31: the village temple's court filled a third of the map, palace-sized):
  // court cells more than one from the hall go back to open garden ground (eastern panels r16-r17 2026-12-31: still palace-sized at three)
  // the planned buildings in this map's own cells: gen2 keeps them in whole-town cells (every churchyard and compound in a town of several maps was trimmed away,
  // and its gate and path were scored from a door in another map: fantasy, 1920s and eastern panels r15-r16 2026-12-31: the town church had no churchyard)
  const G2B = P.gen2 ? P.gen2.buildings.map((b) => { const ox = P.ox | 0, oy = P.oy | 0; return { ...b, x0: b.x0 - ox, y0: b.y0 - oy, cx: b.cx - ox, cy: b.cy - oy, doors: (b.doors || []).map((d) => ({ ...d, x: d.x - ox, y: d.y - oy })), box: b.box && { ...b.box, x0: b.box.x0 - ox, y0: b.box.y0 - oy } }; }) : [];
  if (XK?.paper && (P.rank | 0) === 0 && P.gen2 && P.apr) for (const b of G2B) { if (!b.apron || b.apron === 'market' || b.apron === 'tenter') continue;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue; const dx = Math.max(b.x0 - x, x - (b.x0 + b.W - 1), 0), dy = Math.max(b.y0 - y, y - (b.y0 + b.H - 1), 0); if (Math.max(dx, dy) > 1) { P.g[i] = 'yard'; P.apr[i] = -1; } } }
  // a lane that leads nowhere goes back to grass (modern panels r12-r14 2026-12-31: lanes and paved strips ending in open grass): a way cell with one way
  // neighbour or none, no house, plot or building beside it and off the map's edge is pruned, again and again until every stub is gone
  if (P.gen2) { const PR = new Set(['lane', 'alley', 'street', 'road']), WY = new Set(['lane', 'alley', 'street', 'road', 'main', 'square', 'bridge', 'quay', 'gate']), HS = new Set(['lot', 'bld', 'court', 'wall', 'yardC']);
    for (let pass = 0; pass < 40; pass++) { let n = 0;
      for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { const i = I(x, y); if (!PR.has(P.g[i])) continue; let w = 0, h = false;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = P.g[I(x + dx, y + dy)]; if (WY.has(k)) w++; if (HS.has(k)) h = true; }
        if (w <= 1 && !h) { P.g[i] = 'yard'; n++; } }
      if (!n) break; } }
  // a churchyard is a few grave rows wider than its church (1920s and modern panels r13-r14 2026-12-31: a village churchyard bigger than the village centre)
  if (!XK?.paper && P.gen2 && P.apr) for (const b of G2B) { if (b.apron !== 'burial') continue; const lim = /^(cyber|space|scrap)$/.test(XK?.name || '') ? -1 : (P.rank | 0) === 0 ? 2 : 3;   /* a stack, a colony or a salvage town keeps no churchyard: its meeting hall stands on open ground, not in an empty walled ring (cyber panels r15-r17, scrap panels r16-r17 2026-12-31) */
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue; const ds = (Math.floor(seed / 2) % 4 + 4) % 4, sh = seed % 3 === 0 ? (ds + 1) % 4 : -1, dp = lim + 3, sd = (k) => k === ds ? dp : k === sh ? lim - 1 : lim, lL = sd(0), lR = sd(1), lT = sd(2), lB = sd(3);   /* each churchyard deeper on its own side (1920s rewrite panels 1-2 2027-01-01: the same rectangle round every church) */
      if (b.x0 - x > (lim < 0 ? lim : Math.max(1, lL)) || x - (b.x0 + b.W - 1) > (lim < 0 ? lim : Math.max(1, lR)) || b.y0 - y > (lim < 0 ? lim : Math.max(1, lT)) || y - (b.y0 + b.H - 1) > (lim < 0 ? lim : Math.max(1, lB))) { P.g[i] = 'yard'; P.apr[i] = -1; } } }
  // the churchyard takes a shape of its own by town (fantasy panels r5-r6 2027-01-01: every church in the same walled rectangle): the old rectangle, cut corners, or an oval round the church
  if ((!XK || XK.name === 'twenties') && P.gen2 && P.apr) for (const b of G2B) { if (b.apron !== 'burial') continue; const kind = ((seed >> 1) + (b.id | 0)) % 3; if (kind === 0) continue;
    let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < 0) continue; const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2, rx = (x1 - x0 + 1) / 2 + .35, ry = (y1 - y0 + 1) / 2 + .35, ch = Math.max(2, Math.round(Math.min(rx, ry) * .45));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue; if (x >= b.x0 - 1 && x <= b.x0 + b.W && y >= b.y0 - 1 && y <= b.y0 + b.H) continue;   // never off the church's own foot
      const out = kind === 2 ? ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 > 1 : Math.min(x - x0, x1 - x) + Math.min(y - y0, y1 - y) < ch;
      if (out && !(b.doors || []).some((d) => Math.abs(d.x - x) + Math.abs(d.y - y) <= 1)) { P.g[i] = 'yard'; P.apr[i] = -1; } } }
  /* a colony plates and a stack paves only the ground it uses (space panels r8-r16, cyber panels r14-r16 2026-12-31: wide empty plated or paved lots with only lamps,
     and the plating's stepped diamond edge): yard ground more than two cells from any building, plot or way goes back to open ground */
  if ((XK?.name === 'space' || XK?.name === 'cyber') && P.gen2) { const USE = new Set(['bld', 'lot', 'court', 'main', 'street', 'lane', 'alley', 'road', 'square', 'bridge', 'quay', 'gate', 'wall', 'works']), d = new Int16Array(MW * MH).fill(99), q = [];
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (USE.has(P.g[I(x, y)])) { d[I(x, y)] = 0; q.push(I(x, y)); }
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % MW, y = (i / MW) | 0; if (d[i] >= 3) continue; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= MW || ny >= MH) continue; const j = I(nx, ny); if (d[j] > d[i] + 1) { d[j] = d[i] + 1; q.push(j); } } }
    for (let i = 0; i < MW * MH; i++) if (P.g[i] === 'yard' && d[i] > 2) P.g[i] = 'out'; }
  const GT = { cliff: 'grass', main: 'setts', road: 'path', street: 'cobble', alley: 'cobble', lane: 'dirt', square: 'pave', yard: 'grass', yardC: 'grass', out: 'grass', lot: 'dirt', church: 'pave', guild: 'pave', wall: 'dirt', bridge: 'floor_wood', ditch: 'water', river: 'water', stream: 'water', sea: 'sea', quay: 'setts', pier: 'floor_wood', beach: 'sand', field: 'field', works: 'dirt', spoil: 'dirt', bld: 'pave', court: 'pave' };
  if (LAKE) GT.beach = 'path';
  // a village is a green with dirt lanes, not a paved little town; a churchyard is grass (town panel 2026-12-31)
  if (P.rank === 0 && P.basis === 'fishing' && XK && XK.name !== 'space' && XK.name !== 'cyber') Object.assign(GT, { square: 'path', main: XK.name === 'twenties' ? 'cobble' : 'path' });   // a fish camp's hard is shingle and cobbles, no paved plaza (Pixelforge playtest 2026-12-31)
  if (!XK && !spec.plan) { GT.church = 'grass'; if (P.rank === 0) Object.assign(GT, { square: 'grass', main: 'path', street: 'dirt', alley: 'dirt' }); }
  if (XK) Object.assign(GT, XK.gt);
  if ((P.rank | 0) === 0 && XK?.name === 'cyber') Object.assign(GT, { lane: 'dirt', alley: 'dirt', street: 'path', road: 'path', lot: 'dirt', yard: 'dirt', yardC: 'path' });   // fringe lanes are gravel and dirt round bare-earth plots, the through road stays tarmac (cyber rewrite panels 1-2 2027-01-01)
  if (S.stilts) for (const k of ['main', 'road', 'street', 'alley', 'lane', 'lot', 'square', 'bld', 'court']) GT[k] = 'floor_wood';   // walks of planks from house to house
  const XG = XK ? XK.ground(day) : {};   // a lake's shore is shingle and gravel, not sand
  const TEXF = { sand: 'snow', field: 'dirt', riser: 'ashlar' };   // ground kinds that reuse a texture under a tint
  const byTex = {};
  const planeAt = (x, y, h, span, dip) => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(x + .5, h, y + .5);
    const uv = g.attributes.uv, pos = g.attributes.position; let bent = !!dip; for (let k = 0; k < uv.count; k++) { const cx = Math.round(pos.getX(k)), cz = Math.round(pos.getZ(k)), e = cornerOf(x, y, cx, cz); if (e) { pos.setY(k, h + e); bent = true; } uv.setXY(k, pos.getX(k) / span, -pos.getZ(k) / span); if (dip && dip(cx, cz)) pos.setY(k, -.34); }
    if (bent) g.computeVertexNormals(); return g; };
  // steep lanes are stepped: treads level along the climb, risers facing downhill (the street level under them stays the smooth ramp people walk)
  const STEPK = new Set(['alley', 'lane', 'street']);
  const stepAt = (x, y, span) => { const f = flatAt(x, y); if (f === f) return null; const c00 = hn(x, y), c10 = hn(x + 1, y), c01 = hn(x, y + 1), c11 = hn(x + 1, y + 1);
    const gx = ((c10 + c11) - (c00 + c01)) / 2, gz = ((c01 + c11) - (c00 + c10)) / 2, alongZ = Math.abs(gz) >= Math.abs(gx), g = alongZ ? gz : gx; if (Math.abs(g) < .3) return null;
    const N = Math.max(2, Math.round(Math.abs(g) / .2)), hb = (wx, wz) => { const fx = wx - x, fz = wz - y; return (c00 * (1 - fx) + c10 * fx) * (1 - fz) + (c01 * (1 - fx) + c11 * fx) * fz; };
    const P2 = (u, sv) => alongZ ? [x + u, y + sv] : [x + sv, y + u], T = { pos: [], nor: [], uv: [], idx: [] }, R = { pos: [], nor: [], uv: [], idx: [] }; let pos, nor, uv, idx; const use = (o) => { ({ pos, nor, uv, idx } = o); };
    const face = (pts, nd, uvf) => { const [a, b, c] = pts, n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)); let q = pts; if (n.dot(nd) < 0) q = [pts[3], pts[2], pts[1], pts[0]];
      const nn = new THREE.Vector3().subVectors(q[1], q[0]).cross(new THREE.Vector3().subVectors(q[2], q[0])).normalize(), o = pos.length / 3; for (const p of q) { pos.push(p.x, p.y, p.z); nor.push(nn.x, nn.y, nn.z); const [u0, v0] = uvf(p); uv.push(u0 / span, v0 / span); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); };
    const ht = (j, u) => { const [wx, wz] = P2(u, j / (N - 1)); return hb(wx, wz); }, up = new THREE.Vector3(0, 1, 0), down = alongZ ? new THREE.Vector3(0, 0, Math.sign(g)) : new THREE.Vector3(Math.sign(g), 0, 0);
    for (let j = 0; j < N; j++) { const s0 = j / N, s1 = (j + 1) / N, pts = [[0, s0], [1, s0], [1, s1], [0, s1]].map(([u, sv]) => { const [wx, wz] = P2(u, sv); return new THREE.Vector3(wx, ht(j, u), wz); }); use(T); face(pts, up, (p) => [p.x, -p.z]); use(R);
      if (j < N - 1) { const r = [0, 1].flatMap((u) => { const [wx, wz] = P2(u, s1); return [new THREE.Vector3(wx, ht(j, u), wz), new THREE.Vector3(wx, ht(j + 1, u), wz)]; }); face([r[0], r[2], r[3], r[1]], (alongZ ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0)).multiplyScalar(ht(j + 1, .5) < ht(j, .5) ? 1 : -1), (p) => [alongZ ? p.x : p.z, p.y]); } }
    const mk = (o) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); geo.setIndex(o.idx); return geo; }; return [mk(T), mk(R)]; };
  // the beach runs down into the water: corners touching the sea sink to the waterline
  const EB = P.brief ? P.brief.edges : null, gx0 = EB && EB.w.exists ? 0 : -8, gx1 = EB && EB.e.exists ? MW : MW + 8, gy0 = EB && EB.n.exists ? 0 : -6, gy1 = EB && EB.s.exists ? MH : MH + 4;
  // the open-ground corner of a field cell with open ground on two touching sides: the triangle (counter-clockwise from above) to cover in grass
  const fieldCut = (x, y) => { const op = (dx, dy) => { const q = at(x + dx, y + dy); return q === 'out' || q === 'yard'; }; if ((x * 7 + y * 11) % 3 === 0) return null;
    if (op(-1, 0) && op(0, -1) && !op(1, 0) && !op(0, 1)) return [[x, y], [x, y + 1], [x + 1, y]];
    if (op(1, 0) && op(0, -1) && !op(-1, 0) && !op(0, 1)) return [[x + 1, y], [x, y], [x + 1, y + 1]];
    if (op(-1, 0) && op(0, 1) && !op(1, 0) && !op(0, -1)) return [[x, y + 1], [x + 1, y + 1], [x, y]];
    if (op(1, 0) && op(0, 1) && !op(-1, 0) && !op(0, -1)) return [[x + 1, y + 1], [x + 1, y], [x, y + 1]];
    return null; };
  // a colony's plating meets the open ground on the slant too (space panels r8-r9 2026-12-31: the stepped edge of the plating stood out against the ground)
  const plateCut = (x, y) => { if (XK?.name !== 'space') return null; const op = (dx, dy) => at(x + dx, y + dy) === 'out';
    if (op(-1, 0) && op(0, -1) && !op(1, 0) && !op(0, 1)) return [[x, y], [x, y + 1], [x + 1, y]];
    if (op(1, 0) && op(0, -1) && !op(-1, 0) && !op(0, 1)) return [[x + 1, y], [x, y], [x + 1, y + 1]];
    if (op(-1, 0) && op(0, 1) && !op(1, 0) && !op(0, -1)) return [[x, y + 1], [x + 1, y + 1], [x, y]];
    if (op(1, 0) && op(0, 1) && !op(-1, 0) && !op(0, -1)) return [[x + 1, y + 1], [x + 1, y], [x, y + 1]];
    return null; };
  /* a bend in a grown town's way is worn round, not a square step (fantasy, eastern and scrap panels r9-r18 2026-12-31: streets like staircases of square cells):
     where a lane, street or road turns, the open ground inside the bend takes the way's surface on the slant and the way's outer corner goes back to the ground */
  const OPENK = new Set(['yard', 'out', 'green', 'field']), BENDK = new Set(['lane', 'street', 'road', 'main', 'alley']), bendOK = !XK || XK.name === 'eastern' || XK.name === 'scrap' || XK.name === 'twenties';   // (1920s rewrite panels 1-4 2027-01-01: the meandering road drawn as square dog-leg steps)
  const CORN = [[-1, 0, 0, -1, (x, y) => [[x, y], [x, y + 1], [x + 1, y]]], [1, 0, 0, -1, (x, y) => [[x + 1, y], [x, y], [x + 1, y + 1]]], [-1, 0, 0, 1, (x, y) => [[x, y + 1], [x + 1, y + 1], [x, y]]], [1, 0, 0, 1, (x, y) => [[x + 1, y + 1], [x + 1, y], [x, y + 1]]]];
  const bendCut = (x, y, k) => { if (!bendOK || !inG(x, y)) return null;
    if (OPENK.has(k)) { for (const [ax, ay, bx, by, tri3] of CORN) { const ka = at(x + ax, y + ay), kb = at(x + bx, y + by); if (BENDK.has(ka) && ka === kb && at(x + ax + bx, y + ay + by) === ka && !BENDK.has(at(x - ax, y - ay)) && !BENDK.has(at(x - bx, y - by))) return [tri3(x, y), GT[ka] || 'dirt']; } }
    else if (BENDK.has(k)) { for (const [ax, ay, bx, by, tri3] of CORN) { const ka = at(x + ax, y + ay), kb = at(x + bx, y + by); if (OPENK.has(ka) && OPENK.has(kb) && OPENK.has(at(x + ax + bx, y + ay + by)) && at(x - ax, y - ay) === k && at(x - bx, y - by) === k && !(OPENK.has(at(x - 2 * ax, y - 2 * ay)) && OPENK.has(at(x - ax + bx, y - ay + by))) && !(OPENK.has(at(x - 2 * bx, y - 2 * by)) && OPENK.has(at(x + ax - bx, y + ay - by)))) return [tri3(x, y), GT[ka] || 'grass']; } }
    return null; };
  // one face, wound to face up (panels 2027-01-01: both windings together drew black wedges at every slanted corner, the face under it shadowing the one above)
  const upTri = (pts) => { const [a, b, c] = pts, ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); return ny > 0 ? [0, 1, 2] : [0, 2, 1]; };
  const seaCorner = (cx, cz) => [[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([dx, dy]) => at(cx + dx, cz + dy) === 'sea');
  // regolith shut inside the plating is plated over (space rewrite panel 1 2027-01-01: bare pockets inside the town): ground open to the map's edge stays bare
  const spIn = XK?.name === 'space' ? (() => { const SOFT = new Set(['out', 'field', 'cliff', 'green']), seen = new Uint8Array(MW * MH), q = [];
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if ((x === 0 || y === 0 || x === MW - 1 || y === MH - 1) && SOFT.has(at(x, y))) { seen[I(x, y)] = 1; q.push(x, y); }
    while (q.length) { const y = q.pop(), x = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= MW || ny >= MH || seen[I(nx, ny)] || !SOFT.has(at(nx, ny))) continue; seen[I(nx, ny)] = 1; q.push(nx, ny); } }
    const o = new Uint8Array(MW * MH); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'out' && !seen[I(x, y)]) o[I(x, y)] = 1; return o; })() : null;
  for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { const k = at(x, y); let t = GT[k] || 'grass'; if (spIn && inG(x, y) && spIn[I(x, y)]) t = GT.lot || 'pave';
    if (k === 'yard' && ((x * 7 + y * 13) % 5 === 0) && (!XK || XK.roof !== 'flat') && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => /^(lot|bld)$/.test(at(x + dx, y + dy) || '')) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(x + dx, y + dy) === 'yard')) t = 'dirt';   /* worn ground only by a house's back door, not lone dirt squares across open ground (scrap panels r13-r18, fantasy r18 2026-12-31: chequered dirt cells) */
    if (k === 'bld' && (!XK || XK.name === 'twenties' || XK.name === 'modern') && P.BLDS && inG(x, y)) { const bb = P.BLDS.find((q) => q.id === P.bid[I(x, y)]); if (bb && /^(parish|chapel)$/.test(bb.type)) t = 'grass'; }   // a church's plot round its walls is churchyard turf, not a paved platform (fantasy panel r5)   // a farmyard's worn patches; a modern garden stays lawn
    if (snow && (t === 'grass' || t === 'dirt' || t === 'path' || t === 'field' || t === 'sand')) t = 'snow';
    const stp = HA && STEPK.has(k) ? stepAt(x, y, 4) : null;
    if (stp) (byTex.riser = byTex.riser || []).push(stp[1]);
    (byTex[t] = byTex[t] || []).push(stp ? stp[0] : planeAt(x, y, WATERK.has(k) ? -.35 : 0, t === 'water' || t === 'sea' ? 1 : 4, k === 'beach' ? seaCorner : null));
    // a field's corner where it meets open ground on two sides is cut on the slant (panels r6-r8 2026-12-31: every field edge stepped like a staircase)
    if ((k === 'field' || k === 'yard' || k === 'yardC') && !snow) { const cc = k === 'field' ? fieldCut(x, y) : spIn && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inG(x + dx, y + dy) && spIn[I(x + dx, y + dy)]) ? null : plateCut(x, y); if (cc) { const ot = GT.out || 'grass', g = new THREE.BufferGeometry(), pts = cc.map(([cx, cz]) => [cx, .008 + (cornerOf(x, y, cx, cz) || 0), cz]);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(pts.flatMap(([px, , pz]) => [px / 4, -pz / 4]), 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex(upTri(pts));   // both windings: it shows from above whichever way the corners run
      (byTex[ot] = byTex[ot] || []).push(g); } }
    if (!snow) { const bc = bendCut(x, y, k); if (bc) { const [cc, ot] = bc, g = new THREE.BufferGeometry(), pts = cc.map(([cx, cz]) => [cx, .01 + (cornerOf(x, y, cx, cz) || 0), cz]);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(pts.flatMap(([px, , pz]) => [px / 4, -pz / 4]), 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex(upTri(pts));
      (byTex[ot] = byTex[ot] || []).push(g); } }
    // seams: where this map meets a neighbour, a skirt hangs down from the edge so a small height step between the two maps never opens a crack onto the sky
    if (EB) for (const [sd, on, a, b] of [['w', x === 0, [x, y + 1], [x, y]], ['e', x === MW - 1, [x + 1, y], [x + 1, y + 1]], ['n', y === 0, [x, y], [x + 1, y]], ['s', y === MH - 1, [x + 1, y + 1], [x, y + 1]]]) { if (!on || !EB[sd].exists) continue;
      const h0 = WATERK.has(k) ? -.35 : 0, ya = h0 + (cornerOf(x, y, a[0], a[1]) || 0), yb = h0 + (cornerOf(x, y, b[0], b[1]) || 0), g = new THREE.PlaneGeometry(1, 1), p = g.attributes.position, uv = g.attributes.uv;
      const V4 = [[a[0], ya, a[1]], [b[0], yb, b[1]], [a[0], ya - 2.5, a[1]], [b[0], yb - 2.5, b[1]]]; V4.forEach((v, i) => { p.setXYZ(i, v[0], v[1], v[2]); uv.setXY(i, (v[0] + v[2]) / 4, v[1] / 4); }); g.computeVertexNormals(); const g2 = g.clone(); g2.setIndex([...g.index.array].reverse()); g2.computeVertexNormals(); (byTex[t] = byTex[t] || []).push(g, g2); }
    if (!stp && (autumn && (t === 'grass' || t === 'cobble' || t === 'pave' || t === 'dirt') && ((x * 5 + y * 3) % 4 !== 0)) || (snow && t !== 'snow' && t !== 'water' && t !== 'sea')) (byTex[snow ? (t === 'pave' ? 'snowdust' : 'snowfull') : 'leaves_fall'] = byTex[snow ? (t === 'pave' ? 'snowdust' : 'snowfull') : 'leaves_fall'] || []).push(planeAt(x, y, .004, 4)); }
  const groundTint = { riser: 0x9a9088, sand: 0xe2c48e, field: autumn ? 0xc8a070 : 0xb09070, grass: autumn ? 0xd8c07a : 0xffffff, dirt: snow ? 0xdde2ea : 0xffffff, cobble: snow ? 0xc8ccd4 : 0xffffff, setts: snow ? 0xc8ccd4 : 0xffffff, pave: snow ? 0xd8dce4 : 0xffffff, path: snow ? 0xe0e4ec : 0xffffff };
  if (XK?.tint) Object.assign(groundTint, XK.tint);
  for (const [t, geos] of Object.entries(byTex)) { yield; const over = t === 'leaves_fall' || t === 'snowdust';
    if (t === 'snowfull') { const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ map: tex('m/snow'), roughness: .9 })); m.receiveShadow = true; scene.add(m); continue; }   // lanes in shade keep their snow: bare cobbles read as black holes
    if (t === 'snowdust') { const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ map: tex('m/snowpatch'), alphaTest: .5, roughness: .9 })); m.receiveShadow = true; scene.add(m); continue; }
    const mat = XG[t] && !snow ? XG[t] : t === 'sea' ? (Mt.openWater && !snow ? Mt.openWater : LAKE ? Mt.lakeWater : Mt.water) : t === 'water' ? (snow ? new THREE.MeshStandardMaterial({ color: 0xc8d8e8, roughness: .3, metalness: .1 }) : Mt.water) : new THREE.MeshStandardMaterial({ map: tex('m/' + (t === 'snowdust' ? 'snow' : TEXF[t] || t)), roughness: t === 'pave' ? .75 : .95, color: groundTint[t] ?? 0xffffff, transparent: over, opacity: t === 'snowdust' ? .55 : 1, alphaTest: t === 'leaves_fall' ? .5 : 0, depthWrite: !over });
    const m = new THREE.Mesh(mergeGeometries(geos), mat); m.receiveShadow = true; scene.add(m); }
  // past the map's open sides the land goes on: a frame of the outer ground out to the fog, so a camera near an edge (the
  // party comes in at the gate) never shows the grey void under the town (panel 2027-01-01, every setting)
  { const ot = snow ? 'snowfull' : GT.out || 'grass', F = 40, geos = [];
    for (const [x0, z0, x1, z1, sd] of [[-F, -F, MW + F, 0, 'n'], [-F, MH, MW + F, MH + F, 's'], [-F, 0, 0, MH, 'w'], [MW, 0, MW + F, MH, 'e']]) { if (EB?.[sd]?.exists) continue;
      const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, -.02, (z0 + z1) / 2);
      const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4); geos.push(g); }
    if (geos.length) { const mat = ot === 'snowfull' ? new THREE.MeshStandardMaterial({ map: tex('m/snow'), roughness: .9 }) : XG[ot] && !snow ? XG[ot] : new THREE.MeshStandardMaterial({ map: tex('m/' + (TEXF[ot] || ot)), roughness: .95, color: groundTint[ot] ?? 0xffffff });
      const m = new THREE.Mesh(mergeGeometries(geos), mat); m.receiveShadow = true; scene.add(m); } }
  // a modern street's painted line: one dash after another down its middle, the way the street runs (the owner, 2026-12-26:
  // they were part of the asphalt's picture, so they ran north to south everywhere, wherever that picture fell)
  if (XK?.name === 'modern' && !snow) { const ROADK = new Set(['main', 'street', 'road', 'bridge']), is = (x, y) => ROADK.has(at(x, y)), LANEK = new Set(['lane', 'alley']), beside = (x, y) => LANEK.has(at(x, y)), geos = [], gox = P.ox ?? 0, goy = P.oy ?? 0;
    // the run of roadway across a cell, sideways to the street: where it starts and how wide it is (0: wider than a street, so a crossing or no street this way)
    // (a lane that runs along the street is the same asphalt, so the street looks that much wider; one that only meets it is not)
    const paved = (x, y, v) => is(x, y) || (beside(x, y) && [-2, -1, 1, 2].every((d) => { const X = v ? x : x + d, Y = v ? y + d : y; return beside(X, Y) || is(X, Y); }));
    const across = (x, y, v) => { if (!paved(x, y, v)) return [0, 0]; let a = 0, b = 0, r = is(x, y) ? 1 : 0; const next = (d) => { const X = v ? x + d : x, Y = v ? y : y + d; if (!paved(X, Y, v)) return false; if (is(X, Y)) r++; return true; }; while (a < 5 && next(-a - 1)) a++; while (b < 5 && next(b + 1)) b++; const w = a + b + 1; return r >= 2 && w <= 4 ? [(v ? x : y) - a, w] : [0, 0]; };
    for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) for (const v of [true, false]) { if (((v ? y + goy : x + gox) & 1) !== 0) continue; const [s, w] = across(x, y, v), u = v ? x : y; if (!w || u !== s + (w >> 1)) continue;
      const dx = v ? 0 : 1, dy = v ? 1 : 0; if (![-1, 1].every((d) => { const [s2, w2] = across(x + dx * d, y + dy * d, v); return s2 === s && w2 === w; })) continue;   // not on a crossing nor where the street steps aside
      if (HA && STEPK.has(at(x, y)) && stepAt(x, y, 4)) continue;
      const mid = s + w / 2, g = new THREE.PlaneGeometry(.09, .9).rotateX(-Math.PI / 2); if (!v) g.rotateY(Math.PI / 2); g.translate(v ? mid : x + .5, 0, v ? y + .5 : mid); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hAt(p.getX(i), p.getZ(i)) + .012); g.computeVertexNormals(); geos.push(g); }
    if (geos.length) { const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ map: roadPaint(), alphaTest: .5, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; scene.add(m); } }
  for (const t of Object.keys(byTex)) delete byTex[t];   // merged above; the loose squares held another 32 MB
  // a town on stilts stands in a marsh: reeds along its walks and lily pads on the still water between them
  if (S.stilts) { const M = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), R3 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    const dry = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([dx, dy]) => !WATERK.has(at(x + dx, y + dy))), reeds = [], pads = [];
    for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { if (at(x, y) !== 'sea') continue; const n = (x + 40) * 971 + (y + 40) * 13, by = dry(x, y);
      if (R3(n) < (by ? .3 : .09)) for (let i = 0; i < 9; i++) reeds.push([x + .5 + (R3(n + i * 3 + 1) - .5) * .8, y + .5 + (R3(n + i * 3 + 2) - .5) * .8, .55 + R3(n + i * 3 + 3) * .75, R3(n + i * 5)]);
      else if (!snow && R3(n + 7) < .16) for (let i = 0; i < 3; i++) pads.push([x + R3(n + i * 3 + 21), y + R3(n + i * 3 + 22), .16 + R3(n + i * 3 + 23) * .16, R3(n + i)]); }
    const lay = (geo, list, cols, put) => { if (!list.length) return; const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide }), list.length), c = new THREE.Color();
      list.forEach((e, i) => { put(e); m.setMatrixAt(i, M); m.setColorAt(i, c.set(cols[Math.floor(e[3] * cols.length)])); }); m.castShadow = geo.type !== 'CircleGeometry'; m.receiveShadow = true; scene.add(m); };
    lay(new THREE.ConeGeometry(.035, 1, 4), reeds, snow || autumn ? [0xb89a58, 0xa08048, 0xc8ac68, 0x8c7a44] : [0x6c8a3c, 0x7f9a48, 0x587a34, 0xa09a50], ([x, z, h, r]) => M.compose(V(x, -.35 + h / 2, z), Q4.setFromEuler(new THREE.Euler((r - .5) * .35, 0, (((r * 7) % 1) - .5) * .35)), V(1, h, 1)));
    lay(new THREE.CircleGeometry(1, 9, .3, 5.7), pads, autumn ? [0x7a8a3a, 0x94823a, 0x5f7a38] : [0x4f8a48, 0x3f7a40, 0x6a9a4c], ([x, z, h, r]) => M.compose(V(x, -.33, z), Q4.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, r * 6.28)), V(h, h, 1))); }
  // banks: dressed stone where water meets land, timber under piers; the beach slopes in on its own
  for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { if (!WATERK.has(at(x, y))) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = at(x + dx, y + dy); if (WATERK.has(n) || n === 'beach') continue; const k = n === 'pier' || (LAKE && !spec.cpop) ? 'wood' : 'stone';
      if (dy < 0) cube(k, x, -.4, y - .08, x + 1, .02, y, 32, 32, 'b'); else if (dy > 0) cube(k, x, -.4, y + 1, x + 1, .02, y + 1.08, 32, 32, 'b');
      else if (dx < 0) cube(k, x - .08, -.4, y, x, .02, y + 1, 32, 32, 'b'); else cube(k, x + 1, -.4, y, x + 1.08, .02, y + 1, 32, 32, 'b'); } }
  // terraces: where one cell's ground stands above its neighbour's (a house platform, a churchyard wall, a cut into the hill) a dressed-stone face fills the step
  Bk.setLift(0);
  for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { if (WATERK.has(at(x, y))) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, nk = at(nx, ny); if (WATERK.has(nk) && nk !== 'ditch') continue; const deep = nk === 'ditch' ? .42 : .02;
      const c0 = dx > 0 ? [x + 1, y] : dx < 0 ? [x, y] : dy > 0 ? [x, y + 1] : [x, y], c1 = dx > 0 ? [x + 1, y + 1] : dx < 0 ? [x, y + 1] : dy > 0 ? [x + 1, y + 1] : [x + 1, y];
      const a0 = cornerOf(x, y, c0[0], c0[1]), a1 = cornerOf(x, y, c1[0], c1[1]), b0 = cornerOf(nx, ny, c0[0], c0[1]), b1 = cornerOf(nx, ny, c1[0], c1[1]);
      if (a0 < b0 - 1e-3 || a1 < b1 - 1e-3 || Math.max(a0 - b0, a1 - b1) < .03) continue;
      const p0 = V(c0[0], b0 - deep, c0[1]), p1 = V(c1[0], b1 - deep, c1[1]), p2 = V(c1[0], a1, c1[1]), p3 = V(c0[0], a0, c0[1]), out = V(nx + .5, (a0 + b0) / 2, ny + .5);
      const n = new THREE.Vector3().subVectors(p1, p0).cross(new THREE.Vector3().subVectors(p3, p0)), m = p0.clone().add(p1).add(p2).add(p3).multiplyScalar(.25);
      if (n.dot(new THREE.Vector3().subVectors(out, m)) < 0) quad('ashlar', p1, p0, p3, p2, 64, 64); else quad('ashlar', p0, p1, p2, p3, 64, 64);
      if (at(x, y) === 'cliff' && Math.min(a0 - b0, a1 - b1) > 1) { const t = Math.min(a0, a1), ix = dx > 0 ? -.16 : dx < 0 ? .16 : 0, iz = dy > 0 ? -.16 : dy < 0 ? .16 : 0; cube('ashlar', Math.min(c0[0], c1[0], c0[0] + ix), t, Math.min(c0[1], c1[1], c0[1] + iz), Math.max(c0[0], c1[0], c0[0] + ix), t + .42, Math.max(c0[1], c1[1], c0[1] + iz), 64, 64, 'b'); } } }
  // weirs: where the moat steps down the hill, a stone sill holds back each pool
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'ditch') continue; for (const [dx, dy] of [[1, 0], [0, 1]]) { if (!inG(x + dx, y + dy) || at(x + dx, y + dy) !== 'ditch') continue;
    const a = flat[I(x, y)], b = flat[I(x + dx, y + dy)]; if (Math.abs(a - b) < .05) continue; const top = Math.max(a, b) - .3, bot = Math.min(a, b) - .4;
    if (dx) cube('ashlar', x + 1 - .09, bot, y, x + 1 + .09, top, y + 1, 64, 64, 'b'); else cube('ashlar', x, bot, y + 1 - .09, x + 1, top, y + 1 + .09, 64, 64, 'b'); } }
  Bk.setLift(null);
  // bridges: stone parapets over the river, timber rails over the ditch and streams
  // a road laid straight over a canal is a bridge all the same: water both sides of it gets the parapets (modern panels r1-r3 2027-01-01: roads crossing the canal with no bridge)
  const XROAD = new Set(['main', 'street', 'road', 'lane', 'alley']), wet2 = (x, y, dx, dy) => WATERK.has(at(x + dx, y + dy)) || (XROAD.has(at(x + dx, y + dy)) && WATERK.has(at(x + 2 * dx, y + 2 * dy))),   /* a road two cells wide over the canal: water beyond the other lane (modern panels r6-r9: no parapet where the road met the canal) */
    crossW = (x, y) => XROAD.has(at(x, y)) && ((wet2(x, y, 0, -1) && wet2(x, y, 0, 1)) || (wet2(x, y, -1, 0) && wet2(x, y, 1, 0))) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => WATERK.has(at(x + dx, y + dy))) || XROAD.has(at(x, y)) && ( [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => WATERK.has(at(x + dx, y + dy)) && at(x - dx, y - dy) === 'bridge'));
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'bridge' && !crossW(x, y)) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = at(x + dx, y + dy); if (!WATERK.has(n)) continue; const big = n === 'river';
      const [x0, z0, x1, z1] = dx > 0 ? [x + .86, y, x + 1, y + 1] : dx < 0 ? [x, y, x + .14, y + 1] : dy > 0 ? [x, y + .86, x + 1, y + 1] : [x, y, x + 1, y + .14];
      const along = dy !== 0 ? 'x' : 'z', post = (t, k, w, h, y0 = 0) => { const px = along === 'x' ? x + t : (x0 + x1) / 2, pz = along === 'z' ? y + t : (z0 + z1) / 2; cube(k, px - w, y0, pz - w, px + w, y0 + h, pz + w, 16, 16, ''); };
      if (XK?.name === 'modern') { cube('parapet', x0, 0, z0, x1, .45, z1, 32, 32, 'b'); for (const t of [.25, .75]) post(t, 'iron', .02, .35, .45); cube('iron', x0, .78, z0, x1, .82, z1, 16, 16, ''); }   // a concrete upstand with a steel handrail
      else if (XK?.name === 'twenties') { cube('brick', x0, 0, z0, x1, .5, z1, 32, 32, 'b'); cube('parapet', x0 - .03, .5, z0 - .03, x1 + .03, .58, z1 + .03, 32, 32, ''); }   // a brick parapet under a stone coping
      else if (XK?.name === 'cyber') { cube('iron', x0, 0, z0, x1, .7, z1, 16, 16, 'b'); cube('dark', x0 + .02, .1, z0 + .02, x1 - .02, .6, z1 - .02, 16, 16, ''); cube('neon_cloth_teal', x0 - .005, .64, z0 - .005, x1 + .005, .68, z1 + .005, 16, 16, ''); }   // a steel barrier with a neon lip
      else if (XK?.name === 'space') { for (const t of [.05, .5, .95]) post(t, 'iron', .025, .75); cube('glass', x0 + .03, .12, z0 + .03, x1 - .03, .7, z1 - .03, 16, 16, ''); cube('lamp', x0, .73, z0, x1, .77, z1, 16, 16, ''); }   // glass panes on slim posts, a light strip on top
      else if ((XK?.name === 'scrap' || XK?.name === 'fallen')) { post(.15, 'iron', .04, .7); post(.85, 'iron', .04, .7); cube(((x + y) & 1) ? 'roof_terra' : 'ashlar', x0 + .02, .12, z0 + .02, x1 - .02, .62, z1 - .02, 32, 32, ''); }   // odd sheets wired between posts
      else if (XK?.paper) { if (big) cube('ashlar', x0, 0, z0, x1, .3, z1, 64, 64, 'b'); for (const t of [.1, .9]) { post(t, 'cloth_red', .05, .72); post(t, 'stone', .07, .08, .72); } cube('cloth_red', x0 + .02, .55, z0 + .02, x1 - .02, .62, z1 - .02, 16, 16, ''); cube('cloth_red', x0 + .03, .3, z0 + .03, x1 - .03, .34, z1 - .03, 16, 16, ''); }   // a red-lacquered balustrade
      else if (big) { cube('ashlar', x0, 0, z0, x1, .62, z1, 64, 64, 'b'); cube('stone', x0 - .02, .62, z0 - .02, x1 + .02, .7, z1 + .02, 32, 32, 'b'); }
      else { cube('wood', x0 + (dy ? 0 : .03), .5, z0 + (dx ? 0 : .03), x1 - (dy ? 0 : .03), .58, z1 - (dx ? 0 : .03), 32, 32, ''); for (const t of [.1, .9]) { const px = dy ? x + t : (x0 + x1) / 2, pz = dx ? y + t : (z0 + z1) / 2; cube('beam', px - .04, 0, pz - .04, px + .04, .62, pz + .04, 32, 32, ''); } }
      solids.push([x0, z0, x1, z1]); } }
  // pier posts and bollards
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'pier') for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1]]) if (at(x + dx, y + dy) === 'sea') {
    const px = dx > 0 ? x + .94 : dx < 0 ? x + .06 : x + .5, pz = dy > 0 ? y + .94 : y + .5; cube('beam', px - .07, -.6, pz - .07, px + .07, .22, pz + .07, 32, 32, ''); solids.push([px - .1, pz - .1, px + .1, pz + .1]); }
  // gutters: a darker channel down the middle of the main street and along the cross street
  const gut = [];

  yield;
  // ---------- houses ----------
  const occ = (x, y) => { const k = at(x, y); return k === 'lot' || k === 'church' || k === 'guild' || k === 'wall' || k === 'bld' || k === 'court'; };
  const GH = 1.8, UH = 1.42;
  const STY = {
    rich: { walls: ['plaster_cream', 'plaster_white', 'plaster_ochre', 'plaster_rose'], ground: ['ashlar', 'ashlar', 'plaster'], roofs: ['roof_slate', 'roof_slate', 'roof_terra'], st: [2, 3], timber: .4 },
    common: { walls: ['plaster_cream', 'plaster_ochre', 'plaster_rose', 'plaster_white'], ground: ['plaster', 'ashlar'], roofs: ['roof_terra', 'roof_terra', 'roof_brown', 'roof_slate'], st: [1, 3], timber: .6 },
    craft: { walls: ['brick', 'plaster_cream', 'plaster_ochre'], ground: ['brick', 'plaster'], roofs: ['roof_brown', 'roof_brown', 'roof_slate'], st: [1, 2], timber: .4 },
    poor: { walls: ['plaster_cream', 'plaster_ochre', 'plaster_white'], ground: ['plaster'], roofs: ['roof_thatch', 'roof_thatch', 'roof_brown'], st: [1, 2], timber: .7 },
    ware: { walls: ['brick', 'plaster_white', 'plaster_cream', 'brick'], ground: ['brick', 'ashlar'], roofs: ['roof_brown', 'roof_slate', 'roof_terra'], st: [3, 4], timber: .25 },
    cottage: { walls: ['plaster_white', 'plaster_cream', 'plaster_white', 'plaster_ochre'], ground: ['plaster'], roofs: ['roof_thatch', 'roof_thatch', 'roof_brown'], st: [1, 2], timber: .25 },
    miner: { walls: ['plaster_ochre', 'plaster_cream', 'plaster_white'], ground: ['plaster', 'ashlar'], roofs: ['roof_brown', 'roof_slate', 'roof_brown'], st: [1, 1], timber: .2 },
  };
  // what a maker has the houses built of (spec.houses)
  const BUILT = !XK && { thatch: { walls: ['plaster_white', 'plaster_cream', 'plaster_cream', 'plaster_ochre'], ground: ['plaster', 'plaster', 'ashlar'], roofs: ['roof_thatch', 'roof_thatch', 'roof_thatch', 'roof_thatch', 'roof_brown'], timber: .95 },
    stone: { walls: ['ashlar', 'ashlar', 'plaster_white'], ground: ['ashlar'], roofs: ['roof_slate'], timber: .08 }, brick: { walls: ['brick', 'brick', 'brick', 'plaster_white'], ground: ['brick'], roofs: ['roof_terra', 'roof_terra', 'roof_brown'], timber: .2 } }[S.houses];
  const awn = new Set();   // street cells under a shop's awning or sign: no lamp posts there
  const shopSign = [['cloth_red', 0xb03a2a], ['cloth_teal', 0x2a8a8a], ['cloth_green', 0x6a9a50], ['cloth_ochre', 0xd0a040], ['cloth_linen', 0xe8e0d0]];
  // the town's chronicle (fork): what its past left: houses empty, plots burned, refugees camped, the dead buried; drawn over the plan,
  // never changing it, so the streets the party knows stay where they were (spec.chron: empty, ruined, camp, refugees, burialGround, memorial, lost, prosperity)
  const CH = spec.chron || window.CHRON || null, h01 = (k) => ((Math.imul(k + 1, 2654435761) ^ Math.imul(seed + 977, 40503)) >>> 0) / 4294967296;
  let lotFate = (L) => { if (!CH || (CH.owned || []).includes(L.plot ?? L.id)) return ''; const k = (L.plot ?? L.id) * 3; if (L.dist !== 'rich' && L.dist !== 'ware' && h01(k + 1) < (CH.ruined || 0)) return 'burnt';
    if (['common', 'poor', 'craft', 'cottage', 'miner'].includes(L.dist) && h01(k + 2) < (CH.empty || 0) / .85) return 'empty'; return ''; };
  // the fallen city (the owner 2027-01-02: the old plan stands, but dead, and the living are scattered through it in many groups):
  // one to three walled compounds (the market's always one), each its own group with its own wall; a few boarded houses where a
  // small band holds out; a loner camped on a roof; every other house empty. HOLD.inside keeps the crowd, stalls and the
  // town's trades within the compounds.
  const HOLD = XK?.name === 'fallen' ? (() => { const rh = rngOf(seed * 733 + 5), rk = P.rank | 0;
    let cx0 = Math.round(P.mx > 0 && P.mx < MW ? P.mx + 1 : MW / 2), cy0 = Math.round(P.ey > 0 && P.ey < MH ? P.ey : MH / 2);
    // a city's square is wide and has no houses on it: the market group's walls take in the houses nearest along its side, with the square's edge,
    // so the group's own rooms (its lab, its homes) stand inside them (the owner 2027-01-02: a makeshift lab for Haven's doctor)
    if (spec.cpop) { const ch = (L) => Math.max(Math.abs(L.x + L.w / 2 - cx0), Math.abs(L.y + L.d / 2 - cy0)), L0 = lots.filter((L) => L.x + L.w / 2 > 6 && L.y + L.d / 2 > 6 && L.x + L.w / 2 < MW - 7 && L.y + L.d / 2 < MH - 7).sort((a, b) => ch(a) - ch(b))[0];
      if (L0 && ch(L0) > 3) { const lx = L0.x + L0.w / 2, ly = L0.y + L0.d / 2, dd = ch(L0); cx0 = Math.round(lx + (cx0 - lx) * 2 / dd); cy0 = Math.round(ly + (cy0 - ly) * 2 / dd); } }
    // the world's own groups where the story has them (survivors.ts, opts.crews): the market's compound is the biggest group
    // that trades, the rest by size; a large group's walls take in far more of the streets, a band's few houses
    const CR = (opts.crews || []).slice().sort((a, b) => b.size - a.size), tr = CR.findIndex((c) => c.temper === 'friendly' || c.temper === 'wary');
    if (tr > 0) CR.unshift(CR.splice(tr, 1)[0]);
    const rOf = (c) => (c.size >= 80 ? 6 : c.size >= 50 ? 5 : c.size >= 20 ? 4 : 3);
    // the setting's own groups (its lore) always get their walls, then the biggest of the rest; a band of a handful holds a
    // boarded house, not a walled compound
    const told0 = CR.slice(1).filter((c) => c.told), rest0 = CR.slice(1).filter((c) => !c.told && c.size >= 12);
    const own = [...CR.slice(0, 1), ...told0, ...rest0].slice(0, Math.max(1 + told0.length, 2 + Math.min(2, rk)));
    // walls a group took from another by force stand under its name too, smaller, and walls whose group broke up stand empty, the gate open
    const walled = [...own, ...own.flatMap((c) => (c.taken || []).map((hold) => ({ name: hold, temper: c.temper, size: Math.max(12, Math.round(c.size / 3)), takenBy: c }))).slice(0, 2),
      ...(opts.emptyHolds || []).slice(0, 2).map((hold) => ({ name: hold, temper: 'wary', size: 12, empty: true }))];   // an empty hold drawn small, so it fits beside the living groups
    // a city drawn a map at a time (spec.win): each compound stands on one map only, the market group's on the market's map and the rest
    // on it or the maps beside it, the same one every visit, so walking on never shows the same group's walls again
    if (spec.cpop && spec.win) { const T0 = townNow(), kx = T0.core % T0.W, ky = (T0.core / T0.W) | 0, near = [];
      for (let y = ky - 1; y <= ky + 1; y++) for (let x = kx - 1; x <= kx + 1; x++) if (x >= 0 && y >= 0 && x < T0.W && y < T0.H) near.push([x, y]);
      const mapOf = (W, i) => { if (i === 0 && !W.takenBy && !W.empty) return [kx, ky]; let h = 2166136261; for (const ch of W.name) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return near[h % near.length]; };
      const mine = walled.filter((W, i) => { const [x, y] = mapOf(W, i); return x === spec.win[0] && y === spec.win[1]; }); walled.length = 0; walled.push(...mine); }
    // where the town gave a group on another map its rooms before that map was drawn (Hd2dTownView, opts.holdAnchor): its walls go round them
    const anchorOf = (W) => { const a = W && !W.empty && !W.takenBy && spec.win ? opts.holdAnchor?.(W.name) : null; if (!a) return null; const x = Math.round(a[0] - spec.win[0] * MW), y = Math.round(a[1] - spec.win[1] * MH); return x >= 5 && y >= 5 && x < MW - 5 && y < MH - 5 ? [x, y] : null; };
    if (walled[0] && walled[0] !== CR[0] && anchorOf(walled[0])) [cx0, cy0] = anchorOf(walled[0]);
    const comps = [{ cx: cx0, cy: cy0, r: walled[0] ? (walled[0] === CR[0] ? Math.max(4, rOf(CR[0])) : rOf(walled[0])) : 4 + Math.min(2, rk) }], want = walled.length ? walled.length : opts.crews ? 1 : 1 + Math.min(2, rk);   // the world's groups, never made-up ones beside them
    const cand = lots.filter((L) => !dropLot.has(L.id)).map((L) => [Math.round(L.x + L.w / 2), Math.round(L.y + L.d / 2), rh()]).sort((a, b) => a[2] - b[2]);
    for (let k = walled.length - 1; k >= 1; k--) { const a = anchorOf(walled[k]); if (a && walled.slice(1, k).every(anchorOf)) cand.unshift([...a, 0]); }   // tried first, in the groups' order
    for (const gap of [6, 3, 1]) for (const [x, y] of cand) { if (comps.length >= want) break; const r = walled[comps.length] ? rOf(walled[comps.length]) : 3 + Math.floor(rh() * 2); if (x < r + 3 || y < r + 3 || x > MW - r - 4 || y > MH - r - 4) continue;
      if (comps.some((c) => Math.max(Math.abs(c.cx - x), Math.abs(c.cy - y)) < c.r + r + gap)) continue; comps.push({ cx: x, cy: y, r }); }   // a crowded town packs its compounds closer
    const st0 = Math.floor(rh() * 3); comps.forEach((c, i) => { c.style = (st0 + i) % 3; const W = walled[i]; if (W?.takenBy) { const k = walled.indexOf(W.takenBy); if (comps[k]) c.style = comps[k].style; } });   // taken walls rebuilt the winner's way   // 0 containers, 1 bus hulks, 2 sandbags and wire: no two groups alike
    // each group its own name and temper (the owner 2027-01-02: some hostile to outsiders, some friendly, some who raid the others);
    // the market's group trades, so it lets strangers in; the story is told which group the person the party walks up to is with
    const NAMES = ['the Depot crew', 'the Mall folk', 'the Saint Jude\'s people', 'the Rail Yard', 'the Red Hands', 'the Tower lot', 'the School camp', 'the Dogs', 'the Garden', 'the Fire Hall'];
    const TEMPER = { friendly: 'who take in strangers and trade with anyone', wary: 'who let strangers in only after questions and a search', hostile: 'who turn outsiders away at gunpoint', raiders: 'who raid other survivors for food and fuel' };
    const n0 = Math.floor(rh() * NAMES.length); comps.forEach((c, i) => { c.name = NAMES[(n0 + i * 3) % NAMES.length]; c.temper = i === 0 ? (rh() < .5 ? 'friendly' : 'wary') : ['hostile', 'raiders', 'friendly', 'wary'][Math.floor(rh() * 4)]; const W = walled[i]; if (W) { c.name = W.name; c.temper = TEMPER[W.temper] ? W.temper : c.temper; c.crew = W; c.empty = !!W.empty; c.takenBy = W.takenBy?.name; }
      else if (opts.crews && !walled.length && i === 0) { c.name = 'the drifters\' camp'; c.temper = 'wary'; c.drifters = true; }   // a district of a great city no group holds: loners camp together by the market
      c.words = c.drifters ? 'a camp of drifters and loners who belong to no group' : c.empty ? `${c.name}, an abandoned compound: the group that lived here broke up, and its gate is open to the zombies` : c.takenBy ? `${c.name}, a compound that ${c.takenBy} took by force; ${c.takenBy} are a group ${TEMPER[c.temper]}` : c.name + ', ' + TEMPER[c.temper] + (W?.leader ? `, led by ${W.leader}` : ''); });
    const groupAt = (x, y) => comps.find((c) => Math.abs(Math.floor(x) - c.cx) <= c.r + 1 && Math.abs(Math.floor(y) - c.cy) <= c.r + 1)?.words ?? null;
    const inside = (x, y) => comps.some((c) => !c.empty && Math.abs(Math.floor(x) - c.cx) <= c.r && Math.abs(Math.floor(y) - c.cy) <= c.r);
    const lotIn = (L) => inside(L.x + L.w / 2, L.y + L.d / 2);
    const out = lots.filter((L) => !lotIn(L) && !dropLot.has(L.id)).map((L) => [L, rh()]).sort((a, b) => a[1] - b[1]).map((q) => q[0]);
    const band = new Set(out.filter((L) => L.w >= 2).slice(0, 2 + rk).map((L) => L.id));
    const loner = new Set(out.filter((L) => !band.has(L.id) && ['common', 'rich', 'ware', 'craft'].includes(L.dist) && (L.street === 'main' || L.street === 'street' || L.street === 'square')).slice(0, 1 + (rk >= 1)).map((L) => L.id));
    return { comps, inside, lotIn, band, loner, gates: [], groupAt }; })() : null;
  if (HOLD && opts.debug && typeof window !== 'undefined') window.__HOLD = HOLD.comps.map((c) => ({ name: c.name, temper: c.temper, empty: c.empty, takenBy: c.takenBy, r: c.r, cx: c.cx, cy: c.cy, words: c.words }));
  if (HOLD) { const f0 = lotFate; lotFate = (L) => { const f = f0(L); if (f === 'burnt' || HOLD.lotIn(L) || HOLD.band.has(L.id) || HOLD.loner.has(L.id)) return f; return 'empty'; }; }
  const campTents = [];
  // a burned house: a low stone footing, the charred posts of its frame standing to uneven heights, its stone chimney stack still up,
  // ash and fallen beams on the floor
  const burnt = (L, W, D, lbox) => { P.chronAt.burnt.push([L.x + L.w / 2, L.y + L.d / 2]); const rb = rngOf(seed * 131 + ((L.plot ?? L.id) + 1) * 17), t = .18;
    lbox('stone', -.02, -.05, 0, W + .02, D + .02, .12, 32, 32, 'b'); lbox('soil', .1, .1, .12, W - .1, D - .1, .14, 32, 32, '');
    for (let k = 0; k < 4 + Math.floor(rb() * 3); k++) { const a = .3 + rb() * (W - .6), d = .3 + rb() * (D - .6), r0 = .25 + rb() * .35; lbox('dark', a - r0, d - r0 * .7, .14, a + r0, d + r0 * .7, .155, 16, 16, ''); }   // ash
    for (const [a0, d0, a1, d1] of [[0, 0, W, 0], [0, D - t, W, D], [0, 0, t, D], [W - t, 0, W, D]]) lbox('stone', a0, d0, .12, a1, d1, .32 + rb() * .12, 32, 32, '');   // the footing
    // posts at the corners and along the front and back, each burned down to its own height; a few still carry a stub of the rail
    const posts = []; for (const d of [0, D - .12]) for (let a = 0; a <= W + .01; a += Math.max(.4, W / Math.max(1, Math.round(W / .9)))) posts.push([Math.min(W - .12, a), d]);
    for (const a of [0, W - .12]) for (let d = Math.max(.4, D / Math.max(1, Math.round(D / .9))); d < D - .2; d += Math.max(.4, D / Math.max(1, Math.round(D / .9)))) posts.push([a, d]);
    for (const [a, d] of posts) { if (rb() < .18) continue; const h = .5 + rb() * rb() * 2.4; lbox('dark', a, d, .3, a + .12, d + .12, .3 + h, 16, 16, '');
      if (h > 1.3 && rb() < .5) lbox('dark', a - .02, d - .02, .3 + h - .12, a + .14 + (a < W / 2 ? .35 : -.35) * (d < D / 2 ? 1 : 1), d + .14, .3 + h - .02, 16, 16, ''); }
    { const ca = rb() < .5 ? .15 : W - .7, cd = D - .7; lbox('stone', ca, cd, .12, ca + .55, cd + .55, 2.6 + rb() * .8, 32, 32, ''); lbox('dark', ca + .1, cd + .1, 2.4, ca + .45, cd + .45, 3.5, 16, 16, ''); }   // the chimney stack
    for (let k = 0; k < 2 + Math.floor(rb() * 2); k++) { const along = rb() < .5, c = .35 + rb() * ((along ? D : W) - .7), y = .15 + k * .07;   // fallen beams
      if (along) lbox('dark', .25, c - .06, y, W - .25, c + .06, y + .12, 16, 16, ''); else lbox('dark', c - .06, .25, y, c + .06, D - .25, y + .12, 16, 16, ''); }
    for (let k = 0; k < 5 + Math.floor(rb() * 5); k++) { const a = .3 + rb() * (W - .6), d = .3 + rb() * (D - .6), sz = .07 + rb() * .12; lbox(rb() < .6 ? 'stone' : 'dark', a - sz, d - sz, .14, a + sz, d + sz * .8, .14 + sz * 1.2, 16, 16, ''); } };
  P.campTents = campTents; P.chronAt = { burnt: [], burial: null, memorial: null };
  const houseInfo = [], HOUSES = []; window.__HOUSES = HOUSES; P.HOUSES = HOUSES;   // HOUSES: each house's shell, read by the interior planner
  // blocks: connected building ground; a block keeps one roof covering per district (a few houses re-roofed), so corners read as one roofscape
  const comp = new Int16Array(MW * MH).fill(-1); { let n = 0; for (let i = 0; i < MW * MH; i++) if (P.g[i] === 'lot' && comp[i] < 0) { const q = [i]; comp[i] = n;
    while (q.length) { const c = q.pop(), cx = c % MW, cy = (c / MW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = cx + dx, y = cy + dy; if (at(x, y) === 'lot' && comp[I(x, y)] < 0) { comp[I(x, y)] = n; q.push(I(x, y)); } } } n++; } }
  const blockRoof = new Map(), lotSt = new Map(), rI = rngOf(seed * 31 + 7);   // icicles draw from their own stream: winter builds the same town as summer
  const fw = (L) => (L.f === 'N' || L.f === 'S') ? L.w : L.d;
  const innLot = lots.filter((L) => L.street === 'square' && L.f !== 'N' && fw(L) >= 3).sort((a, b) => (a.f === 'S' ? 0 : 1) - (b.f === 'S' ? 0 : 1) || fw(b) - fw(a))[0];
  // alehouses: about one drink-house per 187 people (1577 survey), the inn being one of them; ordinary houses on ordinary streets, from their own random stream
  const rA = rngOf(seed * 53 + 11), aleN = Math.max(1, Math.floor(lots.length * 4.5 / 187) - 1);
  const aleLots = new Set(lots.filter((L) => L !== innLot && !dropLot.has(L.id) && ['common', 'poor', 'craft'].includes(L.dist) && L.street !== 'square').map((L) => [rA(), L]).sort((a, b) => a[0] - b[0]).slice(0, aleN).map((q) => q[1].id));
  // the setting's structures take a few plain lots of their own (a water tower, a mast, a pagoda), spread over the town, off the square and main street
  const SITES = []; if (XK) { const rT = rngOf(seed * 13 + 4441), want = 1 + (P.rank | 0), mine = new Set([...(CH?.owned || [])]);
    const cands = lots.filter((L) => L !== innLot && !dropLot.has(L.id) && !aleLots.has(L.id) && !mine.has(L.plot ?? L.id) && L.w >= 2 && L.d >= 2 && L.street !== 'square' && L.street !== 'main' && L.dist !== 'church' && L.y + L.d < MH - 4)
      .map((L) => [rT() * 3 + Math.abs(Math.hypot(L.x + L.w / 2 - (P.mx + 1), L.y + L.d / 2 - P.ey) - 9), L]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);   // near the square (about nine cells out) where the party sees them
    for (const L of cands) { if (SITES.length >= want) break; if (SITES.some((o) => Math.hypot(o.x - L.x, o.y - L.y) < 8)) continue; SITES.push(L); } }
  const siteIds = new Set(SITES.map((L) => L.id));
  // a building of the player's asset packs in place of one of ours: ours is still planned (its door, its rooms, its people), only measured instead of
  // drawn, and the pack's stands on its lot, its front to the street, as large as the lot lets it be unless its piece gives a scale
  let swapped = null; const BUILDING_TURN = { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 };
  const swapIn = (names, box) => { for (const n of names) { const own = n && assetModel('building', n, PACK_SET); if (own) { swapped = { ...own, box, smoke: houseInfo.length }; Bk.measure(true); return true; } } return false; };
  const swapDone = () => { if (!swapped) return; const { root: g, piece, box: [x0, z0, w, d, f], smoke } = swapped, ours = Bk.measure(false), y = Bk.lift ?? hAt(x0 + w / 2, z0 + d / 2); swapped = null;
    const size = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()), side = f === 'E' || f === 'W', wide = side ? d : w, deep = side ? w : d, k = piece.scale === undefined ? Math.min(wide / size.x, deep / size.z) : 1;
    g.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(seenThrough) : seenThrough(o.material); });
    const back = (deep - size.z * k) / 2, [fx, fz] = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[f]; g.scale.setScalar(k); g.rotation.y = BUILDING_TURN[f]; g.position.set(x0 + w / 2 + fx * back, y, z0 + d / 2 + fz * back); scene.add(g);
    for (let i = houseInfo.length - 1; i >= smoke; i--) { const h = houseInfo[i]; if (h.smoke) houseInfo.splice(i, 1); else if (h.top !== undefined) h.top = size.y * k; }
    for (const { at, color, intensity } of piece.lights || []) { const p = new THREE.Vector3(...at).multiplyScalar(k).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y).add(g.position); addLight(p.x, p.y, p.z, day ? 0 : intensity, 5, parseInt(color.slice(1), 16), 1); } void ours; };
  const ownNames = new Map(opts.ownBuildings || []);   // door key -> the pack's building made for the one of that name
  // each house's colour channels (owner 2026-12-31: colourable channels, so no two rows look alike): limewash in the colours
  // of the time (white, cream, buff, ochre, Suffolk pink, a grey-green), a roof a shade off its neighbours', timbers black
  // or silvered or left brown, door and shutters in the painter's colours; a setting's kit keeps its own walls but still
  // varies its roofs, doors and trims
  // the far settings' own ranges (town panels 2026-12-31): modern render in pastels and siding hues; cyber concrete and panels a
  // shade apart, never two neighbours alike; colony panels a few per cent off; scrap sheet in galvanised grey, rust, faded red,
  // olive, bleached teal or cream (about half grey or rust)
  const KWASH = { modern: [[1, 1, 1], [1, .84, .72], [.8, .89, 1], [.84, .96, .82], [1, .93, .66], [.86, .87, .92], [1, .86, .86], [.96, .9, .8]],   // stronger: the modern panel r3 still saw one cream for every house
    cyber: [[1, 1, 1], [.88, .9, .96], [1, .94, .9], [.82, .82, .86], [.94, 1, .98], [.9, .86, .94]],
    space: [[1, 1, 1], [.82, .88, .98], [1, .9, .74], [.78, .82, .8], [.94, .8, .7], [.86, .94, .86], [.72, .74, .78]],   // space panels r4-r6: hull families (bare white, blue-grey, ochre primer, gunmetal, rust primer, green) not one clean white,
    scrap: [[1, 1, 1], [1, 1, 1], [1.1, .82, .66], [1.05, .78, .7], [.86, .92, .7], [.75, .95, .95], [1.12, 1.05, .9], [1.08, .84, .68]] };
  const WASH = XK ? KWASH[XK.name] || [[1, 1, 1], [.97, .97, .95], [1, .98, .94], [.95, .97, 1], [1, .96, .93]] : [[1, 1, 1], [1, .97, .9], [1, .93, .82], [1, .9, .86], [.93, .96, .9], [.98, .95, .92], [1, .99, .96]];
  const PAINT = [[.55, .75, .55], [.75, .45, .4], [.5, .6, .8], [.85, .75, .55], [.6, .5, .42], [1, 1, 1], [.45, .55, .5]];
  // eastern (panel 2026-12-31): tile blue-grey, charcoal or warm grey; walls lime-white to earth ochre; doors black lacquer for the rich,
  // dark or natural wood for the rest (vermilion stays the temples' and the seat's); paper screens never tinted
  const E_ROOF = [[.9, .95, 1.06], [.78, .78, .8], [1.06, 1.02, .96], [1, 1, 1], [.92, .96, .92]], E_DOOR = { rich: [[.28, .24, .24], [.35, .3, .3]], other: [[.62, .5, .42], [.82, .7, .58], [.5, .42, .36], [1, .86, .72]] };
  // 1920s (panel 2026-12-31): one brick or render per terrace (the block's stream), a period door paint per house never its neighbour's
  const T_BRICK = [[1, 1, 1], [1.08, .92, .84], [.86, .82, .8], [1.1, 1.02, .9], [.94, .86, .84], [.8, .74, .72]], T_DOOR = [[.35, .55, .4], [.45, .2, .2], [.25, .3, .5], [.2, .2, .22], [.85, .8, .7], [.55, .45, .3], [.5, .6, .62]];
  let houseTintX = null; if (XK?.name === 'twenties') houseTintX = (L) => { const blk = rngOf(seed * 733 + (comp[I(L.x, L.y)] | 0) * 97 + 5), brick = T_BRICK[Math.floor(blk() * T_BRICK.length)], wash = [[1, 1, 1], [1, .97, .92], [.95, .96, .97]][Math.floor(blk() * 3)],
      door = T_DOOR[((L.plot ?? L.id) * 5 + (seed & 7)) % T_DOOR.length];
    return (key) => key === 'brick' || key === 'brick_old' ? brick : /^plaster_/.test(key) ? wash : key === 'door' ? door : /^roof_/.test(key) && key !== 'roof_flat' ? [brick[0] * .3 + .7, brick[1] * .3 + .7, brick[2] * .3 + .7] : null; };
  if (XK?.paper) { houseTintX = (L) => { const t = rngOf(seed * 1291 + ((L.plot ?? L.id) + 1) * 613), wash = [[1, 1, 1], [1, .97, .9], [1, .93, .84], [.96, .95, .93]][Math.floor(t() * 4)], roof = E_ROOF[Math.floor(t() * E_ROOF.length)], dl = L.dist === 'rich' ? E_DOOR.rich : E_DOOR.other, door = dl[Math.floor(t() * dl.length)];
      return (key) => /^plaster_/.test(key) ? wash : /^roof_(terra|brown|slate|thatch)$/.test(key) ? roof : key === 'door' ? door : null; }; }
  const houseTint = (L) => { if (houseTintX) return houseTintX(L); const t = rngOf(seed * 1291 + ((L.plot ?? L.id) + 1) * 613), wash = WASH[Math.floor(t() * WASH.length)], roof = .88 + t() * .2, rw = 1 + (t() - .5) * .06, tim = t() < .3 ? [.62, .6, .6] : t() < .5 ? [1.12, 1.06, 1] : [1, 1, 1], paint = PAINT[Math.floor(t() * PAINT.length)];
    return (key) => /^plaster_/.test(key) ? wash : /^roof_(terra|brown|slate|thatch|flat)$/.test(key) ? [roof * rw, roof, roof / rw] : /^shutter_|^door$/.test(key) ? paint : key === 'beam' ? tim : null; };
  // no house stands in the water: a lot whose ground runs into a canal or stream is left a garden (modern panels r1-r3 2027-01-01: houses standing in the canal)
  { const WETK = new Set(['stream', 'river', 'sea', 'ditch']); for (const L of lots) { let wet = false; for (let y = Math.floor(L.y); y < Math.ceil(L.y + L.d) && !wet; y++) for (let x = Math.floor(L.x); x < Math.ceil(L.x + L.w); x++) if (WETK.has(at(x, y))) { wet = true; break; } if (wet) { dropLot.add(L.id); for (let i = 0; i < MW * MH; i++) if (P.g[i] === 'lot' && lotId[i] === L.id) P.g[i] = 'yard'; } } }
  for (const L of lots) { swapDone(); yield;
    if (dropLot.has(L.id) || siteIds.has(L.id)) continue;
    Bk.setLift(lotPlat[L.id]);
    // each house draws from its own stream (fork): a house burned or left empty leaves every other house as it was
    const r = rngOf(seed * 977 + ((L.plot ?? L.id) + 1) * 7919), ri = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = (a) => a[Math.floor(r() * a.length)];
    Bk.setTint(houseTint(L));
    const isInn = L === innLot, hj = .9 + r() * .2, fate = isInn ? '' : lotFate(L), owned = !!CH && (CH.owned || []).includes(L.plot ?? L.id);
    // a city quarter keeps its own walls, roofs and timber framing (its chief trade colours the shop signs); the poor and the rich keep theirs
    const sty0 = STY[L.dist], qk = P.nav && L.ward >= 0 ? P.nav.quarter(L.ward) : null;
    const sty = BUILT ? { ...sty0, ...BUILT, st: sty0.st } : qk ? { ...sty0, walls: L.dist === 'poor' || L.dist === 'cottage' ? sty0.walls : qk.walls, roofs: L.dist === 'poor' || L.dist === 'cottage' ? sty0.roofs : qk.roofs, ground: L.dist === 'rich' ? sty0.ground : qk.ground, timber: qk.timber } : sty0;
    // local frame: a along the front (0..W), d into the lot from the front (0..D), y up
    // a village house stands free on its toft with a strip of ground each side (fantasy panels r11-r12 2026-12-31: joined town rows in the village)
    const W0 = (L.f === 'N' || L.f === 'S') ? L.w : L.d, gapA = !XK && (P.rank | 0) === 0 && !isInn ? (W0 >= 2.5 ? .3 : W0 >= 1.6 ? .2 : 0) : 0,   /* narrow tofts too (fantasy panel r5 2027-01-01: about five touching houses by the north road) */ W = W0, D = (L.f === 'N' || L.f === 'S') ? L.d : L.w;
    const toW = (a0, d) => { const a = gapA + a0 * (W0 - 2 * gapA) / W0; switch (L.f) { case 'S': return [L.x + a, L.y + L.d - d]; case 'N': return [L.x + L.w - a, L.y + d]; case 'E': return [L.x + L.w - d, L.y + L.d - a]; default: return [L.x + d, L.y + a]; } };
    const P3 = (a, d, y) => { const [x, z] = toW(a, d); return V(x, y, z); };
    const lbox = (key, a0, d0, y0, a1, d1, y1, tw, th, skip) => { const [xa, za] = toW(a0, d0), [xb, zb] = toW(a1, d1);
      // a front feature (door, shop void, sill) never shows a face into the house: it would float in the see-through cut
      if (Math.max(d0, d1) <= .001) { const [ix, iz] = toW(a0, 1), [ox, oz] = toW(a0, 0), dx = ix - ox, dz = iz - oz; skip = (skip || '') + (Math.abs(dz) > Math.abs(dx) ? (dz > 0 ? 's' : 'n') : (dx > 0 ? 'e' : 'w')); } cube(key, Math.min(xa, xb), y0, Math.min(za, zb), Math.max(xa, xb), y1, Math.max(za, zb), tw, th, skip); };
    // outward faces only where the outside is not another building (no windows into a neighbour)
    const cellOut = (a, d, dir) => { // dir: 'f' front, 'b' back, 'l' a<0, 'r' a>W
      const [x, z] = toW(Math.min(W - .5, Math.max(.5, a)), Math.min(D - .5, Math.max(.5, d)));
      const [x0, z0] = toW(Math.min(W - .5, Math.max(.5, a)) + (dir === 'r' ? 1 : dir === 'l' ? -1 : 0), Math.min(D - .5, Math.max(.5, d)) + (dir === 'b' ? 1 : dir === 'f' ? -1 : 0));
      const ox = Math.floor(x0), oz = Math.floor(z0); { const o = lotId[I(ox, oz)]; return !(occ(ox, oz) && o !== L.id && !(at(ox, oz) === 'lot' && (o == null || o < 0 || dropLot.has(o)))); } };   // plot ground no house stands on (a dropped lot, a strip left over) is open: the wall over it is an outside wall
    if (fate === 'burnt') { burnt(L, W, D, lbox); continue; }
    let st = ri(sty.st[0], sty.st[1]);
    // never more than a storey's step from a neighbour already standing: no cliffs of blank party wall
    { const ns = new Set(); for (let y = L.y - 1; y <= L.y + L.d; y++) for (let x = L.x - 1; x <= L.x + L.w; x++) { if (x >= L.x && x < L.x + L.w && y >= L.y && y < L.y + L.d) continue; const o = x >= 0 && y >= 0 && x < MW && y < MH ? lotId[I(x, y)] : -1; if (o >= 0 && lotSt.has(o)) ns.add(lotSt.get(o)); }
      if (ns.size) st = Math.max(Math.min(st, Math.min(...ns) + 1), Math.max(...ns) - 1, 1);
      if (!XK && ns.size && (L.id * 7 + L.x) % 10 < 6) st = Math.min(...ns); }   // most of a row keeps its neighbour's height, so eaves and ridges run through (fantasy rewrite panel 1 2027-01-01: neighbouring roofs ran into each other)
    if (L.street === 'square' && P.rank >= 1 && (L.dist === 'rich' || L.dist === 'common' || L.dist === 'craft')) st = Math.max(st, 3);
    if (L.street === 'quay' && L.dist === 'ware') st = Math.max(st, 3);
    if (isInn) st = 3;
    // a village of the old world builds low (fantasy panel r8 2026-12-31: three-storey town houses on the green), and the eastern house is one or two storeys under its roof (eastern panels r6-r8)
    if ((!XK && (P.rank | 0) === 0) || XK?.paper) st = Math.min(st, 2);
    if (!XK && (P.rank | 0) === 0 && !isInn) st = Math.min(st, L.street === 'square' ? (L.id % 2 ? 2 : 1) : (L.id % 4 === 0 ? 2 : 1));   // a village of cottages, the odd two-storey house on the green (fantasy panels r24-r30 2026-12-31: tall two-storey boxes)
    if (XK?.paper && (P.rank | 0) === 0 && L.id % 3 && !isInn) st = 1;
    if (XK?.name === 'western') st = Math.min(st, (P.rank | 0) >= 2 ? 3 : 2);   // a frontier town: one and two storeys of frame, a three-storey hotel at most   // an eastern village is mostly single-storey houses round their courts (eastern panel r9 2026-12-31: houses too tall)
    if (XK?.stack && L.f !== 'N') st = L.f === 'S' && L.y + L.d < P.ey + 2 ? Math.min(9, st + 2 + (L.dist === 'rich' || L.street === 'square' || L.street === 'main' ? 3 : 1) + (L.id % 3)) : Math.min(5, st + (L.dist === 'rich' || L.street === 'square' || L.street === 'main' ? 2 : 1));   // towers on the rows facing south north of the market (behind their street from the camera, a skyline over the square), mid-rises elsewhere   // cyber stacks: a storey or two over the town's own height
    if (XK?.paper && !isInn) st = Math.min(st, (P.rank | 0) === 0 ? 1 : L.street === 'main' || L.street === 'square' ? 2 : (L.id % 3 === 0 ? 2 : 1));   /* eastern houses are one storey, shophouses on the main street two (eastern panels r20-r30 2026-12-31: houses too tall) */
    // cyber (panels 2026-12-31): height follows the centre: towers by the market, mid-rises past it, low sprawl at the edge
    if (XK?.stack && L.f !== 'N') { const d = Math.hypot(L.x + L.w / 2 - (P.mx ?? MW / 2), L.y + L.d / 2 - (P.ey ?? MH / 2)); st = Math.min(st, d < 16 ? 9 : d < 30 ? 6 : 4); if (d < 12 && (L.street === 'main' || L.street === 'square')) st = Math.max(st, 6); if ((P.rank | 0) === 0) st = Math.min(st, d < 10 ? 3 : 2); }   /* a village stays low (cyber panel r24 2026-12-31: village towers as tall as the town's) */
    // the middle of a city of our own day: office towers on the rows behind their street from the camera, mid-rises elsewhere;
    // an old-world city's stay at five or six storeys, and nobody built past ten or so before the 1920s
    { const C = P.nav?.city; if (C?.plan && L.f !== 'N' && !XK?.stack) { const u = P.nav.quarter(L.ward)?.unit, mid = u === 'core' || L.street === 'square', main = L.street === 'square' || L.street === 'main', grid = C.plan === 'grid';
      if (mid || u === 'planned' || main) st = L.f === 'S' ? (grid && mid ? Math.min(C.year < 1920 ? 8 : 13, 6 + (L.id * 7) % 5 + (main ? 3 : 0)) : Math.max(st, 4 + (L.id % 2) + (mid ? 1 : 0))) : Math.max(st, Math.min(5, 3 + (L.id % 2) + (mid ? 1 : 0))); } }
    if (L.street === 'alley' || L.street === 'lane') st = Math.max(1, st - 1);
    // the near (south) edge of the town drops a storey so the street behind stays readable
    if (P.walls && !P.walls.old && P.basis !== 'port' && L.y > P.walls.y1 - 5) st = Math.min(st, 2);
    if (L.f === 'N') st = Math.min(st, L.street === 'square' ? 2 : 2), st = L.street === 'alley' || L.street === 'lane' ? 1 : st;
    if (XK?.name === 'cyber' && (P.rank | 0) === 0) st = Math.min(st, L.id % 3 === 0 ? 2 : 1);
    if (XK?.low) st = Math.min(st, isInn || (L.dist === 'rich' && (P.rank | 0) >= 1) ? XK.low + 1 : XK.low);   // a Viking farm or town: long halls of one storey under their roofs (Pixelforge round 13: several-storey houses on a Norse farm)   // a fringe village is one storey of shacks, a few of two (cyber panel r4 2027-01-01: village houses were the town's blocks)
    // a company building the party has grown: the storeys it added stand on top (business plan step 6, 2027-01-01)
    const grown = owned ? CH?.grown?.[L.plot ?? L.id] ?? null : null; lotSt.set(L.id, st);   // (neighbours go by the height as first built)
    if (grown?.up) st += Math.min(4, grown.up);
    // eastern: posts on the low street houses, never stripes on a hall
    const timber = r() < sty.timber && st > 1 && (!XK || XK.timber) && !(XK?.paper && (st > 2 || L.dist === 'rich' || L.dist === 'ware')), wallK0 = pick(sty.walls), fringe = XK?.name === 'cyber' && (P.rank | 0) === 0, wallK = fringe ? ['brick_old', 'iron', 'plaster_ochre', 'iron', 'brick_old'][L.id % 5] : wallK0, gk = fringe ? 'plaster' : pick(sty.ground), groundK = gk === 'plaster' || XK?.low ? wallK : gk;   /* a cyber village is the fringe: corrugated sheet and prefab panel, the odd brick block (cyber rewrite panel 1 2027-01-01: the town's brick mid-rises) */
    // the block's own roof, from the block's own stream: the same whichever house in it is drawn first (one may be burned)
    const bk = comp[I(L.x, L.y)] + (XK ? ':' + L.dist : ''); if (!blockRoof.has(bk)) { const rb0 = rngOf(seed * 31 + (comp[I(L.x, L.y)] + 1) * 1013 + Object.keys(STY).indexOf(L.dist) * 7); const mainR = rngOf(seed * 97 + 5)() < .5 ? 'roof_terra' : 'roof_slate', rv0 = rb0(); blockRoof.set(bk, !XK && sty.roofs.includes(mainR) && rv0 < .8 ? mainR : sty.roofs[Math.floor(rv0 * sty.roofs.length)]); } let roofK = (XK ? r() < .4 : false) ? pick(sty.roofs) : blockRoof.get(bk);   // (fantasy panels r8-r9 2026-12-31: slate and red tile swapping house by house within one row): an old-world town roofs mostly in one material, and a row is never mixed
    if (!XK && !BUILT && (P.rank | 0) === 0) roofK = 'roof_thatch';   // (fantasy panel r8: even the richer village house is thatched)   // fantasy panel r6: one roof per row, a village thatched but for a richer house or two   // a village is thatched (fantasy panel r3 2026-12-31)
    const roofVar = roofK + '#' + Math.floor(r() * 4);
    const jet = timber && (!XK || XK.jetty) ? .55 : 0, shutter0 = pick(['shutter_g', 'shutter_b', 'shutter_r', 'door']), shutter = XK && !XK.shutters ? 'door' : shutter0, flowers = L.dist !== 'poor' && r() < .45 && fate !== 'empty' && (!XK || XK.flowers), flowerK = pick(['fl_r', 'fl_y', 'fl_w', 'fl_p']);
    const byGate = P.gates.some((G) => Math.hypot(L.x + L.w / 2 - G.cx, L.y + L.d / 2 - G.cy) < 5.5);   // just inside the gate: plain fronts, no awnings or signs poking into the passage view
    const isShop = !isInn && !byGate && L.dist !== 'cottage' && L.dist !== 'miner' && L.dist !== 'ware' && (L.street === 'main' || L.street === 'square' || L.street === 'quay' || (L.street === 'street' && r() < .35)) && W >= 2 && !aleLots.has(L.id) && fate !== 'empty' && !owned;
    const HS = { id: L.id, plot: L.plot, ward: L.ward, empty: fate === 'empty', owned, x: L.x, y: L.y, w: L.w, d: L.d, f: L.f, street: L.street, dist: L.dist, W, D, st, timber, shop: isShop, inn: isInn, ale: aleLots.has(L.id), plat: lotPlat[L.id], jut: st > 1 ? jet : 0 }; HOUSES.push(HS);
    swapIn([ownNames.get('p' + L.plot), isInn && 'inn', HS.ale && 'alehouse', isShop && 'shop', 'house'], [L.x, L.y, L.w, L.d, L.f]);
    if (isShop) { const [fx2, fz2] = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[L.f]; for (let i = 0; i < L.w; i++) for (let j = 0; j < L.d; j++) { const x = L.x + i, y = L.y + j; if (at(x + fx2, y + fz2) !== 'lot') awn.add(I(x + fx2, y + fz2)); } }
    const hs = []; let y = 0; // storey bands
    for (let i = 0; i < st; i++) { const h = (i === 0 ? GH : UH) * (i === 0 ? 1 : hj); hs.push([y, y + h, i ? jet * Math.min(i, 2) : 0]); y += h; }
    const eave = y, topJ = hs[hs.length - 1][2];
    // walls, storey by storey; jettied storeys stand forward of the one below
    hs.forEach(([y0, y1, j], i) => {
      const k = i === 0 ? groundK : wallK;
      const tw = k === 'brick' ? 64 : 64;
      lbox(k, 0, -j, y0, W, D, y1, tw, 64, 'tb');
      if (j > 0) { // jetty: floor joists poking out under the overhang, and the soffit
        lbox('beam', 0, -j, y0 - .02, W, 0, y0 + .08, 32, 32, '');
        for (let a = .25; a < W; a += .5) lbox('beam', a - .07, -j - .09, y0 - .14, a + .07, 0, y0, 32, 32, '');
        lbox('beam', 0, -j - .06, y0 - .02, W, -j + .04, y0 + .16, 32, 32, ''); }   // bressumer: the heavy beam carrying the overhang
      // timber frame: corner posts, sill and head rails, braces in the end panels, studs between the windows
      if (timber && i > 0 && XK?.paper) { const fz = -j - .05;   // eastern: lacquered columns between the bays and one head beam, no half-timber rails
        for (let a = 0; a <= W + .01; a += 1) lbox('cloth_red', Math.max(0, a - .07), fz, y0, Math.min(W, a + .07), -j, y1, 16, 16, ''); lbox('beam', 0, fz - .01, y1 - .12, W, -j, y1, 32, 32, ''); }
      else if (timber && i > 0) {
        const fz = -j - .035;
        lbox('beam', 0, fz, y0, W, -j, y0 + .1, 32, 32, ''); lbox('beam', 0, fz, y1 - .1, W, -j, y1, 32, 32, '');
        lbox('beam', 0, fz, y0, .12, -j, y1, 32, 32, ''); lbox('beam', W - .12, fz, y0, W, -j, y1, 32, 32, '');
        for (let a = 1; a < W; a += 1) lbox('beam', a - .05, fz, y0, a + .05, -j, y1, 32, 32, '');
        // braces: rotated thin boxes in the corner panels
        if (!XK) for (const [a0, sgn] of [[.12, 1], [W - .12, -1]]) { const len = Math.hypot(.36, y1 - y0 - .2), ang = Math.atan2(y1 - y0 - .2, .36);
          const [cx, cz] = toW(a0 + sgn * .18, fz / 2 + -j / 2 * 0); const m = new THREE.Matrix4();
          const yaw = L.f === 'S' ? 0 : L.f === 'N' ? Math.PI : L.f === 'E' ? Math.PI / 2 : -Math.PI / 2;
          m.compose(V(cx, (y0 + y1) / 2, cz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, sgn * ang)), V(1, 1, 1));
          // place on the front face: shift outward by the jetty
          { const [bx, bz] = toW(a0 + sgn * .18, fz - .01); m.setPosition(V(bx, (y0 + y1) / 2, bz)); }   // on the frame's face (it was shifted out twice and floated off jettied fronts)
          geo('beam', new THREE.BoxGeometry(.08, len, .05), m); }
      }
      // string course over the stone ground floor
      if (i === 0 && st > 1) lbox('stone', -.02, -j - .06, y1 - .08, W + .02, D, y1 + .02, 32, 32, 'b');
    });
    if (XK?.hab) { const bk = ['cloth_teal', 'cloth_ochre', 'cloth_red', 'cloth_green'][L.id % 4]; lbox(bk, -.01, -jet - .014, GH - .4, W + .01, -jet, GH - .04, 16, 16, ''); lbox(bk, -.01, -jet - .014, .1, W + .01, -jet, .42, 16, 16, ''); lbox(bk, -.014, 0, GH - .4, 0, D, GH - .04, 16, 16, ''); lbox(bk, W, 0, GH - .4, W + .014, D, GH - .04, 16, 16, ''); }   // each hab module wears its own colour band
    // and its years: plates patched in another primer, a rust bloom low down, scorch streaks under the vents; one in five is an old cargo container fitted out (space panels r8-r9 2026-12-31: every hull brand new)
    if (XK?.hab) { const rw2 = rngOf(seed * 433 + L.id * 97), np = Math.floor(rw2() * 4);
      for (let k = 0; k < np; k++) { const a = rw2() * Math.max(.1, W - .7), w = .35 + rw2() * .4, y0 = .3 + rw2() * Math.max(.1, eave - 1.1), h = .3 + rw2() * .45; lbox(['iron', 'roof_terra', 'plaster_cream', 'lead'][Math.floor(rw2() * 4)], a, -jet - .018, y0, Math.min(W, a + w), -jet - .002, Math.min(eave - .1, y0 + h), 16, 16, ''); }
      if (rw2() < .5) { const a = rw2() * Math.max(.1, W - .6); lbox('roof_terra', a, -jet - .017, .02, a + .5, -jet - .002, .3, 16, 16, ''); }
      if (rw2() < .2 && W >= 2) for (let a = .2; a < W - .1; a += .3) lbox('dark', a, -jet - .02, .1, a + .035, -jet, eave - .12, 16, 16, ''); }   // container ribs
    if (XK?.hab) for (const [ca, cd] of [[0, -jet], [W, -jet], [0, D], [W, D]]) { const [x, z] = toW(ca, cd); geo(wallK, new THREE.CylinderGeometry(.17, .17, eave, 10), new THREE.Matrix4().makeTranslation(x, eave / 2, z)); }   // hab modules: rounded corners
    if (XK?.patch && fate !== 'empty') for (let k = 0, n = 2 + Math.floor(r() * 3); k < n; k++) { const pw = .35 + r() * .6, ph2 = .35 + r() * .7, pa = r() * Math.max(.01, W - pw), py = .25 + r() * Math.max(.01, eave - ph2 - .4);   // patchwork: odd sheets nailed over the walls
      lbox(pick(['ashlar', 'ashlar_dark', 'roof_flat', 'roof_terra', 'brick_old', 'wood']), pa, -jet - .035 - k * .004, py, pa + pw, -jet - .005, py + ph2, 32, 32, ''); }
    if (XK?.patch && fate !== 'empty') {   // the wastes: holes torn in the cladding, a sheet canopy propped on poles over the door side, a shack built onto the roof
      if (r() < .5) for (let k = 0; k < 2; k++) { const ha = .2 + r() * Math.max(.1, W - .6), hy = .5 + r() * Math.max(.1, eave - 1.1); lbox('dark', ha, -jet - .04, hy, ha + .18 + r() * .2, -jet - .036, hy + .12 + r() * .25, 16, 16, ''); }
      if (W >= 2 && r() < .45) { const c0 = W > 2 ? .2 : .1, c1 = Math.min(W - .1, c0 + 1.6), cy = GH - .1; for (const a of [c0, c1 - .06]) lbox('iron', a, -1.0, 0, a + .06, -.94, cy - .15, 16, 16, '');
        quadF('roof_terra', [P3(c0 - .05, -1.1, cy - .2), P3(c1 + .05, -1.1, cy - .2), P3(c1 + .05, -jet, cy + .15), P3(c0 - .05, -jet, cy + .15)], P3((c0 + c1) / 2, -.5, 99)); quadF('roof_terra', [P3(c0 - .05, -1.1, cy - .23), P3(c1 + .05, -1.1, cy - .23), P3(c1 + .05, -jet, cy + .12), P3(c0 - .05, -jet, cy + .12)], P3((c0 + c1) / 2, -.5, -99)); }
      if (W >= 2 && D >= 2 && r() < .3) group(() => { const sa = r() < .5 ? .15 : W - 1.25, sd = -topJ + .3; lbox(pick(['wood', 'ashlar', 'ashlar_dark']), sa, sd, eave - .1, sa + 1.1, sd + .9, eave + .75, 32, 32, ''); quadF('roof_terra', [P3(sa - .08, sd - .1, eave + .72), P3(sa + 1.18, sd - .1, eave + .72), P3(sa + 1.18, sd + 1.0, eave + .92), P3(sa - .08, sd + 1.0, eave + .92)], P3(sa + .5, sd + .4, 99)); lbox('dark', sa + .3, sd - .005, eave + .05, sa + .6, sd, eave + .5, 16, 16, ''); });
    }
    if (XK?.leanto && D >= 2) { const [bx, bz] = toW(W / 2, D + .5), bk2 = at(Math.floor(bx), Math.floor(bz)), lo = lotId[I(Math.floor(bx), Math.floor(bz))];   // a lean-to shed against the back wall, into the yard
      if (bk2 && bk2 !== 'lot' && !WALKK.has(bk2) && !(lo >= 0)) { const la = W >= 2 ? .2 : 0, lb = W >= 2 ? Math.min(W - .2, la + 1.4) : W, lh = 1.25;
        lbox(pick(['ashlar', 'ashlar_dark', 'brick_old']), la, D, 0, lb, D + .8, lh, 32, 32, '');
        { const p0 = P3(la - .05, D + .9, lh - .1), p1 = P3(lb + .05, D + .9, lh - .1), p2 = P3(lb + .05, D, lh + .35), p3 = P3(la - .05, D, lh + .35); quadF('roof_terra', [p0, p1, p2, p3], P3((la + lb) / 2, D + 2, 9)); quadF('beam', [p0, p1, p2, p3].map((q) => q.clone().setY(q.y - .03)), P3((la + lb) / 2, D + .4, -9)); }
        lbox('door', (la + lb) / 2 - .25, D + .8, .05, (la + lb) / 2 + .25, D + .83, 1.05, 32, 32, ''); } }
    if (XK?.junk && r() < .38) group(() => { const ja = W >= 1.4 ? .45 + r() * (W - .9) : W / 2, jd = D >= 1.4 ? .45 + r() * (D - .9) : D / 2, jy = eave + .35 + r() * .45;   /* anywhere on the roof, not on one line down a terrace (scrap panels r15-r17 2026-12-31: rooftop tanks in even rows) */   // rooftop junk: a water drum on a stilt frame, a bent aerial
      for (const [dx, dz] of [[-.22, -.2], [.22, -.2], [-.22, .2], [.22, .2]]) lbox('iron', ja + dx - .03, jd + dz - .03, eave - .3, ja + dx + .03, jd + dz + .03, jy, 16, 16, '');
      const [x, z] = toW(ja, jd); geo(pick(['roof_terra', 'iron', 'cloth_teal']), new THREE.CylinderGeometry(.3, .3, .55, 10), new THREE.Matrix4().makeTranslation(x, jy + .28, z));
      if (r() < .6) { const [ax, az] = toW(W - ja, jd); geo('iron', new THREE.CylinderGeometry(.015, .02, 1.1, 4), new THREE.Matrix4().makeRotationZ(.25).setPosition(ax, eave + .5, az)); geo('iron', new THREE.BoxGeometry(.5, .02, .02), new THREE.Matrix4().makeTranslation(ax + .13, eave + .9, az)); } });
    if (XK?.blade && st >= 3 && fate !== 'empty' && r() < .6) group(() => { // a vertical neon blade sign standing off the front corner
      const ba = r() < .5 ? .14 : W - .14, nk = 'neon_' + pick(['cloth_red', 'cloth_teal', 'cloth_ochre', 'cloth_linen', 'cloth_green']), y0 = GH + .15, y1 = Math.min(eave - .2, y0 + 1.2 + r() * 1.4), dO = -jet - .08, dI = dO - .5;
      lbox('dark', ba - .05, dI, y0, ba + .05, dO, y1, 16, 16, ''); for (const sg of [-1, 1]) { const f0 = ba + sg * .05 - (sg < 0 ? .012 : 0), f1 = ba + sg * .05 + (sg > 0 ? .012 : 0);   // each face: a neon tube round the edge, glyphs lit down the middle (not a lit slab)
        for (const [a0, a1, b0, b1] of [[dI + .03, dO - .03, y1 - .05, y1 - .03], [dI + .03, dO - .03, y0 + .03, y0 + .05], [dI + .03, dI + .05, y0 + .03, y1 - .03], [dO - .05, dO - .03, y0 + .03, y1 - .03]]) lbox(nk, f0, a0, b0, f1, a1, b1, 16, 16, '');
        for (let k = 0, gy = y1 - .14; gy > y0 + .14; k++, gy -= .2) lbox(nk, f0, dI + .14 + ((L.id + k) % 2) * .04, gy - .09, f1, dO - .14 - ((L.id + k) % 3) * .03, gy, 16, 16, ''); }
      lbox('iron', ba - .02, dO, y0 + .1, ba + .02, -jet, y0 + .14, 16, 16, ''); lbox('iron', ba - .02, dO, y1 - .14, ba + .02, -jet, y1 - .1, 16, 16, '');
      if (!day) { const [lx, lz] = toW(ba, dI); addLight(lx, (y0 + y1) / 2, lz, 1.8, 4, nk.includes('teal') ? 0x40e8ff : nk.includes('red') ? 0xff2a80 : nk.includes('ochre') ? 0xffa020 : nk.includes('green') ? 0x30ff70 : 0xa040ff, 1); } });
    if (XK?.pipes && r() < .7) { const pa = W >= 2 ? (r() < .5 ? .3 : W - .3) : .2, pk = r() < .5 ? 'lead' : 'iron';   // service pipes down the front and a run along a storey band
      lbox(pk, pa - .05, -jet - .12, .2, pa + .05, -jet - .02, eave + .1, 16, 16, ''); for (let yy = .6; yy < eave; yy += 1.1) lbox('iron', pa - .08, -jet - .14, yy, pa + .08, -jet - .02, yy + .05, 16, 16, '');
      if (st >= 2 && r() < .6) { const yy = GH + .05; lbox(pk, .05, -jet - .1, yy, W - .05, -jet - .02, yy + .08, 16, 16, ''); } }
    if (XK?.cables && st >= 2 && r() < .45) { const ca = .2 + r() * (W - .4), yA = eave - .25 - r() * .5;   // cables slung across the street to the facing building
      for (let k = 2; k <= 6; k++) { const [fx, fz] = toW(ca, -jet - k), ix = Math.floor(fx), iz = Math.floor(fz); if (ix < 0 || iz < 0 || ix >= MW || iz >= MH) break; const o = lotId[I(ix, iz)]; if (o < 0 || o === L.id) continue;
        const A = P3(ca, -jet - .02, yA), B = P3(ca, -jet - k + .4, yA - .2 + r() * .4), N = 6; let prev = A;
        for (let q = 1; q <= N; q++) { const t = q / N, p = A.clone().lerp(B, t); p.y -= Math.sin(Math.PI * t) * .35; const d = p.clone().sub(prev), m = new THREE.Matrix4().lookAt(prev, p, V(0, 1, 0)); m.multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)); m.setPosition(prev.clone().add(p).multiplyScalar(.5)); geo('dark', new THREE.CylinderGeometry(.015, .015, d.length(), 4), m); prev = p; }
        break; } }
    // plinth with a lit top
    lbox('stone', -.02, -.05, 0, W + .02, D + .02, .16, 32, 32, 'b');
    { const [xa, za] = toW(0, -jet), [xb, zb] = toW(W, D); const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), z0 = Math.min(za, zb), z1 = Math.max(za, zb); quad('floor', V(x0, .3, z1), V(x1, .3, z1), V(x1, .3, z0), V(x0, .3, z0), 128, 128); }
    // windows: front on every storey, back and open sides on upper storeys; glass, frame, sill, shutters
    const litWin = () => { const v = r() < (XK?.name === 'fallen' ? .22 : .55); return !day && v && fate !== 'empty'; };   // after the fall: a candle or a stove in a few windows, no power   // always draws, so night builds the same town as day
    const win = (face, a, y0, w, h, jj, quiet) => { // face: front/back; quiet: draw from a side stream so the town's random sequence is unchanged
      const out = face === 'f' ? -jj : D, s = face === 'f' ? -1 : 1, o = out + s * .002;
      const dO = (v) => out + s * v; // depth outward from the wall
      const g0 = (quiet ? !day && L.id % 2 && fate !== 'empty' : litWin()) ? 'glass_lit' : 'glass', g = XK?.paper ? (g0 === 'glass_lit' ? 'shoji_lit' : 'shoji') : g0;
      if (XK?.hab) { // a hab module's porthole: a round pane in a thick ring
        const r0 = Math.min(w, h) * .46, cy = y0 + h / 2, [px, pz] = toW(a, out), [qx, qz] = toW(a, out + s), yaw = Math.atan2(qx - px, qz - pz), at2 = (dz) => toW(a, out + s * dz);
        { const [x, z] = at2(.012); geo(g, new THREE.CylinderGeometry(r0, r0, .02, 14), new THREE.Matrix4().makeRotationY(yaw).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition(x, cy, z)); }
        { const [x, z] = at2(.03); geo('iron', new THREE.TorusGeometry(r0 + .035, .045, 4, 14), new THREE.Matrix4().makeRotationY(yaw).setPosition(x, cy, z)); }
        return; }
      lbox(g, a - w / 2, Math.min(o, dO(.01)), y0, a + w / 2, Math.max(o, dO(.01)), y0 + h, 16, 16, '');
      lbox('wood', a - w / 2 - .06, Math.min(out, dO(.05)), y0 - .02, a - w / 2, Math.max(out, dO(.05)), y0 + h + .02, 32, 32, '');
      lbox('wood', a + w / 2, Math.min(out, dO(.05)), y0 - .02, a + w / 2 + .06, Math.max(out, dO(.05)), y0 + h + .02, 32, 32, '');
      lbox('wood', a - w / 2 - .06, Math.min(out, dO(.06)), y0 + h, a + w / 2 + .06, Math.max(out, dO(.06)), y0 + h + .08, 32, 32, '');
      if (!XK?.paper) lbox('wood', a - .025, Math.min(out, dO(.03)), y0, a + .025, Math.max(out, dO(.03)), y0 + h, 32, 32, '');                    // mullion
      if (!XK?.paper) lbox('wood', a - w / 2, Math.min(out, dO(.03)), y0 + h * .55, a + w / 2, Math.max(out, dO(.03)), y0 + h * .55 + .04, 32, 32, '');  // transom
      if (!XK?.paper) lbox('stone', a - w / 2 - .1, Math.min(out, dO(.13)), y0 - .09, a + w / 2 + .1, Math.max(out, dO(.13)), y0, 32, 32, '');      // sill
      if (face === 'f' && y0 > 1 && flowers && !snow) { lbox('wood', a - w / 2, Math.min(out, dO(.2)), y0 - .2, a + w / 2, Math.max(out, dO(.2)), y0 - .08, 32, 32, '');
        for (let k = 0; k < 4; k++) { const fa = a - w / 2 + .07 + k * (w - .14) / 3; lbox(k % 2 ? 'fl_g' : flowerK, fa - .05, Math.min(out, dO(.18)), y0 - .08, fa + .05, Math.max(out, dO(.08)), y0 + .02 + (k % 2) * .03, 16, 16, ''); } }
      if (HOLD?.band.has(L.id) && face === 'f' && y0 < 1.2) for (const py of [y0 + h * .2, y0 + h * .62]) lbox('wood', a - w / 2 - .06, Math.min(out, dO(.09)), py, a + w / 2 + .06, Math.max(out, dO(.09)), py + h * .22, 32, 32, '');   // a band holding out: the street floor boarded up
      else if (fate === 'empty' && face === 'f') lbox(shutter === 'door' ? 'door' : shutter, a - w / 2 - .03, Math.min(out, dO(.075)), y0 - .03, a + w / 2 + .03, Math.max(out, dO(.075)), y0 + h + .03, 32, 32, '');   // an empty house: shutters closed
      else if (shutter !== 'door' && face === 'f') for (const sg of [-1, 1]) lbox(shutter, a + sg * (w / 2 + .06), Math.min(out, dO(.04)), y0, a + sg * (w / 2 + .06 + w * .48), Math.max(out, dO(.04)), y0 + h, 32, 32, '');
      if (face === 'f' && !quiet && r() < .25 && !day) {} };
    const nWin = Math.max(1, Math.round(W / .95));
    const bay = XK?.bay && W >= 2 && st >= 2 && (L.dist === 'rich' || L.dist === 'common') && fate !== 'empty' && r() < .4;
    const balc = XK?.balc && W >= 2 && L.dist !== 'ware' && L.dist !== 'miner' && fate !== 'empty' && r() < .55, bnK = XK?.neon ? pick(['cloth_red', 'cloth_teal', 'cloth_ochre', 'cloth_green']) : '';
    hs.forEach(([y0, y1, j], i) => {
      const ww = i === 0 ? .5 : .46, wh = i === 0 ? .7 : .72;
      if (i > 0) for (let k = 0; k < nWin; k++) win('f', (k + .5) * W / nWin, y0 + .38, ww, wh, j);
      if (XK?.bay && i === 1 && bay) { const a = W / 2, bw = Math.min(1.1, W - .6);   // a bay window: panelled base, glazed front and cheeks, a capped top
        lbox(wallK, a - bw / 2, -j - .34, y0 - .1, a + bw / 2, -j, y0 + .28, 32, 32, ''); lbox(day ? 'glass' : 'glass_lit', a - bw / 2 + .04, -j - .32, y0 + .28, a + bw / 2 - .04, -j - .3, y0 + 1.04, 16, 16, '');
        for (const e of [a - bw / 2, a + bw / 2 - .04]) lbox('glass', e, -j - .32, y0 + .28, e + .04, -j, y0 + 1.04, 16, 16, ''); for (const e of [a - bw / 2, a - .02, a + bw / 2 - .05]) lbox('wood', e, -j - .35, y0 + .28, e + .05, -j - .3, y0 + 1.04, 16, 16, '');
        lbox('parapet', a - bw / 2 - .04, -j - .38, y0 + 1.04, a + bw / 2 + .04, -j, y0 + 1.12, 32, 32, ''); }
      else if (XK?.balc && i > 0 && balc && (i + L.id) % 2 === 0) { const b0 = W >= 3 ? .3 : .15, b1 = W - b0, dp = XK.neon ? .42 : .5, rk3 = XK.neon ? 'iron' : 'parapet';   // a balcony: slab, posts and a rail (cyber: steel with a neon lip)
        lbox('stone', b0, -j - dp, y0 - .02, b1, -j, y0 + .06, 32, 32, ''); lbox(rk3, b0, -j - dp, y0 + .06, b1, -j - dp + .04, y0 + .5, 16, 16, ''); for (const e of [b0, b1 - .04]) lbox(rk3, e, -j - dp, y0 + .06, e + .04, -j, y0 + .5, 16, 16, '');
        if (XK.neon) lbox('neon_' + bnK, b0, -j - dp - .015, y0 - .02, b1, -j - dp + .005, y0 + .02, 16, 16, ''); }
      if (i > 0 && cellOut(W / 2, D - .5, 'b')) for (let k = 0; k < Math.max(1, nWin - 1); k++) win('b', (k + .5) * W / Math.max(1, nWin - 1), y0 + .42, .36, .58, 0);
    });
    // side walls that face open air: timber frame on timber houses, and windows
    const sideGF = !!XK && !timber && !XK.paper;   // a setting's plain houses light their ground floor's flank too
    for (const sd of ['l', 'r']) if (cellOut(sd === 'l' ? 0 : W, D / 2, sd)) {
      const a = sd === 'l' ? -.03 : W + .03, a2 = sd === 'l' ? 0 : W;
      if (timber && XK?.paper) hs.forEach(([y0, y1, j], i) => { if (i === 0) return; for (let d = -j; d <= D + .01; d += (D + j) / Math.max(1, Math.round(D + j))) lbox('cloth_red', Math.min(a, a2), Math.max(-j, d - .07), y0, Math.max(a, a2), Math.min(D, d + .07), y1, 16, 16, ''); });
      else if (timber) hs.forEach(([y0, y1, j], i) => { if (i === 0) return;
        lbox('beam', Math.min(a, a2), -j, y0, Math.max(a, a2), D, y0 + .1, 32, 32, ''); lbox('beam', Math.min(a, a2), -j, y1 - .1, Math.max(a, a2), D, y1, 32, 32, '');
        for (let d = -j; d <= D + .01; d += (D + j) / Math.max(2, Math.round(D + j))) lbox('beam', Math.min(a, a2), d - .05, y0, Math.max(a, a2), d + .05, y1, 32, 32, ''); });
      if (!timber && r() < .4) lbox('lead', Math.min(a, a2) - .03, -.02, .1, Math.max(a, a2) + .03, .06, eave, 16, 16, '');
    }
    if (sideGF) for (const sd of ['l', 'r']) { const a = sd === 'l' ? -.02 : W + .02, a2 = sd === 'l' ? 0 : W;   // a storey band round every plain flank, even one left bare by a lot not built yet (audit #6: blank side walls); a neighbour's wall hides it
      hs.forEach(([y0], i) => { if (i > 0) lbox('stone', Math.min(a, a2) - .02, -.02, y0 - .05, Math.max(a, a2) + .02, D + .02, y0 + .03, 32, 32, ''); }); }
    for (const sd of ['l', 'r']) if (D >= 2 || sideGF) for (const dpos of D >= 3 ? [D * .3, D * .72] : [D / 2]) { if (!cellOut(sd === 'l' ? 0 : W, dpos, sd)) continue;
      hs.forEach(([y0], i) => { if (i === 0 && !sideGF) return; const a = sd === 'l' ? -.001 : W + .001;
        const [x0, z0] = toW(a, dpos - .2), [x1, z1] = toW(a, dpos + .2), out = sd === 'l' ? -1 : 1;
        // the pane stands proud on both faces of the wall plane: which way 'out' points depends on the lot's facing
        const lx = Math.min(x0, x1), hx = Math.max(x0, x1), lz = Math.min(z0, z1), hz = Math.max(z0, z1);
        const nx = (L.f === 'S' || L.f === 'N') ? (L.f === 'S' ? out : -out) * .02 : 0, nz = (L.f === 'E' || L.f === 'W') ? (L.f === 'W' ? out : -out) * .02 : 0;
        cube(XK?.paper ? (litWin() ? 'shoji_lit' : 'shoji') : litWin() ? 'glass_lit' : 'glass', lx + -Math.abs(nx), y0 + (XK?.paper ? .7 : .45), lz + -Math.abs(nz), hx + Math.abs(nx), y0 + 1.0, hz + Math.abs(nz), 16, 16, '');
        cube('wood', lx + -Math.abs(nx * 2) - (nz ? .05 : 0), y0 + .4, lz + -Math.abs(nz * 2) - (nx ? .05 : 0), hx + Math.abs(nx * 2) + (nz ? .05 : 0), y0 + .45, hz + Math.abs(nz * 2) + (nx ? .05 : 0), 32, 32, '');
        cube('wood', lx + -Math.abs(nx * 2) - (nz ? .05 : 0), y0 + 1.0, lz + -Math.abs(nz * 2) - (nx ? .05 : 0), hx + Math.abs(nx * 2) + (nz ? .05 : 0), y0 + 1.06, hz + Math.abs(nz * 2) + (nx ? .05 : 0), 32, 32, '');
        cube('stone', lx - .08 + -Math.abs(nx * 4), y0 + .38, lz - .08 * (nz ? 0 : 0) + -Math.abs(nz * 4), hx + .08 * 0 + Math.abs(nx * 4), y0 + .45, hz + Math.abs(nz * 4), 32, 32, ''); }); }
    // ground floor: a shop (open front, counter, awning, sign) or a door with a window
    {
      // the door must open onto street, never onto the next lot: lots wider than their street frontage keep the door on the frontage
      const frontOK = (a) => { const [fx, fz] = toW(a, -.5); return WALKK.has(at(Math.floor(fx), Math.floor(fz))); };
      let doorA = W >= 2 ? (r() < .5 ? .55 : W - .55) : W / 2;
      if (W >= 2 && !frontOK(doorA)) { const alt = [W - doorA, ...Array.from({ length: W }, (_, k) => k + .5)].find((a) => frontOK(a)); if (alt != null) doorA = alt; }
      const door = (a, hw = .36) => { HS.doorA = a; HS.door = toW(a, -.45); HS.doorW = hw * 2; houseInfo.push({ door: toW(a, -.45), kind: isInn ? 'inn' : isShop ? 'shop' : 'home', hid: HS.id, empty: fate === 'empty' });
        // an empty house is boarded up; a home the party owns wears a blue board with a gold house over its door (shop signs never use blue), flat to the street so the camera reads it
        if (fate === 'empty') for (const py of [.5, 1.05]) lbox('wood', a - hw - .14, -.09, py, a + hw + .14, -.04, py + .13, 32, 32, '');
        if (HOLD?.band.has(L.id)) { for (const py of [.3, .75, 1.2]) lbox('wood', a - hw - .14, -.09, py, a + hw + .14, -.04, py + .16, 32, 32, '');   // its door nailed shut: they come and go by a ladder to the first floor
          const la = a + (a > W / 2 ? -.95 : .95); for (const e of [-.16, .16]) lbox('wood', la + e - .02, -.34, 0, la + e + .02, -.3, GH + .5, 16, 16, ''); for (let ry = .3; ry < GH + .4; ry += .3) lbox('wood', la - .16, -.33, ry, la + .16, -.31, ry + .03, 8, 8, ''); }
        if (owned) group(() => { lbox('wood', a - .3, -.1, 1.64, a + .3, -.02, 2.1, 32, 32, ''); lbox('cloth_blue', a - .25, -.12, 1.69, a + .25, -.02, 2.05, 32, 32, '');
          // a small gold house on the board: walls, then a roof stepped up to its ridge
          lbox('gold', a - .06, -.14, 1.75, a + .06, -.02, 1.85, 16, 16, ''); for (const [rw, r0, r1] of [[.1, 1.85, 1.89], [.065, 1.89, 1.93], [.03, 1.93, 1.97]]) lbox('gold', a - rw, -.14, r0, a + rw, -.02, r1, 16, 16, '');
          for (const c of [-.22, .22]) lbox('iron', a + c - .02, -.13, 2.08, a + c + .02, 0, 2.14, 16, 16, ''); });
        // a cellar dug under it: slanted cellar doors beside the front door; bays built on: a lean-to across the back, where the yard behind is free
        if (owned && grown?.cellar) group(() => { const c = a + .95 <= W - .2 ? a + .95 : a - .95; lbox('wood', c - .34, -.8, 0, c + .34, -.06, .2, 32, 32, ''); lbox('iron', c - .02, -.82, .02, c + .02, -.06, .22, 16, 16, ''); for (const x of [-.18, .18]) lbox('iron', c + x - .05, -.5, .2, c + x + .05, -.42, .24, 16, 16, ''); });
        if (owned && grown?.annex) { const [fx, fy] = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[L.f], back = fy ? Array.from({ length: L.w }, (_, i) => [L.x + i, fy > 0 ? L.y - 1 : L.y + L.d]) : Array.from({ length: L.d }, (_, j) => [fx > 0 ? L.x - 1 : L.x + L.w, L.y + j]);
          if (back.every(([x, y]) => at(x, y) === 'yard')) group(() => { const h = GH * .82; lbox(groundK, .25, D, 0, W - .25, D + 1.15, h, 64, 64, 'tb'); lbox(roofK, .12, D - .05, h, W - .12, D + 1.3, h + .14, 64, 64, ''); lbox('wood', W / 2 - .3, D + 1.15, 0, W / 2 + .3, D + 1.19, 1.3, 32, 32, ''); }); }
        lbox('door', a - hw, -.03, .16, a + hw, 0, 1.45, 32, 32, ''); lbox('stone', a - hw - .1, -.08, .16, a - hw, 0, 1.55, 32, 32, ''); lbox('stone', a + hw, -.08, .16, a + hw + .1, 0, 1.55, 32, 32, '');
        lbox('stone', a - hw - .1, -.08, 1.45, a + hw + .1, 0, 1.58, 32, 32, ''); lbox('stone', a - hw - .14, -.32, 0, a + hw + .14, 0, .1, 32, 32, '');   // jambs, lintel, step
        lbox('iron', a + .18, -.06, .75, a + .24, -.03, .82, 16, 16, '');
        // an airlock porch before every hab door (space panels r4-r6 2026-12-31: doors flush onto the street in a sealed world): a boxed vestibule, a hatch rim, a suit-locker light
        if (XK?.hab) { const vw = hw + .22, vd = -.6; lbox(wallK, a - vw, vd, 0, a - vw + .08, -.02, 1.85, 32, 32, ''); lbox(wallK, a + vw - .08, vd, 0, a + vw, -.02, 1.85, 32, 32, ''); lbox(wallK, a - vw, vd, 1.85, a + vw, -.02, 1.97, 32, 32, '');
          lbox('iron', a - vw, vd - .03, 0, a - vw + .1, vd, 1.85, 16, 16, ''); lbox('iron', a + vw - .1, vd - .03, 0, a + vw, vd, 1.85, 16, 16, ''); lbox('iron', a - vw, vd - .03, 1.75, a + vw, vd, 1.85, 16, 16, ''); lbox('lamp', a + vw - .06, vd + .1, 1.3, a + vw + .01, vd + .25, 1.42, 16, 16, ''); }
        if (XK?.hab) { lbox('iron', a - hw - .16, -.12, .16, a - hw - .04, -.02, 1.62, 16, 16, ''); lbox('iron', a + hw + .04, -.12, .16, a + hw + .16, -.02, 1.62, 16, 16, ''); lbox('cloth_ochre', a - hw - .16, -.13, 1.58, a + hw + .16, -.03, 1.7, 16, 16, '');
          lbox('dark', a - .012, -.04, .16, a + .012, -.03, 1.45, 16, 16, ''); lbox('lamp', a - .08, -.15, 1.72, a + .08, -.05, 1.8, 16, 16, ''); } };
      if (isShop) {
        // a two-bay shop keeps a door beside its window: established shops are walked into, the door never stands behind the counter
        const mir = !frontOK(W >= 3 ? W - .55 : W - .5) && frontOK(W >= 3 ? .55 : .5);   // door end faces the next lot: mirror, door on the street end
        const s0 = mir ? (W >= 3 ? 1.1 : 1.0) : W >= 3 ? .3 : .2, s1 = mir ? W - (W >= 3 ? .3 : .2) : W - (W >= 3 ? 1.1 : 1.0);
        const shopEnd = s1;
        lbox('dark', s0, -.01, .25, shopEnd, 0, 1.45, 32, 32, '');
        lbox('wood', s0 - .08, -.06, .16, s0, 0, 1.55, 32, 32, ''); lbox('wood', shopEnd, -.06, .16, shopEnd + .08, 0, 1.55, 32, 32, ''); lbox('beam', s0 - .1, -.08, 1.45, shopEnd + .1, 0, 1.6, 32, 32, '');
        if (XK?.fascia) { const fk = pick(['cloth_red', 'cloth_teal', 'cloth_green', 'cloth_ochre', 'cloth_linen']); lbox(XK.neon ? 'neon_' + fk : fk, s0 - .08, -.12, 1.6, shopEnd + .08, -.04, 1.88, 16, 16, ''); lbox('dark', s0 + .2, -.13, 1.68, shopEnd - .2, -.12, 1.8, 16, 16, ''); }   // a shop fascia with its name panel
        lbox('wood', s0, -.4, .55, shopEnd, 0, .7, 32, 32, ''); lbox('wood', s0 + .05, -.36, .16, shopEnd - .05, -.04, .55, 32, 32, '');   // counter
        // the counter is solid: walking through it put the party's legs inside the boards
        { const [cx0, cz0] = toW(s0, -.3), [cx1, cz1] = toW(shopEnd, 0); solids.push([Math.min(cx0, cx1), Math.min(cz0, cz1), Math.max(cx0, cx1), Math.max(cz0, cz1)]); }
        const [ck, col] = qk && ((L.id * 2654435761) >>> 0) % 10 < 6 ? [qk.sign, 0] : pick(shopSign);
        // goods on the counter: two or three colour blocks
        const gcol = pick([[0xc8a050, 0xa86a3a], [0x7a9a4a, 0xc84a3a], [0xd8d0c0, 0x8a7aa8], [0x5a7aa8, 0xc8c0b0]]);
        for (let a = s0 + .15, k = 0; a < shopEnd - .15; a += .3, k++) lbox(k % 2 ? 'cloth_linen' : 'wood', a - .1, -.33, .7, a + .1, -.1, .82 + (k % 3) * .04, 32, 32, '');
        // awning: a sloped cloth from the lintel out over the street, with a valance
        const ay = 1.78, ao = -.85, av = 1.42;
        if (XK && !XK.paper && XK.name !== 'scrap' && XK.name !== 'twenties') group(() => { const top = XK.hab ? 'glass' : XK.neon ? 'iron' : ck, lip = XK.neon && /^cloth_/.test(ck) ? 'neon_' + ck : XK.hab ? 'lamp' : 'iron';   // a flat canopy off the fascia: steel and glass, not cloth
          lbox(top, s0 - .1, -.75, ay - .08, shopEnd + .1, 0, ay, 32, 32, ''); lbox(lip, s0 - .1, -.78, ay - .14, shopEnd + .1, -.75, ay, 16, 16, ''); });
        else if (XK?.noren) group(() => {   // Japan (walk-in panel 2027-01-01: Chinese cloth awnings): a short tiled eave (hisashi) over the front, the shop's noren hung from the lintel in split panels
          const ey = ay + .18, eo = -.5, ek = /thatch/.test(roofK) ? 'roof_slate' : roofK; quad(ek, P3(s0 - .15, eo, ey - .26), P3(shopEnd + .15, eo, ey - .26), P3(shopEnd + .15, -.02, ey), P3(s0 - .15, -.02, ey), 32, 32);
          quad(ek, P3(shopEnd + .15, -.02, ey - .02), P3(shopEnd + .15, eo, ey - .28), P3(s0 - .15, eo, ey - .28), P3(s0 - .15, -.02, ey - .02), 32, 32);
          lbox('beam', s0 - .05, -.1, ay - .04, shopEnd + .05, -.04, ay + .02, 16, 16, '');   // the curtain rod
          const nk = L.id % 4 === 3 ? 'cloth_ochre' : 'cloth_red', len = L.id % 2 ? .62 : .42, np = Math.max(2, Math.round((shopEnd - s0) / .34)), pw = (shopEnd - s0) / np;
          for (let k = 0; k < np; k++) { const a = s0 + k * pw; lbox(nk, a + .015, -.09, ay - len, a + pw - .015, -.07, ay - .02, 16, 16, ''); }
          lbox('plaster_white', s0 + (shopEnd - s0) / 2 - .12, -.095, ay - len * .62, s0 + (shopEnd - s0) / 2 + .12, -.092, ay - len * .3, 16, 16, ''); });   // the house mark in white across the middle
        else group(() => { quad(ck, P3(s0 - .1, ao, av), P3(shopEnd + .1, ao, av), P3(shopEnd + .1, -.02, ay), P3(s0 - .1, -.02, ay), 32, 32);
        quad(ck, P3(shopEnd + .1, -.02, ay - .02), P3(shopEnd + .1, ao, av - .02), P3(s0 - .1, ao, av - .02), P3(s0 - .1, -.02, ay - .02), 32, 32);
        quad(ck, P3(s0 - .1, ao, av - .14), P3(shopEnd + .1, ao, av - .14), P3(shopEnd + .1, ao, av), P3(s0 - .1, ao, av), 32, 32);
        quad(ck, P3(shopEnd + .1, ao, av - .14), P3(s0 - .1, ao, av - .14), P3(s0 - .1, ao, av), P3(shopEnd + .1, ao, av), 32, 32); });
        HS.shopA = [s0, shopEnd]; if (W >= 3) door(mir ? .55 : W - .55); else door(mir ? .5 : W - .5, .3);
        // hanging sign on an iron bracket
        group(() => { const sa = mir ? (W >= 3 ? .08 : W - .1) : W >= 3 ? W - .08 : .1;
          if (XK?.noren) { lbox('dark', sa - .09, -.04, 2.08, sa + .09, .02, 2.5, 16, 16, ''); lbox('plaster_white', sa - .07, -.045, 2.12, sa + .07, -.04, 2.46, 16, 16, ''); }   // a wooden kanban board up by the eave, not the Chinese gold-lettered banner
          else if (XK?.paper) { lbox('beam', sa - .02, -.5, 2.25, sa + .02, 0, 2.29, 16, 16, ''); lbox(L.id % 3 ? 'cloth_red' : 'dark', sa - .015, -.44, .95, sa + .015, -.1, 2.25, 32, 32, ''); lbox('gold', sa - .017, -.31, 1.15, sa + .017, -.23, 2.1, 16, 16, '');   // a long shop banner, its name in gold down the cloth
            for (const la of [s0 + .2, shopEnd - .2]) { lbox('iron', la - .01, -.1, 1.9, la + .01, 0, 1.92, 16, 16, ''); lbox('cloth_red', la - .09, -.21, 1.6, la + .09, -.03, 1.88, 16, 16, ''); lbox('gold', la - .06, -.18, 1.56, la + .06, -.06, 1.6, 16, 16, ''); } }
          else if (XK && !XK.neon && !XK.hab && XK.name !== 'scrap') { lbox('iron', sa - .02, -.55, 2.05, sa + .02, 0, 2.09, 16, 16, ''); lbox('lamp', sa - .05, -.5, 1.62, sa + .05, -.1, 2.02, 16, 16, ''); lbox(ck, sa - .055, -.46, 1.66, sa + .055, -.14, 1.98, 32, 32, ''); }   // a lit box sign
          else if (XK?.hab) { lbox('iron', sa - .02, -.1, 1.5, sa + .02, 0, 2.2, 16, 16, ''); lbox('stained', sa - .01, -.62, 1.55, sa + .01, -.1, 2.1, 16, 16, ''); lbox('lamp', sa - .02, -.64, 1.53, sa + .02, -.08, 1.56, 16, 16, ''); }   // a holo pane on a stalk
          else if (XK?.neon) { const nk = /^cloth_/.test(ck) ? 'neon_' + ck : 'neon_cloth_teal', y0 = 1.3 + (L.id % 3) * .12, y1 = y0 + .9;   // a tall blade sign: a dark panel framed in neon tube, glyphs lit down its face
            lbox('iron', sa - .02, -.75, y1 - .06, sa + .02, 0, y1 - .02, 16, 16, ''); lbox('iron', sa - .02, -.75, y0 + .02, sa + .02, 0, y0 + .06, 16, 16, ''); lbox('dark', sa - .03, -.7, y0, sa + .03, -.3, y1, 32, 32, '');
            for (const [a0, a1, b0, b1] of [[-.7, -.3, y1 - .02, y1], [-.7, -.3, y0, y0 + .02], [-.7, -.68, y0, y1], [-.32, -.3, y0, y1]]) lbox(nk, sa - .034, a0, b0, sa + .034, a1, b1, 16, 16, '');
            for (let k = 0, gy = y1 - .14; gy > y0 + .1; k++, gy -= .17) lbox(nk, sa - .034, -.58 + ((L.id + k) % 2) * .05, gy - .07, sa + .034, -.42 + ((L.id + k) % 3) * .02, gy, 16, 16, ''); }
          else { lbox('iron', sa - .02, -.75, 2.05, sa + .02, 0, 2.09, 16, 16, '');
            lbox(ck, sa - .03, -.68, 1.62, sa + .03, -.28, 2.0, 32, 32, ''); lbox('wood', sa - .035, -.7, 1.6, sa + .035, -.26, 1.64, 32, 32, ''); } });
        if (!day) { const [lx, lz] = toW(W / 2, -.7); addLight(lx, 1.3, lz, 2.2, 4.5, XK?.lampC ?? LC, 1); }
      } else if (isInn) {
        const dA = W / 2; door(dA);
        for (const wa of [dA - 1.05, dA + 1.05]) if (wa > .35 && wa < W - .35) win('f', wa, .7, .6, .62, 0);
        for (const la of [dA - .62, dA + .62]) { group(() => { lbox('iron', la - .02, -.25, 1.78, la + .02, 0, 1.82, 16, 16, ''); lbox('lamp', la - .07, -.3, 1.52, la + .07, -.16, 1.72, 16, 16, ''); lbox('iron', la - .09, -.32, 1.72, la + .09, -.14, 1.76, 16, 16, ''); });
          const [lx, lz] = toW(la, -.4); addLight(lx, 1.6, lz, day ? 0 : 2.8, 5, XK?.lampC ?? 0xffa850, 2); }
        // a painted board on a long bracket over the street, with a gilt tankard on top
        group(() => { const sa = dA + 1.6 < W ? dA + 1.6 : .15; lbox('iron', sa - .02, -1.0, 2.25, sa + .02, 0, 2.3, 16, 16, ''); lbox('iron', sa - .02, -.5, 1.85, sa + .02, -.02, 1.89, 16, 16, '');
        lbox('wood', sa - .045, -.95, 1.55, sa + .045, -.4, 2.12, 32, 32, ''); lbox('cloth_red', sa - .05, -.9, 1.6, sa + .05, -.45, 2.07, 32, 32, ''); lbox('gold', sa - .06, -.76, 1.72, sa + .06, -.58, 1.95, 16, 16, ''); });
        // bench and barrels by the door
        lbox('wood', dA - 2.0, -.5, .32, dA - .9, -.2, .38, 32, 32, ''); for (const ba of [dA - 1.95, dA - .95]) lbox('wood', ba, -.48, 0, ba + .06, -.22, .32, 32, 32, '');
        { const [bx0, bz0] = toW(dA - 2.0, -.5), [bx1, bz1] = toW(dA - .9, -.2); solids.push([Math.min(bx0, bx1), Math.min(bz0, bz1), Math.max(bx0, bx1), Math.max(bz0, bz1)]); const [ox, oz] = toW(0, 0), [nx, nz] = toW(0, -1); if (!XK) for (const a of [dA - 1.7, dA - 1.2]) { const [qx, qz] = toW(a, -.36); seatsAt.push({ x: qx, z: qz, h: .38, tx: nx - ox, tz: nz - oz }); } }
        houseInfo.push({ inn: P3(dA, -.6, 0) });
      } else {
        // a one-bay front gets a narrower door to one side and a slit window beside it, so the ground floor has daylight
        if (W < 2) { door(.37, .27); win('f', .87, .7, .2, .62, 0, 1); } else door(doorA);
        // an alehouse hangs out its ale-stake: a pole over the street with a bush of greenery at its end
        if (HS.ale && !owned && (!XK || XK.ale)) { const sa = W < 2 ? .37 : doorA; group(() => { lbox('wood', sa - .03, -1.0, 2.02, sa + .03, 0, 2.08, 16, 16, ''); lbox('iron', sa - .02, -.55, 1.7, sa + .02, -.02, 1.74, 16, 16, '');
          lbox('grass', sa - .2, -1.18, 1.62, sa + .2, -.8, 2.0, 32, 32, ''); lbox('grass', sa - .14, -1.12, 1.52, sa + .14, -.86, 1.66, 32, 32, ''); }); }
        const wa = doorA < W / 2 ? doorA + 1 : doorA - 1; if (W >= 2 && wa > .3 && wa < W - .3) win('f', wa, .7, .5, .62, 0);
        if (W >= 3) win('f', doorA < W / 2 ? W - .5 : .5, .7, .5, .62, 0);
        // a lantern beside some doors
        if (r() < (XK ? .45 : isInn ? 1 : .06)) { const la = doorA + (doorA < W / 2 ? .62 : -.62), lt = Math.min(1.72, eave - .42); lbox('iron', la - .02, -.25, lt + .06, la + .02, 0, lt + .1, 16, 16, ''); lbox('lamp', la - .07, -.3, lt - .2, la + .07, -.16, lt, 16, 16, ''); lbox('iron', la - .09, -.32, lt, la + .09, -.14, lt + .04, 16, 16, '');
          const [lx, lz] = toW(la, -.4); addLight(lx, 1.6, lz, 2.6, 5, XK?.lampC ?? 0xffa850, 2); }
      }
    }
    // cellar steps from the street: a pair of oak flaps flush in the paving by the front wall, iron-bound (planned by the interior planner's own seed, so the town's random stream is untouched)
    if (!isInn) { const cs = cellarSteps(HS, { seed: S.seed }); if (cs && cs.street) { const a = cs.a, hw = .26;
      lbox('stone', a - hw - .06, -.56, 0, a + hw + .06, -.04, .025, 32, 32, ''); lbox('door', a - hw, -.52, .025, a - .01, -.08, .04, 32, 32, ''); lbox('door', a + .01, -.52, .025, a + hw, -.08, .04, 32, 32, '');
      for (const d of [-.44, -.16]) lbox('iron', a - hw + .02, d - .02, .04, a + hw - .02, d + .02, .05, 16, 16, ''); lbox('iron', a - .05, -.33, .04, a + .05, -.27, .06, 16, 16, '');
      HS.cellarAt = toW(a, -.3); HS.cellarSx = cs.sx; } }
    // roof: ridge along the front for most, gable to the street on narrow deep plots; overhangs at eaves, none into a neighbour
    // modern panel r3 2026-12-31: houses keep pitched or hipped roofs; flat roofs with plant only on shops and blocks on the main street and square
    const hRoof = XK?.name === 'modern' && st <= 3 && L.dist !== 'ware' && !(P.rank > 0 && st === 3 && (L.street === 'main' || L.street === 'square') && ((L.plot ?? L.id) % 3 === 0)) ? 'pitch' : XK?.mixed && st <= 3 && (L.dist === 'cottage' || L.dist === 'poor' || (L.dist === 'common' && L.street !== 'main' && L.street !== 'square') || XK.name === 'twenties') ? 'pitch' : XK?.roof;   // 1920s panel: slate roofs on all but the shopping streets' three-storey blocks   // modern towns mix pitched-roof houses into the flat blocks
    const gableFront = (L.f !== 'N' && (W <= 3 && D >= 3 && r() < (L.dist === 'ware' ? .95 : L.street === 'main' || L.street === 'square' ? .8 : .6)) || (W === 2 && D === 2 && r() < (L.dist === 'ware' ? .8 : .3))) && !XK?.paper;
    HS.gable = gableFront; HS.out = { l: cellOut(0, D / 2, 'l'), r: cellOut(W, D / 2, 'r'), b: cellOut(W / 2, D - .5, 'b') };
    const rk = roofVar, ridgeK = roofK.replace('roof', 'ridge');
    const oh = .24, ohL = cellOut(0, D / 2, 'l') ? .14 : 0, ohR = cellOut(W, D / 2, 'r') ? .14 : 0;
    const roofTex = (k) => snow ? 'roof_snow' : k;
    const front = -topJ;
    if (XK?.hab) {
      // a hab module: a barrel vault ribbed every bay (domes on the small ones), end caps in the wall panel, a mast on some
      const span = D - front, rr = span / 2, md = front + rr, sq = .72, rk2 = snow ? 'roof_snow' : 'roof_flat', [ox, oz] = toW(0, 0), [ux, uz] = toW(1, 0), ax = ux - ox, az = uz - oz;
      lbox('parapet', -.02, front, eave - .02, W + .02, D, eave + .05, 32, 32, '');
      if (W <= 2.2 && span <= 2.4) { const rd = Math.min(W, span) / 2 * .96, [x, z] = toW(W / 2, md);
        // four tops, so a row of small modules is not a row of identical eyes (space panels r8-r9 2026-12-31): a domed top with its skylight to one side, a faceted dome
        // with vents and an aerial, a flat drum lid carrying a tank or a solar panel, a low dome under a sun shade
        const form = Math.floor(rngOf(seed * 977 + L.id * 131 + 7)() * 4), M4 = (x2, y2, z2) => new THREE.Matrix4().makeTranslation(x2, y2, z2);
        geo('iron', new THREE.TorusGeometry(rd + .01, .04, 4, 16).rotateX(Math.PI / 2), M4(x, eave + .07, z)); let top = eave + rd * .8;
        if (form === 0) { geo(rk2, new THREE.SphereGeometry(rd, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .8, 1), M4(x, eave + .05, z)); const [sx2, sz2] = toW(W / 2 + rd * .38, md - rd * .2); geo('iron', new THREE.BoxGeometry(rd * .38, .08, rd * .38), M4(sx2, eave + .05 + rd * .6, sz2)); geo('lead', new THREE.CylinderGeometry(.05, .05, .3, 6), M4(x - rd * .3, eave + rd * .72, z + rd * .2)); }   // a square roof hatch and a vent, not a round eye
        else if (form === 1) { geo(rk2, new THREE.SphereGeometry(rd, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .7, 1), M4(x, eave + .05, z)); top = eave + rd * .7;
          for (let k = 0; k < 3; k++) { const a = k * 2.1 + L.id; geo('lead', new THREE.CylinderGeometry(.06, .06, .22, 6), M4(x + Math.cos(a) * rd * .5, eave + rd * .5, z + Math.sin(a) * rd * .5)); }
          geo('iron', new THREE.CylinderGeometry(.015, .015, 1.1, 4), M4(x, top + .55, z)); geo('lamp', new THREE.BoxGeometry(.06, .06, .06), M4(x, top + 1.1, z)); }
        else if (form === 2) { geo(wallK, new THREE.CylinderGeometry(rd, rd, .35, 16), M4(x, eave + .22, z)); geo(rk2, new THREE.CylinderGeometry(rd * 1.02, rd * 1.02, .05, 16), M4(x, eave + .42, z)); top = eave + .45;
          if (L.id % 2) { geo('iron', new THREE.CylinderGeometry(rd * .35, rd * .35, .45, 10), M4(x - rd * .3, top + .22, z)); geo('lead', new THREE.CylinderGeometry(rd * .36, rd * .36, .04, 10), M4(x - rd * .3, top + .46, z)); }
          else geo(Mt.solar ? 'solar' : 'glass', new THREE.BoxGeometry(rd * 1.2, .04, rd * .9).rotateZ(.35), M4(x, top + .25, z)); }
        else { geo(rk2, new THREE.SphereGeometry(rd, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .5, 1), M4(x, eave + .05, z)); top = eave + rd * .5;
          for (const s2 of [-1, 1]) for (const s3 of [-1, 1]) geo('iron', new THREE.CylinderGeometry(.035, .035, .7, 4), M4(x + s2 * rd * .62, top + .05, z + s3 * rd * .36));   /* a solar canopy on four posts in a frame (space panel r21 2026-12-31: a yellow sheet floated over the dome) */ geo('iron', new THREE.BoxGeometry(rd * 1.4, .06, rd * .84), M4(x, top + .4, z)); geo(Mt.solar ? 'solar' : 'glass', new THREE.BoxGeometry(rd * 1.32, .03, rd * .76), M4(x, top + .44, z)); }
        houseInfo.push({ id: L.id, top: top + .1 });
      } else {
        const th = Math.atan2(-az, ax), [cx, cz] = toW(W / 2, md);
        geo(rk2, new THREE.CylinderGeometry(rr, rr, W + .1, 18, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, sq, 1), new THREE.Matrix4().makeRotationY(th).setPosition(cx, eave + .05, cz));
        for (const [ea, sg] of [[-.05, -1], [W + .05, 1]]) { const [x, z] = toW(ea, md), phi = Math.atan2(sg * ax, sg * az); geo(wallK, new THREE.CircleGeometry(rr, 18, 0, Math.PI).scale(1, sq, 1), new THREE.Matrix4().makeRotationY(phi).setPosition(x, eave + .05, z)); }
        const nR = Math.max(2, Math.round(W / .9)); for (let k = 0; k <= nR; k++) { const [x, z] = toW(-.03 + k * (W + .06) / nR, md); geo('iron', new THREE.TorusGeometry(rr + .015, .035, 4, 18, Math.PI).scale(1, sq, 1), new THREE.Matrix4().makeRotationY(Math.atan2(ax, az)).setPosition(x, eave + .05, z)); }
        if (r() < .5) { const [x, z] = toW(W * .5, md); geo('lamp', new THREE.BoxGeometry(.12, .06, .12), new THREE.Matrix4().makeTranslation(x, eave + .05 + rr * sq + .01, z)); }
        /* the vault's years seen from above: replaced plates in another finish, a dust-dark band along the lee side, scorch under a vent (space panels r8-r17 2026-12-31: every hull brand new) */
        { const rw2 = rngOf(seed * 613 + L.id * 37), np = Math.floor(rw2() * 4); for (let k = 0; k < np; k++) { const a0 = .25 + rw2() * (W - .9), len = .35 + rw2() * .5, t0 = .3 + rw2() * 1.9, [x, z] = toW(a0 + len / 2, md);
            geo(['iron', 'roof_terra', 'cloth_ochre', 'plaster_cream'][Math.floor(rw2() * 4)], new THREE.CylinderGeometry(rr + .02, rr + .02, len, 8, 1, true, t0, .5 + rw2() * .5).rotateZ(Math.PI / 2).scale(1, sq, 1), new THREE.Matrix4().makeRotationY(th).setPosition(x, eave + .05, z)); }
          /* no dark band: it read as a hole in the hull (space panel r18 2026-12-31) */ }
        houseInfo.push({ id: L.id, top: eave + rr * sq + .1 });
      }
      if (r() < .35) group(() => { const va = r() < .5 ? .25 : W - .25, vd = D - .25; lbox('iron', va - .03, vd - .03, eave, va + .03, vd + .03, eave + 1.3, 16, 16, ''); lbox('lamp', va - .05, vd - .05, eave + 1.3, va + .05, vd + .05, eave + 1.38, 16, 16, ''); lbox('iron', va - .25, vd - .01, eave + 1.0, va + .25, vd + .01, eave + 1.03, 16, 16, ''); });
    } else if (XK && hRoof === 'flat') {
      // a flat roof behind a parapet, with roof plant: an air-conditioning box, a vent stack, a water tank on the bigger ones
      const ph = .3, pt = .1, rk2 = snow ? 'roof_snow' : 'roof_flat';
      lbox(rk2, 0, front, eave - .02, W, D, eave + .03, 64, 64, '');
      lbox('parapet', -.02, front - .04, eave, W + .02, front + pt, eave + ph, 32, 32, '');
      lbox('parapet', -.02, D - pt, eave, W + .02, D + .02, eave + ph, 32, 32, '');
      // a fringe house grows by what its people bolt on (cyber rewrite panels 1-3 2027-01-01: the town's parapeted blocks in corrugated skin): a container
      // stacked askew on the roof, a steel stair zigzagging up the side wall to it, a tarp lean-to over the back
      if (XK?.name === 'cyber' && (P.rank | 0) === 0) { const cv = (L.id * 7 + seed) % 6, CK = ['boat_r', 'iron', 'boat_g', 'iron', 'boat_b', 'copper'];
        if (cv < 4 && W >= 1.6) { const cw = Math.min(W * .8, 2.1), cx0 = cv % 2 ? W - cw + .25 : -.25, cd = Math.min(D * .6, .95), cy0 = front + .25 + (cv % 3) * .12; lbox(CK[cv], cx0, cy0, eave + ph, cx0 + cw, cy0 + cd, eave + ph + .85, 32, 32, 'b');
          // a container, not a box (cyber panel r5 2027-01-01): ribs down both long sides, a door at one end with its lock bars, a ladder up to it from the roof
          const h0 = eave + ph, h1 = h0 + .85; for (let t = cx0 + .14; t < cx0 + cw - .1; t += .2) { lbox('dark', t, cy0 - .014, h0 + .06, t + .025, cy0, h1 - .06, 8, 8, ''); lbox('dark', t, cy0 + cd, h0 + .06, t + .025, cy0 + cd + .014, h1 - .06, 8, 8, ''); lbox('dark', t, cy0 + .04, h1, t + .025, cy0 + cd - .04, h1 + .012, 8, 8, ''); }
          lbox('lead', cx0 + cw * .3, cy0 + .1, h1 + .001, cx0 + cw * .55, cy0 + cd * .6, h1 + .008, 8, 8, '');
          const ex = cv % 2 ? cx0 + cw : cx0 - .012; lbox('dark', ex, cy0 + .06, h0 + .05, ex + .012, cy0 + cd - .06, h1 - .05, 8, 8, ''); for (const f of [.35, .65]) lbox('iron', ex + (cv % 2 ? .012 : -.02), cy0 + cd * f - .015, h0 + .08, ex + (cv % 2 ? .032 : 0), cy0 + cd * f + .015, h1 - .08, 8, 8, '');
          const lx2 = cv % 2 ? cx0 + .2 : cx0 + cw - .3; for (const dz of [0, .16]) lbox('iron', lx2 + dz, cy0 - .06, eave, lx2 + dz + .025, cy0 - .035, h1, 8, 8, ''); for (let rz = eave + .15; rz < h1; rz += .18) lbox('iron', lx2, cy0 - .06, rz, lx2 + .185, cy0 - .035, rz + .02, 8, 8, ''); }
        if (cv % 3 !== 2) { const sx = cv % 2 ? -.18 : W + .02, fl = Math.max(1, Math.round(eave / 1.1)); for (let k = 0; k < fl; k++) { const z0 = k * (eave / fl), z1 = z0 + eave / fl, ya = front + .2 + (k % 2) * (D * .45), yb = ya + D * .35; lbox('iron', sx, Math.min(ya, yb), z1 - .05, sx + .16, Math.max(ya, yb), z1, 16, 16, ''); for (let t = 0; t < 4; t++) lbox('iron', sx, ya + (yb - ya) * t / 4, z0 + (z1 - z0) * t / 4, sx + .16, ya + (yb - ya) * t / 4 + .06, z0 + (z1 - z0) * t / 4 + .03, 16, 16, ''); lbox('iron', sx + .14, Math.min(ya, yb), z0, sx + .16, Math.max(ya, yb), z1 + .35, 16, 16, ''); } }
        if (cv >= 3) { lbox(['cloth_teal', 'cloth_red', 'cloth_ochre'][cv % 3], .1, D, 1.3, Math.min(W - .1, 1.8), D + .8, 1.36, 16, 16, ''); for (const px of [.15, Math.min(W - .15, 1.75)]) lbox('iron', px - .03, D + .75, 0, px + .03, D + .8, 1.3, 16, 16, ''); } }
      lbox('parapet', -.02, front, eave, pt, D, eave + ph, 32, 32, ''); lbox('parapet', W - pt, front, eave, W + .02, D, eave + ph, 32, 32, '');
      lbox('stone', -.04, front - .07, eave + ph, W + .04, front + pt + .02, eave + ph + .05, 32, 32, '');
      if (XK.neon && r() < .45) { const nk = 'neon_' + pick(['cloth_red', 'cloth_teal', 'cloth_ochre', 'cloth_linen', 'cloth_green']); lbox(nk, .1, front - .06, eave + ph - .1, W - .1, front - .04, eave + ph - .06, 16, 16, '');
        if (!day) { const [lx, lz] = toW(W / 2, -.4); addLight(lx, eave, lz, 1.6, 4, nk.includes('teal') ? 0x40e8ff : nk.includes('red') ? 0xff2a80 : nk.includes('ochre') ? 0xffa020 : nk.includes('green') ? 0x30ff70 : 0xa040ff, 1); } }
      const units = (W >= 2 ? 1 : 0) + (r() < .6 ? 1 : 0);
      for (let k = 0; k < units; k++) { const ua = (k + .5) * W / Math.max(1, units) + (r() - .5) * .3, ud = front + (D - front) * (.35 + r() * .35);
        group(() => { lbox('plant', ua - .28, ud - .2, eave + .03, ua + .28, ud + .2, eave + .42, 32, 32, ''); lbox('plantD', ua - .2, ud - .21, eave + .1, ua + .2, ud - .2, eave + .36, 16, 16, ''); }); }
      if (r() < .55) group(() => { const va = r() < .5 ? .3 : W - .3, vd = D - .45; lbox('lead', va - .05, vd - .05, eave, va + .05, vd + .05, eave + .62, 16, 16, ''); lbox('lead', va - .09, vd - .09, eave + .62, va + .09, vd + .09, eave + .68, 16, 16, ''); });
      // the stacks' roofs (cyber panels r4-r6 2026-12-31: flat slabs with one box): a dish, a whip antenna, a water drum on legs, and on a tall block a lit billboard
      if (XK.neon) group(() => { const da = W * (.2 + r() * .2), dd = front + (D - front) * .25; lbox('iron', da - .03, dd - .03, eave, da + .03, dd + .03, eave + .35, 16, 16, ''); geo('iron', new THREE.CylinderGeometry(.28, .05, .12, 10).rotateX(-.7), new THREE.Matrix4().makeTranslation(...toW(da, dd).flatMap((v, i) => i === 0 ? [v, eave + .45] : [v])));
        const aa = W - .25, ad = D - .3; lbox('iron', aa - .015, ad - .015, eave, aa + .015, ad + .015, eave + 1.4 + r(), 16, 16, '');
        if (D - front >= 2 && r() < .6) { const ta = W * .45, td = D - .7; for (const [dx, dz] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) lbox('iron', ta + dx - .02, td + dz - .02, eave, ta + dx + .02, td + dz + .02, eave + .4, 16, 16, ''); geo('lead', new THREE.CylinderGeometry(.28, .28, .55, 10), new THREE.Matrix4().makeTranslation(...toW(ta, td).flatMap((v, i) => i === 0 ? [v, eave + .68] : [v]))); }
        if (st >= 5 && W >= 2 && r() < .55) { const bk = 'neon_' + pick(['cloth_red', 'cloth_teal', 'cloth_ochre']); lbox('iron', W * .2, front + .3, eave, W * .2 + .05, front + .35, eave + 1.2, 16, 16, ''); lbox('iron', W * .8, front + .3, eave, W * .8 + .05, front + .35, eave + 1.2, 16, 16, ''); lbox(bk, W * .12, front + .26, eave + .7, W * .88, front + .3, eave + 1.6, 16, 16, ''); } });
      if (W >= 3 && D >= 3 && r() < .35) group(() => { const ta = W * .7, td = D * .6; for (const [dx, dz] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) lbox('iron', ta + dx - .03, td + dz - .03, eave, ta + dx + .03, td + dz + .03, eave + .5, 16, 16, '');
        lbox('plant', ta - .38, td - .38, eave + .5, ta + .38, td + .38, eave + 1.05, 32, 32, ''); });
      if (XK.solar && W >= 2) group(() => { const sd0 = front + .25, sd1 = Math.min(D - .3, sd0 + 1.1); for (let a = .25; a < W - .6; a += .7) { lbox('iron', a, sd0, eave + .03, a + .6, sd1, eave + .12, 16, 16, ''); lbox('solar', a + .03, sd0 + .03, eave + .12, a + .57, sd1 - .03, eave + .15, 16, 16, ''); } });
      if (HOLD?.loner.has(L.id)) group(() => {   // a loner on the roof, the stair up pulled away: a tarp tent on a pallet, a bedroll, a water drum, a fire tin, washing, a rope down the back
        const ta = W * .35, td = front + (D - front) * .45, tw = Math.min(.8, W * .3), tk = ['cloth_teal', 'cloth_ochre', 'cloth_red'][L.id % 3];
        lbox('wood', ta - tw - .1, td - .5, eave, ta + tw + .1, td + .5, eave + .08, 16, 16, '');
        quad(tk, P3(ta - tw, td - .45, eave + .08), P3(ta - tw, td + .45, eave + .08), P3(ta, td + .45, eave + .72), P3(ta, td - .45, eave + .72), 32, 32);
        quad(tk, P3(ta + tw, td + .45, eave + .08), P3(ta + tw, td - .45, eave + .08), P3(ta, td - .45, eave + .72), P3(ta, td + .45, eave + .72), 32, 32);
        lbox('cloth_linen', ta + tw + .25, td - .35, eave, ta + tw + .55, td + .4, eave + .1, 16, 16, ''); lbox('boat_b', W - .5, D - .5, eave, W - .22, D - .22, eave + .5, 16, 16, '');
        lbox('iron', .3, front + .3, eave, .52, front + .52, eave + .22, 8, 8, ''); lbox('lamp', .36, front + .36, eave + .22, .46, front + .46, eave + .3, 8, 8, '');
        lbox('dark', .2, D - .35, eave + .9, W - .7, D - .34, eave + .92, 8, 8, ''); for (let k = 0; k < 3; k++) lbox(['cloth_linen', 'cloth_red', 'cloth_ochre'][k], .4 + k * .35, D - .36, eave + .5, .65 + k * .35, D - .33, eave + .9, 8, 8, '');
        lbox('cloth_ochre', W * .5, D - .02, .9, W * .5 + .03, D + .02, eave + ph, 8, 8, ''); });
      houseInfo.push({ id: L.id, top: eave + ph + .05 });
    } else if (!gableFront || hRoof === 'shed') {
      const span = D - front, rise = (XK?.paper ? Math.min(1.05, span * .3) : Math.min(L.f === 'N' && L.street === 'square' ? .85 : 1.5, span * .5)) * (hRoof === 'shed' ? .4 : 1),   /* an eastern roof is low and broad (eastern panels r20-r30 2026-12-31: roofs standing near vertical) */ mid = front + span / 2, ry = eave + rise;
      const oe = XK?.paper ? .2 : 0, a0 = -ohL - oe, a1 = W + ohR + oe, fo = front - oh - oe, bo = D + oh + oe, dropF = rise * (oh + oe) / (span / 2);
      // front slope (faces the street), back slope
      if (XK?.paper) {   // an eastern roof: the slope sags (concave) and the eaves sweep up toward the corners
        const em = (p0, p1, p2, p3) => { quad(roofTex(rk), p0, p1, p2, p3, 64, 64, 0, 0); const dn = V(0, -.03, 0); quad('beam', p1.clone().add(dn), p0.clone().add(dn), p3.clone().add(dn), p2.clone().add(dn), 32, 32); };   // and the soffit under it, seen where the eaves sweep up
        const vwF = (front - fo) / (mid - fo), vwB = (bo - D) / (bo - mid);
        sweptSlope(em, P3(a0, fo, eave - dropF), P3(a1, fo, eave - dropF), P3(a1, mid, ry), P3(a0, mid, ry), { vw: vwF, lift: XK.lift });
        sweptSlope(em, P3(a1, bo, eave - dropF), P3(a0, bo, eave - dropF), P3(a0, mid, ry), P3(a1, mid, ry), { vw: vwB, lift: XK.lift });
      } else {
      quad(roofTex(rk), P3(a0, fo, eave - dropF), P3(a1, fo, eave - dropF), P3(a1, mid, ry), P3(a0, mid, ry), 64, 64, 0, 0);
      quad(roofTex(rk), P3(a1, bo, eave - dropF), P3(a0, bo, eave - dropF), P3(a0, mid, ry), P3(a1, mid, ry), 64, 64, 0, 0); }
      // undersides, so the eaves have thickness from below, and fascia boards
      lbox('beam', a0, fo - .03, eave - dropF - .1, a1, fo, eave - dropF + .02, 32, 32, '');
      lbox('beam', a0, bo, eave - dropF - .1, a1, bo + .03, eave - dropF + .02, 32, 32, '');
      // ridge cap
      lbox(snow ? 'roof_snow' : ridgeK, a0 - .02, mid - (snow ? .17 : .09), ry - .06, a1 + .02, mid + (snow ? .17 : .09), ry + (snow ? .15 : .07), 32, 32, '');
      if (XK?.paper) { lbox(ridgeK, a0 - .02, mid - .12, ry - .04, a1 + .02, mid + .12, ry + .16, 32, 32, '');   // a heavy tiled ridge with its ends swept up
        for (const [e, sg, sd] of [[a0, -1, 'l'], [a1, 1, 'r']]) if (cellOut(sd === 'l' ? 0 : W, mid, sd)) { lbox(ridgeK, Math.min(e, e - sg * .2), mid - .12, ry + .1, Math.max(e, e - sg * .2), mid + .12, ry + .24, 32, 32, ''); lbox(ridgeK, Math.min(e + sg * .04, e - sg * .08), mid - .1, ry + .24, Math.max(e + sg * .04, e - sg * .08), mid + .1, ry + .34, 32, 32, ''); }   // ends curl up only where the roof ends in open air, not between row houses
        if (false) for (const e of [a0, a1]) for (const [dd, sg] of [[fo, -1], [bo, 1]]) lbox(ridgeK, e - .08, Math.min(dd, dd + sg * .1), eave - dropF - .04, e + .08, Math.max(dd, dd + sg * .1), eave - dropF + .22, 32, 32, ''); }
      if (snow) for (const [dd, sg] of [[fo, -1], [bo, 1]]) { lbox('roof_snow', a0, Math.min(dd, dd + sg * .11), eave - dropF - .05, a1, Math.max(dd, dd + sg * .11), eave - dropF + .12, 32, 32, '');
        for (let a = a0 + .12; a < a1 - .08; a += .17 + rI() * .12) { const [ix, iz] = toW(a, dd + sg * .03), hgt = .1 + rI() * .18; geo('ice', new THREE.ConeGeometry(.025, hgt, 4).rotateX(Math.PI), new THREE.Matrix4().makeTranslation(ix, eave - dropF - .02 - hgt / 2, iz)); } }
      // gable ends in the top storey's wall, with barge boards
      for (const [a, sg] of [[0, -1], [W, 1]]) {
        const pA = P3(a, front, eave), pB = P3(a, D, eave), pC = P3(a, mid, ry);
        if (XK?.paper) { const gk3 = timber ? 'plaster_cream' : wallK, vw = (front - fo) / (mid - fo), tr = (c, p, q) => tri(gk3, c, p, q); if (sg < 0) sweptGable(tr, pA, pB, pC, vw, vw, ry - eave + dropF); else sweptGable(tr, pB, pA, pC, vw, vw, ry - eave + dropF); }
        else if (sg < 0) tri(timber ? 'plaster_cream' : wallK, pB, pA, pC); else tri(timber ? 'plaster_cream' : wallK, pA, pB, pC);
        const edge = a + sg * (sg < 0 ? ohL : ohR);
        if ((sg < 0 ? ohL : ohR) > 0) for (const [d0, d1] of [[fo, mid], [bo, mid]]) { const p0 = P3(edge, d0, eave - dropF), p1 = P3(edge, d1, ry);
          const len = p0.distanceTo(p1), m = new THREE.Matrix4().lookAt(p0, p1, V(0, 1, 0)); m.setPosition(p0.clone().add(p1).multiplyScalar(.5)); geo('beam', new THREE.BoxGeometry(.06, .14, len), m); }
        if (timber) { const p0 = P3(a + sg * .01, front, eave + .02), p1 = P3(a + sg * .01, D, eave + .02); const m = new THREE.Matrix4().lookAt(p0, p1, V(0, 1, 0)); m.setPosition(p0.clone().add(p1).multiplyScalar(.5)); geo('beam', new THREE.BoxGeometry(.06, .1, p0.distanceTo(p1)), m);
          const p2 = P3(a + sg * .01, mid, eave), p3 = P3(a + sg * .01, mid, ry); const m2 = new THREE.Matrix4().lookAt(p2, p3, V(0, 0, 1)); m2.setPosition(p2.clone().add(p3).multiplyScalar(.5)); geo('beam', new THREE.BoxGeometry(.08, .06, p2.distanceTo(p3)), m2); }
      }
      // dormer on deep roofs of tall houses
      /* where the dormers stand, how many and whether a gable or a cat-slide covers them differs house by house (fantasy panel r16 2026-12-31: a street of one house
         copied twelve times, the same dormer at the same spot on every roof) */
      const nDm = rise > 1.1 && W >= 2 && r() < .72 && (!XK || XK.dormers) ? (W >= 3.4 && r() < .4 ? 2 : 1) : 0, shedDm = r() < .4, posDm = nDm === 2 ? [W * (.24 + r() * .08), W * (.68 + r() * .08)] : [W * (.3 + r() * .4)];
      for (let di = 0; di < nDm; di++) { group(() => { const da = posDm[di], dw = .62 + r() * .14, dd0 = front + span * .12, dy0 = eave + rise * .24, dh = .8;
        if (shedDm) { lbox(wallK === 'brick' ? 'brick' : 'plaster_cream', da - dw / 2, dd0, dy0, da + dw / 2, mid - .1, dy0 + dh * .8, 64, 64, 'tb');
          lbox(litWin() ? 'glass_lit' : 'glass', da - .2, dd0 - .01, dy0 + .1, da + .2, dd0, dy0 + .5, 16, 16, '');
          quad(roofTex(rk), P3(da - dw / 2 - .08, dd0 - .1, dy0 + dh * .8), P3(da - dw / 2 - .08, mid - .1, dy0 + dh * .8 + .3), P3(da + dw / 2 + .08, mid - .1, dy0 + dh * .8 + .3), P3(da + dw / 2 + .08, dd0 - .1, dy0 + dh * .8), 64, 64); return; }
        lbox(wallK === 'brick' ? 'brick' : 'plaster_cream', da - dw / 2, dd0, dy0, da + dw / 2, mid - .1, dy0 + dh, 64, 64, 'tb');
        lbox(litWin() ? 'glass_lit' : 'glass', da - .2, dd0 - .01, dy0 + .12, da + .2, dd0, dy0 + .62, 16, 16, '');
        lbox('wood', da - .26, dd0 - .04, dy0 + .62, da + .26, dd0, dy0 + .68, 32, 32, '');
        quad(roofTex(rk), P3(da - dw / 2 - .1, dd0 - .1, dy0 + dh), P3(da - dw / 2 - .1, mid - .1, dy0 + dh + .45), P3(da, mid - .1, dy0 + dh + .45), P3(da, dd0 - .1, dy0 + dh + .45), 64, 64);
        quad(roofTex(rk), P3(da, dd0 - .1, dy0 + dh + .45), P3(da, mid - .1, dy0 + dh + .45), P3(da + dw / 2 + .1, mid - .1, dy0 + dh), P3(da + dw / 2 + .1, dd0 - .1, dy0 + dh), 64, 64);
        tri(wallK === 'brick' ? 'brick' : 'plaster_cream', P3(da - dw / 2, dd0, dy0 + dh), P3(da + dw / 2, dd0, dy0 + dh), P3(da, dd0, dy0 + dh + .42)); }); }
      if (L.f === 'N' && W >= 2 && (!XK || XK.dormers) && r() < .8) for (const da of W >= 4 && r() < .6 ? [W * (.24 + r() * .1), W * (.66 + r() * .1)] : [W * (.3 + r() * .4)]) {   /* placed house by house (fantasy panel r16 2026-12-31: the same dormers on twelve houses in a row) */ group(() => { const dw = .62, dd0 = D - span * .1, dy0 = eave + .12, dh = .46, ap = dy0 + dh + .26, wk = wallK === 'brick' ? 'brick' : 'plaster_cream';
        lbox(wk, da - dw / 2, mid + .05, dy0, da + dw / 2, dd0, dy0 + dh, 64, 64, 'tb');
        lbox(litWin() ? 'glass_lit' : 'glass', da - .17, dd0, dy0 + .08, da + .17, dd0 + .01, dy0 + .4, 16, 16, '');
        lbox('wood', da - .22, dd0, dy0 + .4, da + .22, dd0 + .04, dy0 + .45, 32, 32, '');
        quad(roofTex(rk), P3(da + dw / 2 + .1, dd0 + .1, dy0 + dh), P3(da + dw / 2 + .1, mid + .05, dy0 + dh), P3(da, mid + .05, ap), P3(da, dd0 + .1, ap), 64, 64);
        quad(roofTex(rk), P3(da, dd0 + .1, ap), P3(da, mid + .05, ap), P3(da - dw / 2 - .1, mid + .05, dy0 + dh), P3(da - dw / 2 - .1, dd0 + .1, dy0 + dh), 64, 64);
        tri(wk, P3(da + dw / 2, dd0, dy0 + dh), P3(da - dw / 2, dd0, dy0 + dh), P3(da, dd0, ap - .03)); }); }
      // chimney on the ridge near one end
      const hasC = r() < .75; if (XK && XK.chimney === 'pipe' && hasC) group(() => { const ca = r() < .5 ? .4 : W - .4, cd = mid + .35, y0 = ry - .3 - .2; lbox('iron', ca - .06, cd - .06, y0, ca + .06, cd + .06, ry + .7, 16, 16, ''); lbox('iron', ca - .11, cd - .11, ry + .7, ca + .11, cd + .11, ry + .76, 16, 16, ''); houseInfo.push({ smoke: P3(ca, cd, ry + .8) }); });
      else if ((hasC || L.dist === 'rich' || L.dist === 'ware' || XK?.name === 'twenties') && (!XK || XK.name === 'twenties')) { group(() => { const ca = hasC ? (r() < .5 ? .45 : W - .45) : (L.id % 2 ? .45 : W - .45), cd = mid + (hasC ? (r() < .5 ? .3 : -.1) : .3); lbox(L.dist === 'craft' || XK?.name === 'twenties' ? 'brick' : 'stone', ca - .2, cd - .16, ry - .6, ca + .2, cd + .16, ry + .55, 32, 32, 'b');
        lbox('stone', ca - .25, cd - .21, ry + .55, ca + .25, cd + .21, ry + .63, 32, 32, ''); lbox('dark', ca - .12, cd - .08, ry + .631, ca + .12, cd + .08, ry + .632, 16, 16, '');
        HS.chim = [ca, cd]; houseInfo.push({ smoke: P3(ca, cd, ry + .7) }); }); }
      // a frontier street's false front (western, polish r2 2027-01-01: the walk-in town read as gabled cottages): a square board front stands up past the roof, a cornice on top and the painted sign band across it
      if (XK?.name === 'western' && /^(main|street|square|lane)$/.test(L.street || '') && ((P.rank | 0) >= 1 || HS.shop || HS.inn) && L.id % 5 !== 2) group(() => { const top = ry + .3 + (L.id % 3) * .12, step = L.id % 4 === 1 && W >= 2;
        lbox(wallK, -.04, front - .07, eave - .02, W + .04, front, step ? top - .3 : top, 64, 64, '');
        if (step) lbox(wallK, W * .25, front - .07, top - .3, W * .75, front, top, 64, 64, '');
        lbox('wood', -.08, front - .16, (step ? top - .3 : top), W + .08, front + .02, (step ? top - .3 : top) + .08, 32, 32, ''); if (step) lbox('wood', W * .25 - .04, front - .16, top, W * .75 + .04, front + .02, top + .08, 32, 32, '');
        lbox(L.id % 2 ? 'plaster_white' : 'shutter_g', W * .12, front - .09, eave + .12, W * .88, front - .06, eave + .42, 32, 32, ''); });
      houseInfo.push({ id: L.id, top: ry });
    } else {
      // gable facing the street: ridge runs from front to back; the gable wall is the front, stepped or plain
      const span = W + ohL + ohR, rise = Math.min(1.7, W * .62), mid = W / 2, ry = eave + rise, fo = front - .14, bo = D + oh, a0 = ohL ? -.22 : 0, a1 = W + (ohR ? .22 : 0), drop = rise * .22 / (W / 2);
      quad(roofTex(rk), P3(a0, bo, eave - drop), P3(a0, fo, eave - drop), P3(mid, fo, ry), P3(mid, bo, ry), 64, 64);
      quad(roofTex(rk), P3(a1, fo, eave - drop), P3(a1, bo, eave - drop), P3(mid, bo, ry), P3(mid, fo, ry), 64, 64);
      const [xa, za] = toW(mid, fo), [xb, zb] = toW(mid, bo); { const p0 = P3(mid, fo, ry), p1 = P3(mid, bo, ry); const m = new THREE.Matrix4().lookAt(p0, p1, V(0, 1, 0)); m.setPosition(p0.clone().add(p1).multiplyScalar(.5)); geo(snow ? 'roof_snow' : ridgeK, new THREE.BoxGeometry(.18, .13, p0.distanceTo(p1)), m); }
      // front gable wall (plaster or timber), with a loft window and a hoist beam
      if ((L.f === 'E' || L.f === 'W') && D >= 2.5 && (!XK || XK.dormers)) { const camA = L.f === 'E' ? 0 : W, sg = L.f === 'E' ? 1 : -1, af = camA + sg * W * .18, ah = mid - sg * .05, wk = wallK === 'brick' ? 'brick' : 'plaster_cream';
        for (const dc of D >= 4 ? [D * .35, D * .72] : [D / 2]) { const y0 = eave + .05, y1 = eave + .55;
          lbox(wk, Math.min(af, ah), dc - .3, y0, Math.max(af, ah), dc + .3, y1, 64, 64, 'b');
          lbox(litWin() ? 'glass_lit' : 'glass', Math.min(af, af - sg * .01), dc - .16, y0 + .1, Math.max(af, af - sg * .01), dc + .16, y0 + .42, 16, 16, '');
          const ap = y1 + .3, aF = af - sg * .1; quad(roofTex(rk), P3(aF, dc - .4, y1 - .04), P3(ah, dc - .4, y1 - .04), P3(ah, dc, ap), P3(aF, dc, ap), 64, 64);
          quad(roofTex(rk), P3(aF, dc, ap), P3(ah, dc, ap), P3(ah, dc + .4, y1 - .04), P3(aF, dc + .4, y1 - .04), 64, 64);
          tri(wk, P3(af, dc - .3, y1), P3(af, dc + .3, y1), P3(af, dc, ap - .04)); lbox('wood', Math.min(af, af - sg * .03), dc - .2, y0 + .42, Math.max(af, af - sg * .03), dc + .2, y0 + .47, 32, 32, ''); } }
      const gk2 = timber ? 'plaster_cream' : wallK;
      tri(gk2, P3(0, front, eave), P3(W, front, eave), P3(mid, front, ry));
      tri(gk2, P3(W, D, eave), P3(0, D, eave), P3(mid, D, ry));
      for (const [p0, p1] of [[P3(a0, fo, eave - drop), P3(mid, fo, ry)], [P3(a1, fo, eave - drop), P3(mid, fo, ry)]]) { const len = p0.distanceTo(p1), m = new THREE.Matrix4().lookAt(p0, p1, V(0, 0, 1)); m.setPosition(p0.clone().add(p1).multiplyScalar(.5)); geo('beam', new THREE.BoxGeometry(.06, .16, len), m); }
      if (timber) { lbox('beam', 0, front - .035, eave, W, front, eave + .1, 32, 32, ''); lbox('beam', mid - .05, front - .035, eave, mid + .05, front, ry - .1, 32, 32, ''); }
      win('f', mid + (timber ? .32 : 0), eave + .25, .34, .5, topJ);
      lbox('beam', mid - .05, front - .5, ry - .45, mid + .05, front, ry - .35, 32, 32, '');
      if ((r() < .7 || L.dist === 'rich' || L.dist === 'ware') && !XK) { const cd = D * .65; lbox('stone', W - .45, cd - .16, eave + rise * .45, W - .05, cd + .16, ry + .5, 32, 32, 'b'); lbox('stone', W - .5, cd - .21, ry + .5, W, cd + .21, ry + .58, 32, 32, ''); HS.chim = [W - .25, cd]; houseInfo.push({ smoke: P3(W - .25, cd, ry + .65) }); }
      // a frontier street's false front (western, polish r2 2027-01-01: the walk-in town read as gabled cottages): a square board front stands up past the roof, a cornice on top and the painted sign band across it
      if (XK?.name === 'western' && /^(main|street|square|lane)$/.test(L.street || '') && ((P.rank | 0) >= 1 || HS.shop || HS.inn) && L.id % 5 !== 2) group(() => { const top = ry + .3 + (L.id % 3) * .12, step = L.id % 4 === 1 && W >= 2;
        lbox(wallK, -.04, front - .07, eave - .02, W + .04, front, step ? top - .3 : top, 64, 64, '');
        if (step) lbox(wallK, W * .25, front - .07, top - .3, W * .75, front, top, 64, 64, '');
        lbox('wood', -.08, front - .16, (step ? top - .3 : top), W + .08, front + .02, (step ? top - .3 : top) + .08, 32, 32, ''); if (step) lbox('wood', W * .25 - .04, front - .16, top, W * .75 + .04, front + .02, top + .08, 32, 32, '');
        lbox(L.id % 2 ? 'plaster_white' : 'shutter_g', W * .12, front - .09, eave + .12, W * .88, front - .06, eave + .42, 32, 32, ''); });
      houseInfo.push({ id: L.id, top: ry });
    }
    // a frontier store's false front: a tall flat board over the street face that hides the roof, with a cornice along its top
    if (XK?.name === 'western' && (isShop || L.street === 'main' || L.street === 'square')) {
      const top = eave + (gableFront ? Math.min(1.7, W * .62) : Math.min(1.5, (D + topJ) * .5)) + .3 + (L.id % 3) * .15, fz = -topJ;
      lbox(wallK, -.02, fz - .07, eave - .05, W + .02, fz - .01, top, 32, 32, '');
      lbox('beam', -.12, fz - .2, top, W + .12, fz - .01, top + .12, 32, 32, ''); lbox('beam', -.12, fz - .14, eave - .12, W + .12, fz - .01, eave - .04, 32, 32, '');
      if (L.id % 2) lbox('beam', W * .3, fz - .12, top + .12, W * .7, fz - .02, top + .4, 32, 32, '');   // a raised crest over the middle
    }
    // snow on sills and roofs is the roof material swap; autumn adds nothing to houses
  }
  swapDone(); Bk.setLift(null); Bk.setTint(null);

  yield;
  // ---------- church: nave, tower with spire, buttresses, tall windows; churchyard with graves and a yew ----------
  if (ch) { const cy = ch.y - 3;   // the kit was drawn for a church at row 3; everything below is offset from there
    const x0 = ch.x, x1 = ch.x + ch.w, z0 = ch.y + 1, z1 = ch.y + ch.d + 1, H = 5.2;
    cube('ashlar', x0, 0, z0, x1, H, z1, 64, 64, 'b');
    const rise = 3.0, mz = (z0 + z1) / 2, rk = snow ? 'roof_snow' : 'roof_slate';
    quad(rk, V(x0 - .2, H - .2, z1 + .3), V(x1 + .2, H - .2, z1 + .3), V(x1 + .2, H + rise, mz), V(x0 - .2, H + rise, mz), 64, 64);
    quad(rk, V(x1 + .2, H - .2, z0 - .3), V(x0 - .2, H - .2, z0 - .3), V(x0 - .2, H + rise, mz), V(x1 + .2, H + rise, mz), 64, 64);
    tri('ashlar', V(x0, H, z0), V(x0, H, z1), V(x0, H + rise, mz)); tri('ashlar', V(x1, H, z1), V(x1, H, z0), V(x1, H + rise, mz));
    cube(snow ? 'roof_snow' : 'ridge_slate', x0 - .2, H + rise - .06, mz - .1, x1 + .2, H + rise + .08, mz + .1, 32, 32, '');
    // west gable: a round rose window; east: a lower chancel with its own roof
    geo('stained', new THREE.CircleGeometry(.55, 12).rotateY(-Math.PI / 2), new THREE.Matrix4().makeTranslation(x0 - .02, H + .9, mz)); geo('stone', new THREE.TorusGeometry(.58, .07, 4, 12).rotateY(Math.PI / 2), new THREE.Matrix4().makeTranslation(x0 - .03, H + .9, mz));
    { const cz0 = z0 + 1.3, cz1 = z1 - 1.3, cx1 = x1 + 1.05, CH = H - 1.2, cr = 1.6, cmz = (cz0 + cz1) / 2;
      cube('ashlar', x1, 0, cz0, cx1, CH, cz1, 64, 64, 'b'); solids.push([x1, cz0, cx1, cz1]);
      quad(rk, V(x1, CH - .15, cz1 + .2), V(cx1 + .15, CH - .15, cz1 + .2), V(cx1 + .15, CH + cr, cmz), V(x1, CH + cr, cmz), 64, 64);
      quad(rk, V(cx1 + .15, CH - .15, cz0 - .2), V(x1, CH - .15, cz0 - .2), V(x1, CH + cr, cmz), V(cx1 + .15, CH + cr, cmz), 64, 64);
      tri('ashlar', V(cx1, CH, cz1), V(cx1, CH, cz0), V(cx1, CH + cr, cmz));
      cube('stained', cx1, 1.1, cmz - .25, cx1 + .02, 2.9, cmz + .25, 16, 16, ''); }
    // buttresses and lancet windows along both long sides
    { const tA = ch.x - .2, tB = ch.x + 3.2;
      for (let x = x0 + .4; x < x1; x += 1.4) for (const [z, s] of [[z0, -1], [z1, 1]]) { if (s > 0 && x > tA && x < tB) continue;
        cube('ashlar_dark', x - .18, 0, Math.min(z, z + s * .4), x + .18, H - .6, Math.max(z, z + s * .4), 64, 64, 'b'); cube('ashlar_dark', x - .18, H - .6, Math.min(z, z + s * .25), x + .18, H - .2, Math.max(z, z + s * .25), 64, 64, 'b'); solids.push([x - .2, Math.min(z, z + s * .4), x + .2, Math.max(z, z + s * .4)]);
        const wx = x + .7; if (wx + .3 < x1 && !(s > 0 && wx + .3 > tA && wx - .3 < tB) && !(s > 0 && wx > ch.x + 4.8 && wx < ch.x + 5.9)) { cube('stained', wx - .25, 1.3, Math.min(z, z + s * .02), wx + .25, 3.5, Math.max(z, z + s * .02), 16, 16, ''); tri('stained', V(wx - .25, 3.5, z + s * .021), V(wx + .25, 3.5, z + s * .021), V(wx, 3.95, z + s * .021)); cube('stone', wx - .33, 1.2, Math.min(z, z + s * .1), wx + .33, 1.3, Math.max(z, z + s * .1), 32, 32, ''); } } }
    // the tower on the square end, door facing the square
    const tx0 = ch.x, tx1 = tx0 + 3, tz0 = z1 - .5, tz1 = cy + 13.8, TH = 7.8;
    cube('ashlar', tx0, 0, tz0, tx1, TH, tz1, 64, 64, 'b');
    for (const [cx, cz] of [[tx0, tz1], [tx1, tz1]]) cube('ashlar_dark', cx - .22, 0, cz - .22, cx + .22, TH - 1.2, cz + .22, 64, 64, 'b');
    cube('stone', tx0 - .12, TH - .3, tz0 - .12, tx1 + .12, TH, tz1 + .12, 32, 32, 'b');
    // belfry: paired openings with wooden louvres and a stone hood
    const tcx = (tx0 + tx1) / 2;
    for (const bx of [tx0 + .55, tx1 - 1.25]) { cube('dark', bx, TH - 2.1, tz1, bx + .7, TH - .95, tz1 + .01, 16, 16, ''); tri('dark', V(bx, TH - .95, tz1 + .01), V(bx + .7, TH - .95, tz1 + .01), V(bx + .35, TH - .62, tz1 + .01));
      for (let k = 0; k < 4; k++) cube('wood', bx + .02, TH - 2.0 + k * .26, tz1 + .01, bx + .68, TH - 1.9 + k * .26, tz1 + .07, 32, 32, '');
      cube('stone', bx - .08, TH - 2.18, tz1, bx + .78, TH - 2.08, tz1 + .1, 32, 32, ''); }
    cube('stone', tx0 - .04, TH - 2.35, tz1, tx1 + .04, TH - 2.22, tz1 + .08, 32, 32, '');
    // great west window: a tall pointed lancet with tracery, set in a moulded surround
    { const wx0 = tcx - .55, wx1 = tcx + .55, wy0 = 3.25, wy1 = 4.95, wy2 = 5.65;
      cube('ashlar_dark', wx0 - .14, wy0 - .12, tz1, wx1 + .14, wy1, tz1 + .04, 64, 64, ''); tri('ashlar_dark', V(wx0 - .14, wy1, tz1 + .04), V(wx1 + .14, wy1, tz1 + .04), V(tcx, wy2 + .16, tz1 + .04));
      cube('stained', wx0, wy0, tz1 + .04, wx1, wy1, tz1 + .05, 16, 16, ''); tri('stained', V(wx0, wy1, tz1 + .05), V(wx1, wy1, tz1 + .05), V(tcx, wy2, tz1 + .05));
      cube('stone', tcx - .04, wy0, tz1 + .05, tcx + .04, wy1 + .25, tz1 + .09, 32, 32, ''); cube('stone', wx0, wy0 + .8, tz1 + .05, wx1, wy0 + .86, tz1 + .09, 32, 32, '');
      geo('stone', new THREE.TorusGeometry(.17, .03, 4, 10), new THREE.Matrix4().makeTranslation(tcx, wy1 + .3, tz1 + .07));
      cube('stone', wx0 - .2, wy0 - .2, tz1, wx1 + .2, wy0 - .1, tz1 + .14, 32, 32, ''); }
    // gabled porch out onto the square: pointed doorway, slate roof, lamp
    { const px0 = tcx - 1.0, px1 = tcx + 1.0, pz0 = tz1, pz1 = tz1 + 1.05, ph = 2.5, pr = 1.0, prk = snow ? 'roof_snow' : 'roof_slate';
      cube('ashlar', px0, 0, pz0, px0 + .32, ph, pz1, 64, 64, 'b'); cube('ashlar', px1 - .32, 0, pz0, px1, ph, pz1, 64, 64, 'b'); cube('ashlar', px0, 1.95, pz0, px1, ph, pz1, 64, 64, 'b');
      cube('dark', px0 + .32, 0, pz0 + .02, px1 - .32, 1.95, pz0 + .03, 16, 16, '');
      tri('ashlar', V(px0, ph, pz1), V(px1, ph, pz1), V(tcx, ph + pr, pz1)); tri('ashlar', V(px1, ph, pz0), V(px0, ph, pz0), V(tcx, ph + pr, pz0));
      tri('dark', V(px0 + .32, 1.95, pz1 + .005), V(px1 - .32, 1.95, pz1 + .005), V(tcx, 2.45, pz1 + .005));
      quad(prk, V(px0 - .15, ph - .1, pz1 + .12), V(px0 - .15, ph - .1, pz0), V(tcx, ph + pr + .05, pz0), V(tcx, ph + pr + .05, pz1 + .12), 64, 64);
      quad(prk, V(px1 + .15, ph - .1, pz0), V(px1 + .15, ph - .1, pz1 + .12), V(tcx, ph + pr + .05, pz1 + .12), V(tcx, ph + pr + .05, pz0), 64, 64);
      cube('stone', tcx - .05, ph + pr - .1, pz1 + .02, tcx + .05, ph + pr + .35, pz1 + .1, 32, 32, ''); cube('stone', tcx - .16, ph + pr + .12, pz1 + .02, tcx + .16, ph + pr + .2, pz1 + .1, 32, 32, '');
      cube('door', tcx - .38, .12, pz0 + .03, tcx + .38, 1.85, pz0 + .06, 32, 32, '');
      // no step: a slab out on the square read as a stray strip of dark brick (owner, r14)
      cube('iron', px1 - .02, 1.75, pz1, px1 + .02, 1.79, pz1 + .26, 16, 16, ''); cube('lamp', px1 - .07, 1.5, pz1 + .14, px1 + .07, 1.72, pz1 + .3, 16, 16, '');
      solids.push([px0, pz0, px0 + .32, pz1], [px1 - .32, pz0, px1, pz1]); }
    // the way in: standing in the porch before the south door (the church interior is planned by church.js)
    P.CHURCH = { church: true, id: 'church', door: [tcx, tz1 + .3], x: tx0, y: tz0, w: tx1 - tx0, d: tz1 - tz0, ch };
    // spire: a four-sided pyramid in slate with a gilded finial
    if (!(XK && towerTop(XK.name, { THREE, geo, cube, poly: (k, pts, away) => { const m = pts.reduce((q, p) => q.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length); quadF(k, pts, m.clone().multiplyScalar(2).sub(away)); } }, TH, (tx0 + tx1) / 2, (tz0 + tz1) / 2, (tx1 - tx0) / 2 + .05, (tz1 - tz0) / 2 + .05, snow)))
    { const sh = 7.4, cxm = (tx0 + tx1) / 2, czm = (tz0 + tz1) / 2, hw = (tx1 - tx0) / 2 + .05, hd = (tz1 - tz0) / 2 + .05, apex = V(cxm, TH + sh, czm);
      const c = [V(cxm - hw, TH, czm + hd), V(cxm + hw, TH, czm + hd), V(cxm + hw, TH, czm - hd), V(cxm - hw, TH, czm - hd)];
      const cone = new THREE.ConeGeometry(Math.min(hw, hd) * .82, sh, 8, 1, true); const cu = cone.attributes.uv; for (let k = 0; k < cu.count; k++) cu.setXY(k, cu.getX(k) * 8 * 32 / 64, cu.getY(k) * sh * 32 / 64);
      geo(snow ? 'roof_snow' : 'roof_slate', cone, new THREE.Matrix4().makeRotationY(Math.PI / 8).setPosition(cxm, TH + sh / 2, czm)); void c;
      for (const [px, pz] of [[cxm - hw + .2, czm + hd - .2], [cxm + hw - .2, czm + hd - .2], [cxm - hw + .2, czm - hd + .2], [cxm + hw - .2, czm - hd + .2]]) { cube('ashlar', px - .14, TH, pz - .14, px + .14, TH + .5, pz + .14, 64, 64, 'b'); geo('stone', new THREE.ConeGeometry(.16, .7, 4), new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(px, TH + .85, pz)); }
      geo('gold', new THREE.SphereGeometry(.14, 8, 6), new THREE.Matrix4().makeTranslation(cxm, TH + sh + .1, czm));
      geo('gold', new THREE.BoxGeometry(.05, .6, .05), new THREE.Matrix4().makeTranslation(cxm, TH + sh + .45, czm)); geo('gold', new THREE.BoxGeometry(.32, .05, .05), new THREE.Matrix4().makeTranslation(cxm, TH + sh + .55, czm)); }
    if (!day) addLight(tcx + 1.0, 1.6, tz1 + 1.5, 3, 5.5, LC, 2);
    for (let y = z0; y < z1; y++) for (let x = x0; x < x1; x++) zoneName.set(I(x, y), 'Church');
    // graves in the churchyard
    for (let y = ch.y; y <= ch.y + 10; y++) for (let x = ch.yx0 - 1; x <= x1 + 1; x++) if (at(x, y) === 'yardC' && (y - ch.y) % 2 === 0 && x % 2 === 0 && r() < .85 && !(x === x1 && y >= z0 + 1 && y < z1 - 1) && !(x >= ch.x + 4 && x <= ch.x + 6 && y >= ch.y + 8) && !(x >= ch.x && x <= ch.x + 3 && y >= ch.y + 8)) {
      const gx0 = x + .25 + r() * .35, gz0 = y + .4, k = r(), lean = (r() - .5) * .25, mt = new THREE.Matrix4();
      if (k < .3 && !XK?.stele) { mt.makeRotationZ(lean).setPosition(gx0 + .1, .35, gz0 + .05); mt.setPosition(gx0 + .2, .6, gz0 + .05); geo('stone', new THREE.BoxGeometry(.13, 1.2, .13), mt); geo('stone', new THREE.BoxGeometry(.58, .13, .13), new THREE.Matrix4().makeRotationZ(lean).setPosition(gx0 + .2 - lean * .35, .9, gz0 + .05)); }
      else if (k < .42) { cube('stone', gx0 - .05, 0, gz0 - .2, gx0 + .55, .32, gz0 + .75, 32, 32, 'b'); cube('ashlar_dark', gx0 - .1, .32, gz0 - .25, gx0 + .6, .4, gz0 + .8, 64, 64, 'b'); solids.push([gx0 - .1, gz0 - .25, gx0 + .6, gz0 + .8]); }
      else { mt.makeRotationX(lean).setPosition(gx0 + .25, .42, gz0 + .05); geo(k < .7 ? 'stone' : 'ashlar_dark', new THREE.BoxGeometry(.62, .84 + r() * .16, .16), mt); geo('stone', new THREE.BoxGeometry(.46, .12, .17), new THREE.Matrix4().makeRotationX(lean).setPosition(gx0 + .25, .88, gz0 + .05)); }
      solids.push([gx0 - .08, gz0 - .06, gx0 + .58, gz0 + .18]); }
  }
  yield;
  // ---------- guildhall: stone arcade, timber hall above, hipped roof with a clock turret ----------
  if (gh) {
    const x0 = gh.x, x1 = gh.x + gh.w, z0 = gh.y, z1 = gh.y + gh.d + 1, G1 = 2.3, G2 = 4.4;
    cube('ashlar', x0, 0, z0, x1, G1, z1 - .9, 64, 64, 'b');
    // arcade: piers along the front with dark arches behind
    cube('dark', x0 + .2, 0, z1 - .9, x1 - .2, G1 - .1, z1 - .89, 16, 16, '');
    for (let i = 0; i <= gh.w; i++) { const px = x0 + i * gh.w / gh.w; cube('ashlar_dark', px - .2, 0, z1 - .95, px + .2, G1, z1 - .05 + 0, 64, 64, 'b'); solids.push([px - .25, z1 - 1, px + .25, z1]); }
    cube('stone', x0 - .05, G1 - .25, z1 - .95, x1 + .05, G1, z1, 32, 32, 'b');
    for (let i = 0; i < gh.w; i++) { const ax = x0 + i + .5; cube('stone', ax - .3, G1 - .5, z1 - .1, ax + .3, G1 - .25, z1 - .05, 32, 32, ''); }
    cube('stone', x0, 0, z1 - .95, x1, .08, z1, 32, 32, 'b');
    // upper hall
    cube('plaster_white', x0 - .1, G1, z0, x1 + .1, G2, z1 + .1, 64, 64, 'b');
    for (let i = 0; i <= gh.w * 2; i++) cube('beam', x0 - .1 + i * (gh.w + .2) / (gh.w * 2) - .05, G1, z1 + .1, x0 - .1 + i * (gh.w + .2) / (gh.w * 2) + .05, G2, z1 + .14, 32, 32, '');
    cube('beam', x0 - .1, G1, z1 + .1, x1 + .1, G1 + .12, z1 + .15, 32, 32, ''); cube('beam', x0 - .1, G2 - .12, z1 + .1, x1 + .1, G2, z1 + .15, 32, 32, '');
    for (let i = 0; i < gh.w; i++) { const ax = x0 + i + .5; cube(day ? 'glass' : 'glass_lit', ax - .25, G1 + .55, z1 + .14, ax + .25, G1 + 1.55, z1 + .16, 16, 16, ''); cube('stone', ax - .32, G1 + .47, z1 + .14, ax + .32, G1 + .55, z1 + .26, 32, 32, ''); }
    // hip roof
    const rise = 2.4, ox = .3, X0 = x0 - .1 - ox, X1 = x1 + .1 + ox, Z0 = z0 - ox, Z1 = z1 + .1 + ox, rz0 = Z0 + (Z1 - Z0) / 2 - .4, rz1 = rz0 + .8, rk = snow ? 'roof_snow' : 'roof_terra';
    const hx0 = X0 + (Z1 - Z0) / 2 - .4, hx1 = X1 - (Z1 - Z0) / 2 + .4, ry = G2 + rise - .15, ey2 = G2 - .15;
    quad(rk, V(X0, ey2, Z1), V(X1, ey2, Z1), V(hx1, ry, (Z0 + Z1) / 2), V(hx0, ry, (Z0 + Z1) / 2), 64, 64);
    quad(rk, V(X1, ey2, Z0), V(X0, ey2, Z0), V(hx0, ry, (Z0 + Z1) / 2), V(hx1, ry, (Z0 + Z1) / 2), 64, 64);
    tri(rk, V(X0, ey2, Z0), V(X0, ey2, Z1), V(hx0, ry, (Z0 + Z1) / 2), 64, 64); tri(rk, V(X1, ey2, Z1), V(X1, ey2, Z0), V(hx1, ry, (Z0 + Z1) / 2), 64, 64);
    cube(snow ? 'roof_snow' : 'ridge_terra', hx0, ry - .05, (Z0 + Z1) / 2 - .09, hx1, ry + .08, (Z0 + Z1) / 2 + .09, 32, 32, '');
    // clock turret on the ridge
    const cx = (x0 + x1) / 2, cz = (Z0 + Z1) / 2;
    cube('plaster_white', cx - .5, ry - .6, cz - .5, cx + .5, ry + 1.2, cz + .5, 64, 64, 'b');
    for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) cube('beam', cx + a * .5 - .05, ry - .6, cz + b * .5 - .05, cx + a * .5 + .05, ry + 1.2, cz + b * .5 + .05, 32, 32, '');
    geo('stone', new THREE.CylinderGeometry(.34, .34, .04, 16).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(cx, ry + .55, cz + .52));
    geo('dark', new THREE.BoxGeometry(.04, .24, .02), new THREE.Matrix4().makeTranslation(cx, ry + .62, cz + .55)); geo('dark', new THREE.BoxGeometry(.18, .04, .02), new THREE.Matrix4().makeTranslation(cx + .07, ry + .55, cz + .555));
    { const ap = V(cx, ry + 2.3, cz), c = [V(cx - .7, ry + 1.2, cz + .7), V(cx + .7, ry + 1.2, cz + .7), V(cx + .7, ry + 1.2, cz - .7), V(cx - .7, ry + 1.2, cz - .7)];
      for (let i = 0; i < 4; i++) tri(snow ? 'roof_snow' : 'roof_slate', c[i], c[(i + 1) % 4], ap, 64, 64); geo('gold', new THREE.SphereGeometry(.09, 8, 6), new THREE.Matrix4().makeTranslation(cx, ry + 2.38, cz)); }
    // banners between the upper windows
    for (let i = 1; i < gh.w; i++) { const bx = x0 + i; cube(i % 2 ? 'cloth_red' : 'cloth_teal', bx - .14, G1 + .3, z1 + .16, bx + .14, G2 - .3, z1 + .2, 32, 32, ''); }
    { const dx = (x0 + x1) / 2; cube('door', dx - .45, .08, z1 - .9, dx + .45, 1.9, z1 - .86, 32, 32, ''); cube('stone', dx - .58, .08, z1 - .91, dx + .58, 2.05, z1 - .89, 32, 32, '');
      for (const lx of [dx - .75, dx + .75]) { cube('iron', lx - .03, 1.5, z1 - .89, lx + .03, 1.54, z1 - .7, 16, 16, ''); cube('lamp', lx - .08, 1.25, z1 - .78, lx + .08, 1.48, z1 - .62, 16, 16, ''); addLight(lx, 1.4, z1 - .3, day ? 0 : 2.6, 5, LC, 2); }
      cube('wood', dx - .9, G1 + 1.75, z1 + .16, dx + .9, G1 + 2.05, z1 + .2, 32, 32, ''); cube('gold', dx - .8, G1 + 1.8, z1 + .2, dx + .8, G1 + 2.0, z1 + .21, 16, 16, ''); }
    if (!day) for (let i = 1; i < gh.w; i += 2) addLight(x0 + i + .5, 1.8, z1 - .4, 2.6, 5, LC, 2);
    for (let y = z0; y < z1; y++) for (let x = x0; x < x1; x++) zoneName.set(I(x, y), 'Guildhall');
    // the way in: under the arcade, at the door in the middle of its back wall (the interior is planned by civic.js)
    for (let x = x0; x < x1; x++) openCell.add(I(x, z1 - 1));   // the arcade is open: people shelter under it and reach the door through it
    P.GUILD = { guild: true, id: 'guild', door: [(x0 + x1) / 2, z1 - .9 + .35], x: x0, y: z0, w: gh.w, d: z1 - .9 - z0, gh };
  }

  yield;
  // ---------- precinct walls (a close, a friary, an abbey): coped stone about head height and a half, no battlements ----------
  { const pw = (x, y) => inG(x, y) && at(x, y) === 'pwall', PK = snow ? 'roof_snow' : 'stone';
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (!pw(x, y)) continue; const hz = pw(x - 1, y) || pw(x + 1, y), vt = pw(x, y - 1) || pw(x, y + 1), H = 1.9;
      const parts = []; if (hz || !vt) parts.push([pw(x - 1, y) ? x : x + .3, y + .3, pw(x + 1, y) ? x + 1 : x + .7, y + .7]); if (vt) parts.push([x + .3, pw(x, y - 1) ? y : y + .3, x + .7, pw(x, y + 1) ? y + 1 : y + .7]);
      for (const [a, b, c, d] of parts) { cube('ashlar', a, 0, b, c, H, d, 64, 64, 'b'); cube(PK, a - .05, H, b - .05, c + .05, H + .14, d + .05, 32, 32, ''); solids.push([a, b, c, d]); } } }
  yield;
  // ---------- town wall, towers, gatehouses ----------
  if (P.walls) {
    const WSD = P.brief ? P.brief.spec.seed : P.seed;   // one city builds all its walls alike
    const XF = !!XK, CAP = XK?.roof === 'pitch' ? 'roof_slate' : 'stone';   // a setting's wall: a plain coped barrier (tiled in the east), no battlements or spires
    const WH2 = 3.0 + (WSD % 4) * .2, WK = XK?.roof === 'shed' ? 'brick_old' : WSD % 3 === 2 ? 'brick_old' : 'ashlar_dark', TR = snow ? 'roof_snow' : WSD % 2 ? 'roof_terra' : 'roof_slate';   // each town builds its wall in its own stone or brick
    const ins = (x, y) => inG(x, y) && P.walls.ins[I(x, y)] === 1;
    const gateAt = (x, y) => P.gates.some((G) => { const h = G.dir === 's' || G.dir === 'n', along = h ? x : y, across = h ? y : x; return across === G.line && along >= G.u - 2 && along <= G.u + gatePassage(G) + 1; });
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'wall' || gateAt(x, y)) continue;
      if (XK?.patch) { // a scrap town's rampart is patched together run by run (scrap panels r7-r9 2026-12-31: a clean concrete double wall): old concrete, rusted sheet on posts,
        // car shells stacked three high, tyres piled and wired; uneven heights, spikes of sheet along the top
        const run = Math.floor((x + y * 3) / 3), hv = ((run * 7919 + WSD * 31) % 97) / 97, kind = Math.floor(hv * 5), Hs = WH2 - .5 + ((x * 13 + y * 7) % 5) * .18, nSt = 1 + ((x * 5 + y * 3 + WSD) >>> 0) % 3;   // (scrap rewrite panel 1 2027-01-01: one row of even, single-height boxes read as ruled) stacks one to three high, car and bus bodies wedged in, lookouts on the corners
        if (kind === 0) cube(WK, x, 0, y, x + 1, Hs, y + 1, 64, 64, 'b');
        else if (kind === 1) { cube(WK, x + .1, 0, y + .1, x + .9, 1.1, y + .9, 64, 64, 'b'); cube((x + y) % 3 ? 'roof_terra' : 'iron', x, 1.1, y, x + 1, Hs, y + 1, 32, 32, 'b'); for (const t of [.15, .85]) cube('iron', x + t - .04, 0, y + t - .04, x + t + .04, Hs + .1, y + t + .04, 16, 16, ''); }
        else if (kind === 2) { for (let k = 0; k < nSt; k++) { const o = (k % 2) * .08, kk = ['roof_terra', 'iron', 'boat_r', 'boat_b', 'roof_terra', 'iron', 'wood'][((x * 7919 + y * 104729 + k * 31 + WSD) >>> 0) % 7], hb = k * .62; cube(kk, x + o, hb, y + o, x + 1 - o, hb + .34, y + 1 - o, 32, 32, 'b'); cube(kk, x + .2 + o, hb + .34, y + .22, x + .8 - o, hb + .58, y + .78, 16, 16, 'b'); cube('dark', x + .22 + o, hb + .38, y + .21, x + .78 - o, hb + .52, y + .79, 16, 16, ''); } }   /* car shells with cabins, not boxes (scrap rewrite panel 3 2027-01-01) */
        else if (kind === 4) { const ew = at(x + 1, y) === 'wall' || at(x - 1, y) === 'wall', rot = (ew ? 0 : Math.PI / 2) + (((x * 3 + y * 5) % 3) - 1) * .18, MB = (py, rz) => new THREE.Matrix4().makeTranslation(x + .5, py, y + .5).multiply(new THREE.Matrix4().makeRotationY(rot)).multiply(new THREE.Matrix4().makeRotationZ(rz));
          // (scrap panels r4-r7 2027-01-01: the shells read as dark tops on striped bases) a car: a low body on its wheel rims, a cabin with glass, a second car dropped on it askew, roof down
          const CB = ['boat_w', 'boat_r', 'boat_b', 'boat_g', 'copper', 'iron'], c1 = CB[((x + y * 7 + WSD) >>> 0) % 6], c2 = CB[((x * 5 + y + WSD * 3) >>> 0) % 6], tilt = (((x + y) % 3) - 1) * .06;
          geo(c1, new THREE.BoxGeometry(1.25, .42, .9), MB(.34, tilt)); geo(c1, new THREE.BoxGeometry(.7, .32, .84), MB(.71, tilt)); geo('glass', new THREE.BoxGeometry(.72, .2, .86), MB(.72, tilt));
          for (const wx of [-.42, .42]) geo('dark', new THREE.CylinderGeometry(.16, .16, .94, 10).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(x + .5, .16, y + .5).multiply(new THREE.Matrix4().makeRotationY(rot)).multiply(new THREE.Matrix4().makeTranslation(wx, 0, 0)));
          geo(c2, new THREE.BoxGeometry(1.15, .38, .84), MB(1.1, Math.PI + (((x * 7 + y) % 3) - 1) * .14)); geo(c2, new THREE.BoxGeometry(.62, .26, .78), MB(.8 + .18, Math.PI)); solids.push([x, y, x + 1, y + 1]); }
        else { cube(WK, x + .05, 0, y + .05, x + .95, Hs * .55, y + .95, 64, 64, 'b'); for (let k = 0; k < 4; k++) for (const [ox, oz] of [[.27, .27], [.73, .73]]) geo('dark', new THREE.TorusGeometry(.2, .09, 6, 10).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(x + ox, Hs * .55 + .09 + k * .19, y + oz)); }
        { const wv = (dx, dy) => at(x + dx, y + dy) === 'wall', corner = (wv(1, 0) || wv(-1, 0)) && (wv(0, 1) || wv(0, -1));
          if (corner) { const top = WH2 + 1.4; for (const [a2, c2] of [[.08, .08], [.92, .08], [.08, .92], [.92, .92]]) cube('iron', x + a2 - .04, 0, y + c2 - .04, x + a2 + .04, top, y + c2 + .04, 16, 16, ''); cube('wood', x - .1, top, y - .1, x + 1.1, top + .08, y + 1.1, 32, 32, ''); for (const [a0, c0, a1, c1] of [[-.1, -.1, 1.1, -.04], [-.1, 1.04, 1.1, 1.1], [-.1, -.1, -.04, 1.1], [1.04, -.1, 1.1, 1.1]]) cube('roof_terra', x + a0, top + .08, y + c0, x + a1, top + .55, y + c1, 16, 16, ''); for (const [a2, c2] of [[0, 0], [1, 0], [0, 1], [1, 1]]) cube('iron', x + a2 - .03, top, y + c2 - .03, x + a2 + .03, top + 1.0, y + c2 + .03, 16, 16, ''); cube('roof_terra', x - .2, top + 1.0, y - .2, x + 1.2, top + 1.06, y + 1.2, 32, 32, ''); } }
        if (((x * 2654435761 + y * 40503) >>> 0) % 7 === 0) cube('roof_terra', x + .3, Hs, y + .35, x + .42, Hs + .55 + ((x + y) % 3) * .15, y + .65, 16, 16, ''); }
      else cube(WK, x, 0, y, x + 1, WH2, y + 1, 64, 64, 'b');
      const n = x * 7 + y * 3;
      for (const [dx, dy] of [[0, 1], [0, -1], [-1, 0], [1, 0]]) { if (ins(x + dx, y + dy) || at(x + dx, y + dy) === 'wall') continue; const outer = dy > 0 ? 's' : dy < 0 ? 'n' : dx < 0 ? 'w' : 'e';
        // merlons on the outer edge
        if (XF && XK.patch) { /* no coping on a patched rampart */ }
        else if (XF) cube(CAP, x - .06, WH2, y - .06, x + 1.06, WH2 + .14, y + 1.06, 32, 32, '');
        else for (let k = 0; k < 2; k++) { const o = k * .5 + .05;
          if (outer === 's') cube(WK, x + o, WH2, y + .78, x + o + .3, WH2 + .42, y + 1, 64, 64, 'b');
          if (outer === 'n') cube(WK, x + o, WH2, y, x + o + .3, WH2 + .42, y + .22, 64, 64, 'b');
          if (outer === 'w') cube(WK, x, WH2, y + o, x + .22, WH2 + .42, y + o + .3, 64, 64, 'b');
          if (outer === 'e') cube(WK, x + .78, WH2, y + o, x + 1, WH2 + .42, y + o + .3, 64, 64, 'b'); }
        if (outer === 's' && n % 4 === 0) { cube(WK, x + .3, 0, y + 1, x + .7, WH2 - .7, y + 1.35, 64, 64, 'b'); cube('stone', x + .28, WH2 - .7, y + 1, x + .72, WH2 - .55, y + 1.2, 32, 32, ''); }
        if (outer === 's' && n % 4 === 2 && !XF) cube('dark', x + .45, 1.4, y + 1, x + .55, 2.3, y + 1.01, 16, 16, '');
        if (outer === 'n' && n % 5 === 3 && !XF) { cube('dark', x + .4, 2.0, y + 1, x + .6, 2.8, y + 1.01, 16, 16, ''); cube('stone', x + .3, 1.95, y + 1, x + .7, 2.02, y + 1.08, 32, 32, ''); }
        if ((outer === 'w' || outer === 'e') && n % 4 === 1) { const fx = outer === 'w' ? x + 1 : x; cube(WK, Math.min(fx, fx + (outer === 'w' ? .02 : -.02)), .5, y + .3, Math.max(fx, fx + (outer === 'w' ? .02 : -.02)), 1.3, y + .9, 64, 64, ''); } } }
    // towers: round with conical roofs, standing a little proud of the wall so the lane behind stays open
    for (const T of P.towers) { const cx = T.x + .5 + T.ox * .4, cz = T.y + .5 + T.oy * .4, R = 1.25, H = 4.6;
      if (XK?.paper || (XK?.name === 'scrap' || XK?.name === 'fallen')) {   // eastern: a square plastered bastion under a swept hipped roof; scrap: a lookout of sheet panels on a girder frame
        const w = R * .95; if (XK.paper) { cube('ashlar', cx - w, 0, cz - w, cx + w, H, cz + w, 64, 64, 'b'); cube('beam', cx - w - .05, H - .25, cz - w - .05, cx + w + .05, H, cz + w + .05, 32, 32, '');
          const e = w + .5, ey = H + .05, E = [V(cx - e, ey, cz - e), V(cx + e, ey, cz - e), V(cx + e, ey, cz + e), V(cx - e, ey, cz + e)], T0 = V(cx, ey + 1.5, cz);
          for (let q = 0; q < 4; q++) sweptSlope((p0, p1, p2, p3) => { quadF(snow ? 'roof_snow' : 'roof_slate', [p0, p1, p2, p3], p0.clone().add(p1).multiplyScalar(.5).sub(V(cx, ey - 2, cz)).multiplyScalar(5).add(V(cx, ey, cz))); quadF('beam', [p0, p1, p2, p3].map((p) => p.clone().setY(p.y - .03)), V(cx, -9, cz)); }, E[q], E[(q + 1) % 4], T0, T0, { vw: .15, lift: .35 });
          geo('gold', new THREE.SphereGeometry(.1, 8, 6), new THREE.Matrix4().makeTranslation(cx, ey + 1.6, cz)); for (const sg of [-1, 1]) cube('dark', cx - .12, 2.3, cz + sg * w - .02, cx + .12, 2.9, cz + sg * w + .02, 16, 16, ''); }
        else { for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cube('iron', cx + dx * w - .08, 0, cz + dz * w - .08, cx + dx * w + .08, H + 1.2, cz + dz * w + .08, 16, 16, '');
          for (let yy = 0; yy < H - .2; yy += .9) for (const sg of [-1, 1]) { cube(((yy * 10 | 0) + sg) % 3 ? 'ashlar' : 'roof_terra', cx - w, yy, cz + sg * w - .03, cx + w, yy + .86, cz + sg * w + .03, 32, 32, ''); cube(((yy * 10 | 0) - sg) % 3 ? 'ashlar_dark' : 'roof_terra', cx + sg * w - .03, yy, cz - w, cx + sg * w + .03, yy + .86, cz + w, 32, 32, ''); }
          cube('wood', cx - w - .2, H, cz - w - .2, cx + w + .2, H + .1, cz + w + .2, 32, 32, ''); quadF('roof_terra', [V(cx - w - .3, H + 1.2, cz + w + .3), V(cx + w + .3, H + 1.2, cz + w + .3), V(cx + w + .3, H + 1.5, cz - w - .3), V(cx - w - .3, H + 1.5, cz - w - .3)], V(cx, 99, cz)); }
        for (let y = T.y - 2; y <= T.y + 2; y++) for (let x = T.x - 2; x <= T.x + 2; x++) if (Math.abs(x + .5 - cx) < w && Math.abs(y + .5 - cz) < w) blockedCell.add(I(x, y)); solids.push([cx - w, cz - w, cx + w, cz + w]); continue; }
      const cyl = new THREE.CylinderGeometry(R, R + .08, H, 14, 1, true); const uv = cyl.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 2 * Math.PI * R * 32 / 64, uv.getY(k) * H * 32 / 64);
      geo(WK, cyl, new THREE.Matrix4().makeTranslation(cx, H / 2, cz));
      const cone = new THREE.ConeGeometry(R + .3, 2.4, 14, 1, true); const cu = cone.attributes.uv; for (let k = 0; k < cu.count; k++) cu.setXY(k, cu.getX(k) * 2 * Math.PI * R * 32 / 64, cu.getY(k) * 2.6 * 32 / 64);
      if (!XF || XK.roof === 'pitch') geo(XK ? 'roof_slate' : TR, cone, new THREE.Matrix4().makeTranslation(cx, H + 1.2, cz));
      else if (XK.roof !== 'pitch') { const lid = new THREE.CylinderGeometry(R + .02, R + .02, .08, 14); geo(snow ? 'roof_snow' : 'roof_flat', lid, new THREE.Matrix4().makeTranslation(cx, H + .1, cz)); }
      geo('stone', new THREE.CylinderGeometry(R + .12, R + .12, .14, 14), new THREE.Matrix4().makeTranslation(cx, H, cz));
      for (let k = 0; k < 3; k++) { const a = k * 2.1 + .4; geo('dark', new THREE.BoxGeometry(.1, .5, .06), new THREE.Matrix4().makeRotationY(-a).setPosition(cx + Math.cos(a) * (R + .03), 2.6, cz + Math.sin(a) * (R + .03))); }
      for (let y = T.y - 2; y <= T.y + 2; y++) for (let x = T.x - 2; x <= T.x + 2; x++) if (Math.hypot(x + .5 - cx, y + .5 - cz) < R) blockedCell.add(I(x, y));
      const hb = R * .86; solids.push([cx - hb, cz - hb, cx + hb, cz + hb]); }
    // gatehouses: two square towers flanking the road with an arch and a raised portcullis, drawn in the gate's own frame
    // (u along the wall from the passage's first cell, v outward from the wall's inner face)
    P.GATES = [];
    for (const G of P.gates) {
      const W2 = (u, v) => G.dir === 's' ? [u, G.line + v] : G.dir === 'n' ? [u, G.line + 1 - v] : G.dir === 'e' ? [G.line + v, u] : [G.line + 1 - v, u];
      const gc = (key, u0, y0, v0, u1, y1, v1, tw = 64, th = 64, skip = '') => { const [xa, za] = W2(u0, v0), [xb, zb] = W2(u1, v1); cube(key, Math.min(xa, xb), y0, Math.min(za, zb), Math.max(xa, xb), y1, Math.max(za, zb), tw, th, skip); };
      const gx = G.u, pw = gatePassage(G), gw = WSD % 2 ? 2.6 : 2, g0 = gx - gw, g1 = gx + pw + gw, z0 = -1, z1 = 1.3 + (WSD % 2) * .3, H = 4.7 + (WSD % 3) * .5, ban = XK?.paper ? 'cloth_red' : ['cloth_red', 'cloth_teal', 'cloth_green', 'cloth_ochre'][WSD % 4];
      if (XK?.patch) { // a scrap or fallen town's gate: each side a stack of shipping containers, ribbed, set askew, a girder across the road
        const CB = ['boat_r', 'boat_b', 'boat_g', 'iron', 'roof_terra'];
        [[g0, gx], [gx + pw, g1]].forEach(([a, b], sd) => { const n = 3, hh = H / n; for (let k = 0; k < n; k++) { const o = ((k + sd) % 2) * .1, key = CB[(WSD + k * 2 + sd * 3) % 5], y0 = k * hh;
          gc(key, a + o, y0, z0 + o, b - o, y0 + hh - .04, z1 - o, 32, 32, 'b'); for (let u = a + o + .2; u < b - o - .1; u += .34) gc('dark', u, y0 + .08, z1 - o, u + .05, y0 + hh - .12, z1 - o + .02, 16, 16, ''); } });
        gc('iron', gx - .2, 2.5, z0 + .3, gx + pw + .2, 2.9, z1 - .3, 32, 32, ''); gc('roof_terra', gx, 2.9, z1 - .5, gx + pw, 3.5, z1 - .42, 32, 32, '');
      } else {
      gc('ashlar', g0, 0, z0, gx, H, z1, 64, 64, 'b'); gc('ashlar', gx + pw, 0, z0, g1, H, z1, 64, 64, 'b');
      gc('ashlar', gx, 2.5, z0, gx + pw, 3.6, z1, 64, 64, ''); }
      if (!XF) for (let x = gx; x < gx + pw - .1; x += .5) { gc('ashlar', x + .05, 3.6, z1 - .24, x + .3, 4.0, z1, 64, 64, 'b'); gc('ashlar', x + .05, 3.6, z0, x + .3, 4.0, z0 + .24, 64, 64, 'b'); }
      for (const [a, b] of [[g0, gx], [gx + pw, g1]]) { gc(XF ? (snow ? 'roof_snow' : XK.roof === 'pitch' ? 'roof_slate' : 'roof_flat') : 'flags', a + .02, H + .01, z0 + .02, b - .02, H + .05, z1 - .02, 64, 64, 'b'); if (XF) continue; for (let x = a; x < b - .1; x += .5) for (const [za, zb] of [[z1 - .22, z1 + .1], [z0 - .1, z0 + .22]]) gc('ashlar', x + .06, H, za, x + .32, H + .5, zb, 64, 64, 'b');
        for (let z = z0 + .4; z < z1 - .3; z += .5) for (const [xa, xb] of [[a - .1, a + .22], [b - .22, b + .1]]) gc('ashlar', xa, H, z, xb, H + .5, z + .26, 64, 64, 'b'); }
      gc('stone', gx - .1, 2.3, z1, gx + pw + .1, 2.55, z1 + .08, 32, 32, '');
      if (XK?.paper) { // eastern gate: the lintel rises to the tower tops, a red-posted pavilion with a swept tile roof spans the whole gate
        gc('ashlar', gx, 3.6, z0, gx + pw, H, z1, 64, 64, ''); gc('beam', g0 - .05, H, z0 - .05, g1 + .05, H + .12, z1 + .05, 32, 32, '');
        const PH = 1.25, yT = H + .12 + PH; for (const u of [g0 + .2, gx - .3, gx + .3 + pw - .6, gx + pw + .3, g1 - .45]) for (const v of [z0 + .15, z1 - .4]) gc('cloth_red', u, H + .12, v, u + .25, yT, v + .25, 16, 16, '');
        gc('shoji', g0 + .3, H + .12, (z0 + z1) / 2 - .02, g1 - .3, yT - .25, (z0 + z1) / 2 + .02, 32, 32, ''); gc('beam', g0 + .1, yT - .18, z0 + .1, g1 - .1, yT, z1 - .1, 32, 32, '');
        const ov = .55, rr = 1.5, eY = yT - .08, uA = g0 - ov, uB = g1 + ov, vA = z0 - ov, vB = z1 + ov, vm = (z0 + z1) / 2, P3 = (u, y, v) => { const [x, z] = W2(u, v); return new THREE.Vector3(x, y, z); };
        const em = (k, hint) => (p0, p1, p2, p3) => { quadF('roof_slate', [p0, p1, p2, p3], hint); quadF('beam', [p0, p1, p2, p3].map((q) => q.clone().setY(q.y - .03)), P3((g0 + g1) / 2, -99, vm)); };
        sweptSlope(em(0, P3((g0 + g1) / 2, eY, vm - 9)), P3(uA, eY, vA), P3(uB, eY, vA), P3(uB, eY + rr, vm), P3(uA, eY + rr, vm), { vw: ov / (vm - vA), lift: .4 });
        sweptSlope(em(1, P3((g0 + g1) / 2, eY, vm + 9)), P3(uB, eY, vB), P3(uA, eY, vB), P3(uA, eY + rr, vm), P3(uB, eY + rr, vm), { vw: ov / (vB - vm), lift: .4 });
        for (const [u, d] of [[uA, -1], [uB, 1]]) sweptGable((c, p, q) => quadF('plaster_cream', [c, p, q], P3(u + d * 9, eY, vm)), P3(u + d * -.4, eY, vA + .3), P3(u + d * -.4, eY, vB - .3), P3(u + d * -.4, eY + rr - .05, vm), .1, .1, rr);
        gc('roof_slate', uA, eY + rr - .06, vm - .1, uB, eY + rr + .12, vm + .1, 32, 32, ''); for (const u of [uA - .15, uB - .1]) gc('roof_slate', u, eY + rr + .05, vm - .12, u + .25, eY + rr + .4, vm + .12, 16, 16, '');
      }
      if (XK?.neon) { for (const [a, b] of [[g0, gx], [gx + pw, g1]]) { gc('neon_cloth_teal', a + .05, H - .32, z1, b - .05, H - .26, z1 + .03, 16, 16, ''); gc('neon_cloth_red', a + .3, 1.2, z1, a + .36, H - .5, z1 + .03, 16, 16, ''); }
        gc('neon_cloth_ochre', gx + .1, 2.56, z1, gx + pw - .1, 2.62, z1 + .03, 16, 16, ''); }
      if (!XK?.patch) for (const [a, b] of [[g0, gx], [gx + pw, g1]]) gc('stone', a - .1, H - .2, z0 - .1, b + .1, H, z1 + .1, 32, 32, 'b');
      if (!XF) for (const x of [gx - .55, gx + pw + .55]) { gc('stone', x - .16, 3.05, z1, x + .16, 4.35, z1 + .04, 32, 32, ''); gc('dark', x - .04, 3.15, z1 + .04, x + .04, 4.25, z1 + .05, 16, 16, ''); gc('dark', x - .13, 3.62, z1 + .04, x + .13, 3.7, z1 + .05, 16, 16, ''); }
      for (let x = gx + .15; x < gx + pw - .05; x += .25) gc('iron', x, 2.28, z1 - .62, x + .05, 2.5, z1 - .57, 16, 16, ''); gc('iron', gx, 2.44, z1 - .63, gx + pw, 2.5, z1 - .56, 16, 16, '');
      if (!XF || XK.roof === 'pitch') group(() => gc(ban, g0 + .45, 2.6, z1 + .01, g0 + 1.05, 4.6, z1 + .05, 32, 32, '')); if (!XF || XK.roof === 'pitch') group(() => gc(ban, g1 - 1.05, 2.6, z1 + .01, g1 - .45, 4.6, z1 + .05, 32, 32, ''));
      for (const [a, b] of [[g0, gx], [gx + pw, g1]]) { const [xa, za] = W2(a, z0), [xb, zb] = W2(b, z1); const X0 = Math.min(xa, xb), X1 = Math.max(xa, xb), Z0 = Math.min(za, zb), Z1 = Math.max(za, zb);
        solids.push([X0, Z0, X1, Z1]); for (let y = Math.floor(Z0); y < Math.ceil(Z1); y++) for (let x = Math.floor(X0); x < Math.ceil(X1); x++) if (x + .5 > X0 && x + .5 < X1 && y + .5 > Z0 && y + .5 < Z1) blockedCell.add(I(x, y)); }
      for (const x of [gx - .3, gx + pw + .3]) { const [lx, lz] = W2(x, z1 + .5); addLight(lx, 2.2, lz, day ? 0 : 3.2, 6, LC, 2); }
      for (const x of [gx - .25, gx + pw + .05]) { gc('iron', x, 1.9, z1, x + .2, 1.95, z1 + .3, 16, 16, ''); if (XF) { gc('lamp', x + .02, 1.95, z1 + .12, x + .18, 2.1, z1 + .28, 16, 16, ''); continue; } const [fx2, fz2] = W2(x + .1, z1 + .3); flame(scene, fx2, 2.15, fz2, 1); }
      // the watch room's door opens off the gate passage in the left tower's side (the interior is planned by works.js)
      { const vm = (z0 + z1) / 2 - .2; gc('door', gx - .01, .08, vm - .34, gx + .03, 1.65, vm + .34, 32, 32, ''); gc('stone', gx - .02, 1.65, vm - .44, gx + .05, 1.78, vm + .44, 32, 32, '');
        const [xa, za] = W2(g0, z0), [xb, zb] = W2(gx, z1); P.GATES.push({ gate: true, id: 'gate' + P.GATES.length, door: W2(gx + .35, vm), x: Math.min(xa, xb), y: Math.min(za, zb), w: Math.abs(xb - xa), d: Math.abs(zb - za), G: { ...G, gw } }); }
      for (let k = 0; k < pw; k++) zoneName.set(I(...W2(gx + k, .5).map(Math.floor)), 'Town gate');
    }
  }

  yield;
  // ---------- a lighthouse (Pixelforge playtest 2026-12-31: the lighthouse village Linnet Head had none) ----------
  // on the town's most seaward open cell: the shore or open ground with the most sea round it, clear of buildings; picked over the
  // whole town so only the map that holds it draws it; the most sea about it, and away out along the shore
  if (S.lighthouse && spec.gen === 2 && !spec.cpop) { try {
    const T = townOf(g2spec()), G = T.Q.G, win = P.win || spec.win || [0, 0], ox = win[0] * MW, oy = win[1] * MH;
    let best = null; for (let y = 3; y < G.H - 3; y++) for (let x = 3; x < G.W - 3; x++) { const kk = G.at(x, y); if (kk !== GK.BEACH && kk !== GK.OUT && kk !== GK.GREEN && kk !== GK.FIELD) continue;
      let sea = 0, built = false; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const k2 = G.at(x + dx, y + dy); if (gWater(k2)) sea++; if ((Math.abs(dx) <= 2 && Math.abs(dy) <= 2 && (k2 === GK.BLD || k2 === GK.HOUSE || k2 === GK.WALL)) || (Math.abs(dx) <= 1 && Math.abs(dy) <= 1 && gWater(k2))) built = true; }
      if (built || sea < 10) continue; const sc = sea + Math.abs(x - (T.Q.market?.cx ?? G.W / 2)) * .15 + ((x * 7 + y * 13) % 5) * .1; if (!best || sc > best[2]) best = [x, y, sc]; }
    if (best) { const lx = best[0] - ox + .5, lz = best[1] - oy + .5;
      if (lx > 1 && lz > 1 && lx < MW - 1 && lz < MH - 1 && !solids.some(([a, b, c, d]) => a < lx + 1.2 && c > lx - 1.2 && b < lz + 1.2 && d > lz - 1.2)) {
        const M4 = (y) => new THREE.Matrix4().makeTranslation(lx, y, lz), band = XK?.name === 'space' ? 'lamp' : 'cloth_red', body = XK?.name === 'scrap' ? 'roof_terra' : XK?.name === 'eastern' ? 'plaster_cream' : 'plaster_white';
        geo('stone', new THREE.CylinderGeometry(1.05, 1.15, .4, 16), M4(.2));
        for (let k = 0; k < 4; k++) geo(k % 2 ? band : body, new THREE.CylinderGeometry(.72 - (k + 1) * .07, .72 - k * .07, 1.25, 16), M4(.4 + k * 1.25 + .625));
        const top = .4 + 5; geo('stone', new THREE.CylinderGeometry(.62, .5, .14, 16), M4(top + .07)); geo('iron', new THREE.TorusGeometry(.6, .03, 4, 16).rotateX(Math.PI / 2), M4(top + .4));
        geo('glass_lit', new THREE.CylinderGeometry(.34, .34, .62, 12), M4(top + .45)); geo('iron', new THREE.ConeGeometry(.46, .45, 12), M4(top + .98)); geo('iron', new THREE.SphereGeometry(.07, 6, 4), M4(top + 1.24));
        cube('door', lx - .22, .4, lz + .62, lx + .22, 1.35, lz + .72, 32, 32, '');
        addLight(lx, top + .45, lz, day ? 0 : 6, 18, 0xfff0c0, 2); solids.push([lx - 1.1, lz - 1.1, lx + 1.1, lz + 1.1]); } }
  } catch { /* a town plan that will not compute leaves it out */ } }
  // ---------- the colony's landing field (space panel 2026-12-31: the main road should end at the pad the town lives by) ----------
  // beside the main road where it leaves the town, as far out as the plan allows: an 8x8 apron of plates with hazard edging, lights,
  // a control booth and a shuttle standing on it; picked over the whole town so only the map that holds it draws it
  if (XK?.name === 'space' && spec.gen === 2 && !spec.cpop) { try {
    const T = townOf(g2spec()), G = T.Q.G, win = P.win || spec.win || [0, 0], ox = win[0] * MW, oy = win[1] * MH, c0 = T.Q.cross || [G.W / 2, G.H / 2], n = 8;
    const open = (x, y) => { const kk = G.at(x, y); return kk === GK.OUT || kk === GK.FIELD; };
    let best = null; for (let y = 2; y < G.H - n - 2; y++) for (let x = 2; x < G.W - n - 2; x++) {
      let ok = true; for (let j = -1; j <= n && ok; j++) for (let i = -1; i <= n && ok; i++) if (!open(x + i, y + j)) ok = false; if (!ok) continue;
      // touching a road on one side
      let road = false; for (let j = -10; j < n + 10 && !road; j++) for (let i = -10; i < n + 10; i++) { if (i >= -1 && i <= n && j >= -1 && j <= n) continue; const kk = G.at(x + i, y + j); if (kk === GK.MAIN || kk === GK.ROAD) { road = true; break; } }
      if (!road) continue; const sc = Math.hypot(x + n / 2 - c0[0], y + n / 2 - c0[1]) - (Math.floor((x + n / 2) / MW) !== Math.floor((x - 1) / MW) || Math.floor((x + n) / MW) !== Math.floor(x / MW) || Math.floor((y + n) / MH) !== Math.floor(y / MH) ? 999 : 0);
      if (!best || sc > best[2]) best = [x, y, sc]; }
    if (best && best[2] > 0) { const px = best[0] - ox, pz = best[1] - oy;
      if (px >= 0 && pz >= 0 && px + n <= MW && pz + n <= MH) { const cx = px + n / 2, cz = pz + n / 2, M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
        cube('roof_flat', px, 0, pz, px + n, .12, pz + n, 64, 64, 'b');
        for (let t = 0; t < n * 2; t++) { const k = t % 2 ? 'cloth_ochre' : 'dark'; cube(k, px + t * .5, .12, pz, px + t * .5 + .5, .14, pz + .2, 16, 16, ''); cube(k, px + t * .5, .12, pz + n - .2, px + t * .5 + .5, .14, pz + n, 16, 16, ''); cube(k, px, .12, pz + t * .5, px + .2, .14, pz + t * .5 + .5, 16, 16, ''); cube(k, px + n - .2, .12, pz + t * .5, px + n, .14, pz + t * .5 + .5, 16, 16, ''); }
        geo('cloth_ochre', new THREE.TorusGeometry(2.6, .07, 3, 32).rotateX(Math.PI / 2), M4(cx, .15, cz)); cube('cloth_ochre', cx - .9, .12, cz - .08, cx + .9, .15, cz + .08, 16, 16, ''); for (const sg of [-1, 1]) cube('cloth_ochre', cx + sg * .9 - .08, .12, cz - 1.1, cx + sg * .9 + .08, .15, cz + 1.1, 16, 16, '');
        for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; geo('lamp', new THREE.BoxGeometry(.14, .1, .14), M4(cx + Math.cos(a) * 3.2, .17, cz + Math.sin(a) * 3.2)); }
        // the shuttle: a body, a nose, two wings and fins, on its legs
        const sx = cx + 1.2, sz = cz - .4; geo('plaster_white', new THREE.CylinderGeometry(.55, .65, 2.6, 12).rotateZ(Math.PI / 2), M4(sx, 1.05, sz)); geo('plaster_white', new THREE.ConeGeometry(.55, 1, 12).rotateZ(-Math.PI / 2), M4(sx + 1.8, 1.05, sz));
        geo('glass', new THREE.SphereGeometry(.3, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), M4(sx + 1.2, 1.45, sz)); cube('iron', sx - 1, .95, sz - 1.6, sx + .4, 1.05, sz + 1.6, 32, 32, ''); cube('cloth_ochre', sx - 1.3, 1.05, sz - .05, sx - .6, 1.9, sz + .05, 16, 16, '');
        for (const [dx, dz] of [[-.8, -.5], [-.8, .5], [1, 0]]) cube('iron', sx + dx - .05, .12, sz + dz - .05, sx + dx + .05, .55, sz + dz + .05, 16, 16, '');
        cube('panel' in Mt ? 'panel' : 'plaster_white', px + .5, .12, pz + n - 2.2, px + 2.1, 1.6, pz + n - .6, 32, 32, 'b'); cube('glass_lit', px + .45, 1.1, pz + n - 2.25, px + 2.15, 1.5, pz + n - .55, 32, 32, ''); cube('iron', px + 1.25, 1.6, pz + n - 1.45, px + 1.35, 2.6, pz + n - 1.35, 16, 16, '');
        addLight(cx, 1.5, cz, day ? 0 : 3, 10, 0xd8f0ff, 2); solids.push([px + .5, pz + n - 2.2, px + 2.1, pz + n - .6], [sx - 1.4, sz - 1.6, sx + 2.4, sz + 1.6]); } }
  } catch { /* a town plan that will not compute leaves it out */ } }
  const reserved = [];   // ground kept clear of the setting's structures (a station's yard), still walkable
  // ---------- the 1920s railway (1920s panel 2026-12-31: the station decided where a town of the period grew) ----------
  // a station by the road at the town's edge, its platform along a line that runs straight on through the open ground both ways;
  // reckoned over the whole town, each map drawing its own length of it
  if (XK?.name === 'twenties' && spec.gen === 2 && !spec.cpop) { try {
    const T = townOf(g2spec()), G = T.Q.G, win = P.win || spec.win || [0, 0], ox = win[0] * MW, oy = win[1] * MH, c0 = T.Q.cross || [G.W / 2, G.H / 2], n = 10, m = 4;
    const open = (x, y) => { const kk = G.at(x, y); return kk === GK.OUT || kk === GK.FIELD; };
    let best = null; for (let y = 3; y < G.H - m - 4; y++) for (let x = 2; x < G.W - n - 2; x++) {
      let ok = true; for (let j = -1; j <= m + 1 && ok; j++) for (let i = -1; i <= n && ok; i++) if (!open(x + i, y + j)) ok = false; if (!ok) continue;
      let road = false; for (let j = -8; j < m + 8 && !road; j++) for (let i = -8; i < n + 8; i++) { if (i >= -1 && i <= n && j >= -1 && j <= m + 1) continue; const kk = G.at(x + i, y + j); if (kk === GK.MAIN || kk === GK.ROAD) { road = true; break; } }
      if (!road) continue; const seam = Math.floor((x + n) / MW) !== Math.floor(x / MW) || Math.floor((y + m + 1) / MH) !== Math.floor(y / MH);
      const sc = -Math.abs(Math.hypot(x + n / 2 - c0[0], y + m / 2 - c0[1]) - 40) - (seam ? 999 : 0); if (!best || sc > best[2]) best = [x, y, sc]; }
    if (best && best[2] > -900) { const [gx, gy] = best, ty = gy + m + .5;   // the line runs along the platform's far side
      // the line: on from the platform both ways while the ground is open (level crossings over roads and lanes)
      const runs = (x) => { const kk = G.at(x, Math.floor(ty)); return open(x, Math.floor(ty)) || kk === GK.MAIN || kk === GK.ROAD || kk === GK.STREET || kk === GK.LANE || kk === GK.TRACK; };
      let xa = gx, xb = gx + n; while (xa > 0 && runs(xa - 1)) xa--; while (xb < G.W - 1 && runs(xb)) xb++;
      const lz = ty - oy; if (lz > 0 && lz < MH) { const x0 = Math.max(0, xa - ox), x1 = Math.min(MW, xb - ox);
        if (x1 > x0) { cube('stone', x0, 0, lz - .55, x1, .06, lz + .55, 64, 32, '');
          for (let x = Math.ceil(x0 * 2) / 2; x < x1; x += .5) cube('wood', x, .06, lz - .48, x + .18, .1, lz + .48, 16, 16, '');
          for (const dz of [-.32, .32]) cube('iron', x0, .1, lz + dz - .03, x1, .15, lz + dz + .03, 16, 16, '');
          // nothing is built on the line; it is crossed where a road or lane crosses it
          for (let x = Math.floor(x0); x < x1; x++) { const kk = G.at(x + ox, Math.floor(ty)); if (!open(x + ox, Math.floor(ty))) continue; solids.push([x, lz - .5, x + 1, lz + .5]); } } }
      const px = gx - ox, pz = gy - oy;
      if (px >= 0 && pz >= 0 && px + n <= MW && pz + m + 1 <= MH) {
        // the platform, the station building on it with its canopy, a signal at the end, a bench and a lamp
        cube('ashlar', px, 0, pz + m - 1.4, px + n, .45, pz + m - .1, 64, 32, 'b'); cube('stone', px, .45, pz + m - .3, px + n, .5, pz + m - .1, 32, 16, '');
        cube('brick', px + 2, 0, pz, px + 7.5, 2.4, pz + m - 1.4, 64, 64, 'b'); cube('ashlar', px + 1.95, 2.4, pz - .05, px + 7.55, 2.55, pz + m - 1.35, 32, 32, '');
        const rk = snow ? 'roof_snow' : 'roof_slate'; quadF(rk, [V(px + 1.8, 2.55, pz - .2), V(px + 7.7, 2.55, pz - .2), V(px + 7.7, 3.4, pz + (m - 1.4) / 2), V(px + 1.8, 3.4, pz + (m - 1.4) / 2)], V(px + 4.7, 9, pz - 9));
        quadF(rk, [V(px + 7.7, 2.55, pz + m - 1.2), V(px + 1.8, 2.55, pz + m - 1.2), V(px + 1.8, 3.4, pz + (m - 1.4) / 2), V(px + 7.7, 3.4, pz + (m - 1.4) / 2)], V(px + 4.7, 9, pz + 9));
        for (const dx of [2.6, 4.75, 6.9]) { cube('door', dx - .3, .45, pz + m - 1.45, dx + .3, 1.6, pz + m - 1.4, 16, 32, ''); }
        cube('iron', px + 1, 2.1, pz + m - 1.4, px + 9, 2.18, pz + m - .2, 32, 16, ''); for (const dx of [1.2, 5, 8.8]) cube('iron', px + dx - .05, .45, pz + m - .35, px + dx + .05, 2.1, pz + m - .25, 16, 16, '');
        cube('wood', px + 8.2, .45, pz + m - 1.2, px + 9.1, .75, pz + m - .95, 16, 16, ''); cube('plaster_white', px + 4.2, 2.6, pz + m - 1.39, px + 5.3, 3, pz + m - 1.33, 16, 16, '');
        cube('iron', px + n - .2, 0, pz + m + 1.1, px + n - .1, 2.6, pz + m + 1.2, 16, 16, ''); cube('cloth_red', px + n - .45, 2.2, pz + m + 1.1, px + n - .1, 2.32, pz + m + 1.2, 16, 16, '');
        addLight(px + 4.75, 2, pz + m - .8, day ? 0 : 2.5, 7, 0xffd8a0, 2); solids.push([px + 2, pz, px + 7.5, pz + m - 1.4], [px, pz + m - 1.4, px + .1, pz + m - .1], [px + n - .1, pz + m - 1.4, px + n, pz + m - .1]); reserved.push([px - .5, pz - 1, px + n + .5, pz + m + 1.5]); }
    }
  } catch { /* a town plan that will not compute leaves it out */ } }
  // ---------- the square: fountain, market cross, stalls, lamps, trees ----------
  const props = [];
  // and a hall's or church's door keeps a wider space clear before it (modern panel r11 2027-01-01: a market stall blocked the town hall door)
  const civDoors = P.BLDS ? P.BLDS.flatMap((b) => (b.doors || []).filter((d) => !d.water)) : [], nearDoor = (x, z, r0) => HOUSES.some((h) => h.door && Math.hypot(h.door[0] - x, h.door[1] - z) < r0) || civDoors.some((d) => Math.hypot(d.x + .5 - x, d.y + .5 - z) < r0 + 1.2);   // nothing solid stands in front of a door
  // a setting's own stand-ins for the medieval props: hydroponic columns for trees (space), dead trees (scrap), canisters and drums for barrels, no carts in the hab or the stacks
  const kitProp = (name, seed) => { const K = XK?.name; if (!K || K === 'eastern' || (K === 'twenties' && (name !== 'vehicle' || VICT)) || (K === 'modern' && name !== 'barrel' && name !== 'crate_sacks' && name !== 'vehicle' && name !== 'cart')) return null; if (name === 'cart') name = 'vehicle'; const g = new THREE.Group(), add = (k, geo2, x2 = 0, y2 = 0, z2 = 0, rz = 0, ry = 0) => { const m = new THREE.Mesh(geo2, Mt[k] || Mt.stone); m.position.set(x2, y2, z2); m.rotation.set(0, ry, rz); g.add(m); return m; };
    const rr = rngOf((seed | 0) * 31 + 7);
    if (name === 'tree' && K === 'space') { add('plant', new THREE.CylinderGeometry(.42, .48, .5, 12), 0, .25); add('stained', new THREE.CylinderGeometry(.36, .36, 1.6, 12, 1, true), 0, 1.3); add('fl_g', new THREE.SphereGeometry(.3, 8, 6), 0, .85); add('fl_g', new THREE.SphereGeometry(.26, 8, 6), 0, 1.35); add('fl_g', new THREE.SphereGeometry(.2, 8, 6), 0, 1.8);
      add('plant', new THREE.CylinderGeometry(.42, .42, .14, 12), 0, 2.15); add('lamp', new THREE.TorusGeometry(.38, .03, 4, 16).rotateX(Math.PI / 2), 0, 2.1); g.userData.fp = { w: 1, d: 1 }; return g; }
    if (name === 'tree' && K === 'scrap') { add('beam', new THREE.CylinderGeometry(.08, .14, 2.2, 6), 0, 1.1, 0, (rr() - .5) * .15);
      for (let k = 0; k < 4; k++) { const a = rr() * 6.28, h = 1.1 + rr() * .9, l = .5 + rr() * .5; const b = add('beam', new THREE.CylinderGeometry(.025, .05, l, 4), Math.cos(a) * l * .35, h + l * .3, Math.sin(a) * l * .35, .9 * (rr() < .5 ? 1 : -1), a); b.rotation.order = 'YXZ'; }
      g.userData.fp = { w: .5, d: .5 }; return g; }
    if (name === 'barrel' && K === 'modern') { const k = rr() < .5 ? 'boat_g' : 'iron'; add(k, new THREE.BoxGeometry(.5, .8, .5), 0, .42); add(k, new THREE.BoxGeometry(.54, .06, .56), 0, .85, .01); add('dark', new THREE.CylinderGeometry(.06, .06, .04, 8).rotateZ(Math.PI / 2), .22, .06, -.2); add('dark', new THREE.CylinderGeometry(.06, .06, .04, 8).rotateZ(Math.PI / 2), -.22, .06, -.2); g.userData.fp = { w: .5, d: .5 }; return g; }   // a wheelie bin
    if (name === 'crate_sacks') { if (K === 'modern') { for (const [x2, z2, w2, h2] of [[-.18, 0, .5, .32], [.2, .05, .4, .28], [0, -.02, .42, .26]]) add('cloth_ochre', new THREE.BoxGeometry(w2, h2, w2 * .8), x2, h2 / 2 + (x2 === 0 ? .3 : 0), z2, 0, rr() * .4); g.userData.fp = { w: .8, d: .6 }; return g; }   // cardboard boxes put out
      if (K === 'space') { add('plaster_white', new THREE.BoxGeometry(.7, .4, .45), 0, .2); add('cloth_ochre', new THREE.BoxGeometry(.72, .06, .47), 0, .3); add('plaster_white', new THREE.BoxGeometry(.45, .3, .4), .05, .55, 0, 0, .3); add('lamp', new THREE.BoxGeometry(.06, .06, .01), .2, .3, .24); g.userData.fp = { w: .7, d: .5 }; return g; }   // sealed supply cases
      if (K === 'cyber') { for (const [x2, y2, c] of [[-.2, 0, 'cloth_teal'], [.2, 0, 'cloth_red'], [0, .3, 'cloth_teal']]) { add(c, new THREE.BoxGeometry(.38, .28, .32), x2, y2 + .14); add('dark', new THREE.BoxGeometry(.3, .02, .26), x2, y2 + .285); } g.userData.fp = { w: .8, d: .4 }; return g; }   // stacked plastic crates
      if (K === 'scrap') { add('wood', new THREE.BoxGeometry(.8, .1, .6), 0, .05); for (const [x2, z2] of [[-.22, -.12], [.05, -.12], [-.22, .16], [.05, .16], [.3, 0]]) { add(rr() < .5 ? 'cloth_red' : 'cloth_green', new THREE.BoxGeometry(.2, .36, .14), x2, .28, z2); add('iron', new THREE.BoxGeometry(.04, .06, .1), x2 + .06, .49, z2); } g.userData.fp = { w: .8, d: .6 }; return g; } }   // a pallet of jerrycans
    if (name === 'vehicle') { const paint = ['boat_r', 'boat_b', 'boat_g', 'boat_w'][Math.floor(rr() * 4)], wheel = (x2, z2, r2 = .15, w2 = .1) => add('dark', new THREE.CylinderGeometry(r2, r2, w2, 10).rotateX(Math.PI / 2), x2, r2, z2);
      if (K === 'twenties') { const body = ['boat_g', 'boat_r', 'dark', 'boat_b', 'boat_w'][Math.floor(rr() * 5)], hood = rr() < .2 ? (Mt.cloth_ochre ? 'cloth_ochre' : 'wood') : body === 'dark' ? 'lead' : rr() < .5 ? 'dark' : 'lead'   /* (1920s panels r28-r29 2026-12-31: mustard on nearly every vehicle) */, spoke = (x2, z2) => { add('dark', new THREE.CylinderGeometry(.19, .19, .07, 12).rotateX(Math.PI / 2), x2, .19, z2); add('wood', new THREE.CylinderGeometry(.08, .08, .075, 8).rotateX(Math.PI / 2), x2, .19, z2); };
        add('iron', new THREE.BoxGeometry(1.36, .06, .5), 0, .26); add(body, new THREE.BoxGeometry(.5, .24, .44), .44, .46); add('lead', new THREE.BoxGeometry(.04, .26, .4), .7, .46);   // chassis, a long bonnet, the radiator
        add(body, new THREE.BoxGeometry(.66, .3, .56), -.16, .44); add('glass', new THREE.BoxGeometry(.02, .26, .5), .17, .72); add(body, new THREE.BoxGeometry(.6, .22, .02), -.2, .72, .27); add(body, new THREE.BoxGeometry(.6, .22, .02), -.2, .72, -.27);   // tub, windscreen, sides
        add('glass', new THREE.BoxGeometry(.5, .16, .54), -.2, .74); add(hood, new THREE.BoxGeometry(.72, .04, .6), -.16, .86);   // windows under a canvas hood (1920s panel r9 2026-12-31: all-black cars read from above as flat black blocks)
        for (const z2 of [-.31, .31]) { add('iron', new THREE.BoxGeometry(.6, .03, .1), .05, .3, z2); add(body, new THREE.BoxGeometry(.34, .05, .14), .5, .34, z2 * 1.02, .25); add(body, new THREE.BoxGeometry(.3, .05, .14), -.52, .34, z2 * 1.02, -.25); }   // running boards and mudguards
        for (const x2 of [-.48, .48]) for (const z2 of [-.29, .29]) spoke(x2, z2); for (const z2 of [-.16, .16]) add('lamp', new THREE.CylinderGeometry(.05, .05, .05, 8).rotateZ(Math.PI / 2), .74, .58, z2);
        add('dark', new THREE.CylinderGeometry(.14, .14, .06, 10).rotateZ(Math.PI / 2), -.56, .5); }   // the spare on the back
      else if (K === 'modern') { add(paint, new THREE.BoxGeometry(1.5, .32, .7), 0, .3); add(paint, new THREE.BoxGeometry(.8, .26, .64), -.08, .59); add('glass', new THREE.BoxGeometry(.82, .2, .66), -.08, .6); add(paint, new THREE.BoxGeometry(.7, .05, .62), -.08, .73);
        for (const x2 of [-.48, .48]) for (const z2 of [-.33, .33]) wheel(x2, z2); add('lamp', new THREE.BoxGeometry(.02, .07, .14), .76, .36, -.22); add('lamp', new THREE.BoxGeometry(.02, .07, .14), .76, .36, .22); add('cloth_red', new THREE.BoxGeometry(.02, .07, .12), -.76, .38, -.24); add('cloth_red', new THREE.BoxGeometry(.02, .07, .12), -.76, .38, .24); }   // a parked hatchback
      else if (K === 'cyber') { const y0 = .32; add('iron', new THREE.BoxGeometry(1.5, .22, .72), 0, y0 + .11); add(paint === 'boat_w' ? 'dark' : paint, new THREE.BoxGeometry(1.2, .1, .74), .05, y0 + .25); add('glass', new THREE.BoxGeometry(.7, .2, .6), -.05, y0 + .38);
        add('neon_cloth_teal', new THREE.BoxGeometry(1.3, .03, .6), 0, y0 - .02); add('neon_cloth_red', new THREE.BoxGeometry(.02, .05, .6), -.76, y0 + .15); add('lamp', new THREE.BoxGeometry(.02, .04, .6), .76, y0 + .15);
        for (const x2 of [-.55, .55]) add('dark', new THREE.CylinderGeometry(.16, .16, .1, 12), x2, y0 - .03, 0); }   // a hover car idling over the street, thrusters under it
      else if (K === 'space') { add('plaster_white', new THREE.BoxGeometry(1.3, .34, .74), 0, .42); add('glass', new THREE.BoxGeometry(.42, .26, .66), .44, .68); add('plaster_white', new THREE.BoxGeometry(.5, .06, .7), .44, .83); add('solar', new THREE.BoxGeometry(.6, .03, .7), -.3, .62);
        add('cloth_ochre', new THREE.BoxGeometry(1.32, .06, .76), 0, .3); add('iron', new THREE.CylinderGeometry(.01, .01, .5, 4), -.5, .85, .25); for (const x2 of [-.45, 0, .45]) for (const z2 of [-.4, .4]) wheel(x2, z2, .14, .12); }   // a six-wheeled rover
      else if (K === 'scrap') { add('roof_terra', new THREE.BoxGeometry(1.1, .2, .6), 0, .36); add('beam', new THREE.BoxGeometry(.5, .14, .58), .4, .5); add('iron', new THREE.BoxGeometry(.04, .44, .04), -.1, .68, -.26); add('iron', new THREE.BoxGeometry(.04, .44, .04), -.1, .68, .26);
        add('iron', new THREE.BoxGeometry(.04, .04, .56), -.1, .9, 0); add('iron', new THREE.BoxGeometry(.5, .04, .04), -.35, .9, -.26); add('iron', new THREE.BoxGeometry(.5, .04, .04), -.35, .9, .26); add('iron', new THREE.BoxGeometry(.04, .5, .04), -.6, .66, -.26); add('iron', new THREE.BoxGeometry(.04, .5, .04), -.6, .66, .26);
        for (const x2 of [-.42, .42]) for (const z2 of [-.38, .38]) wheel(x2, z2, .21, .16); add('cloth_ochre', new THREE.CylinderGeometry(.12, .12, .3, 8), -.48, .55, 0); }   // a roll-caged buggy with a spare drum
      else return false; g.userData.fp = { w: 1.5, d: .75 }; return g; }
    if (name === 'barrel') { const k = K === 'space' ? 'plant' : K === 'cyber' ? 'iron' : 'roof_terra'; add(k, new THREE.CylinderGeometry(.24, .24, .7, 10), 0, .35); add(K === 'space' ? 'cloth_teal' : K === 'cyber' ? 'cloth_red' : 'iron', new THREE.CylinderGeometry(.245, .245, .08, 10), 0, .5); add(K === 'space' ? 'cloth_teal' : 'iron', new THREE.CylinderGeometry(.245, .245, .06, 10), 0, .18); g.userData.fp = { w: .5, d: .5 }; return g; }
    return null; };
  const place = (name, x, z, rot = 0, s = 1, solid = true, seed) => { if (solid && nearDoor(x, z, 1.05)) return null; const kp = kitProp(name, seed ?? Math.floor(x * 13 + z * 7)); if (kp === false) return null; const g = standIn('prop', name, PACK_SET, kp || build(name, seed)); if (!g) return null; g.position.set(x, Bk.lift ?? hAt(x, z), z); g.rotation.y = rot; g.scale.setScalar(s); scene.add(g);
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    if (solid) { const fp = g.userData.fp || { w: .6, d: .6 }; const hw = Math.max(fp.w, fp.d) * s / 2 * .8; solids.push([x - hw, z - hw, x + hw, z + hw]); } props.push(g); return g; };
  const [fx, fz] = P.fountain || [-99, -99];
  if (P.fountain) { // fountain: octagonal basin, water, centre pillar with a bowl
    const bas = new THREE.CylinderGeometry(1.25, 1.3, .55, 8, 1, true), uv = bas.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 8 * .95 * 32 / 32, uv.getY(k) * .55 * 32 / 32);
    geo('stone', bas, new THREE.Matrix4().makeRotationY(Math.PI / 8).setPosition(fx, .275, fz));
    geo('stone', new THREE.CylinderGeometry(1.15, 1.15, .5, 8, 1, true).scale(-1, 1, 1), new THREE.Matrix4().makeRotationY(Math.PI / 8).setPosition(fx, .3, fz));
    geo('stone', new THREE.TorusGeometry(1.2, .08, 4, 8).rotateX(Math.PI / 2), new THREE.Matrix4().makeRotationY(Math.PI / 8).setPosition(fx, .56, fz));
    const wat = new THREE.Mesh(new THREE.CircleGeometry(1.16, 8).rotateX(-Math.PI / 2), Mt.water); wat.position.set(fx, .42 + hAt(fx, fz), fz); wat.rotation.y = Math.PI / 8; scene.add(wat);
    geo('stone', new THREE.CylinderGeometry(.14, .2, 1.4, 8), new THREE.Matrix4().makeTranslation(fx, 1.0, fz));
    geo('stone', new THREE.CylinderGeometry(.55, .18, .25, 8), new THREE.Matrix4().makeTranslation(fx, 1.7, fz));
    geo('stone', new THREE.CylinderGeometry(.06, .1, .5, 8), new THREE.Matrix4().makeTranslation(fx, 2.0, fz));
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(.04, .25, 1.25, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: .35, depthWrite: false })); jet.position.set(fx, 1.2 + hAt(fx, fz), fz); scene.add(jet);
    solids.push([fx - 1.3, fz - 1.3, fx + 1.3, fz + 1.3]); zoneName.set('fountain', 1);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, tx = Math.sin(a), tz = Math.cos(a); if (k !== 4) seatsAt.push({ x: fx + tx * 1.14, z: fz + tz * 1.14, h: .6, tx, tz }); }   // people sit on its rim
  }
  // churchyard: low wall along the square with a lych-gate, a path to the south door, a dark yew
  if (ch) { const cy = ch.y - 3, zw0 = cy + 13.72, zw1 = cy + 13.98, xa = ch.yx0, xb = ch.x + ch.w + 2, ga = ch.x + 4.9, gb = ch.x + 5.9, tx0 = ch.x, tx1 = ch.x + 3;
    for (const [a, b] of [[xa, tx0], [tx1, ga], [gb, xb]]) if (b - a > .05) { cube('ashlar_dark', a, 0, zw0, b, .62, zw1, 64, 64, 'b'); cube('stone', a - .03, .62, zw0 - .04, b + .03, .72, zw1 + .04, 32, 32, 'b'); solids.push([a, zw0, b, zw1]); }
    const gk = snow ? 'roof_snow' : 'roof_brown', gm = (ga + gb) / 2;
    for (const px of [ga - .04, gb - .08]) for (const pz of [(cy + 13.35), (cy + 14.2)]) { cube('beam', px, 0, pz, px + .12, 1.75, pz + .12, 32, 32, ''); solids.push([px, pz, px + .12, pz + .12]); }
    for (const pz of [(cy + 13.35), (cy + 14.2)]) cube('beam', ga - .1, 1.65, pz, gb + .1, 1.78, pz + .12, 32, 32, '');
    cube('beam', ga - .04, 1.65, (cy + 13.35), ga + .08, 1.78, (cy + 14.32), 32, 32, ''); cube('beam', gb - .08, 1.65, (cy + 13.35), gb + .04, 1.78, (cy + 14.32), 32, 32, '');
    quad(gk, V(ga - .3, 1.62, (cy + 14.5)), V(gm, 2.45, (cy + 14.5)), V(gm, 2.45, (cy + 13.15)), V(ga - .3, 1.62, (cy + 13.15)), 64, 64);
    quad(gk, V(gm, 2.45, (cy + 14.5)), V(gb + .3, 1.62, (cy + 14.5)), V(gb + .3, 1.62, (cy + 13.15)), V(gm, 2.45, (cy + 13.15)), 64, 64);
    tri('beam', V(ga - .1, 1.78, (cy + 14.32)), V(gb + .1, 1.78, (cy + 14.32)), V(gm, 2.35, (cy + 14.32))); tri('beam', V(gb + .1, 1.78, (cy + 13.35)), V(ga - .1, 1.78, (cy + 13.35)), V(gm, 2.35, (cy + 13.35)));
    cube(snow ? 'roof_snow' : 'ridge_brown', gm - .06, 2.4, (cy + 13.15), gm + .06, 2.5, (cy + 14.5), 32, 32, '');
    // path: from the lych-gate north, then east to a door in the nave's south wall
    const pa = ga + .18, pb = gb - .18; quad('path', V(pa, .012, (cy + 14.0)), V(pb, .012, (cy + 14.0)), V(pb, .012, (cy + 11.05)), V(pa, .012, (cy + 11.05)), 64, 64);
    cube('stone', ga + .05, 0, (cy + 11), gb - .05, 1.95, (cy + 11.1), 32, 32, ''); cube('iron', gb + .05, 1.7, (cy + 11), gb + .09, 1.74, (cy + 11.3), 16, 16, ''); cube('lamp', gb - .02, 1.45, (cy + 11.2), gb + .14, 1.68, (cy + 11.38), 16, 16, ''); addLight(gb + .06, 1.5, (cy + 11.6), day ? 0 : 2.6, 5, LC, 2); cube('door', ga + .15, .1, (cy + 11.1), gb - .15, 1.8, (cy + 11.13), 32, 32, ''); tri('stone', V(ga + .05, 1.95, (cy + 11.1)), V(gb - .05, 1.95, (cy + 11.1)), V((ga + gb) / 2, 2.35, (cy + 11.1)));
    const yew = place('tree', ch.yx0 + .9, (cy + 8.2), 1.3, 1.0, true, 77); if (yew) { yew.name = 'yew'; yew.traverse((o) => { if (o.isMesh && !/trunk|bark/.test(o.name + (o.material.name || ''))) { o.material = o.material.clone(); o.material.color.setHex(snow ? 0xc8d4dc : 0x9cba90); } }); }
    cube('iron', gb + .05, 1.5, (cy + 14.32), gb + .09, 1.54, (cy + 14.55), 16, 16, ''); cube('lamp', gb - .02, 1.26, (cy + 14.45), gb + .14, 1.48, (cy + 14.62), 16, 16, ''); addLight(gb + .06, 1.4, (cy + 14.8), day ? 0 : 2.6, 5, LC, 2);
    zoneName.set(I(Math.floor(ga), ch.y + 10), 'Lych-gate'); }
  // market cross near the church
  if (false) { const cx = sq.x0 + 1.6, cz = sq.y0 + 4.2;   // dropped r9: in the west houses' shadow it read as a black disc geo('ashlar', new THREE.CylinderGeometry(.7, .8, .2, 8), new THREE.Matrix4().makeTranslation(cx, .1, cz)); geo('ashlar', new THREE.CylinderGeometry(.5, .55, .2, 8), new THREE.Matrix4().makeTranslation(cx, .3, cz));
    geo('stone', new THREE.BoxGeometry(.18, 2.4, .18), new THREE.Matrix4().makeTranslation(cx, 1.6, cz)); geo('stone', new THREE.BoxGeometry(.7, .16, .16), new THREE.Matrix4().makeTranslation(cx, 2.4, cz)); solids.push([cx - .6, cz - .6, cx + .6, cz + .6]); }
  // stalls in two rows: posts, counter, canopy, goods
  const STALL = [['cloth_red', [0xd8b060, 0xb07040]], ['cloth_teal', [0x9ac0d8, 0xd0d8e0]], ['cloth_green', [0xd04030, 0x80b040]], ['cloth_ochre', [0xd8d0c0, 0xa080c0]], ['cloth_linen', [0xb85a3a, 0x6a8ab0]], ['cloth_red', [0xe0a030, 0x804020]]];
  // stalls stand where the whole stall fits on the square, clear of the fountain, the landmarks' fronts and the road through
  const inGh = (x, z, m) => gh && x > gh.x - m && x < gh.x + gh.w + m && z > gh.y - m && z < gh.y + gh.d + 1 + m;
  const sqAll = (x0, z0, x1, z1) => { for (let y = Math.floor(z0); y <= Math.floor(z1); y++) for (let x = Math.floor(x0); x <= Math.floor(x1); x++) if (at(x, y) !== 'square') return false; return true; };
  const stallSpots = [], stallBase = [(!XK && !spec.plan) || XK?.low ? 0 : 4, 5, 6, 6][P.rank], stallCap = S.alone ? 0 : !CH ? stallBase : CH.prosperity === 'struggling' ? Math.max(1, Math.floor(stallBase / 2)) : CH.prosperity === 'thriving' ? stallBase + 2 : stallBase;   // a struggling market keeps fewer stalls
  // round the fountain where the plan has one; else (the gen-2 towns) on square cells about five from the market cross, nearest first
  const stallTry = P.fountain ? [[4, -2.5], [6.5, -2.5], [-4, 2], [-6.5, 2], [9, -2.5], [4.5, 2.2], [-4, -2.5], [-6.5, -2.5], [7, 2.2], [-9, 2]].map(([ox, oz]) => [fx + ox, fz + oz])
    : (() => { const c = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'square') { const d = Math.hypot(x + .5 - (P.mx + 1), y + .5 - P.ey); if (d > 3.2 && d < 11) c.push([x + .5, y + .3, Math.abs(d - 5) + ((x * 7 + y * 3) % 5) * .15]); } return c.sort((a, b) => a[2] - b[2]).map(([x, y]) => [x, y]); })();
  // the setting's square structure (built with the others below) keeps its spot: chosen now, before the stalls take the square
  let sqFeat = null; { const pk = (a) => { const f = rngOf(seed * 7919 + 17 + (P.rank | 0) * 31); f(); f(); return a[Math.floor(f() * a.length)]; }, sk = XK && { cyber: (P.rank | 0) > 0 ? 'holo' : null, space: (P.rank | 0) === 0 ? pk(['lander', 'mast', 'greenhouse']) : pk(['greenhouse', 'lander', 'pad', 'mast'])   /* space rewrite panel 2 2027-01-01: the lander on most squares */, eastern: (P.rank | 0) > 0 ? 'drum' : 'vcross', scrap: pk(['cistern', 'busbar', 'firering', 'lookout', 'busbar', 'firering']) }[XK.name];   // space and scrap panels r5-r6: the same centrepiece every seed
    if (sk) { const tight = XK.paper || XK.name === 'scrap', n = 3, m0 = tight ? 0 : -1, m1 = tight ? n - 1 : n,   /* a scrap village's square is small: its centrepiece needs only its own cells (scrap panel r4 2027-01-01: villages had none) */ okSq = (x, y) => { for (let j = m0; j <= m1; j++) for (let i = m0; i <= m1; i++) { const kq = at(x + i, y + j); if (kq !== 'square' && !(sk === 'vcross' && kq === 'green')) return false; }   /* the drum tower may stand at the square's edge (eastern panels r20-r29 2026-12-31: no landmark at rank 1) */ return !solids.some(([a, b, c, d]) => a < x + n + .5 && c > x - .5 && b < y + n + .5 && d > y - .5) && !nearDoor(x + n / 2, y + n / 2, 2.2); };
      let bd = 1e9; for (let y = 1; y < MH - 4; y++) for (let x = 1; x < MW - 4; x++) if (okSq(x, y)) { const d = sk === 'drum' ? (y - P.ey) * 1.5 + Math.abs(x + 1.5 - (P.mx + 1) + (pk([0, 1, 2, 3]) & 1 ? 2.5 : -2.5)) * .35 : Math.abs(Math.hypot(x + 1.5 - (P.mx + 1), y + 1.5 - P.ey) - 4); if (d < bd) { bd = d; sqFeat = [x, y, sk]; } }
      if (!sqFeat && XK.name === 'scrap') { const wayOK = (kq) => kq === 'square' || kq === 'street' || kq === 'lane' || kq === 'main';   // a village with no room on its square sets it where the ways meet it (scrap panel r5 2027-01-01: villages still had none)
        for (let y = 1; y < MH - 4; y++) for (let x = 1; x < MW - 4; x++) { let ok = true; for (let j = 0; j < n && ok; j++) for (let i = 0; i < n && ok; i++) if (!wayOK(at(x + i, y + j))) ok = false; if (!ok || solids.some(([a, b, c, d]) => a < x + n + .3 && c > x - .3 && b < y + n + .3 && d > y - .3) || nearDoor(x + n / 2, y + n / 2, 2.2)) continue;
          const d = Math.hypot(x + 1.5 - (P.mx + 1), y + 1.5 - P.ey); if (d < bd && d < 12) { bd = d; sqFeat = [x, y, sk]; } } }
      if (sqFeat) solids.push([sqFeat[0] - .5, sqFeat[1] - .5, sqFeat[0] + n + .5, sqFeat[1] + n + .5]); } }
  // a scrap town's market sits in the shadow of the ruin it was salvaged from (scrap panel 2026-12-31): a second spot on the square, kept before the stalls
  // a cyber town's transit stop the same way (cyber panel 2026-12-31: the town should hang off its station)
  const kind2 = { scrap: seed % 5 < 3 ? 'ruin' : undefined, cyber: (P.rank | 0) > 0 ? 'metro' : undefined }[XK?.name];   // (cyber panel r10 2026-12-31: a village's metro stop read as a stone arch on its small square and crowded out the stalls)
  let sqRuin = null; if (kind2) for (const [n, OKK] of kind2 === 'metro' ? [[3, ['square']]] : kind2 === 'ruin' && seed % 3 ? [[4, ['yardC', 'green', 'yard', 'out', 'lot']], [3, ['yardC', 'green', 'yard', 'out', 'lot']]] /* off the square in two towns of three (scrap rewrite panel 1 2027-01-01: the same ruin floor filling half of every square) */ : [[5, ['square']], [4, ['square']], [4, ['square', 'yardC', 'green', 'yard']], [3, ['square', 'yardC', 'green', 'yard']], [4, ['square', 'yardC', 'green', 'yard', 'out', 'lot']], [3, ['square', 'yardC', 'green', 'yard', 'out', 'lot']]]) { if (sqRuin) break;   // (scrap panel r7 2026-12-31: the village had no ruin at all; it may stand on the open ground by the market)
    const ok = (x, y) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (!OKK.includes(at(x + i, y + j)) || (OKK.length > 1 && lotId[I(x + i, y + j)] >= 0 && at(x + i, y + j) === 'yard')) return false; return !solids.some(([a, b, c, d]) => a < x + n + .5 && c > x - .5 && b < y + n + .5 && d > y - .5) && !nearDoor(x + n / 2, y + n / 2, 2.2); };
    let bd = 1e9; for (let y = 1; y < MH - n - 4; y++) for (let x = 1; x < MW - n; x++) if (ok(x, y)) { const d = Math.abs(Math.hypot(x + n / 2 - (P.mx + 1), y + n / 2 - P.ey) - 5); if (d < bd) { bd = d; sqRuin = [x, y, n]; } }
    if (sqRuin) { const m = kind2 === 'ruin' ? 1 : .3; solids.push([sqRuin[0] - .3, sqRuin[1] - m, sqRuin[0] + n + .3, sqRuin[1] + n + m]); } }
  const stallMax = XK && XK.name !== 'modern' && XK.name !== 'twenties' ? Math.min(stallCap, 5) : stallCap;   // (cyber and scrap panels r9 2026-12-31: a village market of 25 people and two stalls)   // leaves the square room for the setting's own structure
  for (const [sx, sz] of stallTry) { if (stallSpots.length >= stallMax) break; if (solids.some((b) => sx + 1 > b[0] && sx - 1 < b[2] && sz + .8 > b[1] && sz - .5 < b[3]) || nearDoor(sx, sz, 1.6)) continue;
    if ((HOLD && !HOLD.inside(sx, sz)) || !sqAll(sx - 1, sz - .5, sx + 1.4, sz + .8) || inGh(sx, sz, 1.6) || Math.abs(sx - (P.mx + 1.5)) < 2.4 || (ch && Math.abs(sx - (ch.x + 1.5)) < 3.6 && sz < ch.y + 16.5) || stallSpots.some(([a, b]) => Math.abs(a - sx) < 2.3 && Math.abs(b - sz) < 1.6)) continue; stallSpots.push([sx, sz]); }
  // a thin market (cyber and scrap panels r7 2026-12-31: two stalls, or none) tries the rest of the square, nearer the cross and further out
  if (stallSpots.length < stallMax && !P.fountain) { const more = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'square') { const d = Math.hypot(x + .5 - (P.mx + 1), y + .5 - P.ey); if (d > 2.2 && d < 20) more.push([x + .5, y + .3, d]); }
    for (const [sx, sz] of more.sort((a, b) => a[2] - b[2])) { if (stallSpots.length >= stallMax) break; if (solids.some((b) => sx + 1 > b[0] && sx - 1 < b[2] && sz + .8 > b[1] && sz - .5 < b[3]) || nearDoor(sx, sz, 1.4)) continue;
      if ((HOLD && !HOLD.inside(sx, sz)) || !sqAll(sx - 1, sz - .5, sx + 1.4, sz + .8) || inGh(sx, sz, 1.4) || (ch && Math.abs(sx - (ch.x + 1.5)) < 3.6 && sz < ch.y + 16.5) || stallSpots.some(([a, b]) => Math.abs(a - sx) < 2.2 && Math.abs(b - sz) < 1.4)) continue; stallSpots.push([sx, sz]); } }
  const SK = XK?.name === 'twenties' ? null : XK?.name;   // a 1920s market keeps the old cloth-roofed stalls
  // the ground a stall takes: its counter and the room under its roof behind it, so nobody stands among the wares
  const stallBox = (sx, sz) => [sx - .75, sz - .75, sx + .75, sz + .45];
  const stallOf = rngOf(seed * 89 + 13), stallMix = STALL.map((t) => [stallOf(), t]).sort((a, b) => a[0] - b[0]).map((p) => p[1]).slice(0, 3 + Math.floor(stallOf() * 3));   /* each market its own few awning colours (eastern, 1920s panels r24-r27 2026-12-31: the same five colours in every market) */
  stallSpots.forEach(([sx, sz], i) => { const [ck, gc] = stallMix[i % stallMix.length];
    // a salvage stall (scrap panel r8 2026-12-31: four identical bright cloth stalls in a row read as a fairground kit): a counter of a door on drums, a sheet roof
    // at its own tilt and height, goods heaped on it, each built a little differently
    if (SK === 'scrap') { const rv = rngOf(seed * 17 + i * 131), w = .55 + rv() * .3, h = 1.45 + rv() * .45, tilt = .1 + rv() * .25, rk = ['roof_terra', 'iron', 'wood', 'roof_terra'][Math.floor(rv() * 4)];
      for (const px of [-w + .12, w - .12]) geo('iron', new THREE.CylinderGeometry(.17, .17, .55, 10), new THREE.Matrix4().makeTranslation(sx + px, .275, sz + .17));
      cube(rv() < .5 ? 'wood' : 'iron', sx - w, .55, sz - .05, sx + w, .61, sz + .4, 32, 32, '');
      for (const px of [-w, w]) cube('iron', sx + px - .03, 0, sz - .35, sx + px + .03, h + (px < 0 ? tilt : 0), sz - .29, 16, 16, '');
      geo(rk, new THREE.BoxGeometry(2 * w + .3, .04, 1.15), new THREE.Matrix4().makeRotationX(-tilt * .6).premultiply(new THREE.Matrix4().makeRotationZ(tilt * .3)).setPosition(sx, h, sz + .05));
      const goods = ['dark', 'iron', 'lead', 'cloth_ochre', 'roof_terra'];
      for (let k = 0; k < 3 + Math.floor(rv() * 3); k++) { const gx = sx - w + .15 + rv() * (2 * w - .3), gz = sz + .05 + rv() * .25, gs = .08 + rv() * .1; if (rv() < .4) geo('dark', new THREE.TorusGeometry(gs, gs * .45, 5, 10).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(gx, .66, gz)); else cube(goods[Math.floor(rv() * goods.length)], gx - gs, .61, gz - gs, gx + gs, .61 + gs * 1.4, gz + gs, 16, 16, ''); }
      solids.push(stallBox(sx, sz)); return; }
    if (SK && SK !== 'scrap') { const M4 = (x2, y2, z2) => new THREE.Matrix4().makeTranslation(x2, y2, z2);   // the setting's own stall: a market gazebo, a neon food kiosk, a hab vending pod, a parasol stand
      if (SK === 'modern') { cube('parapet', sx - .7, .62, sz - .1, sx + .7, .68, sz + .4, 32, 32, ''); for (const px of [-.6, .6]) cube('iron', sx + px - .02, 0, sz + .1, sx + px + .02, .62, sz + .14, 16, 16, '');
        for (const px of [-.85, .85]) for (const pz of [-.4, .65]) cube('iron', sx + px - .025, 0, sz + pz - .025, sx + px + .025, 1.7, sz + pz + .025, 16, 16, '');
        geo('plaster_white', new THREE.ConeGeometry(1.3, .45, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .82), M4(sx, 1.92, sz + .12)); cube(ck, sx - .88, 1.55, sz + .64, sx + .88, 1.7, sz + .67, 32, 32, ''); }
      else if (SK === 'cyber') { cube('iron', sx - .7, 0, sz, sx + .7, .72, sz + .4, 16, 16, 'b'); cube('neon_' + ck, sx - .71, .66, sz + .39, sx + .71, .7, sz + .42, 16, 16, ''); for (const px of [-.7, .7]) cube('iron', sx + px - .04, 0, sz - .3, sx + px + .04, 1.8, sz - .22, 16, 16, '');
        cube('iron', sx - .85, 1.8, sz - .4, sx + .85, 1.88, sz + .6, 16, 16, ''); cube('neon_' + ck, sx - .86, 1.76, sz + .58, sx + .86, 1.8, sz + .62, 16, 16, ''); cube('dark', sx - .5, 1.88, sz - .3, sx + .5, 2.3, sz - .24, 16, 16, ''); cube('neon_' + (ck === 'cloth_red' ? 'cloth_teal' : 'cloth_red'), sx - .45, 1.95, sz - .242, sx + .45, 2.22, sz - .238, 16, 16, '');
        geo('cloth_linen', new THREE.CylinderGeometry(.14, .14, .3, 8), M4(sx + .4, 1.0, sz - .1)); if (!day) addLight(sx, 1.4, sz + .4, 1.6, 3.5, 0xff60c0, 1); }
      else if (SK === 'space') { cube('plaster_white', sx - .7, 0, sz, sx + .7, .72, sz + .4, 32, 32, 'b'); cube('lamp', sx - .7, .72, sz + .38, sx + .7, .75, sz + .41, 16, 16, ''); cube(ck, sx - .7, .3, sz + .4, sx + .7, .42, sz + .41, 16, 16, '');
        cube('plaster_white', sx - .7, 0, sz - .35, sx + .7, 1.75, sz - .15, 32, 32, 'b'); cube('glass', sx - .6, .9, sz - .151, sx + .6, 1.6, sz - .14, 16, 16, ''); cube('glass', sx - .8, 1.75, sz - .35, sx + .8, 1.8, sz + .6, 16, 16, ''); cube('iron', sx - .8, 1.73, sz + .56, sx + .8, 1.8, sz + .6, 16, 16, ''); }
      else if (SK === 'eastern' && (() => { const ev = rngOf(seed * 23 + i * 977)(); return ev < .5 ? (i % 3 === 1 ? 1 : ev < .25 ? 2 : 3) : 0; })()) { const ev = rngOf(seed * 23 + i * 977)(), kind = ev < .5 ? (i % 3 === 1 ? 1 : ev < .25 ? 2 : 3) : 0;   // eastern rewrite panel 1 2027-01-01: the same five parasols round a post in every seed
        if (kind === 1) { /* a hawker's carrying pole: two round baskets set down on the ground, the pole across them */ for (const px of [-.55, .55]) { geo('wood', new THREE.CylinderGeometry(.3, .24, .32, 10), M4(sx + px, .16, sz + .1)); geo(ck === 'cloth_red' ? 'cloth_ochre' : 'cloth_red', new THREE.SphereGeometry(.22, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), M4(sx + px, .32, sz + .1)); }
          geo('beam', new THREE.CylinderGeometry(.03, .03, 1.7, 6).rotateZ(Math.PI / 2), M4(sx, .5, sz + .1)); }
        else if (kind === 2) { /* a cloth awning on four poles over a counter, one side tied up */ cube('wood', sx - .7, .55, sz - .1, sx + .7, .7, sz + .4, 32, 32, ''); cube('wood', sx - .65, 0, sz, sx + .65, .55, sz + .35, 32, 32, '');
          for (const px of [-.8, .8]) for (const pz of [-.35, .6]) cube('beam', sx + px - .03, 0, sz + pz - .03, sx + px + .03, pz < 0 ? 1.9 : 1.6, sz + pz + .03, 16, 16, '');
          geo(ck, new THREE.BoxGeometry(1.75, .03, 1.1), new THREE.Matrix4().makeRotationX(-.28).setPosition(sx, 1.76, sz + .12)); }
        else { /* a low mat on the ground with baskets and a stool, the seller's shade a slanting tile roof on two posts */ cube('cloth_linen', sx - .75, 0, sz - .2, sx + .75, .03, sz + .5, 16, 16, ''); for (const px of [-.45, 0, .45]) geo('wood', new THREE.CylinderGeometry(.17, .14, .2, 9), M4(sx + px, .13, sz + .2));
          for (const px of [-.75, .75]) cube('beam', sx + px - .03, 0, sz - .33, sx + px + .03, 1.7, sz - .27, 16, 16, ''); geo('roof_slate', new THREE.BoxGeometry(1.8, .05, .9), new THREE.Matrix4().makeRotationX(.3).setPosition(sx, 1.72, sz + .05)); }
        if (!day) addLight(sx, 1.2, sz + .3, 1.4, 3, 0xff7040, 1); solids.push(stallBox(sx, sz)); return; }
      else if (SK === 'eastern') { cube('wood', sx - .7, .55, sz - .1, sx + .7, .7, sz + .4, 32, 32, ''); cube('wood', sx - .65, 0, sz, sx + .65, .55, sz + .35, 32, 32, ''); cube('beam', sx - .03, 0, sz - .33, sx + .03, 1.9, sz - .27, 16, 16, '');
        geo(ck, new THREE.ConeGeometry(.8, .4, 12, 1, true), M4(sx, 2.0, sz - .1));   // an oil-paper parasol, a stall's width (eastern panel r3: they read as beach umbrellas)
        for (const px of [-.6, .6]) { cube('iron', sx + px - .01, 1.55, sz + .5, sx + px + .01, 1.84, sz + .52, 16, 16, ''); geo('cloth_red', new THREE.SphereGeometry(.09, 8, 6).scale(1, 1.3, 1), M4(sx + px, 1.48, sz + .51)); } if (!day) addLight(sx, 1.5, sz + .5, 1.6, 3.5, 0xff7040, 1); }
      const gm = [seeThrough(new THREE.MeshStandardMaterial({ color: gc[0], roughness: .8 })), seeThrough(new THREE.MeshStandardMaterial({ color: gc[1], roughness: .8 }))], top = SK === 'modern' ? .7 : .78;
      for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(k % 2 ? new THREE.SphereGeometry(.1, 6, 4) : new THREE.BoxGeometry(.24, .14, .2), gm[k % 2]); m.position.set(sx - .5 + k * .33, top, sz + .15); m.castShadow = true; scene.add(m); }
      place(i % 2 ? 'barrel' : 'crate_sacks', sx + .95, sz - .3, i, .75); solids.push(stallBox(sx, sz)); return; }
    cube('wood', sx - .7, .55, sz - .1, sx + .7, .7, sz + .4, 32, 32, ''); cube('wood', sx - .65, 0, sz, sx + .65, .55, sz + .35, 32, 32, '');
    for (const px of [-.7, .7]) for (const pz of [-.25, .45]) cube('beam', sx + px - .04, 0, sz + pz - .04, sx + px + .04, pz < 0 ? 1.85 : 1.6, sz + pz + .04, 32, 32, '');
    quad('sc_' + ck, V(sx - .85, 1.55, sz + .65), V(sx + .85, 1.55, sz + .65), V(sx + .85, 1.95, sz - .4), V(sx - .85, 1.95, sz - .4), 32, 32);
    quad('sc_' + ck, V(sx + .85, 1.549, sz + .65), V(sx - .85, 1.549, sz + .65), V(sx - .85, 1.949, sz - .4), V(sx + .85, 1.949, sz - .4), 32, 32);
    cube('sc_' + ck, sx - .85, 1.42, sz + .64, sx + .85, 1.55, sz + .67, 32, 32, '');
    const gm = [seeThrough(new THREE.MeshStandardMaterial({ color: gc[0], roughness: .8 })), seeThrough(new THREE.MeshStandardMaterial({ color: gc[1], roughness: .8 }))];
    for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(k % 2 ? new THREE.SphereGeometry(.1, 6, 4) : new THREE.BoxGeometry(.24, .14, .2), gm[k % 2]); m.position.set(sx - .5 + k * .33, .78, sz + .15); m.castShadow = true; scene.add(m); }
    place(i % 2 ? 'barrel' : 'crate_sacks', sx + .95, sz - .3, i, .75);
    solids.push(stallBox(sx, sz)); });
  const sqTrees = []; if (sq) for (const [tx, tz] of [[sq.x0 + 1.5, sq.y1 - 1.5], [sq.x1 - 1.5, sq.y1 - 1.5], [sq.x1 - 1.5, sq.y0 + 3.5], [sq.x0 + 1.5, sq.y0 + 3.5], [sq.x1 - 3.5, sq.y1 - .8]]) {
    if (sqTrees.length >= 3 || !sqAll(tx - 1, tz - 1, tx + 1, tz + 1) || Math.hypot(tx - fx, tz - fz) < 3.2 || inGh(tx, tz, 1.5) || Math.abs(tx - (P.mx + 1.5)) < 2.5 || (ch && Math.abs(tx - ch.cx) < 3.5 && tz < ch.y + 15) || stallSpots.some(([a, b]) => Math.abs(a - tx) < 2.2 && Math.abs(b - tz) < 1.8)) continue;
    if (XK?.name === 'space') break;   // (space panel r8 2026-12-31: the hydroponic column alone on the plaza read as a tank)
    /* a scrap square greens itself in tyre planters, a stack of two or three tyres filled with soil and a shrub (scrap panels r15-r16 2026-12-31: tyres ringed round a dead post) */
    if (XK?.name === 'scrap') { sqTrees.push([tx, tz]); const n2 = 2 + Math.floor(r() * 2); for (const [ox, oz] of [[0, 0], [.75, .2], [-.6, .45]].slice(0, 1 + Math.floor(r() * 3))) { const px = tx + ox, pz = tz + oz, gy = 0;
        /* planters of what came to hand (scrap panel r21 2026-12-31: the same tyre trio in every market): stacked tyres, a cut oil drum, a crate */
        const pk = r(), top = pk < .4 ? n2 * .19 : pk < .75 ? .55 : .45;
        if (pk < .4) for (let t = 0; t < n2; t++) geo('dark', new THREE.TorusGeometry(.26, .1, 6, 12).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(px, gy + .1 + t * .19, pz));
        else if (pk < .75) geo(r() < .5 ? 'iron' : 'cloth_red', new THREE.CylinderGeometry(.27, .27, .55, 10, 1, true), new THREE.Matrix4().makeTranslation(px, gy + .275, pz));
        else cube('wood', px - .3, gy, pz - .3, px + .3, gy + .45, pz + .3, 32, 32, 'b');
        geo('soil', new THREE.CylinderGeometry(.22, .22, .06, 10), new THREE.Matrix4().makeTranslation(px, gy + top, pz));
        geo(r() < .7 ? 'plant' : 'fl_g', new THREE.SphereGeometry(.2 + r() * .12, 8, 5).scale(1, .6 + r() * .5, 1), new THREE.Matrix4().makeTranslation(px, gy + top + .2, pz)); solids.push([px - .35, pz - .35, px + .35, pz + .35]); } continue; }
    sqTrees.push([tx, tz]); const t = place('tree', tx, tz, r() * 6, .9, true, Math.floor(tx * 3 + tz));
    if (XK?.name === 'space') continue;   // the hydroponic column stands on its own base
    if (XK?.name === 'scrap') { for (let k = 0; k < 6; k++) { const a = k * 1.05 + r() * .3; for (let t = 0, n = 1 + (k % 3 === 0 ? 2 : k % 2); t < n; t++) geo('dark', new THREE.TorusGeometry(.2, .08, 5, 10).rotateX(Math.PI / 2 + (t ? 0 : (r() - .5) * .3)), new THREE.Matrix4().makeTranslation(tx + Math.cos(a) * .62, .08 + t * .15, tz + Math.sin(a) * .62)); } continue; }   // a ring of old tyres round a dead tree
    if (XK && XK.name !== 'eastern') { const pk = XK.neon ? 'iron' : 'parapet'; cube(pk, tx - .6, 0, tz - .6, tx + .6, .42, tz + .6, 32, 32, 'b'); cube('soil', tx - .5, .3, tz - .5, tx + .5, .38, tz + .5, 32, 32, '');   // a square concrete planter with a bench on its south side
      if (XK.neon) for (const [a0, b0, a1, b1] of [[-.62, -.62, .62, -.58], [-.62, .58, .62, .62], [-.62, -.58, -.58, .58], [.58, -.58, .62, .58]]) cube('neon_cloth_teal', tx + a0, .36, tz + b0, tx + a1, .4, tz + b1, 16, 16, ''); else cube('wood', tx - .55, .44, tz + .62, tx + .55, .5, tz + .9, 32, 32, ''); for (const ox of [-.3, .3]) seatsAt.push({ x: tx + ox, z: tz + (XK.neon ? .5 : .76), h: XK.neon ? .42 : .5, tx: 0, tz: 1 }); continue; }
    geo('stone', new THREE.CylinderGeometry(.55, .6, .3, 8, 1, true), new THREE.Matrix4().makeTranslation(tx, .15, tz)); geo('stone', new THREE.TorusGeometry(.57, .06, 4, 8).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(tx, .3, tz));
    // bare earth inside the ring, a little below the kerb
    { const c = new THREE.CircleGeometry(.56, 8).rotateX(-Math.PI / 2); const cu = c.attributes.uv; for (let k = 0; k < cu.count; k++) cu.setXY(k, cu.getX(k) * .3, cu.getY(k) * .3); geo('soil', c, new THREE.Matrix4().makeTranslation(tx, .24, tz)); } }
  // lamp posts around the square and along the main street
  // kerbs (town audit #11): where a paved road meets lawn, garden or open plot in a modern-age town, a stone kerb edges the carriageway
  if (XK && !XK.paper && XK.name !== 'scrap') { const RD = new Set(['street', 'main', 'road', 'lane', 'alley']), SOFT = new Set(['yard', 'yardC', 'out', 'field', 'lot', 'cliff']);
    for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { if (!RD.has(at(x, y))) continue;   // the ground's own span: the approach road runs on past the map's edge
      // a modern or 1920s street has a paved footway along each side behind its kerb (modern panels r7-r9 2026-12-31: no pavements anywhere)
      const mt = XK.name === 'modern' || XK.name === 'twenties', fw = mt && (at(x, y) === 'street' || at(x, y) === 'main' || at(x, y) === 'road' || (XK.name === 'modern' && at(x, y) === 'lane'));
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nk = at(x + dx, y + dy);
        if (mt && nk === 'square' && at(x, y) !== 'lane') { cube('stone', dx > 0 ? x + .94 : x, 0, dy > 0 ? y + .94 : y, dx < 0 ? x + .06 : x + 1, .1, dy < 0 ? y + .06 : y + 1, 32, 32, ''); continue; }   // the square kerbed off the carriageway (modern panel r10)
        if (!SOFT.has(nk) && !(fw && nk === 'bld')) continue;
        const wd = fw ? .4 : .08, x0 = dx > 0 ? x + 1 - wd : x, x1 = dx < 0 ? x + wd : x + 1, z0 = dy > 0 ? y + 1 - wd : y, z1 = dy < 0 ? y + wd : y + 1;
        if (fw) { cube('flags', dx ? x0 : x, 0, dy ? z0 : y, dx ? x1 : x + 1, .07, dy ? z1 : y + 1, 32, 32, ''); const kx0 = dx > 0 ? x0 : dx < 0 ? x1 - .05 : x, kx1 = dx > 0 ? x0 + .05 : dx < 0 ? x1 : x + 1, kz0 = dy > 0 ? z0 : dy < 0 ? z1 - .05 : y, kz1 = dy > 0 ? z0 + .05 : dy < 0 ? z1 : y + 1; cube('stone', kx0, 0, kz0, kx1, .1, kz1, 32, 32, ''); }
        else cube('stone', dx ? x0 : x, 0, dy ? z0 : y, dx ? x1 : x + 1, .1, dy ? z1 : y + 1, 32, 32, ''); } } }
  const lamp = (x, z) => { if (XK?.doorLit) return; if (XK && XK.roof !== 'pitch' && !XK.gaslamp) { group(() => { cube('iron', x - .05, 0, z - .05, x + .05, 2.9, z + .05, 16, 16, ''); cube('iron', x - .1, 0, z - .1, x + .1, .3, z + .1, 16, 16, '');
      cube('iron', x - .04, 2.82, z - .5, x + .04, 2.9, z + .04, 16, 16, ''); cube('lamp', x - .1, 2.74, z - .62, x + .1, 2.84, z - .32, 16, 16, ''); if (XK.neon) cube('neon_cloth_teal', x - .055, 1.2, z - .055, x + .055, 2.2, z + .055, 16, 16, ''); });
    addLight(x, 2.6, z - .45, day ? 0 : 4.2, 7.5, XK.lampC ?? 0xfff0d8, 2); solids.push([x - .1, z - .1, x + .1, z + .1]); return; }
    if (XK && !XK.gaslamp) { group(() => { cube('beam', x - .06, 0, z - .06, x + .06, 2.5, z + .06, 16, 16, ''); cube('beam', x - .05, 2.38, z - .45, x + .05, 2.46, z + .06, 16, 16, '');   // a timber post and arm with a red paper lantern
        cube('lamp', x - .14, 1.84, z - .58, x + .14, 2.28, z - .3, 16, 16, ''); cube('beam', x - .1, 2.28, z - .54, x + .1, 2.34, z - .34, 16, 16, ''); cube('beam', x - .1, 1.78, z - .54, x + .1, 1.84, z - .34, 16, 16, ''); });
      addLight(x, 2.0, z - .44, day ? 0 : 4.2, 7.5, XK.lampC ?? 0xff6a40, 2); solids.push([x - .08, z - .08, x + .08, z + .08]); return; }
    // the medieval town (fantasy panel r3 2026-12-31: a post lantern is a 19th-century fitting): a fire basket on an iron stand, and none on a village green
    if (!XK || XK.doorLit) { return;   // (fantasy panel r7 2026-12-31: the fire baskets still read as street lamps from above; a medieval street is lit by door lanterns only)
       group(() => { for (const [a, b] of [[-1, -1], [1, -1], [0, 1]]) { const m = new THREE.Matrix4().makeRotationX(b * .12).premultiply(new THREE.Matrix4().makeRotationZ(-a * .12)).setPosition(x + a * .1, .55, z + b * .1); geo('iron', new THREE.CylinderGeometry(.018, .022, 1.1, 5), m); }
        geo('iron', new THREE.CylinderGeometry(.2, .1, .18, 8, 1, true), new THREE.Matrix4().makeTranslation(x, 1.16, z)); geo('lamp', new THREE.CylinderGeometry(.16, .1, .12, 8), new THREE.Matrix4().makeTranslation(x, 1.18, z)); });
      addLight(x, 1.5, z, day ? 0 : 4.2, 7.5, 0xffa050, 2); solids.push([x - .15, z - .15, x + .15, z + .15]); return; }
    group(() => { cube('iron', x - .05, 0, z - .05, x + .05, 2.3, z + .05, 16, 16, ''); cube('iron', x - .12, 0, z - .12, x + .12, .18, z + .12, 16, 16, '');
    cube('lamp', x - .13, 2.0, z - .13, x + .13, 2.38, z + .13, 16, 16, ''); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cube('iron', x + a * .14 - .025, 1.98, z + b * .14 - .025, x + a * .14 + .025, 2.4, z + b * .14 + .025, 16, 16, '');
    cube('iron', x - .18, 1.94, z - .18, x + .18, 2.0, z + .18, 16, 16, ''); cube('iron', x - .19, 2.38, z - .19, x + .19, 2.46, z + .19, 16, 16, ''); geo('iron', new THREE.ConeGeometry(.14, .2, 4).rotateY(Math.PI / 4), new THREE.Matrix4().makeTranslation(x, 2.56, z)); });
    addLight(x, 2.2, z, day ? 0 : 4.2, 7.5, LC, 2); solids.push([x - .12, z - .12, x + .12, z + .12]); };
  const clearAt = (x, z, rr) => WALKK.has(at(Math.floor(x), Math.floor(z))) && !awn.has(I(Math.floor(x), Math.floor(z))) && !solids.some((b) => x + rr > b[0] && x - rr < b[2] && z + rr > b[1] && z - rr < b[3]) && !P.gates.some((G) => Math.hypot(x - G.cx, z - G.cy) < 4.5) && Math.hypot(x - P.start[0] - .5, z - P.start[1] - .5) > 2;
  if (sq) for (const [x, z] of [[sq.x0 + 1.2, sq.y1 - .5], [sq.x1 - 1.2, sq.y1 - .6], [fx - 3, fz - 2.5], [sq.x1 - 1.2, sq.y0 + 1.5], [sq.x0 + 1.2, sq.y0 + 1.5]]) if (at(Math.floor(x), Math.floor(z)) === 'square' && clearAt(x, z, .6) && !inGh(x, z, 1)) lamp(x, z);
  // the middle of the square's own ground nearest the market
  const midSq = [0, 0]; { let held = 0; if (S.feast || S.fair || S.statue) for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'square' && Math.hypot(x - P.mx - 1, y - P.ey) < 12) { midSq[0] += x + .5; midSq[1] += y + .5; held++; }
    if (held) { midSq[0] /= held; midSq[1] /= held; } }
  // a statue to the party, where it did the town great good (world/legend.ts): on open ground as near the middle as it fits
  if (S.statue) { let best = null; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const d = Math.hypot(x + .5 - midSq[0], y + .5 - midSq[1]);
      if (at(x, y) === 'square' && (!best || d < best[2]) && clearAt(x + .5, y + .5, .9) && !inGh(x + .5, y + .5, 1) && !nearDoor(x + .5, y + .5, 2.2)) best = [x + .5, y + .5, d]; }
    if (best) place('statue', best[0], best[1], 0, 1.15); }
  // the ways down to what lies under the town (shared world/below.ts): the town's plan says where they are (gen2/below.js);
  // each stands on the nearest ground of a street clear of doors, stalls and carts
  const waysDown = [];
  if (S.below) { const RD = new Set(['street', 'main', 'road', 'lane', 'alley', 'square']), win = P.win || spec.win || [0, 0], T = townOf(g2spec()), cell = win[1] * T.maps[0] + win[0];
    (streetsBelow(T)?.ways || []).forEach((way, index) => { if (way.c !== cell) return; let best = null;
      for (let y = Math.max(2, Math.floor(way.ty) - 9); y < Math.min(MH - 2, way.ty + 9); y++) for (let x = Math.max(2, Math.floor(way.tx) - 9); x < Math.min(MW - 2, way.tx + 9); x++) { if (!RD.has(at(x, y))) continue; const px = x + .5, pz = y + .5, d = Math.hypot(px - way.tx, pz - way.ty);
        if ((best && d >= best[2]) || !clearAt(px, pz, .6) || inGh(px, pz, .8) || nearDoor(px, pz, 1.5) || stallSpots.some(([a, b]) => Math.hypot(a - px, b - pz) < 2)) continue; best = [px, pz, d]; }
      if (best) waysDown.push([best[0], best[1], index]); });
    for (const way of waysDown) { const [x, z] = way;
      // (lib/dungeon3d/underground: the same tunnels' own metalwork; the light in a grate and the steps of a trap by turns)
      const name = { manhole: 'manhole', well: 'old_well', hatch: 'service_hatch' }[S.below] || (waysDown.indexOf(way) % 3 === 2 ? 'cellar_trap' : 'street_grate'), g = buildPiece(name, { set: 'dungeon_sewer', setting: opts.townKit || opts.kit, state: name === 'street_grate' ? (day ? 'plain' : 'lit') : name === 'cellar_trap' ? 'open' : undefined, seed: 1 + way[2] });
      if (name === 'old_well') { g.scale.setScalar(.8); solids.push([x - .55, z - .5, x + .55, z + .5]); } g.position.set(x, (Bk.lift ?? hAt(x, z)) + .004, z); g.traverse((o) => { if (o.isMesh) o.receiveShadow = true; }); scene.add(g);
      if (!day) for (const [lx, ly, lz, pw, dist, c] of g.userData.lights) addLight(x + lx, ly, z + lz, pw, dist, c, 1); } }
  // a feast day (the calendar, 2026-12-25): poles about the middle of the square, strings of flags and lanterns between them
  if (S.feast || S.fair) { const CL = ['cloth_red', 'cloth_ochre', 'cloth_teal', 'cloth_green', 'cloth_linen'], poles = [];
    for (let R = 3; R <= 9 && poles.length < 8; R += 1.5) for (let k = 0; k < 10 && poles.length < 8; k++) { const a = k * Math.PI / 5 + R, x = midSq[0] + Math.cos(a) * R, z = midSq[1] + Math.sin(a) * R;
      if (at(Math.floor(x), Math.floor(z)) !== 'square' || !clearAt(x, z, .35) || inGh(x, z, .6) || nearDoor(x, z, 1.2) || poles.some(([b, c]) => Math.hypot(b - x, c - z) < 2.4)) continue;
      group(() => { cube('beam', x - .05, 0, z - .05, x + .05, 3.1, z + .05, 16, 16, ''); for (let i = 0; i < 6; i++) cube(CL[poles.length % 5], x - .06, .3 + i * .5, z - .06, x + .06, .5 + i * .5, z + .06, 16, 16, ''); geo(CL[(poles.length + 1) % 5], new THREE.SphereGeometry(.12, 8, 6), new THREE.Matrix4().makeTranslation(x, 3.2, z)); });
      solids.push([x - .1, z - .1, x + .1, z + .1]); poles.push([x, z]); }
    const strung = new Set();
    poles.forEach(([x, z], i) => { for (const j of poles.map((p, n) => [Math.hypot(p[0] - x, p[1] - z), n]).filter(([d, n]) => n !== i && d < 7).sort((a, b) => a[0] - b[0]).slice(0, 2).map((p) => p[1])) {
      const id = i < j ? i + ':' + j : j + ':' + i; if (strung.has(id)) continue; strung.add(id);
      const [x1, z1] = poles[j], L = Math.hypot(x1 - x, z1 - z), n = Math.max(4, Math.round(L / .36)), ux = (x1 - x) / L, uz = (z1 - z) / L, hang = (t) => 3 - Math.sin(t * Math.PI) * L * .11;
      for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, y0 = hang(t0), y1 = hang(t1), ax = x + (x1 - x) * t0, az = z + (z1 - z) * t0, bx = x + (x1 - x) * t1, bz = z + (z1 - z) * t1;
        quad('dark', V(ax, y0 - .02, az), V(bx, y1 - .02, bz), V(bx, y1, bz), V(ax, y0, az)); quad('dark', V(bx, y1 - .02, bz), V(ax, y0 - .02, az), V(ax, y0, az), V(bx, y1, bz));
        const c = CL[(k + i) % 5], mx = (ax + bx) / 2, mz = (az + bz) / 2, my = (y0 + y1) / 2, w = .12;
        if (k % 5 === 2) { cube('lamp', mx - .07, my - .24, mz - .07, mx + .07, my - .04, mz + .07, 16, 16, ''); continue; }
        // a pennant, seen from both sides
        const p = [V(mx - ux * w, my, mz - uz * w), V(mx + ux * w, my, mz + uz * w), V(mx + ux * .01, my - .28, mz + uz * .01), V(mx - ux * .01, my - .28, mz - uz * .01)];
        quad(c, p[3], p[2], p[1], p[0], 32, 32); quad(c, p[2], p[3], p[0], p[1], 32, 32); }
      if (!day && strung.size % 2) addLight((x + x1) / 2, 2.4, (z + z1) / 2, 2.6, 6, LC, 1); } }); }
  // a harvest fair that never packs up (spec.fair): straw men, turnip lanterns, stooks and crates of fruit about the square
  if (S.fair) { const put = [], WHAT = ['straw_man', 'turnip_lantern', 'stook', 'turnip_lantern', 'apple_crate', 'straw_man', 'turnip_lantern', 'pear_basket'];
    for (let k = 0; k < 240 && put.length < 22; k++) { const a = k * 2.39996, R = 2.2 + Math.sqrt(k / 240) * 11, x = midSq[0] + Math.cos(a) * R, z = midSq[1] + Math.sin(a) * R; if (at(Math.floor(x), Math.floor(z)) !== 'square' || !clearAt(x, z, .5) || inGh(x, z, .8) || nearDoor(x, z, 1.5) || stallSpots.some(([b, c]) => Math.hypot(b - x, c - z) < 1.8) || put.some(([b, c]) => Math.hypot(b - x, c - z) < 2.1)) continue;
      const name = WHAT[put.length % WHAT.length], g = worded(name, k); g.position.set(x, hAt(x, z), z); g.rotation.y = (k % 5 - 2) * .3; g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(g); put.push([x, z]); solids.push([x - .22, z - .2, x + .22, z + .2]); if (!day && name === 'turnip_lantern') addLight(x + .16, 1.32, z + .1, 3.4, 6, 0xffa850, 1); } }
  const notWalk = (x, y) => !WALKK.has(at(x, y)) || at(x, y) === 'yard';
  if (P.rank >= 1) for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y);
    if (!XK || XK.doorLit) continue;   // fantasy panel r4 2026-12-31: no free-standing lights along medieval streets, only fire baskets on the square
    if (Math.hypot(x - (P.mx ?? MW / 2), y - (P.ey ?? MH / 2)) > ((P.rank | 0) === 0 ? 11 : 20) && !/^(cyber|space)$/.test(XK?.name || '')) continue;
    { let hs = 0; for (let dy = -3; dy <= 3 && !hs; dy++) for (let dx = -3; dx <= 3; dx++) { const q = at(x + dx, y + dy); if (q === 'lot' || q === 'bld' || q === 'square') { hs = 1; break; } } if (!hs && !/^(cyber|space)$/.test(XK?.name || '')) continue; }   // and never past the last house on a street (1920s panel 5 2027-01-01: lamps standing in the fields by the church)
    // lamps stop where the houses stop (1920s rewrite panel 4 2027-01-01: lines of lamps across the meadows)
    if ((k === 'main' || k === 'quay') && notWalk(x - 1, y) && y % 6 === (P.seed % 6) && clearAt(x + .15, y + .5, .4)) lamp(x + .15, y + .5);
    else if (k === 'street' && notWalk(x, y - 1) && (x + y * 3 + P.seed) % 8 === 0 && clearAt(x + .5, y + .2, .4)) lamp(x + .5, y + .2); }
  // trees: in the churchyard, a couple on the square, and in the larger yards
  const treeCells = [], treeObjs = [];
  // gen2: no trees on a castle ward or a market place, and none in front of any door (objects never block a way in)
  const g2Doors = P.BLDS ? P.BLDS.flatMap((b) => b.doors.filter((d) => !d.water)) : [], g2Kind = P.gen2 ? Object.fromEntries(P.gen2.buildings.map((b) => [b.id, b.apron])) : {}; const g2Host = P.gen2 ? Object.fromEntries(P.gen2.buildings.filter((b) => b.host != null).map((b) => [b.id, b.host])) : {};
  const g2NoTree = (x, y) => !!P.gen2 && ((P.apr[I(x, y)] >= 0 && ['ward', 'market', 'tenter', 'close', 'burial'].includes(g2Kind[P.apr[I(x, y)]])) || g2Doors.some((d) => Math.max(Math.abs(d.x - x), Math.abs(d.y - y)) <= 2));
  yield;
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y);
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => at(x + dx, y + dy) === k);
    // a gen2 green inside the town is an orchard close: fruit trees in rows three cells apart, the grass between them open
    if (P.park && P.park(x, y)) { if (r() < .1) treeCells.push([x, y]); }   // a park: shade trees here and there on the lawn
    else if (P.green && P.green(x, y)) { if (x % 3 === 1 && y % 3 === 1 && r() < .85 && !g2NoTree(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => P.green(x + dx, y + dy))) treeCells.push([x, y, 1]); }
    // open garden ground behind the houses, out of reach of any of them, is an orchard in rows (1920s panel r9 2026-12-31: empty walled lawns at the map edges)
    else if (k === 'yard' && (!XK || XK.name === 'twenties' || XK.name === 'modern') && x % 3 === 1 && y % 3 === 1 && nb && !g2NoTree(x, y) && (() => { for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const i2 = I(x + dx, y + dy); if (x + dx >= 0 && y + dy >= 0 && x + dx < MW && y + dy < MH && lotId[i2] >= 0 && !dropLot.has(lotId[i2])) return false; } return true; })()) treeCells.push([x, y, 1]);
    else if ((k === 'yard' || k === 'yardC') && nb && r() < (k === 'yardC' ? .14 : .22) * (XK?.name === 'space' ? .2 : XK?.neon ? .08 : XK?.name === 'western' ? .25 : 1) && !g2NoTree(x, y)) treeCells.push([x, y]);
    if (k === 'out' && XK?.name !== 'space' && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].every(([dx, dy]) => at(x + dx, y + dy) === 'out' || at(x + dx, y + dy) === 'field') && r() < (XK?.name === 'cyber' ? 0 : XK?.name === 'western' ? .015 : .07)) treeCells.push([x, y]); }
  for (const [x, y, orch] of treeCells) { if (XK?.name === 'space') break;   // (space panel r7 2026-12-31: a lone hydroponic column on bare plating reads as a stray tank)
    if (treeCells.some(([a, b]) => (a !== x || b !== y) && Math.abs(a - x) + Math.abs(b - y) < 2 && a * 100 + b < x * 100 + y)) continue;
    const t = place('tree', x + .5, y + .5, r() * 6, orch ? .58 + r() * .14 : .85 + r() * .3, true, x * 7 + y); if (t) treeObjs.push([x, y, t]); }
  // the open ground round a cyber or space settlement is not bare (cyber panels r8-r9, space panel r9 2026-12-31: villages sat in open dirt or bare plating):
  // in the stacks, container stacks, tin shacks under a sign and knots of parked cars; on a colony, cargo pods, solar arrays and small storage domes; a clear cell between each
  if (XK && (XK.neon || XK.name === 'space')) { const rf = rngOf(seed * 61 + 29), OPEN = new Set(XK.neon ? ['out', 'field', 'yardC'] : ['out', 'yardC']), PAINT = ['boat_r', 'boat_b', 'boat_g', 'boat_w', 'iron'];
    const freeB = (x, y) => { for (let j = -1; j <= 3; j++) for (let i = -1; i <= 3; i++) { const k = at(x + i, y + j); if (!OPEN.has(k)) return false; } return !solids.some((q) => q[0] < x + 3 && q[2] > x && q[1] < y + 3 && q[3] > y) && !nearDoor(x + 1.5, y + 1.5, 2.5) && Math.hypot(x + 1.5 - P.start[0], y + 1.5 - P.start[1]) > 4 && !P.gates.some((G) => Math.hypot(x + 1.5 - G.cx, y + 1.5 - G.cy) < 5); };
    const cont = (x0, z0, along, y0, k) => { const lx = along ? 2 : .8, lz = along ? .8 : 2; cube(k, x0, y0, z0, x0 + lx, y0 + .85, z0 + lz, 32, 32, 'b'); for (let t = .25; t < 2; t += .35) { if (along) { cube('dark', x0 + t, y0 + .05, z0 - .01, x0 + t + .03, y0 + .8, z0 + .01, 16, 16, ''); cube('dark', x0 + t, y0 + .05, z0 + lz - .01, x0 + t + .03, y0 + .8, z0 + lz + .01, 16, 16, ''); } else { cube('dark', x0 - .01, y0 + .05, z0 + t, x0 + .01, y0 + .8, z0 + t + .03, 16, 16, ''); cube('dark', x0 + lx - .01, y0 + .05, z0 + t, x0 + lx + .01, y0 + .8, z0 + t + .03, 16, 16, ''); } } };
    /* cyber yards stand by a way, fewer in a village, off the 3-cell grid (cyber panel r24 2026-12-31: a regular grid of thirty containers on bare dirt, linked to nothing) */
    const WAYS = new Set(['street', 'lane', 'alley', 'main', 'road', 'square']), byWay = (x, y) => { for (let j = -2; j <= 4; j++) for (let i = -2; i <= 4; i++) if (WAYS.has(at(x + i, y + j))) return true; return false; }, cap = (P.rank | 0) === 0 ? (XK.neon ? 12 : 9) : 34;   /* a colony's pods and arrays stand by its ways too (space rewrite panel 1 2027-01-01: loose on the regolith) */
    let made = 0; for (let y = 2; y < MH - 5; y += 3) for (let x = 2; x < MW - 5; x += 3) { if (made > cap || rf() > .7 || !freeB(x, y) || !byWay(x, y)) continue; const pick = rf(), along = rf() < .5, jx = XK.neon ? (rf() - .5) * .8 : 0, jz = XK.neon ? (rf() - .5) * .8 : 0, x0 = x + .5 + jx, z0 = y + .5 + jz;
      if (XK.neon) {
        if (pick < .4) { cont(x0, z0, along, 0, PAINT[Math.floor(rf() * 5)]); if (rf() < .6) cont(x0 + (along ? .1 : 0), z0 + (along ? 0 : .1), along, .85, PAINT[Math.floor(rf() * 5)]); if (rf() < .5) cont(x0 + (along ? 0 : 1), z0 + (along ? 1 : 0), along, 0, PAINT[Math.floor(rf() * 5)]); }   // a container stack
        else if (pick < .75) { cube('iron', x0, 0, z0, x0 + 1.6, 1.25, z0 + 1.3, 32, 32, 'b'); cube('roof_flat', x0 - .12, 1.25, z0 - .12, x0 + 1.72, 1.32, z0 + 1.42, 32, 32, ''); cube('dark', x0 + .5, 0, z0 + 1.3, x0 + .95, .95, z0 + 1.32, 16, 16, '');   // a tin shack, its door, a sign over it
          const nk = ['neon_cloth_teal', 'neon_cloth_red', 'neon_cloth_ochre'][Math.floor(rf() * 3)]; cube(Mt[nk] ? nk : 'lamp', x0 + .25, 1.36, z0 + 1.3, x0 + 1.35, 1.62, z0 + 1.36, 16, 16, ''); addLight(x0 + .8, 1.5, z0 + 1.6, day ? 0 : 2, 4, LC, 1); }
        else { cube('path', x0 - .15, .005, z0 - .15, x0 + 1.75, .035, z0 + 2.75, 32, 32, ''); for (let k = 0; k < 2 + Math.floor(rf() * 2); k++) place('vehicle', x0 + .8, z0 + .3 + k * .9, 0, 1, false, x * 13 + y + k); }   // a knot of parked cars, on a gravel hardstanding (cyber panel r4 2027-01-01: cars in rows on bare dirt)
        solids.push([x0 - .1, z0 - .1, x0 + 2.1, z0 + 2.1]); made++; }
      else {
        if (pick < .4) { cont(x0, z0, along, 0, ['plaster_white', 'boat_w', 'iron'][Math.floor(rf() * 3)]); cube('cloth_ochre', x0 + (along ? 0 : .3), .85, z0 + (along ? .3 : 0), x0 + (along ? 2 : .5), .87, z0 + (along ? .5 : 2), 16, 16, ''); if (rf() < .5) cont(x0 + (along ? 0 : 1), z0 + (along ? 1 : 0), along, 0, 'plaster_white'); }   // cargo pods with a hazard stripe
        else if (pick < .75) { for (let k = 0; k < 3; k++) { const ax = x0 + k * .7; cube('iron', ax + .25, 0, z0 + .7, ax + .31, .5, z0 + .76, 16, 16, ''); cube(Mt.solar ? 'solar' : 'glass', ax, .5, z0 + .2, ax + .6, .54, z0 + 1.6, 16, 16, ''); } }   // a solar array on legs
        else { /* a storage dome on its own pad, with a hazard ring and a pipe on trestles to the nearest way (space panel r16 2026-12-31: lone spheres on bare regolith) */
          const gy = 0; cube('roof_flat', x0 - .05, gy - .1, z0 - .05, x0 + 2.05, gy + .08, z0 + 2.05, 32, 32, ''); for (const [a0, b0, a1, b1] of [[x0 - .05, z0 - .05, x0 + 2.05, z0 + .05], [x0 - .05, z0 + 1.95, x0 + 2.05, z0 + 2.05], [x0 - .05, z0 - .05, x0 + .05, z0 + 2.05], [x0 + 1.95, z0 - .05, x0 + 2.05, z0 + 2.05]]) cube('cloth_ochre', a0, gy + .08, b0, a1, gy + .1, b1, 16, 16, '');
          geo('plaster_white', new THREE.SphereGeometry(.85, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.Matrix4().makeTranslation(x0 + 1, gy + .08, z0 + 1)); cube('iron', x0 + .85, gy + .08, z0 + 1.8, x0 + 1.15, gy + .68, z0 + 1.88, 16, 16, '');
          let wb = null, wd = 1e9; for (let j = -7; j <= 9; j++) for (let i = -7; i <= 9; i++) { const kk = at(x + i, y + j); if (!kk || !/^(main|street|lane|alley|road|square)$/.test(kk)) continue; const d = Math.hypot(i - 1, j - 1); if (d < wd) { wd = d; wb = [x + i + .5, y + j + .5]; } }
          if (wb) { const sx = x0 + 1, sz = z0 + 1, ex = wb[0], ez = wb[1], seg = (ax, az, bx2, bz2) => { const L = Math.hypot(bx2 - ax, bz2 - az); if (L < .2) return; for (let t = 0; t <= L; t += 1.2) { const px = ax + (bx2 - ax) * t / L, pz = az + (bz2 - az) * t / L, py = 0; cube('iron', px - .03, py, pz - .03, px + .03, py + .3, pz + .03, 16, 16, ''); }
              const h0 = .3; cube('lead', Math.min(ax, bx2) - .05, h0, Math.min(az, bz2) - .05, Math.max(ax, bx2) + .05, h0 + .1, Math.max(az, bz2) + .05, 16, 16, ''); };
            seg(sx + Math.sign(ex - sx) * .9, sz, ex, sz); seg(ex, sz, ex, ez - Math.sign(ez - sz) * .5); } }
        solids.push([x0 - .1, z0 - .1, x0 + 2.1, z0 + 2.1]); made++; } } }
  // yards: woodpiles, barrels, washing lines, a well; fences along plot lines
  /* a well serves a neighbourhood, not one garden (fantasy and scrap panels r20-r22 2026-12-31: two or three well-heads to a yard) */
  const WELLS = [], wellOK = (x, y) => WELLS.every(([a, b]) => Math.hypot(a - x, b - y) > 10) && !!WELLS.push([x, y]);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'yard' && !treeCells.some(([a, b]) => a === x && b === y)) {
    const v = r();
    if (P.park && P.park(x, y)) { if (v < .035 && !solids.some((b) => b[0] < x + 1 && b[2] > x && b[1] < y + 1 && b[3] > y)) {   // a bench on the lawn, and nobody's woodpile or washing
        cube('wood', x + .1, .38, y + .3, x + .9, .44, y + .6, 32, 32, ''); cube('wood', x + .1, .5, y + .26, x + .9, .82, y + .3, 32, 32, ''); for (const px of [x + .16, x + .78]) cube('iron', px, 0, y + .28, px + .06, .5, y + .58, 16, 16, '');
        solids.push([x + .1, y + .26, x + .9, y + .6]); } continue; }
    // the later settings kept their yards tidier (1920s, modern, space panels r3 2026-12-31: loose drums and crates dotted every yard): a third as many
    const tidy = XK && XK.name !== 'eastern' && XK.name !== 'scrap' && v < .13 && ((v > .025 && v < .07) || v > .085);
    if (tidy) { /* nothing in this yard cell */ }
    /* washing, woodpiles and barrels belong to a house: none out in open grass more than two cells from one (1920s and modern panels r20-r26 2026-12-31: washing lines across an open field) */
    else if (!XK?.paper && XK?.name !== 'space' && !(() => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const k = at(x + i, y + j); if (k === 'lot' || k === 'bld' || k === 'court') return true; } return false; })()) { /* open ground */ }
    // a colony stores in racks (space panel r5): no loose drum or crate in the open; a short row of tanks only against a wall behind the cell
    else if (XK?.name === 'space') { if (v < .05 && !WALKK.has(at(x, y - 1)) && at(x, y - 1) !== 'yard') for (let k = 0; k < 3; k++) place('barrel', x + .2 + k * .3, y + .25, 0, .7); }
    /* an eastern house yard is worked ground (eastern panels r14-r16 2026-12-31: walled yards left as empty pens): vegetable beds, rows of glazed jars for pickles
       and sauce, a bamboo drying rack hung with cloth or greens, the well, a stack of firewood */
    else if (XK?.paper) { const gy = 0; if (solids.some((b) => b[0] < x + 1 && b[2] > x && b[1] < y + 1 && b[3] > y)) { /* taken */ }
      else if (v < .14) { cube('soil', x + .08, gy, y + .1, x + .92, gy + .1, y + .9, 32, 32, ''); for (let k = 0; k < 3; k++) cube(r() < .7 ? 'plant' : 'fl_g', x + .14, gy + .1, y + .18 + k * .26, x + .86, gy + .2 + r() * .08, y + .3 + k * .26, 16, 16, ''); }
      else if (v < .22) { for (let k = 0; k < 3 + Math.floor(r() * 3); k++) { const jx = x + .2 + (k % 3) * .3, jz = y + .3 + Math.floor(k / 3) * .32, h = .3 + r() * .12; geo(r() < .6 ? 'roof_terra' : 'dark', new THREE.CylinderGeometry(.09, .13, h, 10), new THREE.Matrix4().makeTranslation(jx, gy + h / 2, jz)); geo('dark', new THREE.CylinderGeometry(.1, .1, .03, 10), new THREE.Matrix4().makeTranslation(jx, gy + h + .015, jz)); } solids.push([x + .1, y + .2, x + .9, y + .8]); }
      else if (v < .27) { for (const px of [x + .12, x + .88]) cube('wood', px - .025, gy, y + .45, px + .025, gy + 1.3, y + .5, 16, 16, ''); cube('wood', x + .1, gy + 1.25, y + .45, x + .9, gy + 1.29, y + .5, 16, 16, ''); for (let k = 0; k < 3; k++) cube(r() < .5 ? 'cloth_red' : r() < .5 ? 'plant' : 'cloth_linen', x + .2 + k * .24, gy + .8, y + .46, x + .36 + k * .24, gy + 1.25, y + .49, 16, 16, ''); solids.push([x + .1, y + .4, x + .9, y + .55]); }
      else if (v < .3) { if (wellOK(x, y)) place('well', x + .5, y + .5, 0, .8); }
      else if (v < .35) place('woodpile', x + .5, y + .5, r() < .5 ? 0 : Math.PI / 2, .9); }
    else if (v < .07) { const turn = r() < .5 ? 0 : Math.PI / 2; if (!XK || XK.roof === 'pitch' || XK.roof === 'shed') place('woodpile', x + .5, y + .5, turn, .9); else place('crate_sacks', x + .5, y + .5, turn, .8); }
    else if (v < .13) place('barrel', x + .35 + r() * .3, y + .4 + r() * .2, r() * 6, .85);
    else if (v < .16) { if ((!XK || XK.roof !== 'flat') && wellOK(x, y)) place('well', x + .5, y + .5, 0, .8); }
    else if (v < .22 && at(x + 1, y) === 'yard' && (!XK || !XK.noWash)) { // washing line between two posts with cloth
      for (const px of [x + .15, x + 1.85]) cube('beam', px - .03, 0, y + .45, px + .03, 1.55, y + .51, 32, 32, '');
      cube('dark', x + .15, 1.48, y + .475, x + 1.85, 1.49, y + .485, 16, 16, '');
      for (let k = 0; k < 3; k++) { const c = pick(['cloth_linen', 'cloth_teal', 'cloth_red', 'cloth_ochre']); const cx = x + .4 + k * .5; cube(c, cx - .15, .95 + r() * .15, y + .47, cx + .15, 1.48, y + .49, 32, 32, ''); }
      solids.push([x + .1, y + .4, x + .2, y + .55], [x + 1.8, y + .4, x + 1.9, y + .55]); }
    // fences on lot lines running back through the yard
    for (const [dx, dy] of [[1, 0], [0, 1]]) { const a = lotId[I(x - dx * 0 + (dx ? 0 : 0), y)] ; }
  }
  if (XK && !XK.paper && !XK.doorLit && XK.name !== 'scrap') for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === 'yard' && ((x * 13 + y * 7) % 11 === 0) && !solids.some((b) => b[0] < x + 1 && b[2] > x && b[1] < y + 1 && b[3] > y)) {
    cube('beam', x + .45, 0, y + .45, x + .53, 1.7, y + .53, 32, 32, ''); cube('iron', x + .4, 1.7, y + .4, x + .58, 1.74, y + .58, 16, 16, ''); cube('lamp', x + .42, 1.5, y + .42, x + .56, 1.7, y + .56, 16, 16, '');
    addLight(x + .5, 1.6, y + .5, day ? 0 : 2.4, 5, XK ? LC : 0xffa850, 1); solids.push([x + .4, y + .4, x + .58, y + .58]); }
  const FK = XK?.hab || XK?.neon ? 'iron' : (XK?.name === 'scrap' || XK?.name === 'fallen') ? 'roof_terra' : 'wood', FR = XK?.hab ? 'lamp' : XK?.neon ? 'iron' : 'beam';   // fence pales and rail: steel in the hab and the stacks, sheet scraps in the wastes
  { // fences: where two yard cells belong behind different houses (nearest lot differs), a paling fence on the line between
    const owner = (x, y) => { let best = -1, bd = 9; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const id = lotId[I(x + dx, y + dy)]; if (x + dx < 0 || y + dy < 0 || x + dx >= MW || y + dy >= MH || id < 0 || dropLot.has(id)) continue;   /* a lot dropped at the map edge has no house: its ground is nobody's garden (1920s panel r9) */ const d = Math.abs(dx) + Math.abs(dy); if (d < bd) { bd = d; best = id; } } return best; };
    // a line between two gardens is fenced along its whole length or not at all, and open ground nobody's house stands near is never fenced
    // (1920s and modern panels r8-r9 2026-12-31: hedge stubs and loose fence pieces scattered over the lawns)
    const pairOn = (a, b, p) => a >= 0 && b >= 0 && a !== b && ((Math.min(a, b) * 73 + Math.max(a, b) * 151) % 97) / 97 < p, ownL = (x, y) => owner(x, y);
    // every run is collected first and only runs joined into a line of three or more pieces that reaches a house plot are built
    // (1920s and modern panels r12 2026-12-31: L and zigzag hedge and fence stubs standing on open lawn, enclosing nothing)
    const SEG = [], segAdd = (x0, z0, x1, z1, fn) => SEG.push([Math.round(x0), Math.round(z0), Math.round(x1), Math.round(z1), fn]);
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (at(x, y) === 'yard' && !(P.park && P.park(x, y))) {
      if (XK?.name === 'cyber' || (XK?.name === 'scrap' || XK?.name === 'fallen')) { // cyber panel 2026-12-31: no back gardens, service courts behind blank concrete; scrap: yards fenced in sheet
        const cy = XK.name === 'cyber', LANE = new Set(['lane', 'alley', 'street', 'main', 'road']), h = cy ? 1.7 : 1.35;
        const wall0 = (x0, z0, x1, z1) => { cube(cy ? 'ashlar_dark' : 'roof_terra', x0, 0, z0, x1, h, z1, 32, 32, ''); if (cy) cube('iron', x0 - .02, h, z0 - .02, x1 + .02, h + .06, z1 + .02, 16, 16, ''); solids.push([x0, z0, x1, z1]); }, wall = (a, b, c, d) => segAdd(a, b, c, d, () => wall0(a, b, c, d));
        // (scrap panels r8-r9 2026-12-31: nested fenced dirt yards): in the wastes half the lines between yards stay open, and open ground nobody's house is near is not fenced
        if (at(x + 1, y) === 'yard' && pairOn(ownL(x, y), ownL(x + 1, y), cy ? 1 : .5)) wall(x + .94, y, x + 1.06, y + 1);
        if (at(x, y + 1) === 'yard' && pairOn(ownL(x, y), ownL(x, y + 1), cy ? 1 : .5)) wall(x, y + .94, x + 1, y + 1.06);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (LANE.has(at(x + dx, y + dy)) && ownL(x, y) >= 0 && (x * 3 + y * 5) % (cy ? 7 : 5) !== 0) wall(dx > 0 ? x + .88 : x, dy > 0 ? y + .88 : y, dx < 0 ? x + .12 : x + 1, dy < 0 ? y + .12 : y + 1);
        continue; }
      if (XK?.name === 'twenties') { // 1920s panel 2026-12-31: a terrace's yard is walled in brick, a coping on top, gates onto the back alley
        // (1920s panel r8 2026-12-31: a village walled every garden in brick and read as a maze): a village's gardens are hedged, its lane fronts only in places
        const vil = (P.rank | 0) === 0, LANE = new Set(['lane', 'alley', 'street']), wall0 = (x0, z0, x1, z1) => { if (vil) { cube('fl_g', x0 - .05, 0, z0 - .05, x1 + .05, .85, z1 + .05, 32, 32, ''); solids.push([x0, z0, x1, z1]); return; } cube('brick', x0, 0, z0, x1, 1.2, z1, 32, 32, ''); cube('stone', x0 - .03, 1.2, z0 - .03, x1 + .03, 1.27, z1 + .03, 32, 32, ''); solids.push([x0, z0, x1, z1]); }, wall = (a, b, c, d) => segAdd(a, b, c, d, () => wall0(a, b, c, d));
        if (at(x + 1, y) === 'yard' && pairOn(ownL(x, y), ownL(x + 1, y), vil ? .85 : 1)) wall(x + .93, y, x + 1.07, y + 1);
        if (at(x, y + 1) === 'yard' && pairOn(ownL(x, y), ownL(x, y + 1), vil ? .85 : 1)) wall(x, y + .93, x + 1, y + 1.07);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (LANE.has(at(x + dx, y + dy)) && ownL(x, y) >= 0 && (x * 3 + y * 5) % 6 !== 0) wall(dx > 0 ? x + .88 : x, dy > 0 ? y + .88 : y, dx < 0 ? x + .12 : x + 1, dy < 0 ? y + .12 : y + 1);
        continue; }
      if (XK?.fence === 'bamboo') { // Samurai Japan (polish r2 2027-01-01: walled Chinese courts): gardens behind low open bamboo fences (yotsume-gaki), posts and three rails, a gap for the gate
        const LANE = new Set(['street', 'main', 'lane', 'alley', 'road']), fence0 = (x0, z0, x1, z1) => { const along = x1 - x0 > z1 - z0, len = along ? x1 - x0 : z1 - z0;
          for (let t = 0; t <= len + .01; t += .5) { const px = along ? x0 + t : (x0 + x1) / 2, pz = along ? (z0 + z1) / 2 : z0 + t; cube('bamboo', px - .03, 0, pz - .03, px + .03, 1, pz + .03, 16, 16, ''); }
          for (const h of [.3, .6, .9]) cube('bamboo', along ? x0 : (x0 + x1) / 2 - .02, h, along ? (z0 + z1) / 2 - .02 : z0, along ? x1 : (x0 + x1) / 2 + .02, h + .04, along ? (z0 + z1) / 2 + .02 : z1, 16, 16, ''); solids.push([x0, z0, x1, z1]); },
          fence = (a, b, c, d) => segAdd(a, b, c, d, () => fence0(a, b, c, d));
        if (at(x + 1, y) === 'yard' && pairOn(ownL(x, y), ownL(x + 1, y), .7)) fence(x + .97, y, x + 1.03, y + 1);
        if (at(x, y + 1) === 'yard' && pairOn(ownL(x, y), ownL(x, y + 1), .7)) fence(x, y + .97, x + 1, y + 1.03);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (LANE.has(at(x + dx, y + dy)) && ownL(x, y) >= 0 && (x * 3 + y * 5) % 4 !== 0) fence(dx > 0 ? x + .94 : x, dy > 0 ? y + .94 : y, dx < 0 ? x + .06 : x + 1, dy < 0 ? y + .06 : y + 1);
        continue; }
      if (XK?.paper) { // eastern (panel 2026-12-31): yards are courts behind blank walls, lime plaster under a tiled coping, not paling fences;
        // walls on the lines between houses' courts and along the lanes, a gap every few cells for a court gate
        const LANE = new Set(['street', 'main', 'lane', 'alley', 'road']), wall = (x0, z0, x1, z1) => { cube('plaster_cream', x0, 0, z0, x1, 1.75, z1, 32, 32, ''); cube('roof_slate', x0 - .06, 1.75, z0 - .06, x1 + .06, 1.9, z1 + .06, 32, 32, ''); solids.push([x0, z0, x1, z1]); };
        if (at(x + 1, y) === 'yard' && owner(x, y) !== owner(x + 1, y)) wall(x + .93, y, x + 1.07, y + 1);
        if (at(x, y + 1) === 'yard' && owner(x, y) !== owner(x, y + 1)) wall(x, y + .93, x + 1, y + 1.07);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (LANE.has(at(x + dx, y + dy)) && (x * 3 + y * 5) % 7 !== 0) wall(dx > 0 ? x + .86 : dx < 0 ? x : x, dy > 0 ? y + .86 : dy < 0 ? y : y, dx > 0 ? x + 1 : dx < 0 ? x + .14 : x + 1, dy > 0 ? y + 1 : dy < 0 ? y + .14 : y + 1);
        continue; }
      if (at(x + 1, y) === 'yard' && pairOn(ownL(x, y), ownL(x + 1, y), .7)) segAdd(x + 1, y, x + 1, y + 1, () => { for (let k = 0; k < 4; k++) cube(FK, x + .97, 0, y + k * .25 + .03, x + 1.03, .7 + (k % 2) * .06, y + k * .25 + .2, 32, 32, ''); cube(FR, x + .96, .45, y, x + 1.04, .52, y + 1, 32, 32, ''); solids.push([x + .92, y, x + 1.08, y + 1]); });
      if (at(x, y + 1) === 'yard' && pairOn(ownL(x, y), ownL(x, y + 1), .7)) segAdd(x, y + 1, x + 1, y + 1, () => { for (let k = 0; k < 4; k++) cube(FK, x + k * .25 + .03, 0, y + .97, x + k * .25 + .2, .7 + (k % 2) * .06, y + 1.03, 32, 32, ''); cube(FR, x, .45, y + .96, x + 1, .52, y + 1.04, 32, 32, ''); solids.push([x, y + .92, x + 1, y + 1.08]); });
    }
    { const par = new Map(), fd = (k) => { while (par.has(k) && par.get(k) !== k) k = par.get(k); return k; }, key = (x, y) => x * 1000 + y;
      for (const [a, b, c, d] of SEG) { const p = key(a, b), q = key(c, d); if (!par.has(p)) par.set(p, p); if (!par.has(q)) par.set(q, q); const rp = fd(p), rq = fd(q); if (rp !== rq) par.set(rp, rq); }
      const n = new Map(), touch = new Map(), nearHouse = (x, y) => [[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([dx, dy]) => { const k = at(x + dx, y + dy); return k === 'lot' || k === 'bld'; });
      for (const [a, b, c, d] of SEG) { const r0 = fd(key(a, b)); n.set(r0, (n.get(r0) || 0) + 1); if (nearHouse(a, b) || nearHouse(c, d)) touch.set(r0, true); }
      // a hedge or wall never ends loose on open ground: dangling ends are cut back until every end meets a house, a lane or another run
      // (1920s rewrite panels 1-4, modern panels 1-2 2027-01-01: hedges and walls that stop in the middle of the grass)
      const OPEN0 = new Set(['yard', 'out', 'green', 'field', 'grass', 'lot']), anch = (x, y) => [[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([dx, dy]) => { const k = at(x + dx, y + dy); return k && !OPEN0.has(k); });
      const live = SEG.map(() => true), deg = new Map(), dk = (x, y) => x * 1000 + y; for (const [a, b, c, d] of SEG) for (const k of [dk(a, b), dk(c, d)]) deg.set(k, (deg.get(k) || 0) + 1);
      for (let pass = 0, cut = 1; cut && pass < 60; pass++) { cut = 0; SEG.forEach(([a, b, c, d], i) => { if (!live[i]) return; for (const [x, y] of [[a, b], [c, d]]) if (deg.get(dk(x, y)) === 1 && !anch(x, y)) { live[i] = false; deg.set(dk(a, b), deg.get(dk(a, b)) - 1); deg.set(dk(c, d), deg.get(dk(c, d)) - 1); cut = 1; return; } }); }
      SEG.forEach(([a, b, , , fn], i) => { const r0 = fd(key(a, b)); if (live[i] && (n.get(r0) || 0) >= 3 && touch.get(r0)) fn(); }); }
    // an eastern court is lived in (eastern panels r8-r9 2026-12-31: the walled yards read as empty pens): at its middle a tree, a pair of glazed water vats,
    // or a well under a small frame, potted plants by the walls
    if (XK?.paper) { const cells = new Map(); for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (at(x, y) === 'yard') { const o = ownL(x, y); if (o < 0) continue; if (!cells.has(o)) cells.set(o, []); cells.get(o).push([x, y]); }
      for (const [o, cs] of cells) { if (cs.length < 4) continue; const mx = cs.reduce((a, c) => a + c[0], 0) / cs.length, my = cs.reduce((a, c) => a + c[1], 0) / cs.length; const [x, y] = cs.reduce((a, c) => Math.hypot(c[0] - mx, c[1] - my) < Math.hypot(a[0] - mx, a[1] - my) ? c : a, cs[0]);
        const cx = x + .5, cz = y + .5; if (solids.some((q) => cx + .45 > q[0] && cx - .45 < q[2] && cz + .45 > q[1] && cz - .45 < q[3]) || nearDoor(cx, cz, 1.1)) continue; const f = o % 3;
        if (f === 0) place('tree', cx, cz, o, .7, true, o * 11);
        else if (f === 1) { for (const dx of [-.22, .22]) { geo('dark', new THREE.CylinderGeometry(.2, .16, .45, 10), new THREE.Matrix4().makeTranslation(cx + dx, .23, cz)); geo('water', new THREE.CircleGeometry(.17, 10).rotateX(-Math.PI / 2), new THREE.Matrix4().makeTranslation(cx + dx, .44, cz)); } solids.push([cx - .45, cz - .22, cx + .45, cz + .22]); }
        else { geo('ashlar', new THREE.CylinderGeometry(.32, .34, .4, 10), new THREE.Matrix4().makeTranslation(cx, .2, cz)); geo('dark', new THREE.CircleGeometry(.24, 10).rotateX(-Math.PI / 2), new THREE.Matrix4().makeTranslation(cx, .41, cz)); for (const dx of [-.3, .3]) cube('beam', cx + dx - .03, 0, cz - .03, cx + dx + .03, 1.2, cz + .03, 16, 16, ''); cube('beam', cx - .36, 1.15, cz - .04, cx + .36, 1.21, cz + .04, 16, 16, ''); solids.push([cx - .36, cz - .36, cx + .36, cz + .36]); }
        let pots = 0; for (const [px, py] of cs) { if (pots >= 3 || (px * 5 + py * 3) % 4) continue; const wx = px + .5, wz = py + .5; if (solids.some((q) => wx + .2 > q[0] && wx - .2 < q[2] && wz + .2 > q[1] && wz - .2 < q[3]) || nearDoor(wx, wz, 1)) continue;
          geo('roof_terra', new THREE.CylinderGeometry(.13, .09, .22, 8), new THREE.Matrix4().makeTranslation(wx, .11, wz)); geo('fl_g', new THREE.SphereGeometry(.15, 6, 4), new THREE.Matrix4().makeTranslation(wx, .3, wz)); pots++; } } } }
  // street life: barrels and crates against house fronts on the streets, a cart near the gate
  for (const L of lots) if ((L.street === 'street' || L.street === 'main') && r() < .22) {
    const [dx, dy] = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[L.f];
    const cx = L.f === 'E' ? L.x + L.w + .3 : L.f === 'W' ? L.x - .3 : L.x + .3 + r() * (L.w - .6), cz = L.f === 'S' ? L.y + L.d + .3 : L.f === 'N' ? L.y - .3 : L.y + .3 + r() * (L.d - .6);
    const k = at(Math.floor(cx), Math.floor(cz)); if (k === 'street' || k === 'main') { const sw = at(Math.floor(cx) + dx, Math.floor(cz) + dy); if (k === 'main' && sw !== 'main') {} else place(r() < .5 ? 'barrel' : 'crate_sacks', cx, cz, r() * 6, .7); } }
  // parked vehicles: along wide streets (two street cells deep in front of the house), parallel to the kerb, apart from each other and the gates
  if (XK && XK.name !== 'eastern') { const cars = [], ROAD = new Set(['street', 'main']);
    for (const L of lots) { if (L.street !== 'main' && L.street !== 'street') continue; if (r() > (XK.name === 'twenties' ? (P.rank > 0 && (L.street === 'main' || L.street === 'square') ? .35 : .16) : .34)) continue;   // motor cars are still few in the 1920s
      const [dx, dy] = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[L.f], along = dy !== 0;
      const po = XK.name === 'modern' || XK.name === 'twenties' ? .85 : .5, cx = along ? L.x + L.w / 2 : L.f === 'E' ? L.x + L.w + po : L.x - po, cz = along ? (L.f === 'S' ? L.y + L.d + po : L.y - po) : L.y + L.d / 2;   // off the footway
      const c0 = [Math.floor(cx), Math.floor(cz)]; if (!ROAD.has(at(c0[0], c0[1])) || !ROAD.has(at(c0[0] + dx, c0[1] + dy))) continue;
      const ok = [-1, 0, 1].every((t) => ROAD.has(at(Math.floor(cx + (along ? t * .7 : 0)), Math.floor(cz + (along ? 0 : t * .7)))));
      if (!ok || awn.has(I(c0[0], c0[1])) || cars.some(([a, b]) => Math.hypot(a - cx, b - cz) < 2.6) || P.gates.some((G) => Math.hypot(cx - G.cx, cz - G.cy) < 5) || Math.hypot(cx - P.start[0] - .5, cz - P.start[1] - .5) < 2.5) continue;
      const hw = along ? .78 : .4, hd = along ? .4 : .78; if (solids.some((b) => cx + hw > b[0] && cx - hw < b[2] && cz + hd > b[1] && cz - hd < b[3])) continue;
      const g = place('vehicle', cx, cz, (along ? 0 : Math.PI / 2) + (r() < .5 ? Math.PI : 0), 1, false, L.id * 7 + 3); if (!g) continue; cars.push([cx, cz]); solids.push([cx - hw, cz - hd, cx + hw, cz + hd]);
      if (XK.neon && !day) addLight(cx, .3, cz, 1.2, 2.5, 0x40e8ff, 1); } }
  // hover cars in the air lanes over the streets (cyber panels r7-r8 2026-12-31: no vehicles on any road)
  if (XK?.neon) { const rh = rngOf(seed * 43 + 9), ways = []; for (let y = 2; y < MH - 2; y++) for (let x = 2; x < MW - 2; x++) if (['main', 'street', 'road'].includes(at(x, y))) ways.push([x, y, rh()]);
    ways.sort((a, b) => a[2] - b[2]); const up = [];
    for (const [x, y] of ways) { if (up.length >= 6) break; if (up.some(([a, b]) => Math.hypot(a - x, b - y) < 5)) continue; const alongX = at(x + 1, y) === at(x, y) && at(x - 1, y) === at(x, y);
      const g = place('vehicle', x + .5, y + .5, (alongX ? 0 : Math.PI / 2) + (rh() < .5 ? Math.PI : 0), 1, false, x * 17 + y); if (!g) continue; g.position.y += 2.6 + rh() * 2.2; up.push([x, y]);
      if (!day) addLight(x + .5, g.position.y - .2, y + .5, 1.2, 3, 0x40e8ff, 1); } }
  // cars drawn up round the edge of the square, and in the 1920s bicycles against the shop fronts (1920s and modern panels r7 2026-12-31: no car or bicycle at either market)
  if (XK && (XK.name === 'twenties' || XK.name === 'modern')) { const rq = rngOf(seed * 29 + 5), edge = [], HARDK = new Set(['lot', 'bld']);
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { if (at(x, y) !== 'square') continue; const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => HARDK.has(at(x + dx, y + dy))); if (nb) edge.push([x, y, nb, rq()]); }
    edge.sort((a, b) => a[3] - b[3]); let cars2 = 0, bikes = 0; const spots = [], maxC = XK.name === 'twenties' && !VICT ? 3 : 0, maxB = XK.name === 'twenties' ? 4 : 0;
    for (const [x, y, [dx, dy]] of edge) { if (cars2 >= maxC && bikes >= maxB) break; const along = dy !== 0, near = (cx, cz, m) => spots.some(([a, b]) => Math.hypot(a - cx, b - cz) < m) || stallSpots.some(([a, b]) => Math.hypot(a - cx, b - cz) < 2.4) || nearDoor(cx, cz, 1.3) || Math.hypot(cx - P.start[0] - .5, cz - P.start[1] - .5) < 2.5 || P.BLDS.some((b) => b.monument && Math.hypot(b.x0 + (b.W || 1) / 2 - cx, b.y0 + (b.H || 1) / 2 - cz) < 2.6);   // never on the memorial's steps (1920s panel r9)
      if (bikes < maxB && rq() < .5) { const cx = x + .5 + dx * .38, cz = y + .5 + dy * .38; if (near(cx, cz, 1.6) || solids.some((q) => cx + .5 > q[0] && cx - .5 < q[2] && cz + .5 > q[1] && cz - .5 < q[3])) continue;
        group(() => { for (const t of [-.32, .32]) geo('dark', new THREE.TorusGeometry(.2, .025, 4, 12).rotateY(along ? 0 : Math.PI / 2), new THREE.Matrix4().makeTranslation(cx + (along ? t : 0), .22, cz + (along ? 0 : t)));
          cube('dark', cx - (along ? .3 : .015), .36, cz - (along ? .015 : .3), cx + (along ? .3 : .015), .39, cz + (along ? .015 : .3), 16, 16, ''); cube('dark', cx - .015, .2, cz - .015, cx + .015, .62, cz + .015, 16, 16, ''); cube('dark', cx + (along ? .22 : -.12), .62, cz + (along ? -.12 : .22), cx + (along ? .26 : .12), .65, cz + (along ? .12 : .26), 16, 16, ''); });
        solids.push([cx - .35, cz - .15, cx + .35, cz + .15]); spots.push([cx, cz]); bikes++; continue; }
      if (cars2 < maxC) { const cx = x + .5 + dx * .1, cz = y + .5 + dy * .1, hw = along ? .78 : .4, hd = along ? .4 : .78; if (near(cx, cz, 2.6) || solids.some((q) => cx + hw > q[0] && cx - hw < q[2] && cz + hd > q[1] && cz - hd < q[3])) continue;
        const g = place('vehicle', cx, cz, (along ? 0 : Math.PI / 2) + (rq() < .5 ? Math.PI : 0), 1, false, x * 31 + y); if (!g) continue; solids.push([cx - hw, cz - hd, cx + hw, cz + hd]); spots.push([cx, cz]); cars2++; } } }
  // the stacks are strung overhead (cyber panels r4-r5 2026-12-31: nothing above the street): power and data cables sagging across the narrow ways
  // from wall to wall, every third cell, a lit sign hung from some
  if (XK?.neon) { const WK = new Set(['street', 'main', 'lane', 'alley', 'square']), HARD = (x, y) => { const k = at(x, y); return k === 'lot' || k === 'bld'; };
    const cable = (ax, az, bx, bz, h, sign) => { const n = 8; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, s0 = Math.sin(t0 * Math.PI) * .55, s1 = Math.sin(t1 * Math.PI) * .55;
        const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1, y0 = h - s0, y1 = h - s1;
        const A = V(x0, y0, z0), B = V(x1, y1, z1), m = new THREE.Matrix4().lookAt(A, B, V(0, 1, 0)); m.multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)); m.setPosition(A.clone().add(B).multiplyScalar(.5)); geo('dark', new THREE.CylinderGeometry(.016, .016, A.distanceTo(B) + .01, 4), m); }   // thin round segments along the curve (cyber panels r10, r12 2026-12-31: thick cables read as girders, boxed segments as stair steps)
      if (sign) { const mx = (ax + bx) / 2, mz = (az + bz) / 2, h2 = h - .35, along = Math.abs(bx - ax) > Math.abs(bz - az), k = ['neon_cloth_teal', 'neon_cloth_red', 'neon_cloth_ochre'][Math.floor(r() * 3)];
        if (along) cube(Mt[k] ? k : 'lamp', mx - .3, h2 - .7, mz - .03, mx + .3, h2 - .1, mz + .03, 16, 16, ''); else cube(Mt[k] ? k : 'lamp', mx - .03, h2 - .7, mz - .3, mx + .03, h2 - .1, mz + .3, 16, 16, ''); } };
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { if (!WK.has(at(x, y))) continue;
      if (y % 2 === 0 && HARD(x - 1, y)) { let x2 = x; while (x2 < x + 5 && WK.has(at(x2 + 1, y))) x2++; if (x2 < x + 5 && HARD(x2 + 1, y)) cable(x, y + .5, x2 + 1, y + .5, 3.3 + r() * 1.2, r() < .3); }
      if (x % 2 === 0 && HARD(x, y - 1)) { let y2 = y; while (y2 < y + 5 && WK.has(at(x, y2 + 1))) y2++; if (y2 < y + 5 && HARD(x, y2 + 1)) cable(x + .5, y, x + .5, y2 + 1, 3.3 + r() * 1.2, r() < .3); } }
    // and across the market, house to house over the stalls, higher and with more signs hung from them (cyber panel r9 2026-12-31: the town market had none)
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { if (at(x, y) !== 'square') continue;
      if (y % 4 === 1 && at(x - 1, y) === 'lot') { let x2 = x; while (x2 < x + 15 && WK.has(at(x2 + 1, y))) x2++; if (x2 - x >= 4 && x2 < x + 15 && at(x2 + 1, y) === 'lot') cable(x, y + .5, x2 + 1, y + .5, 4.9, true); }   // (cyber panel r11: a scaffold grid of lines at many heights, some ending in the air): a few, all at one height, house to house
      } }
  // traffic on the ways themselves (cyber, modern, 1920s and scrap panels r5-r6 2026-12-31: almost no vehicles): cars kept to one side of a street, along it,
  // apart from each other, the gates, the start and every doorway
  { const CAP = { neon: 8, modern: 6, scrap: 4, twenties: P.rank > 0 ? 4 : 1 }, cap = XK?.neon ? CAP.neon : CAP[XK?.name] ?? 0, ROADS = new Set(['main', 'street']), placed2 = [], rv = rngOf(seed * 89 + 3);
    for (let t = 0; t < 600 && placed2.length < cap; t++) { const x = 2 + Math.floor(rv() * (MW - 4)), y = 2 + Math.floor(rv() * (MH - 4)); if (!ROADS.has(at(x, y))) continue;
      const R3 = (ax, ay, dx, dy) => [-1, 0, 1].every((k) => ROADS.has(at(ax + dx * k, ay + dy * k))), ew = R3(x, y, 1, 0) && R3(x, y + 1, 1, 0) && !ROADS.has(at(x, y - 1)), ns = R3(x, y, 0, 1) && R3(x + 1, y, 0, 1) && !ROADS.has(at(x - 1, y)); if (ew === ns) continue;   // a way two cells wide or more, the car on its kerb side
      const ko = XK?.name === 'modern' || XK?.name === 'twenties' ? .84 : .32, cx = x + (ew ? .5 : ko), cz = y + (ew ? ko : .5), hw = ew ? .8 : .42, hd = ew ? .42 : .8;   // clear of the footway
      if (placed2.some(([a, b]) => Math.hypot(a - cx, b - cz) < 4) || P.gates.some((G) => Math.hypot(cx - G.cx, cz - G.cy) < 5) || Math.hypot(cx - P.start[0] - .5, cz - P.start[1] - .5) < 3 || nearDoor(cx, cz, 1.4) || awn.has(I(x, y))) continue;
      if (solids.some((b) => cx + hw > b[0] && cx - hw < b[2] && cz + hd > b[1] && cz - hd < b[3])) continue;
      const g = place('vehicle', cx, cz, (ew ? 0 : Math.PI / 2) + (rv() < .5 ? Math.PI : 0), 1, false, x * 31 + y); if (!g) continue; placed2.push([cx, cz]); solids.push([cx - hw, cz - hd, cx + hw, cz + hd]); } }
  // the boss's compound (scrap panels r4-r6 2026-12-31: the biggest hall stood alone in an empty yard): sheds, rigs and fuel drums packed round it
  if (P.BLDS && XK?.name === 'scrap') { const big = [...P.BLDS].filter((b) => b.planner).sort((a, b) => b.W * b.H - a.W * a.H)[0];
    if (big) { const free = (x0, z0, x1, z1) => !solids.some((q) => x0 < q[2] && x1 > q[0] && z0 < q[3] && z1 > q[1]) && !g2Doors.some((d) => Math.hypot(d.x + .5 - (x0 + x1) / 2, d.y + .5 - (z0 + z1) / 2) < 2) && [[x0, z0], [x1 - .01, z0], [x0, z1 - .01], [x1 - .01, z1 - .01]].every(([x, z]) => { const X2 = Math.floor(x), Z2 = Math.floor(z), k = at(X2, Z2); return (k === 'bld' && P.bid?.[I(X2, Z2)] === big.id) || (['yard', 'yardC', 'out', 'lot'].includes(k) && !(k === 'lot' && lotId[I(X2, Z2)] >= 0)); });
      const cells = []; for (let y = big.y0 - 5; y < big.y0 + big.H + 5; y++) for (let x = big.x0 - 5; x < big.x0 + big.W + 5; x++) if (inG(x, y)) cells.push([x, y]);
      const rb = rngOf(seed * 61 + 7); for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rb() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
      let sheds = 0, rigs = 0, drums = 0;
      for (const [x, y] of cells) {
        if (sheds < 5 && free(x, y, x + 2, y + 1.4)) { group(() => { cube(['plaster_ochre', 'plaster_cream', 'plaster_rose'][Math.floor(rb() * 3)], x + .1, 0, y + .1, x + 1.9, 1.3, y + 1.3, 32, 32, ''); geo('roof_terra', new THREE.BoxGeometry(2, .05, 1.5), new THREE.Matrix4().makeRotationX(.12).setPosition(x + 1, 1.38, y + .7)); cube('dark', x + .7, 0, y + 1.3, x + 1.3, 1.0, y + 1.32, 16, 16, ''); }); solids.push([x + .1, y + .1, x + 1.9, y + 1.3]); sheds++; continue; }
        if (rigs < 4 && free(x, y, x + 1.7, y + .9)) { const g = place('vehicle', x + .85, y + .45, rb() < .5 ? 0 : Math.PI, 1, false, seed + x * 7 + y); if (g) { solids.push([x + .05, y, x + 1.65, y + .9]); rigs++; continue; } }
        if (drums < 8 && free(x, y, x + 1, y + 1)) { for (let k = 0; k < 3; k++) place('barrel', x + .25 + (k % 2) * .4, y + .3 + (k > 1 ? .4 : 0), rb() * 6, .8); solids.push([x + .05, y + .05, x + .95, y + .95]); drums++; }
        if (sheds >= 5 && rigs >= 4 && drums >= 8) break; } } }
  // yards of the big buildings hold their vehicles (panels r4 2026-12-31: a scrap warlord's hall in an empty yard, modern big boxes without car parks,
  // no vehicles at all in the scrap town or the stacks): cars, buggies and hovers parked in rows on each court apron, a scrap yard adds a stripped hulk and stacked drums
  if (P.BLDS && ['scrap', 'cyber', 'modern', 'space'].includes(XK?.name)) { const yc = new Map();
    for (let i = 0; i < MW * MH; i++) if (P.apr[i] >= 0 && P.g[i] === 'yardC') { const a = P.apr[i]; if (!yc.has(a)) yc.set(a, []); yc.get(a).push(i); }
    for (const [a, cells] of yc) { if (cells.length < 6) continue; const want = Math.min(XK.name === 'modern' ? 6 : 4, Math.floor(cells.length / 5)); let got = 0;
      for (const i of cells) { if (got >= want) break; const x = i % MW, y = Math.floor(i / MW), cx = x + 1, cz = y + .5;
        if (P.g[I(x + 1, y)] !== 'yardC' || P.apr[I(x + 1, y)] !== a || nearDoor(cx, cz, 1.6) || g2Doors.some((d) => Math.hypot(d.x + .5 - cx, d.y + .5 - cz) < 2.2) || (g2Kind[a] && ['market', 'close'].concat(XK.name === 'space' ? [] : ['burial']).includes(g2Kind[a]))) continue;
        if (solids.some((b) => cx + .8 > b[0] && cx - .8 < b[2] && cz + .42 > b[1] && cz - .42 < b[3])) continue;
        const hulk = (XK.name === 'scrap' || XK.name === 'fallen') && got % 3 === 2; const g = place('vehicle', cx, cz, r() < .5 ? 0 : Math.PI, 1, false, a * 13 + got);
        if (!g) continue; got++; solids.push([cx - .8, cz - .42, cx + .8, cz + .42]);
        if (hulk) { g.rotation.z = .12; g.position.y -= .12; g.traverse((o) => { if (o.isMesh && /^(cloth|dark)/.test(o.material.name || '')) o.visible = false; }); }
        if ((XK.name === 'scrap' || XK.name === 'fallen') && got % 2 === 1 && P.g[I(x, y + 1)] === 'yardC' && !solids.some((b) => cx + .4 > b[0] && cx - .4 < b[2] && cz + 1.2 > b[1] && cz + .6 < b[3])) { place('barrel', cx - .4, cz + .95, r() * 6, .8); place('barrel', cx + .1, cz + .95, r() * 6, .8); place('crate_sacks', cx + .6, cz + .9, r() * 6, .8); } } } }
  // wrecks left where they died along the ways of a scrap town (scrap panels r11-r12 2026-12-31: no car, truck or bus hulk in any view): stripped vehicles
  // nosed in at odd angles on the open ground by a street, sunk on one side, a tyre or two beside them
  if (opts.debug) window.__MARKET = [P.mx, P.ey];   // the market's middle, for preview shots
  // the fallen town too: cars abandoned where the outbreak caught them (builder playtest 2027-01-01: no wrecked cars in a zombie town's streets)
  if (XK?.name === 'scrap' || XK?.name === 'fallen') { const WY = new Set(['street', 'main', 'lane', 'road', 'square']), rw = rngOf(seed * 313 + 9); let n = 0; const NW = XK.name === 'fallen' ? 12 : 7;
    const cand = []; for (let y = 2; y < MH - 2; y++) for (let x = 2; x < MW - 2; x++) { const k = at(x, y); if (k !== 'out' && k !== 'yard') continue; if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => WY.has(at(x + dx, y + dy)))) continue; cand.push([x, y, rw()]); }
    const mcx = P.mx > 0 && P.mx < MW ? P.mx : MW / 2, mcy = P.ey > 0 && P.ey < MH ? P.ey : MH / 2; for (const c of cand) c[2] = Math.hypot(c[0] - mcx, c[1] - mcy) + c[2] * 8; cand.sort((a, b) => a[2] - b[2]);   // nearest the market first, where people pass them
    for (const [x, y] of cand) { if (n >= NW) break; const cx = x + .5, cz = y + .5;
      const kind = rw(), L = kind < .55 ? 1.5 : kind < .85 ? 2.1 : 3, Wd = kind < .55 ? .72 : kind < .85 ? .8 : 1, hl = L / 2 + .1;
      if (nearDoor(cx, cz, 1.8) || solids.some((b) => cx + hl > b[0] && cx - hl < b[2] && cz + hl > b[1] && cz - hl < b[3]) || [[hl, 0], [-hl, 0], [0, hl], [0, -hl]].some(([ex, ez]) => { const k = at(Math.floor(cx + ex), Math.floor(cz + ez)); return k === 'bld' || k === 'lot' || k === 'wall'; })) continue;
      /* a stripped hulk drawn here, not the setting's hand cart (scrap panel r16 2026-12-31: still no wreck, only carts): a car, a pickup or a bus body on its belly,
         rust-red, window holes dark, no wheels, tilted where one side sank, a tyre or two left beside it */
      n++; const ry = rw() * Math.PI * 2, gy = -.06;
      const R = new THREE.Matrix4().makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationZ((rw() - .5) * .25)).multiply(new THREE.Matrix4().makeRotationX((rw() - .5) * .14)), at3 = (gx, gy2, gz) => new THREE.Matrix4().makeTranslation(cx, gy, cz).multiply(R).multiply(new THREE.Matrix4().makeTranslation(gx, gy2, gz));
      const rust = rw() < .7 ? 'roof_terra' : 'iron', paint = rw() < .5 ? rust : ['boat_r', 'boat_b', 'boat_g', 'iron'][Math.floor(rw() * 4)];
      geo(paint, new THREE.BoxGeometry(L, .36, Wd), at3(0, .26, 0));
      if (kind < .55) { geo(rw() < .5 ? rust : paint, new THREE.BoxGeometry(L * .5, .3, Wd - .06), at3(-L * .06, .6, 0)); for (const sz of [-1, 1]) geo('dark', new THREE.BoxGeometry(L * .4, .16, .02), at3(-L * .06, .62, sz * (Wd / 2 - .02))); geo('dark', new THREE.BoxGeometry(.02, .16, Wd - .16), at3(L * .19, .62, 0)); if (rw() < .5) geo('dark', new THREE.BoxGeometry(.5, .02, Wd - .1), at3(L * .3, .45, 0)); }
      else if (kind < .85) { geo(rust, new THREE.BoxGeometry(.7, .42, Wd - .04), at3(L / 2 - .45, .62, 0)); geo('dark', new THREE.BoxGeometry(.72, .2, Wd - .08), at3(L / 2 - .45, .66, 0)); for (const sz of [-1, 1]) geo(rust, new THREE.BoxGeometry(L - .9, .2, .05), at3(-.4, .52, sz * (Wd / 2 - .03))); }
      else { geo(paint, new THREE.BoxGeometry(L, .6, Wd), at3(0, .74, 0)); for (let k = 0; k < 5; k++) for (const sz of [-1, 1]) geo('dark', new THREE.BoxGeometry(.38, .26, .02), at3(-L / 2 + .35 + k * .55, .84, sz * (Wd / 2 + .005))); geo(rust, new THREE.BoxGeometry(L * .7, .05, Wd * .8), at3(-.2, 1.06, 0)); }
      solids.push([cx - L / 2 - .1, cz - L / 2 - .1, cx + L / 2 + .1, cz + L / 2 + .1]);
      if (rw() < .6) { const tx = cx + (rw() < .5 ? -1 : 1) * (L / 2 + .3), tz = cz + (rw() - .5) * .6; for (let k = 0; k < 1 + Math.floor(rw() * 2); k++) geo('dark', new THREE.TorusGeometry(.2, .08, 6, 12).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(tx, .08 + k * .16, tz)); } } }
  // what the scavengers of a scrap town go out to pick through beyond its walls (the owner 2027-01-02, weak spot: they stood in
  // bare desert): heaps of the old world's junk, a hulk, rusted sheets, tyres and crates, each with room to stand beside it
  const SCAV = [];
  if (XK?.name === 'scrap' && P.walls && !P.walls.old) { const rj = rngOf(seed * 419 + 5), cand = [];
    for (let y = 3; y < MH - 3; y++) for (let x = 3; x < MW - 3; x++) if (!P.walls.ins[I(x, y)] && at(x, y) === 'out' && [-1, 0, 1].every((dy) => [-1, 0, 1].every((dx) => !['water', 'main', 'street', 'field'].includes(at(x + dx, y + dy)))) && rj() < .5) cand.push([x, y]);   // piled against the rampart's outside is fine, never on a road; it leans off the ditch (below)
    while (cand.length && SCAV.length < 24) { const [x, y] = cand.splice(Math.floor(rj() * cand.length), 1)[0], off = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => at(x + dx, y + dy) === 'ditch'), cx = x + .5 - off.reduce((a, q) => a + q[0], 0) * .45, cz = y + .5 - off.reduce((a, q) => a + q[1], 0) * .45;
      if (SCAV.some(([a, b, hx, hy]) => Math.hypot(hx - cx, hy - cz) < 4) || nearDoor(cx, cz, 2) || (P.gates || []).some((g) => Math.hypot(g.cx - cx, g.cy - cz) < 4) ||   /* never in front of a gate: it blocked the way out */ solids.some((b) => cx + 1.2 > b[0] && cx - 1.2 < b[2] && cz + 1.2 > b[1] && cz - 1.2 < b[3]) || [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !['out', 'field', 'road', 'lane', 'yard', 'lot'].includes(at(x + dx, y + dy))).length > 1) continue;
      const g0 = hAt(cx, cz), ry = rj() * Math.PI, R = (dx, dy, dz, rot = 0, tilt = 0) => new THREE.Matrix4().makeTranslation(cx, g0, cz).multiply(new THREE.Matrix4().makeRotationY(ry + rot)).multiply(new THREE.Matrix4().makeTranslation(dx, dy, dz)).multiply(new THREE.Matrix4().makeRotationZ(tilt));
      geo('soil', new THREE.SphereGeometry(1.05, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .24, 1), R(0, -.02, 0));   // a mound of rubble and dirt the junk is piled on
      for (let k = 0; k < 14; k++) { const a = rj() * 6.28, d = .25 + rj() * .7; geo(['roof_terra', 'stone', 'iron', 'roof_terra', 'wood', 'plaster_white'][k % 6], new THREE.BoxGeometry(.2 + rj() * .35, .06 + rj() * .16, .14 + rj() * .3), R(Math.cos(a) * d, .22 - d * .15, Math.sin(a) * d, rj() * 3, (rj() - .5) * .9)); }   // broken block and scrap over it
      const car = 'roof_terra';
      geo(car, new THREE.BoxGeometry(1.5, .38, .74), R(.05, .4, 0, 0, (rj() < .5 ? -1 : 1) * (.18 + rj() * .12)));   // a hulk dumped nose-down on top
      geo(car, new THREE.BoxGeometry(.7, .28, .68), R(-.1, .72, 0, 0, (rj() - .5) * .3));
      geo('dark', new THREE.BoxGeometry(.5, .2, .7), R(-.1, .74, 0, 0, (rj() - .5) * .3));
      geo('plaster_white', new THREE.BoxGeometry(.4, .7, .36), R(.75, .42, -.35, .3, -.35));   // a dumped fridge on its side
      for (let k = 0; k < 3; k++) geo(rj() < .5 ? 'roof_terra' : 'iron', new THREE.BoxGeometry(.9, .03, .6), R(.5 + rj() * .3, .08 + k * .07, .55 + rj() * .2, rj(), (rj() - .5) * .9));   // rusted sheets leant and dropped
      for (let k = 0; k < 2 + Math.floor(rj() * 3); k++) geo('dark', new THREE.TorusGeometry(.19, .08, 6, 12).rotateX(Math.PI / 2), R(-.7 - rj() * .3, .08 + k * .16, -.5 + rj() * .2));   // a stack of tyres
      for (let k = 0; k < 2; k++) geo('wood', new THREE.BoxGeometry(.34, .3, .34), R(.2 + k * .38, .15, -.6, rj() * .4));   // crates, one pried open
      solids.push([cx - .7, cz - .7, cx + .7, cz + .7]);   // pickers stand round it, on each open side
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]].filter(([dx, dy]) => ['out', 'field', 'road', 'lane', 'yard', 'lot'].includes(at(x + dx * 2, y + dy * 2)) && !['wall', 'ditch'].includes(at(x + dx, y + dy)) && at(x + dx * 2, y + dy * 2) !== 'ditch')) SCAV.push([cx + dx * 1.7, cz + dy * 1.7, cx, cz]); } }
  // the survivors' walls (the owner 2027-01-02: groups scattered through a dead city, each walled off from the dead and from
  // other groups): round each compound, on the open ground of its edge, a wall in that group's own make (containers / bus hulks
  // / sandbags under wire), the buildings on the line standing in for wall, a gate where its best street crosses (two at most)
  if (HOLD) { const rb = rngOf(seed * 577 + 3), OPENK = new Set(['street', 'main', 'road', 'lane', 'alley', 'square', 'yard', 'yardC', 'out', 'field']), WY = new Set(['street', 'main', 'road', 'lane']);
    const bag = (px, pz, y, L, hz) => { const k = rb(), g = new THREE.CapsuleGeometry(.12, L - .2, 3, 8).rotateZ(Math.PI / 2).scale(1, .8, 1.5); if (!hz) g.rotateY(Math.PI / 2);
      geo(k < .5 ? 'cloth_linen' : k < .8 ? 'cloth_ochre' : 'soil', g, new THREE.Matrix4().makeRotationY((rb() - .5) * .2).setPosition(px, y, pz)); };
    const BOX = ['boat_r', 'boat_b', 'boat_g', 'iron'];
    for (const c of HOLD.comps) { const R1 = c.r + 1, sides = [];
      for (let t = -R1; t <= R1; t++) { sides.push(['n', c.cx + t, c.cy - R1, 1, t]); sides.push(['s', c.cx + t, c.cy + R1, 1, t]); }
      for (let t = -c.r; t <= c.r; t++) { sides.push(['w', c.cx - R1, c.cy + t, 0, t]); sides.push(['e', c.cx + R1, c.cy + t, 0, t]); }
      // the gates: on each side, the middle of its longest run of street; the two best sides keep theirs
      const gates = []; for (const sd of ['n', 's', 'w', 'e']) { let best = [], cur = []; for (const q of sides.filter((q) => q[0] === sd)) { if (inG(q[1], q[2]) && WY.has(at(q[1], q[2]))) { cur.push(q); if (cur.length > best.length) best = cur.slice(); } else cur = []; }
        if (best.length) gates.push([best.length + (at(best[0][1], best[0][2]) === 'main' ? 2 : 0), best[Math.floor((best.length - 1) / 2)]]); }
      gates.sort((a, b) => b[0] - a[0]); const gateSet = new Set(gates.slice(0, 2).map((g) => g[1][1] + ',' + g[1][2]));
      for (const [sd, x, y, hz, t] of sides) { if (!inG(x, y) || x < 1 || y < 1 || x > MW - 2 || y > MH - 2) continue; const k = at(x, y);
        const inX = sd === 'w' ? 1 : sd === 'e' ? -1 : 0, inZ = sd === 'n' ? 1 : sd === 's' ? -1 : 0;
        if (gateSet.has(x + ',' + y)) { if (c.empty) { const g0 = hAt(x + .5, y + .5);   // the gate of empty walls: a drum rolled over on its side, no watch
            geo('boat_b', new THREE.CylinderGeometry(.2, .2, .62, 10).rotateZ(Math.PI / 2).rotateY(hz ? 0 : Math.PI / 2), new THREE.Matrix4().makeTranslation(x + .5 + (hz ? .3 : inX * .3), g0 + .2, y + .5 + (hz ? inZ * .3 : .3))); continue; }
          HOLD.gates.push({ x: x + .5 + inX * 1.2, z: y + .5 + inZ * 1.2, hz, c });   // a way in: drums either side, the watch inside
          for (const e of [-.42, .42]) geo('boat_b', new THREE.CylinderGeometry(.2, .2, .62, 10), new THREE.Matrix4().makeTranslation(x + .5 + (hz ? e : 0), .31 + hAt(x + .5, y + .5), y + .5 + (hz ? 0 : e)));
          if (c.temper === 'raiders') { const g0 = hAt(x + .5, y + .5), cx = x + .5, cz = y + .5, P2 = (e) => [cx + (hz ? e : 0), cz + (hz ? 0 : e)];   // a raiders' gate: a scrap arch of
            for (const e of [-.66, .66]) { const [px, pz] = P2(e); cube('iron', px - .05, g0, pz - .05, px + .05, g0 + 2.4, pz + .05, 8, 8, ''); }   // posts, a bar across hung with red
            const [ax, az] = P2(-.7), [bx, bz] = P2(.7); cube('roof_terra', Math.min(ax, bx) - .04, g0 + 2.3, Math.min(az, bz) - .04, Math.max(ax, bx) + .04, g0 + 2.42, Math.max(az, bz) + .04, 16, 16, '');   // rags and a tyre, tyres
            for (const e of [-.42, -.14, .2, .46]) { const [px, pz] = P2(e), L = .5 + ((e * 37 + x) % .3 + .3) % .3; cube('boat_r', px - (hz ? .1 : .012), g0 + 2.3 - L, pz - (hz ? .012 : .1), px + (hz ? .1 : .012), g0 + 2.3, pz + (hz ? .012 : .1), 16, 16, ''); }   // burning
            geo('dark', new THREE.TorusGeometry(.2, .08, 6, 12).rotateY(hz ? 0 : Math.PI / 2), new THREE.Matrix4().makeTranslation(cx, g0 + 1.95, cz));   // beside it:
            const [tx, tz] = P2(1.15); for (let k = 0; k < 3; k++) geo('dark', new THREE.TorusGeometry(.22, .09, 6, 12).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(tx, g0 + .09 + k * .17, tz));   // the road
            for (let f = 0; f < 3; f++) geo('lamp', new THREE.ConeGeometry(.09 - f * .015, .3 + f * .06, 5), new THREE.Matrix4().makeTranslation(tx + (f - 1) * .06, g0 + .62 + f * .03, tz + (f % 2 ? .04 : -.04)));   // is theirs
            solids.push([tx - .3, tz - .3, tx + .3, tz + .3]); if (!day) addLight(tx, 1, tz, 2, 4, 0xff7a2a, 1); }
          continue; }
        if (!OPENK.has(k) || nearDoor(x + .5, y + .5, .62)) continue;   // never across a door
        const g0 = hAt(x + .5, y + .5), [x0, z0, x1, z1] = hz ? [x, y + .08, x + 1, y + .92] : [x + .08, y, x + .92, y + 1];
        if (c.empty && ((t * 7 + c.cx * 3 + c.cy) % 5 === 0 || (t * 11 + c.cy) % 7 === 0)) {   // empty walls: breached where the dead or looters pushed through, the stuff strewn
          if (rb() < .6) { const px = (x0 + x1) / 2 + (rb() - .5) * .5, pz = (z0 + z1) / 2 + (rb() - .5) * .5; cube(c.style === 0 ? BOX[(t + 40) % 4] : c.style === 1 ? 'roof_terra' : 'cloth_linen', px - .3, g0, pz - .2, px + .3, g0 + .18, pz + .2, 16, 16, ''); }
          continue; }
        if (c.temper === 'raiders' && !c.empty && (t & 1)) { const ox = inX ? -inX : 0, oz = inZ ? -inZ : 0, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;   // raiders' sharpened stakes lean out from their walls
          for (const e of [-.3, 0, .3]) { const g = new THREE.ConeGeometry(.045, .9, 5); g.rotateX(oz ? -oz * .9 : 0); g.rotateZ(ox ? ox * .9 : 0); geo('wood', g, new THREE.Matrix4().makeTranslation(mx + (hz ? e : 0) + ox * .62, g0 + .45, mz + (hz ? 0 : e) + oz * .62)); } }
        if (c.style === 0) { const run = Math.floor((t + 40) / 3), key = BOX[(run * 7 + c.cx) % 4], hi = (run + c.cy) % 3 === 0 ? 2 : 1;   // shipping containers end to end, every third stacked two high
          for (let lv = 0; lv < hi; lv++) { const kk = lv ? BOX[(run * 5 + 1) % 4] : key; cube(kk, x0, g0 + lv * 1.3, z0, x1, g0 + lv * 1.3 + 1.26, z1, 32, 32, '');
            for (let a = .12; a < 1; a += .22) { if (hz) { cube('dark', x + a, g0 + lv * 1.3 + .08, z0 - .015, x + a + .04, g0 + lv * 1.3 + 1.18, z0, 8, 8, ''); cube('dark', x + a, g0 + lv * 1.3 + .08, z1, x + a + .04, g0 + lv * 1.3 + 1.18, z1 + .015, 8, 8, ''); }
              else { cube('dark', x0 - .015, g0 + lv * 1.3 + .08, y + a, x0, g0 + lv * 1.3 + 1.18, y + a + .04, 8, 8, ''); cube('dark', x1, g0 + lv * 1.3 + .08, y + a, x1 + .015, g0 + lv * 1.3 + 1.18, y + a + .04, 8, 8, ''); } } }
          solids.push([x0, z0, x1, z1]); }
        else if (c.style === 1) { const run = Math.floor((t + 40) / 3), paint = ['boat_r', 'cloth_ochre', 'boat_b'][(run + c.cx) % 3], rust = 'roof_terra';   // bus and van hulks nose to tail, windows boarded
          cube(paint, x0, g0 + .18, z0, x1, g0 + 1.3, z1, 32, 32, ''); cube(rb() < .5 ? rust : paint, x0 + .02, g0 + 1.3, z0 + .04, x1 - .02, g0 + 1.38, z1 - .04, 32, 32, '');
          if (hz) for (const zz of [z0 - .012, z1 + .002]) cube(rb() < .6 ? 'wood' : 'dark', x + .08, g0 + .78, zz, x + .92, g0 + 1.12, zz + .01, 16, 16, ''); else for (const xx of [x0 - .012, x1 + .002]) cube(rb() < .6 ? 'wood' : 'dark', xx, g0 + .78, y + .08, xx + .01, g0 + 1.12, y + .92, 16, 16, '');
          cube('dark', x0 + .05, g0, z0 + .05, x1 - .05, g0 + .18, z1 - .05, 16, 16, ''); solids.push([x0, z0, x1, z1]); }
        else { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;   // a sandbag bank under a wire fence: posts, strands and a coil along the top
          for (let row = 0; row < 3; row++) for (let b = 0; b < 3; b++) { const u = (b + (row % 2) * .5) / 2.6; if (u + .2 > 1) continue; bag(hz ? x + u + .2 : mx + (row % 2 ? -.06 : .06), hz ? mz + (row % 2 ? -.06 : .06) : y + u + .2, g0 + .1 + row * .18, .42, hz); }
          cube('iron', mx - .03, g0, mz - .03, mx + .03, g0 + 1.9, mz + .03, 8, 8, ''); for (const hy of [.75, 1.2, 1.65]) cube('iron', hz ? x : mx - .008, g0 + hy, hz ? mz - .008 : y, hz ? x + 1 : mx + .008, g0 + hy + .016, hz ? mz + .008 : y + 1, 8, 8, '');
          const coil = new THREE.TorusGeometry(.16, .018, 4, 10); coil.rotateY(hz ? 0 : Math.PI / 2); for (let a = .15; a < 1; a += .28) geo('iron', coil.clone(), new THREE.Matrix4().makeTranslation(hz ? x + a : mx, g0 + 1.9, hz ? mz : y + a));
          solids.push([x0, z0, x1, z1]); } } } }
  // each group keeps a burn barrel going inside its walls, two in the long winter, where its people come to warm their hands
  if (HOLD) for (const c of HOLD.comps.filter((c) => !c.empty)) { const rb = rngOf(seed * 313 + c.cx * 7 + c.cy), put = [], want = opts.mood === 'frozen' ? 2 : 1;
    for (let k = 0; k < 60 && put.length < want; k++) { const x = c.cx + Math.round((rb() - .5) * 2 * (c.r - 1)), y = c.cy + Math.round((rb() - .5) * 2 * (c.r - 1)), px = x + .5, pz = y + .5;
      if (!inG(x, y) || !['street', 'main', 'road', 'lane', 'square', 'yard', 'yardC', 'out'].includes(at(x, y)) || nearDoor(px, pz, 1.2) || solids.some((b) => px + .5 > b[0] && px - .5 < b[2] && pz + .5 > b[1] && pz - .5 < b[3]) || stallSpots.some(([sx, sz]) => Math.hypot(sx - px, sz - pz) < 2) || put.some(([a, b]) => Math.hypot(a - px, b - pz) < 3) || Math.hypot(px - ((P.mx ?? -9) + 1.5), pz - ((P.my ?? -9) + 1.5)) < 2.5) continue;
      put.push([px, pz]); c.fire ??= [px, pz]; const g0 = hAt(px, pz);
      geo('roof_terra', new THREE.CylinderGeometry(.24, .22, .7, 12, 1, true), new THREE.Matrix4().makeTranslation(px, g0 + .35, pz));
      for (const hy of [.2, .5]) geo('iron', new THREE.TorusGeometry(.235, .02, 4, 14).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(px, g0 + hy, pz));
      geo('lamp', new THREE.CylinderGeometry(.2, .2, .04, 10), new THREE.Matrix4().makeTranslation(px, g0 + .64, pz));
      for (let f = 0; f < 3; f++) geo('lamp', new THREE.ConeGeometry(.07 - f * .012, .22 + f * .05, 5), new THREE.Matrix4().makeTranslation(px + (f - 1) * .07, g0 + .76 + f * .03, pz + (f % 2 ? .05 : -.04)));
      solids.push([px - .26, pz - .26, px + .26, pz + .26]);
      if (opts.mood === 'frozen') geo('soil', new THREE.CircleGeometry(.85, 14).rotateX(-Math.PI / 2), new THREE.Matrix4().makeTranslation(px, g0 + .015, pz));   // the snow melted to slush round it, a dark ring that reads from above
      if (!day) addLight(px, 1, pz, 2.4, 5, 0xff8a3a, 1); } }   // by night only: a day light on snow burned out into white blotches
  { const G = P.gates.find((G) => G.dir === 's'); if (G && ['out', 'field'].includes(at(Math.floor(G.u + 5.2), Math.floor(G.line + 3.8))) && ['out', 'field'].includes(at(Math.floor(G.u + 5.2), Math.floor(G.line + 3.2)))) place('cart', G.u + 5.2, G.line + 3.8, .3, 1); }   // parked on the verge outside the gate, never across a lane of the road
  yield;
  // ---------- the chronicle outside the walls (fork): a refugee camp by a gate, the burial ground of the latest plague ----------
  if (CH && (CH.camp || CH.burialGround)) { Bk.setLift(null);
    const WAYO = new Set(['main', 'street', 'lane', 'alley', 'square', 'road', 'bridge', 'quay']), OPEN = new Set(['out', 'field']);
    const outside = (x, y) => !(P.walls && P.walls.ins) || P.walls.old || P.walls.ins[I(x, y)] !== 1;
    const nearWay = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (WAYO.has(at(x + dx, y + dy))) return true; return false; };
    const blocked = (x0, z0, x1, z1) => solids.some((b) => x1 > b[0] && x0 < b[2] && z1 > b[1] && z0 < b[3]);
    const ground = (x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) if (!inG(x, y) || !OPEN.has(at(x, y)) || nearWay(x, y) || !outside(x, y)) return false; return !blocked(x0, y0, x0 + w, y0 + h); };
    // where to look: just outside each gate, along its road; a town without walls, round the edge of the built ground nearest the market
    const OUT = { s: [0, 1], n: [0, -1], e: [1, 0], w: [-1, 0] };
    let seeds = P.gates.filter((G) => !G.water && OUT[G.dir]).map((G) => [Math.round(G.cx + OUT[G.dir][0] * 5), Math.round(G.cy + OUT[G.dir][1] * 5)]);
    if (!seeds.length) { const mx = P.mx ?? MW / 2, my = P.my ?? MH / 2; seeds = [[Math.round(mx), Math.round(my)]]; }
    const rc2 = rngOf(seed * 61 + 5), sites = [];
    for (const [sx, sy] of seeds) { const cand = []; for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (OPEN.has(at(x, y)) && !nearWay(x, y) && outside(x, y)) cand.push([Math.hypot(x - sx, y - sy), x, y]); cand.sort((a, b) => a[0] - b[0]); sites.push(cand); }
    const used = [], free2 = (x, y, w, h) => !used.some(([a, b, c, d]) => x < c + 1 && x + w > a - 1 && y < d + 1 && y + h > b - 1);
    // the camp: a few households to a fire, tents and lean-tos in rows, a handcart
    if (CH.camp && sites[0]) { const want = Math.max(4, Math.min(14, Math.round((CH.refugees || .05) * 80)));
      for (const [, x, y] of sites[0]) { if (campTents.length >= want) break; if (Math.hypot(x - sites[0][0][1], y - sites[0][0][2]) > 12) break; if (!ground(x, y, 2, 2) || !free2(x, y, 2, 2)) continue; used.push([x, y, x + 2, y + 2]);
        const cx = x + 1, cz = y + .9, kind = campTents.length % 4 === 3 ? 'lean' : 'tent', cloth = ['cloth_linen', 'cloth_ochre', 'cloth_linen', 'wood'][campTents.length % 4];
        group(() => { if (kind === 'tent') { const hw = .58, hl = .78, top = 1.0, k = cloth === 'wood' ? 'cloth_linen' : cloth;   // a ridge tent, its end and door to the street side (south)
          for (const sd of [-1, 1]) { const a = V(cx + sd * hw, .02, cz - hl), b = V(cx + sd * hw, .02, cz + hl), c = V(cx, top, cz + hl), d = V(cx, top, cz - hl); quad(k, a, b, c, d, 32, 32); quad(k, d, c, b, a, 32, 32); }
          for (const ez of [-hl, hl]) { const a = V(cx - hw, .02, cz + ez), b = V(cx + hw, .02, cz + ez), c = V(cx, top, cz + ez); tri(k, a, b, c, 32, 32); tri(k, c, b, a, 32, 32); }
          { const z = cz + hl + .01, a = V(cx - .22, .02, z), b = V(cx + .22, .02, z), c = V(cx, .62, z); tri('dark', a, b, c, 16, 16); tri('dark', c, b, a, 16, 16); }   // the door flap open
          cube('beam', cx - .03, 0, cz + hl - .02, cx + .03, top + .14, cz + hl + .04, 16, 16, ''); cube('beam', cx - .03, 0, cz - hl - .04, cx + .03, top + .14, cz - hl + .02, 16, 16, '');
          cube('beam', cx - .02, top - .02, cz - hl, cx + .02, top + .03, cz + hl, 16, 16, ''); }
        else { cube('wood', cx - .8, 0, cz - .5, cx + .8, .95, cz - .38, 32, 32, ''); for (const ex of [-.8, .74]) cube('wood', cx + ex, 0, cz - .5, cx + ex + .06, .95, cz + .45, 32, 32, ''); cube('wood', cx - .9, .95, cz - .55, cx + .9, 1.02, cz + .5, 32, 32, ''); cube('cloth_linen', cx - .7, 0, cz + .1, cx - .1, .14, cz + .4, 16, 16, ''); } });
        solids.push([cx - .85, cz - .65, cx + .85, cz + .65]); campTents.push([cx, cz]); }
      // a fire to every three households: a ring of stones, logs and embers
      for (let i = 0; i < campTents.length; i += 3) { const [tx, tz] = campTents[i], fx2 = tx + (i % 2 ? -1.2 : 1.2), fz2 = tz + 1.3; if (!OPEN.has(at(Math.floor(fx2), Math.floor(fz2)))) continue;
        group(() => { for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; cube('stone', fx2 + Math.cos(a) * .28 - .06, 0, fz2 + Math.sin(a) * .28 - .06, fx2 + Math.cos(a) * .28 + .06, .1, fz2 + Math.sin(a) * .28 + .06, 16, 16, ''); }
        cube('dark', fx2 - .2, 0, fz2 - .05, fx2 + .2, .08, fz2 + .05, 16, 16, ''); cube('dark', fx2 - .05, .04, fz2 - .2, fx2 + .05, .12, fz2 + .2, 16, 16, ''); cube('lamp', fx2 - .09, .06, fz2 - .09, fx2 + .09, .14, fz2 + .09, 16, 16, ''); }); }
      if (campTents.length) { const [tx, tz] = campTents[campTents.length - 1]; if (OPEN.has(at(Math.floor(tx + 1.8), Math.floor(tz)))) place('cart', tx + 1.8, tz, rc2() * 6, .9); } }
    // the plague dead: a walled ground of fresh mounds in rows, wooden crosses, a gate in the wall; no building just south of it,
    // where it would stand between the ground and the camera
    const allOut = (x, y0, w, h) => { if (x < 3 || y0 < 3 || x + w > MW - 3 || y0 + h > MH - 3) return false; for (let y = y0; y < y0 + h; y++) for (let x1 = x; x1 < x + w; x1++) if (at(x1, y) !== 'out') return false; return true; };   // on grass, never in a ploughed field
    const clearSouth = (x, y0, w) => { for (let y = y0; y < y0 + 5; y++) for (let x1 = x; x1 < x + w; x1++) if (inG(x1, y) && !OPEN.has(at(x1, y)) && !WAYO.has(at(x1, y))) return false; return true; };
    if (CH.burialGround) { let at0 = null;
      // on grass if the town has any to spare, else at a field's edge
      for (const grass of [true, false]) { for (const list of [sites[1], sites[0]].filter(Boolean)) { for (const [, x, y] of list) { if (ground(x, y, 4, 3) && free2(x, y, 4, 3) && clearSouth(x, y + 3, 4) && (!grass || allOut(x, y, 4, 3))) { at0 = [x, y]; break; } } if (at0) break; } if (at0) break; }
      if (at0) { const [x, y] = at0, w = 4, h = 3; P.chronAt.burial = [x + w / 2, y + h / 2]; used.push([x, y, x + w, y + h]); group(() => {
        for (let k = 0; k <= 4; k++) for (const z of [y, y + h - .08]) cube('wood', x + k * (w - .08) / 4, 0, z, x + k * (w - .08) / 4 + .08, .75, z + .08, 16, 16, '');
        for (const xx of [x, x + w - .08]) for (let k = 1; k < 3; k++) cube('wood', xx, 0, y + k * h / 3, xx + .08, .75, y + k * h / 3 + .08, 16, 16, '');
        for (const z of [y + .02, y + h - .06]) for (const hh of [.28, .56]) { if (z > y + 1 && hh) { cube('wood', x, hh, z, x + 1.4, hh + .06, z + .04, 16, 16, ''); cube('wood', x + 2.4, hh, z, x + w, hh + .06, z + .04, 16, 16, ''); } else cube('wood', x, hh, z, x + w, hh + .06, z + .04, 16, 16, ''); }   // a gap for the gate on the near side
        for (const xx of [x + .02, x + w - .06]) for (const hh of [.28, .56]) cube('wood', xx, hh, y, xx + .04, hh + .06, y + h, 16, 16, '');
        for (let row = 0; row < 2; row++) for (let i = 0; i < 3; i++) { const gx = x + .4 + i * 1.15, gz = y + .55 + row * 1.15; cube('soil', gx, 0, gz, gx + .75, .13, gz + .45, 32, 32, 'b'); cube('soil', gx + .08, .13, gz + .07, gx + .67, .23, gz + .38, 32, 32, '');   // a fresh mound, heaped
          cube('wood', gx + .32, 0, gz - .1, gx + .42, .95, gz, 16, 16, ''); cube('wood', gx + .16, .62, gz - .1, gx + .58, .71, gz, 16, 16, ''); } });   // a cross at every head
        solids.push([x, y, x + w, y + h - 1.2]); solids.push([x, y + h - 1.2, x + 1.4, y + h]); solids.push([x + 2.4, y + h - 1.2, x + w, y + h]); } } }
  yield;
  // ---------- the town's trade: boats, cranes, nets, pitheads, spoil, smelters, mills ----------
  const oquad = (key, a, b, c, d, out) => { const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a)), m = a.clone().add(b).add(c).add(d).multiplyScalar(.25); if (n.dot(new THREE.Vector3().subVectors(m, out)) < 0) quad(key, d, c, b, a, 32, 32); else quad(key, a, b, c, d, 32, 32); };
  const beamTo = (key, p0, p1, w = .1) => { const m = new THREE.Matrix4().lookAt(p0, p1, Math.abs(p1.y - p0.y) > .9 * p0.distanceTo(p1) ? V(0, 0, 1) : V(0, 1, 0)); m.setPosition(p0.clone().add(p1).multiplyScalar(.5)); geo(key, new THREE.BoxGeometry(w, w, p0.distanceTo(p1)), m); };
  const boat = (F) => { const s = F.s || 1, L = 2.3 * s, Wd = .86 * s, Hh = .46 * s, y0 = F.beached ? .4 * s : -.12, c = Math.cos(F.rot), sn = Math.sin(F.rot), hk = pick(['boat_b', 'boat_r', 'boat_g', 'boat_b', 'boat_w']);
    const Pw = (a, b, y) => V(F.x + a * c - b * sn, y, F.z + a * sn + b * c), st = [[-L / 2, Wd * .4], [-L / 4, Wd / 2], [L / 5, Wd / 2], [L / 2, 0]];
    group(() => { for (const sg of [1, -1]) for (let i = 0; i < 3; i++) { const [a0, b0] = st[i], [a1, b1] = st[i + 1];
        oquad(hk, Pw(a0, b0 * sg, y0), Pw(a1, b1 * sg, y0), Pw(a1 * .86, 0, y0 - Hh), Pw(a0 * .86, 0, y0 - Hh), Pw((a0 + a1) / 2, 0, y0 - Hh * .3));
        tri('boat_in', Pw(a0, b0 * sg * .97, y0 - Hh * .18), Pw(a1, b1 * sg * .97, y0 - Hh * .18), Pw((a0 + a1) / 2, 0, y0 - Hh * .18)); tri('boat_in', Pw(a1, b1 * sg * .97, y0 - Hh * .18), Pw((a0 + a1) / 2, 0, y0 - Hh * .18), Pw((a1 + (st[i + 2] || st[3])[0]) / 2, 0, y0 - Hh * .18));
        oquad('plaster_white', Pw(a0, b0 * sg, y0 + .05), Pw(a1, b1 * sg, y0 + .05), Pw(a1, b1 * sg * 1.04, y0 - .04), Pw(a0, b0 * sg * 1.04, y0 - .04), Pw((a0 + a1) / 2, 0, y0)); }
      oquad(hk, Pw(-L / 2, Wd * .4, y0), Pw(-L / 2, -Wd * .4, y0), Pw(-L / 2 * .86, 0, y0 - Hh), Pw(-L / 2 * .86, 0, y0 - Hh), Pw(0, 0, y0 - Hh * .3));
      for (const a of [-L * .2, L * .15]) cube('wood', ...(() => { const p = Pw(a, 0, 0); return [p.x - .06, y0 - .12, p.z - .06, p.x + .06, y0 - .06, p.z + .06]; })(), 32, 32, '');
      if (F.mast) { const m0 = Pw(-L * .05, 0, y0 - Hh * .5), m1 = Pw(-L * .05, 0, y0 + 2.4 * s); beamTo('beam', m0, m1, .08); const y1 = y0 + 1.1 * s; beamTo('beam', Pw(-L * .05, 0, y1), Pw(-L * .45, 0, y1 + .05), .06); beamTo('cloth_linen', Pw(-L * .08, 0, y1 + .08), Pw(-L * .42, 0, y1 + .1), .16); } });
    if (F.beached) solids.push([F.x - L * .5, F.z - L * .5, F.x + L * .5, F.z + L * .5].map((v, i) => i % 2 ? F.z + (v - F.z) * (Math.abs(c) > .5 ? .45 : 1) : F.x + (v - F.x) * (Math.abs(c) > .5 ? 1 : .45))); };
  // a lake town's jetties (fork): timber walks on posts out over the still water from the shingle, a boat tied at the end
  if (LAKE && !spec.cpop) { Bk.setLift(null); const WK = new Set(['sea']); let lastX = -99;
    for (let x = 3; x < MW - 3; x++) for (let y = 2; y < MH - 4; y++) { if ((at(x, y) !== 'beach' && at(x, y) !== 'quay') || !WK.has(at(x, y + 1)) || x - lastX < 11) continue;
      if (![1, 2, 3].every((k) => WK.has(at(x, y + k)))) continue; if ((P.feats || []).some((F) => F.k === 'boat' && Math.abs(F.x - (x + .5)) < 2.6 && Math.abs(F.z - (y + 2)) < 3.5)) continue; lastX = x; const z0 = y + .4, z1 = y + 3.6;
      group(() => { cube('wood', x + .1, .06, z0, x + .9, .14, z1, 32, 32, '');   // the walk
        for (let z = z0 + .3; z < z1; z += 1) for (const px of [x + .12, x + .8]) cube('beam', px, -.45, z, px + .08, .2, z + .08, 16, 16, '');   // its posts
        cube('beam', x + .12, .14, z1 - .12, x + .2, .5, z1 - .04, 16, 16, ''); });   // a mooring post
      boat({ x: x + 1.6, z: z1 - .6, rot: Math.PI / 2, s: .8 }); break; } }
  // the elevated railway over the streets, with its stations
  if (P.rails) for (const s of buildRails(P, { geo, group, hAt, at, day, solids, addLight, setLift: Bk.setLift, props: (m) => { props.push(m); scene.add(m); }, busy: (x, z) => awn.has(I(Math.floor(x), Math.floor(z))) || nearDoor(x, z, .7) })) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const x = Math.floor(s.x) + i, y = Math.floor(s.y) + j; if (inG(x, y) && WALKK.has(at(x, y))) zoneName.set(I(x, y), stationName(s.name)); }
  P.WORKS = [];
  for (const F of P.feats) { yield;
    if (F.k === 'boat') boat(F);
    else if (F.k === 'crane') { const x = F.x, z = F.z; group(() => { cube('wood', x - .6, 0, z - .6, x + .6, 2.0, z + .6, 32, 32, 'b'); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cube('beam', x + a * .6 - .06, 0, z + b * .6 - .06, x + a * .6 + .06, 2.0, z + b * .6 + .06, 32, 32, '');
        const rk = snow ? 'roof_snow' : 'roof_brown'; for (const [p, q] of [[V(x - .75, 2.0, z + .75), V(x + .75, 2.0, z + .75)], [V(x + .75, 2.0, z + .75), V(x + .75, 2.0, z - .75)], [V(x + .75, 2.0, z - .75), V(x - .75, 2.0, z - .75)], [V(x - .75, 2.0, z - .75), V(x - .75, 2.0, z + .75)]]) tri(rk, p, q, V(x, 2.9, z), 64, 64);
        beamTo('beam', V(x, 1.6, z + .2), V(x, 3.6, z + 2.6), .14); beamTo('beam', V(x, 2.9, z), V(x, 3.5, z + 2.4), .08); beamTo('dark', V(x, 3.55, z + 2.55), V(x, 1.3, z + 2.55), .025);
        cube('wood', x - .22, .95, z + 2.33, x + .22, 1.3, z + 2.77, 32, 32, ''); }); solids.push([x - .65, z - .65, x + .65, z + .65]); zoneName.set(I(Math.floor(x), Math.floor(z)), 'Harbour crane'); }
    else if (F.k === 'net') { const x = F.x, z = F.z; for (const a of [-1, 1]) cube('beam', x + a - .04, 0, z - .04, x + a + .04, 1.45, z + .04, 32, 32, ''); cube('beam', x - 1.05, 1.38, z - .03, x + 1.05, 1.46, z + .03, 32, 32, '');
      quad('net', V(x - .96, .35, z), V(x + .96, .35, z), V(x + .96, 1.38, z), V(x - .96, 1.38, z), 32, 32); solids.push([x - 1.08, z - .1, x - .92, z + .1], [x + .92, z - .1, x + 1.08, z + .1]); }
    else if (F.k === 'headframe') { const x = F.x, z = F.z; group(() => { cube('stone', x - .75, 0, z - .75, x + .75, .35, z + .75, 32, 32, 'b'); cube('dark', x - .5, .351, z - .5, x + .5, .36, z + .5, 16, 16, '');
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) beamTo('beam', V(x + a * .85, 0, z + b * .85), V(x + a * .22, 3.1, z + b * .12), .13);
        cube('beam', x - .3, 3.0, z - .2, x + .3, 3.14, z + .2, 32, 32, ''); geo('wood', new THREE.TorusGeometry(.5, .06, 4, 14).rotateY(Math.PI / 2), new THREE.Matrix4().makeTranslation(x, 3.45, z));
        for (let k = 0; k < 4; k++) geo('beam', new THREE.BoxGeometry(.04, .96, .04).rotateX(k * Math.PI / 4), new THREE.Matrix4().makeTranslation(x, 3.45, z)); beamTo('dark', V(x, 3.0, z + .5), V(x, .36, z + .1), .025);
        cube('wood', x + .9, 0, z - .6, x + 1.9, 1.3, z + .6, 32, 32, 'b'); quad(snow ? 'roof_snow' : 'roof_brown', V(x + .8, 1.25, z + .7), V(x + 2.0, 1.55, z + .7), V(x + 2.0, 1.55, z - .7), V(x + .8, 1.25, z - .7), 64, 64); });
      solids.push([x - .95, z - .95, x + .95, z + .95], [x + .85, z - .65, x + 1.95, z + .65]); zoneName.set(I(Math.floor(x), Math.floor(z)), 'Pithead'); }
    else if (F.k === 'spoil') { const R2 = 1.35 * F.s, cone = new THREE.ConeGeometry(R2, 1.1 * F.s, 9, 2); const pos = cone.attributes.position; for (let k = 0; k < pos.count; k++) { const yy = pos.getY(k); if (yy < .5 * F.s && yy > -.5 * F.s) { pos.setX(k, pos.getX(k) * (1 + ((k * 37) % 7) / 30)); pos.setZ(k, pos.getZ(k) * (1 + ((k * 53) % 5) / 25)); } }
      cone.computeVertexNormals(); const cu = cone.attributes.uv; for (let k = 0; k < cu.count; k++) cu.setXY(k, cu.getX(k) * 4, cu.getY(k) * 1.5); geo(snow ? 'roof_snow' : 'spoil', cone, new THREE.Matrix4().makeTranslation(F.x, .55 * F.s - .05, F.z)); solids.push([F.x - R2 * .85, F.z - R2 * .85, F.x + R2 * .85, F.z + R2 * .85]); }
    else if (F.k === 'smelter' || F.k === 'mill') { const { x0, y0, x1, y1 } = F, mill = F.k === 'mill', H1 = mill ? 1.9 : 2.6, rk = snow ? 'roof_snow' : mill ? 'roof_thatch' : 'roof_slate';
      cube(mill ? 'ashlar' : 'stone', x0, 0, y0, x1, H1, y1, 64, 64, 'b'); if (mill) cube('plaster_cream', x0, H1, y0, x1, H1 + 1.3, y1, 64, 64, 'b');
      const eave = mill ? H1 + 1.3 : H1, mz = (y0 + y1) / 2, rr = 1.3;
      quad(rk, V(x0 - .2, eave - .15, y1 + .25), V(x1 + .2, eave - .15, y1 + .25), V(x1 + .2, eave + rr, mz), V(x0 - .2, eave + rr, mz), 64, 64); quad(rk, V(x1 + .2, eave - .15, y0 - .25), V(x0 - .2, eave - .15, y0 - .25), V(x0 - .2, eave + rr, mz), V(x1 + .2, eave + rr, mz), 64, 64);
      tri(mill ? 'plaster_cream' : 'stone', V(x0, eave, y0), V(x0, eave, y1), V(x0, eave + rr, mz)); tri(mill ? 'plaster_cream' : 'stone', V(x1, eave, y1), V(x1, eave, y0), V(x1, eave + rr, mz));
      cube('door', (x0 + x1) / 2 - .4, .1, y1, (x0 + x1) / 2 + .4, 1.6, y1 + .03, 32, 32, '');
      if (mill) { for (let k = 0; k < 2; k++) { const wx = x0 + 1 + k * 2; cube(r() < .55 && !day ? 'glass_lit' : 'glass', wx - .25, H1 + .4, y1, wx + .25, H1 + .95, y1 + .02, 16, 16, ''); }
        const wh = new THREE.Group(), wz = F.wz - .5; geo('wood', new THREE.TorusGeometry(1.0, .07, 4, 16).rotateY(Math.PI / 2), new THREE.Matrix4().makeTranslation(F.wx, .35, wz));
        for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; geo('beam', new THREE.BoxGeometry(.5, .08, .3), new THREE.Matrix4().makeRotationX(a).setPosition(F.wx, .35 + Math.sin(a) * 1.0, wz + Math.cos(a) * 1.0)); }
        for (let k = 0; k < 4; k++) geo('beam', new THREE.BoxGeometry(.06, 2.0, .06).rotateX(k * Math.PI / 4), new THREE.Matrix4().makeTranslation(F.wx, .35, wz)); cube('beam', F.wx - .35, .3, wz - .05, F.wx + .35, .4, y0, 32, 32, ''); void wh;
        zoneName.set(I(x0 + 1, y1), 'Mill'); }
      else { const cx = x1 - .7, cz = y0 + .7; group(() => { cube('brick', cx - .45, 0, cz - .45, cx + .45, 5.6, cz + .45, 64, 64, 'b'); cube('dark', cx - .3, 5.601, cz - .3, cx + .3, 5.61, cz + .3, 16, 16, ''); cube('stone', cx - .52, 5.4, cz - .52, cx + .52, 5.6, cz + .52, 32, 32, 'b'); });
        const mx2 = x0 + 1.2; cube('dark', mx2 - .45, .1, y1, mx2 + .45, 1.0, y1 + .02, 16, 16, ''); cube('lamp', mx2 - .3, .1, y1 + .021, mx2 + .3, .55, y1 + .03, 16, 16, ''); addLight(mx2, .7, y1 + .6, day ? 0 : 3.4, 6, 0xff7a30, 2);
        geo('dark', new THREE.ConeGeometry(.7, .6, 7), new THREE.Matrix4().makeTranslation(x0 - .8, .3, y1 - .6)); solids.push([x0 - 1.4, y1 - 1.2, x0 - .2, y1]); zoneName.set(I(x0 + 1, y1), 'Smelter'); }
      P.WORKS.push({ works: F.k, id: F.k + F.x0 + ',' + F.y0, door: [(x0 + x1) / 2, y1 + .35], x: x0, y: y0, w: x1 - x0, d: y1 - y0, F });   // the way in (works.js plans the inside)
      solids.push([x0, y0, x1, y1]); }
  }
  yield;
  // ---------- gen2: every planned building raised from its own interior plan, turned and mirrored as the town placed it ----------
  P.BENTRY = [];
  if (P.BLDS) { const outK = new Set(['bld', 'lot', 'wall', 'court']), X = { THREE, cube, quad, tri, geo, V, group, solids, day, snow, addLight, rank: P.rank | 0, sd: seed | 0, flat: XK?.roof === 'flat', plainWalls: !!XK && !XK.timber, kitName: XK ? opts.kit : null, era: XK?.name || null, chimney: XK?.chimney, paper: !!XK?.paper, out: (x, z) => !outK.has(at(Math.floor(x), Math.floor(z))) };
    // where the square is: a church tower stands at the end of the nave that faces it (1920s panel r7 2026-12-31: the tower stood at the far end, out of sight of the market)
    { let sxs = 0, szs = 0, n = 0; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (P.g[I(x, y)] === 'square') { sxs += x + .5; szs += y + .5; n++; } X.focus = n ? [sxs / n, szs / n] : [MW / 2, MH / 2]; }
    for (const b of P.BLDS) { yield; Bk.setLift(bPlat.get(b.id) ?? 0); swapIn([ownNames.get('b' + b.id), b.type], [b.x0, b.y0, b.W, b.H, (b.f || 's').toUpperCase()]);
      try { if (b.type === 'tenterground') { const cs = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (P.apr[I(x, y)] === b.id && P.g[I(x, y)] === 'yardC') cs.push([x, y]); buildTenter(b, X, cs); }
        else if (b.monument || !b.planner) { let bb = b;
          // a village raises its memorial at the side of its square in two villages of three, against a house front or by the road, not always in the middle (1920s panels r4-r6 2027-01-01: every village put the cross at the centre of its square)
          if (XK?.name === 'twenties' && (P.rank | 0) === 0 && seed % 3 !== 0) { const sqC = (x, y) => at(x, y) === 'square', side = [[0, -1], [0, 1], [-1, 0], [1, 0]][Math.floor(seed / 3) % 4], cx0 = b.x0 + b.W / 2, cy0 = b.y0 + b.H / 2; let best = null, bd = 1e9;
            for (let y = 1; y < MH - 2; y++) for (let x = 1; x < MW - 2; x++) { if (!(sqC(x, y) && sqC(x + 1, y) && sqC(x, y + 1) && sqC(x + 1, y + 1))) continue; const ex = side[0] ? x + (side[0] > 0 ? 2 : -1) : x, ey = side[1] ? y + (side[1] > 0 ? 2 : -1) : y; if (sqC(ex, ey) && sqC(ex + (side[1] ? 1 : 0), ey + (side[0] ? 1 : 0))) continue;   /* the 2x2 touches the square's edge on that side */
              const d = Math.hypot(x + 1 - cx0, y + 1 - cy0); if (d < bd && d < 9) { bd = d; best = [x, y]; } }
            if (best) bb = { ...b, x0: best[0], y0: best[1], W: 2, H: 2 }; }
          if (!(XK?.name === 'eastern' && sqFeat?.[2] === 'vcross')) buildCross(XK?.name === 'eastern' ? { ...bb, sd: seed } : bb, X); }   // (eastern panel r7 2027-01-01: two old trees in one village square: the green's own centrepiece is the one)
        else { const pl = planOf(b.planner, { seed, ...(b.opt || {}) }), S3 = buildShell(b, pl, XK?.name === 'fallen' ? { ...X, day: true, addLight: () => {} } : X); /* after the fall no hall has power: no rows of lit windows or lamps, in the walls or out among the dead */ if (XK?.patch && b.W * b.H >= 24) { const rp = rngOf(seed * 59 + b.id * 37), X0 = b.x0 + .3, X1 = b.x0 + b.W - .3, Z0 = b.y0 + .3, Z1 = b.y0 + b.H - .3;   // a salvaged hall is lived in (scrap panel r9 2026-12-31: two untouched warehouses): patched sheets, a lean-to shed, drums by it
            for (let k = 0; k < 5; k++) { const side = Math.floor(rp() * 4), t = rp(), y0 = .2 + rp() * 1.6, h = .5 + rp() * .8, w = .6 + rp() * .9, kk = ['roof_terra', 'iron', 'wood', 'boat_b'][Math.floor(rp() * 4)];
              if (side < 2) { const z = side ? Z1 : Z0, x = X0 + t * Math.max(.1, X1 - X0 - w); cube(kk, x, y0, z + (side ? -.02 : -.04), x + w, y0 + h, z + (side ? .04 : .02), 16, 16, ''); } else { const x = side === 3 ? X1 : X0, z = Z0 + t * Math.max(.1, Z1 - Z0 - w); cube(kk, x + (side === 3 ? -.02 : -.04), y0, z, x + (side === 3 ? .04 : .02), y0 + h, z + w, 16, 16, ''); } }
            const lw = 1.2, side = rp() < .5 ? 'e' : 'w', lx0 = side === 'e' ? X1 + .02 : X0 - lw - .02, lz0 = Z0 + rp() * Math.max(.1, Z1 - Z0 - 2.2);
            if (!solids.some((q) => lx0 + lw > q[0] && lx0 < q[2] && lz0 + 2 > q[1] && lz0 < q[3])) { cube('wood', lx0, 0, lz0, lx0 + lw, 1.3, lz0 + 2, 32, 32, 'b'); cube('roof_terra', lx0 - .08, 1.3, lz0 - .1, lx0 + lw + .08, 1.38, lz0 + 2.1, 32, 32, ''); cube('dark', side === 'e' ? lx0 + lw - .01 : lx0 - .01, 0, lz0 + .6, side === 'e' ? lx0 + lw + .01 : lx0 + .01, 1, lz0 + 1.1, 16, 16, ''); solids.push([lx0, lz0, lx0 + lw, lz0 + 2]); } }
          for (const e of S3.entries) P.BENTRY.push({ gen2: true, id: 'b' + b.id + e.side, bid: b.id, door: e.at, x: b.x0, y: b.y0, w: b.W, d: b.H, planner: b.planner, opt: b.opt || {}, label: b.label }); }
      } catch (err) { console.warn('gen2 building', b.type, err); }
      swapDone();
      for (let y = b.y0; y < b.y0 + b.H; y++) for (let x = b.x0; x < b.x0 + b.W; x++) if (inG(x, y) && P.bid[I(x, y)] === b.id) zoneName.set(I(x, y), b.label); }
    for (let i = 0; i < MW * MH; i++) if (P.apr[i] >= 0 && P.apronNames[P.apr[i]] && P.g[i] === 'yardC') zoneName.set(i, P.apronNames[P.apr[i]]);
    // an eastern compound stands behind its own wall (eastern panels r4-r6 2026-12-31: compounds open onto the streets): plaster under tile coping round
    // the whole plot of every big precinct, one gate on its axis on the street side
    if (XK?.paper) for (const b of P.BLDS) { if (b.W * b.H < 30 || !b.planner) continue; const mid = b.f === 's' || b.f === 'n' ? b.x0 + b.W / 2 : b.y0 + b.H / 2;
      const wallE = (x0, z0, x1, z1) => { group(() => { cube('plaster_cream', x0, 0, z0, x1, 1.9, z1, 32, 32, ''); cube('roof_slate', x0 - .06, 1.9, z0 - .06, x1 + .06, 2.05, z1 + .06, 32, 32, ''); }); solids.push([x0, z0, x1, z1]); };
      for (let y = b.y0; y < b.y0 + b.H; y++) for (let x = b.x0; x < b.x0 + b.W; x++) { if (!inG(x, y) || P.bid[I(x, y)] !== b.id) continue;
        for (const [dx, dy, sd] of [[0, 1, 's'], [0, -1, 'n'], [1, 0, 'e'], [-1, 0, 'w']]) { const nx = x + dx, ny = y + dy; if (inG(nx, ny) && P.bid[I(nx, ny)] === b.id) continue;
          if (sd === b.f && Math.abs((dy ? x + .5 : y + .5) - mid) < 1.1) continue;   // the gate
          if (b.doors.some((d) => Math.abs(d.x - x) + Math.abs(d.y - y) <= 1)) continue;   // and any door of a hall on the plot's edge
          const t = .2, [x0, z0, x1, z1] = dx > 0 ? [x + 1 - t, y, x + 1, y + 1] : dx < 0 ? [x, y, x + t, y + 1] : dy > 0 ? [x, y + 1 - t, x + 1, y + 1] : [x, y, x + 1, y + t];
          if (solids.some((q) => x0 + .02 < q[2] && x1 - .02 > q[0] && z0 + .02 < q[3] && z1 - .02 > q[1])) continue;   // a hall's own wall stands there already
          wallE(x0, z0, x1, z1); } }
      // the gate itself (eastern panels r7-r8 2026-12-31: a bare gap in the wall): a roofed gateway on two plastered piers, a red lintel and leaves stood open
      { const ns2 = b.f === 's' || b.f === 'n', gx = ns2 ? mid : b.f === 'e' ? b.x0 + b.W : b.x0, gz = ns2 ? (b.f === 's' ? b.y0 + b.H : b.y0) : mid, h = 2.5;
        group(() => { for (const sg of [-1, 1]) { const px = gx + (ns2 ? sg * 1.25 : 0), pz = gz + (ns2 ? 0 : sg * 1.25); cube('plaster_cream', px - .2, 0, pz - .2, px + .2, h, pz + .2, 32, 32, ''); solids.push([px - .2, pz - .2, px + .2, pz + .2]);
            const lx = gx + (ns2 ? sg * .75 : 0), lz = gz + (ns2 ? 0 : sg * .75); cube('cloth_red', lx - (ns2 ? .5 : .04), 0, lz - (ns2 ? .04 : .5), lx + (ns2 ? .5 : .04), h - .45, lz + (ns2 ? .04 : .5), 16, 16, ''); }
          cube('cloth_red', gx - (ns2 ? 1.3 : .12), h - .4, gz - (ns2 ? .12 : 1.3), gx + (ns2 ? 1.3 : .12), h - .2, gz + (ns2 ? .12 : 1.3), 16, 16, '');
          cube('roof_slate', gx - (ns2 ? 1.7 : .65), h, gz - (ns2 ? .65 : 1.7), gx + (ns2 ? 1.7 : .65), h + .16, gz + (ns2 ? .65 : 1.7), 32, 32, '');
          cube('roof_slate', gx - (ns2 ? 1.5 : .35), h + .16, gz - (ns2 ? .35 : 1.5), gx + (ns2 ? 1.5 : .35), h + .42, gz + (ns2 ? .35 : 1.5), 32, 32, '');
          cube('roof_slate', gx - (ns2 ? 1.6 : .08), h + .42, gz - (ns2 ? .08 : 1.6), gx + (ns2 ? 1.6 : .08), h + .55, gz + (ns2 ? .08 : 1.6), 32, 32, ''); }); } }
    // the ground round a parish church is its churchyard (fantasy panel r4-r5 2026-12-31: no graves): headstones and wooden crosses in rows on the open ground
    // within a few cells of the church, clear of doors, paths and house plots; settings without churchyards (cyber, space, eastern) keep the ground bare
    const WAYK0 = new Set(['main', 'street', 'lane', 'alley', 'square', 'road', 'bridge', 'quay']);
    // (fantasy, modern and 1920s panels r12 2026-12-31: graves scattered over open lawn, no boundary, no path to the door): the churchyard is closed by a low
    // wall with one gate on a way, nearest the church door, and a flagged path runs from the gate to the door
    if (!XK || XK.name === 'twenties' || XK.name === 'modern') for (const b of P.BLDS) { if (!/^(parish|chapel)$/.test(b.type) || b.apron === 'burial') continue; const rg = rngOf(seed * 53 + b.id * 11);
      const inS = new Set(), okC = (x, y) => { if (!inG(x, y)) return false; const kk = at(x, y); if (kk !== 'yard' && kk !== 'yardC' && kk !== 'green' && kk !== 'out') return false; return !((lotId[I(x, y)] >= 0 && P.g[I(x, y)] !== 'yardC') || P.bid?.[I(x, y)] >= 0); };
      const RY = (P.rank | 0) === 0 ? 2 : 3; for (let y = b.y0 - RY; y < b.y0 + b.H + RY; y++) for (let x = b.x0 - RY; x < b.x0 + b.W + RY; x++) if (okC(x, y)) inS.add(I(x, y));   // (1920s and modern panels r13 2026-12-31: a village churchyard bigger than the village centre)
      // only ground that touches the church or another churchyard cell joined to it: a flood out from the church walls
      { const keep = new Set(), q = []; for (const i of inS) { const x = i % MW, y = (i / MW) | 0; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inG(x + dx, y + dy) && P.bid?.[I(x + dx, y + dy)] === b.id)) { keep.add(i); q.push(i); } }
        while (q.length) { const i = q.pop(), x = i % MW, y = (i / MW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = I(x + dx, y + dy); if (inG(x + dx, y + dy) && inS.has(j) && !keep.has(j)) { keep.add(j); q.push(j); } } }
        inS.clear(); for (const i of keep) inS.add(i); }
      if (inS.size < 6) continue;
      const dr = (b.doors || [])[0], fx = dr ? dr.x + .5 : b.x0 + b.W / 2, fy = dr ? dr.y + .5 : b.y0 + b.H / 2, own = (x, y) => inG(x, y) && P.bid?.[I(x, y)] === b.id;
      let eg = null, bd = 1e9; for (const i of inS) { const x = i % MW, y = (i / MW) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!inG(nx, ny) || inS.has(I(nx, ny)) || own(nx, ny)) continue; const w = WAYK0.has(at(nx, ny)) ? 0 : 6, d = Math.hypot(x + .5 - fx, y + .5 - fy) + w; if (d < bd) { bd = d; eg = [x, y, dx, dy]; } } }
      // the path: from the gate cell to the door, one leg along each axis, through churchyard ground
      const path = new Set(); if (eg && dr) { let x = eg[0], y = eg[1]; for (let k = 0; k < 40; k++) { if (!inS.has(I(x, y))) break; path.add(I(x, y)); const tx = dr.x, ty = dr.y; if (x === tx && y === ty) break; if (x !== tx && inS.has(I(x + Math.sign(tx - x), y))) x += Math.sign(tx - x); else if (y !== ty && inS.has(I(x, y + Math.sign(ty - y)))) y += Math.sign(ty - y); else break; } }
      for (const i of path) { const x = i % MW, y = (i / MW) | 0; cube('path', x + .3, .005, y + .3, x + .7, .05, y + .7, 32, 32, ''); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (path.has(I(x + dx, y + dy)) || (eg && x === eg[0] && y === eg[1] && dx === eg[2] && dy === eg[3]) || own(x + dx, y + dy)) cube('path', dx > 0 ? x + .7 : dx < 0 ? x : x + .3, .005, dy > 0 ? y + .7 : dy < 0 ? y : y + .3, dx > 0 ? x + 1 : dx < 0 ? x + .3 : x + .7, .05, dy > 0 ? y + 1 : dy < 0 ? y + .3 : y + .7, 32, 32, ''); }
      for (const i of inS) { const x = i % MW, y = (i / MW) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (inG(nx, ny) && (inS.has(I(nx, ny)) || own(nx, ny))) continue; if (eg && eg[0] === x && eg[1] === y && eg[2] === dx && eg[3] === dy) continue;
          const t = .22, [x0, z0, x1, z1] = dx > 0 ? [x + 1 - t, y, x + 1, y + 1] : dx < 0 ? [x, y, x + t, y + 1] : dy > 0 ? [x, y + 1 - t, x + 1, y + 1] : [x, y, x + 1, y + t];
          group(() => { cube(XK ? 'brick' : 'stone', x0, 0, z0, x1, .7, z1, 64, 64, 'b'); cube('stone', x0 - .03, .7, z0 - .03, x1 + .03, .8, z1 + .03, 32, 32, ''); }); solids.push([x0, z0, x1, z1]); } }
      for (const i of inS) { const x = i % MW, y = (i / MW) | 0; if (path.has(i) || (x + y) % 2 || y % 2 || g2Doors.some((d) => Math.max(Math.abs(d.x - x), Math.abs(d.y - y)) <= 1) || rg() > .75) continue;
        const gx = x + .25 + rg() * .2, gz = y + .3; if (solids.some(([a, b2, c, d]) => a < gx + .6 && c > gx && b2 < gz + .4 && d > gz - .1)) continue;
        cube('soil', gx, 0, gz, gx + .5, .08, gz + .32, 32, 32, 'b');
        if (!XK && rg() < .45) { cube('wood', gx + .21, 0, gz - .06, gx + .29, .8, gz + .02, 32, 32, ''); cube('wood', gx + .08, .52, gz - .06, gx + .42, .6, gz + .02, 32, 32, ''); }
        else cube('ashlar_dark', gx + .1, 0, gz - .06, gx + .4, .6, gz + .03, 64, 64, '');
        solids.push([gx + .08, gz - .08, gx + .42, gz + .05]); } }
    // a 1920s town whose square had no room for the war memorial (a market hall in a street market) raises it on open square or green ground near the market
    // (1920s panel r4 2026-12-31: the town had lost its memorial); only the map holding the market draws it
    // a temple's paved court is planted and furnished (eastern rewrite panels 1-3 2027-01-01: a wide bare paved ring round every hall): pines in a row along the
    // compound wall, a pair of stone lanterns and a bronze incense burner on the path before the hall door
    if (XK?.paper) for (const b of G2B) { if (b.role !== 'worship' && b.type !== 'temple') continue; const d0 = (b.doors || [])[0], inA = (x, y) => inG(x, y) && P.apr[I(x, y)] === b.id && P.g[I(x, y)] === 'yardC', inB = (x, y) => inA(x, y) || (x >= b.x0 && x < b.x0 + b.W && y >= b.y0 && y < b.y0 + b.H && !solids.some((q) => q[0] < x + 1 && q[2] > x && q[1] < y + 1 && q[3] > y));
      const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), pine = (cx, cz, h) => { geo('wood', new THREE.CylinderGeometry(.05, .08, h * .5, 6), M4(cx, h * .25, cz)); for (let t = 0; t < 4; t++) geo(t % 2 ? 'fl_g' : 'elsteel', new THREE.ConeGeometry(.36 - t * .07, h * .26, 7), M4(cx, h * (.4 + t * .16), cz)); solids.push([cx - .3, cz - .3, cx + .3, cz + .3]); };
      const rp = rngOf(seed * 131 + b.id * 17);
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (!inA(x, y) || (x + y) % 2) continue; const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !inA(x + dx, y + dy) && at(x + dx, y + dy) !== 'bld' && P.bid?.[I(x + dx, y + dy)] !== b.id);
        if (!edge || nearDoor(x + .5, y + .5, 1.8) || g2Doors.some((d) => Math.hypot(d.x + .5 - x - .5, d.y + .5 - y - .5) < 2.5) || (d0 && Math.abs(x - d0.x) < 2 && (y - d0.y) * (d0.y - (b.y0 + b.H / 2)) >= 0)) continue;
        if (solids.some((q) => q[0] < x + .8 && q[2] > x + .2 && q[1] < y + .8 && q[3] > y + .2) || rp() < .2) continue; pine(x + .5, y + .5, 2.7 + rp() * .9); }
      // a paved way from the hall door out through the court, and a taller pair of lanterns where it leaves the court (eastern panel r6 2027-01-01: no path, no lanterns that read)
      if (d0 && inG(d0.x, d0.y)) { const sy = d0.y > b.y0 + b.H / 2 ? 1 : -1; let last = null; for (let k = 1; k < 14; k++) { const y = d0.y + sy * k; if (!inA(d0.x, y)) break; last = y; cube('flags', d0.x - .45, 0, y, d0.x + 1.45, .03, y + 1, 32, 32, ''); }
        if (last != null && Math.abs(last - d0.y) >= 4) { const lz = last + .5; for (const sx of [-1.3, 2.3]) { const lx = d0.x + sx; if (solids.some((q) => q[0] < lx + .3 && q[2] > lx - .3 && q[1] < lz + .3 && q[3] > lz - .3)) continue; cube('stone', lx - .28, 0, lz - .28, lx + .28, .16, lz + .28, 32, 32, 'b'); cube('stone', lx - .09, .16, lz - .09, lx + .09, 1.05, lz + .09, 32, 32, ''); cube('lamp', lx - .2, 1.05, lz - .2, lx + .2, 1.42, lz + .2, 16, 16, ''); for (const [ex, ez] of [[-.2, -.2], [.14, -.2], [-.2, .14], [.14, .14]]) cube('stone', lx + ex, 1.05, lz + ez, lx + ex + .06, 1.42, lz + ez + .06, 16, 16, ''); cube('roof_slate', lx - .32, 1.42, lz - .32, lx + .32, 1.56, lz + .32, 32, 32, ''); cube('stone', lx - .06, 1.56, lz - .06, lx + .06, 1.72, lz + .06, 16, 16, ''); solids.push([lx - .3, lz - .3, lx + .3, lz + .3]); if (!day) addLight(lx, 1.3, lz, 1.2, 3, 0xffb060, 1); } } }
      if (d0 && inG(d0.x, d0.y)) { const sy = d0.y > b.y0 + b.H / 2 ? 1 : -1, fx = d0.x + .5, fz = d0.y + .5 + sy * 1.6;
        for (const sx of [-1.1, 1.1]) if (inB(Math.floor(fx + sx), Math.floor(fz))) { cube('stone', fx + sx - .22, 0, fz - .22, fx + sx + .22, .12, fz + .22, 32, 32, 'b'); cube('stone', fx + sx - .07, .12, fz - .07, fx + sx + .07, .7, fz + .07, 32, 32, ''); cube('lamp', fx + sx - .15, .7, fz - .15, fx + sx + .15, .98, fz + .15, 16, 16, ''); cube('roof_slate', fx + sx - .24, .98, fz - .24, fx + sx + .24, 1.08, fz + .24, 32, 32, ''); solids.push([fx + sx - .25, fz - .25, fx + sx + .25, fz + .25]); }
        if (inB(Math.floor(fx), Math.floor(fz + sy * .6))) { const bz = fz + sy * .6; for (const a of [0, 2.1, 4.2]) cube('iron', fx + Math.cos(a) * .2 - .02, 0, bz + Math.sin(a) * .2 - .02, fx + Math.cos(a) * .2 + .02, .35, bz + Math.sin(a) * .2 + .02, 16, 16, ''); geo('iron', new THREE.CylinderGeometry(.3, .22, .34, 12), M4(fx, .5, bz)); geo('iron', new THREE.ConeGeometry(.2, .3, 8), M4(fx, .82, bz)); if (!day) addLight(fx, .9, bz, 1.2, 3, 0xff8040, 1); solids.push([fx - .32, bz - .32, fx + .32, bz + .32]); } }
    }
    // a colony hall's forecourt (space rewrite panels 1-2 2027-01-01: the hall alone on bare plating with lamp posts): benches each side of the door,
    // a lit notice screen, planters, and the rovers parked along one side of it
    if (XK?.name === 'space') for (const b of G2B) { if (b.role !== 'worship') continue; const d0 = (b.doors || [])[0]; if (!d0 || !inG(d0.x, d0.y)) continue;
      const vert = d0.y >= b.y0 + b.H || d0.y < b.y0, sg = vert ? (d0.y >= b.y0 + b.H ? 1 : -1) : (d0.x >= b.x0 + b.W ? 1 : -1), fx = d0.x + .5 + (vert ? 0 : sg * 1.2), fz = d0.y + .5 + (vert ? sg * 1.2 : 0);
      const free = (x0, z0, x1, z1) => !solids.some((q) => x0 < q[2] && x1 > q[0] && z0 < q[3] && z1 > q[1]);
      for (const s2 of [-1, 1]) { const bx = fx + (vert ? s2 * 1.6 : 0), bz = fz + (vert ? 0 : s2 * 1.6), w = vert ? .9 : .3, d = vert ? .3 : .9; if (!free(bx - w / 2, bz - d / 2, bx + w / 2, bz + d / 2)) continue;
        cube('plaster_white', bx - w / 2, .3, bz - d / 2, bx + w / 2, .38, bz + d / 2, 16, 16, ''); cube('iron', bx - w / 2 + .05, 0, bz - d / 2 + .05, bx + w / 2 - .05, .3, bz + d / 2 - .05, 16, 16, ''); solids.push([bx - w / 2, bz - d / 2, bx + w / 2, bz + d / 2]);
        const px = fx + (vert ? s2 * 2.6 : 0), pz = fz + (vert ? 0 : s2 * 2.6); if (free(px - .35, pz - .35, px + .35, pz + .35)) { cube('plaster_white', px - .35, 0, pz - .35, px + .35, .4, pz + .35, 16, 16, 'b'); cube('fl_g', px - .28, .4, pz - .28, px + .28, .62, pz + .28, 16, 16, ''); solids.push([px - .35, pz - .35, px + .35, pz + .35]); } }
      { const sd4 = ((b.id | 0) + seed) % 2 ? 1 : -1, nx = fx + (vert ? 3.6 * sd4 : 0), nz = fz + (vert ? 0 : 3.6 * sd4); if (free(nx - .4, nz - .1, nx + .4, nz + .1)) { cube('iron', nx - .04, 0, nz - .04, nx + .04, 1.2, nz + .04, 16, 16, ''); cube('iron', nx - .45, 1.2, nz - .06, nx + .45, 1.8, nz + .06, 16, 16, ''); cube('lamp', nx - .4, 1.25, nz + (vert ? .061 : -.061) * sg, nx + .4, 1.75, nz + (vert ? .07 : -.07) * sg, 16, 16, ''); solids.push([nx - .45, nz - .1, nx + .45, nz + .1]); } }
      for (let k = 0; k < 2; k++) { const sd3 = ((b.id | 0) + seed) % 2 ? 1 : -1, vx = fx + (vert ? -3.4 * sd3 : sg * (1.2 + k * 1.1)), vz = fz + (vert ? sg * (1.0 + k * 1.1) : -3.4 * sd3); if (!free(vx - .8, vz - .42, vx + .8, vz + .42)) continue; if (place('vehicle', vx, vz, vert ? 0 : Math.PI / 2, 1, false, b.id * 13 + k)) solids.push([vx - .8, vz - .42, vx + .8, vz + .42]); } }
    // an eastern village green's mark: a well, an old tree or a stone lantern, small enough to leave the green open (eastern rewrite panel 3 2027-01-01: a pavilion crowded it)
    if (XK?.name === 'eastern' && (P.rank | 0) === 0 && !P.BLDS.some((b) => b.type === 'marketcross') && P.mx > 0 && P.mx < MW && P.ey > 0 && P.ey < MH) { let best = null;
      for (let y = 2; y < MH - 6; y++) for (let x = 2; x < MW - 3; x++) { let ok = true; for (let j = 0; j < 2 && ok; j++) for (let i = 0; i < 2 && ok; i++) { const kk = at(x + i, y + j); if (kk !== 'square' && kk !== 'green' || P.bid?.[I(x + i, y + j)] >= 0) ok = false; }
        if (!ok || solids.some(([a, b2, c, d]) => a < x + 2.4 && c > x - .4 && b2 < y + 2.4 && d > y - .4) || nearDoor(x + 1, y + 1, 1.5)) continue; const dd = Math.hypot(x + 1 - P.mx - 1, y + 1 - P.ey); if (!best || dd < best[2]) best = [x, y, dd]; }
      if (best && best[2] < 16) buildCross({ x0: best[0], y0: best[1], W: 2, H: 2, f: 's', sd: seed }, X); }
    if (XK?.name === 'twenties' && !P.BLDS.some((b) => b.type === 'marketcross') && P.mx > 0 && P.mx < MW && P.ey > 0 && P.ey < MH) { let best = null;
      /* a town with a market house raises its memorial by the church, not in the market (1920s panels r27-r28 2026-12-31: the cross stood in front of the market house) */
      const chD = (P.rank | 0) >= 1 ? (G2B.find((b) => b.type === 'parish')?.doors || [])[0] : null, memT = chD && inG(chD.x, chD.y) ? [chD.x + .5, chD.y + .5] : null;
      for (let y = 2; y < MH - 6; y++) for (let x = 2; x < MW - 3; x++) { let ok = true; for (let j = 0; j < 2 && ok; j++) for (let i = 0; i < 2 && ok; i++) { const kk = at(x + i, y + j); if (kk !== 'square' && kk !== 'green' && kk !== 'yard' || P.bid?.[I(x + i, y + j)] >= 0) ok = false; }
        if (!ok || solids.some(([a, b2, c, d]) => a < x + 2.4 && c > x - .4 && b2 < y + 2.4 && d > y - .4) || nearDoor(x + 1, y + 1, 1.8)) continue; const dm = Math.hypot(x + 1 - P.mx - 1, y + 1 - P.ey), dd = memT ? Math.hypot(x + 1 - memT[0], y + 1 - memT[1]) + (dm < 7 ? 40 : 0) : dm + (at(x, y) === 'square' ? 0 : 3); if (!best || dd < best[2]) best = [x, y, dd]; }
      if (best && best[2] < 16) buildCross({ x0: best[0], y0: best[1], W: 2, H: 2, f: 's' }, X); }
    Bk.setLift(null);   /* walls, gates and graves follow the ground: they were drawn at the last building's platform height and sank into a hill (fantasy, 1920s, modern panels r25 2026-12-31: a town church with no churchyard) */
    // a castle ward is closed by a curtain wall, open only where a way comes up to it (a gateway between two piers)
    const WAYK = new Set(['main', 'street', 'lane', 'alley', 'square', 'road', 'bridge', 'quay']);
    for (const b of P.gen2.buildings) { if (b.apron !== 'ward') continue;
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (inG(nx, ny) && (P.apr[I(nx, ny)] === b.id || P.bid[I(nx, ny)] === b.id || g2Host[P.bid[I(nx, ny)]] === b.id)) continue; const nk = at(nx, ny);
          const t = .32, [x0, z0, x1, z1] = dx > 0 ? [x + 1 - t, y, x + 1, y + 1] : dx < 0 ? [x, y, x + t, y + 1] : dy > 0 ? [x, y + 1 - t, x + 1, y + 1] : [x, y, x + 1, y + t];
          if (WAYK.has(nk)) { const pier = (px, pz) => { group(() => { cube('ashlar', px - .2, 0, pz - .2, px + .2, 1.9, pz + .2, 64, 64, 'b'); cube('stone', px - .26, 1.9, pz - .26, px + .26, 2.02, pz + .26, 32, 32, ''); }); solids.push([px - .2, pz - .2, px + .2, pz + .2]); };
            for (const [sx, sy] of dx ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]]) { const ax = x + sx, ay = y + sy; if (inG(ax, ay) && P.apr[I(ax, ay)] === b.id && !WAYK.has(at(ax + dx, ay + dy))) pier(dx ? (x0 + x1) / 2 : sx > 0 ? x + 1 : x, dy ? (z0 + z1) / 2 : sy > 0 ? y + 1 : y); }
            continue; }
          group(() => { cube('ashlar', x0, 0, z0, x1, 1.5, z1, 64, 64, 'b'); for (let a = 0; a < 1; a += .5) { if (dx) cube('ashlar', x0, 1.5, y + a, x1, 1.78, y + a + .26, 64, 64, 'b'); else cube('ashlar', x + a, 1.5, z0, x + a + .26, 1.78, z1, 64, 64, 'b'); } });
          solids.push([x0, z0, x1, z1]); } } }
    // a churchyard or a friary close: a low wall with a coping, open where a way comes up; graves in the churchyard (turf mounds, wooden
    // crosses, a few ledger slabs by the church, the churchyard cross), in the close the friars' garden beds and their preaching cross before the church
    // a gate only opens onto a way that goes somewhere: a lone lane cell left over by the plan is not a way (1920s panels 3-5 2027-01-01: seed 69's gate onto grass)
    const wayMemo = new Map(), wayBig = (x0, y0) => { const k0 = I(x0, y0); if (wayMemo.has(k0)) return wayMemo.get(k0); const seen = new Set([k0]), q = [[x0, y0]]; for (let h = 0; h < q.length && seen.size < 8; h++) { const [x, y] = q[h]; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!inG(nx, ny) || seen.has(I(nx, ny)) || !WAYK.has(at(nx, ny))) continue; seen.add(I(nx, ny)); q.push([nx, ny]); } } const ok = seen.size >= 8; for (const c of seen) wayMemo.set(c, ok); return ok; };
    for (const b of G2B) { if (b.apron !== 'burial' && b.apron !== 'close' && !(XK?.paper && b.apron && b.apron !== 'market' && b.apron !== 'tenter')) continue; const cs = [], EW = !!XK?.paper;   // eastern panel r4 2026-12-31: every compound closed by a full wall above head height
      // an eastern compound's one gate: on its axis where a way meets the wall there, else at the wall cell nearest the hall's front that a way touches
      // (eastern panels r8-r9 2026-12-31: compounds whose axis met no way had no gate at all)
      let eg = null; if (EW || b.apron === 'burial') {   // (a churchyard too: modern panel r9 2026-12-31: graves open to the square, no gate)
        let bd = 1e9; const d0 = (b.doors || [])[0], fx = d0 ? d0.x + .5 : b.x0 + b.W / 2, fy = d0 ? d0.y + .5 : b.y0 + b.H / 2; for (let y = 0; y < MH; y++)   /* a churchyard's gate faces the church door (1920s panel r15 2026-12-31) */ for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!inG(nx, ny) || P.apr[I(nx, ny)] === b.id || P.bid[I(nx, ny)] === b.id || !WAYK.has(at(nx, ny)) || !wayBig(nx, ny)) continue; const d = Math.hypot(x + .5 - fx, y + .5 - fy) + (dy !== 0 ? Math.abs(x + .5 - fx) : Math.abs(y + .5 - fy)) * 2; if (d < bd) { bd = d; eg = [x, y, dx, dy]; } } }
        // no way touches the court (eastern panel r10: a compound behind a row of houses had no gate): the gate opens onto the nearest open ground instead
        if (!eg && (EW || b.apron === 'burial')) for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, nk = at(nx, ny); if (!inG(nx, ny) || P.apr[I(nx, ny)] === b.id || P.bid[I(nx, ny)] === b.id || !['yard', 'out', 'green', 'field'].includes(nk)) continue; let wd = 99; if (b.apron === 'burial') for (let k = 1; k < 9 && wd === 99; k++) { const px = nx + dx * (k - 1), py = ny + dy * (k - 1); if (!inG(px, py) || /^(bld|wall|water)$/.test(at(px, py) || '')) break; if (WAYK.has(at(px, py))) wd = k; } const d = Math.hypot(x + .5 - fx, y + .5 - fy) * (wd < 99 ? .3 : 1) + (wd < 99 ? wd : 30); if (d < bd) { bd = d; eg = [x, y, dx, dy, wd < 99 ? wd : 0]; } } } }   /* a village churchyard's gate opens toward the nearest lane and a path runs out to it (1920s rewrite panel 1 2027-01-01: the gate opened onto grass and cottage backs) */
        if (eg && b.apron === 'burial' && !eg[4]) { const OPK = new Set(['yard', 'out', 'green', 'field', 'lot']), st = I(eg[0] + eg[2], eg[1] + eg[3]), prev = new Map([[st, -1]]), q = [st]; let hit = -1;   // no lane straight out of the gate: a path finds its way over the open ground to the nearest one (1920s rewrite panel 3 2027-01-01: a gate onto grass)
          for (let h = 0; h < q.length && hit < 0 && h < 900; h++) { const c = q[h], cx = c % MW, cy = (c / MW) | 0; for (const [ddx, ddy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + ddx, ny = cy + ddy; if (!inG(nx, ny)) continue; const ni = I(nx, ny); if (prev.has(ni)) continue; const nk = at(nx, ny); if (WAYK.has(nk)) { prev.set(ni, c); hit = c; break; } if (!OPK.has(nk) || P.apr[ni] === b.id) continue; prev.set(ni, c); q.push(ni); } }
          if (hit >= 0 && OPK.has(at(eg[0] + eg[2], eg[1] + eg[3]))) { const pc = new Set(); for (let c = hit; c >= 0; c = prev.get(c)) pc.add(c); pc.add(I(eg[0] + eg[2], eg[1] + eg[3]));   /* a broad worn path, joined cell to cell, no tree left standing on it (1920s panel 5 2027-01-01: seed 69's gate still read as opening onto grass) */
            for (const c of pc) { const px = c % MW, py = (c / MW) | 0; if (WAYK.has(at(px, py))) continue; cube('path', px + .2, .015, py + .2, px + .8, .04, py + .8, 16, 16, ''); for (const [ax, ay] of [[1, 0], [0, 1]]) if (pc.has(I(px + ax, py + ay)) && !WAYK.has(at(px + ax, py + ay))) cube('path', px + .2, .015, py + .2, px + .8 + ax, .04, py + .8 + ay, 16, 16, '');
              for (const tr of treeObjs) if (tr[2].visible && Math.abs(tr[0] - px) <= 1 && Math.abs(tr[1] - py) <= 1) { tr[2].visible = false; scene.remove(tr[2]); const tx = tr[0] + .5, tz = tr[1] + .5, si = solids.findIndex((q) => Math.abs((q[0] + q[2]) / 2 - tx) < .02 && Math.abs((q[1] + q[3]) / 2 - tz) < .02); if (si >= 0) solids.splice(si, 1); } } } }
        if (eg && eg[4] > 1) for (let k = 1; k < eg[4]; k++) { const px = eg[0] + eg[2] * k, py = eg[1] + eg[3] * k; if (!['yard', 'out', 'green', 'field'].includes(at(px, py))) break; const ns = eg[3] !== 0; cube('path', px + (ns ? .3 : 0), .015, py + (ns ? 0 : .3), px + (ns ? .7 : 1), .04, py + (ns ? 1 : .7), 16, 16, ''); }
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC') continue; cs.push([x, y]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!inG(nx, ny) || P.apr[I(nx, ny)] === b.id || P.bid[I(nx, ny)] === b.id) continue; const nk = at(nx, ny);
          const GW = EW || (b.apron === 'burial' && eg), isG = eg && eg[0] === x && eg[1] === y && eg[2] === dx && eg[3] === dy; if ((WAYK.has(nk) && (!GW || isG)) || ((EW || b.apron === 'burial') && isG) || nk === 'yardC') continue;   // open to the street (a gateway) and to another precinct; an eastern compound keeps one gate on its axis
          const t = EW ? .26 : .36, [x0, z0, x1, z1] = dx > 0 ? [x + 1 - t, y, x + 1, y + 1] : dx < 0 ? [x, y, x + t, y + 1] : dy > 0 ? [x, y + 1 - t, x + 1, y + 1] : [x, y, x + 1, y + t];
          group(() => { if (EW) { cube('plaster_cream', x0, 0, z0, x1, 1.75, z1, 32, 32, ''); cube('roof_slate', x0 - .06, 1.75, z0 - .06, x1 + .06, 1.9, z1 + .06, 32, 32, ''); return; } cube(b.apron === 'burial' ? 'ashlar_dark' : 'stone', x0, 0, z0, x1, .55, z1, 64, 64, 'b'); cube('stone', x0 - .05, .55, z0 - .05, x1 + .05, .66, z1 + .05, 32, 32, '');   /* thick and capped so it reads from above, knee to chest high (1920s, modern panels r16-r19 2026-12-31: graves with no boundary, then a storey-high wall) */ }); solids.push([x0, z0, x1, z1]); } }
      if (!cs.length) continue;
      // a churchyard's gate is a lychgate, a little roofed gate, and a flagged path runs from it to the church door (1920s and modern panels r13-r14 2026-12-31: no gate, no path)
      if (!EW && b.apron === 'burial' && eg) { const [gx, gy, dx, dy] = eg, dr = (b.doors || [])[0], inA = (x, y) => inG(x, y) && P.apr[I(x, y)] === b.id && P.g[I(x, y)] === 'yardC';
        group(() => { const ns = dy !== 0, e = ns ? gy + (dy > 0 ? 1 : 0) : gx + (dx > 0 ? 1 : 0);
          for (const t of [.08, .92]) { const [px, pz] = ns ? [gx + t, e] : [e, gy + t]; cube('wood', px - .06, 0, pz - .06, px + .06, 1.5, pz + .06, 32, 32, ''); }
          if (ns) { cube(snow ? 'roof_snow' : 'roof_slate', gx - .15, 1.5, e - .4, gx + 1.15, 1.62, e + .4, 32, 32, ''); cube('roof_slate', gx - .15, 1.62, e - .06, gx + 1.15, 1.8, e + .06, 32, 32, ''); }
          else { cube(snow ? 'roof_snow' : 'roof_slate', e - .4, 1.5, gy - .15, e + .4, 1.62, gy + 1.15, 32, 32, ''); cube('roof_slate', e - .06, 1.62, gy - .15, e + .06, 1.8, gy + 1.15, 32, 32, ''); } });
        if (dr) { /* the shortest way through the churchyard from the gate to the door, a broad gravel path (1920s, modern panels r20-r23 2026-12-31: no path seen from above) */
          const tgt = (x, y) => Math.abs(x - dr.x) + Math.abs(y - dr.y) <= 1, prev = new Map([[I(gx, gy), -1]]), q = [[gx, gy]]; let end = null;
          while (q.length && !end) { const [x, y] = q.shift(); if (tgt(x, y)) { end = [x, y]; break; } for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + ax, ny = y + ay, ii = I(nx, ny); if (!inA(nx, ny) || prev.has(ii)) continue; prev.set(ii, I(x, y)); q.push([nx, ny]); } }
          const seen = new Set(); if (end) { let c = I(end[0], end[1]); while (c !== -1 && c !== undefined) { seen.add(c); c = prev.get(c); } }
          for (const c of seen) { const x = c % MW, y = (c / MW) | 0; cube('path', x + .2, .005, y + .2, x + .8, .04, y + .8, 32, 32, '');
            for (const [ax, ay] of [[1, 0], [0, 1]]) if (seen.has(I(x + ax, y + ay))) cube('path', x + .2, .005, y + .2, x + .8 + ax, .04, y + .8 + ay, 32, 32, '');
            if (tgt(x, y)) cube('path', Math.min(x, dr.x) + .2, .005, Math.min(y, dr.y) + .2, Math.max(x, dr.x) + .8, .04, Math.max(y, dr.y) + .8, 32, 32, ''); }
          b._path = seen; } }
      if (EW && eg) { const [gx, gy, dx, dy] = eg, ns = dy !== 0, ez = gy + (dy > 0 ? 1 : 0), ex = gx + (dx > 0 ? 1 : 0);   // the gateway: plastered piers, red leaves standing open, under a broad two-tier tiled gate roof with its ridge ends raised (eastern panels r15-r17 2026-12-31: no roofed gate seen from above)
        group(() => { if (ns) { for (const px of [gx - .12, gx + .9]) cube('plaster_cream', px, 0, ez - .2, px + .22, 2.3, ez + .2, 32, 32, ''); cube('cloth_red', gx + .1, 1.95, ez - .12, gx + .9, 2.15, ez + .12, 16, 16, ''); for (const [px, s2] of [[gx + .1, 1], [gx + .9, -1]]) cube('cloth_red', Math.min(px, px + s2 * .05), 0, ez - .02 - (dy > 0 ? 0 : .38), Math.max(px, px + s2 * .05), 1.9, ez + .02 + (dy > 0 ? .38 : 0), 16, 16, ''); cube(snow ? 'roof_snow' : 'roof_slate', gx - .7, 2.3, ez - .9, gx + 1.7, 2.46, ez + .9, 32, 32, ''); cube(snow ? 'roof_snow' : 'roof_slate', gx - .55, 2.46, ez - .55, gx + 1.55, 2.66, ez + .55, 32, 32, ''); cube('roof_slate', gx - .75, 2.66, ez - .1, gx + 1.75, 2.84, ez + .1, 32, 32, ''); for (const e2 of [gx - .75, gx + 1.6]) cube('roof_slate', e2, 2.84, ez - .1, e2 + .15, 2.98, ez + .1, 16, 16, ''); cube('plaster_cream', gx - .12, 2.1, ez - .45, gx + 1.12, 2.3, ez + .45, 32, 32, ''); solids.push([gx - .12, ez - .2, gx + .1, ez + .2], [gx + .9, ez - .2, gx + 1.12, ez + .2]); }
          else { for (const pz of [gy - .12, gy + .9]) cube('plaster_cream', ex - .2, 0, pz, ex + .2, 2.3, pz + .22, 32, 32, ''); cube('cloth_red', ex - .12, 1.95, gy + .1, ex + .12, 2.15, gy + .9, 16, 16, ''); cube(snow ? 'roof_snow' : 'roof_slate', ex - .9, 2.3, gy - .7, ex + .9, 2.46, gy + 1.7, 32, 32, ''); cube(snow ? 'roof_snow' : 'roof_slate', ex - .55, 2.46, gy - .55, ex + .55, 2.66, gy + 1.55, 32, 32, ''); cube('roof_slate', ex - .1, 2.66, gy - .75, ex + .1, 2.84, gy + 1.75, 32, 32, ''); for (const e2 of [gy - .75, gy + 1.6]) cube('roof_slate', ex - .1, 2.84, e2, ex + .1, 2.98, e2 + .15, 16, 16, ''); cube('plaster_cream', ex - .45, 2.1, gy - .12, ex + .45, 2.3, gy + 1.12, 32, 32, ''); solids.push([ex - .2, gy - .12, ex + .2, gy + .1], [ex - .2, gy + .9, ex + .2, gy + 1.12]); } }); }
      const bx0 = b.x0, by0 = b.y0, bx1 = b.x0 + b.W, by1 = b.y0 + b.H, dn = (x, y) => g2Doors.some((d) => Math.max(Math.abs(d.x - x), Math.abs(d.y - y)) <= 2), rr = rngOf(seed * 31 + b.id * 7);
      const frontOf = (x, y) => b.f === 's' ? y >= by1 : b.f === 'n' ? y < by0 : b.f === 'e' ? x >= bx1 : x < bx0, ring = (x, y) => x >= bx0 - 1 && x <= bx1 && y >= by0 - 1 && y <= by1;
      const mx = Math.min(...cs.map((c) => c[0])), my = Math.min(...cs.map((c) => c[1]));
      // the cross: before the church door (a churchyard cross, the friars' preaching cross), on the front ground two cells out
      const fr = cs.filter(([x, y]) => frontOf(x, y) && !ring(x, y) && !dn(x, y));
      const STELE = XK && XK.stele;   // a setting without crosses: upright memorial stones
      if (fr.length) { const [cx, cy] = fr[Math.floor(fr.length / 2)]; if (STELE) { cube('ashlar', cx + .15, 0, cy + .15, cx + .85, .2, cy + .85, 64, 64, 'b'); cube('ashlar_dark', cx + .3, .2, cy + .4, cx + .7, 1.9, cy + .6, 64, 64, ''); cube('stone', cx + .26, 1.9, cy + .36, cx + .74, 2.0, cy + .64, 32, 32, ''); solids.push([cx + .1, cy + .1, cx + .9, cy + .9]); } else { for (let k = 0; k < 2; k++) cube('ashlar', cx + .1 + k * .1, k * .16, cy + .1 + k * .1, cx + .9 - k * .1, (k + 1) * .16, cy + .9 - k * .1, 64, 64, 'b');
        cube('ashlar', cx + .42, .32, cy + .42, cx + .58, 2.3, cy + .58, 64, 64, 'b'); cube('ashlar', cx + .28, 1.9, cy + .44, cx + .72, 2.02, cy + .56, 64, 64, ''); solids.push([cx + .1, cy + .1, cx + .9, cy + .9]); } }
      const crossAt = fr.length ? fr[Math.floor(fr.length / 2)] : null;
      // the chronicle: the war dead remembered at the churchyard cross, a wreath on its shaft and fresh flowers at its foot
      if (crossAt && CH && CH.memorial && b.apron === 'burial') { const [cx, cy] = crossAt; P.chronAt.memorial = [cx + .5, cy + .5]; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; cube(k % 2 ? 'fl_g' : 'fl_r', cx + .5 + Math.cos(a) * .16 - .04, 1.45, cy + .5 + Math.sin(a) * .16 - .04, cx + .5 + Math.cos(a) * .16 + .04, 1.55, cy + .5 + Math.sin(a) * .16 + .04, 16, 16, ''); }
        for (const [ox, oz, k] of [[.2, .95, 'fl_y'], [.55, .98, 'fl_w'], [.78, .92, 'fl_r']]) cube(k, cx + ox - .07, 0, cy + oz - .04, cx + ox + .07, .1, cy + oz + .06, 16, 16, ''); }
      // graves come up to the church walls, only the ground before a door is kept clear (1920s panel 5, modern panel 3 2027-01-01: churchyards bare but for a row along the wall)
      const dn1 = (x, y) => g2Doors.some((d) => Math.max(Math.abs(d.x - x), Math.abs(d.y - y)) <= 1);
      for (const [x, y] of cs) { if ((b.apron === 'burial' ? dn1(x, y) : ring(x, y) || dn(x, y)) || crossAt && Math.abs(x - crossAt[0]) <= 1 && Math.abs(y - crossAt[1]) <= 1) continue;
        if (b.apron === 'burial') { if (((y - my) % 2 && rr() < .45) || (b._path && b._path.has(I(x, y))) || rr() > .85) continue;   /* denser, less even rows (1920s rewrite panels 1-4 2027-01-01: the deep side bare lawn) */   /* rows of graves across the whole yard, the path kept clear (1920s panel r14 2026-12-31: graves only along the wall) */ const k = rr(), gx = x + .2 + rr() * .2, gz = y + .25;
          if (k < .3) cube('soil', gx, 0, gz, gx + .55, .14, gz + .34, 32, 32, 'b');   // a fresh mound, low enough to step over
          else if (k < .82 && STELE) { cube('soil', gx, 0, gz, gx + .55, .1, gz + .34, 32, 32, 'b'); cube('ashlar_dark', gx + .12, 0, gz - .07, gx + .44, .62, gz + .03, 64, 64, ''); solids.push([gx + .1, gz - .09, gx + .46, gz + .05]); }
          else if (k < .82 && opts.townKit === 'japanese') { cube('ashlar', gx + .04, 0, gz - .14, gx + .52, .12, gz + .3, 32, 32, ''); cube('ashlar_dark', gx + .14, .12, gz - .06, gx + .42, .24, gz + .2, 32, 32, ''); cube('ashlar_dark', gx + .19, .24, gz - .01, gx + .37, .86, gz + .15, 32, 32, ''); solids.push([gx + .02, gz - .16, gx + .54, gz + .32]); }   // a Japanese haka: a narrow stone pillar on two steps (builder playtest 2027-01-01: Christian crosses round a Buddhist temple)
          else if (k < .82 && opts.townKit === 'korean') { geo('cloth_green', new THREE.SphereGeometry(.34, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .6, 1), new THREE.Matrix4().makeTranslation(gx + .28, 0, gz + .1)); cube('ashlar', gx + .16, 0, gz + .42, gx + .4, .14, gz + .56, 32, 32, ''); solids.push([gx - .06, gz - .24, gx + .62, gz + .44]); }   // a Korean grave: a round turf mound with a low stone table before it
          else if (k < .82 && /^(twenties|modern)$/.test(XK?.name || '')) { cube('soil', gx, 0, gz, gx + .55, .1, gz + .34, 32, 32, 'b'); const hk = rr() < .6 ? 'ashlar' : 'ashlar_dark'; cube(hk, gx + .06, 0, gz - .1, gx + .5, .7, gz + .04, 64, 64, ''); cube(hk, gx + .1, .7, gz - .09, gx + .46, .78, gz + .03, 32, 32, ''); solids.push([gx + .04, gz - .12, gx + .52, gz + .06]); }   // a stone headstone, broad enough to read from above (1920s panel 5, modern panel 3 2027-01-01: churchyards read bare)
          else if (k < .82) { cube('soil', gx, 0, gz, gx + .55, .1, gz + .34, 32, 32, 'b'); cube('wood', gx + .23, 0, gz - .07, gx + .33, .9, gz + .03, 32, 32, ''); cube('wood', gx + .08, .58, gz - .07, gx + .48, .68, gz + .03, 32, 32, ''); solids.push([gx + .2, gz - .09, gx + .36, gz + .05]); }   // a wooden cross at the head
          else { cube('ashlar_dark', gx - .05, 0, gz - .05, gx + .6, .12, gz + .4, 64, 64, 'b'); } }   // a ledger slab, flat in the turf
        else if (!frontOf(x, y)) { if ((x - mx) % 3 === 2 || (y - my) % 3 === 2) continue;   // garden beds two cells square, paths between
          cube('soil', x + .06, 0, y + .06, x + .94, .1, y + .94, 32, 32, 'b'); for (let k = 0; k < 3; k++) cube(rr() < .5 ? 'fl_g' : 'cloth_green', x + .15, .1, y + .2 + k * .28, x + .85, .2 + rr() * .1, y + .3 + k * .28, 16, 16, ''); } } }
    // a yew or two in every churchyard, by the path or the gate side (1920s rewrite panels 1-4 2027-01-01: bare lawn, no yew)
    if (!XK || /^(twenties|modern)$/.test(XK.name || '')) for (const b of G2B) { if (b.apron !== 'burial') continue; const ry = rngOf(seed * 97 + (b.id | 0) * 13), cells = [];
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const i = I(x, y); if (P.apr[i] !== b.id || P.g[i] !== 'yardC' || (b._path && b._path.has(i))) continue; if (x >= b.x0 - 1 && x <= b.x0 + b.W && y >= b.y0 - 1 && y <= b.y0 + b.H) continue; if (solids.some((q) => x + .2 < q[2] && x + .8 > q[0] && y + .2 < q[3] && y + .8 > q[1])) continue; cells.push([x, y]); }
      for (let k = 0, n = Math.min(cells.length, 1 + Math.floor(ry() * 2)); k < n; k++) { const j = Math.floor(ry() * cells.length), [x, y] = cells.splice(j, 1)[0], cx = x + .5, cz = y + .5, h = 1.6 + ry() * .8; Bk.setLift(hAt(cx, cz));
        cube('beam', cx - .09, 0, cz - .09, cx + .09, .6, cz + .09, 16, 16, ''); geo('elsteel', new THREE.SphereGeometry(.62, 10, 8).scale(1, h / 1.2, 1), new THREE.Matrix4().makeTranslation(cx, .5 + h * .45, cz)); geo('fl_g', new THREE.SphereGeometry(.45, 8, 6).scale(1, h / 1.3, 1), new THREE.Matrix4().makeTranslation(cx + .15, .65 + h * .45, cz - .1)); solids.push([cx - .4, cz - .4, cx + .4, cz + .4]); } }
    Bk.setLift(null); }
  if (false) { const pg = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y); if (!['street', 'main', 'alley', 'square', 'lane'].includes(k) || r() > (k === 'square' ? .015 : .035)) continue;
      const sz = .6 + r() * .7, g = new THREE.PlaneGeometry(sz, sz * .7); g.rotateX(-Math.PI / 2); g.rotateY(r() * 3); g.translate(x + .5, .006, y + .5); pg.push(g); }
    if (pg.length) { const m = new THREE.Mesh(mergeGeometries(pg), new THREE.MeshStandardMaterial({ map: tex('m/puddle'), alphaTest: .5, roughness: .12, metalness: .15, color: day ? 0xffffff : 0x8090b0 })); m.receiveShadow = true; scene.add(m); } }
  // the drowned world (kit variant flooded): the sea stands in the streets, a hand deep over the paving, up against every wall
  // (setting pictures 2027-01-01: a drowned world's walk-in town looked like any other)
  if (opts.mood === 'flooded') { const hs = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) hs.push(hAt(x + .5, y + .5)); hs.sort((a, b) => a - b);
    const lvl = hs[Math.floor(hs.length * .6)] + .06;   // the low streets stand in water, the rises stay dry (towns roll a hand or two)
    const g = new THREE.PlaneGeometry(MW + 40, MH + 40); g.rotateX(-Math.PI / 2); g.translate(MW / 2, lvl, MH / 2);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (MW + 40) / 3, uv.getY(i) * (MH + 40) / 3);   // the ripple picture at the size the canals use
    const wt = tex('m/water').clone(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.needsUpdate = true;
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: day ? 0x47847e : 0x2a4a5c, emissive: day ? 0x35706e : 0x1c3c50, emissiveMap: wt, transparent: true, opacity: .7, roughness: .1, metalness: .1, depthWrite: false })); m.receiveShadow = true; scene.add(m); }
  // tufts and flowers where grass meets paving
  { const tm = new THREE.MeshStandardMaterial({ map: tex('m/tuft'), alphaTest: .5, side: THREE.DoubleSide, roughness: 1, color: snow ? 0xdde4ee : autumn ? 0xd8b060 : 0xffffff });
    const tg = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y); if (!(k === 'yard' || k === 'yardC' || k === 'out')) continue; if (XK?.name === 'space' || (XK?.name === 'cyber' && k !== 'out')) continue;   // no weeds in plated or paved ground (cyber and space panels r3)
      const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !['yard', 'yardC', 'out'].includes(at(x + dx, y + dy)));
      for (let n = 0; n < (edge ? 5 : 2); n++) { const px = x + r(), pz = y + r(); for (const a of [0, Math.PI / 2]) { const g = new THREE.PlaneGeometry(.32, .24); g.rotateY(a + r()); g.translate(px, .12 + hAt(px, pz), pz); tg.push(g); } } }
    if (tg.length) { const tmM = new THREE.Mesh(mergeGeometries(tg), tm); tmM.receiveShadow = true; scene.add(tmM); } }
  // crops in rows on the fields; each strip runs its own way; stubble in autumn, nothing showing under snow
  if (!snow) { const cm = new THREE.MeshStandardMaterial({ map: tex('m/tuft'), alphaTest: .5, side: THREE.DoubleSide, roughness: 1, color: autumn ? 0xc8a050 : 0xc8e078 }), cg = [], h = autumn ? .14 : .3;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'field' || XK?.name === 'space') continue; const ns = ((Math.floor(x / 18) * 7 + Math.floor(y / 16) * 3 + seed) % 2) === 0;   /* one way across a whole furlong (fantasy panels r20-r23 2026-12-31: a chequerboard of small blocks) */   /* a colony's crops are all under its tunnels (space panel r17 2026-12-31: green rows showing in the open) */
      const cut = fieldCut(x, y), inCut = (px, pz) => { if (!cut) return false; const [a, b, c] = cut, sg = (p, q, r2) => (p[0] - r2[0]) * (q[1] - r2[1]) - (q[0] - r2[0]) * (p[1] - r2[1]), pt = [px, pz], d1 = sg(pt, a, b), d2 = sg(pt, b, c), d3 = sg(pt, c, a); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); };
      for (const o of [.125, .375, .625, .875]) for (let t = .08; t < 1; t += .17) { const px = x + (ns ? o : t), pz = y + (ns ? t : o); if (inCut(px, pz)) continue; for (const a of [0, Math.PI / 2]) { const g = new THREE.PlaneGeometry(.32, h);   /* denser rows (fantasy panel r5 2027-01-01: village fields still half bare brown) */ g.rotateY(a + .4); g.translate(px, hAt(px, pz) + h / 2, pz); cg.push(g); } } }
    if (cg.length) { const m = new THREE.Mesh(mergeGeometries(cg), cm); m.receiveShadow = true; scene.add(m); }
    // ridge and furrow (fantasy panel r4 2026-12-31: fields read as bare brown patches): low ridges along each strip's way, two to a cell
    if (!XK || XK.name === 'eastern') { const rg = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'field') continue; if (fieldCut(x, y)) continue; const ns = ((Math.floor(x / 18) * 7 + Math.floor(y / 16) * 3 + seed) % 2) === 0;   /* one way across a whole furlong (fantasy panels r20-r23 2026-12-31: a chequerboard of small blocks) */
        for (const o of [.25, .75]) { const g = new THREE.BoxGeometry(ns ? .22 : 1, .07, ns ? 1 : .22); g.translate(x + (ns ? o : .5), hAt(x + .5, y + .5) + .035, y + (ns ? .5 : o)); rg.push(g); } }
      if (rg.length) { const m = new THREE.Mesh(mergeGeometries(rg), new THREE.MeshStandardMaterial({ color: autumn ? 0x7a6040 : 0x5e4a30, roughness: 1 })); m.receiveShadow = true; m.castShadow = true; scene.add(m); } } }
  // salvage along the rampart (scrap panels r6-r7 2026-12-31: no wrecks anywhere, a clean concrete wall): car hulks on their bellies and sheets of rusted
  // panel stood against the wall's inner face, every few cells
  // a salvage yard (scrap rewrite panel 1 2027-01-01: nothing showed salvage work, only tidy barrels and whole parked cars): a heap of stripped car bodies,
  // a tyre mound, a gantry hoist with a body hanging from it, sorted sheet and pipe and a welding bench, on the nearest free 4x4 open ground to the market
  P.SALVW = null;
  // the hall's yard is crowded by the town (scrap panel r10 2027-01-01: halls alone in bare dirt yards): sheet shacks, stalls under tarps, drum and tyre piles on its open ground, clear of doors and the way in
  if (XK?.name === 'scrap') for (const b of G2B) { if (b.role !== 'worship') continue; const rh = rngOf(seed * 41 + (b.id | 0) * 7), TP = ['cloth_red', 'cloth_teal', 'cloth_ochre'], SK = ['roof_terra', 'iron', 'wood', 'boat_b'];
    for (let y = Math.max(0, b.y0 - 6); y < Math.min(MH - 1, b.y0 + b.H + 6); y++) for (let x = Math.max(0, b.x0 - 6); x < Math.min(MW - 1, b.x0 + b.W + 6); x++) { const i = I(x, y); if (at(x, y) !== 'yard' || P.bid?.[i] >= 0 || lotId[i] >= 0) continue; if ((x * 3 + y * 5 + seed) % 2 || rh() < .2) continue;
      if (nearDoor(x + .5, y + .5, 2.2) || g2Doors.some((d) => Math.abs(d.x - x) + Math.abs(d.y - y) < 3) || solids.some((q) => q[0] < x + 1 && q[2] > x && q[1] < y + 1 && q[3] > y)) continue;
      const k = Math.floor(rh() * 4), x0 = x + .1, z0 = y + .1;
      if (k === 0) { cube(SK[Math.floor(rh() * 4)], x0, 0, z0, x0 + .8, .9, z0 + .8, 32, 32, 'b'); cube('roof_terra', x0 - .08, .9, z0 - .08, x0 + .88, .96, z0 + .88, 16, 16, ''); cube('dark', x0 + .3, 0, z0 - .005, x0 + .55, .65, z0, 8, 8, ''); }
      else if (k === 1) { for (const [a2, c2] of [[0, 0], [.75, 0], [0, .75], [.75, .75]]) cube('iron', x0 + a2, 0, z0 + c2, x0 + a2 + .05, .85, z0 + c2 + .05, 8, 8, ''); cube(TP[Math.floor(rh() * 3)], x0 - .05, .85, z0 - .05, x0 + .85, .9, z0 + .85, 16, 16, ''); cube('wood', x0 + .1, .45, z0 + .2, x0 + .7, .5, z0 + .6, 16, 16, ''); }
      else if (k === 2) { for (let q = 0; q < 3; q++) geo(q === 1 ? 'boat_r' : 'iron', new THREE.CylinderGeometry(.16, .16, .45, 10), new THREE.Matrix4().makeTranslation(x0 + .2 + q * .25, .225, z0 + .3 + (q % 2) * .25)); }
      else { for (let q = 0; q < 4; q++) geo('dark', new THREE.TorusGeometry(.18, .07, 6, 10).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(x0 + .4 + (q % 2) * .05, .07 + q * .13, z0 + .4)); }
      solids.push([x, y, x + 1, y + 1]); } }
  if (XK?.name === 'scrap') { const rs = rngOf(seed * 577 + 31), OK4 = new Set(['out', 'yard', 'lot']), mcx = P.mx > 0 && P.mx < MW ? P.mx : MW / 2, mcy = P.ey > 0 && P.ey < MH ? P.ey : MH / 2; let best = null;
    for (let y = 2; y < MH - 6; y++) for (let x = 2; x < MW - 6; x++) { let ok = true; for (let j = 0; j < 4 && ok; j++) for (let i = 0; i < 4 && ok; i++) if (!OK4.has(at(x + i, y + j))) ok = false; if (!ok) continue;
      if (solids.some((q) => x + .1 < q[2] && x + 3.9 > q[0] && y + .1 < q[3] && y + 3.9 > q[1]) || nearDoor(x + 2, y + 2, 3)) continue; const d = Math.hypot(x + 2 - mcx, y + 2 - mcy) + rs() * 4; if (!best || d < best[2]) best = [x, y, d]; }
    if (best) { const [x0, z0] = best, M = (px, py, pz, ry = 0, rz = 0) => new THREE.Matrix4().makeTranslation(px, py, pz).multiply(new THREE.Matrix4().makeRotationY(ry)).multiply(new THREE.Matrix4().makeRotationZ(rz)), BODY = ['boat_r', 'boat_b', 'boat_g', 'boat_w', 'iron', 'copper'], fl = rs() < .5, X = (u) => fl ? x0 + 4 - u : x0 + u;
      // the heap of bodies, crushed and stacked askew
      for (let k = 0, n = 4 + Math.floor(rs() * 3); k < n; k++) { const lvl = k < 3 ? 0 : k < 5 ? 1 : 2, px = X(.9 + (k % 3) * .25 + rs() * .3), pz = z0 + .8 + (k % 3) * .75 + rs() * .2, py = .2 + lvl * .36; const ry = rs() * .6 - .3 + (k % 2) * Math.PI / 2 * (lvl ? 1 : 0), rz = (rs() - .5) * .25, bk = BODY[Math.floor(rs() * BODY.length)], flip = rs() < .25; geo(bk, new THREE.BoxGeometry(1.5, .3, .68), M(px, py, pz, ry, rz + (flip ? Math.PI : 0))); if (!flip) { geo(bk, new THREE.BoxGeometry(.72, .22, .6), M(px, py + .26, pz, ry, rz)); geo('dark', new THREE.BoxGeometry(.76, .12, .62), M(px, py + .28, pz, ry, rz)); } }
      // the tyre mound
      for (let k = 0; k < 9; k++) { const a = k * 2.4, r0 = k < 5 ? .38 : k < 8 ? .2 : 0, lvl = k < 5 ? 0 : k < 8 ? 1 : 2; geo('dark', new THREE.TorusGeometry(.2, .08, 6, 12).rotateX(Math.PI / 2 + (rs() - .5) * .4), M(X(3.2) + Math.cos(a) * r0, .08 + lvl * .16, z0 + .7 + Math.sin(a) * r0)); }
      // the gantry hoist with a body on its chain
      { const gx = X(3.1), gz = z0 + 2.7; for (const dz of [-.7, .7]) { geo('iron', new THREE.BoxGeometry(.07, 2.1, .07), M(gx - .45, 1, gz + dz, 0, .22)); geo('iron', new THREE.BoxGeometry(.07, 2.1, .07), M(gx + .45, 1, gz + dz, 0, -.22)); } cube('iron', gx - .05, 2, gz - .8, gx + .05, 2.1, gz + .8, 16, 16, ''); cube('dark', gx - .015, 1.1, gz - .015, gx + .015, 2, gz + .015, 16, 16, ''); geo(BODY[Math.floor(rs() * 4)], new THREE.BoxGeometry(.66, .34, 1.4), M(gx, .95, gz, .15, .12)); }
      // sorted sheet and pipe, and a welding bench with a spark
      for (let k = 0; k < 3; k++) cube(['roof_terra', 'iron', 'roof_flat'][k], X(.35 + k * .02) - .3, k * .09, z0 + 3.2 - .45, X(.35 + k * .02) + .3, k * .09 + .08, z0 + 3.2 + .45, 16, 16, '');
      for (let k = 0; k < 5; k++) geo('lead', new THREE.CylinderGeometry(.06, .06, 1.6, 8).rotateX(Math.PI / 2), M(X(1.2) + (k % 3) * .13, .07 + Math.floor(k / 3) * .12, z0 + 3.4));
      { const bx = X(2.1), bz = z0 + 3.5; cube('wood', bx - .45, .55, bz - .22, bx + .45, .62, bz + .22, 16, 16, ''); for (const [dx, dz] of [[-.4, -.18], [.4, -.18], [-.4, .18], [.4, .18]]) cube('iron', bx + dx - .03, 0, bz + dz - .03, bx + dx + .03, .55, bz + dz + .03, 16, 16, ''); cube('lamp', bx + .1, .62, bz - .04, bx + .16, .68, bz + .02, 16, 16, ''); geo('lead', new THREE.CylinderGeometry(.13, .13, .7, 10), M(bx - .7, .35, bz)); }
      solids.push([x0 + .3, z0 + .3, x0 + 3.7, z0 + 3.7]); P.SALVW = [[X(2.1), z0 + 3.95], [X(3.1), z0 + 3.95], [x0 - .3, z0 + 2], [x0 + 4.3, z0 + 1.5]]; } }   // where its hands stand (scrap panels r4-r7: a yard with nobody working it)
  if ((XK?.name === 'scrap' || XK?.name === 'fallen')) { const rw = rngOf(seed * 13 + 77), cand = [], OPN = new Set(['out', 'yard', 'yardC', 'lot', 'field', 'lane', 'alley']);
    for (let y = 2; y < MH - 2; y++) for (let x = 2; x < MW - 2; x++) { if (!OPN.has(at(x, y))) continue; const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => at(x + dx, y + dy) === 'wall'); if (nb) cand.push([x, y, nb, rw()]); }
    cand.sort((a, b) => a[3] - b[3]); let hulks = 0, sheets = 0;
    for (const [x, y, [dx, dy]] of cand) { if (hulks >= 8 && sheets >= 26) break; const onWay = ['lane', 'alley'].includes(at(x, y)); const cx = x + .5, cz = y + .5;
      if (solids.some((q) => cx + .7 > q[0] && cx - .7 < q[2] && cz + .7 > q[1] && cz - .7 < q[3]) || nearDoor(cx, cz, 1.5)) continue;
      const along = dy !== 0;   // the wall runs along x when it lies north or south
      if (hulks < 8 && !onWay && rw() < .45) { hulks++; const L = .72, Wd = .34, ox = along ? 0 : -dx * .1, oz = along ? -dy * .1 : 0, bx0 = cx + ox - (along ? L : Wd), bx1 = cx + ox + (along ? L : Wd), bz0 = cz + oz - (along ? Wd : L), bz1 = cz + oz + (along ? Wd : L);
        // a car shell that reads as a car (scrap panel r9 2026-12-31: the box hulks read as crates): faded paint over rust, a cab with its glass gone, wheels on some corners
        const pk = ['boat_r', 'boat_b', 'boat_g', 'boat_w', 'roof_terra'][Math.floor(rw() * 5)], u0 = along ? bx0 : bz0, u1 = along ? bx1 : bz1, w0 = along ? bz0 : bx0, w1 = along ? bz1 : bx1;
        const C2 = (a0, a1, y0, y1, b0, b1, k) => along ? cube(k, a0, y0, b0, a1, y1, b1, 32, 32, '') : cube(k, b0, y0, a0, b1, y1, a1, 32, 32, '');
        C2(u0, u1, .1, .4, w0, w1, pk); C2(u0 + .02, u1 - .02, .02, .1, w0 + .04, w1 - .04, 'roof_terra');   // the body on its sills
        const c0 = u0 + (u1 - u0) * .3, c1 = u0 + (u1 - u0) * .78; C2(c0, c1, .4, .66, w0 + .05, w1 - .05, pk); C2(c0 + .05, c1 - .05, .44, .62, w0 + .03, w1 - .03, 'dark');   // the cab, its windows empty
        C2(c0 - .02, c1 + .02, .66, .69, w0 + .04, w1 - .04, rw() < .5 ? 'roof_terra' : pk);
        for (const [ua, wa] of [[u0 + .2, w0], [u1 - .2, w0], [u0 + .2, w1], [u1 - .2, w1]]) if (rw() < .55) { const g = new THREE.CylinderGeometry(.13, .13, .08, 10); if (along) g.rotateX(Math.PI / 2); else g.rotateZ(Math.PI / 2); geo('dark', g, new THREE.Matrix4().makeTranslation(along ? ua : wa, .13, along ? wa : ua)); }
        solids.push([bx0, bz0, bx1, bz1]); continue; }
      if (sheets < 26) { sheets++; const k = ['roof_terra', 'iron', 'roof_terra', 'wood'][Math.floor(rw() * 4)], hgt = 1.1 + rw() * .6, ex = cx + dx * .42, ez = cz + dy * .42;
        cube(k, along ? x + .05 : ex - .05, 0, along ? ez - .05 : y + .05, along ? x + .95 : ex + .05, hgt, along ? ez + .05 : y + .95, 32, 32, '');
        solids.push([along ? x : ex - .1, along ? ez - .1 : y, along ? x + 1 : ex + .1, along ? ez + .1 : y + 1]); } } }
  // no open water under a thin sky (space panel r6-r7 2026-12-31: an open canal across the colony): the channel runs in a sealed conduit, a low plated housing with lit inspection strips
  if (XK?.name === 'space') for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y); if (k !== 'river' && k !== 'stream' && k !== 'ditch') continue;
    cube('plaster_white', x, 0, y, x + 1, .42, y + 1, 32, 32, ''); cube('iron', x, .42, y, x + 1, .46, y + 1, 32, 32, '');
    if ((x + y) % 3 === 0) cube('lamp', x + .35, .46, y + .35, x + .65, .48, y + .65, 16, 16, ''); }
  // a colony grows nothing in the open air (space panel r4 2026-12-31): every field strip lies under a pressurised glass tunnel running its way, ribbed each cell
  if (XK?.name === 'space') { const tg = [], rg = [], R0 = .48;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (at(x, y) !== 'field') continue; const ns = ((Math.floor(x / 18) * 7 + Math.floor(y / 16) * 3 + seed) % 2) === 0;   /* one way across a whole furlong (fantasy panels r20-r23 2026-12-31: a chequerboard of small blocks) */
      const g = new THREE.CylinderGeometry(R0, R0, 1, 10, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2); if (ns) g.rotateY(Math.PI / 2); const gy = hAt(x + .5, y + .5); g.translate(x + .5, gy, y + .5); tg.push(g);   /* on the ground as it lies (space panels r6-r13 2026-12-31: on hill ground the tunnels sat under the terrain and only the crops showed) */
      const rb = new THREE.TorusGeometry(R0 + .01, .025, 4, 10, Math.PI); if (!ns) rb.rotateY(Math.PI / 2); rb.translate(x + (ns ? .5 : 0), gy, y + (ns ? 0 : .5)); rg.push(rb);
      // a service spine along the crown and a sealed end wherever the tunnel stops (space panels r6-r12 2026-12-31: seen from above the rows read as open crops with glass bits at the ends)
      const sp = new THREE.BoxGeometry(ns ? .12 : 1, .05, ns ? 1 : .12); sp.translate(x + .5, gy + R0 + .01, y + .5); rg.push(sp);
      for (const sg of [-1, 1]) { const ex = ns ? x : x + sg, ey = ns ? y + sg : y; if (at(ex, ey) === 'field' && (((Math.floor(ex / 6) * 7 + Math.floor(ey / 4) * 3) % 2) === 0) === ns) continue;
        const cap = new THREE.CircleGeometry(R0, 10, 0, Math.PI); if (ns) cap.rotateY(sg > 0 ? Math.PI : 0); else cap.rotateY(sg > 0 ? -Math.PI / 2 : Math.PI / 2); cap.translate(x + .5 + (ns ? 0 : sg * .5), gy, y + .5 + (ns ? sg * .5 : 0)); rg.push(cap); } }
    if (tg.length) { const m = new THREE.Mesh(mergeGeometries(tg), new THREE.MeshStandardMaterial({ color: 0xdcecf6, roughness: .15, metalness: .25, side: THREE.DoubleSide })   /* frosted glazing, not clear (space panel r13 2026-12-31: the crops still read as open rows) */); scene.add(m);
      const m2 = new THREE.Mesh(mergeGeometries(rg), new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: .5, metalness: .6 })); m2.castShadow = true; scene.add(m2); } }

  // the season on the trees: autumn leaves in two oranges, winter boughs laden white
  if (autumn || snow) props.forEach((t, i) => { if (t.name !== 'tree') return;
    t.traverse((o) => { if (o.isMesh && !/trunk|bark/.test(o.name + (o.material.name || ''))) { const card = o.material.alphaTest > 0; o.material = o.material.clone(); o.material.map = tex('m/' + (card ? 'leafcard' : 'leaves') + (snow ? '_snow' : '_autumn')); o.material.color.setHex(snow ? 0xffffff : i % 2 ? 0xffe0c8 : 0xffffff); } }); });
  yield;
  // ---------- the setting's own structures (fork): water towers, masts, holo pylons, greenhouse domes, landing pads, wind pumps, lookouts, pagodas ----------
  // the town plan leaves open ground round its edge; each setting raises its landmarks there, clear of every way, building and prop, never on the camera's south edge
  if (XK) { const OPENK = new Set(['out', 'field', 'yard']), placed = [], rS = rngOf(seed * 7 + 991), want = 2 + (P.rank | 0);
    const free = (x, y, n) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (!inG(x + i, y + j) || !OPENK.has(at(x + i, y + j))) return false; } return ![...solids, ...reserved].some(([a, b, c, d]) => a < x + n && c > x && b < y + n && d > y); };
    const M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), C = (rt, rb, h, n = 10) => new THREE.CylinderGeometry(rt, rb, h, n);
    const KINDS = { modern: ['watertower', 'mast'], twenties: [], cyber: ['holo', 'arcology', 'holo'], space: ['greenhouse', 'pad', 'mast'], scrap: ['ruin', 'tank', 'lookout', 'windpump'], eastern: ['pagoda', 'pavilion'] }[XK.name] || [];
    const build1 = (kind, x, y, n) => { const cx = x + n / 2, cz = y + n / 2, g0 = 0; Bk.setLift(hAt(cx, cz));   // the whole structure stands at its centre's ground height
      group(() => {
        if (kind === 'watertower' || kind === 'tank') { const H = kind === 'tank' ? 3.2 : 4.6, R2 = kind === 'tank' ? .8 : 1.05, tk = kind === 'tank' ? 'roof_terra' : 'parapet';
          for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = cx + dx * R2 * .7, lz = cz + dz * R2 * .7; geo('iron', C(.06, .08, H, 6), M(lx, g0 + H / 2, lz)); }
          for (const t of [.35, .7]) geo('iron', new THREE.TorusGeometry(R2 * .99, .025, 3, 4).rotateX(Math.PI / 2).rotateY(Math.PI / 4), M(cx, g0 + H * t, cz));
          geo(tk, C(R2, R2, 1.5, 14), M(cx, g0 + H + .75, cz)); geo(kind === 'tank' ? 'iron' : 'roof_flat', new THREE.ConeGeometry(R2 * 1.04, .55, 14), M(cx, g0 + H + 1.78, cz));
          if (kind === 'tank') for (let k = 0; k < 3; k++) cube(pick(['ashlar', 'ashlar_dark', 'wood']), cx - .4 + k * .25, g0 + H + .3 + k * .3, cz + R2 - .02, cx - .1 + k * .25, g0 + H + .6 + k * .3, cz + R2 + .02, 32, 32, '');
          geo('iron', C(.05, .05, H + .8, 5), M(cx + R2 * .3, g0 + (H + .8) / 2, cz + R2 * .9)); }
        else if (kind === 'mast') { const H = XK.name === 'space' ? 6.5 : 8; for (let k = 0; k < 6; k++) { const t0 = k / 6, w0 = .55 * (1 - t0) + .08, w1 = .55 * (1 - (k + 1) / 6) + .08;
            for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const a = V(cx + dx * w0, g0 + H * t0, cz + dz * w0), b = V(cx + dx * w1, g0 + H * (k + 1) / 6, cz + dz * w1), m = new THREE.Matrix4().lookAt(a, b, V(0, 1, 0)).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition(a.clone().add(b).multiplyScalar(.5)); geo('iron', C(.025, .025, a.distanceTo(b), 4), m); }
            geo('iron', new THREE.TorusGeometry(w1 * 1.41, .02, 3, 4).rotateX(Math.PI / 2).rotateY(Math.PI / 4), M(cx, g0 + H * (k + 1) / 6, cz)); }
          geo(XK.name === 'space' ? 'lamp' : XK.neon ? 'neon_cloth_red' : 'cloth_red', new THREE.SphereGeometry(.09, 6, 4), M(cx, g0 + H + .1, cz)); if (!day) addLight(cx, g0 + H, cz, 1.2, 3, 0xff3030, 1);
          geo('plant', new THREE.SphereGeometry(.5, 12, 5, 0, Math.PI * 2, 0, Math.PI / 3).scale(1, .45, 1), new THREE.Matrix4().makeRotationX(-1.2).setPosition(cx, g0 + H * .62, cz + .35));
          cube('plant', x + .2, g0, y + n - 1.2, x + 1.4, g0 + 1.1, y + n - .2, 32, 32, ''); }
        else if (kind === 'holo') { const H = 4.2, nk = 'neon_' + pick(['cloth_teal', 'cloth_red', 'cloth_ochre', 'cloth_green']); geo('iron', C(.1, .14, H, 8), M(cx, g0 + H / 2, cz));
          cube('dark', cx - 1.4, g0 + H, cz - .12, cx + 1.4, g0 + H + 1.6, cz + .12, 32, 32, ''); cube(nk, cx - 1.3, g0 + H + .1, cz + .12, cx + 1.3, g0 + H + 1.5, cz + .15, 16, 16, ''); cube(nk, cx - 1.3, g0 + H + .1, cz - .15, cx + 1.3, g0 + H + 1.5, cz - .12, 16, 16, '');
          cube('dark', cx - 1.1, g0 + H + .45, cz + .15, cx + 1.1, g0 + H + .6, cz + .16, 16, 16, ''); cube('dark', cx - .7, g0 + H + .9, cz + .15, cx + .9, g0 + H + 1.05, cz + .16, 16, 16, '');
          addLight(cx, g0 + H + .8, cz + 1, day ? .8 : 3, 6, nk.includes('teal') ? 0x40e8ff : nk.includes('red') ? 0xff2a80 : nk.includes('ochre') ? 0xffa020 : 0x30ff70, 1); }
        else if (kind === 'arcology') { const H = 13 + rS() * 4, w = n / 2 - .3; cube('dark', cx - w, g0, cz - w, cx + w, g0 + H, cz + w, 32, 32, 'b');
          for (let yy = 2; yy < H - .5; yy += 1.6) { const nk = (yy | 0) % 3 ? 'neon_cloth_teal' : 'neon_cloth_red'; cube(nk, cx - w - .01, g0 + yy, cz + w, cx + w + .01, g0 + yy + .05, cz + w + .02, 16, 16, ''); for (let a = -w + .3; a < w - .2; a += .5) cube(rS() < .6 ? 'glass_lit' : 'glass', cx + a, g0 + yy + .25, cz + w, cx + a + .3, g0 + yy + 1.1, cz + w + .01, 16, 16, ''); }
          cube('dark', cx - w * .6, g0 + H, cz - w * .6, cx + w * .6, g0 + H + 1.4, cz + w * .6, 32, 32, ''); geo('iron', C(.04, .06, 3, 5), M(cx, g0 + H + 2.9, cz)); geo('neon_cloth_red', new THREE.SphereGeometry(.1, 6, 4), M(cx, g0 + H + 4.45, cz)); }
        else if (kind === 'lander') {   // the colony's first lander, kept on the square where it came down (space panels r6-r9 2026-12-31: every town the mast, every village the dome)
          const R2 = .95; geo('ashlar_dark', C(n / 2 - .15, n / 2 - .05, .22, 20), M(cx, g0 + .11, cz)); geo('cloth_ochre', new THREE.TorusGeometry(n / 2 - .35, .04, 3, 24).rotateX(Math.PI / 2), M(cx, g0 + .23, cz));
          for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3 + .4, fx = cx + Math.cos(a) * (R2 + .55), fz = cz + Math.sin(a) * (R2 + .55), hx = cx + Math.cos(a) * R2 * .7, hz = cz + Math.sin(a) * R2 * .7, A = V(fx, g0 + .25, fz), B2 = V(hx, g0 + 1.35, hz), L = A.distanceTo(B2);
            geo('iron', C(.05, .05, L, 6), new THREE.Matrix4().lookAt(A, B2, V(0, 1, 0)).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition((fx + hx) / 2, (g0 + .25 + g0 + 1.35) / 2, (fz + hz) / 2)); geo('iron', C(.2, .24, .06, 10), M(fx, g0 + .26, fz)); }
          geo('plaster_white', C(R2 * .75, R2, 1.1, 12), M(cx, g0 + 1.6, cz)); geo('ashlar_dark', C(R2 * .85, R2 * .85, .12, 12), M(cx, g0 + 1.05, cz)); geo('plaster_white', new THREE.ConeGeometry(R2 * .75, .7, 12), M(cx, g0 + 2.5, cz));
          geo('cloth_ochre', C(R2 * .76, R2 * .76, .1, 12), M(cx, g0 + 1.9, cz)); geo('glass', new THREE.BoxGeometry(.4, .25, .05), M(cx, g0 + 1.7, cz + R2 * .85)); geo('iron', C(.02, .02, .8, 4), M(cx + .3, g0 + 3.1, cz));
          geo('plant', new THREE.SphereGeometry(.3, 10, 4, 0, Math.PI * 2, 0, Math.PI / 3).scale(1, .45, 1), new THREE.Matrix4().makeRotationX(-.9).setPosition(cx - .35, g0 + 2.9, cz + .1));
          cube('ashlar_dark', cx - .35, g0 + .23, cz + n / 2 - .45, cx + .35, g0 + .75, cz + n / 2 - .35, 32, 32, ''); }   // a plaque at the kerb
        else if (kind === 'greenhouse') { const R2 = n / 2 - .2; geo('stone', C(R2 + .1, R2 + .15, .3, 16), M(cx, g0 + .15, cz)); geo('glass', new THREE.SphereGeometry(R2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .75, 1), M(cx, g0 + .3, cz));
          for (let k = 0; k < 4; k++) geo('iron', new THREE.TorusGeometry(R2 + .01, .025, 3, 16, Math.PI).scale(1, .75, 1).rotateY(k * Math.PI / 4), M(cx, g0 + .3, cz));
          for (let k = 0; k < 5; k++) { const a = rS() * 6.28, d = rS() * R2 * .55; geo('fl_g', new THREE.SphereGeometry(.22 + rS() * .15, 6, 4), M(cx + Math.cos(a) * d, g0 + .45, cz + Math.sin(a) * d)); } }
        else if (kind === 'pad') { const R2 = n / 2 - .1; geo('roof_flat', C(R2, R2 + .1, .2, 20), M(cx, g0 + .1, cz)); geo('cloth_ochre', new THREE.TorusGeometry(R2 * .7, .05, 3, 24).rotateX(Math.PI / 2), M(cx, g0 + .21, cz));
          for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3 + Math.PI / 2; geo('cloth_ochre', new THREE.BoxGeometry(.55, .02, .1).rotateY(-a), M(cx + Math.cos(a) * .32, g0 + .21, cz + Math.sin(a) * .32)); }   // three landing-leg marks, not a helicopter H (space panels r6-r10 2026-12-31)
          for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; geo('lamp', new THREE.BoxGeometry(.1, .08, .1), M(cx + Math.cos(a) * (R2 - .1), g0 + .24, cz + Math.sin(a) * (R2 - .1))); } }
        else if (kind === 'windpump') { const H = 5; for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const a = V(cx + dx * .7, g0, cz + dz * .7), b = V(cx + dx * .12, g0 + H, cz + dz * .12), m = new THREE.Matrix4().lookAt(a, b, V(0, 1, 0)).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)).setPosition(a.clone().add(b).multiplyScalar(.5)); geo('iron', C(.035, .035, a.distanceTo(b), 4), m); }
          const hub = V(cx, g0 + H + .2, cz + .25); geo('iron', new THREE.BoxGeometry(.2, .2, .6), M(cx, g0 + H + .2, cz)); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + .3; geo(k % 2 ? 'roof_terra' : 'ashlar', new THREE.BoxGeometry(.18, .8, .02).translate(0, .45, 0).rotateZ(a), M(hub.x, hub.y, hub.z)); }
          geo('roof_terra', new THREE.BoxGeometry(.04, .5, .7), M(cx, g0 + H + .2, cz - .6)); geo('roof_terra', C(.5, .5, .7, 10), M(cx + 1, g0 + .35, cz + 1)); }
        else if (kind === 'ruin') {
          // a building from before the fall (scrap panel 2026-12-31: the town should be camped in and round the ruin it was salvaged from):
          // a concrete frame of three floors, broken off unevenly, window holes, rebar out of the stumps, rubble at its foot, a rusted sheet patching one bay
          const w = n / 2 - .3, fl = 1.8, tops = [4, 3, 4, 2].map((t, k) => t - ((seed + k) % 3 === 0 ? 1 : 0));
          cube('stone', cx - w, g0, cz - w, cx + w, g0 + .15, cz + w, 32, 32, 'b');
          for (let k = 0; k < 4; k++) { const [dx, dz] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k], h = Math.max(1, tops[k]) * fl - (k % 2) * .35; cube('stone', cx + dx * w - (dx > 0 ? .3 : 0), g0, cz + dz * w - (dz > 0 ? .3 : 0), cx + dx * w + (dx < 0 ? .3 : 0), g0 + h, cz + dz * w + (dz < 0 ? .3 : 0), 32, 32, '');
            for (let r = 0; r < 3; r++) geo('iron', C(.015, .015, .45 + r * .12, 4).rotateZ((r - 1) * .25), M(cx + dx * (w - .15) + (r - 1) * .07, g0 + h + .22, cz + dz * (w - .15))); }
          for (let f = 1; f <= 3; f++) { const cut = f === 3 ? w * .75 : f === 2 ? w * .4 : 0; cube('stone', cx - w, g0 + f * fl - .12, cz - w, cx + w - cut * 2, g0 + f * fl, cz + w - cut, 32, 32, ''); if (f > 1) for (let k = 0; k < 4; k++) { const rx = cx + w - cut * 2 + rS() * (cut * 2 - .5), rz = cz - w + .3 + rS() * (w * 2 - .8), rs = .15 + rS() * .2; cube(rS() < .6 ? 'stone' : 'parapet', rx, g0 + (f - 1) * fl, rz, rx + rs * 1.6, g0 + (f - 1) * fl + rs, rz + rs * 1.3, 16, 16, ''); }}   // floors fallen in from one corner: the overview sees down into the shell
          // the walls between: the lower floor mostly whole with window holes, the upper broken away
          for (const sg of [-1, 1]) { cube('parapet', cx - w + .3, g0, cz + sg * w - .1, cx - .35, g0 + fl - .55, cz + sg * w + .1, 32, 32, ''); cube('parapet', cx + .35, g0, cz + sg * w - .1, cx + w - .3, g0 + fl * 1.3, cz + sg * w + .1, 32, 32, '');
            cube('parapet', cx - w + .3, g0 + fl, cz + sg * w - .1, cx - .1, g0 + fl + .7, cz + sg * w + .1, 32, 32, ''); }
          cube('roof_terra', cx - w - .02, g0 + .1, cz - .7, cx - w + .02, g0 + 1.3, cz + .7, 32, 32, '');
          // the town lives against it (scrap panel r4 2026-12-31: a ruin nobody builds on is a prop): sheet lean-tos on two sides, posts, a rag door
          for (const sd of [-1, 1]) { const zz = cz + sd * (w + .05), z2 = cz + sd * (w + .95); group(() => { geo('roof_terra', new THREE.BoxGeometry(w * 1.5, .05, 1.05), new THREE.Matrix4().makeRotationX(sd * .32).setPosition(cx - w * .15, g0 + 1.25, (zz + z2) / 2));
            for (const px of [cx - w * .85, cx + w * .55]) cube('beam', px - .05, g0, z2 - .05 * sd - .05, px + .05, g0 + 1.05, z2 - .05 * sd + .05, 16, 16, '');
            cube(sd < 0 ? 'cloth_ochre' : 'cloth_red', cx - .35, g0, z2 - .02, cx + .1, g0 + .95, z2 + .02, 16, 16, ''); }); }
          // people live up on it too (scrap panel r5 2027-01-01: a dead stepped slab): a tarp shelter on the first floor, soil beds with greens on the second, a ladder up, a water drum, washing on a line
          { const f1 = g0 + fl, f2 = g0 + fl * 2, rv = seed % 4; if (rv !== 1) cube(['cloth_teal', 'cloth_red', 'cloth_ochre', 'cloth_teal'][rv], cx - w + .2, f1 + 1.0, cz - w + .2, cx - .1, f1 + 1.05, cz - .1, 16, 16, ''); for (const [px, pz] of [[cx - w + .25, cz - w + .25], [cx - .15, cz - w + .25], [cx - w + .25, cz - .15], [cx - .15, cz - .15]]) cube('beam', px - .03, f1, pz - .03, px + .03, f1 + 1.0, pz + .03, 8, 8, '');
            for (let k = 0; k < (rv === 2 ? 0 : 1 + rv % 2); k++) { const bx = cx - w + .3 + k * .8 + (rv === 3 ? .5 : 0); cube('wood', bx, f2, cz + .1, bx + .6, f2 + .18, cz + w - .4, 16, 16, ''); cube('fl_g', bx + .05, f2 + .18, cz + .15, bx + .55, f2 + .3, cz + w - .45, 16, 16, ''); }
            for (const dz of [0, .3]) cube('iron', cx + w + .05, g0, cz - .5 + dz, cx + w + .09, f1 + .6, cz - .47 + dz, 8, 8, ''); for (let rz = g0 + .3; rz < f1 + .5; rz += .3) cube('iron', cx + w + .05, rz, cz - .5, cx + w + .09, rz + .03, cz - .17, 8, 8, '');
            geo('boat_b', C(.2, .2, .5, 10), M(cx + .3, f1 + .25, cz - w + .5)); cube('dark', cx - w + .2, f1 + .9, cz + w - .15, cx + .4, f1 + .92, cz + w - .13, 8, 8, ''); for (let k = 0; k < 3; k++) cube(['cloth_red', 'cloth_linen', 'cloth_ochre'][k], cx - w + .35 + k * .3, f1 + .55, cz + w - .15, cx - w + .55 + k * .3, f1 + .9, cz + w - .13, 8, 8, ''); }
          for (let k = 0; k < 7; k++) { const a = rS() * 6.28, d = w + .25 + rS() * .5, sz = .15 + rS() * .25; cube(rS() < .7 ? 'stone' : 'parapet', cx + Math.cos(a) * d - sz, g0, cz + Math.sin(a) * d - sz, cx + Math.cos(a) * d + sz, g0 + sz * 1.2, cz + Math.sin(a) * d + sz, 16, 16, ''); } }
        else if (kind === 'metro') {
          // the transit stop on the square: a stair going down under a glass canopy on steel posts, a lit sign on a pylon, ticket gates and a map board
          const w = n / 2 - .15; cube('stone', cx - w, g0, cz - w, cx + w, g0 + .08, cz + w, 32, 32, 'b');
          cube('dark', cx - .7, g0 + .02, cz - w + .2, cx + .7, g0 + .085, cz + w - .4, 32, 32, '');
          for (let k = 0; k < 6; k++) cube('stone', cx - .7, g0 + .085 - k * .0, cz - w + .3 + k * .32, cx + .7, g0 + .09, cz - w + .34 + k * .32, 16, 16, '');
          for (const sg of [-1, 1]) { cube('iron', cx + sg * .75 - .04, g0, cz - w + .2, cx + sg * .75 + .04, g0 + .9, cz + w - .4, 16, 16, ''); cube('glass', cx + sg * .75 - .02, g0 + .1, cz - w + .25, cx + sg * .75 + .02, g0 + .85, cz + w - .45, 16, 16, ''); }
          for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) geo('iron', C(.05, .05, 2.2, 6), M(cx + dx * .9, g0 + 1.1, cz + dz * (w - .3)));
          // (cyber panel r8 2026-12-31: a solid glass sheet read as a plain blue slab from above): an open steel grid of a canopy with lit edges
          for (let a = cz - w + .1; a <= cz + w - .05; a += .42) cube('iron', cx - 1.08, g0 + 2.18, a - .03, cx + 1.08, g0 + 2.26, a + .03, 16, 16, '');
          for (const sx of [-1.08, 1.0]) cube('iron', cx + sx, g0 + 2.18, cz - w, cx + sx + .08, g0 + 2.26, cz + w, 16, 16, '');
          cube('neon_cloth_teal', cx - 1.08, g0 + 2.12, cz + w - .02, cx + 1.08, g0 + 2.18, cz + w + .02, 16, 16, '');
          const px = cx + w - .2, pz = cz + w - .2; geo('iron', C(.07, .09, 3.4, 8), M(px, g0 + 1.7, pz)); cube('dark', px - .45, g0 + 3.1, pz - .1, px + .45, g0 + 4, pz + .1, 16, 16, ''); cube('neon_cloth_teal', px - .38, g0 + 3.18, pz + .1, px + .38, g0 + 3.92, pz + .13, 16, 16, ''); cube('dark', px - .14, g0 + 3.3, pz + .13, px + .14, g0 + 3.8, pz + .14, 16, 16, '');
          for (let k = 0; k < 3; k++) cube('iron', cx - .55 + k * .5, g0, cz + w - .35, cx - .45 + k * .5, g0 + .75, cz + w - .2, 16, 16, '');
          cube('dark', cx - w + .1, g0, cz + w - .4, cx - w + .2, g0 + 1.4, cz + w - .1, 16, 16, ''); cube('neon_cloth_ochre', cx - w + .2, g0 + .6, cz + w - .38, cx - w + .22, g0 + 1.3, cz + w - .12, 16, 16, '');
          addLight(px, g0 + 3.5, pz + .6, day ? .6 : 2.5, 6, 0x40e8ff, 1); }
        else if (kind === 'busbar') {
          // a bus body grounded on the square as a bar (scrap rewrite panel 2 2027-01-01: a wind pump on every square): windows boarded or glazed, a sheet awning
          // along its long side on poles, stools and drum tables under it, a chimney through the roof
          const L = n + .8, bw = .95, x0 = cx - L / 2, z0 = cz - 1.0;   /* a bus is long (scrap panel r4 2027-01-01: a short white box did not read as one) */ cube('boat_w', x0, g0 + .25, z0, x0 + L, g0 + 1.35, z0 + bw, 32, 32, 'b'); cube('cloth_ochre', x0, g0 + .55, z0 - .005, x0 + L, g0 + .7, z0 + bw + .005, 16, 16, '');
          for (let w = x0 + .45; w < x0 + L - .4; w += .5) cube(((w * 7) | 0) % 3 ? 'glass' : 'wood', w, g0 + .85, z0 + bw, w + .38, g0 + 1.2, z0 + bw + .01, 16, 16, '');
          cube('glass', x0 - .01, g0 + .8, z0 + .1, x0, g0 + 1.25, z0 + bw - .1, 16, 16, ''); for (const wx of [x0 + .6, x0 + L - .7]) for (const wz of [z0 - .04, z0 + bw + .04]) geo('dark', C(.27, .27, .12, 12).rotateX(Math.PI / 2), M(wx, g0 + .27, wz));
          cube('dark', x0 - .012, g0 + .75, z0 + .08, x0, g0 + 1.28, z0 + bw - .08, 16, 16, ''); cube('iron', x0 - .06, g0 + .28, z0 + .02, x0, g0 + .42, z0 + bw - .02, 16, 16, ''); for (const hz of [z0 + .15, z0 + bw - .25]) cube('lamp', x0 - .02, g0 + .45, hz, x0, g0 + .58, hz + .1, 8, 8, '');
          cube('dark', x0 - .014, g0 + 1.22, z0 + .2, x0 - .002, g0 + 1.33, z0 + bw - .2, 8, 8, ''); cube('lamp', x0 - .016, g0 + 1.25, z0 + .3, x0 - .012, g0 + 1.3, z0 + bw - .3, 8, 8, '');
          cube('dark', x0 + .35, g0 + .3, z0 + bw, x0 + .75, g0 + 1.25, z0 + bw + .012, 16, 16, ''); cube('iron', x0 + .54, g0 + .3, z0 + bw + .012, x0 + .56, g0 + 1.25, z0 + bw + .02, 8, 8, '');
          cube('iron', x0 + .1, g0 + 1.35, z0 + .1, x0 + L - .1, g0 + 1.42, z0 + bw - .1, 16, 16, ''); geo('iron', C(.06, .06, .7, 6), M(x0 + L - .5, g0 + 1.7, z0 + .3));
          cube('roof_terra', x0 + 1.0, g0 + 1.05, z0 + bw, x0 + L - .2, g0 + 1.1, z0 + bw + 1.0, 32, 32, ''); for (const px of [x0 + 1.05, x0 + L - .25]) cube('iron', px - .03, g0, z0 + bw + .95, px + .03, g0 + 1.05, z0 + bw + 1.01, 16, 16, '');
          for (let k = 0; k < 3; k++) { const tx = x0 + 1.4 + k * (L - 2.0) / 2; geo('lead', C(.22, .22, .6, 10), M(tx, g0 + .3, z0 + bw + .65)); for (const sx of [-.4, .4]) geo('dark', C(.1, .1, .35, 8), M(tx + sx, g0 + .17, z0 + bw + .65)); }
          solids.push([x0, z0, x0 + L, z0 + bw]); }
        else if (kind === 'firering') {
          // a fire ring under a sheet canopy on four salvaged posts, drum benches round it, a spit and a cook pot
          for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; cube('ashlar', cx + Math.cos(a) * .45 - .1, g0, cz + Math.sin(a) * .45 - .1, cx + Math.cos(a) * .45 + .1, g0 + .18, cz + Math.sin(a) * .45 + .1, 16, 16, ''); }
          cube('lamp', cx - .2, g0, cz - .2, cx + .2, g0 + .12, cz + .2, 16, 16, ''); addLight(cx, 1.0, cz, 1.4, 5, 0xffa050);
          for (const dx of [-.4, .4]) cube('iron', cx + dx - .02, g0, cz - .02, cx + dx + .02, g0 + .6, cz + .02, 16, 16, ''); cube('iron', cx - .42, g0 + .58, cz - .015, cx + .42, g0 + .62, cz + .015, 16, 16, ''); geo('dark', C(.14, .12, .2, 10), M(cx, g0 + .42, cz));
          for (const [dx, dz] of [[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]]) cube('iron', cx + dx - .04, g0, cz + dz - .04, cx + dx + .04, g0 + 2.0 + (dx > 0 ? .25 : 0), cz + dz + .04, 16, 16, '');
          geo('roof_terra', new THREE.BoxGeometry(2.7, .05, 2.7).rotateZ(-.09), M(cx, g0 + 2.15, cz));
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + .3; geo(k % 2 ? 'lead' : 'iron', C(.2, .2, .45, 10), M(cx + Math.cos(a) * 1.0, g0 + .22, cz + Math.sin(a) * 1.0)); } }
        else if (kind === 'cistern') {
          // the water point on the square (scrap panel 2026-12-31: water is what the town is for, so it is kept and guarded):
          // a wind pump lifting into a riveted tank on a stand, taps at its foot, a ring of fencing with a gap and a guard's lean-to
          const w = n / 2 - .1, H = 1.6, R2 = .7; for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) geo('iron', C(.05, .06, H, 6), M(cx - .4 + dx * .45, g0 + H / 2, cz + dz * .45));
          geo('roof_terra', C(R2, R2, 1.1, 14), M(cx - .4, g0 + H + .55, cz)); geo('iron', new THREE.TorusGeometry(R2 + .01, .025, 3, 14).rotateX(Math.PI / 2), M(cx - .4, g0 + H + .3, cz)); geo('iron', new THREE.TorusGeometry(R2 + .01, .025, 3, 14).rotateX(Math.PI / 2), M(cx - .4, g0 + H + .85, cz));
          for (let k = 0; k < 3; k++) geo('iron', C(.03, .03, .3, 5).rotateX(Math.PI / 2), M(cx - .9 + k * .5, g0 + .5, cz + .55));
          geo('dark', new THREE.BoxGeometry(1.4, .12, .4), M(cx - .4, g0 + .06, cz + .7));
          const pH = 3.6, px = cx + .8; for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) geo('iron', C(.035, .045, pH, 5).rotateZ(-dx * .07).rotateX(dz * .07), M(px + dx * .25, g0 + pH / 2, cz + dz * .25));
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + .2; geo(k % 2 ? 'roof_terra' : 'ashlar', new THREE.BoxGeometry(.14, .6, .02).translate(0, .32, 0).rotateZ(a), M(px, g0 + pH + .1, cz + .2)); }
          geo('roof_terra', new THREE.BoxGeometry(.03, .35, .5), M(px, g0 + pH + .1, cz - .4));
          for (let t = 0; t < 14; t++) { const a = t / 14 * Math.PI * 2; if (Math.abs(Math.sin(a) - 1) < .2) continue; geo('iron', C(.025, .025, .9, 4), M(cx + Math.cos(a) * w, g0 + .45, cz + Math.sin(a) * w)); }
          geo('iron', new THREE.TorusGeometry(w, .015, 3, 28).rotateX(Math.PI / 2), M(cx, g0 + .85, cz));
          cube('wood', cx + w - .5, g0, cz - w - .1, cx + w + .2, g0 + 1.2, cz - w + .5, 32, 32, ''); cube('roof_terra', cx + w - .6, g0 + 1.2, cz - w - .2, cx + w + .3, g0 + 1.26, cz - w + .6, 32, 32, ''); }
        else if (kind === 'lookout') { const H = 4; for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) geo('beam', C(.07, .08, H + 1, 5), M(cx + dx * .75, g0 + (H + 1) / 2, cz + dz * .75));
          cube('wood', cx - .95, g0 + H, cz - .95, cx + .95, g0 + H + .1, cz + .95, 32, 32, ''); for (const sg of [-1, 1]) { cube(pick(['roof_terra', 'ashlar']), cx - .95, g0 + H + .1, cz + sg * .93 - .02, cx + .95, g0 + H + .6, cz + sg * .93 + .02, 32, 32, ''); cube(pick(['roof_terra', 'ashlar']), cx + sg * .93 - .02, g0 + H + .1, cz - .95, cx + sg * .93 + .02, g0 + H + .6, cz + .95, 32, 32, ''); }
          quadF('roof_terra', [V(cx - 1.1, g0 + H + 1.0, cz + 1.1), V(cx + 1.1, g0 + H + 1.0, cz + 1.1), V(cx + 1.1, g0 + H + 1.3, cz - 1.1), V(cx - 1.1, g0 + H + 1.3, cz - 1.1)], V(cx, 99, cz));
          for (let k = 0; k < 8; k++) cube('wood', cx + .75, g0 + k * .5, cz + .82, cx + 1.05, g0 + k * .5 + .05, cz + .9, 16, 16, '');
          // (scrap panel r6 2027-01-01: from above the lookout read as a shed roof) cross braces, a flag on a pole above the roof, a lamp on the rail
          for (const sg of [-1, 1]) { const br = new THREE.BoxGeometry(.05, 2.2, .05).rotateZ(sg * .62); geo('beam', br, M(cx, g0 + 2.0, cz - .75)); const br2 = new THREE.BoxGeometry(.05, 2.2, .05).rotateX(sg * .62); geo('beam', br2, M(cx - .75, g0 + 2.0, cz)); }
          geo('iron', C(.03, .03, 1.6, 5), M(cx - .9, g0 + H + 1.6, cz - .9)); cube(['cloth_red', 'cloth_ochre', 'cloth_teal'][seed % 3], cx - .88, g0 + H + 1.85, cz - .92, cx - .2, g0 + H + 2.3, cz - .88, 16, 16, ''); cube('lamp', cx + .8, g0 + H + .6, cz - .9, cx + .95, g0 + H + .75, cz - .75, 8, 8, ''); addLight(cx + .9, g0 + H + .8, cz - .8, day ? 0 : 2, 5, 0xffa040, 1); }
        else if (kind === 'pagoda') { const w = n / 2 - .5; cube('stone', cx - w - .3, g0, cz - w - .3, cx + w + .3, g0 + .35, cz + w + .3, 32, 32, 'b'); cube('plaster_cream', cx - w, g0 + .35, cz - w, cx + w, g0 + 1.9, cz + w, 32, 32, 'b');
          cube('door', cx - .3, g0 + .35, cz + w, cx + .3, g0 + 1.5, cz + w + .02, 16, 16, ''); towerTop('eastern', { THREE, geo, cube, poly: (k, pts, away) => { const m = pts.reduce((q, p) => q.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length); quadF(k, pts, m.clone().multiplyScalar(2).sub(away)); } }, g0 + 1.9, cx, cz, w + .2, w + .2, snow); }
        else if (kind === 'drum') {
          // the drum tower over the market (eastern panel 2026-12-31: towns there had no piazza and cross; a bell or drum tower stood at the crossing):
          // a battered brick podium with a gate passage through it, a red-posted hall on top with the drum, two tiers of swept eaves
          const w = n / 2 - .1, ph = 2.5, w2 = w - .55, Ht = 1.5, rk = snow ? 'roof_snow' : 'roof_slate';
          cube('brick', cx - w, g0, cz - w, cx + w, g0 + ph, cz + w, 64, 64, 'b'); cube('ashlar', cx - w - .06, g0 + ph - .12, cz - w - .06, cx + w + .06, g0 + ph, cz + w + .06, 32, 32, 'b');
          for (const sg of [-1, 1]) { cube('wood', cx - .42, g0, cz + sg * w - (sg > 0 ? 0 : .02), cx + .42, g0 + 1.05, cz + sg * w + (sg > 0 ? .02 : 0), 32, 32, ''); geo('wood', new THREE.CylinderGeometry(.42, .42, .02, 12, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), M(cx, g0 + 1.05, cz + sg * (w + .01))); }
          const hb = g0 + ph; for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cube('cloth_red', cx + dx * w2 - .08, hb, cz + dz * w2 - .08, cx + dx * w2 + .08, hb + Ht, cz + dz * w2 + .08, 16, 16, '');
          cube('plaster_cream', cx - w2 + .1, hb + Ht * .55, cz - w2 + .1, cx + w2 - .1, hb + Ht, cz + w2 - .1, 32, 32, 'b');
          geo('cloth_red', new THREE.CylinderGeometry(.34, .34, .5, 14).rotateZ(Math.PI / 2), M(cx, hb + .5, cz)); geo('wood', new THREE.BoxGeometry(.9, .06, .3), M(cx, hb + .2, cz));
          const tier = (ey, e, top, lift) => { const E = [V(cx - e, ey, cz - e), V(cx + e, ey, cz - e), V(cx + e, ey, cz + e), V(cx - e, ey, cz + e)], T0 = V(cx, top, cz);
            for (let q = 0; q < 4; q++) sweptSlope((p0, p1, p2, p3) => { quadF(rk, [p0, p1, p2, p3], V(cx, ey + 9, cz).add(p0.clone().sub(V(cx, ey, cz)).multiplyScalar(3))); quadF('beam', [p0, p1, p2, p3].map((p) => p.clone().setY(p.y - .03)), V(cx, -9, cz)); }, E[q], E[(q + 1) % 4], T0, T0, { vw: .15, lift }); };
          const ey = hb + Ht; tier(ey, w2 + .6, ey + .55, .3); cube('plaster_cream', cx - w2 * .55, ey + .3, cz - w2 * .55, cx + w2 * .55, ey + .95, cz + w2 * .55, 32, 32, 'b'); tier(ey + .9, w2 * .55 + .5, ey + 1.9, .3);
          geo('gold', new THREE.SphereGeometry(.1, 8, 6), M(cx, ey + 1.95, cz)); }
        else if (kind === 'pavilion') { const w = n / 2 - .6, Ht = 1.8; cube('stone', cx - w - .2, g0, cz - w - .2, cx + w + .2, g0 + .25, cz + w + .2, 32, 32, 'b');
          for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cube('cloth_red', cx + dx * w - .08, g0 + .25, cz + dz * w - .08, cx + dx * w + .08, g0 + .25 + Ht, cz + dz * w + .08, 16, 16, '');
          const e = w + .55, ey = g0 + .25 + Ht, E = [V(cx - e, ey, cz - e), V(cx + e, ey, cz - e), V(cx + e, ey, cz + e), V(cx - e, ey, cz + e)], T0 = V(cx, ey + 1.3, cz);
          for (let q = 0; q < 4; q++) sweptSlope((p0, p1, p2, p3) => { quadF(snow ? 'roof_snow' : 'roof_slate', [p0, p1, p2, p3], V(cx, ey + 9, cz).add(p0.clone().sub(V(cx, ey, cz)).multiplyScalar(3))); quadF('beam', [p0, p1, p2, p3].map((p) => p.clone().setY(p.y - .03)), V(cx, -9, cz)); }, E[q], E[(q + 1) % 4], T0, T0, { vw: .15, lift: .35 });
          geo('gold', new THREE.SphereGeometry(.1, 8, 6), M(cx, ey + 1.4, cz)); cube('stone', cx - .3, g0 + .25, cz - .3, cx + .3, g0 + .8, cz + .3, 32, 32, ''); }
      });
      Bk.setLift(null); solids.push([x + .1, y + .1, x + n - .1, y + n - .1]); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) blockedCell.add(I(x + i, y + j)); placed.push([cx, cz, kind]); };
    let ki = 0; for (const L of SITES) { let kind = KINDS[ki % KINDS.length]; if (kind === 'ruin') kind = 'tank'; if (kind === 'watertower') kind = 'mast'; if (kind === 'arcology' && (L.y > MH * .45 || (P.rank | 0) === 0)) kind = 'holo'; const n = Math.min(kind === 'ruin' ? 5 : 4, L.w, L.d), bx = L.x + Math.floor((L.w - n) / 2), by = L.y + Math.floor((L.d - n) / 2); if ([...solids, ...reserved].some(([a, b, c, d]) => a < bx + n && c > bx && b < by + n && d > by)) continue; build1(kind, bx, by, n); ki++; }
    { const sk = { cyber: 'holo', space: 'lander', eastern: (P.rank | 0) > 0 ? 'drum' : 'vcross', scrap: 'windpump' }[XK.name];   // one on the square itself, where every visit sees it
      if (sqRuin) build1(kind2, sqRuin[0], sqRuin[1], sqRuin[2]);
      if (sqFeat && sqFeat[2] === 'vcross') buildCross({ x0: sqFeat[0], y0: sqFeat[1], W: 3, H: 3, f: 's', sd: seed }, { THREE, cube, geo, solids, day, addLight, kitName: opts.townKit === 'korean' ? 'korean' : 'eastern' }); else if (sqFeat) build1(sqFeat[2], sqFeat[0], sqFeat[1], 3); else if (sk && sk !== 'vcross') { const n = 3, okSq = (x, y) => { for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) { const kq = at(x + i, y + j); if (kq !== 'square' && !(sk === 'vcross' && kq === 'green')) return false; } return !solids.some(([a, b, c, d]) => a < x + n + .5 && c > x - .5 && b < y + n + .5 && d > y - .5) && !nearDoor(x + n / 2, y + n / 2, 2.2); };
        let best = null, bd = 1e9; for (let y = 1; y < MH - 4; y++) for (let x = 1; x < MW - 4; x++) if (okSq(x, y)) { const d = sk === 'drum' ? (y - P.ey) * 1.5 + Math.abs(x + 1.5 - (P.mx + 1) + (pk([0, 1, 2, 3]) & 1 ? 2.5 : -2.5)) * .35 : Math.abs(Math.hypot(x + 1.5 - (P.mx + 1), y + 1.5 - P.ey) - 4); if (d < bd) { bd = d; best = [x, y]; } }
        if (best) build1(sk, best[0], best[1], n); } }
    const cand = []; for (let y = 2; y < MH - 7; y++) for (let x = 2; x < MW - 5; x++) cand.push([x, y]);
    for (let k = cand.length - 1; k > 0; k--) { const j = Math.floor(rS() * (k + 1)); [cand[k], cand[j]] = [cand[j], cand[k]]; }
    for (const [x, y] of cand) { if (placed.length >= want + SITES.length || !KINDS.length) break; let kind = KINDS[ki % KINDS.length]; if (kind === 'ruin') kind = 'tank'; const n = kind === 'arcology' ? 4 : kind === 'pagoda' || kind === 'greenhouse' || kind === 'pad' || kind === 'ruin' ? 4 : 3;
      if (kind === 'arcology' && y > MH * .45) continue;   // a tower that tall only stands where the camera sees past it
      /* a tower block stands in a town, on a street, near its centre (cyber panels r15-r16 2026-12-31: a black tower on the village rim among crop plots, no street to it) */
      if (kind === 'arcology' && ((P.rank | 0) === 0 || Math.hypot(x + 2 - (P.mx + 1), y + 2 - P.ey) > 16 || ![...Array(n).keys()].some((q) => /^(main|street|lane|alley|square|road)$/.test(at(x + q, y + n) || '') || /^(main|street|lane|alley|square|road)$/.test(at(x - 1, y + q) || '') || /^(main|street|lane|alley|square|road)$/.test(at(x + n, y + q) || '')))) { if ((P.rank | 0) === 0) { ki++; } continue; }
      // a water tower stands out on open ground, not in somebody's back garden (modern panels r6-r7 2026-12-31)
      if (kind === 'watertower' && [...Array(n * n).keys()].some((q) => !['out', 'field'].includes(at(x + (q % n), y + Math.floor(q / n))))) continue;
      if (placed.some(([px, pz]) => Math.hypot(px - x, pz - y) < 9) || !free(x, y, n)) continue; build1(kind, x, y, n); ki++; }
    P.UNIQUE = placed;
  }

  yield;
  // ---------- merge and add all the bucketed geometry ----------
  const depthSee = seeThrough(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), true);
  const bb = new THREE.Box3(), bc = new THREE.Vector3(), bs = new THREE.Vector3();
  // benches: before each tree of the square, and along the walls that look onto it
  { const bench = (x, z) => { const top = XK && XK.roof !== 'pitch' && XK.name !== 'eastern' && XK.name !== 'scrap' ? 'parapet' : 'wood'; group(() => { cube(top, x - .62, .4, z - .15, x + .62, .46, z + .15, 32, 32, ''); for (const s of [-1, 1]) cube(top === 'wood' ? 'beam' : 'iron', x + s * .48 - .05, 0, z - .12, x + s * .48 + .05, .4, z + .12, 16, 16, 'b'); });
      solids.push([x - .62, z - .15, x + .62, z + .15]); for (const s of [-.3, .3]) seatsAt.push({ x: x + s, z: z + .03, h: .46, tx: 0, tz: 1 }); };
    const clear = (x, z) => !solids.some((b) => x + .7 > b[0] && x - .7 < b[2] && z + .75 > b[1] && z - .16 < b[3]) && !nearDoor(x, z, 1.5) && ![...P.BENTRY, P.CHURCH, P.GUILD].some((h) => h?.door && Math.hypot(h.door[0] - x, h.door[1] - z) < 1.6) && !inGh(x, z, .9) && !stallSpots.some(([a, b]) => Math.abs(a - x) < 2 && Math.abs(b - z) < 1.6), had = [];
    if (!XK || XK.name === 'eastern') for (const [tx, tz] of sqTrees) if (sqAll(tx - .6, tz + .8, tx + .6, tz + 1.6)) { had.push([tx, tz + .95]); bench(tx, tz + .95); }
    const cells = []; for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (at(x, y) === 'square' && at(x + 1, y) === 'square' && !WALKK.has(at(x, y - 1)) && !WALKK.has(at(x + 1, y - 1)) && at(x, y + 1) === 'square') cells.push([x + 1, y + .22]);
    for (let k = 0, n = 0; k < cells.length && n < 3 + (P.rank | 0) * 2; k++) { const [x, z] = cells[(k * 7 + (seed % 5)) % cells.length]; if (!clear(x, z) || had.some(([a, b]) => Math.hypot(a - x, b - z) < 4)) continue; had.push([x, z]); bench(x, z); n++; } }
  // everything built at ground level 0 now stands on its own ground: a house on its platform, a lamp or a group (stall, sign) where its middle stands
  { const done = new Set(); for (const geos of Object.values(Bk.B)) for (const g of geos) { const a = g.userData.anc; let dy = g.userData.dy;
      if (dy === undefined) { if (a) dy = hAt(a[0], a[2]); else { g.computeBoundingBox(); g.boundingBox.getCenter(bc); dy = hAt(bc.x, bc.z); } }
      if (dy) g.translate(0, dy, 0); if (a && !done.has(a)) { done.add(a); a[1] += dy; } } }
  for (const [k, geos] of Object.entries(Bk.B)) { yield; for (const g of geos) { const lim = g.userData.whole ? 99 : /^(cloth|iron|lamp)/.test(k) ? 1.4 : /^ashlar/.test(k) ? .45 : 0; let a = g.userData.anc; if (!a) { g.computeBoundingBox(); bb.copy(g.boundingBox); bb.getCenter(bc); bb.getSize(bs); a = [bc.x, bc.y, bc.z, bs.length() / 2]; }
    const n = g.attributes.position.count, arr = new Float32Array(n * 4), w = a[3] <= lim ? -(a[3] + .01) : 1; for (let i = 0; i < n; i++) arr.set([a[0], a[1], a[2], w], i * 4); g.setAttribute('aAnc', new THREE.BufferAttribute(arr, 4)); } }
  const tintMat = (k) => { const base = Mt[k.slice(0, -2)] || Mt.stone, key = k; if (Mt[key]) return Mt[key]; const m = base.clone(); m.vertexColors = true; m.onBeforeCompile = base.onBeforeCompile; return (Mt[key] = m); };
  for (const [k, geos] of Object.entries(Bk.B)) { yield; const m = new THREE.Mesh(mergeGeometries(geos), k.endsWith('~t') ? tintMat(k) : Mt[k] || Mt.stone); m.customDepthMaterial = depthSee; m.castShadow = k !== 'glass' && k !== 'glass_lit' && k !== 'lamp' && k !== 'stained' && k !== 'floor'; m.receiveShadow = k !== 'floor'; scene.add(m); geos.length = 0; }   // the pieces are merged: kept, they held 138 MB for as long as the town stood
  // see-through for the Blender props too (trees in front of the party)
  const seen = new Map(), see = (m) => { if (!seen.has(m)) { const c = seeThrough(m.clone()); seen.set(m, c); } return seen.get(m); };
  for (const g of props) g.traverse((o) => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map(see) : see(o.material); if (!o.customDepthMaterial) o.customDepthMaterial = depthSee; } });

  // chimney smoke: soft billboards rising and fading
  const smokeTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 24; const g = c.getContext('2d');
    for (const [x, y, rr, a] of [[12, 13, 9, .35], [9, 11, 6, .5], [15, 10, 5, .5], [12, 14, 5, .7], [10, 14, 3, .8], [14, 12, 3, .8]]) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); for (let yy = -rr; yy <= rr; yy++) { const w = Math.round(Math.sqrt(rr * rr - yy * yy)); g.rect(x - w, y + yy, w * 2, 1); } g.fill(); }
    const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; return t; })();
  const puffs = [];
  for (const h of houseInfo) if (h.smoke && false) for (let k = 0; k < 3; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color: day ? 0xdcdad6 : 0x50586a, transparent: true, opacity: .3, depthWrite: false }));
    s.userData = { base: h.smoke.clone(), ph: k / 4 + r() * .1 }; scene.add(s); puffs.push(s); }

  yield;
  // ---------- light ----------
  const sun = new THREE.DirectionalLight(day ? (HAUNT ? 0xd8d6cc : 0xffe6c0) : 0x8aa0f0, day ? (HAUNT ? 2.1 : 3.4) : HAUNT ? .9 : 1.25);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun); scene.add(sun.target);
  scene.add(scene.userData.hemi = new THREE.HemisphereLight(day ? 0xcfe0f8 : 0x6c7898, day ? 0x5a4a38 : 0x1c2238, day ? 1.25 : XK ? 2.6 : 1.35));   // (a setting's dark flat roofs fill the view by a north door: at the old light nothing but black showed, Sonnet cyberpunk playtest, 2026-12-24)
  scene.add(new THREE.AmbientLight(day ? 0x8a8478 : 0x4a5068, day ? .35 : XK ? 1.5 : .6));
  U.inner.value = day ? .62 : .22;
  const rim = new THREE.DirectionalLight(day ? 0xa8b8e8 : 0x8090d0, day ? .45 : .2); scene.add(rim); scene.add(rim.target);
  // lantern shadows only at night (by day the sun swamps them); their maps are redrawn on demand, not every frame. By day
  // the three lights stay, dark: fewer shadowed lights would be another light rig, and changing rigs at dawn made every
  // material's shader anew in one frame (1.7 s on a real graphics card, 2026-12-23)
  const POOL = 18, SHADOWED = 3, pool = [];
  for (let i = 0; i < POOL; i++) { const pl = new THREE.PointLight(0xffffff, 0, 1, 1.6); if (i < SHADOWED) { pl.castShadow = true; pl.shadow.needsUpdate = true; pl.shadow.mapSize.set(day ? 16 : 512, day ? 16 : 512); pl.shadow.bias = -.004; pl.shadow.autoUpdate = false; } scene.add(pl); pool.push(pl); }
  const lit = lights.filter((L) => L.power > 0);
  if (!day) { const pm = new THREE.MeshBasicMaterial({ map: blob, color: XK ? 0xffffff : 0xffa850, vertexColors: !!XK, transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false }); const pg = [];
    for (const L of lit) { const rad = Math.min(2.6, L.dist * .42); const g = new THREE.PlaneGeometry(rad * 2, rad * 2); g.rotateX(-Math.PI / 2); g.translate(L.x, .02 + hAt(L.x, L.z + .2), L.z + .2);
      if (XK) { const c = new THREE.Color(L.color ?? LC), n = g.attributes.position.count, ca = new Float32Array(n * 3); for (let k = 0; k < n; k++) ca.set([c.r, c.g, c.b], k * 3); g.setAttribute('color', new THREE.BufferAttribute(ca, 3)); }   // each pool takes its own lamp's colour in a setting
      pg.push(g); }
    if (pg.length) { const pool2 = new THREE.Mesh(mergeGeometries(pg), pm); pool2.material.map = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const rg = x.createRadialGradient(32, 32, 2, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.5, 'rgba(255,255,255,.4)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = rg; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(); scene.add(pool2); } }
  const assign = (px, pz) => {
    const near = lit.map((L) => ({ L, d: Math.hypot(L.x - px, L.z - pz) })).filter((o) => o.d < 16).sort((a, b) => a.d - b.d);
    const sh = day ? [] : near.filter((o) => o.L.prio >= 2 && o.d < 8).slice(0, SHADOWED), rest = near.filter((o) => !sh.includes(o)).slice(0, POOL - SHADOWED);
    // a lantern that keeps its shadow keeps its light, so its shadow map is not drawn again (six faces each) for a step
    const slot = new Array(SHADOWED).fill(null), left = sh.filter((o) => { const k = pool.slice(0, SHADOWED).findIndex((pl) => pl.userData.lamp === o.L); if (k < 0) return true; slot[k] = o; return false; });
    for (let i = 0; i < SHADOWED; i++) if (!slot[i]) slot[i] = left.shift() || null;
    pool.forEach((pl, i) => { const o = i < SHADOWED ? slot[i] : rest[i - SHADOWED]; if (!o) { pl.intensity = 0; pl.userData.base = 0; pl.userData.lamp = null; return; }
      const moved = pl.userData.lamp !== o.L; pl.userData.lamp = o.L;
      pl.position.set(o.L.x, o.L.y, o.L.z); pl.color.setHex(o.L.color); pl.distance = o.L.dist; if (pl.castShadow && moved) { pl.shadow.camera.far = Math.max(1.5, o.L.dist); pl.shadow.camera.updateProjectionMatrix(); pl.shadow.needsUpdate = true; } pl.userData.base = o.L.power; pl.userData.seed = (o.L.x * 13.1 + o.L.z * 7.7) % 6.28; }); };
  const partyLight = new THREE.PointLight(0xffe2c0, day ? (S.season === 'winter' ? .15 : .6) : 1.6, 4.2, 1.6);   // on fresh snow by day the party's light made a white blotch round them (space playtest 2027-01-02) scene.add(partyLight);

  yield;
  // ---------- walking ----------
  const ext = { fn: null }, canWalk = (x, y) => inG(x, y) ? (WALKK.has(at(x, y)) || openCell.has(I(x, y))) && !blockedCell.has(I(x, y)) : !!(ext.fn && ext.fn(x, y));
  const solidCell = (x, y) => !canWalk(x, y);
  const boxAt = new Map(); for (const b of solids) for (let y = Math.floor(b[1]); y <= Math.floor(b[3] - 1e-6); y++) for (let x = Math.floor(b[0]); x <= Math.floor(b[2] - 1e-6); x++) { const k = I(x, y); if (!boxAt.has(k)) boxAt.set(k, []); boxAt.get(k).push(b); }
  const circBox = (px, py, r2, x0, y0, x1, y1) => { const qx = Math.max(x0, Math.min(px, x1)), qy = Math.max(y0, Math.min(py, y1)); return (px - qx) ** 2 + (py - qy) ** 2 < r2 * r2; };
  const hits = (px, py, rr = .2) => { for (let y = Math.floor(py - rr); y <= Math.floor(py + rr); y++) for (let x = Math.floor(px - rr); x <= Math.floor(px + rr); x++) {
      if (solidCell(x, y) && circBox(px, py, rr, x, y, x + 1, y + 1)) return true; for (const b of boxAt.get(I(x, y)) || []) if (circBox(px, py, rr, b[0], b[1], b[2], b[3])) return true; } return false; };
  const cellFree = (x, y) => canWalk(x, y) && !hits(x + .5, y + .5, .18);
  const path = (sx, sy, tx, ty) => { if (!cellFree(tx, ty)) return null; const K = (x, y) => (y + 100) * 1000 + x + 100, prev = new Map([[K(sx, sy), -1]]), q = [[sx, sy]];
    for (let qi = 0; qi < q.length && qi < 9000; qi++) { const [cx, cy] = q[qi]; if (cx === tx && cy === ty) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = cx + dx, ny = cy + dy;
        if (nx < -8 || ny < -8 || nx >= MW + 8 || ny >= MH + 8) continue;   // searches stay on this map and just over its edges
        if (prev.has(K(nx, ny)) || !cellFree(nx, ny)) continue; if (dx && dy && (!cellFree(cx + dx, cy) || !cellFree(cx, cy + dy))) continue; prev.set(K(nx, ny), [cx, cy]); q.push([nx, ny]); } }
    if (!prev.has(K(tx, ty))) return null; const out = []; let c = [tx, ty]; while (c[0] !== sx || c[1] !== sy) { out.unshift(c); c = prev.get(K(c[0], c[1])); } return out; };
  // the free cell nearest a spot, from where the party can walk on (a modern square's fountain stood on the plan's own
  // starting cell, and the party in its basin)
  const nearFree = (x0, y0) => { const roomy = (x, y) => { const seen = new Set([I(x, y)]), q = [[x, y]]; for (let i = 0; i < q.length && q.length < 40; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [q[i][0] + dx, q[i][1] + dy], k = I(...n); if (n[0] < 0 || n[1] < 0 || n[0] >= MW || n[1] >= MH || seen.has(k) || !cellFree(...n)) continue; seen.add(k); q.push(n); } return q.length >= 40; };
    for (let r = 0; r < 14; r++) { let best = null, bd = Infinity; for (let y = y0 - r; y <= y0 + r; y++) for (let x = x0 - r; x <= x0 + r; x++) { if (Math.max(Math.abs(x - x0), Math.abs(y - y0)) !== r || x < 0 || y < 0 || x >= MW || y >= MH || !cellFree(x, y)) continue; const d = Math.hypot(x - x0, y - y0) - (y > y0 ? .1 : 0); if (d < bd && roomy(x, y)) { bd = d; best = [x, y]; } } if (best) return best; }
    return [x0, y0]; };
  // a preview may ask to stand at the market: the walkable cell nearest its middle (setting pictures for the new-game cards)
  if (arriveAt === 'market' || arriveAt === 'quay') { const wet = arriveAt === 'quay'; let best = null, bd = 1e9; for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { const k = at(x, y); if (!WALKK.has(k) || WATERK.has(k)) continue; if (wet && ![[3, 0], [-3, 0], [0, 3], [0, -3], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => WATERK.has(at(x + dx, y + dy)))) continue; const d = Math.hypot(x - P.mx, y - P.ey) - (k === 'square' || k === 'main' ? 3 : 0); if (d < bd) { bd = d; best = [x, y]; } } if (opts.debug) window.__ARRIVE = best; arriveAt = best; }
  if (HOLD && opts.debug && typeof window !== 'undefined') window.__HOLDW = HOLD.comps.map((c) => { let b = null, bd = 1e9; for (let y = c.cy - c.r - 2; y <= c.cy + c.r + 2; y++) for (let x = c.cx - c.r - 2; x <= c.cx + c.r + 2; x++) { if (!inG(x, y) || !WALKK.has(at(x, y)) || WATERK.has(at(x, y))) continue; const d = Math.abs(x - c.cx) + Math.abs(y - c.cy); if (d < bd) { bd = d; b = [x, y]; } } return [c.name, b]; });
  const start = nearFree(...(arriveAt && WALKK.has(at(arriveAt[0], arriveAt[1])) && !WATERK.has(at(arriveAt[0], arriveAt[1])) ? arriveAt : P.start));
  const mkChar = (name) => mkCharT(charTex[name], start);
  const mkCharT = (t, at0, sc = 1.15, size = null) => { const [w, h] = size || [32 / 36 * sc, 48 / 36 * sc], start = at0;
    const m = new THREE.Mesh(figurePlane(w, h), new THREE.MeshStandardMaterial({ map: t, vertexColors: true, alphaTest: .5, roughness: 1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .06 })); m.rotation.x = -.18; m.castShadow = true;
    m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5 }); scene.add(m);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(.24, 16), new THREE.MeshBasicMaterial({ map: blob, color: 0, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.scale.set(1.5, .9, 1); scene.add(sh);
    return { m, sh, h, cell: [...start], pos: new THREE.Vector2(start[0] + .5, start[1] + .5), queue: [] }; };
  const figure = () => partyFigure(mkChar(PARTY_FIGURES[1])), figures = PARTY_FIGURES.map((n) => partyFigure(mkChar(n))), party = [...figures], lead = markLead(party[0]);
  const folk = [];
  { // (they stand in for nobody until their drawing is in)
    const stand = (cell, x, z, role) => { const C = mkCharT(null, cell, 1.15, [CELL_W * PX, CELL_H * PX]); C.pos.set(x, z); C.home = null; C[role] = true; C.wait = 0; C.tex = null; C.away = true; folk.push(C);
      if (has3dFolk(FOLK)) { C.away = false; C.m.material.visible = false; C.m.castShadow = false; return; }   // drawn with the crowd, below
      standing(FOLK, seed * 31 + folk.length * 7, role === 'guard' ? 'guard' : null).then((t) => { if (C.gone) return t.dispose(); C.tex = t; C.m.material.map = C.m.material.emissiveMap = C.m.customDepthMaterial.map = t; C.m.material.needsUpdate = C.m.customDepthMaterial.needsUpdate = true; C.away = false; }).catch(() => {}); };
    // a merchant behind each stall, guards either side of the gate: they stand
    for (const g of HOLD?.gates || []) for (const e of [-.75, .75]) stand([Math.floor(g.x + (g.hz ? e : 0)), Math.floor(g.z + (g.hz ? 0 : e))], g.x + (g.hz ? e : 0), g.z + (g.hz ? 0 : e), 'guard');   // each group keeps a watch inside its gate
    // a group's leader and its named people by the fire in the middle of their walls, to be walked up to by name (the owner 2027-01-02)
    if (HOLD) for (const c of HOLD.comps) { const W = c.crew; if (!W || c.empty || c.takenBy || !c.fire) continue; const who = [W.leader && [W.leader, W.roles?.[W.leader] || `leader of ${c.name}`], ...(W.members || []).slice(0, 2).map((m) => [m, W.roles?.[m] || `of ${c.name}`])].filter(Boolean), [fx, fz] = c.fire;
      who.forEach(([name, part], k) => { for (let t = 0; t < 30; t++) { const a = k * 2.1 + t * .9, d = .95 + Math.floor(t / 6) * .3, x = fx + Math.cos(a) * d, z = fz + Math.sin(a) * d;
        if (!cellFree(Math.floor(x), Math.floor(z)) || folk.some((q) => Math.hypot(q.pos.x - x, q.pos.y - z) < .7)) continue; stand([Math.floor(x), Math.floor(z)], x, z, 'named'); Object.assign(folk[folk.length - 1], { name, part, face: [fx, fz] }); break; } }); }
    // a guard of the captors outside the door of the house where they hold a prisoner (the owner 2027-01-02: Medic in the Snake Pit)
    if (HOLD && heldDoors.size) for (const h of [...(P.HOUSES || []), ...(P.BENTRY || [])]) { const H = h?.door && heldDoors.get(doorKey(h)); if (!H) continue; const [ix, iz] = inward(h);
      for (const [d, s] of [[.9, 0], [.9, .6], [.9, -.6], [1.4, 0]]) { const x = h.door[0] - ix * d + iz * s, z = h.door[1] - iz * d - ix * s; if (!cellFree(Math.floor(x), Math.floor(z))) continue; stand([Math.floor(x), Math.floor(z)], x, z, 'guard'); Object.assign(folk[folk.length - 1], { heldBy: H.by, heldWho: H.who }); break; } }
    for (const [sx, sz] of stallSpots) if (at(Math.floor(sx), Math.floor(sz)) === 'square') stand([Math.floor(sx - 1.05), Math.floor(sz + .15)], sx - 1.05, sz + .15, 'stall');
    for (const G of P.gates) for (const u of [G.u - .35, G.u + 3.35]) { if (G.dir !== 's' && G.dir !== 'n') continue; const z = G.dir === 's' ? G.line - .7 : G.line + 1.7; stand([Math.floor(u), Math.floor(z)], u, z, 'guard'); } }
  party.forEach((C, i) => { C.pos.set(start[0] + .5 + (i % 2 ? .3 : -.3) * (i ? 1 : 0), start[1] + .5 + i * .7); });
  // the walking dead out in the open streets, never within the walls (zombie towns only, the owner 2027-01-02)
  const dead3d = new THREE.Group(); scene.add(dead3d);
  const dead = HOLD && !ED && !opts.mood ? raiseDead({ dead3d }, { seed, count: 6 + 3 * (P.rank | 0), inside: HOLD.inside, start, rng: rngOf(seed * 577 + 9),
    open: { w: MW, h: MH, at: (x, y) => WALKK.has(at(x, y)) && !hits(x + .5, y + .5, .3) } }) : [];
  const where = (x, y) => { const k = at(x, y); if (zoneName.get(I(x, y))) return zoneName.get(I(x, y)); if (k === 'square') { const own = P.nav?.squareAt?.(x, y); if (own) return own; } if (P.park && P.park(x, y)) return 'Park';
    const d = P.district(x, y), SN = { poor: 'Tanner Row', craft: 'Smiths’ Street', ware: 'Warehouse Lane', cottage: P.basis === 'fishing' ? 'Shore Lane' : 'Back Lane', miner: 'Miners’ Row', rich: 'Bell Street', common: 'Bell Street' };
    return { main: 'High Street', square: P.basis === 'road' ? 'Market street' : P.basis === 'fishing' ? 'Fish market' : 'Market square', street: SN[d], alley: P.basis === 'port' && y > 30 ? 'Quay lane' : 'Alley', lane: P.walls ? 'Wall lane' : SN[d], yardC: 'Churchyard', yard: 'Back yards', road: P.walls ? 'Road out of town' : 'Road', bridge: 'Bridge', out: P.walls ? 'Outside the walls' : 'Meadow', field: 'Fields', wall: 'Town wall', quay: P.basis === 'bridge' ? 'Riverside' : LAKE ? 'Lakeside' : 'Quay', pier: LAKE ? 'Jetty' : 'Pier', beach: LAKE ? 'Lake shore' : P.basis === 'fishing' ? 'Beach' : 'Shore' }[k] || 'Town'; };
  const cellTop = new Float32Array(MW * MH); { const topOf = new Map(); for (const h of houseInfo) if (h.id !== undefined) topOf.set(h.id, Math.max(topOf.get(h.id) || 0, h.top));
    for (let i = 0; i < MW * MH; i++) { const k = P.g[i]; cellTop[i] = k === 'lot' ? (topOf.get(lotId[i]) ?? 4) : k === 'church' ? 12 : k === 'guild' ? 8 : k === 'wall' ? 3.6 : k === 'pwall' ? 2.1 : k === 'works' ? 4 : k === 'spoil' ? 1.2 : 0; } }
  const top = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH) ? 0 : cellTop[I(x, y)];
  const greatCells = new Set(); for (const b of P.BENTRY || []) for (let y = b.y; y < b.y + b.d; y++) for (let x = b.x; x < b.x + b.w; x++) if (inG(x, y)) greatCells.add(I(x, y));   // (no height kept for the planned great buildings: about 9)
  const cellTopW = new Float32Array(MW * MH); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) cellTopW[I(x, y)] = cellTop[I(x, y)] ? cellTop[I(x, y)] + hAt(x + .5, y + .5) : -99;
  const topW = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH) ? -99 : cellTopW[I(x, y)];   // roof height above sea level, -99 where nothing stands
  yield;
  // ---------- the townsfolk: every resident has a home, most a workplace, and a day (the game's town schedule, W13) ----------
  // rounds.js gives everyone their day: the hour says what they are at, and the seconds on screen carry them from one place of
  // it to the next, so the town goes on while the party stands still. Indoors = not drawn here (indoors.js draws the room the
  // party is in). ONE instanced draw for all.
  const crowd = yield* (function* () {
    const rc = rngOf(seed * 53 + 11);
    const free = new Uint8Array(MW * MH); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) free[I(x, y)] = cellFree(x, y) ? 1 : 0;
    const nearFree = (x, y) => { const cx = Math.floor(x), cy = Math.floor(y); for (let rr = 0; rr < 3; rr++) for (let dy = -rr; dy <= rr; dy++) for (let dx = -rr; dx <= rr; dx++) { const X = cx + dx, Y = cy + dy; if (X >= 0 && Y >= 0 && X < MW && Y < MH && free[I(X, Y)]) return I(X, Y); } return -1; };
    // places: every door (home, shop, inn), spots on the square, the gates
    const PL = []; const addP = (x, y, kind, hid) => { const c = nearFree(x, y); if (c < 0) return -1; const same = c === I(Math.floor(x), Math.floor(y)); PL.push({ x: same ? x : c % MW + .5, y: same ? y : Math.floor(c / MW) + .5, c, kind, hid }); return PL.length - 1; };
    for (const h of houseInfo) if (h.door && !h.empty && !HOUSES.find((q) => q.id === h.hid)?.owned) addP(h.door[0], h.door[1], h.kind || 'home', h.hid);
    // the town's own buildings: where people pray, learn, drink and hold office
    const publicKind = (h) => { const p = h.church ? 'parish' : h.guild ? 'guildhall' : h.planner || ''; return /parish|chapel|church|abbey|priory|minster|cathedral|temple|shrine|friary|mosque|monastery/.test(p) ? 'temple' : /school|academy|college/.test(p) ? 'school' : /courtinn|flophouse|hotel|hostel/.test(p) ? 'inn' : 'civic'; };
    const placeId = (h) => (h.bid != null ? 'b' + h.bid : h.id);   // a house's own number is not a public building's
    for (const h of [P.CHURCH, P.GUILD, ...(P.WORKS || []), ...(P.BENTRY || [])]) if (h?.door && (!HOLD || HOLD.inside(h.door[0], h.door[1])) && !PL.some((q) => q.hid === placeId(h))) addP(h.door[0], h.door[1], publicKind(h), placeId(h));
    yield;
    // refugees (the chronicle): a household to each tent of the camp, at home in the open
    for (const t of campTents) addP(t[0], t[1] + 1.1, 'camp');
    // after the fall: the ruins outside the walls that scavengers go out to, and what grows inside them (owner 2027-01-02)
    const RUINED = !!HOLD || XK?.name === 'scrap';
    if (RUINED) { const rr = rngOf(seed * 911 + 1), cand = [], outWall = (x, y) => (HOLD ? !HOLD.inside(x, y) : P.walls && !P.walls.old && !P.walls.ins[I(x, y)]);
      if (HOLD) { for (const h of houseInfo) if (h.door && h.empty && outWall(h.door[0], h.door[1])) cand.push([h.door[0], h.door[1]]); }
      else cand.push(...SCAV);   // the junk heaps drawn beyond the walls
      const took = []; while (cand.length && took.length < 24) { const [x, y, fx, fy] = cand.splice(Math.floor(rr() * cand.length), 1)[0]; if (took.some(([a, b]) => Math.hypot(a - x, b - y) < (HOLD ? 4 : 2))) continue; took.push([x, y]); const k = addP(x, y, 'ruin'); if (k >= 0) PL[k].work = fx != null ? [fx, fy, 1.45] : [x, y, .8]; }   // what they pick through: the heap (pickers circle it) or the empty house's doorway
      const plots = []; for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) if (at(x, y) === 'field' && free[I(x, y)] && !outWall(x, y)) plots.push([x + .5, y + .5]);
      for (let k = 0; k < 8 && plots.length; k++) { const [x, y] = plots.splice(Math.floor(rr() * plots.length), 1)[0]; addP(x, y, 'plot'); } }
    const sqCells = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if ((at(x, y) === 'square' || at(x, y) === 'quay') && free[I(x, y)] && (!HOLD || HOLD.inside(x, y))) sqCells.push([x, y]);
    // the square's spots lie apart, so people stand in small groups with room to walk between (playtest 21: tight crowds hid the party)
    { const spots = []; for (let k = 0; k < sqCells.length * 3 && spots.length < 90; k++) { const [cx, cy] = sqCells[Math.floor(rc() * sqCells.length)], x = cx + .2 + rc() * .6, y = cy + .2 + rc() * .6;
      if (spots.some((s) => Math.hypot(s[0] - x, s[1] - y) < 1.7) || hits(x, y, .3)) continue; spots.push([x, y]); addP(x, y, 'square'); } }
    if (XK?.name === 'scrap' && P.SALVW) for (const [sx, sy] of P.SALVW) addP(sx, sy, 'square');   // the salvage yard's hands work there like the market's
    // seats people can walk up to: a spot of their own in front of each
    if (has3dFolk(FOLK)) for (const s of seatsAt) { if ((HOLD && !HOLD.inside(s.x, s.z)) || HOUSES.some((h) => h.door && Math.hypot(h.door[0] - s.x, h.door[1] - s.z) < .7)) continue; const before = PL.length, p = addP(s.x + s.tx * .55, s.z + s.tz * .55, 'square'); if (p < 0) continue; const Q = PL[p]; if (Math.hypot(Q.x - s.x, Q.y - s.z) > 1.25) { PL.length = before; continue; } Q.seat = s; }
    // street musicians: each act has the clearest bit of a square, kept free of everyone else's spots, and a half circle to hear it from
    const quiet = XK?.name === 'fallen' || !!S.siege || !!S.alone || !!HOLD, mrnd = rngOf(seed * 577 + 9);
    // a festival's band on a stage of its own, as near the middle of the square as there is room for it and for dancing in front (the owner, 2027-01-02)
    const feast = (S.feast || S.fair) && has3dFolk(FOLK) && !quiet ? (() => { const open = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH && free[I(x, y)] && (at(x, y) === 'square' || at(x, y) === 'quay');
      // what stands on the square (a cross, a well, stalls, benches) is not in the way of the stage or of those who watch
      const bare = (x, y) => open(x, y) && !solids.some((b) => b[0] < x + .95 && b[2] > x + .05 && b[1] < y + .95 && b[3] > y + .05) && !stallSpots.some(([a, b]) => Math.hypot(a - x - .5, b - y - .5) < 1) && !seatsAt.some((t) => Math.hypot(t.x - x - .5, t.z - y - .5) < .8);
      for (const [w, need] of [[5, 2.9], [4, 2.7], [3, 2.7], [4, 2], [3, 1.6]]) { let best = null; for (const [x, y] of sqCells) { let ok = true, room = 0; for (let j = 0; j < 2 && ok; j++) for (let i = 0; i < w && ok; i++) if (!bare(x + i, y + j)) ok = false; if (!ok) continue; for (let j = 2; j < 6; j++) for (let i = -1; i <= w; i++) if (bare(x + i, y + j)) room += j < 4 && i >= 0 && i < w ? 1.5 : 1; if (room < (w + 2) * need) continue;
          if (HOUSES.some((h) => h.door && h.door[0] > x - 1.4 && h.door[0] < x + w + 1.4 && h.door[1] > y - 1.6 && h.door[1] < y + 3.2)) continue; if (P.start && Math.abs(P.start[0] - x - w / 2) < w / 2 + 1 && Math.abs(P.start[1] - y) < 4) continue;
          const s = room * .35 - Math.hypot(x + w / 2 - midSq[0], y + 1 - midSq[1]) * .6; if (!best || s > best[2]) best = [x, y, s]; } if (best) return { x: best[0] + w / 2, y: best[1] + 1, w, x0: best[0], y0: best[1] }; } return null; })() : null;
    if (feast) { for (let j = 0; j < 2; j++) for (let i = 0; i < feast.w; i++) { const c = I(feast.x0 + i, feast.y0 + j); free[c] = 0; blockedCell.add(c); }
      const g = new THREE.Group(), H = .42, w = feast.w - .1, d = 1.86, put = (k, sx, sy, sz, x, y, z, rx = 0, rz = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), Mt[k] ?? Mt.wood); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); m.castShadow = m.receiveShadow = true; g.add(m); return m; }, CL = ['cloth_red', 'cloth_ochre', 'cloth_teal', 'cloth_green', 'cloth_linen'];
      put('wood', w, .07, d, 0, H - .035, 0); for (let i = 0; i <= feast.w; i++) for (const z of [-.86, .86]) put('beam', .09, H, .09, -w / 2 + .05 + i * (w - .1) / feast.w, H / 2, z); put('beam', w, .08, .06, 0, H - .1, d / 2 - .02); put('beam', .1, .08, d, -w / 2 + .05, H - .1, 0); put('beam', .1, .08, d, w / 2 - .05, H - .1, 0);
      for (let i = 0, n = feast.w * 3; i < n; i++) put(CL[i % 2 ? 4 : seed % 4], w / n, H - .1, .02, -w / 2 + (i + .5) * w / n, (H - .1) / 2, d / 2 + .02);   // a striped cloth round the front
      for (const s of [-1, 1]) { put('beam', .1, 2.5, .1, s * (w / 2 - .08), H + 1.25, -d / 2 + .1); put('beam', .1, 2.1, .1, s * (w / 2 - .08), H + 1.05, -.1); put('beam', .07, .07, .95, s * (w / 2 - .08), H + 2.3, -.45, .42); }
      { const n = feast.w * 2; for (let i = 0; i < n; i++) { const m = put(CL[i % 2 ? 4 : seed % 4], w / n + .01, .03, 1.15, -w / 2 + (i + .5) * w / n, H + 2.36, -.4, .36); m.castShadow = true; put(CL[i % 2 ? 4 : seed % 4], w / n, .2, .02, -w / 2 + (i + .5) * w / n, H + 2.1, .16); } }   // an awning over the back row
      put('wood', w - .25, .26, .78, 0, H + .13, -.5); put('beam', w - .25, .05, .03, 0, H + .24, -.1);   // the back row stands higher
      put('beam', .7, H * .5, .3, w / 2 - .6, H * .25, d / 2 + .2);   // a step up at the side
      for (const s of [-1, 1]) put('lamp', .16, .22, .16, s * (w / 2 - .08), H + 1.75, .06); if (!day) { addLight(feast.x, H + 2, feast.y + .3, 6, 7, LC, 2); addLight(feast.x, 2.6, feast.y + 3, 3.6, 7, LC, 1); }
      g.position.set(feast.x, hAt(feast.x, feast.y), feast.y); scene.add(g); }
    const feastBand = feast && (() => { const act = feastAct(MUSIC, (seed % 997) / 997), rows = lineUp(act, feast.w - .5), per = rows.length / 2, players = rows.map((q) => { const aside = q.back === .5 ? 0 : (q.back ? .5 : -.5) * Math.min(.62, (feast.w - 1) / per / 2), x = feast.x + q.x * .9 + aside, y = feast.y + (q.back === .5 ? .1 : q.back ? -.48 : .42); return { k: q.k, x, y, up: q.back === 1 ? .68 : .42, face: [x, y + 9] }; });
      return { id: 'feast', x: feast.x, y: feast.y, r: 1.1, act, style: MUSIC, players, ears: [], from: 11, to: 24, up: .42, feast: true, seed: Math.floor((seed * 7919) % 1e9) }; })();
    const acts = !has3dFolk(FOLK) || quiet ? [] : streetActs({ cells: sqCells, n: houseInfo.filter((h) => !h.empty).length * 4, style: MUSIC, rnd: mrnd, clear: (x, y) => { let d = 3; for (const [a, b] of stallSpots) d = Math.min(d, Math.hypot(a - x, b - y) - .5); for (const t of seatsAt) d = Math.min(d, Math.hypot(t.x - x, t.z - y) - .2);
      for (const b of solids) d = Math.min(d, Math.hypot(Math.max(b[0], Math.min(x, b[2])) - x, Math.max(b[1], Math.min(y, b[3])) - y)); for (const h of HOUSES) if (h.door) d = Math.min(d, Math.hypot(h.door[0] - x, h.door[1] - y) - .6); if (d < .9) return d;
      for (let yy = Math.floor(y - 3); yy <= y + 3; yy++) for (let xx = Math.floor(x - 3); xx <= x + 3; xx++) if (xx < 0 || yy < 0 || xx >= MW || yy >= MH || !free[I(xx, yy)] || (at(xx, yy) !== 'square' && at(xx, yy) !== 'quay')) d = Math.min(d, Math.hypot(Math.max(xx, Math.min(x, xx + 1)) - x, Math.max(yy, Math.min(y, yy + 1)) - y)); return d; } });
    // one band at a time near the stage
    if (feastBand) { for (let i = acts.length - 1; i >= 0; i--) if (Math.hypot(acts[i].x - feast.x, acts[i].y - feast.y) < 12) acts.splice(i, 1); acts.push(feastBand); }
    for (const A of acts) { for (const Q of PL) if (Q.kind === 'square' && !Q.seat && Math.hypot(Q.x - A.x, Q.y - A.y) < A.r + (A.feast ? 4.4 : 1.9)) Q.kind = 'gone';
      for (const [x, y] of A.ears) { const c = [Math.floor(x), Math.floor(y)]; if (!free[I(...c)] || at(...c) !== 'square' && at(...c) !== 'quay' || hits(x, y, .26)) continue; const p = addP(x, y, 'square'); if (p >= 0) PL[p].hears = A; } }
    const idx = (kind) => PL.map((p, i) => i).filter((i) => PL[i].kind === kind);
    const homes = PL.map((p, i) => i).filter((i) => PL[i].kind === 'home' || PL[i].kind === 'shop' || PL[i].kind === 'camp'), shops = idx('shop'), inns = idx('inn'), squares = idx('square'), publics = PL.map((p, i) => i).filter((i) => PL[i].kind === 'civic' || PL[i].kind === 'temple' || PL[i].kind === 'school'), gates = [];
    // where the watch stands: inside each gate the maps show
    for (const C of folk) if (C.guard) { const p = addP(C.pos.x + (gates.length % 2 ? .9 : -.9), C.pos.y - 1.2, 'gate'); if (p >= 0) gates.push(p); }
    const fields = new Map(), q = new Int32Array(MW * MH);
    const field = (c) => { let f = fields.get(c); if (f) return f; f = new Int16Array(MW * MH).fill(-1); let h = 0, t = 0; f[c] = 0; q[t++] = c;
      while (h < t) { const i = q[h++], x = i % MW, d = f[i] + 1; if (x > 0 && free[i - 1] && f[i - 1] < 0) { f[i - 1] = d; q[t++] = i - 1; } if (x < MW - 1 && free[i + 1] && f[i + 1] < 0) { f[i + 1] = d; q[t++] = i + 1; }
        if (i >= MW && free[i - MW] && f[i - MW] < 0) { f[i - MW] = d; q[t++] = i - MW; } if (i < MW * (MH - 1) && free[i + MW] && f[i + MW] < 0) { f[i + MW] = d; q[t++] = i + MW; } }
      fields.set(c, f); return f; };
    const reach = (a, b) => field(PL[b].c)[PL[a].c] >= 0;
    // roofs never show a head over them: baked once (the camera angle is fixed)
    const HS = 4, hid = new Uint8Array(MW * HS * MH * HS);
    for (let sy = 0; sy < MH * HS; sy++) for (let sx = 0; sx < MW * HS; sx++) { const x = (sx + .5) / HS, y = (sy + .5) / HS, g0 = hAt(x, y); let h = 0;
      for (const ox of [-.45, 0, .45]) for (let d = .15; d < 12 && !h; d += .2) if (topW(Math.floor(x + ox), Math.floor(y + d)) - g0 > d * 1.12 - .15) h = 1; hid[sy * MW * HS + sx] = h; }
    const hiddenAt = (x, y) => { const sx = Math.floor(x * HS), sy = Math.floor(y * HS); return sx < 0 || sy < 0 || sx >= MW * HS || sy >= MH * HS ? 0 : hid[sy * MW * HS + sx]; };
    // households: 2-7 people (mean ~4.75, Laslett); shopkeepers work at home; others at a shop, the inn, a market spot; children, carers and the old run errands
    const P_rank = [], P_job = [], P_home = [], P_work = [], P_role = [], P_third = [], P_sc = [], P_spd = [], P_jit = [];
    // (S.alone: nobody is out but those the world names; one hidden soul stays home, so nothing below counts an empty town)
    const CAP = S.alone ? 1 : window.CROWD_CAP || 5000; if (S.alone) folk.length = 0;
    const HH = []; window.__HH = HH; P.HH = HH;   // households by door, read by the interior planner
    // household size follows the house: its tier (district) and its floor area (bays x storeys), so a one-bay cottage never holds six adults
    // and a patrician house keeps its servants; a big shell let to the poor holds a second family of lodgers
    const houseAt = (x, y) => { let b = null, bd = 1.2; for (const q of HOUSES) { if (!q.door) continue; const d = Math.hypot(q.door[0] - x, q.door[1] - y); if (d < bd) { bd = d; b = q; } } return b; };
    const hhSize = (hs) => { const base = 2 + Math.floor(rc() * 3) + Math.floor(rc() * 3); if (!hs) return base;
      const bays = hs.W * hs.D * Math.max(1, hs.st), d = hs.dist, rich = d === 'rich' ? (hs.W * hs.D >= 6 && hs.st >= 2 ? 2 : 1) : d === 'ware' ? 1 : 0;
      const lo = rich === 2 ? 7 : rich === 1 ? 4 : 2, hi = Math.max(lo, Math.min(rich === 2 ? 11 : 9, 2 + bays));
      return Math.max(lo, Math.min(hi, base + (rich === 2 ? 4 : rich === 1 ? 1 : 0) + (d === 'poor' && bays >= 8 ? 2 + Math.floor(rc() * 2) : 0))); };
    // after the fall a house holds what is left of a family, or a few who banded together (owner 2027-01-02: fewer people)
    for (const hm of homes) { const hs = HOUSES.find((q) => q.id === PL[hm].hid) || houseAt(PL[hm].x, PL[hm].y), size = RUINED ? Math.max(1, Math.round(hhSize(hs) * .5)) : hhSize(hs); const isShop = PL[hm].kind === 'shop'; const hh = { x: PL[hm].x, y: PL[hm].y, size, kids: 0, house: hs ? hs.id : null }; HH.push(hh);
      for (let k = 0; k < size && P_home.length < CAP; k++) { let role = 1, work = -1; const kid = k >= 2 && hh.kids < 5 && rc() < (size >= 7 || hs && (hs.dist === 'rich' || hs.dist === 'ware') ? .3 : .6);   // merchants keep servants   // big households are mostly servants, apprentices or lodgers
        if (!kid && k < 2 && (k === 0 || rc() < .45)) { role = 0; const u = rc(); const pool = isShop && k === 0 ? [hm] : inns.length && u < .06 ? inns : shops.length && u < .54 ? shops : squares.length && u < .62 ? squares : publics.length && u < .8 ? publics : homes; work = pool[0]; let bd = 1e9;   // work near home, mostly
          for (let t = 0; t < 3; t++) { const j = pool[Math.floor(rc() * pool.length)], d = Math.hypot(PL[j].x - PL[hm].x, PL[j].y - PL[hm].y); if (d < bd) { bd = d; work = j; } }
          if (inns.includes(work)) role = 3; if (!reach(hm, work)) { work = -1; role = 1; } }
        if (kid) hh.kids++; P_job.push(kid ? 'child' : role === 3 ? 'tavern' : role === 0 ? (isShop && k === 0 ? 'keeper' : squares.includes(work) ? 'market' : publics.includes(work) ? 'clerk' : 'worker') : 'carer'); P_home.push(hm); P_rank.push(hs?.dist === 'rich' ? (k < 2 ? 'noble' : 'servant') : hs?.dist === 'ware' ? 'merchant' : hs?.dist === 'poor' ? 'poor' : 'common'); P_work.push(work); P_role.push(kid ? 2 : role); P_third.push(Math.floor(rc() * 3)); P_sc.push(kid ? KID_SCALE : 1); P_spd.push(kid ? 1.9 : 1.0 + rc() * .45); P_jit.push(rc() * .75); } }
    const n = window.CROWD_N ? Math.min(window.CROWD_N, P_home.length) : P_home.length, residents = n;
    // a household needs one to mind it: the others who have no post work at a shop, on the square or at someone else's house
    { const minded = new Set(); for (let i = 0; i < n; i++) { if (P_job[i] !== 'carer') continue; const hm = P_home[i]; if (!minded.has(hm)) { minded.add(hm); continue; } const u = rc(), pool = u < .4 ? shops : u < .55 ? squares.filter((p) => !PL[p].seat) : u < .85 ? homes : []; let w = -1, bd = 1e9;
      for (let t = 0; t < 4 && pool.length; t++) { const j = pool[Math.floor(rc() * pool.length)], d = Math.hypot(PL[j].x - PL[hm].x, PL[j].y - PL[hm].y); if (j !== hm && d < bd) { bd = d; w = j; } }
      if (w >= 0 && reach(hm, w)) { P_job[i] = PL[w].kind === 'square' ? 'market' : 'worker'; P_work[i] = w; P_role[i] = 0; } } }
    // a watch walks the streets, by day and by night: about one in forty-five
    { let left = Math.max(1, Math.round(n / 45)); const step = 7; for (let k = 0; k < n && left > 0; k++) { const i = (k * step + 3) % n; if ((P_job[i] === 'worker' && PL[P_work[i]]?.kind === 'home') || P_job[i] === 'carer') { P_job[i] = 'watch'; P_work[i] = -1; left--; } } }
    // after the fall the work is different: a group sends its able out to scavenge by day, tends whatever grows inside the
    // walls, and keeps more of its people on watch; one scavenging party a day is caught out in the ruins (owner 2027-01-02)
    const mix01 = (k) => { let a = Math.imul(k ^ 0x5bd1e995, 2654435761); a ^= a >>> 15; a = Math.imul(a, 0x85ebca6b); a ^= a >>> 13; return (a >>> 0) / 4294967296; };
    let TROUBLE = -1; if (RUINED) { const ruins = idx('ruin').length, plots = idx('plot').length; let watch = Math.round(n / 12), scav = 0;   // no more out than the heaps they can reach have room for, three to a side
      for (let i = 0; i < n; i++) { if (P_job[i] !== 'worker' && P_job[i] !== 'carer') continue; const u = mix01(i * 7 + seed);
        if (watch > 0 && u < .12) { P_job[i] = 'watch'; P_work[i] = -1; watch--; } else if (ruins && u < (XK?.name === 'scrap' ? .3 : .4) && scav < 3 * idx('ruin').filter((r) => reach(P_home[i], r)).length) { scav++; P_job[i] = 'scavenge'; P_work[i] = -1; } else if (plots && u < .55) { P_job[i] = 'grow'; P_work[i] = -1; } }
      const sc = []; for (let i = 0; i < n; i++) if (P_job[i] === 'scavenge') sc.push(i); if (sc.length) TROUBLE = P_home[sc[Math.floor(mix01((S.dayNo ?? 0) * 13 + seed) * sc.length)]]; }
    // nobody's shop, inn, church or school stands without hands: whoever lives nearest and has no fixed place of work takes it on
    for (const p of [...inns, ...publics, ...shops]) { let has = 0; for (let i = 0; i < n; i++) if (P_work[i] === p) has++; for (let need = (PL[p].kind === 'inn' ? 3 : PL[p].kind === 'shop' ? 1 : 2) - has; need > 0; need--) { let best = -1, bd = 60; for (let i = 0; i < n; i++) if (P_job[i] === 'carer' || (P_job[i] === 'worker' && PL[P_work[i]]?.kind === 'home')) { const d = Math.hypot(PL[P_home[i]].x - PL[p].x, PL[P_home[i]].y - PL[p].y) + (P_job[i] === 'carer' ? 9 : 0); if (d < bd && reach(P_home[i], p)) { bd = d; best = i; } } if (best < 0) break; P_work[best] = p; P_role[best] = PL[p].kind === 'inn' ? 3 : 0; P_job[best] = PL[p].kind === 'inn' ? 'tavern' : PL[p].kind === 'shop' ? 'keeper' : 'clerk'; } }
    const LATE = XK?.neon ? 27 : XK ? 23 : 21;   // when the evening crowd goes home: the stacks' night market runs till three, the newer settings till eleven
    // the few nearest places of a kind to a home that can be walked to; each person has their own order of them
    const nearby = new Map(), POOL = { ruin: idx('ruin'), plot: idx('plot'), shop: shops, inn: inns, home: homes, gate: gates, temple: publics.filter((p) => PL[p].kind === 'temple'), school: publics.filter((p) => PL[p].kind === 'school'), civic: publics.filter((p) => PL[p].kind === 'civic'), square: squares.filter((p) => !PL[p].seat), seat: squares.filter((p) => PL[p].seat) };
    const nearOf = (hm, kind) => { const k = hm + kind; let l = nearby.get(k); if (!l) { const H = PL[hm], most = kind === 'square' ? 14 : kind === 'ruin' ? 10 : kind === 'seat' ? 8 : kind === 'home' ? 7 : kind === 'shop' ? 6 : 3; l = (POOL[kind] || []).map((p) => [Math.hypot(PL[p].x - H.x, PL[p].y - H.y), p]).filter(([, p]) => p !== hm).sort((u, v) => u[0] - v[0]).slice(0, most * 2).filter(([, p]) => reach(hm, p)).slice(0, most).map(([, p]) => p); nearby.set(k, l); } return l; };
    const days = new Array(n).fill(null); let dayNo = S.dayNo ?? 0;
    // a house's scavengers keep together: the same ruins, in the same order, changing with the day
    const dayOf = (i) => (days[i] ??= roundOf(i + seed * 13, { job: P_job[i], home: P_home[i], work: P_work[i] }, (kind, k) => { const l = nearOf(P_home[i], kind); return !l.length ? -1 : kind === 'ruin' ? l[(k * 3 + P_home[i] * 7 + dayNo * 5) % l.length] : l[(k * 5 + i * 3 + (i >> 3)) % l.length]; }, { late: LATE, day: dayNo, rest: dayNo > 0 && dayNo % 7 === 0, lit: !!XK?.neon, ruined: RUINED, trouble: P_job[i] === 'scavenge' && P_home[i] === TROUBLE, stranded: !(HOLD && !opts.mood) }));
    const sk = new Uint16Array(n), stay = new Float32Array(n), plan = new Array(n).fill(null), indoorsy = (i) => ((Math.imul(i + 1, 2654435761) >>> 0) / 4294967296) < Math.max(WX.indoors || 0, S.siege ? .75 : 0);   // an army before the walls: most people keep to their houses
    // where someone wants to be at hour h: a place's number
    const wantStop = (i, B) => { if (S.alone) return { p: P_home[i], stay: [400, 0] }; const s = B.stops[sk[i] % B.stops.length], out = PL[s.p]?.kind; return indoorsy(i) && B.doing !== 'beat' && (out === 'square' || out === 'gate') ? { p: P_home[i], stay: s.stay } : s; };
    const want = (i, h) => wantStop(i, blockAt(dayOf(i), h)).p;
    yield;
    const ST_IN = 0, ST_WALK = 1, ST_STAND = 2;
    const st = new Uint8Array(n), at0 = new Int32Array(n), dest = new Int32Array(n), until = new Float32Array(n), errand = new Uint8Array(n);
    const ax = new Float32Array(n), ay = new Float32Array(n), ox = new Float32Array(n), oy = new Float32Array(n), face = new Float32Array(n), ph = new Float32Array(n), wk = new Uint8Array(n), hauled = new Uint8Array(n), wt = new Int32Array(n), wx = new Float32Array(n), wy = new Float32Array(n);
    const row = new Uint8Array(n);   // which side of them shows: front, side, back
    const outdoor = (p) => p >= 0 && (PL[p].kind === 'square' || PL[p].kind === 'gig' || PL[p].kind === 'camp' || PL[p].kind === 'gate' || PL[p].kind === 'ruin' || PL[p].kind === 'plot');
    // a spot out of doors holds four at most, a seat two: whoever finds it full takes the nearest with room, or goes in at
    // home (Sonnet post-apocalyptic playtest, 2026-12-25: eight people stood on one spot of a small square)
    const load = new Int16Array(PL.length + 64), planned = new Int32Array(n).fill(-1), given = new Int32Array(n).fill(-1);
    const hasRoom = (p) => (PL[p].kind !== 'square' && PL[p].kind !== 'gate' && PL[p].kind !== 'ruin') || load[p] < (PL[p].hears ? 1 : PL[p].seat ? 2 : PL[p].kind === 'gate' || PL[p].kind === 'ruin' ? 3 : 4);   // a heap's side three pickers at most: the rest try the next heap   // a gate too: six people packed the arch round the party (playtest, 2026-12-25)
    const spotOf = (i, p, fresh) => { if (p < 0 || (PL[p].kind !== 'square' && PL[p].kind !== 'gate' && PL[p].kind !== 'ruin')) { planned[i] = given[i] = p; return p; } if (planned[i] === p && !fresh) return given[i];
      planned[i] = p; given[i] = (!fresh && at0[i] === p) || hasRoom(p) ? p : PL[p].kind === 'ruin' ? nearOf(P_home[i], 'ruin').find((q) => hasRoom(q) && reach(P_home[i], q)) ?? p : nearOf(P_home[i], 'square').find(hasRoom) ?? squares.find((q) => !PL[q].seat && hasRoom(q) && reach(P_home[i], q)) ?? P_home[i]; load[given[i]]++; return given[i]; };
    // one at a time through a door (Sonnet company playtest, 2026-12-25: some twenty people in a heap on a doorstep)
    const held = new Float32Array(n), cameOut = new Float32Array(PL.length + 64).fill(-9), doorBusy = (i) => st[i] === ST_IN && clockC - cameOut[at0[i]] < .9;
    const goTo = (i, p) => { if (p === at0[i] && st[i] !== ST_WALK) return; if (st[i] === ST_IN) { const D0 = PL[at0[i]]; ax[i] = D0.x; ay[i] = D0.y; cameOut[at0[i]] = clockC; } if (field(PL[p].c)[Math.min(MW * MH - 1, Math.max(0, I(Math.floor(ax[i]), Math.floor(ay[i]))))] < 0) return; st[i] = ST_WALK; dest[i] = p; };
    // nobody stands in a stall, a bench or a barrel: a spot of theirs that lies in one moves to the nearest side of it
    // (Sonnet wuxia playtest, 2026-12-23: shoppers stood inside the market stalls)
    const clearOf = (i) => { if (PL[at0[i]]?.seat || !hits(ax[i], ay[i], .24)) return; for (let r = .2; r < 2; r += .2) for (let k = 0; k < 12; k++) { const x = ax[i] + Math.cos(ph[i] + k * Math.PI / 6) * r, y = ay[i] + Math.sin(ph[i] + k * Math.PI / 6) * r; if (free[I(Math.floor(x), Math.floor(y))] && !hits(x, y, .24)) { ax[i] = x; ay[i] = y; return; } } };
    const arrive = (i, p) => { at0[i] = p; st[i] = outdoor(p) ? ST_STAND : ST_IN; stay[i] = clockC + stayAt(wantStop(i, plan[i] ?? blockAt(dayOf(i), S.hour)), rc()); hauled[i] = PL[p]?.kind === 'ruin' ? 1 : 0;   // what they found at a heap goes with them in a sack, to the next heap or home
      if (st[i] === ST_STAND && PL[p]?.kind === 'ruin') { const r = .5 + ((i * 37) % 7) / 8, x = ax[i] + Math.cos(ph[i] * 3) * r, y = ay[i] + Math.sin(ph[i] * 3) * r; if (free[I(Math.floor(x), Math.floor(y))] && !hits(x, y, .24)) { ax[i] = x; ay[i] = y; } }   /* pickers spread out over the heap's side, not shoulder to shoulder */
      if (st[i] === ST_STAND) clearOf(i); };
    // those with one thing to do all day: hands in the fields, anglers at the water's edge, someone who plays on the square
    const extras = []; if (has3dFolk(FOLK)) { const take = (list, k) => { const out = []; for (let i = 0; i < k && list.length; i++) out.push(...list.splice(Math.floor(rc() * list.length), 1)); return out; }, fieldsC = [], edge = [], WET = new Set(['river', 'sea', 'stream']);
      for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { if (!free[I(x, y)] || (HOLD && !HOLD.inside(x, y))) continue; const k = at(x, y); if (k === 'field') fieldsC.push([x, y]); else if (k === 'quay' || k === 'pier') for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1]]) if (WET.has(at(x + dx, y + dy))) { edge.push([x, y, dx, dy]); break; } }
      if (FOLK !== 'space' && FOLK !== 'cyber') for (const [x, y] of take(fieldsC, Math.min(9, Math.ceil(fieldsC.length / 40)))) { const a = rc() * 6.28; extras.push({ x: x + .5, y: y + .5, from: 6.5, to: 18, own: { name: 'hoe', face: [x + .5 + Math.sin(a) * 9, y + .5 + Math.cos(a) * 9] } }); }
      for (const [x, y, dx, dy] of take(edge, Math.min(4, Math.ceil(edge.length / 12)))) { const s = { x: x + .5 + dx * .36, z: y + .5 + dy * .36, h: .02, tx: dx, tz: dy }; extras.push({ x: x + .5, y: y + .5, from: 5, to: 20, own: { name: 'fish', seat: s } }); }
      for (const A of acts) for (const q of A.players) { const d = playedWith(q.k); extras.push({ x: q.x, y: q.y, up: q.up ?? A.up, from: A.from, to: A.to, plays: q.k, act: A, own: { ...d, face: q.face } }); } }
    if (S.alone) extras.length = 0;
    yield;
    // the settings with 3D people: residents first, then those who stand at the stalls and gates
    const F3 = has3dFolk(FOLK) ? townFolk([...Array.from({ length: n }, (_, i) => ({ seed: seed * 977 + i, kid: P_role[i] === 2, home: P_home[i], role: P_job[i] === 'watch' ? 'guard' : P_job[i] === 'keeper' || P_job[i] === 'tavern' ? 'keeper' : undefined, rank: P_rank[i], job: P_job[i] })), ...folk.map((C, i) => ({ seed: seed * 31 + i * 7 + 5, role: C.guard ? 'guard' : 'keeper', turn: C.guard ? 0 : 1.2 })), ...extras.map((E, i) => ({ seed: seed * 17 + i * 13 + 3, turn: E.turn, plays: E.plays }))], { set: FOLK, people: opts.people, seed, guards: opts.guards, tones: opts.tones }) : null;
    const FK = F3 ? null : crowdOf(FOLK, seed, Array.from({ length: n }, (_, i) => ({ kid: P_role[i] === 2, home: P_home[i] })), opts.people), mesh = F3 ? F3.group : FK.mesh, hgt = FK?.height; scene.add(mesh); if (S.alone) mesh.visible = false;
    for (let i = 0; i < n; i++) if (P_job[i] === 'carer' && F3?.who(i).old) P_job[i] = 'old';
    yield;
    let clockC = 0, lastHour = S.hour;
    // everyone where the hour has them, some way into it: when the town opens, and after a jump of the clock
    const settle = (h) => { lastHour = h; load.fill(0); for (let i = 0; i < n; i++) { const B = plan[i] = blockAt(dayOf(i), h); let u = rc() * B.stops.reduce((a, s) => a + Math.min(400, s.stay[0] + s.stay[1]), 0); sk[i] = 0; for (let k = 0; k < B.stops.length; k++) { u -= Math.min(400, B.stops[k].stay[0] + B.stops[k].stay[1]); if (u <= 0) { sk[i] = k; break; } }
      const s = wantStop(i, B); let p = spotOf(i, s.p, true); if (p < 0 || !reach(P_home[i], p)) p = P_home[i]; const P0 = PL[p], own = outdoor(p) && !P0.seat ? 1 : 0; at0[i] = p; ax[i] = P0.x + ox[i] * own; ay[i] = P0.y + oy[i] * own; st[i] = outdoor(p) ? ST_STAND : ST_IN; stay[i] = clockC + stayAt(s, rc()) * rc(); if (st[i] === ST_STAND) clearOf(i); } };
    for (let i = 0; i < n; i++) { ox[i] = (rc() - .5) * .9; oy[i] = (rc() - .5) * .9; ph[i] = rc() * 6.28; face[i] = rc() < .5 ? 1 : -1; row[i] = rc() < .6 ? 0 : 1; }
    yield;
    settle(S.hour);
    // ---- an audience: townsfolk nearby come over to whoever plays and stay until it is over (a festival's stage, the party performing)
    const gigs = [], called = new Map();   // called: resident -> the place they were called to
    const calls = (i) => P_role[i] !== 2 && P_job[i] !== 'watch' && P_job[i] !== 'keeper' && P_job[i] !== 'tavern' && !called.has(i) && PL[at0[i]]?.kind !== 'ruin';
    const openGig = (G, spots) => { G.spots = []; for (const q of spots) { const c = nearFree(q.x, q.y); if (c !== I(Math.floor(q.x), Math.floor(q.y)) || hits(q.x, q.y, .22) || seatsAt.some((t) => Math.hypot(t.x - q.x, t.z - q.y) < .75)) continue; let p = PL.findIndex((Q) => Q.kind === 'gig' && !Q.used); if (p < 0) { if (PL.length >= load.length) break; p = PL.push({ kind: 'gig' }) - 1; } Object.assign(PL[p], { x: q.x, y: q.y, c, kind: 'gig', used: true, dance: !!q.dance }); G.spots.push(p); } gigs.push(G); };
    const shutGig = (G) => { gigs.splice(gigs.indexOf(G), 1); for (const p of G.spots) PL[p].used = false; for (const [i, p] of called) if (G.spots.includes(p)) { called.delete(i); stay[i] = clockC + rc() * 5; } };
    /** calls the nearest people to the places still free; now: they are there already */
    const fillGig = (G, count, now) => { for (const p of G.spots) { if (count <= 0) break; let taken = false; for (const v of called.values()) if (v === p) { taken = true; break; } if (taken) continue; let best = -1, bd = 26; for (let i = 0; i < n; i++) { if (!calls(i)) continue; const inside = st[i] === ST_IN, x = inside ? PL[at0[i]].x : ax[i], y = inside ? PL[at0[i]].y : ay[i], d = Math.hypot(x - PL[p].x, y - PL[p].y) + (inside ? 7 : 0); if (d < bd && field(PL[p].c)[cellOfs(x, y)] >= 0) { bd = d; best = i; } }
        if (best < 0) return; called.set(best, p); count--; if (now) { at0[best] = p; ax[best] = PL[p].x; ay[best] = PL[p].y; st[best] = ST_STAND; stay[best] = 1e9; } } };
    const cellOfs = (x, y) => I(Math.min(MW - 1, Math.max(0, Math.floor(x))), Math.min(MH - 1, Math.max(0, Math.floor(y))));
    const feastGig = feastBand && { x: feast.x, y: feast.y, r: 4.6, act: feastBand, spots: [] };
    if (feastGig) { openGig(feastGig, audience(feast.x, feast.y + .4, .9, { dance: Math.min(8, Math.round(n / 14)), most: Math.min(16, Math.round(n / 9)) })); if (S.hour >= feastBand.from && S.hour < feastBand.to) fillGig(feastGig, 99, true); }
    /** the party plays at x, y: people come over to listen; null: it is over */
    let partyGig = null; const gather = (at, count) => { if (partyGig) { shutGig(partyGig); partyGig = null; } if (!at) return; partyGig = { x: at.x, y: at.y, r: 3.4, spots: [] }; openGig(partyGig, audience(at.x, at.y, .95, { most: count })); fillGig(partyGig, 99, false); };
    const PT = F3 ? pastimes({ count: n + folk.length + extras.length, who: F3.who, seats: seatsAt }) : null, standsAt = (j) => (j < n && st[j] === ST_STAND ? [ax[j], ay[j]] : null), close = [], ask = { at: standsAt, near: close };
    extras.forEach((E, k) => PT.set(n + folk.length + k, E.own)); folk.forEach((C, k) => { if (C.stall) PT.set(n + k, { name: 'offer', face: [C.pos.x + 4, C.pos.y + 1.5] }); });
    yield;
    const bg = new THREE.CircleGeometry(.24, 16); bg.rotateX(-Math.PI / 2);
    const blobs = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ map: blob, color: 0, transparent: true, depthWrite: false }), Math.max(1, n)); blobs.frustumCulled = false; blobs.count = n; blobs.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(blobs);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.18, 0, 0)), Q0 = new THREE.Quaternion(), Pv = new THREE.Vector3(), Sv = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 0);
    const HB = new Int32Array(MW * MH), NX = new Int32Array(Math.max(1, n)); let outside = 0;
    // a stall stands open by day (the night market's far into the night); its keeper goes home when nobody is looking
    const stallHours = (hour) => (hour >= 6.8 && hour < (XK?.neon ? 24 : XK ? 20.5 : 18.6)) || (XK?.neon && hour < 3), stallOpen = (C, hour, partyPos) => { const open = stallHours(hour); if (open || C.shut === undefined || partyPos.every((p) => Math.hypot(p.x - C.pos.x, p.y - C.pos.y) > 11)) C.shut = !open; return !C.shut; };
    const cellOf = (x, y) => I(Math.min(MW - 1, Math.max(0, Math.floor(x))), Math.min(MH - 1, Math.max(0, Math.floor(y))));
    let gigT = 0; const update = (dt, partyPos, hour) => { clockC += dt; if ((S.dayNo ?? 0) !== dayNo) { dayNo = S.dayNo ?? 0; days.fill(null); }
      { const jump = Math.abs(((hour - lastHour + 36) % 24) - 12); if (jump > .75) settle(hour); else lastHour = hour; } F3?.begin(F3.group.parent?.parent ? cam : null); PT?.tick(dt); const on = acts.filter((A) => hour >= A.from && hour < A.to); if (gigs.length && (gigT -= dt) < 0) { gigT = 1.2; if (feastGig) { const plays = on.includes(feastBand); if (plays) fillGig(feastGig, 2, false); else if (called.size) for (const [i, p] of called) if (feastGig.spots.includes(p)) { called.delete(i); stay[i] = clockC; } } if (partyGig) fillGig(partyGig, 2, false); } HB.fill(-1); load.fill(0); for (let i = 0; i < n; i++) if (st[i] !== ST_IN) { load[st[i] === ST_WALK ? dest[i] : at0[i]]++; const c = cellOf(ax[i], ay[i]); NX[i] = HB[c]; HB[c] = i; }
      outside = 0;
      for (let i = 0; i < n; i++) { let moving = false;
        // the schedule: a few people a frame look at the clock (cheap), everyone within about a second
        const call = called.size ? called.get(i) : undefined;
        if (call !== undefined) { if (st[i] === ST_WALK ? dest[i] !== call : at0[i] !== call) { goTo(i, call); if (st[i] !== ST_WALK) called.delete(i); } }
        else if (((i + Math.floor(clockC * 60)) & 63) === 0 || st[i] === ST_STAND) {
          const B = blockAt(dayOf(i), hour); let go = false;
          if (B !== plan[i]) { plan[i] = B; sk[i] = 0; go = true; } else if (st[i] !== ST_WALK && B.stops.length > 1 && clockC >= stay[i]) { sk[i] = (sk[i] + 1) % B.stops.length; go = true; }
          const w = spotOf(i, wantStop(i, B).p); if (go && st[i] !== ST_WALK && w === at0[i]) stay[i] = clockC + stayAt(wantStop(i, B), rc()); else if (w >= 0 && st[i] !== ST_WALK && w !== at0[i] && !doorBusy(i)) { goTo(i, w); if (st[i] !== ST_WALK) { at0[i] = w; stay[i] = clockC + 20; } } else if (go && w >= 0 && st[i] === ST_WALK && dest[i] !== w && field(PL[w].c)[cellOf(ax[i], ay[i])] >= 0) dest[i] = w; }
        if (st[i] === ST_IN) { M.compose(Z, Q0, Z); FK?.mesh.setMatrixAt(i, M); blobs.setMatrixAt(i, M); continue; }
        if (st[i] === ST_WALK) { const T = PL[dest[i]], f = field(T.c), c = cellOf(ax[i], ay[i]); let tx, ty;
          if (f[c] < 0) { st[i] = ST_IN; at0[i] = P_home[i]; }
          else if (f[c] === 0) { const own = outdoor(dest[i]) && !T.seat ? 1 : 0; tx = T.x + ox[i] * own; ty = T.y + oy[i] * own; if (Math.hypot(tx - ax[i], ty - ay[i]) < .2) { arrive(i, dest[i]); tx = undefined; } }
          else { let best = c, bv = f[c]; const x0 = c % MW, y0 = (c / MW) | 0;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x0 + dx, Y = y0 + dy; if (X < 0 || Y < 0 || X >= MW || Y >= MH) continue; const k = I(X, Y);
              if (!free[k] || f[k] < 0) continue; if (dx && dy && (!free[I(x0 + dx, y0)] || !free[I(x0, y0 + dy)])) continue; const v = f[k] + (dx && dy ? .4 : 0); if (v < bv) { bv = v; best = k; } }
            tx = best % MW + .5 + ox[i]; ty = ((best / MW) | 0) + .5 + oy[i]; if (f[best] === 0) { tx = T.x; ty = T.y; } }
          if (tx !== undefined) { let vx = tx - ax[i], vy = ty - ay[i]; const d = Math.hypot(vx, vy) || 1; vx /= d; vy /= d; const cx = Math.floor(ax[i]), cy = Math.floor(ay[i]);
            for (const p of partyPos) { const qx = ax[i] - p.x, qy = ay[i] - p.y, dd = Math.hypot(qx, qy); if (dd < .75 && dd > 1e-3) { vx += qx / dd * (.75 - dd) * 2.2 - vy * .6; vy += qy / dd * (.75 - dd) * 2.2 + vx * .6; } }
            for (let yy = cy - 1; yy <= cy + 1; yy++) for (let xx = cx - 1; xx <= cx + 1; xx++) { if (xx < 0 || yy < 0 || xx >= MW || yy >= MH) continue; for (let j = HB[I(xx, yy)]; j >= 0; j = NX[j]) { if (j === i) continue; const qx = ax[i] - ax[j], qy = ay[i] - ay[j], dd = Math.hypot(qx, qy); if (dd < .42 && dd > 1e-3) { vx += qx / dd * (.42 - dd) * 2; vy += qy / dd * (.42 - dd) * 2; } } }
            const sp = P_spd[i] * dt, nx = ax[i] + vx * sp, ny = ay[i] + vy * sp; let pb = false;
            for (const p of partyPos) if (Math.hypot(nx - p.x, ny - p.y) < .42 && Math.hypot(nx - p.x, ny - p.y) < Math.hypot(ax[i] - p.x, ay[i] - p.y)) pb = true;   // never walk through the party: wait instead
            // but where it fills a lane, squeeze by after a moment, or the whole street gathers behind it
            if (pb) { held[i] += dt; if (held[i] > 1.5) pb = false; } else if (held[i] > 0) held[i] = Math.max(0, held[i] - dt * .5);
            if (pb && !outdoor(dest[i]) && Math.hypot(T.x - ax[i], T.y - ay[i]) < 1.6) { arrive(i, dest[i]); continue; }   // the party stands on the doorstep: they slip in past it, and don't gather round
            if (!pb) { if (free[cellOf(nx, ny)] && !hits(nx, ny, .14)) { ax[i] = nx; ay[i] = ny; } else if (!hits(ax[i] + (tx - ax[i]) / d * sp, ay[i] + (ty - ay[i]) / d * sp, .14)) { ax[i] += (tx - ax[i]) / d * sp; ay[i] += (ty - ay[i]) / d * sp; }
              else { ox[i] *= .5; oy[i] *= .5; const bx = Math.floor(tx - ox[i]) + .5, by = Math.floor(ty - oy[i]) + .5, bd = Math.hypot(bx - ax[i], by - ay[i]) || 1; ax[i] += (bx - ax[i]) / bd * Math.min(sp, bd); ay[i] += (by - ay[i]) / bd * Math.min(sp, bd); } }   // wedged on a prop corner: walk the cell centres, which are always clear
            if (!pb && f[c] <= 1 && Math.abs(ax[i] - (nx - vx * sp)) + Math.abs(ay[i] - (ny - vy * sp)) < 1e-4 && Math.hypot(T.x - ax[i], T.y - ay[i]) < 1.2) { arrive(i, dest[i]); continue; }   // a door step a prop half-covers: close enough, go in
            moving = !pb; if (vx < -.05) face[i] = -1; else if (vx > .05) face[i] = 1; row[i] = Math.abs(vx) >= Math.abs(vy) * .8 ? 1 : vy > 0 ? 0 : 2; } }
        if (st[i] === ST_STAND) { let vx = 0, vy = 0; const cx = Math.floor(ax[i]), cy = Math.floor(ay[i]);
          for (let yy = cy - 1; yy <= cy + 1; yy++) for (let xx = cx - 1; xx <= cx + 1; xx++) { if (xx < 0 || yy < 0 || xx >= MW || yy >= MH) continue; for (let j = HB[I(xx, yy)]; j >= 0; j = NX[j]) { if (j === i) continue; const qx = ax[i] - ax[j], qy = ay[i] - ay[j], dd = Math.hypot(qx, qy); if (dd < .7) { if (dd < 1e-3) { vx += Math.cos(ph[i]); vy += Math.sin(ph[i]); } else { vx += qx / dd * (.7 - dd); vy += qy / dd * (.7 - dd); } } } }
          for (const p of partyPos) { const qx = ax[i] - p.x, qy = ay[i] - p.y, dd = Math.hypot(qx, qy); if (dd < 1.1 && dd > 1e-3) { vx += qx / dd * (1.1 - dd) * 3; vy += qy / dd * (1.1 - dd) * 3; } }   // they make way for the party
          if (vx || vy) { const d = Math.hypot(vx, vy), sp = Math.min(d, .6 * dt) / d, nx = ax[i] + vx * sp, ny = ay[i] + vy * sp; if (free[cellOf(nx, ny)] && !hits(nx, ny, .14)) { ax[i] = nx; ay[i] = ny; } }   // a group on a spot spreads into a loose ring instead of stacking
          // scavengers work round the heap: every few seconds each moves to another place on it and sets to again (the owner 2027-01-02:
          // "do they actually search and interact with things")
          wk[i] = 0; const W0 = PL[at0[i]]?.work; if (W0) { const turn = Math.floor((clockC + ph[i] * 9) / 8);
            const taken = (c) => { for (let j = 0; j < n; j++) if (j !== i && at0[j] === at0[i] && Math.hypot(wx[j] - c[0], wy[j] - c[1]) < .6) return true; return false; };
            if (wt[i] !== turn + 1) { wt[i] = turn + 1; const a0 = ph[i] * 5 + turn * 1.9 + (i % 5) * 1.3; wx[i] = ax[i]; wy[i] = ay[i];   // a new place on the heap: the first open one round from here with nobody on it
              const RING = W0[3] ??= (() => { const l = []; for (let q = -2; q <= 2; q++) for (let r2 = -2; r2 <= 2; r2++) { const d = Math.max(Math.abs(q), Math.abs(r2)); if (d === 0 || (W0[2] < 1 && d > 1)) continue; const x = Math.floor(W0[0]) + r2 + .5, y = Math.floor(W0[1]) + q + .5; if (free[cellOf(x, y)] && !hits(x, y, .2)) l.push([x, y, d]); } return l; })();
              for (let k = 0; k < RING.length * 2; k++) { const [x, y, d] = RING[(Math.floor(a0 * 7) + k * 5) % RING.length]; if (d !== (k < RING.length ? 1 : 2)) continue; /* the heap's foot first, then a step back */ if (!free[cellOf(x, y)] || hits(x, y, .2)) continue; let clear = true; for (let q = 1; q <= 8 && clear; q++) { const lx = ax[i] + (x - ax[i]) * q / 8, ly = ay[i] + (y - ay[i]) * q / 8; if (!free[cellOf(lx, ly)] || hits(lx, ly, .14)) clear = false; } if (!clear) continue; if (!taken([x, y])) { wx[i] = x; wy[i] = y; break; } } }
            const tx = wx[i], ty = wy[i], dx = tx - ax[i], dy = ty - ay[i], dd = Math.hypot(dx, dy);
            if (dd > .18 && dd < 5) { const sp = Math.min(dd, .55 * dt) / dd, nx = ax[i] + dx * sp, ny = ay[i] + dy * sp; if (free[cellOf(nx, ny)] && !hits(nx, ny, .14)) { ax[i] = nx; ay[i] = ny; wk[i] = 1; face[i] = dx < 0 ? -1 : 1; } } } }
        if (st[i] === ST_IN) { M.compose(Z, Q0, Z); FK?.mesh.setMatrixAt(i, M); blobs.setMatrixAt(i, M); continue; }
        outside++;
        if (F3) { const gy = hAt(ax[i], ay[i]), s = F3.tall(i); let look = null; for (const p of partyPos) if (Math.hypot(ax[i] - p.x, ay[i] - p.y) < 1.4) { look = p; break; }   // they look at whoever steps up to them
          close.length = 0; if (st[i] === ST_STAND && PT.P[i].wait <= dt) { const cx = Math.floor(ax[i]), cy = Math.floor(ay[i]); for (let yy = Math.max(0, cy - 2); yy <= Math.min(MH - 1, cy + 2); yy++) for (let xx = Math.max(0, cx - 2); xx <= Math.min(MW - 1, cx + 2); xx++) for (let j = HB[I(xx, yy)]; j >= 0; j = NX[j]) if (j !== i && st[j] === ST_STAND) close.push(j); }
          ask.x = ax[i]; ask.z = ay[i]; ask.going = st[i] !== ST_STAND || wk[i] === 1; ask.work = st[i] === ST_STAND ? PL[at0[i]]?.work ?? null : null; ask.place = PL[at0[i]].seat; ask.party = look; ask.evening = hour >= 18; ask.music = null; for (const A of on) if (Math.hypot(ax[i] - A.x, ay[i] - A.y) < A.r + 2.6) { ask.music = [A.x, A.y]; break; } for (const G of gigs) if (Math.hypot(ax[i] - G.x, ay[i] - G.y) < G.r + 1.4 && (!G.act || on.includes(G.act))) ask.music = [G.x, G.y]; ask.dance = st[i] === ST_STAND && !!PL[at0[i]]?.dance;
          const act = PT.of(i, dt, ask); act.load = st[i] === ST_WALK && hauled[i] === 1; F3.place(i, ax[i], gy, ay[i], dt, act.look ?? look, act); Pv.set(ax[i] + act.sx, .012 + gy, ay[i] + act.sz); Sv.set(1.5 * s, 1, 1.2 * s); M.compose(Pv, Q0, Sv); blobs.setMatrixAt(i, M); continue; }
        FK.pose(i, moving ? 3 + Math.floor(clockC * 6.5 * P_spd[i] + ph[i]) % 4 : (clockC * .9 + ph[i] * 3) % 4 < .16 ? 2 : Math.floor(clockC * 1.3 + ph[i]) % 2, row[i], row[i] === 1 && face[i] < 0 ? 1 : 0);
        if (hiddenAt(ax[i], ay[i])) { M.compose(Z, Q0, Z); FK?.mesh.setMatrixAt(i, M); blobs.setMatrixAt(i, M); continue; }
        const s = P_sc[i];
        const gy = hAt(ax[i], ay[i]); Pv.set(ax[i], hgt * s / 2 - 1 / 32 + gy, ay[i] + .05); Sv.set(s, s, s); M.compose(Pv, Q, Sv); mesh.setMatrixAt(i, M);
        Pv.set(ax[i], .012 + gy, ay[i] + .07); Sv.set(1.5 * s, 1, .9 * s); M.compose(Pv, Q0, Sv); blobs.setMatrixAt(i, M); }
      if (F3) { folk.forEach((C, k) => { if (C.stall && !stallOpen(C, hour, partyPos)) return; const near = partyPos.find((p) => Math.hypot(C.pos.x - p.x, C.pos.y - p.y) < 1.8); F3.place(n + k, C.pos.x, hAt(C.pos.x, C.pos.y), C.pos.y, dt, near, C.stall ? PT.of(n + k, dt, { going: false }) : null); });
        extras.forEach((E, k) => { if (hour < E.from || hour >= E.to) return; const act = PT.of(n + folk.length + k, dt, { x: E.x, z: E.y, going: false }); F3.place(n + folk.length + k, E.x, (E.up ? hAt(E.act.x, E.act.y) + E.up : hAt(E.x, E.y)), E.y, dt, act.look, act); }); F3.end(); }
      else { mesh.instanceMatrix.needsUpdate = true; FK.flush(); }
      blobs.instanceMatrix.needsUpdate = true; };
    update(0, [], S.hour);
    // the one out of doors nearest a spot (E speaks to them), or null
    const nearest = (x, y, r) => { let best = null, bd = r; for (let i = 0; i < n; i++) { if (st[i] === ST_IN) continue; const d = Math.hypot(ax[i] - x, ay[i] - y); if (d < bd) { bd = d; best = { i, kid: P_role[i] === 2, job: P_job[i], doing: plan[i]?.doing, looks: F3 ? lookWords(F3.who(i)) : undefined, d, hx: PL[P_home[i]]?.x, hy: PL[P_home[i]]?.y }; } } return best; };
    /** the street musician nearest a spot while they play, or null */
    const musician = (x, y, r, hour) => { let best = null, bd = r; extras.forEach((E, k) => { if (!E.plays || hour < E.from || hour >= E.to) return; const d = Math.hypot(E.x - x, E.y - y); if (d < bd) { bd = d; best = { job: 'musician', plays: E.plays, looks: F3 ? lookWords(F3.who(n + folk.length + k)) : undefined, d }; } }); return best; };
    // where today's scavengers in trouble are caught out
    const troubleAt = (() => { for (let i = 0; i < n; i++) if (P_job[i] === 'scavenge' && P_home[i] === TROUBLE) { const B = dayOf(i).find((b) => b.doing === 'pinned' || b.doing === 'stranded'), p = B?.stops[0]?.p; return p >= 0 ? [PL[p].x, PL[p].y] : null; } return null; })();
    // who is in a building at this hour, and who else may drop in (indoors.js)
    const inside = (h) => { if (!F3 || !h || h.owned || h.empty) return null; const id = placeId(h), here = [], due = [], one = (i, p, B) => ({ i, who: F3.who(i), seed: seed * 977 + i, kid: P_role[i] === 2, job: P_job[i], doing: B.doing, staff: P_work[i] === p && B.doing !== 'pray' || (P_work[i] === p && P_job[i] === 'clerk'), lives: P_home[i] === p, brief: B.stops.length > 1 && P_work[i] !== p && P_home[i] !== p });
      for (let i = 0; i < n; i++) { const p = at0[i], B = plan[i]; if (st[i] === ST_IN && PL[p].hid === id && PL[p].hid !== undefined) here.push(one(i, p, B)); else if (due.length < 10) { const q = B.stops.find((s) => PL[s.p]?.hid === id && PL[s.p]?.hid !== undefined && s.stay[1] < 1e5); if (q && P_home[i] !== q.p && P_work[i] !== q.p) due.push({ ...one(i, q.p, B), brief: true }); } }
      const pl = PL.find((q) => q.hid === id); for (const q of [...here, ...due]) if (q.brief) q.doing = pl?.kind === 'shop' ? 'shopping' : pl?.kind === 'inn' ? 'tavern' : pl?.kind === 'temple' ? 'pray' : 'visit';
      if (pl?.kind === 'school' || pl?.kind === 'temple') { const pupils = here.filter((q) => q.doing === 'lessons'), clerk = here.find((q) => q.staff); if (clerk && pupils.length) clerk.doing = 'lessons'; }
      return { here, due }; };
    // whose furniture stands in a building: the household's own people, the keeper's in a shop or an inn, and in a hall of
    // the whole town the people most of it is
    const peopleOf = (h) => { if (!F3 || !h) return null; const id = placeId(h), lives = [], runs = []; for (let i = 0; i < n; i++) { if (PL[P_home[i]]?.hid === id) lives.push(i); if (PL[P_work[i]]?.hid === id && (P_job[i] === 'keeper' || P_job[i] === 'tavern' || P_job[i] === 'clerk')) runs.push(i); }
      const of = runs.length ? runs : lives; if (of.length) return F3.race(of[0]);
      const all = opts.people?.races; return all?.length && (opts.people.share ?? 0) > .5 ? all[[...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, seed | 0) % all.length] : null; };
    // the customers of one of the party's own businesses (they keep no rounds of their own there): townsfolk who are out
    // and about, the same ones each visit of a day, with the business's hired hands behind the counter
    const visitors = (h, count, doing, hands = 0) => { if (!F3 || !(count + hands)) return null; const key = [...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, seed | 0), here = [], used = new Set();
      const pickOne = (k) => { for (let t = 0; t < n; t++) { const i = (key + (k + t) * 7919) % n; if (used.has(i) || P_role[i] === 2 || st[i] === ST_IN) continue; used.add(i); return i; } return -1; };
      for (let k = 0; k < hands; k++) { const i = pickOne(k); if (i >= 0) here.push({ i, who: F3.who(i), seed: seed * 977 + i, kid: false, job: k ? 'clerk' : 'keeper', doing: 'work', staff: true, lives: false, brief: false }); }
      for (let k = 0; k < count; k++) { const i = pickOne(hands + k); if (i >= 0) here.push({ i, who: F3.who(i), seed: seed * 977 + i, kid: false, job: P_job[i], doing, staff: false, lives: false, brief: false }); }
      return { here, due: [] }; };
    const stats = () => { const o = {}; for (let i = 0; i < n; i++) { const k = (plan[i]?.doing ?? '?') + (st[i] === ST_IN ? '' : st[i] === ST_WALK ? ':walk' : ':out'); o[k] = (o[k] ?? 0) + 1; } return o; };
    return { troubleAt, inside, visitors, peopleOf, settle, stats, get n() { return n; }, residents, update, mesh, ax, ay, get outside() { return outside; }, st, dest, at0, PL, want, field, cellOf, nearest, musician, gather, pastimes: PT, extras, acts, seats: seatsAt, HOUSES };
  })();
  // a scavenging party pinned down in the ruins: a few of the dead close round it, between it and whoever comes to help
  if (HOLD && !ED && !opts.mood && crowd.troubleAt) { const [tx, ty] = crowd.troubleAt, r2 = rngOf(seed * 613 + (S.dayNo ?? 0));
    dead.push(...raiseDead({ dead3d }, { seed: seed + 50, count: 3, inside: HOLD.inside, start: [tx + 40, ty], rng: r2, near: [tx, ty], apart: 1.2,
      open: { w: MW, h: MH, at: (x, y) => Math.hypot(x + .5 - tx, y + .5 - ty) > 1.2 && Math.hypot(x + .5 - tx, y + .5 - ty) < 3.2 && WALKK.has(at(x, y)) && !hits(x + .5, y + .5, .3) } }).map((D) => Object.assign(D, { home: [Math.floor(tx), Math.floor(ty)], roam: 3 }))); }
  const walkF = new Float32Array(MW * MH * 2); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const k = at(x, y), w = WALKK.has(k) ? (!P.walls || P.walls.old || P.walls.ins[y * MW + x] ? 1 : .5) : 0; walkF[(y * MW + x) * 2] = w; walkF[(y * MW + x) * 2 + 1] = hAt(x + .5, y + .5); }
  const lo = P.brief && HA ? Math.min(...P.brief.corners) : 0;
  return { hold: HOLD, dead, ext, walkF, lo, solids, blockedCell, top, greatCells, topW, hAt, scene, hits, nearFree, path, canWalk, cellFree, lead, figure, figures, party, folk, crowd, sun, rim, pool, lamps: lights, assign, partyLight, puffs, where, day, I, P, stalls: stallSpots, treeCells, waysDown };
}

// ---------- camera and post (as the dungeon walk) ----------
const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
let composer, gtao, bloom, tilts = [], insetPx = 0, heatPass = null;
const heatU = { uHeat: { value: 0 }, uT: { value: 0 } };   // heat shimmer (a heat wave), set each frame by wxTick
const vs = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
function makeComposer(scene) {
  const w = hostW(), h = hostH();
  composer?.dispose?.();
  composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, cam));
  gtao = new GTAOPass(scene, cam, w, h); gtao.updateGtaoMaterial({ radius: .35, distanceExponent: 1, thickness: .25, scale: 1.1 }); seeThrough(gtao.normalMaterial); if (has3dFolk(FOLK)) rigNormals(gtao); gtao.normalMaterial.side = THREE.DoubleSide; gtao.blendIntensity = .8; gtao.enabled = S.hq; composer.addPass(gtao);
  { const orig = gtao.render.bind(gtao); gtao.render = (...a) => { const fx = world ? world.puffs : []; fx.forEach((s) => (s.visible = false)); orig(...a); fx.forEach((s) => (s.visible = true)); }; }
  composer.addPass(bloom = new UnrealBloomPass(new THREE.Vector2(w, h), .4, .4, .85)); setBloom();
  // heat shimmer: rows of the picture shifted sideways by whole pixels, wavering, strongest low in the view
  heatPass = new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(w, h) }, ...heatU }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uHeat, uT; uniform vec2 res; varying vec2 vUv;
    void main(){ vec2 uv = vUv; float row = floor(vUv.y * res.y / 3.), w = sin(row * .9 + uT * 5.) + .6 * sin(row * .37 - uT * 3.1);
      uv.x += floor(w * uHeat * (1.4 - vUv.y) + .5) / res.x; gl_FragColor = texture2D(tDiffuse, uv); }` });
  heatPass.uniforms.uHeat = heatU.uHeat; heatPass.uniforms.uT = heatU.uT; heatPass.enabled = false; composer.addPass(heatPass);
  const tilt = (dir) => new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(w, h) }, dir: { value: dir }, focus: { value: .55 }, band: { value: .36 }, amount: { value: 2.6 * Math.min(1, w / 1600) + .8 } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform vec2 dir; uniform float focus, band, amount; varying vec2 vUv;
    void main(){ float dy = vUv.y - focus; float b = dy < 0. ? band * 1.55 : band; float d = max(0., abs(dy) - b) / (0.5 - b); float r = amount * d * d;
      vec4 c = vec4(0.); float tw = 0.; for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); c += texture2D(tDiffuse, vUv + dir * float(i) * r / res) * w; tw += w; } gl_FragColor = c / tw; }` });
  tilts = [tilt(new THREE.Vector2(1, 0)), tilt(new THREE.Vector2(0, 1))]; tilts.forEach((p) => { p.enabled = S.hq; p.uniforms.focus.value = .55 + Math.max(0, Math.min(h * .7, insetPx)) / 2 / h; composer.addPass(p); });
  composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - .5; float v = smoothstep(.9, .3, length(p * vec2(1.05, 1.25))); gl_FragColor = vec4(c.rgb * mix(.72, 1., v), 1.); }` }));
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(.299,.587,.114));
      c = mix(c, c * vec3(.88,.92,1.1) + vec3(.01,.01,.025), 1. - smoothstep(.0, .45, l)); c = mix(c, c * vec3(1.05,1.0,.93), smoothstep(.5, 1., l)); c = (c - .5) * 1.08 + .5;${HAUNT ? `
      float g = dot(c, vec3(.299,.587,.114)); c = mix(vec3(g), c, .45) * vec3(.94,1.,.98); c = pow(c, vec3(1.1)) * .93 + vec3(.03,.035,.04);` : DERELICT ? `
      float g = dot(c, vec3(.299,.587,.114)); c = mix(vec3(g) * vec3(1.05,.95,.95), c, .5); c = pow(c, vec3(1.15));` : ''} gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }` }));
}
const setBloom = () => { bloom.strength = S.day ? .18 : .4; bloom.threshold = S.day ? .97 : .85; };
function resize() { renderer.setSize(hostW(), hostH()); cam.aspect = hostW() / hostH(); cam.fov = hostW() < hostH() ? 44 : 30; frame(); if (world) makeComposer(IN ? IN.I.scene : MS); }
// what the page lays over the bottom of the view (the narration box): the picture is moved up by half of it, so the party
// stands in the middle of what is left to see, out of doors and in, and the tilt-shift's sharp band moves with it
function frame() { const w = hostW(), h = hostH(), dy = Math.max(0, Math.min(h * .7, insetPx)) / 2;
  if (dy > .5) cam.setViewOffset(w, h, 0, dy, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix();
  tilts.forEach((p) => (p.uniforms.focus.value = .55 + dy / h)); }
const ro = new ResizeObserver(() => { if (world) resize(); }); ro.observe(host);

// as many figures as the party has, each in its own sheet; the rest of the four stay hidden
function dressParty(W) { const slots = partySlots(partySheets), on = W.lead.m.visible;
  W.figures.forEach((C, i) => { const here = i < slots.length; if (here && !W.party.includes(C)) { C.pos.copy(W.lead.pos); C.last.copy(C.pos); } C.m.visible = C.sh.visible = here && on; if (here) setFigureSheet(C, slots[i]); else if (C.pet) setFigureSheet(C, null); });
  W.party.splice(0, W.party.length, ...W.figures.slice(0, slots.length)); }
// The venues the story names (a cinema, a garage, a mage's tower): door key -> the building's words, read once as venues.
// Each gets its front on the street here, and its own rooms when entered (enterHouse).
/** the music this town plays (music.js) */
const MUSIC = musicStyle({ folk: FOLK, name: XK?.name, mood: opts.mood });
let venues = new Map(), names = new Map(), noShop = new Set(), lived = new Set(), heldAt = new Map();   // names: what the world calls a door's building; noShop: those that sell nothing
   // lived: doors of somebody's own rooms ("the professor's study"), where nothing is sold
const readVenues = (m) => { venues = new Map(); names = new Map(); noShop = new Set(); lived = new Set(); heldAt = new Map(); for (const [key, words, more] of m || []) { if (more?.held) { heldAt.set(key, more.held); if (!words) continue; } if (isDwelling(words)) lived.add(key); if (more?.name) { names.set(key, more.name); if (!more.sells) noShop.add(key); } const v = venueOf(words, opts.kit || null, more?.about); if (v) venues.set(key, v); } };
const sellsAt = (h) => h.shop && !lived.has(doorKey(h)) && !noShop.has(doorKey(h));
readVenues(opts.venues);
const doorKey = (h) => h.gen2 ? 'b' + h.bid : h.plot != null ? 'p' + h.plot : h.gate ? 'gate' : 'other';
const venueAt = (h) => h.owned || h.empty ? null : venues.get(doorKey(h)) ?? (h.shop && !h.inn && !names.has(doorKey(h)) && musicDoor(doorKey(h)) ? MUSIC_ROOM : null);
// What the party's company has here: rooms (door key -> { kind, stations }) for the buildings it owns, and the pieces it
// keeps out of doors (its carts and stalls on the square, its fields on open ground).
let company = { rooms: new Map(), pieces: [] }, fieldMap = null, penMap = new Map();   // penMap: the map each pen went on (by its place in the list), the first with room for it   // fieldMap: the map of a large town its fields are on
/** Build mode: each room of a building the party owns takes the use and name the player chose (building-layout.ts). */
function nameRooms(pl, layout) { for (const F of pl?.floors || []) for (const r of F.rooms || []) { const ch = layout?.rooms?.[`${F.f}:${r.id}`]; r.label = ch?.name || null; r.use = ch?.use || null; r.paint = ch?.paint || null; r.floor = ch?.floor || null; r.wall = ch?.wall || null; r.floorTint = ch?.floorTint || null; } }
const readCompany = (c) => { fieldMap = null; penMap = new Map(); company = { rooms: new Map(c?.rooms || []), pieces: [...(c?.pieces || [])].filter((k) => COMPANY_PIECES[k.split('|')[0]]).slice(0, 16) }; };   // a pen's piece is 'pen|sheep,goat': the pen, then the animals shown in it
readCompany(opts.company);
const ROOMS = { storefront: { kind: 'shopfloor', room: 'Shop floor' }, workshop: { kind: 'workshop' }, warehouse: { kind: 'depot' } };
// a business the company runs there is furnished as that trade's house in this setting (a bar, a bakery, a garage), where a venue plan has one
// the trade's words where the setting's own name for it has a plan of its own elsewhere (a medieval "Tavern" is an inn's word), else a plain word that has one
const roomsAt = (h) => { const c = h.owned ? company.rooms.get(doorKey(h)) : null; if (!c) return null; const trade = c.business ? venueOf(c.business, opts.kit || null) ?? companyTradeRoom(c.trade, opts.kit || null, kitPeriod()) : null; return trade ? { ...trade, stations: c.stations || [], ...(c.trade === 'bathhouse' ? { bought: c.baths || [], sizes: c.bathSizes || {}, bathFor: c.bathFor || {} } : {}) } : ROOMS[c.kind] ? { ...ROOMS[c.kind], stations: c.stations || [] } : null; };
// Those the story has before the party (the ones its last turn had speak): they stand by the leader once the party has
// come to rest, face it while it is near, and stay there until the story goes on. (Sonnet wuxia playtest, 2026-12-25: the
// people the player was talking to were nowhere to be seen in the town.)
const guests = { list: [], turn: null, home: null, spots: new Map() };   // home: the map or the room they stand in
const guestHome = () => (IN ? 'in ' + doorKey(IN.h) + ' ' + IN.W.f : 'out ' + wkey(world.gx, world.gy));
function dropGuest(H, C) { H.guests.splice(H.guests.indexOf(C), 1); C.m.removeFromParent(); C.sh.removeFromParent(); dropFigure(C); C.m.geometry.dispose(); C.m.material.dispose(); C.sh.geometry.dispose(); C.sh.material.dispose(); }
function setGuests(list, turn) {
  guests.list = [...(list || [])].slice(0, 4);
  const fresh = turn !== guests.turn; if (fresh) { guests.turn = turn; guests.home = null; guests.spots.clear(); }
  for (const H of [IN, ...new Set([world, ...worlds.values()])]) for (const C of [...(H?.guests || [])]) { const g = (!fresh || H === (IN ?? world)) && guests.list.find((q) => q.name === C.name); if (g) setFigureSheet(C, g.sheet); else dropGuest(H, C); } }
/** Room for one of them round the leader: in front to either side first, a straight few steps away. */
function guestSpot(H, walk, taken, { x, y } = walk.lead.pos) { const r = IN ? undefined : .3, lift = (px, py) => (IN ? 0 : Math.abs(walk.hAt(px, py) - walk.hAt(x, y)));
  for (const far of [1.25, 1.6, 2, .95, 2.5]) for (const a of [.1, .9, -.12, 1.12, .3, .7, -.3, 1.3, 1.5]) { const cx = Math.cos(a * Math.PI), cy = Math.sin(a * Math.PI), to = [x + cx * far, y + cy * far]; let ok = !taken.some((T) => Math.hypot(T[0] - to[0], T[1] - to[1]) < .72);
    for (let d = .3; ok && d <= far + .01; d += .15) ok = !walk.hits(x + cx * d, y + cy * d, r) && lift(x + cx * d, y + cy * d) < .5; if (ok) return to; }
  return null; }
function tickGuests(H, walk, dt) { H.guests ??= []; if (!guests.list.length && !H.guests.length) return; const L = walk.lead, still = !L.moving && !L.queue?.length && !walk.queue?.length && !walk.goIn && !walk.pending && !walk.exiting && goingTo == null;
  H.calm = still ? (H.calm ?? 0) + dt : 0; const here = guestHome();
  if (H.calm > (IN ? .7 : 1.6) && (guests.home === null || guests.home === here)) {
    // the story went on: whoever is still by the party stays where they stand, the others come to it
    if (guests.home === null) { guests.home = here; for (const C of H.guests) if (Math.hypot(C.pos.x - L.pos.x, C.pos.y - L.pos.y) < 3.2) guests.spots.set(C.name, [C.pos.x, C.pos.y]); }
    for (const g of guests.list) { let C = H.guests.find((q) => q.name === g.name); if (C && guests.spots.has(g.name)) continue;
      const at = guests.spots.get(g.name) ?? (g.held && IN ? heldSpot(g.name) : null) ?? (() => { const taken = [...walk.party, ...H.guests.filter((q) => q !== C)].map((q) => [q.pos.x, q.pos.y]); let to = guestSpot(H, walk, taken); for (const q of H.guests) to ??= q !== C && guests.spots.has(q.name) ? guestSpot(H, walk, taken, q.pos) : null; return to; })(); if (!at) { H.calm = -1.5; continue; }   // no room just here: looked for again in a while
      if (!C) { C = Object.assign(walk.figure(), { name: g.name, held: g.held }); if (!IN) world.root.add(C.m, C.sh); setFigureSheet(C, g.sheet); H.guests.push(C); }
      C.pos.set(...at); C.last.copy(C.pos); C.f = IN ? walk.f : 0; guests.spots.set(g.name, at); turnGuest(C, L.pos, 1); } }
  H.guests.forEach((C, i) => { if (Math.hypot(C.pos.x - L.pos.x, C.pos.y - L.pos.y) < 4) turnGuest(C, L.pos, Math.min(1, dt * 6)); const gy = IN ? 0 : walk.hAt(C.pos.x, C.pos.y); C.m.visible = C.sh.visible = !IN || C.f === walk.f;
    C.m.position.set(C.pos.x, gy + C.h / 2 - 1 / 32 + stepFigure(C, dt, clock, i + 5), C.pos.y + .05); C.sh.position.set(C.pos.x, gy + .012, C.pos.y + .07); }); }
/** Where a prisoner of the building the party is in stands: inside their cell, or at the wall chains (held.ts). */
function heldSpot(name) { const pl = IN?.pl ?? IN?.I?.pl, Di = IN?.I?.Di; if (!pl || Di == null) return null;
  for (const F of pl.floors || []) for (const p of F.props || []) if ((p.type === 'heldcell' || p.type === 'heldchains') && p.who === name) return F.f === IN.W.f ? [p.x + p.w / 2 + (p.type === 'heldcell' ? .2 : 0), Di - (p.y + p.h / 2) + (p.type === 'heldchains' ? .15 : 0)] : null;
  return null; }
function turnGuest(C, to, k) { const dx = to.x - C.pos.x, dy = to.y - C.pos.y; C.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'; if (C.body) { const by = Math.atan2(dx, dy) - C.body.turn; C.body.turn += Math.atan2(Math.sin(by), Math.cos(by)) * k; } }
/** The one of them the party stands by. */
function guestNear(H, walk, r = 1.75) { const L = walk?.lead?.pos; let best = null, bd = r; for (const C of [...(H?.guests || []), ...(H?.staff || [])]) { if (IN && C.f !== walk.f) continue; const d = Math.hypot(C.pos.x - L.x, C.pos.y - L.y); if (d < bd) { bd = d; best = C; } } return best && { kind: 'guest', name: best.name, ...(best.held && { group: typeof best.held === 'string' ? `held captive by ${best.held}` : 'held captive' }) }; }
function dressVenues(W) {
  if (W.fronts) { W.fronts.traverse((o) => o.geometry?.dispose?.()); W.fronts.removeFromParent(); W.fronts = null; }
  if (!venues.size && !company.rooms.size) return;
  const all = new THREE.Group(), done = new Set();
  for (const h of [...(W.P.HOUSES || []), ...(W.P.BENTRY || [])]) { if (!h?.door) continue; const v = roomsAt(h) ?? venueAt(h), key = doorKey(h); if (!v || done.has(key)) continue; done.add(key);
    // the door's own frame: out over the street, the wall's face behind the spot the party stands on
    const [ix, iz] = inward(h), off = h.gen2 ? .35 : .45, cx = h.gen2 ? 0 : THREE.MathUtils.clamp((h.x + h.w / 2 - h.door[0]) * -iz + (h.y + h.d / 2 - h.door[1]) * ix, -.6, .6);
    const q = venueFront(v.planner ? { kind: v.front } : v, { kit: opts.kit || null, townKit: opts.townKit || null, day: S.day, w: h.gen2 ? 3 : h.W, cx, side: cx > 0 ? 1 : -1, jut: h.jut || 0 });
    q.position.set(h.door[0] + ix * off, W.hAt(h.door[0], h.door[1]), h.door[1] + iz * off); q.rotation.y = Math.atan2(-ix, -iz); all.add(q); }
  if (!all.children.length) return; W.fronts = new THREE.Group(); mergeStill(all, W.fronts); W.root.add(W.fronts); }
function dressCompany(W) {
  if (W.goods) { W.goods.traverse((o) => o.geometry?.dispose?.()); W.goods.removeFromParent(); W.goods = null; for (const b of W.goodsBox) { const i = W.solids.indexOf(b); if (i >= 0) W.solids.splice(i, 1); } for (const c of W.goodsCell) W.blockedCell.delete(c); }
  if (W.herds) { W.herds.traverse((o) => o.geometry?.dispose?.()); W.herds.removeFromParent(); W.herds = null; }
  W.goodsAt = []; W.goodsBox = []; W.goodsCell = [];
  // build mode yards: each owned house on this map sets out its yard's pieces by its door
  const yardsHere = [...(W.P.HOUSES || []), ...(W.P.BENTRY || [])].filter((h) => h?.owned && h.door && company.rooms.get(doorKey(h))?.layout?.yard?.length);
  if (!company.pieces.length && !yardsHere.length) return;
  // in a town of several maps the carts and stalls stand on the market's own; fields too, else on the first map found with open ground
  const T = MULTI() ? townNow() : null, core = !T || cellAtG(W.gx, W.gy) === T.core, key = wkey(W.gx, W.gy);
  const g = W.P.g, at = (x, y) => (x < 0 || y < 0 || x >= MW || y >= MH ? null : g[W.I(x, y)]), stalls = W.stalls || [], doors = [...(W.P.HOUSES || []), ...(W.P.BENTRY || []), W.P.CHURCH, W.P.GUILD].filter((h) => h?.door).map((h) => h.door), trees = new Set((W.treeCells || []).map(([x, y]) => W.I(x, y)));
  const mid = stalls.length ? [stalls.reduce((n, q) => n + q[0], 0) / stalls.length, stalls.reduce((n, q) => n + q[1], 0) / stalls.length] : [MW / 2, MH / 2], lead = W === world && W.lead ? W.lead.pos : null;
  // the free ground of a kind nearest the market: level, clear of doors, stalls, trees and whatever else stands there
  const spot = (kinds, w, d, gap, room = 1, near = null, tg = 0, flat = .3) => { let best = null, bs = 1e9, c0 = near || mid; for (let y = 1; y + d < MH; y++) for (let x = 1; x + w < MW; x++) { const cx = x + w / 2, cy = y + d / 2, far = Math.hypot(cx - c0[0], cy - c0[1]) + (w > 3 && [1, 2, 3].some((k) => at(Math.floor(cx), y + d - 1 + k) === 'lot') ? 24 : 0); if (far >= bs) continue; let ok = true, lo = 1e9, hi = -1e9;
      for (let j = 0; j < d && ok; j++) for (let i = 0; i < w && ok; i++) { const q = W.I(x + i, y + j), e = W.hAt(x + i + .5, y + j + .5); lo = Math.min(lo, e); hi = Math.max(hi, e); ok = kinds.includes(at(x + i, y + j)) && !W.blockedCell.has(q) && !trees.has(q) && hi - lo < flat; }
      for (let j = -tg; j < d + tg * 3 && ok; j++) for (let i = -tg; i < w + tg && ok; i++) if ((i < 0 || j < 0 || i >= w || j >= d) && trees.has(W.I(Math.max(0, Math.min(MW - 1, x + i)), Math.max(0, Math.min(MH - 1, y + j))))) ok = false;   // a pen keeps clear of the trees' crowns, and of any between it and the camera
      if (!ok || W.solids.some((b) => x - gap < b[2] && x + w + gap > b[0] && y - gap < b[3] && y + d + gap > b[1])) continue;
      if (doors.some((q) => q[0] > x - 1.3 && q[0] < x + w + 1.3 && q[1] > y - 1.3 && q[1] < y + d + 1.6) || stalls.some((q) => Math.abs(q[0] - cx) < w / 2 + 1.3 * room && Math.abs(q[1] - cy) < d / 2 + 1.1 * room) || W.goodsAt.some((q) => Math.abs(q.x - cx) < (w + q.w) / 2 + .6 * room && Math.abs(q.z - cy) < (d + q.d) / 2 + .8 * room) || (lead && lead.x > x - .4 && lead.x < x + w + .4 && lead.y > y - .4 && lead.y < y + d + .4)) continue;
      best = [cx, cy, flat > .3 ? (lo + hi) / 2 - .05 : lo]; bs = far; } return best; };
  const all = new THREE.Group();
  const herds = new THREE.Group(); let penN = 0, farm = null;
  for (const [n, piece] of company.pieces.entries()) { const [kind, kept = ''] = piece.split('|'), pen = PEN_KINDS.has(kind); if (pen ? penMap.has(n) && penMap.get(n) !== key : kind === 'field' ? fieldMap !== null && fieldMap !== key : !core) continue;
    const [w, d] = COMPANY_PIECES[kind], at2 = pen ? spot(['out', 'yard', 'field'], w, d, .7, 1, farm, 1) ?? spot(['out', 'yard', 'field', 'lot'], w, d, .45, 1, farm) ?? spot(['out', 'yard', 'field', 'lot'], w, d, .3, .5) ?? spot(['out', 'yard', 'field', 'lot', 'green'], w, d, 0, .4) ?? spot(['out', 'yard', 'field', 'lot', 'green'], w, d, .3, .4, farm, 0, .55) ?? spot(['out', 'yard', 'field', 'lot', 'green', 'cliff'], w, d, 0, .1, null, 0, .8) : kind === 'field' ? spot(['field', 'out'], w, d, .1) ?? spot(['yard'], w, d, .1) : spot(['square'], w, d, .25) ?? spot(['square', 'main'], w, d, 0, .45) ?? spot(['square', 'main', 'street', 'yard', 'out', 'field'], w, d, 0, .45); if (!at2) continue; if (kind === 'field') fieldMap = key; if (pen) penMap.set(n, key); if (pen || kind === 'field') farm ??= [at2[0], at2[1]];   // the pens gather by the first of the farm's pieces
    const [x, z, y] = at2, q = companyPiece(kind, { kit: opts.kit || null, townKit: opts.townKit || null, day: S.day }); q.position.set(x, y, z); all.add(q); W.goodsAt.push({ kind, x, z, w, d });
    if (pen && kept) { const h = penAnimals(kind, kept.split(','), ((W.gx || 0) * 31 + (W.gy || 0) * 7 + penN++ * 17 + 3) | 0); h.position.set(x, y, z); herds.add(h); }
    // a cart or stall is solid, and folk walk round it; a field may be walked into
    if (kind !== 'field') { const b = pen ? [x - w / 2 + .1, z - d / 2 + .1, x + w / 2 - .1, z + d / 2 - .1] : [x - 1.1, z - .65, x + 1.1, z + .6]; W.solids.push(b); W.goodsBox.push(b); for (let cy = Math.floor(b[1]); cy <= Math.floor(b[3]); cy++) for (let cx = Math.floor(b[0]); cx <= Math.floor(b[2]); cx++) { const c = W.I(cx, cy); if (!W.blockedCell.has(c)) { W.blockedCell.add(c); W.goodsCell.push(c); } } } }
  for (const h of yardsHere) for (const kind of company.rooms.get(doorKey(h)).layout.yard.slice(0, 8)) { const sz = COMPANY_PIECES[kind]; if (!sz) continue; const [w, d] = sz;
    const at3 = spot(['yard', 'out', 'green', 'lot'], w, d, .3, .6, h.door, 1) ?? spot(['yard', 'out', 'green', 'lot', 'field'], w, d, .1, .3, h.door); if (!at3) continue;
    const [x, z, y] = at3, q = companyPiece(kind, { kit: opts.kit || null, townKit: opts.townKit || null, day: S.day }); q.position.set(x, y, z); all.add(q); W.goodsAt.push({ kind, x, z, w, d, yard: doorKey(h) });
    const b = [x - w / 2 + .1, z - d / 2 + .1, x + w / 2 - .1, z + d / 2 - .1]; W.solids.push(b); W.goodsBox.push(b); for (let cy = Math.floor(b[1]); cy <= Math.floor(b[3]); cy++) for (let cx = Math.floor(b[0]); cx <= Math.floor(b[2]); cx++) { const c = W.I(cx, cy); if (!W.blockedCell.has(c)) { W.blockedCell.add(c); W.goodsCell.push(c); } } }
  W.goods = new THREE.Group(); mergeStill(all, W.goods); const glass = []; all.traverse((o) => { if (o.isMesh) glass.push(o); }); for (const o of glass) W.goods.attach(o);   // the dome's glass is not joined
  if (opts.debug) { (window.__goodsBy ??= {})[key] = W.goodsAt.map((q) => ({ ...q, X: (W.gx ?? AC.x) * MW + q.x, Y: (W.gy ?? AC.y) * MH + q.z })); window.__goods = Object.values(window.__goodsBy).flat(); }   // review stills: where the company's pieces went
  W.root.add(W.goods); if (herds.children.length) { W.herds = herds; W.root.add(herds); } }
// Pieces a maker put down in the town (WorldTown.pieces): a prop's name, where in town-wide cells and how it is turned.
let pieces = [...(opts.pieces || [])]; const unread = new Set();
/** The models the pieces need that no scene has read yet: true once any came. */
async function readPieces() { const need = [...new Set(pieces.map((p) => p.piece))].filter((n) => GLB_NAMES.includes(n) && !HASGLB(n) && !unread.has(n)); need.forEach((n) => unread.add(n)); if (need.length) await preloadGLB(need); return need.length > 0; }
function dressPieces(W) {
  if (W.put) { W.put.traverse((o) => o.geometry?.dispose?.()); W.put.removeFromParent(); W.put = null; for (const b of W.putBox) { const i = W.solids.indexOf(b); if (i >= 0) W.solids.splice(i, 1); } for (const c of W.putCell) W.blockedCell.delete(c); }
  W.putBox = []; W.putCell = []; const x0 = (W.gx || 0) * MW, z0 = (W.gy || 0) * MH, here = pieces.filter((p) => p.x >= x0 && p.y >= z0 && p.x < x0 + MW && p.y < z0 + MH); if (!here.length) return;
  const all = new THREE.Group(), doors = [...(W.P.HOUSES || []), ...(W.P.BENTRY || [])].filter((h) => h?.door).map((h) => h.door);
  for (const p of here) { const q = build(p.piece) ?? cloneGLB(p.piece) ?? worded(p.piece); if (!q) continue; const x = p.x - x0, z = p.y - z0;
    const size = new THREE.Box3().setFromObject(q).getSize(new THREE.Vector3()), a = ((p.turn || 0) * Math.PI) / 180, w = Math.abs(size.x * Math.cos(a)) + Math.abs(size.z * Math.sin(a)), d = Math.abs(size.x * Math.sin(a)) + Math.abs(size.z * Math.cos(a));
    q.position.set(x, W.hAt(x, z), z); q.rotation.y = a; all.add(q);
    // solid as it is wide (a tree by its trunk), unless it lies flat or stands at a door, which stays open
    const tree = /^tree/.test(p.piece), hw = tree ? .2 : w / 2, hd = tree ? .2 : d / 2; if (size.y < .3 || doors.some((q2) => Math.abs(q2[0] - x) < hw + .5 && Math.abs(q2[1] - z) < hd + .7)) continue;
    const b = [x - hw, z - hd, x + hw, z + hd]; W.solids.push(b); W.putBox.push(b); const c = W.I(Math.floor(x), Math.floor(z)); if (!W.blockedCell.has(c)) { W.blockedCell.add(c); W.putCell.push(c); } }
  W.put = new THREE.Group(); mergeStill(all, W.put); const rest = []; all.traverse((o) => { if (o.isMesh || o.isSprite) rest.push(o); }); for (const o of rest) W.put.attach(o); W.root.add(W.put); }

// ---------- the town lent to a world maker (opts.editor): the camera goes anywhere, a click says what it was on ----------
const ED = opts.editor || null, HITS = (W, x, y) => !ED && W.hits(x, y);
let edBox = null, edKey = null, edNames = [], edDrag = null;
const bldsNow = () => { const T = townOf(g2spec()); return T.L ? T.L.buildings : T.Q.buildings; };
/** The door key of what stands on a town-wide cell, or null for open ground. */
function keyOn(X, Y) { const T = townOf(g2spec()), lot = T.lots.find((l) => X >= l.x && Y >= l.y && X < l.x + l.w && Y < l.y + l.d); if (lot) return 'p' + lot.plot;
  const b = bldsNow().find((q) => q.role !== 'walltower' && !q.monument && X >= q.x0 && Y >= q.y0 && X < q.x0 + q.W && Y < q.y0 + q.H && T.Q.G.bid[T.Q.G.I(X, Y)] === q.id); return b ? 'b' + b.id : null; }
/** The town-wide cells a door key's building covers. */
function boundsOf(key) { const T = townOf(g2spec()), id = +key.slice(1); if (key[0] === 'p') { const l = T.lots.find((q) => q.plot === id); return l && { x: l.x, y: l.y, w: l.w, d: l.d }; } const b = bldsNow().find((q) => q.id === id); return b && { x: b.x0, y: b.y0, w: b.W, d: b.H }; }
const mapAt = (x, z) => { const gx = AC.x + Math.floor(x / MW), gy = AC.y + Math.floor(z / MH), W = gx === AC.x && gy === AC.y ? world : worlds.get(wkey(gx, gy)); return W && { W, x: x - (gx - AC.x) * MW, z: z - (gy - AC.y) * MH, yo: (W.lo - world.lo) * HK }; };
const rayAt = (e) => { const rc = renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1), cam); return ray.ray; };
/** What a click is on: the first roof, wall or ground its line comes down to. */
function under(e) { const { origin: o, direction: d } = rayAt(e); if (d.y >= 0) return null;
  for (let t = 0; t < 200; t += .12) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, at = mapAt(x, z); if (!at) { if (y < -20) return null; continue; }
    const cx = Math.floor(at.x), cz = Math.floor(at.z), i = at.W.I(cx, cz), ground = at.W.hAt(at.x, at.z) + at.yo, roof = at.W.topW(cx, cz), top = roof > -99 ? roof + at.yo - ground : at.W.greatCells.has(i) ? 5 : 0; if (y > ground + top + .02) continue;
    const X = AC.x * MW + x, Y = AC.y * MH + z, key = top > 0 ? keyOn(Math.floor(X), Math.floor(Y)) : null, h = key && [...(at.W.P.HOUSES || []), ...(at.W.P.BENTRY || [])].find((q) => q?.door && doorKey(q) === key);
    return { key, label: h ? doorInfo(h).label : null, x: X, y: Y, piece: pieces.findIndex((p) => Math.hypot(p.x - X, p.y - Y) < .8) }; }
  return null; }
if (ED) {
  on(renderer.domElement, 'pointerdown', (e) => { if (e.button) return; edDrag = { x: e.clientX, y: e.clientY, far: false }; renderer.domElement.setPointerCapture?.(e.pointerId); });
  on(renderer.domElement, 'pointermove', (e) => { if (!edDrag || !world) return; if (!edDrag.far && Math.hypot(e.clientX - edDrag.x, e.clientY - edDrag.y) < 5) return; edDrag.far = true;
    const level = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(world.camY || 0)), a = new THREE.Vector3(), b = new THREE.Vector3(); if (rayAt({ clientX: edDrag.x, clientY: edDrag.y }).intersectPlane(level, a) && rayAt(e).intersectPlane(level, b)) { const L = world.lead; L.pos.x += a.x - b.x; L.pos.y += a.z - b.z; edStay(); } edDrag.x = e.clientX; edDrag.y = e.clientY; });
  on(renderer.domElement, 'pointerup', (e) => { const was = edDrag; edDrag = null; if (!was || was.far || !world) return; const at = under(e); if (at) ED.onPick?.(at); });
  on(renderer.domElement, 'pointercancel', () => { edDrag = null; }); }
/** The camera's spot kept in the town, past an edge only where the next map stands. */
function edStay() { const L = world.lead, over = (v, n) => (v < 0 ? -1 : v >= n ? 1 : 0), next = (dx, dz) => MULTI() && !!worlds.get(wkey(AC.x + dx, AC.y + dz)); let dx = over(L.pos.x, MW), dz = over(L.pos.y, MH);
  if (dx && !next(dx, 0)) { L.pos.x = Math.min(MW - .01, Math.max(0, L.pos.x)); dx = 0; } if (dz && !next(dx, dz)) L.pos.y = Math.min(MH - .01, Math.max(0, L.pos.y)); }
/** The picked building's frame, and the named buildings' names over them. */
function edDraw() {
  const shown = edKey && boundsOf(edKey), at = shown && mapAt(shown.x + .5 - AC.x * MW, shown.y + .5 - AC.y * MH);
  if (!at) { if (edBox) edBox.visible = false; } else { edBox ??= (() => { const b = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0xffd36a, depthTest: false, transparent: true, fog: false, toneMapped: false })); b.renderOrder = 999; MS.add(b); return b; })();
    let hi = 1; for (let y = 0; y < shown.d; y++) for (let x = 0; x < shown.w; x++) { const cx = Math.floor(at.x) + x, cy = Math.floor(at.z) + y; if (cx < MW && cy < MH) hi = Math.max(hi, at.W.top(cx, cy) || (at.W.greatCells.has(at.W.I(cx, cy)) ? 4 : 0)); }
    edBox.visible = true; edBox.scale.set(shown.w + .1, hi, shown.d + .1); edBox.position.set(shown.x + shown.w / 2 - AC.x * MW, at.W.hAt(at.x, at.z) + at.yo + hi / 2, shown.y + shown.d / 2 - AC.y * MH); }
  for (const n of edNames) { const b = n.at ? { x: n.at[0], y: n.at[1], w: 1, d: 1 } : boundsOf(n.key), m = b && mapAt(b.x + b.w / 2 - AC.x * MW, b.y + b.d / 2 - AC.y * MH); if (!m) { n.el.hidden = true; continue; }
    const v = new THREE.Vector3(b.x + b.w / 2 - AC.x * MW, m.W.hAt(m.x, m.z) + m.yo + (n.at ? .9 : 2.6), b.y + b.d / 2 - AC.y * MH).project(cam); n.el.hidden = v.z > 1 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1; n.el.style.left = (v.x + 1) * 50 + '%'; n.el.style.top = (1 - v.y) * 50 + '%'; } }
function dispose(W) { dropDead(W.dead); W.dead = null; W.figures?.forEach(dropFigure); W.guests?.forEach(dropFigure); W.guests = null; W.folk?.forEach((C) => { C.gone = true; C.tex?.dispose(); }); W.crowd?.mesh.dispose?.(); W.root.traverse((o) => { o.geometry?.dispose?.(); }); MS.remove(W.root); }
// ---------- one scene for every map that is loaded; each map hangs under its own root, the active map at the origin ----------
const MS = new THREE.Scene();
const worlds = new Map(); let AC = { x: 0, y: 0 }, ringGen = 0;
// the houses where a survivor group holds a prisoner (world town held, set by the view once the town is placed): door key -> { by, who }
let heldDoors = new Map();
const wkey = (x, y) => x + ',' + y;
function adopt(W, gx, gy) { dressParty(W); W.gx = gx; W.gy = gy; W.root = new THREE.Group(); while (W.scene.children.length) W.root.add(W.scene.children[0]); MS.add(W.root); dressVenues(W); dressCompany(W); dressPieces(W); return W; }
function activeVisual(W, on) { W.root.traverse((o) => { if (o.isLight) o.visible = on; }); for (const C of W.party) { C.m.visible = C.sh.visible = on; } }
function placeRoots() { for (const W of worlds.values()) W.root.position.set((W.gx - AC.x) * MW, (W.lo - world.lo) * HK, (W.gy - AC.y) * MH); }
function rebuildWalk() {
  const TW = 3 * MW, TH = 3 * MH, d = new Float32Array(TW * TH * 4); for (let i = 0; i < TW * TH; i++) { d[i * 4] = d[i * 4 + 2] = .5; d[i * 4 + 3] = 1; }
  const list = MULTI() ? [...worlds.values()] : [world];
  for (const W of list) { const dx = MULTI() ? W.gx - AC.x : 0, dz = MULTI() ? W.gy - AC.y : 0; if (Math.abs(dx) > 1 || Math.abs(dz) > 1) continue; const yo = (W.lo - world.lo) * HK;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const s = (y * MW + x) * 2, t = ((y + (dz + 1) * MH) * TW + x + (dx + 1) * MW) * 4; d[t] = d[t + 2] = W.walkF[s]; d[t + 1] = W.walkF[s + 1] + yo; } }
  const t = new THREE.DataTexture(d, TW, TH, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; if (U.walk.value) U.walk.value.dispose(); U.walk.value = t; }
// a gen2 town over several maps plays the part of a city plan: its maps are the plan's cells
const G2 = () => true, MULTI = () => townNow().W * townNow().H > 1;
const g2spec = () => ({ ...(Array.isArray(S.wish) && S.wish.length ? { wish: S.wish } : {}), chron: S.chron || null, seed: +S.seed, basis: S.basis, rank: Math.min(2, +S.rank), planted: !!S.planted, ground: S.ground || 'hill', gen: 2, multi: true, region: S.region || 'en', specs: S.trade ? [S.trade] : [], cpop: S.cpop || 0, csite: S.csite || 'river', lake: !!(S.lake || S.csite === 'lake'), cyear: S.cyear || 1500, plan: S.plan || '', city: S.city || '', cflags: S.cflags || '', ...(S.walled == null ? {} : { walled: S.walled }), ...(S.stilts ? { stilts: true, lake: true } : {}), ...(XK?.walls && !(+S.cpop) ? { wallMode: XK.walls, setting: XK.name } : {}) });
function townNow() { const T = townOf(g2spec()), [w, h] = T.maps, mk = T.Q.market; const core = mk ? Math.min(h - 1, Math.floor(mk.cy / MH)) * w + Math.min(w - 1, Math.floor(mk.cx / MW)) : 0; return { W: w, H: h, built: new Int8Array(w * h), core }; }
const curCell = () => S.tcell >= 0 && S.tcell < townNow().W * townNow().H ? S.tcell : (S.tcell = townNow().core);
function cellAtG(x, y) { const P = townNow(); return x < 0 || y < 0 || x >= P.W || y >= P.H ? -1 : y * P.W + x; }
function specFor(cell) { const T = townNow(); return { ...g2spec(), win: [cell % T.W, (cell / T.W) | 0] }; }
function linkWalk(W) { W.ext.fn = !MULTI() ? null : (x, y) => { const dx = x < 0 ? -1 : x >= MW ? 1 : 0, dz = y < 0 ? -1 : y >= MH ? 1 : 0; const N = worlds.get(wkey(W.gx + dx, W.gy + dz)); return !!N && N !== W && N.canWalk(x - dx * MW, y - dz * MH); }; }
/** Morning and nightfall: the maps change over one at a time, the party's own first, each raised a little a frame while
 *  the old one still shows (rebuilding them all at once held the picture for a second, and the streets beside vanished). */
function turnDay() { S.day = !S.day; save(); scheduleRing(); }
/** Puts a map raised anew where the party's own is, everyone and the camera where they were. */
function swapIn(N) {
  const O = world; N.party.forEach((C, i) => { const Q = O.party[i]; if (Q) standAs(C, Q, 0, 0); });
  N.lead.queue = O.lead.queue; N.trail = O.trail; N.camY = O.camY; N.lastMin = -1;
  activeVisual(O, false); activeVisual(N, true); world = N; if (MULTI()) worlds.set(wkey(N.gx, N.gy), N); dispose(O);
  MS.fog = N.scene.fog; MS.background = N.scene.background; for (const W of new Set([N, ...worlds.values()])) linkWalk(W); if (MULTI()) placeRoots(); else N.root.position.set(0, 0, 0); rebuildWalk(); lastCell = -1; setBloom(); }
/** Everything of a map on the graphics card before it is seen: its shaders made in the background, its pieces drawn a few at a time out of sight. */
async function warm(N) {
  activeVisual(world, false); activeVisual(N, true); const made = compileAhead(renderer, composer, MS, cam); activeVisual(N, false); activeVisual(world, true);
  N.root.position.y = -900; const all = []; N.root.traverse((o) => { if (o.isMesh && o.visible) { o.visible = false; all.push([o, o.frustumCulled]); } });
  await made;
  const drawn = async () => { const was = renderer.info.render.frame; for (let i = 0; i < 12 && renderer.info.render.frame === was; i++) await new Promise((done) => setTimeout(done, 16)); };
  // forty pictures or fewer, and fewer still where a picture is slow to draw
  let at = Math.max(4, Math.ceil(all.length / 40));
  for (let i = 0; i < all.length;) { const from = performance.now(), few = all.slice(i, i += at); for (const [o] of few) { o.visible = true; o.frustumCulled = false; } await drawn(); for (const [o] of few) o.visible = false; if (performance.now() - from > 250) at *= 2; }
  for (const [o, culled] of all) { o.visible = true; o.frustumCulled = culled; } }
// the maps around the party: build the missing ones and those of the other half of the day one at a time (nearest first), drop the far ones
function scheduleRing() {
  const gen = ++ringGen; if (!MULTI() && world?.day === S.day) return;
  for (const [k, W] of worlds) if (Math.max(Math.abs(W.gx - AC.x), Math.abs(W.gy - AC.y)) > 2) { dispose(W); worlds.delete(k); }
  const step = () => { if (gen !== ringGen || !world) return; const L = world.lead; let best = null;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const gx = AC.x + dx, gy = AC.y + dz; const has = dx || dz ? worlds.get(wkey(gx, gy)) : world; if (has?.day === S.day || (!dx && !dz ? false : cellAtG(gx, gy) < 0)) continue;
      const rx = Math.max(dx * MW - L.pos.x, 0, L.pos.x - (dx * MW + MW)), rz = Math.max(dz * MH - L.pos.y, 0, L.pos.y - (dz * MH + MH)), d = Math.hypot(rx, rz); if (!best || d < best[2]) best = [gx, gy, d]; }
    if (!best) return;
    const work = raiseWorld(specFor(cellAtG(best[0], best[1])), S.day, S.season, null), steps = (window.__ringSteps ??= []); steps.push(-1); let last = performance.now();
    // about a third of each frame's time goes to the work: 8 ms on a quick machine, more where frames are slow anyway
    // (the shortest of the last few waits says how slow: one long frame made the next one long too, 0.4 s at dawn on a quick machine)
    const waits = [];
    const go = () => { if (gen !== ringGen || !world || disposed) return; const t0 = performance.now(); waits.push(t0 - last); if (waits.length > 4) waits.shift();
      const until = t0 + Math.max(8, Math.min(400, Math.min(...waits) * .4)); last = t0;
      for (let b = t0; ;) { const s = work.next(), n = performance.now(); steps.push(n - b); b = n; if (s.done) return put(s.value); if (n >= until) break; } last = performance.now(); setTimeout(go, 8); };
    const put = (raised) => { const W = adopt(raised, best[0], best[1]), was = worlds.get(wkey(best[0], best[1])); W.camY = 0; activeVisual(W, false);
      if (best[0] === AC.x && best[1] === AC.y) { warm(W).then(() => { if (gen !== ringGen || disposed) return dispose(W); swapIn(W); setTimeout(step, 60); }); return; }
      if (was) dispose(was); worlds.set(wkey(W.gx, W.gy), W); linkWalk(world); placeRoots(); rebuildWalk();
      // its pieces are shown a few at a time: each goes to the graphics card the first time it is drawn
      const later = []; W.root.traverse((o) => { if (o.isMesh && o.visible) { o.visible = false; later.push(o); } }); const big = (o) => o.geometry?.attributes?.position?.count ?? 0; later.sort((a, b) => big(b) - big(a));   // the largest first: a stall before the wares on it
      W.unveil = (k = later.length) => { for (const o of later.splice(0, k)) o.visible = true; return later.length; };
      const show = () => { if (W.unveil(4) && worlds.get(wkey(W.gx, W.gy)) === W) setTimeout(show, 16); else step(); }; show(); };
    go(); };
  setTimeout(step, 120); }
/** One of the party on the map ahead, standing as they do on this one, which lies (ox, oz) away. */
function standAs(C, Q, ox, oz) { C.pos.set(Q.pos.x - ox, Q.pos.y - oz); C.cell = [Math.floor(C.pos.x), Math.floor(C.pos.y)]; C.moving = Q.moving; C.m.scale.x = Q.m.scale.x; if (C.body && Q.body) Object.assign(C.body, { turn: Q.body.turn, stride: Q.body.stride, going: Q.body.going }); }
// walking over an edge: the map ahead becomes the active one; everything shifts so it sits at the origin
function shiftTo(dx, dz) {
  const N = worlds.get(wkey(AC.x + dx, AC.y + dz)), O = world; if (!N) return false;
  const ox = dx * MW, oz = dz * MH, yo = (N.lo - O.lo) * HK;
  N.party.forEach((C, i) => standAs(C, O.party[i], ox, oz));
  N.lead.queue = O.lead.queue.map(([x, y]) => [x - ox, y - oz]); N.trail = (O.trail || []).map((p) => [p[0] - ox, p[1] - oz]); N.camY = (O.camY ?? 0) - yo; N.lastMin = -1;
  cam.position.x -= ox; cam.position.z -= oz; cam.position.y -= yo;
  N.unveil?.(); activeVisual(O, false); activeVisual(N, true); world = N; AC = { x: N.gx, y: N.gy }; S.tcell = cellAtG(AC.x, AC.y);
  MS.fog = N.scene.fog; MS.background = N.scene.background; linkWalk(N); placeRoots(); rebuildWalk(); lastCell = -1; save(); fill(); scheduleRing(); return true; }

// ── To one of the party's own houses (fork): a city is too wide to look for it street by street ──
/** The id in a planned building's door key ("b12"), or null for a house's plot and for the company's own cart and stall. */
const bidOf = (to) => (typeof to === 'string' ? /^b(\d+)$/.exec(to)?.[1] ?? null : null);
/** Stands the party before that door (a house's plot, a planned building's key) on the map that is drawn; false when it isn't on it. */
/** Through the door the party was just stood before, when it was sent inside. */
function atDoor(to) { const key = typeof to === 'number' ? 'p' + to : to, h = doorsHere().find((q) => q && q.door && doorKey(q) === key) ?? null;
  world.brought = h && { h, x: world.lead.pos.x, y: world.lead.pos.y };   // of two doors at one corner this is the one at hand until the party takes a step
  if (!goInside) return; goInside = false; world.goIn = h; }
/** The others round the leader the party was just stood with: where they would rest, else one step (dx, dy) further each,
 *  never in a wall. Where they rested before is forgotten: they walked back to it (Sonnet space playtest, 2026-12-25:
 *  only the leader stood at the door after fast travel). */
function setBeside(dx, dy) { const W = world, { x, y } = W.lead.pos, rest = W.party.slice(1); rest.forEach((C) => C.pos.set(x, y));
  const spots = restSpots(W, rest.length); W.rest = null; W.stood = 0;
  rest.forEach((C, i) => { const px = x + dx * (i + 1), py = y + dy * (i + 1); C.pos.set(...(spots[i] ?? (W.hits(px, py) ? [x, y] : [px, py]))); }); }
function standAt(to) {
  const great = bidOf(to); if (typeof to === 'string' && great === null) return standBy(to);
  const h = great !== null ? (world?.P.BENTRY || []).find((q) => String(q.bid) === great && q.door) : (world?.P.HOUSES || []).find((q) => q.plot === to && q.door); if (!h) return false;
  const [ix, iy] = inward(h), L = world.lead;
  L.pos.set(h.door[0] - ix * .35, h.door[1] - iy * .35); L.queue = []; world.trail = []; world.leftDoor = null;
  // a door in a compound's front wall or on a narrow lane: step out until the party stands on open ground, never inside
  // the wall's own top (playtest, 2026-12-23: "go to" a house on Wall lane left the party on the wall's ridge)
  for (let k = 1; k <= 4 && world.hits(L.pos.x, L.pos.y); k++) L.pos.set(h.door[0] - ix * (.35 + k * .4), h.door[1] - iy * (.35 + k * .4));
  // rather within reach of the door than free but behind its wall, where there is no door to go in by (Sonnet wuxia builder playtest, 2027-01-01)
  if (Math.hypot(h.door[0] - L.pos.x, h.door[1] - L.pos.y) > .95 || world.hits(L.pos.x, L.pos.y)) { let to = null;
    for (let d = .25; d < .95 && !to; d += .1) for (const a of [0, .2, -.2, .4, -.4, .6, -.6]) { const s = Math.sin(a * Math.PI / 1.2) * d, c = Math.cos(a * Math.PI / 1.2) * d, X = h.door[0] - ix * c - iy * s, Y = h.door[1] - iy * c + ix * s; if (!world.hits(X, Y)) { to = [X, Y]; break; } }
    if (to) L.pos.set(...to); }
  if (world.hits(L.pos.x, L.pos.y)) { const c = world.nearFree(Math.floor(L.pos.x), Math.floor(L.pos.y)); L.pos.set(c[0] + .5, c[1] + .5); }
  setBeside(-ix * .3, -iy * .3);
  return true; }
/** Stands the party before the company's own cart or stall on this map. */
function standBy(kind) {
  if (kind === 'below') { const L = world.lead, near = (world.waysDown || []).map(([x, z]) => [Math.hypot(x - L.pos.x, z - L.pos.y), x, z]).sort((a, b) => a[0] - b[0])[0]; if (!near) return false;
    for (const [dx, dz] of [[0, .75], [-.75, 0], [.75, 0], [0, -.75]]) { const x = near[1] + dx, z = near[2] + dz; if (world.hits(x, z)) continue; L.pos.set(x, z); L.queue = []; world.trail = []; setBeside(.4, 0); return true; }
    return false; }
  const q = (world?.goodsAt || []).find((g) => g.kind === kind); if (!q) return false; const L = world.lead;
  for (const [dx, dz] of [[0, q.d / 2 + .35], [-q.w / 2 - .5, 0], [q.w / 2 + .5, 0], [0, -q.d / 2 - .5]]) { const x = q.x + dx, z = q.z + dz; if (world.hits(x, z)) continue;
    L.pos.set(x, z); L.queue = []; world.trail = []; setBeside(.4, 0); return true; }
  return false; }
/** Where the others stand while the leader rests: at the nearest side of the street within a few steps, else close round
 *  the leader. A spot that can't be reached in a straight walk is null, and that one stays on the trail. */
function restSpots(W, count) {
  const { x, y } = W.lead.pos, free = (px, py) => !W.hits(px, py, .3) && Math.abs(W.hAt(px, py) - W.hAt(x, y)) < .5;
  const reach = (from, to) => { const d = Math.hypot(to[0] - from.x, to[1] - from.y), n = Math.ceil(d / .2); for (let k = 1; k <= n; k++) if (!free(from.x + (to[0] - from.x) * k / n, from.y + (to[1] - from.y) * k / n)) return false; return true; };
  let side = null;   // the shortest way to something that stands: a house front, a wall, a rail
  for (let k = 0; k < 8; k++) { const ax = Math.cos(k * Math.PI / 4), ay = Math.sin(k * Math.PI / 4); let d = 0; while (d < 4 && free(x + ax * (d + .2), y + ay * (d + .2))) d += .2;
    if (d < 4 && (!side || d < side.d)) side = { ax, ay, d }; }
  const near = side && side.d > .3 ? side : { ax: 0, ay: -1, d: .7 }, taken = (W.guests || []).map((C) => [C.pos.x, C.pos.y]);
  return W.party.slice(1, count + 1).map((C) => { let best = null;
    for (const out of [near.d, near.d - .5, near.d - 1]) for (const along of [0, .9, -.9, 1.8, -1.8, 2.7, -2.7]) { if (out < 0 && side) continue;
      const to = [x + near.ax * out - near.ay * along, y + near.ay * out + near.ax * along]; if (Math.hypot(to[0] - x, to[1] - y) < .65 || taken.some((T) => Math.hypot(T[0] - to[0], T[1] - to[1]) < .65) || !reach(C.pos, to)) continue;
      const cost = (near.d - out) * 2 + Math.hypot(to[0] - C.pos.x, to[1] - C.pos.y) * .3; if (!best || cost < best.cost) best = { to, cost }; }
    if (best) taken.push(best.to); return best?.to ?? null; }); }
/** Walks the party there (plot: a house; 'cart' or 'stall': the company's own, on the main square's map): the way is counted as walked, and the map is drawn again when it is another one. */
function goTo(plot, inside = false) {
  if (!world || goingTo != null) return false;
  goInside = inside;
  if (IN) leaveHouse();
  const great = bidOf(plot);
  if (typeof plot === 'string' && great === null) { const P = townNow(), L = world.lead; let cell = P.core;
    // the nearest way down of the whole town, on this map or another
    if (plot === 'below') { const gx = AC.x * MW + L.pos.x, gy = AC.y * MH + L.pos.y, way = (streetsBelow(townOf(g2spec()))?.ways || []).map((w) => [Math.hypot((w.c % P.W) * MW + w.tx - gx, Math.floor(w.c / P.W) * MH + w.ty - gy), w.c]).sort((a, b) => a[0] - b[0])[0];
      if (!way) return false; cell = world.waysDown?.length ? S.tcell : way[1]; }
    if (cell !== S.tcell) { walkedAcc += Math.hypot((cell % P.W + .5) * MW - (AC.x * MW + L.pos.x), (Math.floor(cell / P.W) + .5) * MH - (AC.y * MH + L.pos.y)) * 1.25; goingTo = plot; S.tcell = cell; keys.clear(); load(null); return true; }
    const x = L.pos.x, y = L.pos.y; if (!standBy(plot)) return false;
    keys.clear(); walkedAcc += Math.hypot(L.pos.x - x, L.pos.y - y) * 1.25; tick(0, true); cam.position.copy(camGoal()); save(); return true; }
  const T = townOf(g2spec()), planned = () => { const b = (T.L ? T.L.buildings : T.Q.buildings).find((q) => String(q.id) === great); return b && { x: b.cx, y: b.cy, w: 0, d: 0 }; }, find = () => (great !== null ? planned() : T.lots.find((q) => q.plot === plot));
  let lot = find(); if (!lot && T.L) { T.L.ensure(0, 0, T.Q.G.W - 1, T.Q.G.H - 1); lot = find(); }   // a ward nobody has walked yet
  if (!lot) return false;
  const L = world.lead, far = Math.hypot(lot.x + lot.w / 2 - (AC.x * MW + L.pos.x), lot.y + lot.d / 2 - (AC.y * MH + L.pos.y));
  keys.clear(); walkedAcc += far * 1.25;   // streets bend
  const cell = cellAtG(Math.floor(lot.x / MW), Math.floor(lot.y / MH));
  if (cell === S.tcell && standAt(plot)) { atDoor(plot); tick(0, true); cam.position.copy(camGoal()); save(); return true; }
  goingTo = plot; S.tcell = cell; load(null); return true; }

/** A riverbank or a quay the story names is by the water: the houses nearest to a real landmark may stand streets away from it
 *  (Sonnet V20 playtest, 2026-12-28: "North Branch riverbank, Goose Island" among shops). */
function toTheWater(name) { if (!world || !/river ?(?:side|bank|front)|water ?(?:side|front)|shore|quay|wharf|embankment|\bbank\b/i.test(name)) return; const W = world, g = W.P.g, L = W.lead; let best = null;
  for (let y = 3; y < MH - 3; y++) for (let x = 3; x < MW - 3; x++) { const d = Math.hypot(x - L.pos.x, y - L.pos.y); if (best && d >= best[0]) continue;
    if (![[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]].some(([i, j]) => WATERK.has(g[W.I(x + i, y + j)])) || !W.cellFree(x, y) || !(W.cellFree(x + 1, y) || W.cellFree(x - 1, y))) continue; best = [d, x, y]; }
  if (best) { L.pos.set(best[1] + .5, best[2] + .5); L.queue = []; W.trail = []; W.leftDoor = null; setBeside(.4, .1); lastCell = null; } }

/** The spot the party was just brought to goes by the story's name for it. */
function toldHere() { if (toldNext) toTheWater(toldNext); if (toldNext && world?.lead) { world.told = { name: toldNext, x: world.lead.pos.x, y: world.lead.pos.y }; lastCell = null; } toldNext = toldAt = null; }
/** To the free ground nearest the spot the story named, when no door of its own was found there. */
function standInStreet() { if (!toldAt) return; const x = toldAt.x - AC.x * MW, y = toldAt.y - AC.y * MH; if (x < 0 || y < 0 || x >= MW || y >= MH) return; const L = world.lead; let best = null;
  for (let r = 0; r < 9 && !best; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const X = Math.floor(x) + i, Y = Math.floor(y) + j; if (X < 0 || Y < 0 || X >= MW || Y >= MH || !world.cellFree(X, Y)) continue; const d = Math.hypot(i, j - .2); if (!best || d < best[0]) best = [d, X, Y]; }
  if (best) { L.pos.set(best[1] + .5, best[2] + .5); L.queue = []; world.trail = []; setBeside(.4, .1); lastCell = null; } }

/** The water's edge nearest to the party anywhere in the city, for a riverbank or a shore no landmark places. */
function cityWater(G, name) { if (!/\briver|\bshore|waterfront|water'?s edge|embankment/i.test(name) || /\b(street|avenue|road|hotel|station|house|bar|inn|tavern)\b/i.test(name) || !world?.lead) return null;
  const wet = /river/i.test(name) ? 2 : 0, x0 = AC.x * MW + world.lead.pos.x, y0 = AC.y * MH + world.lead.pos.y; let best = null;
  for (let y = 4; y < G.H - 4; y++) for (let x = 4; x < G.W - 4; x++) { const d = Math.hypot(x - x0, y - y0); if (best && d >= best[0]) continue; const k = G.k[G.I(x, y)]; if (k >= 2 && k <= 5) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => { const q = G.k[G.I(x + i, y + j)]; return wet ? q === 2 : q === 2 || q === 3; })) best = [d, x, y]; }
  return best ? { x: best[1] + .5, y: best[2] + .5, open: true } : null; }

/** What ground a name speaks of, the likeliest first. */
const SPOT_GROUND = [[/pier|jetty/i, ['pier', 'quay', 'beach']], [/quay|dock|harbou?r|wharf|waterfront|river ?(?:side|bank|front)|boat ?(?:shed|house)/i, ['quay', 'pier', 'beach']], [/beach|shore/i, ['beach', 'quay']], [/square|plaza|market|bazaar|cross$/i, ['square', 'main']], [/bridge/i, ['bridge']], [/gate$/i, ['gate']], [/park|garden|field|green$/i, ['field', 'yard', 'out']], [/churchyard|cemetery|graveyard/i, ['yardC']], [/avenue|boulevard|high street/i, ['main', 'street']]];
/** To a part of the town the story named: ground of its kind, the same spot each time; else some street of its own. */
function goToSpot(name) {
  // a walk to another map whose load never finished (it threw, or a later load replaced it) no longer blocks every later move the story tells
  // (Call of Cthulhu playtest 2026-12-31: the header stayed on "General store" while the story moved to Water Street, then to the ferry gate)
  if (goingTo != null && performance.now() - goingSince > 15000) goingTo = null;
  if (!world || goingTo != null || !name) return; if (IN) leaveHouse();
  // a real city's quarter or landmark: to the houses standing nearest to it, on whichever map they are
  { const T = townOf(g2spec()), real = (T.L && T.Q.city.S.marks ? realSpot(T.Q.city.S, name) : null) ?? (T.L ? cityWater(T.Q.city.S.G, name) : null);
    // a station: the street under its platforms; a park: its grass; a riverbank: the water's edge
    if (real?.stop || real?.open) { toldNext = name; toldAt = real; const cell = cellAtG(Math.floor(real.x / MW), Math.floor(real.y / MH)); keys.clear(); walkedAcc += Math.hypot(real.x - (AC.x * MW + world.lead.pos.x), real.y - (AC.y * MH + world.lead.pos.y)) * 1.25;
      if (cell !== S.tcell) { goingTo = 'spot'; S.tcell = cell; load(null); return; } standInStreet(); toldHere(); tick(0, true); cam.position.copy(camGoal()); save(); return; }
    if (real) { T.L.ensure(Math.floor(real.x) - 12, Math.floor(real.y) - 12, Math.floor(real.x) + 12, Math.floor(real.y) + 12);
      let best = null; for (const q of T.lots) { if (q.street === 'alley') continue; const d = Math.hypot(q.x - real.x, q.y - real.y); if (!best || d < best[0]) best = [d, q.plot]; }
      if (best) { toldNext = name; toldAt = real; if (goTo(best[1])) { if (goingTo == null) toldHere(); return; } toldNext = toldAt = null; } } }
  // the market of a town drawn over several maps (playtest N38 2026-12-31: coming home to "Market" stood the party in a back lane of a map with no square):
  // to the middle of the square on whichever map holds it
  if (SPOT_GROUND.find(([re]) => re.test(name))?.[1][0] === 'square' && !world.P.g.some((k) => k === 'square')) { const T = townOf(g2spec()), G = T?.Q?.G;
    if (G && G.W > MW) { let sx = 0, sy = 0, n2 = 0; for (let y = 0; y < G.H; y++) for (let x = 0; x < G.W; x++) if (G.at(x, y) === 'square') { sx += x; sy += y; n2++; }
      if (n2) { let bx = 0, by = 0, bd = 1e9; const mx = sx / n2, my = sy / n2; for (let y = 0; y < G.H; y++) for (let x = 0; x < G.W; x++) if (G.at(x, y) === 'square') { const d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; bx = x; by = y; } }
        const real = { x: bx + .5, y: by + .5, open: true }; toldNext = name; toldAt = real; const cell = cellAtG(Math.floor(real.x / MW), Math.floor(real.y / MH)); keys.clear();
        walkedAcc += Math.hypot(real.x - (AC.x * MW + world.lead.pos.x), real.y - (AC.y * MH + world.lead.pos.y)) * 1.25;
        if (cell !== S.tcell) { goingTo = 'spot'; S.tcell = cell; load(null); return; } standInStreet(); toldHere(); tick(0, true); cam.position.copy(camGoal()); save(); return; } } }
  const W = world, g = W.P.g, L = W.lead, kinds = [...(SPOT_GROUND.find(([re]) => re.test(name))?.[1] ?? []), 'streets']; let n = 7; for (const c of name.toLowerCase()) n = (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0;
  for (const kind of kinds) { const cells = []; for (let y = 3; y < MH - 3; y++) for (let x = 3; x < MW - 3; x++) { const k = g[W.I(x, y)]; if (kind === 'gate' ? W.where(x, y) === 'Town gate' || (W.P.gates || []).some((G) => (G.dir === 's' || G.dir === 'n') && Math.abs(x - G.u - 1.5) < 2 && Math.abs(y - G.line) < 3 && k !== 'wall') : kind === 'streets' ? k === 'street' || k === 'lane' || k === 'alley' || k === 'main' : k === kind) if (W.cellFree(x, y) && W.cellFree(x + 1, y) && W.cellFree(x, y + 1)) cells.push([x, y]); }
    if (!cells.length) continue;
    const at = kind === 'square' ? (() => { const mx = cells.reduce((s, c) => s + c[0], 0) / cells.length, my = cells.reduce((s, c) => s + c[1], 0) / cells.length; return cells.reduce((b, c) => (Math.hypot(c[0] - mx, c[1] - my) < Math.hypot(b[0] - mx, b[1] - my) ? c : b)); })() : cells[n % cells.length], c = W.nearFree(...at);
    W.told = { name, x: c[0] + .5, y: c[1] + .5 }; keys.clear(); L.pos.set(c[0] + .5, c[1] + .5); L.queue = []; W.trail = []; W.leftDoor = null; setBeside(.4, .1); lastCell = null; tick(0, true); cam.position.copy(camGoal()); save(); return; } }

const stationWords = (name) => (/station|bahnhof|\bstop\b|halt\b/i.test(name) ? name : `${name} station`);
/** A station is at hand within this many cells of the party: the street under its platforms. */
const AT_STATION = 6;
/** How a ride goes from the station at hand to one by name: the line (or two, with one change) and the minutes spent
 *  waiting and riding, at about 20 km/h with the stops (the real way's length, a seventh longer than straight). */
function ridePlan(name) {
  const T = world && !IN ? townOf(g2spec()) : null, all = T?.L ? T.Q.city.S.stations || [] : []; if (!all.length) return null;
  const X = AC.x * MW + world.lead.pos.x, Y = AC.y * MH + world.lead.pos.y, from = all.map((s) => [Math.hypot(s.x - X, s.y - Y), s]).filter(([d]) => d <= AT_STATION).sort((a, b) => a[0] - b[0])[0]?.[1], to = all.find((s) => s.name === name);
  if (!from || !to || from.name === to.name) return null;
  // the real way's length; a city saved before stations knew theirs: a cell of the drawn town as some 12 metres
  const km = (a, b) => (a.km && b.km ? Math.hypot(a.km[0] - b.km[0], a.km[1] - b.km[1]) : Math.hypot(a.x - b.x, a.y - b.y) * .012) * 1.15, mins = (k) => k * 3;
  const both = from.lines.find((l) => to.lines.includes(l));
  if (both) return { line: both, from: from.name, to: to.name, minutes: Math.max(2, Math.round(3 + mins(km(from, to)))) };
  let best = null; for (const via of all) { if (via === from || via === to) continue; const a = from.lines.find((l) => via.lines.includes(l)), b = to.lines.find((l) => via.lines.includes(l)); if (!a || !b) continue; const k = km(from, via) + km(via, to); if (!best || k < best.k) best = { k, a, b, via }; }
  return best && { line: `${best.a}, changing at ${best.via.name} to the ${best.b}`, from: from.name, to: to.name, minutes: Math.round(6 + mins(best.k)) }; }

function load(arriveAt) {
  goingSince = performance.now();
  $('busy')?.classList.remove('off');
  setTimeout(async () => {
    if (disposed) return;
    const started = performance.now();
    if (G2() && S.cpop) { const t0 = performance.now(); const E = await prepareCity(g2spec()); window.__cityPrep = { ms: performance.now() - t0, from: E.from }; }   // a city: its skeleton made in a worker (or from the saved cities) first
    ringGen++; for (const W of worlds.values()) dispose(W); worlds.clear(); fieldMap = null; if (world && world.root && world.root.parent) dispose(world);
    const spec = G2() ? specFor(curCell()) : { seed: +S.seed, basis: S.basis, rank: S.gen === 2 ? Math.min(2, +S.rank) : +S.rank, planted: !!S.planted, ground: S.ground || 'hill', gen: S.gen === 2 ? 2 : 1 };
    { const t0 = performance.now(); const P0 = townNow(), c0 = curCell(); AC = P0 ? { x: c0 % P0.W, y: (c0 / P0.W) | 0 } : { x: 0, y: 0 };
      world = adopt(buildWorld(spec, S.day, S.season, arriveAt), AC.x, AC.y); window.__bt = performance.now() - t0; }
    if (MULTI()) worlds.set(wkey(AC.x, AC.y), world);
    activeVisual(world, true); MS.fog = world.scene.fog; MS.background = world.scene.background; linkWalk(world); placeRoots(); world.root.position.set(0, 0, 0); rebuildWalk();
    if (goingTo != null) { if (goingTo !== 'spot' && standAt(goingTo)) atDoor(goingTo); else standInStreet(); goingTo = null; toldHere(); }
    resize(); tick(0, true); cam.position.copy(camGoal());
    const built = performance.now();
    // compile every shader now (main, shadow-depth, AO normals), not the first time a house scrolls into view: that compile was the walking hitch
    { const off = []; const hid = []; MS.traverse((o) => { if (o.frustumCulled) { o.frustumCulled = false; off.push(o); } if (!o.visible && (o.isMesh || o.isSprite)) { o.visible = true; hid.push(o); } }); const sh = world.pool.filter((pl) => pl.castShadow); sh.forEach((pl) => (pl.shadow.needsUpdate = true)); renderer.shadowMap.needsUpdate = true; composer.render(); off.forEach((o) => (o.frustumCulled = true)); hid.forEach((o) => (o.visible = false)); sh.forEach((pl) => (pl.shadow.needsUpdate = true)); }
    const drawn = performance.now();
    // where a slow entry went: the plan and buildings, or the graphics card making its shaders (Codex playtest 19)
    console.info(`[hd2d] town drawn in ${Math.round(drawn - started)} ms (plan ${Math.round(window.__cityPrep?.ms ?? 0)}, build ${Math.round(window.__bt)}, first picture ${Math.round(drawn - built)})`);
    const ready = () => { if (disposed) return; $('busy')?.classList.add('off'); if (!readyOnce) { readyOnce = true; opts.onReady?.(); } };
    THREE.DefaultLoadingManager.onLoad = ready; setTimeout(ready, 1500);
    fill(); save(); scheduleRing();
  }, 30);
}
function fill() { opts.onLabel?.(world ? world.P.label : ''); }
// swallow every stage of a held movement key so the browser never treats it as typing

const keys = new Set();
const DIRS = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
// Esc belongs to build mode while it's open, wherever the focus is (a panel button, a tab, the color box): it closes
// the color popover, else stops placing, else drops the selection, and never reaches the game menu (playtest 2027-01-02).
on(window, 'keydown', (e) => { if (!BM || paused || e.code !== 'Escape' || e.defaultPrevented) return; e.preventDefault(); e.stopImmediatePropagation();
  const on = document.activeElement; if (on && on !== document.body && on !== renderer.domElement) on.blur?.();
  const ask = new CustomEvent('hd2d-build-escape', { cancelable: true }); window.dispatchEvent(ask); if (ask.defaultPrevented) return;
  if (holdStop()) return; BM.sel = null; buildMark(); buildTell(); }, true);
on(window, 'keydown', (e) => { if (!owns(e)) return; if (BM && !e.repeat && buildKey(e)) { e.preventDefault(); return; } if (IN && !e.repeat && IN.W.press(e.code)) { e.preventDefault(); return; } if (e.code === 'KeyE' && !e.repeat && world && !ED) { if (useHere()) { e.preventDefault(); return; } if (IN) return; }
  // wherever focus drifted (the city map, the seed box, the page itself), a movement key hands it back to the game view so held letters never open the accent picker
  if (DIRS[e.code] && !(document.activeElement instanceof HTMLSelectElement) && !(e.code.startsWith('Arrow') && document.querySelector('[data-gm-choices]'))) { keys.add(e.code); world && (world.lead.queue = []); e.preventDefault(); e.stopPropagation(); } }, { capture: true });
on(window, 'keyup', (e) => keys.delete(e.code));
on(window, 'blur', () => { keys.clear(); });


renderer.domElement.addEventListener('pointerdown', () => { renderer.domElement.focus({ preventScroll: true }); $('tap').classList.add('off'); });
renderer.domElement.addEventListener('wheel', (e) => { if (IN && BM) { IN.zEff = Math.min(2.6, Math.max(.85, IN.zEff * (e.deltaY > 0 ? 1.08 : 1 / 1.08))); e.preventDefault(); return; } S.zoom = Math.min(ED ? 4 : 2.4, Math.max(.7, S.zoom * (e.deltaY > 0 ? 1.08 : 1 / 1.08))); e.preventDefault(); }, { passive: false });
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!world || ED) return; const rc = renderer.domElement.getBoundingClientRect();
  const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1), cam);
  const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit)) return;
  if (IN && BM) { if (e.button === 1 || e.button === 2) { BM.panDrag = { x: e.clientX, y: e.clientY, moved: false }; renderer.domElement.setPointerCapture?.(e.pointerId); return; } if (e.button === 0) { const x = Math.floor(hit.x), y = Math.floor(IN.I.Di - hit.z), F = floorNow(); BM.down = { x, y, px: e.clientX, py: e.clientY, piece: BM.hold || !F ? null : pieceAt(F, x, y) }; } return; }
  if (IN) { IN.W.walkTo(Math.floor(hit.x), Math.floor(IN.I.Di - hit.z)); return; }
  // a door pressed (its leaf stands up to two cells high, so the press is read at a few heights): walk there and go in
  world.goIn = null;
  for (const y of [1.2, .7, .2]) { const q = new THREE.Vector3(); if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -(world.hAt(hit.x, hit.z) + y)), q)) continue;
    const h = doorNear(.6, { pos: { x: q.x, y: q.z } }); if (h) { world.goIn = h; break; } }
  const near = doorNear(1);   // or the house whose door they already stand at
  if (!world.goIn && near && world.hits(hit.x, hit.z)) { const [ix, iy] = inward(near), dx = hit.x - near.door[0], dy = hit.z - near.door[1]; if (dx * ix + dy * iy > 0 && Math.hypot(dx, dy) < 4) world.goIn = near; }
  if (world.goIn && doorNear(1) === world.goIn) { const h = world.goIn; world.goIn = null; enterHouse(h); return; }
  // a click on a stall goes to the front of its counter (one on its canopy went round behind it)
  const stall = (world.stalls || []).find(([sx, sz]) => Math.abs(hit.x - sx) < .95 && hit.z > sz - 1.8 && hit.z < sz + .7), at = stall ? [Math.floor(stall[0]), Math.floor(stall[1] + 1.1)] : [Math.floor(hit.x), Math.floor(hit.z)];
  const L = world.lead, to = world.goIn ? world.goIn.door.map((v, i) => Math.floor(v - inward(world.goIn)[i] * .5)) : at, p = world.path(L.cell[0], L.cell[1], to[0], to[1]); if (p) L.queue = p; });
const SPEED = 4.2;
let zEff = 1.35; const camGoal = () => { const L = world.lead; const z = zEff; return new THREE.Vector3(L.pos.x, (window.CAMH || 9.4) * z + (world.camY || 0), L.pos.y + (window.CAMD || 8.4) * z); };
const trains = railTraffic({ seeThrough }); let clock = 0, lastCell = -1, shadowTick = 0, walkedAcc = 0, readyOnce = false, goingTo = null, goingSince = 0, goInside = false, toldNext = null, toldAt = null;
// what the Engine is told of a door the party walks through: the building's town-wide key and its words
const doorInfo = (h) => ({ key: doorKey(h), label: names.get(doorKey(h)) || NM(h.label || (h.owned ? 'Home' : h.empty ? 'Empty house' : h.inn ? 'Inn' : sellsAt(h) ? 'Shop' : h.gate ? 'Gatehouse' : 'House')), inn: !!h.inn, shop: !!sellsAt(h), empty: !!h.empty, owned: !!h.owned, house: h.plot != null && h.W ? { w: h.W, d: h.D, st: h.st, dist: h.dist } : null, ward: h.ward ?? -1, street: world && h.door ? world.where(Math.floor(h.door[0]), Math.floor(h.door[1])) : '', tcell: S.tcell });
// ---------- the weather (fork): the world's weather where the party stands, drawn over the town: the sky, light and fog it
// brings, rain, snow, hail or dust falling round the party, lightning in a storm, and fewer people out in it ----------
// dim: light (tone exposure); sun: how much of the sun (and its shadows) gets through; fogN/fogF: how near the fog closes in; tint/tm: the sky and fog colour it turns to, and how far;
// near: how far in front of the party a haze already starts (fog, blizzard, sandstorm), so it is hazy up close too;
// p/n: what falls and how much of it; fall: its speed; wind: how hard it drives across; indoors: the share of people who stay in
const WXT = {
  clear: { dim: 1, sun: 1, fogN: 1, fogF: 1, indoors: 0 },
  cloudy: { dim: .94, sun: .55, fogN: .92, fogF: .92, tint: 0xb4bcc6, tm: .3, indoors: 0 },
  overcast: { dim: .86, sun: .25, fogN: .82, fogF: .82, tint: 0x99a1ab, tm: .55, indoors: .1 },
  rain: { dim: .8, sun: .18, fogN: .7, fogF: .72, tint: 0x8a929c, tm: .6, p: 'rain', n: 2200, fall: 13, wind: .6, indoors: .55 },
  heavy_rain: { dim: .72, sun: .12, fogN: .5, fogF: .58, tint: 0x78808a, tm: .7, p: 'rain', n: 3800, fall: 15, wind: 1.2, indoors: .8 },
  storm: { dim: .5, sun: .05, fogN: .42, fogF: .5, tint: 0x464e5e, tm: .82, p: 'rain', n: 4600, fall: 17, wind: 7, flash: true, indoors: .9 },
  snow: { dim: .95, sun: .35, fogN: .7, fogF: .72, tint: 0xd6dbe2, tm: .55, p: 'snow', n: 2400, fall: 1.1, wind: .4, indoors: .4 },
  blizzard: { dim: .88, sun: .15, fogN: .25, fogF: .36, near: 5, tint: 0xe2e6ec, tm: .85, p: 'snow', n: 5000, fall: 2.4, wind: 5, indoors: .85 },
  fog: { dim: .9, sun: .3, fogN: .02, fogF: .17, near: 7, tint: 0xc6cace, tm: .8, indoors: .2 },
  wind: { dim: 1, sun: 1, fogN: 1, fogF: 1, p: 'leaf', n: 450, fall: .7, wind: 3.5, indoors: .15 },
  hail: { dim: .75, sun: .15, fogN: .62, fogF: .66, tint: 0x8a929c, tm: .6, p: 'hail', n: 2200, fall: 11, wind: .8, indoors: .85 },
  sandstorm: { dim: .74, sun: .12, fogN: .04, fogF: .22, near: 7, tint: 0xb89464, tm: .9, p: 'dust', n: 6500, fall: .4, wind: 9, indoors: .85 },
  heat_wave: { dim: 1.08, sun: 1.1, fogN: .75, fogF: .9, tint: 0xf4dcb0, tm: .4, heat: 1, indoors: .35 },
  // space weather (owner, 2027-01-01) reaches a station or a sealed dome only through its hull: flickering lights and arcs in
  // an ion storm, an amber alert pulsing through a flare, a green one under radiation, the deck shaking as debris strikes
  // flicker: lamps dip now and then; pulse: an alert colour the light swells toward and back; shake: how hard the view jolts
  ion_storm: { space: true, dim: .95, sun: .85, fogN: 1, fogF: 1, tint: 0x8a9cff, tm: .08, flash: true, flicker: 1, indoors: .4 },
  solar_flare: { space: true, dim: 1.03, sun: 1.05, fogN: 1, fogF: 1, tint: 0xffc890, tm: .1, pulse: 0xff9a10, lampK: 3.5, indoors: .6 },
  debris_shower: { space: true, dim: .97, sun: .9, fogN: 1, fogF: 1, shake: .07, p: 'grit', n: 700, fall: 1.2, wind: .2, indoors: .35 },
  radiation: { space: true, dim: 1, sun: 1, fogN: 1, fogF: 1, pulse: 0x40ff70, indoors: .7 },
  nebula_surge: { space: true, dim: .98, sun: .85, fogN: .55, fogF: .7, tint: 0xc048d8, tm: .35, band: [200, 80, 220], indoors: .15 },
  gravity_lensing: { space: true, dim: 1, sun: 1, fogN: 1, fogF: 1, tint: 0xc0b8ff, tm: .08, indoors: .05 },
};
// alien skies (owner 2027-01-02): a toxic world's rain is acid (sickly yellow-green), a lava world's storms drop ash,
// an ice world's snow is frozen methane (pale blue); laid over the plain weather of the same kind
const WXX = {
  acid: { rain: { tint: 0x9cae4a, tm: .72, pc: 0xd8ee66 }, heavy_rain: { tint: 0x8ea042, tm: .78, pc: 0xd8ee66 }, storm: { tint: 0x5e6a2c, tm: .86, pc: 0xc8e05a } },
  ash: { rain: { p: 'ash', n: 3000, fall: 1.5, tint: 0x8a7a6a, tm: .75 }, heavy_rain: { p: 'ash', n: 4600, fall: 1.9, tint: 0x76685c, tm: .8 }, storm: { p: 'ash', n: 5600, fall: 2.4, wind: 6, tint: 0x5e5248, tm: .86 } },
  methane: { snow: { tint: 0x8eb2e6, tm: .9, pc: 0xcfe6ff }, blizzard: { tint: 0x9cbcec, tm: .95, pc: 0xcfe6ff } },
};
let WX = WXT.clear, wxKind = '', wxP = null, wxFlash = 0, wxNext = 3, wxLamp = 1, wxAlert = 0, wxSpike = false, wxDip = 0, wxDipNext = 1, wxShake = 0, wxShakeNext = 4;
const wxPulse = new THREE.Color();
const wxSky = new THREE.Color(), wxTint = new THREE.Color();
function setWeather(kind, exotic) { const k = WXT[kind] ? kind : 'clear', key = k + '|' + (exotic || ''); if (key === wxKind) return; wxKind = key; WX = { ...WXT[k], ...(WXX[exotic]?.[k] || {}) }; S.weather = k; S.exotic = exotic || null;
  if (wxP) { MS.remove(wxP.obj); wxP.obj.geometry.dispose(); wxP.obj.material.dispose(); wxP = null; } if (WX.p) wxP = wxMake(WX.p, WX.n); }
function wxMake(kind, n) { const box = [28, 12, 24], line = kind === 'rain', base = new Float32Array(n * 3), pos = new Float32Array(n * (line ? 6 : 3));
  for (let i = 0; i < n * 3; i += 3) { base[i] = Math.random() * box[0]; base[i + 1] = Math.random() * box[1]; base[i + 2] = Math.random() * box[2]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const obj = line ? new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: WX.pc ?? 0xd4dcea, transparent: true, opacity: .62, depthWrite: false }))
    : new THREE.Points(g, new THREE.PointsMaterial({ color: WX.pc ?? { snow: 0xffffff, hail: 0xe6edf4, dust: 0xa88252, leaf: 0xc0a044, grit: 0xd0a878, ash: 0xb4aca2 }[kind], size: { snow: .15, hail: .1, dust: .1, leaf: .2, grit: .09, ash: .16 }[kind], transparent: true, opacity: kind === 'dust' ? .62 : kind === 'grit' || kind === 'ash' ? .85 : .92, depthWrite: false }));
  obj.frustumCulled = false; obj.renderOrder = 5; MS.add(obj); return { kind, n, obj, base, box, line }; }
// lightning: a jagged pixel bolt from the sky to the ground somewhere ahead of the party with each storm flash
let wxBolt = null, wxBoltHold = false;
window.__wxBolt = () => { if (world) { wxStrike(world, world.lead); wxBoltHold = true; } };   // review stills: a bolt that stays lit
function wxStrike(W, L) {
  if (!wxBolt) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(5000 * 3), 3));
    const core = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xf4f8ff, size: 3, sizeAttenuation: false, depthWrite: false, fog: false }));
    const glow = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8fa8ff, size: 8, sizeAttenuation: false, transparent: true, opacity: .45, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    core.frustumCulled = glow.frustumCulled = false; core.renderOrder = 9; glow.renderOrder = 8; core.visible = glow.visible = false; MS.add(glow, core); wxBolt = { g, core, glow }; }
  const a = wxBolt.g.attributes.position.array, x0 = L.pos.x + (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 6), z0 = L.pos.y - 4 - Math.random() * 5, gy = W.hAt(x0, z0); let n = 0;
  const run = (x, y, z, toY, branch) => { while (y > toY && n < 5000) { const ny = y - (.3 + Math.random() * .8), nx = x + (Math.random() - .5) * 1.6, nz = z + (Math.random() - .5) * .4, k = Math.ceil(Math.hypot(y - ny, nx - x) / .015);
    for (let i = 0; i < k && n < 5000; i++, n++) { const f = i / k; a.set([x + (nx - x) * f, y + (ny - y) * f, z + (nz - z) * f], n * 3); }
    if (branch && Math.random() < .2) run(nx, ny, nz, ny - 1.5 - Math.random() * 3, false); x = nx; y = ny; z = nz; } };
  run(x0, W.camY + 10, z0, gy, true); wxBolt.g.setDrawRange(0, n); wxBolt.g.attributes.position.needsUpdate = true; }
// alert beacons: a small hard-edged light on each nearby lamp post that pulses the alert colour (amber in a flare, green
// under radiation) and blinks cyan-white with an ion storm's spikes; hidden in any other weather
let beaconTex = null;
const beacons = [];
function wxBeacons(W) {
  // the edge of the view washes with the alert colour as it pulses, and flicks cyan-white with an ion storm's spikes
  // drawn in hard bands, like the pixel art under it, never a soft airbrushed falloff
  { const c = wxSpike ? [191, 232, 255] : WX.pulse ? [wxPulse.r, wxPulse.g, wxPulse.b].map((v) => Math.round(v * 255)) : WX.band || null;
    const o = wxSpike ? .4 : WX.pulse ? .45 + wxAlert * .55 : WX.band ? .8 + .2 * Math.sin(clock * .7) : 0;
    const bg = !c ? '' : !wxSpike && !WX.pulse
      // a nebula surge: the gas banked over the deck in stepped layers from the top of the view
      ? `linear-gradient(to bottom, rgba(${c},.34) 0 10%, rgba(${c},.22) 10% 20%, rgba(${c},.12) 20% 31%, rgba(${c},.05) 31% 42%, rgba(${c},0) 42%)`
      // an alert: a stepped frame round the edge of the view, two hard bands deep
      : ['top', 'bottom', 'left', 'right'].map((d) => `linear-gradient(to ${d}, rgba(${c},.5) 0 1.6vmin, rgba(${c},.22) 1.6vmin 3.6vmin, rgba(${c},0) 3.6vmin)`).join(',');
    if (bg && alertGlow.dataset.bg !== bg) { alertGlow.style.background = bg; alertGlow.dataset.bg = bg; }
    alertGlow.style.opacity = o.toFixed(2); }
  const on = wxAlert > 0 || wxSpike || (WX.pulse && wxKind);
  if (!on && !beacons.some((b) => b.visible)) return;
  if (!beaconTex) { const n = 16, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d');
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.hypot(x + .5 - n / 2, y + .5 - n / 2) / (n / 2); if (r > 1) continue; const a = r < .3 ? 1 : r < .5 ? .6 : r > .72 && r < .9 ? .35 : 0; if (!a) continue; g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(x, y, 1, 1); }
    beaconTex = new THREE.CanvasTexture(c); beaconTex.magFilter = THREE.NearestFilter; beaconTex.colorSpace = THREE.SRGBColorSpace; }
  const L = W.lead.pos, near = (W.lamps || []).filter((o) => o.power > 0 && Math.abs(o.x - L.x) < 16 && Math.abs(o.z - L.y) < 14).slice(0, 40);
  for (let i = 0; i < Math.max(near.length, beacons.length); i++) {
    let b = beacons[i];
    if (!b) { b = beacons[i] = new THREE.Sprite(new THREE.SpriteMaterial({ map: beaconTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); b.renderOrder = 7; MS.add(b); }
    const o = near[i], show = !!o && (wxSpike || !!WX.pulse);
    b.visible = show; if (!show) continue;
    b.position.set(o.x, o.y + .2, o.z);
    if (wxSpike) { b.material.color.setHex(0xbfe8ff); b.material.opacity = 1; b.scale.setScalar(.7); }
    else { b.material.color.copy(wxPulse); b.material.opacity = .35 + wxAlert * .65; b.scale.setScalar(.45 + wxAlert * .35); }
  }
}
// each frame: what falls round the party, the light, the sky and fog drawn from the world's own (never changed)
function wxTick(W, L, dt) { const day = W.day, fog = MS.fog;
  if (!W.wxBase) W.wxBase = { sky: W.scene.background.clone(), fog: W.scene.fog.color.clone() };
  if (WX.tint) { wxTint.setHex(WX.tint); if (!day) wxTint.multiplyScalar(.22); }
  wxSky.copy(W.wxBase.sky); if (WX.tint) wxSky.lerp(wxTint, WX.tm);
  fog.color.copy(W.wxBase.fog); if (WX.tint) fog.color.lerp(wxTint, WX.tm);
  const alert = WX.pulse ? .5 + .5 * Math.sin(clock * 2.6) : 0;
  if (WX.pulse) { wxPulse.setHex(WX.pulse); wxSky.lerp(wxPulse, alert * .06); fog.color.lerp(wxPulse, alert * .06); }
  MS.background = wxSky;
  { const d0 = 13 * zEff; fog.near = d0 + (fog.near - d0) * WX.fogN - (WX.near || 0); fog.far = d0 + (fog.far - d0) * WX.fogF; }   // measured past the party; only a thick haze (near) starts in front of it
  if (W.sun.userData.i0 === undefined) W.sun.userData.i0 = W.sun.intensity; W.sun.intensity = W.sun.userData.i0 * (day ? WX.sun : 1);
  // no hard sun shadows under cloud (space playtest 2027-01-01: an ice colony under cloud cast crisp noon shadows)
  if (W.sun.userData.sh0 === undefined) W.sun.userData.sh0 = W.sun.castShadow; W.sun.castShadow = W.sun.userData.sh0 && !(day && WX.sun <= .55);
  let ex = day ? WX.dim : 1 - (1 - WX.dim) * .5;
  if (day && S.season === 'winter' && WX.sun > .55) ex *= .78;   // fresh snow under a clear noon sun glared white over the figures (space playtest 2027-01-02)
  if (heatPass) { heatU.uHeat.value = WX.heat && day ? 1 : 0; heatU.uT.value = clock; heatPass.enabled = heatU.uHeat.value > 0; }
  if (WX.flash) { wxNext -= dt; if (wxNext <= 0) { wxFlash = .16; wxNext = 3 + Math.random() * 9; if (!WX.space) wxStrike(W, L); } if (wxFlash > 0) { wxFlash -= dt; ex *= 1 + 2.6 * Math.max(0, wxFlash) / .16; } }
  if (WX.pulse) ex *= 1 + .02 * alert;
  wxAlert = WX.pulse ? alert : 0;
  // space weather lights the deck itself: the sun's colour turns toward the storm's tint and swells with an alert
  if (!W.sun.userData.c0) W.sun.userData.c0 = W.sun.color.clone();
  { const hemi = W.scene.userData.hemi; if (hemi) { if (!hemi.userData.c0) hemi.userData.c0 = hemi.color.clone(); hemi.color.copy(hemi.userData.c0); if (S.exotic && WXX[S.exotic]?.[S.weather] && WX.tint) hemi.color.lerp(wxTint.setHex(WX.tint), WX.tm * .75); } }   // an alien sky's cast reaches the whole street, not only the sky
  W.sun.color.copy(W.sun.userData.c0); if (WX.space || (S.exotic && WXX[S.exotic]?.[S.weather])) { if (WX.tint) W.sun.color.lerp(wxTint.setHex(WX.tint), WX.space ? WX.tm : WX.tm * .6); if (WX.pulse) W.sun.color.lerp(wxPulse, alert * .12); }
  // an ion storm: the lamps dip for a moment now and then, the light with them
  wxLamp = 1;
  if (WX.flicker) { wxDipNext -= dt; if (wxDipNext <= 0) { wxDip = .08 + Math.random() * .14; wxDipNext = .6 + Math.random() * 3; } wxSpike = false; if (wxDip > 0) { wxDip -= dt; if (Math.random() < .5) { wxLamp = .15; ex *= .9; } else wxSpike = true; } }
  renderer.toneMappingExposure = ex;
  // debris striking the hull: the view jolts for half a second every few seconds
  if (WX.shake) { wxShakeNext -= dt; if (wxShakeNext <= 0) { wxShake = .5; wxShakeNext = 2 + Math.random() * 6; }
    if (wxShake > 0) { wxShake -= dt; wxLamp = Math.min(wxLamp, .5 + Math.random() * .5); const k = WX.shake * wxShake * 2; cam.position.x += (Math.random() - .5) * k; cam.position.y += (Math.random() - .5) * k; } }
  if (wxBolt) { const on = wxFlash > .04 || wxBoltHold; wxBolt.core.visible = wxBolt.glow.visible = on; }
  if (!wxP) return; const { n, base, box, line } = wxP, a = wxP.obj.geometry.attributes.position.array, fall = WX.fall, wind = WX.wind || 0;
  const ox = L.pos.x - box[0] / 2, oy = W.camY - 1, oz = L.pos.y - box[2] + 6, t = clock, leaf = wxP.kind === 'leaf';
  for (let i = 0, j = 0; i < n * 3; i += 3) { const ph = base[i] * 1.7 + base[i + 2];
    const y = ((base[i + 1] - fall * t) % box[1] + box[1]) % box[1], x = ((base[i] + wind * t + (leaf || wxP.kind === 'snow' || wxP.kind === 'ash' ? Math.sin(t * 1.3 + ph) * .35 : 0)) % box[0] + box[0]) % box[0], z = base[i + 2];
    // hail lands on the ground (about the party's height) and bounces up once before it goes
    const Y = wxP.kind === 'hail' ? oy + 1 + (y >= .45 ? y - .45 : (.45 - y) * .8) : oy + (leaf ? y * .35 : y), X = ox + x, Z = oz + z;
    a[j++] = X; a[j++] = Y; a[j++] = Z; if (line) { a[j++] = X - wind * .6 / fall; a[j++] = Y + .6; a[j++] = Z; } }   // the streak trails up-wind, so a storm's rain slants
  wxP.obj.geometry.attributes.position.needsUpdate = true; }
/** Who is heard from where the party is: the street's acts, or the musicians of the room. Told about five times a second. */
let heardT = 0, heardAny = false;
/** The party performs (Hd2dTownApi.perform): { players: [{ i, k }], id } while it does. They stand where they are until it is over. */
let GIG = null, gigNo = 0;
function perform(players, crowd) { PLAYING.evening = false; if (!players?.length || !partySheets) { if (GIG) { world?.crowd?.gather?.(null); IN?.folk?.hear?.(null); const W = IN ? IN.W : world; if (W) { W.rest = null; W.stood = 0; } } GIG = null; setPlaying(null); return false; }
  const W = IN ? IN.W : world, L = W?.lead; if (!L) return false; GIG = { players, id: 'perform' + ++gigNo }; keys.clear(); L.queue = []; setPlaying(players.map((q) => ({ sheet: partySheets[q.i], k: q.k })));
  // those who play stand in a row beside the leader, the others behind it
  { const { x, y } = L.pos, free = (px, py) => !W.hits(px, py, .25) && (IN || Math.abs(W.hAt(px, py) - W.hAt(x, y)) < .3), plays = new Set(players.map((q) => q.i)), taken = [];
    W.rest = W.party.slice(1).map((C, k) => { const spots = plays.has(k + 1) ? [[1, .1], [-1, .1], [1.9, .25], [-1.9, .25], [.6, -.7], [-.6, -.7]] : [[.6, -.9], [-.6, -.9], [1.6, -.8], [-1.6, -.8], [0, -1.5]];
      for (const [dx, dy] of spots) { const to = [x + dx, y + dy]; if (taken.some((t) => Math.hypot(t[0] - to[0], t[1] - to[1]) < .7) || !free(...to) || !free(x + dx / 2, y + dy / 2)) continue; taken.push(to); return to; } return null; }); W.stood = 9; }
  if (IN) IN.folk?.hear?.({ x: L.pos.x, z: L.pos.y }); else world.crowd?.gather?.({ x: L.pos.x, y: L.pos.y }, Math.max(2, Math.min(16, crowd || 8))); heardT = 0; return true; }
/** At home of an evening those of the party who play take a chair close by, if there is one: who sits where is kept until the
 *  party walks on. The leader, whom the keys move, sits down only on a chair they already stand at. */
function takeChairs(W, dt) { const L = W.lead, free = PLAYING.evening && !GIG && !BM && !W.pending && !W.exiting;
  if (!free || !L || L.moving || W.queue?.length) { if (W.chairs) { for (const C of W.chairs.keys()) if (C.body) C.body.seat = null; W.chairs = W.rest = null; } W.idle = 0; return; }
  if ((W.idle = (W.idle ?? 0) + dt) < 1.5) return;
  if (!W.chairs) { W.chairs = new Map(); const list = chairsIn(IN.I, W), busy = (s) => (IN.folk?.spots || []).some((q) => q.busy >= 0 && q.f === W.f && Math.hypot(q.x - s.x, q.z - s.z) < .6);
    const clear = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .2); for (let k = 1; k <= n; k++) if (W.hits(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n)) return false; return true; };
    W.party.forEach((C, i) => { if (!C.body?.sitsToPlay || C.m.visible === false) return; let best = null, bd = i ? 6 : 1.3;
      for (const s of list) { if (s.taken || busy(s)) continue; const d = Math.hypot((i ? s.from[0] : s.x) - C.pos.x, (i ? s.from[1] : s.z) - C.pos.y); if (d < bd && (!i || clear([C.pos.x, C.pos.y], s.from))) { bd = d; best = s; } }
      if (best) { for (const s of list) if (Math.hypot(s.x - best.x, s.z - best.z) < .55) s.taken = true; W.chairs.set(C, best); } });
    // whoever finds no chair stands near the leader, each in a place of their own
    if (W.chairs.size) { const [x, y] = W.chairs.get(L)?.from ?? [L.pos.x, L.pos.y], kept = [...W.chairs.values()].flatMap((s) => [s.from, [s.x, s.z]]), ring = [1.2, 1.7, 2.3].flatMap((r) => Array.from({ length: 12 }, (_, k) => [x + Math.cos(k * Math.PI / 6) * r, y + Math.sin(k * Math.PI / 6) * r]));
      W.rest = W.party.slice(1).map((C) => { const own = W.chairs.get(C)?.from; if (own) return own; const to = ring.filter((q) => kept.every((t) => Math.hypot(t[0] - q[0], t[1] - q[1]) > .75) && !W.hits(...q) && clear([x, y], q)).sort((q, t) => Math.hypot(q[0] - C.pos.x, q[1] - C.pos.y) - Math.hypot(t[0] - C.pos.x, t[1] - C.pos.y))[0] ?? [C.pos.x, C.pos.y]; kept.push(to); return to; }); } }
  W.chairs.forEach((s, C) => { const i = W.party.indexOf(C); if (C.body?.seat) { C.sh.position.x += C.body.seat.x; C.sh.position.z += C.body.seat.z; } if (i && W.rest && !C.body?.seat) { const to = W.rest[i - 1]; if (Math.hypot(to[0] - C.pos.x, to[1] - C.pos.y) < .04) { if (to === s.from) W.rest[i - 1] = [s.x, s.z]; else if (C.body) C.body.seat = { x: 0, z: 0, h: s.h, turn: s.turn }; } } else if (!i && C.body && !C.body.seat) C.body.seat = { x: s.x - C.pos.x, z: s.z - C.pos.y, h: s.h, turn: s.turn }; }); }
function hearMusic(dt) { heardT -= dt; if (heardT > 0) return; heardT = .2; PLAYING.evening = !!IN?.h?.owned && !IN.band && (S.hour >= 18 || S.hour < 2); if (!opts.onMusic) return; const list = [];
  if (GIG) { opts.onMusic([{ id: GIG.id, place: 'party', party: GIG.players[0].i, style: MUSIC, act: GIG.players.map((q) => q.k), seed: 7 + gigNo, level: .95, pan: 0, indoors: !!IN, fresh: true }]); heardAny = true; return; }
  if (IN) { const B = IN.band, L = IN.W.lead?.pos; if (B && L) { const d = Math.hypot(B.x - L.x, B.z - L.y); list.push({ id: B.id, place: ['stage', 'booth'].includes(IN.music?.kind) ? 'stage' : 'tavern', style: B.style, act: B.act, seed: B.seed, level: Math.max(.3, Math.min(1, 1.15 - d / 16)) * ((IN.W.f ?? 0) === 0 ? 1 : .45), pan: (B.x - L.x) / 9, indoors: true }); }
    const H = IN.folk?.solo; if (H && L && !B) { const d = Math.hypot(H.x - L.x, H.z - L.y); list.push({ id: 'home:' + doorKey(IN.h), place: 'home', style: MUSIC, act: [H.k], seed: 300 + Math.round(H.x * 7 + H.z * 3), level: Math.max(.3, Math.min(.9, 1.05 - d / 14)), pan: (H.x - L.x) / 9, indoors: true }); } }
  else if (world?.lead) { const L = world.lead.pos; for (const A of world.crowd?.acts || []) { if (S.hour < A.from || S.hour >= A.to) continue; const level = Math.min(1, 1.18 - Math.hypot(A.x - L.x, A.y - L.y) / 13); if (level > 0) list.push({ id: A.id, place: 'street', style: A.style, act: A.act, seed: A.seed, level, pan: (A.x - L.x) / 8 }); } }
  if (!list.length) { const own = []; (IN ? IN.W : world)?.party?.forEach((C, i) => { const k = C.body?.playing; if (k && C.m.visible !== false) own.push({ i, k }); });   // those of the party who play at once play together
    if (own.length) list.push({ id: 'party' + own.map((q) => q.i + q.k).join(), place: 'party', party: own[0].i, style: MUSIC, act: own.map((q) => q.k), seed: 40 + own[0].i, level: .7, pan: 0, indoors: !!IN, fresh: true }); }
  if (list.length || heardAny) opts.onMusic(list); heardAny = list.length > 0; }
function tick(dt, force) {
  if (world && !IN && !ED) promptOutdoors();
  if (MULTI() && !force) { const L0 = world.lead, dx = L0.pos.x < 0 ? -1 : L0.pos.x >= MW ? 1 : 0, dz = L0.pos.y < 0 ? -1 : L0.pos.y >= MH ? 1 : 0; if ((dx || dz) && shiftTo(dx, dz)) return tick(dt, true); }
  const W = world, L = W.lead;
  for (const N of worlds.values()) { if (N === W) { N.root.visible = true; continue; } const ox = (N.gx - AC.x) * MW, oz = (N.gy - AC.y) * MH, rx = Math.max(ox - L.pos.x, 0, L.pos.x - ox - MW), rz = Math.max(oz - L.pos.y, 0, L.pos.y - oz - MH);
    N.root.visible = Math.hypot(rx, rz * 1.4) < 34; if (N.root.visible && dt > 0) N.crowd.update(Math.min(dt, .05), [], S.hour); }
  if (GIG) { keys.clear(); L.queue = []; W.goIn = null; }
  let vx = 0, vy = 0; for (const k of keys) { vx += DIRS[k][0]; vy += DIRS[k][1]; }
  const ox0 = L.pos.x, oy0 = L.pos.y;
  if (vx || vy) { L.queue = []; const n = Math.hypot(vx, vy), st = SPEED * (ED ? 3 * zEff : 1) * dt / n, x0 = L.pos.x, y0 = L.pos.y; const nx = L.pos.x + vx * st; if (!HITS(W, nx, L.pos.y)) L.pos.x = nx; const ny = L.pos.y + vy * st; if (!HITS(W, L.pos.x, ny)) L.pos.y = ny; if (ED) edStay();
    // corner slide: walking straight into the end of a rail or a post, the party steps round it toward the nearer open side
    // instead of standing still (playtest, 2026-12-23: held W at a bridge rail's end in Fengling and never moved)
    if (L.pos.x === x0 && L.pos.y === y0 && (!vx || !vy)) { const fx = vx * st, fy = vy * st, side = SPEED * dt;
      for (const d of [.15, -.15, .3, -.3, .45, -.45]) { const ox = vy ? d : 0, oy = vx ? d : 0; if (W.hits(x0 + ox + fx, y0 + oy + fy)) continue;
        const mx = x0 + Math.sign(ox) * Math.min(side, Math.abs(ox)), my = y0 + Math.sign(oy) * Math.min(side, Math.abs(oy)); if (!W.hits(mx, my)) L.pos.set(mx, my); break; } } }
  else if (L.queue.length) { const [tx, ty] = L.queue[0], gx = tx + .5 - L.pos.x, gy = ty + .5 - L.pos.y, dd = Math.hypot(gx, gy), st = SPEED * dt;
    if (dd <= st) { L.pos.set(tx + .5, ty + .5); L.queue.shift(); } else { L.pos.x += gx / dd * st; L.pos.y += gy / dd * st; } }
  if (W.goIn && (vx || vy)) W.goIn = null; else if (W.goIn && !L.queue.length) { const h = W.goIn; W.goIn = null; if (doorNear(1) === h) { enterHouse(h); return; } }
  L.moving = L.pos.x !== ox0 || L.pos.y !== oy0; if (L.moving && dt > 0) walkedAcc += Math.hypot(L.pos.x - ox0, L.pos.y - oy0); L.cell = [Math.floor(L.pos.x), Math.floor(L.pos.y)];
  if (!ED && (vx || vy) && dt > 0) { const h = doorNear(.6); if (h && h !== W.leftDoor) { const [ax, ay] = inward(h), n = 1; if ((vx * ax + vy * ay) / (n * Math.hypot(vx, vy)) > .5) { enterHouse(h); return; } } else if (!h) W.leftDoor = null; }
  if (!W.trail) W.trail = [];
  if (L.moving) { const tl = W.trail; if (!tl.length || Math.hypot(tl[0][0] - L.pos.x, tl[0][1] - L.pos.y) > .05) tl.unshift([L.pos.x, L.pos.y]); if (tl.length > 200) tl.length = 200; }
  // at rest the others come out of the road and stand together at its side, instead of strung out along the way they came
  if (L.moving || L.queue.length) { W.rest = null; W.stood = 0; } else if ((W.stood = (W.stood ?? 0) + dt) > 1.2 && !W.rest) W.rest = restSpots(W, W.party.length - 1);
  W.party.slice(1).forEach((C, i) => { const want = (i + 1) * 1.0; let acc = 0, prev = [L.pos.x, L.pos.y], tgt = null;
    for (const p of W.trail) { acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; if (acc >= want) { tgt = p; break; } }
    if (W.rest && dt > 0) tgt = W.rest[i] ?? tgt;
    const px = C.pos.x, py = C.pos.y; if (tgt) { const gx = tgt[0] - px, gy = tgt[1] - py, dd = Math.hypot(gx, gy), st = Math.min(dd, SPEED * 1.25 * dt); if (dd > .02) { C.pos.x += gx / dd * st; C.pos.y += gy / dd * st; } }
    C.moving = C.pos.x !== px || C.pos.y !== py; });
  for (const C of W.folk) { let near = null; for (const Pm of W.party) { const d = Math.hypot(Pm.pos.x - C.pos.x, Pm.pos.y - C.pos.y); if (d < 1.5 && (!near || d < near.d)) near = { d, Pm }; }
    if (near) { C.queue = []; C.wait = Math.max(C.wait, 1.5); if (near.d < 1.2) { const ax = (C.pos.x - near.Pm.pos.x) / (near.d || 1), ay = (C.pos.y - near.Pm.pos.y) / (near.d || 1), nx = C.pos.x + ax * 2.5 * dt, ny = C.pos.y + ay * 2.5 * dt; if (!W.hits(nx, ny, .18)) C.pos.set(nx, ny); } }
    if (C.queue.length) { const [tx, ty] = C.queue[0], gx = tx + .5 - C.pos.x, gy = ty + .5 - C.pos.y, dd = Math.hypot(gx, gy), st = C.speed * dt;
      const nx = C.pos.x + gx / Math.max(dd, 1e-3) * st, ny = C.pos.y + gy / Math.max(dd, 1e-3) * st, crowd = W.folk.some((F) => F !== C && Math.hypot(F.pos.x - nx, F.pos.y - ny) < .9 && Math.hypot(F.pos.x - nx, F.pos.y - ny) < Math.hypot(F.pos.x - C.pos.x, F.pos.y - C.pos.y));
      if (crowd) { C.queue = []; C.wait = 1 + Math.random() * 2; } else if (dd <= st) { C.pos.set(tx + .5, ty + .5); C.queue.shift(); } else { C.pos.set(nx, ny); } C.moving = !crowd; C.m.scale.x = gx < -.01 ? -1 : gx > .01 ? 1 : C.m.scale.x; }
    else { C.moving = false; C.wait -= dt; if (C.home && C.wait <= 0) { C.wait = 2 + Math.random() * 5; const tx = C.home[0] + Math.round((Math.random() - .5) * 10), ty = C.home[1] + Math.round((Math.random() - .5) * 8); const q = W.path(Math.floor(C.pos.x), Math.floor(C.pos.y), tx, ty); if (q && q.length < 14) C.queue = q; } }
    { // hidden whole as soon as anything between it and the camera reaches its feet: never a head over a roof
      let hid = false; for (const ox of [-.45, 0, .45]) for (let d = .15; d < 12 && !hid; d += .2) if (W.topW(Math.floor(C.pos.x + ox), Math.floor(C.pos.y + d)) - W.hAt(C.pos.x, C.pos.y) > d * 1.12 - .15) hid = true; C.m.visible = C.sh.visible = !hid && !C.away; C.tex?.userData.breathe?.(clock); }
    const gy = W.hAt(C.pos.x, C.pos.y); C.m.position.set(C.pos.x, gy + C.h / 2 - 1 / 32 + (C.moving ? Math.abs(Math.sin(clock * 10 + C.speed * 7)) * .035 : 0), C.pos.y + .05); C.sh.position.set(C.pos.x, gy + .012, C.pos.y + .07); }
  if (opts.clock !== false) S.hour = (S.hour + dt / 60) % 24;   // one game minute a second
  if (S.day !== (!DERELICT && S.hour >= 6 && S.hour < 20)) turnDay();
  { const mm = Math.floor(S.hour * 60); if (mm !== W.lastMin) { W.lastMin = mm; const t = $('clock'); if (t) t.textContent = String(Math.floor(mm / 60)).padStart(2, '0') + ':' + String(mm % 60).padStart(2, '0'); } }
  W.guests ??= []; if (!IN) tickGuests(W, W, dt);
  trains.tick(W, clock, S.hour); if (!ED) hearMusic(dt);
  if (W.dead?.length && dt > 0) walkDead(W.dead, Math.min(dt, .05), { hits: (x, y) => W.hits(x, y, .2), inside: (x, y) => W.hold.inside(Math.floor(x), Math.floor(y)), lead: L.pos, hAt: W.hAt, path: W.path, halted: opts.canTalk && !opts.canTalk(),
    onCatch: (n, near) => { if (opts.onCaught?.(n)) for (const D of near) { D.s.root.visible = false; D.gone = true; } } });
  if (W.dead?.some((D) => D.gone)) { dropDead(W.dead.filter((D) => D.gone)); W.dead = W.dead.filter((D) => !D.gone); }
  W.crowd.update(Math.min(dt, .05), [...W.party, ...W.guests].map((C) => C.pos), S.hour);
  W.party.forEach((C, i) => { const gy = W.hAt(C.pos.x, C.pos.y); C.m.position.set(C.pos.x, gy + C.h / 2 - 1 / 32 + stepFigure(C, dt, clock, i), C.pos.y + .05); C.sh.position.set(C.pos.x, gy + .012, C.pos.y + .07); });
  { const hl = W.hAt(L.pos.x, L.pos.y); W.camY = force || W.camY === undefined ? hl : W.camY + (hl - W.camY) * Math.min(1, dt * 3); }
  const cellKey = W.I(L.cell[0], L.cell[1]); if (force || cellKey !== lastCell) { W.assign(L.pos.x, L.pos.y); lastCell = cellKey;
    { const told = W.told && Math.hypot(W.told.x - L.pos.x, W.told.y - L.pos.y) < 10 ? W.told.name : null, qa = told ? { name: told, trade: null } : W.P.nav && W.P.nav.quarterAt(L.cell[0], L.cell[1]); opts.onWhere?.({ where: NM(W.where(L.cell[0], L.cell[1])), quarter: qa ? NM(qa.name) : null, trade: qa ? NM(qa.trade) : null }); $('where').innerHTML = `${NM(W.where(L.cell[0], L.cell[1]))}<small>${qa ? `${NM(qa.name)}, ${NM(qa.trade)} · ` : ''}${S.season[0].toUpperCase() + S.season.slice(1)}, <span data-h2="clock"></span></small>`; } W.lastMin = -1; drawSky(W); }
  // the sun's shadow box moves in whole cells, so its map is redrawn when it shifts and otherwise only now and then (for the people walking)
  { const sx = Math.round(L.pos.x), sy = Math.round(L.pos.y), sz = Math.round(W.camY * 2) / 2; if (sx !== sunAt[0] || sy !== sunAt[1] || sz !== sunAt[2] || force || W !== sunW) { sunAt = [sx, sy, sz]; sunW = W; sunMoved = true; }
    W.sun.position.set(sx - 8, 14 + sz, sy + 7); W.sun.target.position.set(sx, sz, sy - 2); }
  W.rim.position.set(L.pos.x + 3, 5 + W.camY, L.pos.y - 9); W.rim.target.position.set(L.pos.x, W.camY, L.pos.y);
  W.partyLight.position.set(L.pos.x, 1.7 + W.hAt(L.pos.x, L.pos.y + 1.6), L.pos.y + 1.6);
  if (L.moving && (++shadowTick % 3 === 0)) for (const pl of W.pool) if (pl.castShadow && pl.userData.lamp && Math.hypot(pl.position.x - L.pos.x, pl.position.z - L.pos.y) < pl.distance + 1) pl.shadow.needsUpdate = true;
  for (const pl of W.pool) if (pl.userData.base) {
    pl.intensity = pl.userData.base * wxLamp * (1 + .06 * Math.sin(clock * 9 + pl.userData.seed) + .03 * Math.sin(clock * 23 + pl.userData.seed * 2));
    // space weather: the station's lamps turn into alert lights (amber in a flare, green under radiation) or spike cyan-white in an ion storm
    pl.color.setHex(pl.userData.lamp?.color ?? 0xffffff);
    if (wxAlert > 0) { pl.color.lerp(wxPulse, WX.lampK ? 1 : .85); pl.intensity = Math.max(pl.intensity, pl.userData.base) * (1 + wxAlert * (WX.lampK || 2.5)); }
    if (wxSpike) { pl.color.setHex(0xbfe8ff); pl.intensity = pl.userData.base * 3; }
  }
  for (const s of W.puffs) { const t = (clock * .18 + s.userData.ph) % 1; s.position.set(s.userData.base.x + t * .5, s.userData.base.y + t * 1.6, s.userData.base.z - t * .2); s.scale.setScalar(.25 + t * .45); s.material.opacity = .26 * Math.sin(t * Math.PI); }
  { const want = S.zoom * (W.P.at(L.cell[0], L.cell[1]) === 'square' ? 1.22 : 1); zEff = force ? want : zEff + (want - zEff) * Math.min(1, dt * 2.5); }
  cam.position.lerp(camGoal(), force ? 1 : Math.min(1, dt * 5));
  MS.fog.near = 13 * zEff + 4; MS.fog.far = 13 * zEff + 34;
  wxTick(W, L, dt);
  wxBeacons(W);
  cam.lookAt(cam.position.x, .75 + W.camY, cam.position.z - (window.CAMD || 8.4) * zEff - .5);
  U.inside.value = W.P.walls && W.P.walls.ins[W.I(Math.max(0, Math.min(MW - 1, L.cell[0])), Math.max(0, Math.min(MH - 1, L.cell[1])))] ? 1 : 0; U.party.value.set(L.pos.x, .8 + W.hAt(L.pos.x, L.pos.y), L.pos.y); { const T = world.party[world.party.length - 1]; U.tail.value.set(T.pos.x, .8 + W.hAt(T.pos.x, T.pos.y), T.pos.y); const pm = (i) => world.party[Math.min(i, world.party.length - 1)]; for (const [u, C] of [[U.p1, pm(1)], [U.p2, pm(2)]]) u.value.set(C.pos.x, .8 + W.hAt(C.pos.x, C.pos.y), C.pos.y); } U.cam.value.copy(cam.position);
  // a maker's view cuts nothing open and has nobody walking in it: whom the cut is for stands behind the camera
  if (ED) { for (const u of [U.party, U.tail, U.p1, U.p2]) u.value.set(cam.position.x, U.party.value.y, cam.position.z + 60); for (const C of W.party) C.m.visible = C.sh.visible = false; edDraw(); }
  // right behind a building the party had only its own narrow slot in a dark roof that filled the view (Sonnet cyberpunk
  // playtest, 2026-12-24): there the cut opens wide enough to show the street and the door it stands by
  { const vx = cam.position.x - L.pos.x, vz = cam.position.z - L.pos.y, n = Math.hypot(vx, vz) || 1, rise = (cam.position.y - U.party.value.y) / n; let hid = false;
    for (let d = 1; d < Math.min(n, 9) && !hid; d += .5) { const x = Math.floor(L.pos.x + vx / n * d), y = Math.floor(L.pos.y + vz / n * d);
      hid = !ED && (W.top(x, y) || (W.greatCells.has(W.I(x, y)) ? 9 : 0)) > .3 + rise * d; }
    U.wide.value += ((hid && XK ? 3.2 : 0) - U.wide.value) * (force ? 1 : Math.min(1, dt * 4)); }
}
let last = performance.now();
renderer.setAnimationLoop((now) => { let left = Math.min(.25, (now - last) / 1000); last = now; if (!world || window.PAUSE || paused) return;
  // a slow frame is walked in short steps, so the party keeps its pace on a slow machine (a step at most .05 s: no walking through walls)
  const step = left; do { const dt = Math.min(.05, left); left -= dt; clock += dt; if (IN) inTick(dt); else tick(dt); } while (left > .001 && world); aoTick(step); composer.render(); });
// ambient occlusion draws the whole town a second time (for its normals), about half a frame's work: it is
// kept for the party at rest and eased out while the camera travels, where the eye cannot hold a contact shadow
let aoFade = 1, sunAt = [NaN, NaN, NaN], sunW = null, sunMoved = true, sunTick = 0;
function aoTick(dt) { renderer.shadowMap.autoUpdate = false; if (sunMoved || IN || ++sunTick % 3 === 0 || world?.pool.some((pl) => pl.castShadow && pl.shadow.needsUpdate)) renderer.shadowMap.needsUpdate = true; sunMoved = false; if (!gtao || !world) return; const moving = !IN && !!world.lead?.moving;
  aoFade = Math.max(0, Math.min(1, aoFade + (moving ? -dt / .25 : dt / .45))); gtao.blendIntensity = .8 * aoFade; gtao.enabled = S.hq && aoFade > .02; }
// ---------- going indoors: a home's door leads to its own interior scene, planned from the house shell and its household ----------
let IN = null;
function gridOf(P) { const o = []; for (let y = 0; y < MH; y++) { let r = ''; for (let x = 0; x < MW; x++) r += (P.at(x, y) || '?')[0]; o.push(r); } return o; }
// the way into a house through its door: across the lot edge the door stands outside of
// ---------- the skyline band: the city's tall landmarks beyond the loaded maps, drawn on the north horizon by their bearing ----------
// the camera looks north and never sees the horizon, so the band stands in for it: towers and spires to steer by, named
function drawSky(W) { const cv = $('sky'), nav = W && W.P.nav; if (!nav || IN) { cv.hidden = true; return; } cv.hidden = false; if (cv.width !== 760 * 2) { cv.width = 760 * 2; cv.height = 84 * 2; } cv.getContext('2d').setTransform(2, 0, 0, 2, 0, 0);
  const c = cv.getContext('2d'), Wd = 760, Hd = 84, base = Hd - 18, L = W.lead, px = L.pos.x, py = L.pos.y, FOV = 80 * Math.PI / 180;
  c.clearRect(0, 0, Wd, Hd); const day = S.day, g = c.createLinearGradient(0, 0, 0, Hd);
  g.addColorStop(0, day ? 'rgba(214,226,238,.92)' : 'rgba(22,28,48,.9)'); g.addColorStop(1, day ? 'rgba(238,232,218,.92)' : 'rgba(34,36,52,.9)');
  c.beginPath(); c.roundRect(1, 1, Wd - 2, Hd - 2, 10); c.fillStyle = g; c.fill(); c.strokeStyle = day ? 'rgba(90,80,60,.35)' : 'rgba(200,210,240,.25)'; c.lineWidth = 1; c.stroke();
  c.fillStyle = day ? 'rgba(120,128,110,.45)' : 'rgba(120,130,160,.35)'; c.fillRect(10, base, Wd - 20, 1.5);   // the horizon
  c.font = '700 10px system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = day ? 'rgba(60,60,60,.55)' : 'rgba(220,226,240,.6)'; c.fillText('N', Wd / 2, 12); c.fillText('W', 16, 12); c.fillText('E', Wd - 16, 12);
  const ink = day ? 'rgba(52,58,78,' : 'rgba(180,192,220,', seen = [];
  for (const l of nav.landmarks) { const dx = l.x - px, dy = py - l.y, d = Math.hypot(dx, dy); if (dy <= 0 || d < 24) continue; const a = Math.atan2(dx, dy); if (Math.abs(a) > FOV) continue;
    seen.push({ ...l, d, u: Wd / 2 + a / FOV * (Wd / 2 - 24), s: 1.35 * Math.max(.4, Math.min(1, 80 / d)) * Math.min(1.25, .55 + l.h * .3) }); }
  seen.sort((a, b) => b.d - a.d);   // far first, near drawn over them
  const shape = (k, x, s) => { const R = (x0, w, h) => c.fillRect(x - x0 * s, base - h * s, w * s, h * s), sp = (x0, w, h0, h1) => { c.beginPath(); c.moveTo((x - x0) * 1, base - h0 * s); c.lineTo(x - x0 + w * s / 2, base - h1 * s); c.lineTo(x - x0 + w * s, base - h0 * s); c.fill(); };
    // temples, pagodas and gate towers under swept roofs, not steeples (Sonnet wuxia playtest, 2026-12-23)
    if (opts.kit === 'eastern' && k !== 'mill' && k !== 'ruin') {
      const roof = (cx, w, h, y) => { c.beginPath(); c.moveTo(x + (cx - w / 2 - 1.6) * s, base - (y + 1.4) * s); c.quadraticCurveTo(x + (cx - w / 2 + .6) * s, base - (y + .4) * s, x + (cx - w * .22) * s, base - (y + h) * s); c.lineTo(x + (cx + w * .22) * s, base - (y + h) * s); c.quadraticCurveTo(x + (cx + w / 2 - .6) * s, base - (y + .4) * s, x + (cx + w / 2 + 1.6) * s, base - (y + 1.4) * s); c.lineTo(x + (cx + w / 2 - 1) * s, base - y * s); c.lineTo(x + (cx - w / 2 + 1) * s, base - y * s); c.closePath(); c.fill(); };
      const hall = (cx, w, h) => { R(-cx + w * .42, w * .84, h); roof(cx, w, 5, h); }, pagoda = (cx, n, w0) => { let y = 0; for (let i = 0; i < n; i++) { const w = w0 * (1 - i * .11); R(-cx + w * .32, w * .64, y + 3.4); roof(cx, w, 2.2, y + 3.4); y += 4.6; } R(-cx + .35, .7, y + 3); };
      switch (k) {
        case 'cathedral': hall(-6, 34, 9); pagoda(18, 7, 11); return;
        case 'abbey': hall(-3, 26, 8); pagoda(15, 5, 9); return;
        case 'church': hall(-2, 18, 7); pagoda(11, 4, 7); return;
        case 'steeple': pagoda(0, 3, 6); return;
        case 'castle': R(15, 30, 9); roof(0, 26, 5, 9); hall(0, 18, 15); return;
        case 'belfry': R(6, 12, 10); hall(0, 14, 12); return;
        case 'hall': hall(0, 18, 7); return;
        default: hall(0, 10, 5); return; } }
    // the wasteland's: sheet-metal halls, water tanks on legs, lattice masts (Sonnet wasteland playtest, 2026-12-23)
    if (opts.kit === 'scrap' && k !== 'mill' && k !== 'ruin') {
      const shed = (cx, w, h) => { c.beginPath(); c.moveTo(x + (cx - w / 2) * s, base); c.lineTo(x + (cx - w / 2) * s, base - h * s); c.lineTo(x + (cx + w * .1) * s, base - (h + w * .16) * s); c.lineTo(x + (cx + w * .1) * s, base - (h + w * .06) * s); c.lineTo(x + (cx + w / 2) * s, base - h * .9 * s); c.lineTo(x + (cx + w / 2) * s, base); c.closePath(); c.fill(); };
      const tank = (cx, h) => { R(-cx + 3, 1, h); R(-cx - 2, 1, h); c.fillRect(x + (cx - 4) * s, base - (h + 6) * s, 8 * s, 6.5 * s); }, mast = (cx, h) => { R(-cx + .4, .8, h); for (let y = 4; y < h - 2; y += 4) c.fillRect(x + (cx - 1.8) * s, base - y * s, 3.6 * s, .7 * s); };
      switch (k) {
        case 'cathedral': shed(-6, 34, 13); tank(17, 14); mast(-20, 30); return;
        case 'abbey': shed(0, 28, 10); mast(17, 22); return;
        case 'church': shed(0, 18, 9); mast(11, 18); return;
        case 'steeple': shed(0, 11, 6); mast(6, 14); return;
        case 'castle': R(16, 32, 9); shed(-6, 14, 15); mast(9, 24); return;
        case 'belfry': shed(-3, 14, 8); mast(6, 24); return;
        case 'hall': shed(0, 20, 9); return;
        default: tank(0, 8); return; } }
    switch (k) {
      case 'cathedral': R(26, 52, 15); R(26, 7, 28); R(19, 7, 28); R(1, 8, 26); sp(-(-1 + 0) * s, 8 * s / s, 26, 48); break;
      case 'abbey': R(16, 34, 12); R(2, 9, 22); break;
      case 'church': R(10, 16, 8); R(-6, 5, 16); sp(-(6) * s, 5, 16, 27); break;
      case 'steeple': R(6, 12, 6); R(-2, 3, 10); sp(-(2) * s, 3, 10, 17); break;
      case 'castle': R(12, 26, 11); R(4, 9, 19); for (let k2 = 0; k2 < 3; k2++) R(4 - k2 * 3.4, 1.8, 21); break;
      case 'mill': { R(1.2, 2.4, 9); c.fillRect(x - 3 * s, base - 15 * s, 6 * s, 6 * s); c.save(); c.translate(x, base - 13 * s); c.rotate(.35); c.fillRect(-.6 * s, -9 * s, 1.2 * s, 18 * s); c.fillRect(-9 * s, -.6 * s, 18 * s, 1.2 * s); c.restore(); break; }
      case 'belfry': R(9, 18, 9); R(2.5, 5, 22); sp(2.5 * s, 5, 22, 27); break;
      case 'hall': R(9, 18, 10); break;
      case 'ruin': { c.beginPath(); c.moveTo(x - 14 * s, base); for (let k2 = 0; k2 <= 10; k2++) c.lineTo(x - 14 * s + k2 * 2.8 * s, base - (4 + ((k2 * 7) % 5) * 2.2) * s); c.lineTo(x + 14 * s, base); c.fill(); break; }
      default: R(5, 10, 8); } };
  const labels = [];
  for (const l of seen) { const al = Math.max(.42, Math.min(.95, 1.15 - l.d / 260)); c.fillStyle = ink + al + ')'; shape(l.kind, l.u, l.s);
    if (l.h >= 1.4 || l.d < 60) labels.push(l); }
  c.font = '600 11px system-ui, sans-serif'; c.textAlign = 'center'; const used = [], said = new Set();
  // one label a name, on the nearest of them: a wuxia city's skyline read "Monastery" five times
  for (const l of labels.sort((a, b) => b.h - a.h || a.d - b.d)) { const name = NM(l.name), w = c.measureText(name).width + 10; if (said.has(name) || used.some(([a, b]) => l.u + w / 2 > a && l.u - w / 2 < b)) continue; used.push([l.u - w / 2, l.u + w / 2]);
    c.fillStyle = day ? 'rgba(40,44,56,.85)' : 'rgba(220,226,240,.9)'; said.add(name); c.fillText(name, l.u, Hd - 4); }
}
function inward(h) { const [dx, dy] = h.door; if (dy < h.y) return [0, 1]; if (dy > h.y + h.d) return [0, -1]; if (dx < h.x) return [1, 0]; if (dx > h.x + h.w) return [-1, 0]; const ax = h.x + h.w / 2 - dx, ay = h.y + h.d / 2 - dy; return Math.abs(ax) > Math.abs(ay) ? [Math.sign(ax), 0] : [0, Math.sign(ay)]; }
function flapNear(maxD = .55) { const L = world.lead; let best = null, bd = maxD; for (const h of world.P.HOUSES || []) { if (!h.cellarAt) continue; const d = Math.hypot(h.cellarAt[0] - L.pos.x, h.cellarAt[1] - L.pos.y); if (d < bd) { bd = d; best = h; } } return best; }
/** A manhole, a grate or a well the party stands by. */
const wayDownNear = (maxD = .95) => (world.waysDown || []).find(([x, z]) => Math.hypot(x - world.lead.pos.x, z - world.lead.pos.y) < maxD);
// Who E speaks to with no door at hand (Codex playtests: folk and stalls did nothing): a stall's keeper, a guard, a
// passer-by. The story is told of it; the Game Master plays them.
// What E does where the party stands: down the cellar steps, in at the door, or up to whoever is near.
function useHere() {
  if (!IN) { const c = flapNear(.55); if (c) { enterHouse(c, { cellar: true }); return true; } const h = doorNear(1.0); if (h) { enterHouse(h); return true; } { const down = wayDownNear(); if (down) { opts.onBelow?.(down[2]); return true; } } }
  const who = IN ? talkIndoors() : talkNear(); if (!who) return false; opts.onTalk?.(who); return true; }
// The line over the scene that says what is at hand. Each part is a button, so a phone can press what a keyboard types.
let promptKey = '', talkTicks = 0;
function showPrompt(parts) { const pr = $('prompt'), key = parts ? parts.map(([id, name]) => `${id}:${name || ''}`).join('|') : ''; if (key === promptKey) return; promptKey = key; pr.hidden = !parts;
  pr.replaceChildren(...(parts || []).map(([id, name, code]) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = opts.promptText?.(id, name) ?? name ?? id; if (code) { const k = document.createElement('kbd'); k.className = 'gm-key'; k.textContent = code.slice(3); b.prepend(k); }
    b.addEventListener('click', () => { renderer.domElement.focus({ preventScroll: true }); if (code && !(IN && IN.W.press(code))) useHere(); }); return b; })); }
const talkTurn = () => talkTicks++ % 8 === 0;   // who is near changes slowly: no need to look every frame
function promptTalk(who) { const goods = who && (who.kind === 'stall' || who.kind === 'company');
  showPrompt(who && (goods || opts.canTalk?.() !== false) ? [[who.kind === 'stall' && who.shut ? 'stallShut' : who.kind === 'company' ? `own_${who.what || 'stall'}` : who.kind === 'stall' || who.kind === 'guard' || who.kind === 'guest' ? who.kind : 'person', who.name ?? null, who.kind === 'stall' && who.shut ? null : 'KeyE']] : null); }
function promptOutdoors() { const c = flapNear(.55); if (c) return showPrompt([['cellar', null, 'KeyE']]);
  const h = doorNear(1.0); if (h) return showPrompt([opts.sealed?.(doorKey(h)) ? ['doorSealed', doorInfo(h).label, null] : ['door', doorInfo(h).label, 'KeyE']]);   // a door in a side wall is easy to miss: which one is at hand, and how to go in
  if (wayDownNear()) return showPrompt([['below', null, 'KeyE']]);
  if (talkTurn()) promptTalk(talkNear()); }
function talkNear() { const W = world; if (!W || !W.lead) return null; const met = guestNear(W, W); const L = W.lead.pos; let best = null, bd = 1.3; const here = () => { try { return NM(W.where(Math.floor(L.x), Math.floor(L.y))) || null; } catch { return null; } };
  for (const C of W.folk || []) { if (C.stall && C.shut) continue; const d = Math.hypot(C.pos.x - L.x, C.pos.y - L.y); if (d < bd) { bd = d; best = C.named ? { kind: 'guest', name: C.name, group: C.part, where: here() } : C.heldBy ? { kind: 'guard', group: `${C.heldBy}, at the door of the house where ${C.heldWho || 'a prisoner'} is held captive by ${C.heldBy}`, where: here() } : { kind: C.stall ? 'stall' : C.guard ? 'guard' : 'person', where: here() }; } }
  for (const [sx, sz] of W.stalls || []) { const shut = (W.folk || []).some((C) => C.stall && C.shut && Math.hypot(C.pos.x - sx, C.pos.y - sz) < 1.4);   // for the night: it says so
    const d = Math.hypot(sx - L.x, sz - L.y); if (d < bd) { bd = d; best = { kind: 'stall', where: here(), ...(shut && { shut }) }; } }
  for (const q of W.goodsAt || []) { const d = Math.max(0, Math.hypot(Math.max(0, Math.abs(q.x - L.x) - q.w / 2), Math.max(0, Math.abs(q.z - L.y) - q.d / 2))); if (d < bd) { bd = d; best = { kind: 'company', what: q.kind, where: here() }; } }   // the company's own cart, stall or field
  if (met && !(best && best.kind !== 'person' && bd < .8)) return { ...met, where: here() };   // somebody of the story before a stranger, but not at a stall's very counter
  // a passer-by strolling past a stall doesn't take its place: they must stand well closer
  const c = W.crowd?.nearest?.(L.x, L.y, Math.min(best && best.kind !== 'person' ? bd - .6 : bd, 1.1)); if (c) best = { kind: c.kid ? 'child' : 'person', job: c.job, doing: c.doing, looks: c.looks, where: here(), ...(W.hold && { group: W.hold.groupAt(c.hx ?? L.x, c.hy ?? L.y) ?? 'living alone out in the dead streets' }) };
  { const m = W.crowd?.musician?.(L.x, L.y, c ? Math.min(c.d, 1.7) : Math.min(bd, 1.7), S.hour); if (m) best = { kind: 'person', job: m.job, plays: m.plays, looks: m.looks, where: here() }; }
  return best; }
const doorsHere = () => [...(world.P.HOUSES || []), world.P.CHURCH, world.P.GUILD, ...(world.P.GATES || []), ...(world.P.WORKS || []), ...(world.P.BENTRY || [])];
/** The door within reach. Of two doors at one corner of a street, the one the party stands in front of (Sonnet builders, 2026-12-31). */
function doorNear(maxD = .7, L = world.lead) { const B = world.brought; if (B && L === world.lead && L.pos.x === B.x && L.pos.y === B.y && Math.hypot(B.h.door[0] - B.x, B.h.door[1] - B.y) < maxD) return B.h;
  let best = null, bd = Infinity; for (const h of doorsHere()) { if (!h?.door || Math.hypot(h.door[0] - L.pos.x, h.door[1] - L.pos.y) >= maxD) continue;
  const [ix, iy] = inward(h), d = Math.hypot(h.door[0] - ix * .35 - L.pos.x, h.door[1] - iy * .35 - L.pos.y); if (d < bd) { bd = d; best = h; } } return best; }
// test hook: walk into a hand-made plan (prop sheets)
// a modern setting's lodging is a hotel block, not the coaching inn round its yard (same lot, its own plan)
const MODERN_SWAP = { courtinn: 'hotel', mansion: 'villa', townhall: 'townhallm', guildhall: 'townhallm', hospital: 'clinic', school: 'schoolm' };
const NOW_SWAP = { keep: 'police', bourse: 'bank', bathhouse: 'spa', towerhouse: 'apartments', almshouse: 'sheltered', warehouse: 'warehousem', shambles: 'butcherm', tannery: 'tannerym' };   // modern, cyber and space towns (scrap keeps the fort, the trading arcade and the open tubs)
const EASTERN_SWAP = { parish: 'temple', townhall: 'yamen', guildhall: 'yamen', mansion: 'siheyuan', hospital: 'medhall', school: 'academy', bathhouse: 'bathe' };
const SCRAP_SWAP = { courtinn: 'flophouse', mansion: 'bossmanor', townhall: 'bosshouse', guildhall: 'bosshouse', hospital: 'sickhouse', school: 'shelterschool' };
const CHURCH_OF = { modern: 'churchm', cyber: 'megachurch', space: 'chapelspace' };
function planOf(name, o) { return PLANNERS[(name === 'parish' && !(XK && XK.name === 'twenties') && !(opts.kit === 'modern' && !XK?.name?.startsWith('tw') && ((o?.seed | 0) % 3) !== 0) && CHURCH_OF[opts.kit]) || (opts.kit === 'cyber' && name === 'courtinn' && 'capsule') || (opts.kit === 'space' && name === 'courtinn' && 'hostel') || (opts.kit === 'scrap' && SCRAP_SWAP[name]) || (MODERN_KITS.has(opts.kit) && MODERN_SWAP[name]) || ((opts.kit === 'modern' || opts.kit === 'cyber' || opts.kit === 'space') && NOW_SWAP[name]) || (opts.kit === 'eastern' && EASTERN_SWAP[name]) || name]({ kit: opts.kit, ...o }); }
/** The people of the building the party is in, at this hour. */
function fillRoom() { for (const k of IN.bandCells || []) IN.I.levels.get(0)?.block.delete(k); IN.bandCells = []; IN.band = null; IN.folk?.dispose(); if (IN.folk?.group) IN.I.scene.remove(IN.folk.group); IN.folk = null; IN.hour = S.hour;
  if (lived.has(doorKey(IN.h))) return;   // the story says who is in its own houses: strangers sat about a murdered professor's study
  for (const C of [...(IN.staff || [])]) dropStaff(C);
  const own = IN.h?.owned ? company.rooms.get(doorKey(IN.h)) : null, staff = own?.trade && OWN_BUSY(S.hour) > 0 ? (own.staff || []).filter((m) => m?.sheet && !guests.list.some((g) => g.name === m.name)).slice(0, 6) : [];
  const M = IN.music, band = M && has3dFolk(FOLK) && playsAt(S.hour, M.late) && (!IN.h.owned || OWN_BUSY(S.hour) > 0) ? bandIn(M, M.style, M.pick) : [];
  const list = (world.crowd?.inside?.(IN.h) ?? ownCustomers(IN.h)) || (staff.length || band.length ? { here: [], due: [] } : null); if (!list || !(list.here.length + list.due.length + staff.length + band.length)) return;
  // the musicians' floor is theirs while they play: nobody walks through it, the party neither (unless it stands there already)
  if (band.length && M.zone && !M.zone.on) { const B = IN.I.levels.get(0)?.block, P = IN.W.party.map((C) => C.pos); for (let j = 0; j < M.zone.h; j++) for (let i = 0; i < M.zone.w; i++) { const k = (M.zone.x + i) + ',' + (M.zone.y + j); if (!B || B.has(k) || P.some((p) => Math.hypot(p.x - M.zone.x - i - .5, IN.I.Di - p.y - M.zone.y - j - .5) < .9)) continue; B.add(k); IN.bandCells.push(k); } }
  IN.folk = peopleIndoors(IN.I, IN.W, { people: list.here, waiting: list.due, set: XK?.folk === 'korean' || XK?.folk === 'japanese' ? XK.folk : opts.kit || 'medieval', seed: S.seed * 31 + Math.floor((IN.h.door?.[0] ?? 0) * 7 + (IN.h.door?.[1] ?? 0) * 131), evening: S.hour >= 18, tones: opts.tones, keep: staff.map((m) => m.job), band, music: S.siege || S.alone || M ? null : MUSIC, day: S.dayNo || 0 });
  if (band.length) IN.band = { id: 'in:' + doorKey(IN.h), style: M.style, act: band.map((q) => q.k), seed: M.seed, x: band.reduce((a, q) => a + q.x, 0) / band.length, z: IN.I.Di - band.reduce((a, q) => a + q.y, 0) / band.length };
  placeStaff(staff, IN.folk.kept || [], own?.trade); }
/** The company's own people working the business: drawn as their own figures at the counter, the stove or the door, where
 *  E speaks to them like anyone the story names. Whoever finds no such spot stands on some free bit of floor. */
/** what a company member does at their post, by the business's trade: a life skill's work loop (work.js) or a plain doing */
const CRAFT_AT = { tavern: 'cooking', food: 'cooking', bathhouse: 'cooking', brewery: 'cooking', apothecary: 'medicine', smithy: 'smithing', outfitter: 'tailoring', enchanter: 'enchanting' };
const staffJob = (job, trade, at) => (job === 'guard' ? 'armsfold' : job === 'cook' && at?.kind !== 'floor' ? CRAFT_AT[trade] ?? 'trading' : 'trading');
function placeStaff(staff, kept, trade) { IN.staff = []; const W = IN.W, free = (IN.folk?.spots || []).filter((s) => s.f === 0 && s.kind === 'floor' && s.busy < 0);
  staff.forEach((m, k) => { const at = kept[k] ?? free.shift(); if (!at) return; if (!kept[k]) at.busy = 1e9;
    const C = Object.assign(W.figure(), { name: m.name, staffAt: at }); setFigureSheet(C, m.sheet); C.pos.set(at.x, at.z); C.last.copy(C.pos); C.f = at.f; IN.staff.push(C); if (C.body) C.body.job = staffJob(m.job, trade, at);
    const turn = m.job === 'guard' ? 0 : at.turn; turnGuest(C, { x: at.x + Math.sin(turn) * 9, y: at.z + Math.cos(turn) * 9 }, 1); }); }   // a guard watches the street door
function dropStaff(C) { IN.staff.splice(IN.staff.indexOf(C), 1); if (C.staffAt) C.staffAt.busy = -1; C.m.removeFromParent(); C.sh.removeFromParent(); dropFigure(C); C.m.geometry.dispose(); C.m.material.dispose(); C.sh.geometry.dispose(); C.sh.material.dispose(); }
function tickStaff(dt) { const W = IN.W; (IN.staff || []).forEach((C, i) => { C.m.visible = C.sh.visible = C.f === W.f;
  C.m.position.set(C.pos.x, C.h / 2 - 1 / 32 + stepFigure(C, dt, clock, i + 11), C.pos.y + .05); C.sh.position.set(C.pos.x, .012, C.pos.y + .07); }); }
/** Who is in one of the party's own businesses at this hour: a share of the customers it served on its last day open,
 *  most at midday and in the evening, none in the small hours; its hired hands while it is open. */
/** what customers of a trade come in to do, where it isn't eating and drinking or shopping (indoors.js wants) */
const CUSTOMER_DOING = { bathhouse: 'bathe', gaming: 'gaming', stable: 'stable' };
const EATERIES = new Set(['tavern', 'food', 'brewery', 'bathhouse', 'gaming', 'escort']);
const OWN_BUSY = (h) => (h < 7 || h >= 23 ? 0 : (h >= 11.5 && h < 14) || (h >= 18 && h < 22) ? .4 : .15);
function ownCustomers(h) { const own = h?.owned ? company.rooms.get(doorKey(h)) : null; if (!own?.trade) return null;
  const busy = OWN_BUSY(S.hour), open = busy > 0, count = Math.min(18, Math.round((own.served || 0) * busy));
  return world.crowd?.visitors?.(h, count, CUSTOMER_DOING[own.trade] ?? (EATERIES.has(own.trade) ? 'tavern' : 'shopping'), open ? Math.min(3, own.hands || 0) : 0) ?? null; }
/** Who stands or sits next to the party in a room: E speaks to them. */
function talkIndoors() { const met = guestNear(IN, IN?.W); if (met) return { ...met, where: NM(IN.W.roomName()[0]) || null, building: IN.h.door ? doorInfo(IN.h).label : null }; const L = IN?.W.lead?.pos, q = L && IN.folk?.nearest(L.x, L.y); return q ? { kind: q.person.kid ? 'child' : 'indoors', looks: lookWords(q.look) ?? undefined, job: q.person.job, plays: q.plays, doing: q.asleep ? 'sleep' : q.person.doing, staff: q.person.staff, lives: q.person.lives, where: NM(IN.W.roomName()[0]) || null, building: IN.h.door ? doorInfo(IN.h).label : null } : null; }
const DOOR_STATE = new Map();   // per building: picked locks and doors the party left open (interior3d addLeaf)
function enterPlan(pl, o = {}) { if (pl && opts.kit) { pl.roomNames = kitRoomNames(opts.kit, pl); kitDress(opts.kit, pl); } if (pl && XK?.name === 'fallen') lootPlan(pl, (S.seed | 0) * 31 + (pl.floors?.[0]?.props?.length | 0)); const I = buildInterior(pl, { kit: opts.kit || null, day: o.day ?? S.day, shadows: true, stair: null });
  const W = makeWalk(I, PARTY_FIGURES.map((n) => charTex[n]), { blob, sheets: partySheets, day: o.day ?? S.day }); W.enter(); $('sky').hidden = true; IN = { I, W, h: pl.H, pl, zEff: 1.28, outAt: [world.lead.pos.x, world.lead.pos.y] }; keys.clear();
  makeComposer(I.scene); inTick(0, true); $('fade').style.opacity = 0; return IN; }
/** Where music is played in a building of an evening, if it is: most inns and taverns, every club and theater, and the party's own
 *  place when it draws a player (company.rooms' music). A roomy inn gets a low platform or a rug for its players. */
function musicHere(h, pl, v, hand) { if (!pl || !has3dFolk(FOLK) || S.alone || S.siege || XK?.name === 'fallen' || h.empty || lived.has(doorKey(h))) return null;
  const sd = [...doorKey(h)].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, (S.seed | 0) + 77), rn = rngOf(Math.imul(sd, 2654435761) >>> 0), r = rn(), pick = rn(), chance = rn(), own = h.owned ? company.rooms.get(doorKey(h)) : null;
  const late = v?.kind === 'club' || (v?.kind === 'gaming' && !!v.casino), show = late || (v?.kind === 'cinema' && !!v.live), drinks = h.owned ? own?.music === 'player' || own?.music === 'stage' : h.inn || h.ale || h.planner === 'courtinn' || !!v?.bar || (v?.kind === 'cafe' && chance < .35);
  if (h.owned ? !drinks : !show && !(drinks && chance < .75)) return null;
  const M = bandPlace(pl, { drinks: drinks || late, r, platform: !h.owned && !hand, most: own?.music === 'player' ? 1 : 4, style: MUSIC }); if (!M) return null;
  if (!h.owned) { const F = pl.floors.find((q) => q.f === 0), z = M.zone; F.props = F.props.filter((p) => !M.hides.includes(p)); if (z && M.kind === 'tavern' && !hand && z.w > 1) F.props.push(M.raised ? { type: 'stage', x: z.x, y: z.y, w: z.w, h: z.h, rot: 0 } : { type: 'rug', x: z.x, y: z.y, w: z.w, h: z.h, rot: 0, walk: 1 }); }
  return { ...M, style: MUSIC, pick, seed: sd, late }; }
function enterHouse(h, o = {}) {
  if (opts.sealed?.(doorKey(h))) { world.leftDoor = h; return null; }   // its maker keeps it shut until the story opens it
  if (h.shop && !sellsAt(h)) h.shop = false;
  const P = world.P, hh = (P.HH || []).find((q) => q.house === h.id) || null;
  const hand = o.cellar ? null : opts.roomsByHand?.(doorKey(h)), v = hand ? null : roomsAt(h) ?? venueAt(h), pl = hand ? planByHand(hand, h) : v?.planner ? planOf(v.planner, { seed: [...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, S.seed || 1) }) : v ? planVenue({ ...v, music: MUSIC, seed: [...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, S.seed || 1) }, opts.kit || null) : h.gen2 ? planOf(h.planner, { seed: S.seed, ...h.opt }) : h.church ? planChurch(h.ch, { seed: S.seed }) : h.guild ? planGuild(h.gh, { seed: S.seed, kind: window.GUILD_KIND }) : h.gate ? planGate(h.G, { seed: S.seed }) : h.works === 'mill' ? planMill(h.F, { seed: S.seed }) : h.works === 'smelter' ? planSmelter(h.F, { seed: S.seed }) : planInterior(h, { seed: S.seed, hh, grid: gridOf(P), kit: opts.kit || null });
  { const own = h.owned ? company.rooms.get(doorKey(h)) : null; if (own?.stations?.length && !hand) fitStations(pl, own.stations, opts.kit || null); }   // stations bought for this building
  { const held = !o.cellar && !h.owned && heldAt.get(doorKey(h)); if (pl && held?.length) fitHeld(pl, held, null); }   // what it holds captive (held.ts): a lab's specimens, a prisoner's cell
  if (pl && h.owned) applyWalls(pl, company.rooms.get(doorKey(h))?.layout?.walls);   // step 5: the inner walls built so far
  if (pl && h.owned) nameRooms(pl, company.rooms.get(doorKey(h))?.layout);   // build mode: the rooms' uses and names the player chose
  { const kept = h.owned && !hand ? company.rooms.get(doorKey(h))?.layout?.floors : null;   // build mode: the pieces as the player left them
    if (pl && kept?.length) restore(pl, kept); else if (pl && h.owned && !hand) styleBedrooms(pl, company.rooms.get(doorKey(h))?.sleepers);
    if (pl && h.owned) { applyWalls(pl, []); decorRooms(pl); } }   // members' own rooms, dressed to their taste (room-flair.js)
  if (pl && opts.kit && !v && !hand) { pl.roomNames = kitRoomNames(opts.kit, pl); kitDress(opts.kit, pl); }
  if (pl && !hand && XK?.name === 'fallen') lootPlan(pl, [...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, S.seed || 1));   // a fallen town's rooms are picked over
  if (pl && !hand) { pl.people = world.crowd?.peopleOf?.(h) ?? null; pl.seed ??= [...doorKey(h)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, S.seed || 1) >>> 1; }   // a dwarf's home has dwarven furniture (peoples-pieces.js)
  const music = !o.cellar ? musicHere(h, pl, v, hand) : null;
  // the doors inside: locked ones by what lies behind them, never in the party's own place or a place it lodges; a lock once
  // picked and a door left open stay so while the town is loaded
  const dk = doorKey(h), unlocked = DOOR_STATE.get(dk) ?? new Set(); DOOR_STATE.set(dk, unlocked);
  const I = buildInterior(pl, { kit: opts.kit || null, look: opts.townKit === 'korean' || opts.townKit === 'japanese' ? opts.townKit : XK?.name ?? null, day: S.day, shadows: true, stair: o.stair || window.STAIR || null, locks: !h.owned, unlocked, night: !S.day });
  const W = makeWalk(I, PARTY_FIGURES.map((n) => charTex[n]), { blob, sheets: partySheets, day: S.day, unlocked, lockSkill: () => opts.lockSkill?.() ?? 0, onDoor: (ev) => opts.onDoor?.({ ...ev, building: doorInfo(h) }) });
  if (!(o.cellar && W.enterCellar())) W.enter(); $('sky').hidden = true; IN = { I, W, h, pl, music, zEff: 1.28, outAt: [world.lead.pos.x, world.lead.pos.y] }; keys.clear(); fillRoom(); opts.onEnter?.(doorInfo(h));
  makeComposer(I.scene); inTick(0, true); $('fade').style.opacity = 0; return IN; }
// ---------- build mode, step 2 (owner 2027-01-02): move, turn and sell the pieces of a building the party owns ----------
let BM = null;
/** A piece's name in build mode: the setting's own word, else its plan label, else a plain one. */
const pieceLabel = (type) => kitPieceLabel(opts.kit || null, type) || PROP[type]?.label || FLAIR_LABELS[type] || plainPieceLabel(type);
const buildTell = () => opts.onBuild?.(BM ? buildState() : null);
function buildState() { const p = BM?.sel; return { on: !!BM, floor: IN?.W?.f ?? 0, floors: (IN?.pl?.floors || []).map((F) => F.f).sort((a, b) => a - b), selected: p ? { type: p.type, label: pieceLabel(p.type), w: p.w, h: p.h, flair: p.flair || null, broken: !!p.broken, made: p.made || null, tint: p.tint || null, fresh: !!p.fresh } : null, undo: BM?.undo.length ?? 0, redo: BM?.redo.length ?? 0, sold: BM?.sold.length ?? 0, bought: (BM?.bought || []).map((b) => ({ ...b })), mended: (BM?.mended || []).map((b) => ({ ...b })), yard: [...(BM?.yard || [])], yardStart: BM?.yardStart ? BM.yardStart.split(',').filter(Boolean) : [], why: BM?.why || null, room: buildRoomState(), holding: BM?.hold ? { type: BM.hold.type, label: pieceLabel(BM.hold.type), quality: BM.hold.quality || null, move: !!BM.hold.move } : null, ghostWhy: BM?.hold ? BM.ghostWhy || null : null, selAt: BM?.sel && !BM.hold ? (BM.selAt = buildSelAt()) : null }; }
function buildRoomState() { const r = IN && buildRoom(); return r ? { key: `${IN.W.f ?? 0}:${r.id}`, name: r.label || r.name || ROOM[r.t]?.name || r.t, paint: r.paint || null, floor: r.floor || null, wall: r.wall || null, floorTint: r.floorTint || null, cells: (r.x1 - r.x0 + 1) * (r.y1 - r.y0 + 1), wants: roomWants(floorNow(), r), use: roomUse(r), f: IN.W.f ?? 0, id: r.id, split: splitAt(r), joins: joinable(floorNow(), r).map((o) => ({ id: o.id, name: o.label || o.name || ROOM[o.t]?.name || o.t })) } : null; }
/** The room being worked on: the picked piece's, else the one the party stands in. */
function buildRoom() { const F = floorNow(); if (!F) return null; if (BM?.sel) return (F.rooms || []).find((q) => q.id === BM.sel.room) || null;
  // the room last clicked on this floor (a click on bare floor picks its room), else the one the party stands in
  if (BM?.room && BM.room.f === (IN.W.f ?? 0)) { const r = (F.rooms || []).find((q) => q.id === BM.room.id); if (r) return r; } const at = IN.W.lead.pos; return roomOf(F, Math.floor(at.x), Math.floor(IN.I.Di - at.y)); }
/** The interior drawn again from its plan, the party where it stood, nobody else in it while building. */
function rebuildInside(people = false) { if (!IN) return; const { h, pl } = IN; decorRooms(pl); const f = IN.W.f, at = IN.W.lead.pos.clone();
  for (const C of [...(IN.guests || [])]) dropGuest(IN, C); for (const C of [...(IN.staff || [])]) dropStaff(C); IN.folk?.dispose(); IN.folk = null; IN.W.dispose();
  const dk = doorKey(h), unlocked = DOOR_STATE.get(dk) ?? new Set();
  const I = buildInterior(pl, { kit: opts.kit || null, day: S.day, shadows: true, stair: window.STAIR || null, locks: !h.owned, unlocked, night: !S.day });
  const W = makeWalk(I, PARTY_FIGURES.map((n) => charTex[n]), { blob, sheets: partySheets, day: S.day, unlocked, lockSkill: () => opts.lockSkill?.() ?? 0, onDoor: (ev) => opts.onDoor?.({ ...ev, building: doorInfo(h) }) });
  W.enter(); W.placeAt?.(f, [Math.floor(at.x), Math.floor(I.Di - at.y)]); for (const C of W.party) { C.pos.copy(at); C.last?.copy?.(at); }
  IN = { ...IN, I, W, guests: [], staff: [] }; if (people) fillRoom(); makeComposer(I.scene); inTick(0, true); buildMark(); if (BM?.ghost) I.scene.add(BM.ghost); }
/** A pale frame on the floor around the room being worked on, so the player sees which room paint and the room card
 *  are about (playtest 2027-01-02). */
const ROOM_EDGE = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: .9, depthWrite: false, depthTest: false });
function buildRoomMark() { if (BM?.roomMark) { BM.roomMark.parent?.remove(BM.roomMark); BM.roomMark.traverse((o) => o.geometry?.dispose()); BM.roomMark = null; } const r = BM && IN && buildRoom(); if (!r) return;
  const g = new THREE.Group(), W = r.x1 - r.x0 + 1, D = r.y1 - r.y0 + 1, cx = r.x0 + W / 2, cz = IN.I.Di - r.y0 - D / 2, t = .07;
  for (const [w, d, x, z] of [[W, t, cx, cz - D / 2 + t / 2], [W, t, cx, cz + D / 2 - t / 2], [t, D, cx - W / 2 + t / 2, cz], [t, D, cx + W / 2 - t / 2, cz]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .02, d), ROOM_EDGE); m.position.set(x, .05, z); m.renderOrder = 8; g.add(m); }
  IN.I.scene.add(g); BM.roomMark = g; }
function buildMark() { buildRoomMark(); if (BM?.mark) { BM.mark.parent?.remove(BM.mark); BM.mark.geometry.dispose(); BM.mark = null; } const p = BM?.sel; if (!p || !IN) return;
  const m = new THREE.Mesh(new THREE.BoxGeometry(p.w - .06, .04, p.h - .06), new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: .45, depthWrite: false }));
  m.position.set(p.x + p.w / 2, .03, IN.I.Di - p.y - p.h / 2); m.renderOrder = 9; IN.I.scene.add(m); BM.mark = m; }
const buildRoomsNow = () => IN.pl.floors.flatMap((F) => (F.rooms || []).map((r) => [`${F.f}:${r.id}`, r.paint || null, r.floor || null, r.wall || null, r.floorTint || null]));
const buildRoomsSet = (list) => { for (const [k, paint, floor, wall, floorTint] of list || []) { const [f, id] = k.split(':').map(Number), r = IN.pl.floors.find((F) => F.f === f)?.rooms?.find((q) => q.id === id); if (r) Object.assign(r, { paint, floor, wall: wall ?? null, floorTint: floorTint ?? null }); } };
const floorNow = () => IN.pl.floors.find((F) => F.f === (IN.W.f ?? 0));
function buildDo(fn) { const before = snapshot(IN.pl), counts = { sold: BM.sold.length, bought: BM.bought.length, mended: BM.mended.length, rooms: buildRoomsNow() }, why = fn(); if (why) { BM.why = why; buildTell(); return false; } BM.undo.push({ snap: before, ...counts }); BM.redo = []; BM.why = null; rebuildInside(); buildTell(); return true; }
// Sims-like build mode (owner 2027-01-02): a click picks a piece (or clears the pick on bare floor); a piece from the
// catalogue, or a placed one being moved, is held under the pointer as a green or red ghost and set down with a click.
function buildClick(x, y) { const F = floorNow(); if (!F) return; if (BM.hold) { ghostAt(x, y); holdPlace(); return; }
  BM.sel = pieceAt(F, x, y) || null; const r = roomOf(F, x, y); if (r) BM.room = { f: IN.W.f ?? 0, id: r.id }; BM.why = null; buildMark(); buildTell(); }
const GHOST = { ok: new THREE.MeshBasicMaterial({ color: 0x62d07e, transparent: true, opacity: .5, depthWrite: false }), no: new THREE.MeshBasicMaterial({ color: 0xe8604c, transparent: true, opacity: .5, depthWrite: false }) };
/** The held piece's sides as it is turned now. */
function holdDims() { const H = BM.hold; if (H.move) return (H.rot - H.rot0) % 2 ? [H.move.h, H.move.w] : [H.move.w, H.move.h]; const c = buildingCataloguePiece(H.type); return H.rot % 2 ? [c.h, c.w] : [c.w, c.h]; }
function ghostDrop() { if (!BM?.ghost) return; BM.ghost.parent?.remove(BM.ghost); BM.ghost.userData.plate?.geometry.dispose(); BM.ghost = null; }
function ghostMake() { ghostDrop(); const H = BM.hold, [w, h] = holdDims(), g = new THREE.Group(), fw = H.rot % 2 ? h : w, fd = H.rot % 2 ? w : h;
  let m = null; try { m = furniturePiece(opts.kit || null, H.type, fw, fd); } catch { m = null; }
  if (m) { m.traverse((o) => { if (o.isMesh) { o.material = GHOST.ok; o.castShadow = false; o.receiveShadow = false; o.renderOrder = 10; } }); m.rotation.y = [0, Math.PI / 2, Math.PI, -Math.PI / 2][H.rot % 4]; g.add(m); }
  const plate = new THREE.Mesh(new THREE.BoxGeometry(w - .06, .04, h - .06), GHOST.ok); plate.position.y = .03; plate.renderOrder = 10; g.add(plate); g.userData.plate = plate; g.visible = false;
  BM.ghost = g; IN?.I.scene.add(g); }
/** The held piece shown over a cell: green where it can stand, red (and why) where it can't. */
function ghostAt(cx, cy) { const F = floorNow(), H = BM?.hold; if (!H || !F) return; const same = BM.hover && BM.hover[0] === cx && BM.hover[1] === cy; BM.hover = [cx, cy];
  const [w, h] = holdDims(), sp = spotFor(F, H.move || newPiece(H.type), cx, cy, w, h); if (!BM.ghost) ghostMake();
  BM.ghost.position.set(sp.x + w / 2, 0, IN.I.Di - sp.y - h / 2); BM.ghost.visible = true; const mt = sp.why ? GHOST.no : GHOST.ok; BM.ghost.traverse((o) => { if (o.isMesh) o.material = mt; });
  if (!same || BM.ghostWhy !== sp.why) { BM.ghostWhy = sp.why; buildTell(); } }
/** Sets the held piece down where the ghost is. A new piece stays in hand for the next one; a moved piece is let go. */
function holdPlace() { const H = BM?.hold, F = floorNow(); if (!H || !F || !BM.hover) return false; const [cx, cy] = BM.hover, [w, h] = holdDims();
  if (H.move) { const p = H.move, ok = buildDo(() => { const sp = spotFor(F, p, cx, cy, w, h); if (sp.why) return sp.why; const room = roomOf(F, sp.x, sp.y); Object.assign(p, { x: sp.x, y: sp.y, w, h, rot: H.rot % 4, room: room ? room.id : p.room }); return null; });
    if (ok) { BM.hold = null; ghostDrop(); BM.sel = p; buildMark(); buildTell(); } return ok; }
  const ok = buildDo(() => { const sp = spotFor(F, newPiece(H.type), cx, cy, w, h); if (sp.why) return sp.why; const room = roomOf(F, sp.x, sp.y);
    F.props.push(newPiece(H.type, { room: room?.id, x: sp.x, y: sp.y, w, h, rot: H.rot % 4, fresh: 1, ...(H.quality && H.quality !== 'plain' ? { made: H.quality } : {}) })); BM.bought.push({ type: H.type, quality: H.quality || 'plain' }); return null; });
  BM.hover = null; ghostAt(cx, cy); return ok; }
function holdStop() { if (!BM?.hold) return false; BM.hold = null; BM.hover = null; ghostDrop(); buildTell(); return true; }
/** Where the picked piece is on screen, for the buttons that float over it. */
function buildSelAt() { const p = BM?.sel; if (!p || !IN) return null; const v = new THREE.Vector3(p.x + p.w / 2, 1.2, IN.I.Di - p.y - p.h / 2).project(cam); return { x: Math.round((v.x + 1) / 2 * hostW()), y: Math.round((1 - v.y) / 2 * hostH()) }; }
const buildCellOf = (e) => { const rc = renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1), cam);
  const hit = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit) ? [Math.floor(hit.x), Math.floor(IN.I.Di - hit.z)] : null; };
// a press on a piece and a drag away from it picks the piece up and carries it; letting go sets it down
// build mode's camera (playtest 2027-01-02: it couldn't zoom or pan): the wheel zooms, a right or middle drag slides the view
on(renderer.domElement, 'pointermove', (e) => { const P = BM?.panDrag; if (!IN || !P) return; const dx = e.clientX - P.x, dy = e.clientY - P.y; if (!P.moved && Math.hypot(dx, dy) < 5) return; P.moved = true; P.x = e.clientX; P.y = e.clientY;
  const k = .018 * IN.zEff; BM.pan = (BM.pan || new THREE.Vector3()).add(new THREE.Vector3(-dx * k, 0, -dy * k)); BM.pan.x = Math.max(-14, Math.min(14, BM.pan.x)); BM.pan.z = Math.max(-14, Math.min(14, BM.pan.z)); });
on(window, 'pointerup', () => { if (BM?.panDrag) setTimeout(() => { if (BM) BM.panDrag = null; }, 0); });
on(renderer.domElement, 'pointermove', (e) => { if (!IN || !BM || BM.panDrag) return; const c = buildCellOf(e); if (!c) return;
  const d = BM.down; if (d && !BM.hold && d.piece && (c[0] !== d.x || c[1] !== d.y) && Math.hypot(e.clientX - d.px, e.clientY - d.py) > 6 && buildingPieceMovable(d.piece.type)) { BM.sel = d.piece; buildMark(); api.build.lift(); }
  if (BM.hold) ghostAt(c[0], c[1]); });
on(renderer.domElement, 'pointerup', (e) => { if (!IN || !BM) return; const d = BM.down; BM.down = null; if (!d || e.button) return; const c = buildCellOf(e); if (c) buildClick(c[0], c[1]); });
on(renderer.domElement, 'pointerleave', () => { if (BM?.ghost) BM.ghost.visible = false; });
on(renderer.domElement, 'contextmenu', (e) => { if (BM) { e.preventDefault(); if (!BM.panDrag?.moved) holdStop(); } });
function buildKey(e) { if (e.code === 'KeyR') return api.build.turn(), true; if (e.code === 'Delete' || e.code === 'Backspace') return api.build.sell(), true; if (e.code === 'Escape') { if (holdStop()) return true; BM.sel = null; buildMark(); buildTell(); return true; }
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') return (e.shiftKey ? api.build.redo() : api.build.undo()), true; if ((e.ctrlKey || e.metaKey) && e.code === 'KeyY') return api.build.redo(), true; return false; }
function leaveHouse() { if (BM) { restore(IN.pl, BM.start); ghostDrop(); BM = null; buildTell(); }   // walking out drops unsaved building
  const { h, W } = IN, fromCellar = W.f === -1 && h.cellarAt; for (const C of [...(IN.guests || [])]) dropGuest(IN, C); for (const C of [...(IN.staff || [])]) dropStaff(C); IN.folk?.dispose(); W.dispose(); IN = null; keys.clear();
  // back on the street just outside the door (or up the cellar steps beside the flaps), facing away from it
  const L = world.lead, [ix, iy] = inward(h), ax = -ix, ay = -iy, n = 1, o = fromCellar ? h.cellarAt : h.door, od = fromCellar ? .4 : .35;
  L.pos.set(o[0] + ax / n * od, o[1] + ay / n * od); L.queue = []; world.trail = []; setBeside(ax / n * .3, ay / n * .3);
  // what stands before the door (a stall, a planter) doesn't hold them there
  if (world.hits(L.pos.x, L.pos.y)) { const c = world.nearFree(Math.floor(L.pos.x), Math.floor(L.pos.y)); L.pos.set(c[0] + .5, c[1] + .5); world.party.slice(1).forEach((C) => C.pos.copy(L.pos)); }
  world.leftDoor = h; makeComposer(MS); tick(0, true);
  $('fade').style.opacity = 0;   // walking out faded the room to black, and the street stayed under it (Sonnet wuxia playtest, 2026-12-23)
  opts.onExit?.(); }
function inTick(dt, force) { const { W } = IN; if (GIG) { keys.clear(); if (W.lead) W.lead.queue = []; } let vx = 0, vy = 0; for (const k of keys) { vx += DIRS[k][0]; vy += DIRS[k][1]; }
  if (Math.abs(((S.hour - (IN.hour ?? S.hour) + 36) % 24) - 12) > .75 && world.crowd?.inside) { world.crowd.settle(S.hour); fillRoom(); }
  W.tick(dt, [vx, vy]); takeChairs(W, dt); tickGuests(IN, W, dt); tickHeld(dt); tickStaff(dt); hearMusic(dt); IN.folk?.tick(dt, W.party.map((C) => C.pos)); $('fade').style.opacity = W.fade;
  if (W.prompt) showPrompt([['stairsUp', null, 'KeyW'], ['stairsDown', null, 'KeyS']]); else if (W.hint) showPrompt([W.hint.door ? [W.picking ? 'doorPicking' : W.hint.door.locked ? 'doorLocked' : W.hint.door.open ? 'doorShut' : 'doorOpen', W.hint.door.room, W.picking ? null : 'KeyE'] : ['hatch', null, 'KeyE']]); else if (W.picking) showPrompt([['doorPicking', W.picking.D.room, null]]); else if (talkTurn()) promptTalk(talkIndoors());
  const [rn, ln] = W.roomName(), key = rn + ln; if (key !== IN.lastRoom) { IN.lastRoom = key; $('where').innerHTML = `${rn || '…'}<small>${ln}</small>`; }
  if (IN.panOn) cam.position.sub(IN.panOn);
  cam.position.lerp(W.camGoal(IN.zEff), force ? 1 : Math.min(1, dt * 5)); W.lookAt(cam, IN.zEff);
  { const want = BM?.pan; IN.panOn = want ? (IN.panOn || new THREE.Vector3()).lerp(want, Math.min(1, dt * 8)) : null; if (IN.panOn) cam.position.add(IN.panOn); }   // build mode's slid view
  if (BM?.sel && !BM.hold) { const a = buildSelAt(); if (a && (!BM.selAt || Math.abs(a.x - BM.selAt.x) + Math.abs(a.y - BM.selAt.y) > 3)) buildTell(); }
  if (W.exited) leaveHouse(); }
const __in = { PLANNERS, planKeep, planGuild, inward, enterHouse, enterPlan, flapNear, talkNear, talkIndoors, fillRoom, get IN() { return IN; }, leaveHouse, doorNear, inTick }; const __walk = { Raycaster: THREE.Raycaster, get worlds() { return worlds; }, get gtao() { return gtao; }, get composer() { return composer; }, renderer, U, step: (n, dt = .05) => { for (let i = 0; i < n; i++) { clock += dt; tick(dt); } composer.render(); }, stepNR: (n, dt = .05) => { for (let i = 0; i < n; i++) { clock += dt; tick(dt); } }, get world() { return world; }, get cam() { return cam; }, keys, S, load };
setWeather(S.weather || 'clear');

Object.assign(S, opts.spec || {}, { hour: opts.hour ?? S.hour, dayNo: opts.day ?? 0, season: opts.season || S.season, feast: !!opts.feast, statue: !!opts.statue, siege: !!opts.siege, alone: !!opts.alone, below: opts.below || null, hq: opts.hq ?? S.hq });
S.day = !DERELICT && S.hour >= 6 && S.hour < 20; S.gen = 2; S.place = 'town'; S.rank = Math.min(2, +S.rank || 0); if (opts.tcell != null) S.tcell = opts.tcell;
setWeather(opts.weather || 'clear', opts.exotic);
await readPieces();
if (opts.zoom) S.zoom = opts.zoom;
load(opts.arriveAt || null);
if (opts.kit) preloadGLB(kitModels(opts.kit));   // the setting's furniture, fetched behind the standing town for when a door is opened
const api = {
  S, __in, __walk, get world() { return world; }, get inside() { return IN; },
  setHour(h, day) { if (day != null) S.dayNo = day; if (!world || IN) { S.hour = h; return; } const d = !DERELICT && h >= 6 && h < 20; S.hour = h; if (d !== S.day) turnDay(); },
  // A feast day begins or ends: the square is decked, or cleared again. A statue to the party goes up in it.
  setFeast(on, statue) { if (!!on !== S.feast || !!statue !== S.statue) { S.feast = !!on; S.statue = !!statue; if (world && !IN) load(world.lead.cell); } },
  setSiege(on) { S.siege = !!on; },
  setSeason(s) { if (s && s !== S.season && world) { S.season = s; load(world.lead.cell); } },
  setWeather(w, exotic) { setWeather(w || 'clear', exotic); },
  setHq(v) { S.hq = !!v; if (gtao) gtao.enabled = S.hq; tilts.forEach((p) => (p.enabled = S.hq)); },
  pause(v) { paused = !!v; keys.clear(); },
  perform,
  /** The town's streets, for the tunnels under it. */
  streets() { return streetsBelow(townOf(g2spec())); },
  /** The party's walk sheets, one per member (null: the plain figure). A room takes them at the next door. */
  setPartySheets(sheets) { partySheets = sheets ?? null; if (world?.figures) for (const W of new Set([world, ...worlds.values()])) dressParty(W); },
  /** Those the story has before the party just now: [{ name, sheet }], and the turn that told of them. */
  setGuests,
  /** Which doors lead into venues the story names: door key -> the building's words. */
  /** A dead city's walled compounds, in town cells: each survivor group's, for giving the world's buildings of its people a lot inside. */
  /** In a city drawn a map at a time: which map (gx, gy) each group's walls stand on, the same rule as the scene's, and the map's size in cells. */
  /** The houses where a survivor group holds a prisoner: a guard of theirs stands at each door. Maps already drawn are drawn again. */
  setHeld(list) { const next = new Map((list || []).map((h) => [h.key, { by: h.by, who: h.who }])); if (JSON.stringify([...next]) === JSON.stringify([...heldDoors])) return; heldDoors = next; let again = false; for (const W of new Set([world, ...worlds.values()])) if (W?.hold) { W.day = null; again = true; } if (again) scheduleRing(); },
  holdMaps() { if (!(opts.crews?.length) || !(+S.cpop)) return null; const T0 = townNow(), kx = T0.core % T0.W, ky = (T0.core / T0.W) | 0, near = []; for (let y = ky - 1; y <= ky + 1; y++) for (let x = kx - 1; x <= kx + 1; x++) if (x >= 0 && y >= 0 && x < T0.W && y < T0.H) near.push([x, y]);
    const CR = opts.crews.slice().sort((a, b) => b.size - a.size), tr = CR.findIndex((c) => c.temper === 'friendly' || c.temper === 'wary'); if (tr > 0) CR.unshift(CR.splice(tr, 1)[0]);
    const out = {}; CR.forEach((c, i) => { if (i === 0) { out[c.name] = [kx, ky, MW, MH]; return; } let h = 2166136261; for (const ch of c.name) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; const [x, y] = near[h % near.length]; out[c.name] = [x, y, MW, MH]; }); return out; },
  holds() { const out = []; for (const W of new Set([world, ...worlds.values()])) for (const c of W?.hold?.comps || []) if (!c.drifters) out.push({ name: c.name, cx: c.cx + (W.gx | 0) * MW, cy: c.cy + (W.gy | 0) * MH, r: c.r, empty: !!c.empty }); return world?.hold ? out : null; },
  setVenues(m) { readVenues(m); for (const W of new Set([world, ...worlds.values()])) if (W?.root) dressVenues(W); },
  /** What the party's company has here: { rooms: door key -> { kind, stations }, pieces: 'cart' | 'stall' | 'field' each }. */
  /** Build mode in the owned building the party is in: start, turn or sell the picked piece, undo and redo, and stop
   *  (save: what to keep and what was sold; otherwise everything goes back as it was). */
  build: {
    start() { if (!IN?.h?.owned || BM) return false; BM = { start: snapshot(IN.pl), startRooms: buildRoomsNow(), undo: [], redo: [], sold: [], bought: [], mended: [], yard: [...(company.rooms.get(doorKey(IN.h))?.layout?.yard || [])], sel: null, why: null }; BM.yardStart = BM.yard.join(); rebuildInside(); buildTell(); return true; },
    /** Yards: adds a piece to the yard outside (laid out by the door once saved) or takes one away; paid at saving. */
    yardAdd(type) { if (!BM || BM.yard.length >= 8) return false; BM.yard.push(type); buildTell(); return true; },
    yardDrop(i) { if (!BM || !(i >= 0 && i < BM.yard.length)) return false; BM.yard.splice(i, 1); buildTell(); return true; },
    /** Mends the picked broken piece (damage and loss): paid for at saving, a quarter of its price new. */
    mend() { const sel = BM?.sel; if (!sel?.broken) return false; return buildDo(() => { delete sel.broken; BM.mended.push({ type: sel.type, w: sel.w, h: sel.h, ...(sel.made ? { made: sel.made } : {}) }); return null; }); },
    turn() { if (BM?.hold) { BM.hold.rot += 1; ghostMake(); const at = BM.hover; BM.hover = null; if (at) ghostAt(at[0], at[1]); buildTell(); return true; } const F = BM?.sel && floorNow(); if (!F) return false; const sel = BM.sel; return buildDo(() => movePiece(F, sel, 0, 0, true)); },
    sell() { const F = BM?.sel && floorNow(); if (!F) return false; const sel = BM.sel; const ok = buildDo(() => { const why = sellPiece(F, sel); if (why) return why; const i = sel.fresh ? BM.bought.findIndex((b) => b.type === sel.type && b.quality === (sel.made || 'plain')) : -1; if (i >= 0) BM.bought.splice(i, 1); else BM.sold.push({ type: sel.type, w: sel.w, h: sel.h, ...(sel.flair ? { flair: sel.flair } : {}), ...(sel.broken ? { broken: true } : {}) }); return null; }); if (ok) { BM.sel = null; buildMark(); buildTell(); } return ok; },
    undo() { const u = BM?.undo.pop(); if (!u) return false; BM.redo.push({ snap: snapshot(IN.pl), sold: BM.sold.slice(), bought: BM.bought.slice(), mended: BM.mended.slice(), rooms: buildRoomsNow() }); restore(IN.pl, u.snap); BM.sold = BM.sold.slice(0, u.sold); BM.bought = BM.bought.slice(0, u.bought); BM.mended = BM.mended.slice(0, u.mended ?? BM.mended.length); buildRoomsSet(u.rooms); BM.sel = null; rebuildInside(); buildTell(); return true; },
    redo() { const r = BM?.redo.pop(); if (!r) return false; BM.undo.push({ snap: snapshot(IN.pl), sold: BM.sold.length, bought: BM.bought.length, mended: BM.mended.length, rooms: buildRoomsNow() }); restore(IN.pl, r.snap); BM.sold = r.sold; BM.bought = r.bought; BM.mended = r.mended || []; buildRoomsSet(r.rooms); BM.sel = null; rebuildInside(); buildTell(); return true; },
    stop(save) { if (!BM) return null; const out = save ? api.build.draft() : null;
      if (!save) { restore(IN.pl, BM.start); buildRoomsSet(BM.startRooms); } BM.mark?.parent?.remove(BM.mark); BM.roomMark?.parent?.remove(BM.roomMark); ghostDrop(); BM = null; IN.zEff = 1.28; rebuildInside(true); buildTell(); return out; },
    /** What saving now would send, with build mode left open (the panel sends it and closes only once the company took it). */
    /** Takes the view to the floor above or below (dir 1 or -1), the party standing in a free spot there (playtest
     *  2027-01-02: bedrooms upstairs couldn't be reached in build mode). */
    goFloor(dir) { if (!BM || !IN) return false; const to = IN.pl.floors.find((F) => F.f === (IN.W.f ?? 0) + dir); if (!to) { BM.why = 'nofloor'; buildTell(); return false; }
      let at = null; for (const r of to.rooms || []) { for (let y = r.y0; y <= r.y1 && !at; y++) for (let x = r.x0; x <= r.x1 && !at; x++) if (!pieceAt(to, x, y)) at = [x, y]; if (at) break; }
      if (!at) return false; ghostDrop(); BM.hold = null; BM.sel = null; BM.room = null; BM.pan = null; IN.W.placeAt?.(to.f, at); for (const C of IN.W.party) C.pos.copy(IN.W.lead.pos); rebuildInside(); buildTell(); return true; },
    /** The pieces sold since build mode opened (refunded at half their worth when saving). */
    soldPieces: () => (BM ? BM.sold.slice() : []),
    draft() { if (!BM) return null; return { floors: snapshot(IN.pl), sold: BM.sold, bought: BM.bought, mended: BM.mended, ...(BM.yard.join() !== BM.yardStart ? { yard: BM.yard } : {}), rooms: api.build.roomChanges() }; },
    /** What the rooms' new paint, walls and floors will cost at saving, at a day's food of `everyday` (as the company prices it). */
    roomCost(everyday) { if (!BM || !everyday) return 0; const was = new Map(BM.startRooms.map(([k, p, f, wl, ft]) => [k, { paint: p ?? null, floor: f ?? null, wall: wl ?? null, floorTint: ft ?? null }]));
      return api.build.roomChanges().reduce((n, r) => n + buildingRoomChangePrice(was.get(r.room), r, everyday), 0); },
    /** The rooms whose paint, wall finish, floor or floor color changed since build mode opened (each paid at saving). */
    roomChanges() { if (!BM) return []; const was = new Map(BM.startRooms.map(([k, p, f, wl, ft]) => [k, [p, f, wl ?? null, ft ?? null]])); return IN.pl.floors.flatMap((F) => (F.rooms || []).flatMap((r) => { const k = `${F.f}:${r.id}`, [p, f, wl, ft] = was.get(k) || [null, null, null, null]; return (r.paint || null) !== p || (r.floor || null) !== f || (r.wall || null) !== wl || (r.floorTint || null) !== ft ? [{ room: k, cells: (r.x1 - r.x0 + 1) * (r.y1 - r.y0 + 1), paint: r.paint || null, floor: r.floor || null, wall: r.wall || null, floorTint: r.floorTint || null }] : []; })); },
    /** Buys a piece (plain, fine or masterwork) into the room being worked on, where it first fits; it's paid for at saving. */
    buy(type, quality = 'plain') { const F = BM && floorNow(), r = F && buildRoom(); if (!r) return false; let made = null;
      const ok = buildDo(() => { const got = placeNew(F, r, type, { fresh: 1, ...(quality !== 'plain' ? { made: quality } : {}) }); if (got.why) return got.why; made = got.piece; BM.bought.push({ type, quality }); return null; });
      if (ok && made) { BM.sel = made; buildMark(); buildTell(); } return ok; },
    /** Buys what the room being worked on still needs for its use, plain, each where it first fits. */
    furnish() { const F = BM && floorNow(), r = F && buildRoom(); if (!r) return false; const wants = roomWants(F, r); if (!wants.length) { BM.why = 'furnished'; buildTell(); return false; }
      return buildDo(() => { let any = false; for (const type of wants) { const got = placeNew(F, r, type, { fresh: 1 }); if (!got.why) { BM.bought.push({ type, quality: 'plain' }); any = true; } } return any ? null : 'full'; }); },
    /** The room's wall paint and floor (null takes it away); paid for at saving. */
    paint(paint) { const r = BM && buildRoom(); if (!r) return false; return buildDo(() => { r.paint = paint || null; return null; }); },
    floor(floor) { const r = BM && buildRoom(); if (!r) return false; return buildDo(() => { r.floor = floor || null; return null; }); },
    /** The room's wall finish (plaster, wallpaper, panelling, brick, tiles; null: as built), in the paint's colour. */
    wall(finish) { const r = BM && buildRoom(); if (!r) return false; return buildDo(() => { r.wall = finish || null; return null; }); },
    /** The floor's colour ("#rrggbb"; null: its own). */
    floorTint(hex) { const r = BM && buildRoom(); if (!r) return false; return buildDo(() => { r.floorTint = hex || null; return null; }); },
    /** The selected piece's colour ("#rrggbb"; null: its own). Free, like moving it. */
    tint(channel, hex) { const sel = BM?.sel; if (!sel || !CHANNELS.includes(channel)) return false;
      return buildDo(() => { const was = typeof sel.tint === 'string' ? { frame: sel.tint, fabric: sel.tint, fabric2: sel.tint } : { ...(sel.tint || {}) }; if (hex) was[channel] = hex; else delete was[channel]; if (Object.keys(was).length) sel.tint = was; else delete sel.tint; return null; }); },
    /** The colour channels a catalogue or placed piece has parts in (frame, fabric, trim). */
    channels(type) { if (CHAN.has(type)) return CHAN.get(type); let m = null; try { const c = buildingCataloguePiece(type); m = furniturePiece(opts.kit || null, type, c?.w || 1, c?.h || 1); } catch { m = null; } const out = m ? channelsIn(m) : []; CHAN.set(type, out); return out; },
    label: (type) => pieceLabel(type),
    /** Carries the picked piece up or down the stairs (dir 1 or -1): to the same spot on that floor, else where it first
     *  fits in the room above or below, else anywhere on that floor. */
    carry(dir) { const from = BM?.sel && floorNow(); if (!from) return false; const to = IN.pl.floors.find((F) => F.f === (IN.W.f ?? 0) + dir); if (!to) { BM.why = 'nofloor'; buildTell(); return false; }
      const sel = BM.sel, ok = buildDo(() => { const p = { ...sel }, spots = [[sel.x, sel.y], ...(to.rooms || []).flatMap((r) => { const o = []; for (let y = r.y1; y >= r.y0; y--) for (let x = r.x0; x <= r.x1; x++) o.push([x, y]); return o; })];
        const at = spots.find(([x, y]) => !whyNotPiece(to, p, x, y)); if (!at) return 'full'; from.props = from.props.filter((q) => q !== sel); Object.assign(p, { x: at[0], y: at[1], room: roomOf(to, at[0], at[1])?.id }); to.props.push(p); return null; });
      if (ok) { BM.sel = null; buildMark(); buildTell(); } return ok; },
    /** A press on a floor cell, as a click does it (for tests and the dev chat). */
    pick(x, y) { if (!BM) return false; buildClick(x, y); return true; },
    /** Takes a catalogue piece in hand (plain, fine or masterwork): it follows the pointer until set down or let go. */
    hold(type, quality = 'plain') { if (!BM || !buildingCataloguePiece(type)) return false; BM.sel = null; buildMark(); BM.hold = { type, quality, rot: 0 }; BM.hover = null; ghostMake(); buildTell(); return true; },
    /** Picks the selected piece up to move it. */
    lift() { const p = BM?.sel; if (!p) return false; if (!buildingPieceMovable(p.type)) { BM.why = 'fixed'; buildTell(); return false; } BM.hold = { type: p.type, move: p, rot: p.rot || 0, rot0: p.rot || 0 }; BM.hover = null; ghostMake(); buildTell(); return true; },
    /** Lets go of the held piece. */
    drop: () => holdStop(),
    /** Moves the held piece's ghost over a cell, as the pointer does (for tests and the dev chat). */
    hover(x, y) { if (!BM?.hold) return false; ghostAt(x, y); return true; },
    /** Small pictures of catalogue pieces in this setting's furniture, as data URLs, for the catalogue cards. */
    /** A small picture of a wall finish or floor in a color, for the Paint cards. */
    picture(kind, hex) { return surfacePicture(kind, hex ?? null); },
    thumbs(types, size = 96) { const out = {}; let r = null; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch { return out; }
      r.setSize(size, size, false); r.outputColorSpace = renderer.outputColorSpace; r.toneMapping = renderer.toneMapping; r.toneMappingExposure = renderer.toneMappingExposure;
      const sc = new THREE.Scene(), sun = new THREE.DirectionalLight(0xfff2dc, 2.4); sc.add(new THREE.HemisphereLight(0xfff8ee, 0x6a5a48, 1.6)); sun.position.set(2, 5, 4); sc.add(sun);
      const cm = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 100);
      for (const type of types) { const c = buildingCataloguePiece(type); if (!c) continue; let m = null; try { m = furniturePiece(opts.kit || null, type, c.w, c.h); } catch { m = null; } if (!m) continue;
        sc.add(m); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), ctr = b.getCenter(new THREE.Vector3()), R = b.getSize(new THREE.Vector3()).length() * .5 + .02;
        Object.assign(cm, { left: -R, right: R, top: R, bottom: -R }); cm.updateProjectionMatrix(); cm.position.set(ctr.x + R * 1.6, ctr.y + R * 1.9, ctr.z + R * 2.6); cm.lookAt(ctr);
        r.render(sc, cm); out[type] = r.domElement.toDataURL('image/png'); sc.remove(m); }
      r.dispose(); r.forceContextLoss(); return out; },
    state: () => (BM ? buildState() : null),
  },
  /** The rooms of the owned building the party is in, floor by floor, for the Rooms list; null anywhere else. */
  roomsHere() { if (!IN?.h?.owned || !IN.pl) return null; const names = IN.pl.roomNames || {};
    return { key: doorKey(IN.h), floors: IN.pl.floors.map((F) => ({ f: F.f, rooms: (F.rooms || []).filter((r) => r.t !== 'passage' && r.t !== 'lobby' && r.t !== 'yard').map((r) => ({ key: `${F.f}:${r.id}`, kind: r.t, name: String(names[r.t] || ROOM[r.t]?.name || r.name || r.t), label: r.label || null, use: r.use || null, pieces: (F.props || []).filter((q) => q.room === r.id && !/^room(?:paint|floor)$/.test(q.type)).map((q) => q.type) })) })) }; },
  setCompany(c) { readCompany(c); if (IN?.h?.owned && IN.pl) nameRooms(IN.pl, company.rooms.get(doorKey(IN.h))?.layout); for (const W of new Set([world, ...worlds.values()])) if (W?.root) { dressVenues(W); dressCompany(W); } },
  /** The pieces a maker put down, drawn anew. */
  setPieces(list) { pieces = [...(list || [])]; const draw = () => { for (const W of new Set([world, ...worlds.values()])) if (W?.root) dressPieces(W); }; draw(); void readPieces().then((more) => { if (more && !disposed) draw(); }); },
  /** For a maker (opts.editor): the building framed (its door key), and names over buildings ([{ key, name }]). */
  setPicked(key) { edKey = key || null; },
  setNames(list) { for (const n of edNames) n.el.remove(); edNames = (list || []).map(({ key, name, at }) => { const el = document.createElement('div'); el.dataset.h2 = 'name'; el.textContent = name; el.style.cssText = 'position:absolute;transform:translate(-50%,-100%);pointer-events:none;padding:1px 6px;border-radius:4px;background:rgba(20,16,12,.78);color:#ffe9b8;font-size:12px;white-space:nowrap'; if (at) { el.style.background = '#ffd75a'; el.style.color = '#1d1a17'; el.style.fontWeight = '700'; } host.append(el); return { key, at, el }; }); },
  /** The camera over a building (its door key) or a town-wide spot. False when the town has none there. */
  lookAt(to, y) { const b = typeof to === 'string' ? boundsOf(to) : { x: to, y, w: 0, d: 0 }; if (!b || !world) return false; const X = b.x + b.w / 2, Y = b.y + b.d / 2, cell = cellAtG(Math.floor(X / MW), Math.floor(Y / MH)); if (cell < 0) return false;
    if (MULTI() && cell !== S.tcell) { S.tcell = cell; load([Math.floor(X % MW), Math.floor(Y % MH)]); return true; } world.lead.pos.set(X - AC.x * MW, Y - AC.y * MH); world.lead.queue = []; tick(0, true); cam.position.copy(camGoal()); return true; },
  view() { return world && { x: AC.x * MW + world.lead.pos.x, y: AC.y * MH + world.lead.pos.y, zoom: S.zoom }; },
  setZoom(z) { S.zoom = Math.min(4, Math.max(.7, z)); },
  focus() { renderer.domElement.focus({ preventScroll: true }); },
  /** To the door of a house (its plot), a planned building (its door key) or the company's own. False when the town has none. */
  goTo,
  /** To a part of the town by the story's name for it: ground of that kind, or a street of its own. */
  goToSpot, trains,
  /** The elevated railway's named stations, the nearest first, each with its line. */
  stations() { const T = world && townOf(g2spec()), all = T?.L ? T.Q.city.S.stations || [] : []; if (!all.length) return []; const X = AC.x * MW + world.lead.pos.x, Y = AC.y * MH + world.lead.pos.y, seen = new Set();
    return all.filter((s) => s.name && !seen.has(s.name) && seen.add(s.name)).map((s) => ({ name: s.name, line: s.lines.join(', '), far: Math.hypot(s.x - X, s.y - Y) })).sort((a, b) => a.far - b.far); },
  /** By train from the station the party stands at to another (dry: only how; else the party is set down there, and
   *  the ride is not counted as walked). Null when the party stands at no station, or no line runs between the two. */
  ride(name, dry = false) { const plan = ridePlan(name); if (!plan || dry) return plan; const walked = walkedAcc; goToSpot(stationWords(name)); walkedAcc = walked; return plan; },
  /** A station's name as the story would say it, so that a quarter of the same name doesn't take it ("Grenelle"). */
  stationWords,
  /** Out of the building the party is in, onto the street before its door. */
  stepOut() { if (IN) leaveHouse(); },
  /** Back into the building the party stands before (its door key), as when the view is drawn anew. False when that door isn't at hand. */
  backInside(key) { if (IN || !world) return false; const h = doorsHere().find((q) => q && q.door && doorKey(q) === key && Math.hypot(q.door[0] - world.lead.pos.x, q.door[1] - world.lead.pos.y) < 4); if (!h) return false; enterHouse(h); return true; },
  takeWalked() { const w = walkedAcc; walkedAcc = 0; return w; },
  /** Pixels the page covers at the bottom of the view (0 for none): the party is kept in the middle of the rest. */
  setInset(px) { const v = Math.max(0, Math.round(px || 0)); if (v === insetPx) return; insetPx = v; frame(); },
  position() { if (!world) return null; const L = world.lead; return { tcell: S.tcell, x: L.pos.x, y: L.pos.y }; },
  dispose() { disposed = true; renderer.setAnimationLoop(null); ro.disconnect(); for (const [t, ev, fn, o] of listeners) t.removeEventListener(ev, fn, o); listeners.length = 0;
    ringGen++; if (IN) { IN.guests?.forEach(dropFigure); try { IN.W.dispose(); } catch {} IN = null; } for (const W of worlds.values()) dispose(W); worlds.clear(); if (world && world.root && world.root.parent) dispose(world); world = null;
    composer?.dispose?.(); renderer.dispose(); renderer.forceContextLoss?.(); renderer.domElement.remove(); alertGlow.remove(); host.querySelectorAll('[data-h2]').forEach((e) => e.remove()); },
};
if (opts.debug) { window.__hd2d = api; window.__hd2dDoors = { out: (x, z) => { const W = world; if (IN || !W?.party) return false; for (const C of W.party) { C.pos.set(x, z); C.last?.copy?.(C.pos); } return true; }, props: (f) => IN?.pl?.floors?.find((F) => F.f === f)?.props ?? null, floor: (f, x, y) => { if (!IN) return false; IN.W.placeAt?.(f, [x, y]); for (const C of IN.W.party) { C.pos.copy(IN.W.lead.pos); } return true; }, list: () => doorsHere().filter((q) => q?.door).map((q) => ({ key: doorKey(q), owned: !!q.owned })), enter: (key) => { const h = doorsHere().find((q) => q?.door && doorKey(q) === key); return !!(h && enterHouse(h)); }, go: (x, z) => { if (!IN) return false; for (const C of IN.W.party) { C.pos.set(x, z); C.last?.copy?.(C.pos); } return true; }, staff: () => (IN?.staff || []).map((C) => ({ name: C.name, x: +C.pos.x.toFixed(2), z: +C.pos.y.toFixed(2), kind: C.staffAt?.kind, f: C.f, png: !!C.png, body: !!C.body })) }; }   // review stills: into a building by its door key
return api;
}
