// The 3D Overworld scene: a compiled world built as a lit HD-2D diorama (tilted camera looking north, bloom,
// tilt-shift, grade). mountOverworld3d(host, opts) builds it inside `host` and returns a handle; the data is the
// world object made by the shared worldOverworld3dData (see index.d.ts for the options and the handle).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { compileAhead } from '../hd2d/compile-ahead.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorldMap, C, PAD } from './worldmap.js';
import { loadGround, loadPackGround, buildTerrain } from './terrain.js';
import { heightTexture, buildWater } from './water.js';
import { ASSETS } from './mats.js';
import { assetPacksReady } from '../asset-packs.js';
import * as SP from './space.js';
import * as SET from './settlements.js';
import * as URB from './urban.js';
import * as TREES from './trees.js';
import * as PROPS from './props.js';
import * as CONTACT from './contact.js';
import * as OV from './overlay.js';
import * as WEATHER from './weather.js';
import * as SPACEWX from './spaceweather.js';
import { seasonMap, keepSeason } from './seasons.js';
import { setRuinLook } from './overgrown.js';
import { buildNodes } from './nodes.js';
import { buildUnseen } from './unseen.js';
import { buildDanger } from './danger.js';
import { styleOf } from './styles.js';
import { weakDevice } from '../weak-device.ts';

export { loadTownPlans } from './townplans.js';
// a pause between build steps: the page (its loading spinner) keeps moving while the world is built
const breathe = () => new Promise((r) => setTimeout(r, 0));
export async function mountOverworld3d(host, opts) {
  const data = opts.data;
  // the detail tier: 'low' on weak devices (few cores, little memory, phones): no tilt-shift blur, half the trees,
  // a smaller shadow map; 'auto' (default) picks by the device
  const low = opts.detail === 'low' || (opts.detail !== 'high' && weakDevice());
  const P = { season: opts.season ?? 1, night: opts.dusk || (opts.night ?? data.kit === 'cyberpunk'), dusk: opts.dusk === true, hq: opts.hq !== false && !low, d: opts.distance ?? 34, pitch: opts.pitch ?? 52, low };
  // a story that holds the whole map at one season: the map in that one
  if (opts.seasonCells?.length && opts.seasonCells[0] != null && opts.seasonCells.every((s) => s === opts.seasonCells[0])) P.season = opts.seasonCells[0];
  // nuclear winter: the whole map under snow, whatever the calendar says
  if (data.variant === 'frozen') { P.season = 3; opts = { ...opts, seasonCells: null }; }
  setRuinLook(data.variant);
  const T0 = performance.now();
  const log = (...a) => { if (opts.debug) console.log(`[ow3d ${((performance.now() - T0) / 1000).toFixed(2)}s]`, ...a); };
  ASSETS.base = opts.assetBase ?? '/overworld3d/';
  const size = () => [Math.max(1, host.clientWidth), Math.max(1, host.clientHeight)];

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.debug });
  renderer.setPixelRatio(1); renderer.setSize(...size());
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;   // tick() asks for fresh shadows (each moving frame, a few times a second at rest)
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.domElement.style.display = 'block'; renderer.domElement.style.touchAction = 'none';
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const [w0, h0] = size();
  const cam = new THREE.PerspectiveCamera(30, w0 / h0, .5, 400);
  let disposed = false;

  await assetPacksReady();
  log('world', data.width, data.height);
  const W = buildWorldMap(data); W.opts = { gallery: opts.gallery ?? null }; W.townPlans = opts.townPlans; W.low = low; log('worldmap', low ? '(low detail)' : ''); await breathe();
  const SPACE = SP.isSpace(data) ? await SP.build(W, { scene }) : null;   // a star map: its own floor and models (space.js)
  const extras = [];
  let water = { tick() {}, group: null };
  let packGround = null;
  if (SPACE) { scene.add(SPACE.group); extras.push(SPACE); log('space'); }
  else {
    SET.prepare(W); URB.prepare(W); PROPS.prepare(W); log('plan'); await breathe();
    const G = await loadGround(ASSETS.base);
    G.pack = packGround = await loadPackGround(opts.tilePack, P.season);
    const seasons = seasonMap(W, opts.seasonCells, P.season);   // a story's places held at seasons of their own
    const terrain = buildTerrain(W, G, { season: P.season, seasons, family: W.data.family, variant: W.data.variant, night: P.night }); scene.add(terrain.group); log('terrain');
    const hTex = heightTexture(W);
    water = buildWater(W, hTex, { ice: false, winter: P.season === 3, seasons, night: P.night, pack: G.pack }); scene.add(water.group); if (opts.water === false) water.group.visible = false;
    if (W.data.variant === 'flooded') water.group.position.y = +(new URLSearchParams(globalThis.location?.search || '').get('flood') || .22);   // the drowned world: the sea stands over the low town
    // models (settlements, streets, trees, props); one that fails leaves the rest standing
    for (const [name, M] of [['settlements', SET], ['urban', URB], ['trees', TREES], ['props', PROPS]]) {
      const { taken, urbBlocks } = W, line = W.snowLine;
      try { for (const season of seasons?.list ?? [P.season]) {
        // each season's build starts from the same land, so its models stand where the other seasons' do
        if (seasons) { W.taken = [...taken]; if (urbBlocks) W.urbBlocks = [...urbBlocks]; W.snowLine = W.snowLineIn(season); }
        const r = await M.build(W, { season, night: P.night, G, scene }); if (r?.group) scene.add(seasons ? keepSeason(r.group, seasons, season) : r.group); if (r) extras.push(r); log(name, season); await breathe(); } W.snowLine = line; }
      catch (e) { console.error('[ow3d]', name, e); }
    }
    if (P.night) { const lp = lampPools(W); if (lp) scene.add(lp); }   // warm pools of light on the ground under the street lamps
    if (opts.contact !== false) { CONTACT.apply(renderer, scene, W, terrain, hTex, [terrain.group, water.group]); log('contact'); }   // soft dark rims where models meet the ground
  }
  const overlay = OV.build(W, { scene, P, host, labels: opts.labels !== false, party: opts.party ?? null, partySheet: opts.partySheet ?? null, game: !!opts.onPick, space: !!SPACE }); extras.push(overlay); log('overlay');

  // ---- light: a warm low sun from the south-east (shadows fall north-west, toward the back of the view), cool sky fill
  const day = !P.night, neonNight = !day && data.kit === 'cyberpunk', HA = data.variant === 'haunted';
  // the haunted condition: an overcast grey-green dusk by day, a colder night, fog closer in
  // the other conditions' day light (panel 2027-01-01: every setting had the same sunny noon): the fallen city under an
  // overcast, nuclear winter under an ash-grey sky, the Victorian town under a sooty one; [sky, sun colour, sun strength]
  const VL = { overgrown: [0x98a2a0, 0xe0dcd0, 2.3], flooded: [0x94a0a4, 0xd8dcd8, 2.3], frozen: [0xa09c94, 0xd4ccc0, 2.1], victorian: [0x989488, 0xdccca8, 2.0] }[data.variant];
  const sky = day ? (HA ? 0x8c9896 : VL ? VL[0] : 0x9fc3e0) : P.dusk ? 0x54466e : neonNight ? 0x1a1030 : HA ? 0x0a1014 : 0x0c1226;
  const sun = new THREE.DirectionalLight(day ? (HA ? 0xd8d4c8 : VL ? VL[1] : 0xffe2b8) : P.dusk ? 0xffa880 : 0xa3b9df, day ? (HA ? 1.9 : VL ? VL[2] : 3.1) : P.dusk ? 1.9 : HA ? .8 : 1.15);
  scene.background = new THREE.Color(sky); scene.fog = new THREE.Fog(sky, 60, 140);
  let fitD = 0, fitA = 0;
  // the sun draws only the ground the camera sees (a sun's shadow falls straight along its light, so a thing outside
  // that frame cannot shade it): fewer models drawn again for the shadows, most of all on a tall narrow phone screen
  const SUN_AT = new THREE.Vector3(30, 55, 38), RELIEF = 7;
  const shadowFrame = () => {
    const back = SUN_AT.clone().normalize(), right = new THREE.Vector3(0, 1, 0).cross(back).normalize(), up = back.clone().cross(right);
    const a = THREE.MathUtils.degToRad(P.pitch), eye = new THREE.Vector3(0, Math.sin(a) * P.d, Math.cos(a) * P.d), v = new THREE.Vector3(), tan = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2), max = Math.max(45, P.d * 1.05);
    const F = { left: 0, right: 0, top: 0, bottom: 0 };
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const h of [-RELIEF, Math.min(RELIEF * 1.7, eye.y * .9)]) {
      // a ray through a corner of the picture, down to the lowest and the highest ground
      const fall = Math.sin(a) - sy * tan * Math.cos(a); v.set(sx * tan * cam.aspect, -fall, -Math.cos(a) - sy * tan * Math.sin(a));
      const p = fall > .05 ? eye.clone().addScaledVector(v, (eye.y - h) / fall) : eye.clone().addScaledVector(v, max * 2);
      const x = p.dot(right), y = p.dot(up); F.left = Math.min(F.left, x); F.right = Math.max(F.right, x); F.bottom = Math.min(F.bottom, y); F.top = Math.max(F.top, y);
    }
    return { left: Math.max(-max, F.left - 1), right: Math.min(max, F.right + 1), top: Math.min(max, F.top + 1), bottom: Math.max(-max, F.bottom - 1) };
  };
  const fogFit = () => { if (fitD === P.d && fitA === cam.aspect) return; fitD = P.d; fitA = cam.aspect; Object.assign(sun.shadow.camera, shadowFrame(), { far: Math.max(160, P.d * 3) }); sun.shadow.camera.updateProjectionMatrix(); if (!scene.fog) return; scene.fog.near = Math.max(HA ? 18 : 60, P.d * (HA ? .9 : 1.6)); scene.fog.far = Math.max(HA ? 70 : 140, P.d * (HA ? 2.4 : 3.2)); WX?.refit(); };
  sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 2048 : 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 160 });
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight(day ? (HA ? 0xb8c4c4 : 0xcfe0f8) : P.dusk ? 0x9a88c0 : neonNight ? 0x7a68b8 : 0x5c6890, day ? (HA ? 0x3e3a34 : 0x5a4a38) : neonNight ? 0x184048 : 0x1c2238, day ? (HA ? 1.2 : 1.15) : P.dusk || neonNight ? 1.5 : 1.0);
  const ambient = new THREE.AmbientLight(day ? (HA ? 0x7a807c : 0x8a8478) : 0x4a5068, day ? .5 : .55);
  scene.add(hemi, ambient);
  if (SPACE) SPACE.light(scene, sun);
  // weather (weather.js): cloud shadows, local rain/snow/dust/fog, the light where the view is; none in space
  const WX = SPACE
    ? SPACEWX.build(W, { scene, sun, hemi, ambient, renderer, floorH: SPACE.floorH, wells: SPACE.wells, stars: data.places.filter((p) => p.layer === 'system').map((p) => { const [x, z] = W.cellPos(p.at.x, p.at.y); return { x, z }; }) })
    : WEATHER.build(W, { scene, sun, hemi, ambient, day });
  if (WX && (opts.weather || data.variant === 'haunted')) WX.set(opts.weather || null);   // haunted: its standing mist even in clear weather (weather.js)

  // ---- camera: looks north, tilted; target is a map cell (default: the start settlement)
  const start = data.places.find((p) => p.id === data.startId) || data.places.find((p) => p.rank !== undefined);
  const tgt = new THREE.Vector3();
  const lookAt = (cx, cy) => { const [x, z] = W.cellPos(cx, cy); tgt.set(x, Math.max(0, W.heightAt(x, z)), z); };
  if (opts.target) lookAt(opts.target[0], opts.target[1]); else if (start) lookAt(start.at.x, start.at.y);
  function place() {
    const a = THREE.MathUtils.degToRad(P.pitch);
    cam.position.set(tgt.x, tgt.y + Math.sin(a) * P.d, tgt.z + Math.cos(a) * P.d); cam.lookAt(tgt);
    sun.position.copy(tgt).add(SUN_AT); sun.target.position.copy(tgt);
  }
  place();

  // ---- post: bloom, tilt-shift (top and bottom of the frame soft), vignette, grade
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }';
  let composer = null, heatPass = null;
  function makeComposer() {
    const [w, h] = size();
    composer?.dispose();
    composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, cam));
    // heat shimmer: rows of the picture shifted sideways by whole pixels, wavering, strongest low in the view (a heat wave)
    heatPass = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uHeat: { value: 0 }, uT: { value: 0 }, res: { value: new THREE.Vector2(w, h) } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uHeat, uT; uniform vec2 res; varying vec2 vUv;
      void main(){ vec2 uv = vUv; float row = floor(vUv.y * res.y / 3.), w = sin(row * .9 + uT * 5.) + .6 * sin(row * .37 - uT * 3.1);
        uv.x += floor(w * uHeat * (1.6 - vUv.y) + .5) / res.x; gl_FragColor = texture2D(tDiffuse, uv); }` });
    heatPass.enabled = false; composer.addPass(heatPass);
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), ...(SPACE ? SPACE.bloom : [day ? .16 : neonNight ? .7 : .45, .45, day ? .96 : .78])));
    const strongTilt = opts.tiltShift === 'strong';
    const tilt = (dir) => new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(w, h) }, dir: { value: dir }, focus: { value: .5 }, band: { value: strongTilt ? .26 : .38 }, amount: { value: strongTilt ? 2.4 * Math.min(1, w / 1600) + .8 : .35 * Math.min(1, w / 1600) } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform vec2 dir; uniform float focus, band, amount; varying vec2 vUv;
      void main(){ float dy = vUv.y - focus; float b = dy < 0. ? min(.45, band * 1.4) : band; float d = max(0., abs(dy) - b) / (0.5 - b); float r = amount * d * d;
        vec4 c = vec4(0.); float tw = 0.; for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); c += texture2D(tDiffuse, vUv + dir * float(i) * r / res) * w; tw += w; } gl_FragColor = c / tw; }` });
    if (P.hq) { composer.addPass(tilt(new THREE.Vector2(1, 0))); composer.addPass(tilt(new THREE.Vector2(0, 1))); }
    composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - .5; float v = smoothstep(.95, .35, length(p * vec2(1.05, 1.25))); gl_FragColor = vec4(c.rgb * mix(.74, 1., v), 1.); }` }));
    composer.addPass(new OutputPass());
    composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(.299,.587,.114));
        c = mix(c, c * vec3(.88,.92,1.1) + vec3(.01,.01,.025), 1. - smoothstep(.0, .45, l)); c = mix(c, c * vec3(1.05,1.0,.93), smoothstep(.5, 1., l)); c = (c - .5) * 1.08 + .5;${data.variant === 'haunted' ? `
        // the haunted condition: colour drained toward a cold grey-green, the shadows deepened, a faint mist lifting the darks
        float g = dot(c, vec3(.299,.587,.114)); c = mix(vec3(g), c, .42) * vec3(.94,1.,.98); c = pow(c, vec3(1.12)) * .92 + vec3(.035,.04,.045);` : ''}${({ overgrown: 1, flooded: 1, frozen: 1, victorian: 1 }[data.variant]) ? `
        float g = dot(c, vec3(.299,.587,.114)); c = ${({overgrown: 'mix(vec3(g), c, .68) * vec3(1.,.99,.93)', flooded: 'mix(vec3(g), c, .66) * vec3(.96,1.,1.)', frozen: 'mix(vec3(g), c, .5) * vec3(1.,.97,.93)', victorian: 'mix(vec3(g), c, .45) * vec3(1.04,.98,.88)'}[data.variant])};` : ''} gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }` }));
  }
  makeComposer();
  // ---- at rest the map draws less: after REST ms with no input, no walking and a settled camera only the water, the
  // weather and the markers still move, so it draws CALM times a second (FALLING in rain, snow or space, where ships drift) and spares the battery
  const REST = 1500, CALM = 15, FALLING = 30;
  let wokenAt = performance.now(), drawn = 0, calmFrames = 0;
  /** Something changed: back to full rate from the next frame. */
  const wake = () => { wokenAt = performance.now(); drawn = 0; };
  const resize = () => { const [w, h] = size(); renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); makeComposer(); wake(); };
  const ro = new ResizeObserver(resize); ro.observe(host);

  // ---- places: where each stands in the world, which one a click falls on, the party and the camera's goal
  const cellToWorld = (cx, cy) => [(cx + PAD + .5) * C, (cy + PAD + .5) * C];
  const placeById = new Map(data.places.map((p) => [p.id, p]));
  /** A place's centre in the world and how far round it a click still picks it. */
  function placeSpot(id) {
    const s = (W.settlements || []).find((q) => q.id === id);
    if (s?.plan?.M) { let r = 1.2; for (const [ux, uz] of s.units || []) r = Math.max(r, Math.hypot(ux + .5 - s.plan.M[0], uz + .5 - s.plan.M[1])); return [s.plan.M[0], s.plan.M[1], Math.min(r, 6)]; }
    const site = (W.sites || []).find((q) => q.p.id === id); if (site) return [site.x, site.z, Math.max(1.2, site.R)];
    const cave = (W.caves || []).find((q) => q.id === id); if (cave) return [cave.x, cave.z, 1.4];
    const p = placeById.get(id); if (!p) return null; const [x, z] = cellToWorld(p.at.x, p.at.y); return [x, z, 1.6];
  }
  let pickable = [];
  function placeNear(x, z) {
    let best = null, bd = Infinity;
    for (const id of pickable) { const at = placeSpot(id); if (!at) continue; const d = Math.hypot(at[0] - x, at[1] - z) / at[2]; if (d < 1 && d < bd) { bd = d; best = id; } }
    return best;
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
  /** The ground point under a pixel of the map (marched along the view ray), or null off the world. */
  function ground(px, py) {
    const [w, h] = size(); ndc.set(px / w * 2 - 1, -(py / h) * 2 + 1); ray.setFromCamera(ndc, cam);
    const o = ray.ray.origin, d = ray.ray.direction;
    for (let t = 1; t < 400; t += .2) { hit.copy(d).multiplyScalar(t).add(o); if (hit.x < 0 || hit.z < 0 || hit.x > W.UW || hit.z > W.UH) { if (d.y > 0) return null; continue; }
      const gy = SPACE ? 0 : Math.max(0, W.heightAt(hit.x, hit.z)); if (hit.y <= gy) return [hit.x, hit.z]; }
    return null;
  }
  /** The map cell a ground point is in, or null on the land past the edge. */
  const cellAt = ([x, z]) => { const c = { x: Math.floor(x / C - PAD), y: Math.floor(z / C - PAD) }; return c.x >= 0 && c.y >= 0 && c.x < data.width && c.y < data.height ? c : null; };
  const party = new THREE.Vector3(); let follow = false, goal = null;
  // at night the party carries a light: a warm pool on the ground round it (Sonnet company playtest, 2026-12-23: at night
  // in heavy rain the party and the ground round it were near black)
  const lantern = P.night && !SPACE ? lightPool(7, .7, 0xffc890) : null; if (lantern) scene.add(lantern);
  // and a real light in it, so the party and the houses beside it are lit too, not black shapes on a glow (retest,
  // 2026-12-23). Built with the night's scene, so no shader is recompiled when it comes or goes.
  const lamp = lantern ? new THREE.PointLight(0xffc890, 8, 7, 1.6) : null; if (lamp) scene.add(lamp);
  const setParty = (cx, cy) => { const at = cellToWorld(cx, cy), lane = W.onLane?.(at[0], at[1]), [x, z] = lane ?? at; party.set(x, 0, z); overlay.setParty?.(x, z, !!lane);
    if (lantern) { let top = 0; for (const [dx, dz] of [[0, 0], [1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]]) top = Math.max(top, W.heightAt(x + dx, z + dz)); lantern.position.set(x, top + .05, z); lamp?.position.set(x, top + 1.6, z); } };
  if (opts.party) setParty(opts.party[0], opts.party[1]);
  // ---- gathering nodes (gameplay plan): drawn from the list the Engine gives (opts.nodes / setNodes); the one the
  // party stands by is outlined and reported (opts.onNodeNear) for the take prompt
  const NODES = buildNodes(W, opts.nodes || [], cellToWorld, SPACE ? 'space' : styleOf(W.data.family)); scene.add(NODES.group);
  let nodeNear = null;
  // ---- exploration: a light fog over the land the party has not seen (setSeen; none until it is given), dim at night:
  // white over a dark map it read as haze (Sonnet wasteland playtest, 2026-12-23)
  const UNSEEN = SPACE ? null : buildUnseen(W, C, PAD, P.night && data.kit !== 'cyberpunk'); if (UNSEEN) scene.add(UNSEEN.mesh);
  // ---- danger view (region spawns): the land's level bands, a stepped wash (setDanger; none until it is given)
  const DANGER = SPACE ? null : buildDanger(W, C, PAD, day); if (DANGER) scene.add(DANGER.mesh);
  // At night the view turns up a plain light over the map, so the houses and trees on the wash are read, not cut out in
  // black (company campaign, 2026-12-23). Built with the scene, so no shader is rebuilt when the view opens.
  const reading = DANGER && !day ? new THREE.HemisphereLight(0xc8d2ea, 0x6a6470, 0) : null; if (reading) scene.add(reading);

  // ---- free roaming (WASD moves the party; the Engine's own rules say where it may step): the steps are
  // gathered as map points and handed over in batches (opts.onRoam), at most a second's walk at a time
  const roam = opts.roam ? { on: true, path: [], since: 0, held: false } : null;
  const partyCell = () => [party.x / C - PAD - .5, party.z / C - PAD - .5];
  const flushRoam = () => {
    if (!roam || roam.path.length < 2) return;
    const path = roam.path; roam.path = [path.at(-1)]; roam.since = 0; opts.onRoam?.(path);
  };
  // a walk starts slow and is at its full pace after three seconds: a short press of a key was six hours (playtest, 2026-12-24)
  const roamPace = (dt) => { roam.run = (roam.run || 0) + dt; return Math.min(1, .2 + .8 * roam.run / 3); };
  function roamStep(kx, kz, dt, self = false) {
    if (!kx && !kz) {
      roam.run = 0;
      // keys let go: the last bit walked (under half a cell) is handed over too
      const last = roam.path.at(-1), [cx, cy] = partyCell();
      if (last && Math.hypot(cx - last[0], cy - last[1]) > .05) roam.path.push([cx, cy]);
      if (roam.path.length > 1) flushRoam(); else roam.path = [];
      return;
    }
    if (roam.held) return;
    follow = true; goal = null;
    const len = Math.hypot(kx, kz), [cx, cy] = partyCell();
    const pace = opts.roam.speed, v = (typeof pace === 'function' ? pace(cx, cy, self) : pace ?? 1.2) * dt * (self ? 1 : roamPace(dt)), dx = kx / len * v, dy = kz / len * v;
    const ok = (x, y) => opts.roam.open(x, y) && (opts.roam.road?.(x, y) || SPACE || !W.isWater((x + PAD + .5) * C, (y + PAD + .5) * C));
    let nx = cx, ny = cy;
    if (ok(cx + dx, cy + dy)) { nx += dx; ny += dy; } else if (ok(cx + dx, cy)) nx += dx; else if (ok(cx, cy + dy)) ny += dy; else return;
    setParty(nx, ny);
    if (!roam.path.length) roam.path.push([cx, cy]);
    const last = roam.path.at(-1);
    if (Math.hypot(nx - last[0], ny - last[1]) >= .5) roam.path.push([nx, ny]);
    roam.since += dt; if (roam.since > 1 || roam.path.length > 40) flushRoam();
  }

  // ---- controls: drag to pan, wheel to zoom, WASD/arrows while the map has focus
  const el = renderer.domElement; el.tabIndex = 0; el.style.outline = 'none';
  const keys = new Set();
  // a key still held after the walk was stopped (stopRoam) walks on only when it is pressed again
  const onKeyDown = (e) => { if (e.repeat && !keys.has(e.key.toLowerCase())) return; keys.add(e.key.toLowerCase()); wake(); }, onKeyUp = (e) => keys.delete(e.key.toLowerCase()), onBlur = () => keys.clear();
  let drag = null, brush = null, brushed = null;
  /** With a brush in hand (setBrush) a drag draws over the cells under it, instead of moving the map. */
  const stroke = (e, first) => { const r = el.getBoundingClientRect(), at = ground(e.clientX - r.left, e.clientY - r.top), cell = at && cellAt(at);
    if (cell && (first || cell.x !== brushed?.x || cell.y !== brushed?.y)) { brushed = cell; brush(cell, first); } };
  const onDown = (e) => { wake(); if (brush && e.button === 0) { brushed = null; drag = 'brush'; stroke(e, true); el.setPointerCapture?.(e.pointerId); return; } drag = [e.clientX, e.clientY, 0]; el.focus(); el.setPointerCapture?.(e.pointerId); };
  const onUp = (e) => {
    const d = drag; drag = null; if (d === 'brush') return;
    if (d && d[2] < 6 && e?.type === 'pointerup' && opts.onPick) { const r = el.getBoundingClientRect(), at = ground(e.clientX - r.left, e.clientY - r.top); opts.onPick(at ? placeNear(at[0], at[1]) : null, at ? cellAt(at) : null); }
  };
  const onMove = (e) => { if (!drag) return; wake(); if (drag === 'brush') return stroke(e, false); const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; drag[2] += Math.abs(dx) + Math.abs(dy); if (drag[2] < 6) return; const k = P.d / 700; tgt.x -= dx * k; tgt.z -= dy * k * 1.3; goal = null; follow = false; drag[0] = e.clientX; drag[1] = e.clientY; };
  const onWheel = (e) => { wake(); e.preventDefault(); P.d = Math.max(10, Math.min(120, P.d * (e.deltaY > 0 ? 1.1 : .9))); };
  // a button pressed beside the map, or a box a closed menu left the focus on, keeps it: the walking letters mean
  // nothing to them, so they walk again (not while something is typed or a window is open)
  const onWindowKey = (e) => { const on = document.activeElement; if (paused || on === el || !/^[wasd]$/i.test(e.key) || e.ctrlKey || e.metaKey || e.altKey || !el.isConnected || !el.clientWidth) return;
    if (on?.matches?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])') || on?.closest?.('[aria-modal="true"], [role="dialog"], [role="menu"], [role="listbox"]')) return; el.focus({ preventScroll: true }); onKeyDown(e); };
  window.addEventListener('keydown', onWindowKey);
  el.addEventListener('keydown', onKeyDown); el.addEventListener('keyup', onKeyUp); el.addEventListener('blur', onBlur);
  el.addEventListener('pointerdown', onDown); el.addEventListener('pointerup', onUp); el.addEventListener('pointercancel', onUp); el.addEventListener('pointermove', onMove);
  el.addEventListener('wheel', onWheel, { passive: false });

  let last = performance.now(), frames = 0, raf = 0, paused = false, readyCb = opts.onReady;
  function tick(now) {
    if (disposed) return;
    raf = requestAnimationFrame(tick);
    if (paused) { last = now; return; }
    // moving: keys held, a drag, the party walking itself, or the camera still on its way
    const heading = follow ? party : goal;
    if (keys.size || drag || (roam && roam.on && roam.auto) || frames < 3 || (heading && Math.hypot(heading.x - tgt.x, heading.z - tgt.z) > .01) || WX?.motion() === 2) wokenAt = now;
    const calm = now - wokenAt > REST;
    // (4 ms early counts: a frame that lands just short of its time would otherwise wait for the next one)
    if (calm && now - drawn < 1000 / (SPACE || WX?.motion() ? FALLING : CALM) - 4) return;
    drawn = now; calmFrames = calm ? calmFrames + 1 : 0;
    if (!calm || calmFrames % 4 === 1) renderer.shadowMap.needsUpdate = true;
    const real = Math.min(.25, (now - last) / 1000), dt = Math.min(.05, real), walkT = Math.min(1, (now - last) / 1000); last = now;
    const sp = P.d * .8 * dt;
    const kx = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
    const kz = (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') ? 1 : 0);
    if (roam && roam.on && roam.auto && !kx && !kz && !roam.held) {
      // walking itself to a spot (the card's Walk in): steered like a held key, ends close by or when stuck
      const [cx, cy] = partyCell(), a = roam.auto, gx = a.to[0] - cx, gy = a.to[1] - cy, d = Math.hypot(gx, gy);
      // stuck: no real gain on the goal for most of a second (loop panel r3: sliding along an edge kept the clock running)
      if (d < a.best - .05) { a.best = d; a.stuck = 0; }
      if (d <= a.within || (a.stuck += real) > .8) { roam.auto = null; roamStep(0, 0, real); opts.onRoamTo?.(d <= a.within); }
      else roamStep(gx, gy, real, true);
    } else if (roam && roam.on) {
      // walking keeps pace on slow frames (a slow device drew a frame a second or two and the party barely
      // moved): the time since the last frame is walked in short steps, each checked against the ground
      if (kx || kz) roam.auto = null;
      if (!kx && !kz) roamStep(0, 0, real);
      else for (let left = walkT; left > 1e-4; left -= .1) roamStep(kx, kz, Math.min(.1, left));
    }
    else if (kx || kz) { tgt.x += kx * sp; tgt.z += kz * sp; goal = null; follow = false; }
    const aim = follow ? party : goal;
    if (aim) { const k = 1 - Math.exp(-dt * (follow ? 8 : 5)); tgt.x += (aim.x - tgt.x) * k; tgt.z += (aim.z - tgt.z) * k; if (!follow && Math.hypot(aim.x - tgt.x, aim.z - tgt.z) < .02) goal = null; }
    tgt.x = Math.max(PAD * C, Math.min(W.UW - PAD * C, tgt.x)); tgt.z = Math.max(PAD * C, Math.min(W.UH - PAD * C, tgt.z));
    tgt.y += (Math.max(0, W.heightAt(tgt.x, tgt.z)) - tgt.y) * (1 - Math.exp(-dt * 6.3));
    place(); fogFit();
    NODES.tick(now / 1000); UNSEEN?.tick(now / 1000);
    if (opts.onNodeNear) { const [pcx, pcy] = partyCell(), n = NODES.near(pcx, pcy, opts.nodeReach ?? 1.1), id = n ? n.id : null;
      if (id !== nodeNear) { nodeNear = id; NODES.setActive(id); opts.onNodeNear(n); } }
    water.tick(now / 1000); for (const x of extras) x.tick?.(now / 1000, cam); WX?.tick(now / 1000, cam, tgt); { const ht = WX?.heat?.() ?? 0; if (heatPass) { heatPass.enabled = ht > .05; heatPass.uniforms.uHeat.value = ht; heatPass.uniforms.uT.value = now / 1000; } }
    composer.render(); frames++;
    if (frames === 3) { log('ready'); readyCb?.(); readyCb = null; }
  }
  // shaders compiled ahead (in parallel where the driver can), so the first frame is not one long stall
  try { place(); await compileAhead(renderer, composer, scene, cam); log('compiled'); } catch (e) { console.warn('[ow3d] compile', e); }
  raf = requestAnimationFrame(tick);

  const api = {
    W, scene, camera: cam, THREE, canvas: renderer.domElement,
    lookAt(x, y, distance) { lookAt(x, y); goal = null; follow = false; if (distance) P.d = distance; },
    /** Glides the view to a map cell, or to a place by id. */
    glideTo(where) { follow = false; if (typeof where === 'string') { const at = placeSpot(where); if (at) goal = new THREE.Vector3(at[0], 0, at[1]); } else { const [x, z] = cellToWorld(where[0], where[1]); goal = new THREE.Vector3(x, 0, z); } },
    /** The party on a map cell (fractions between cells while it walks). */
    // Put down elsewhere, a walk under way starts anew from there: its next steps joined on to the old ones were a leap,
    // and the Engine refused them.
    setParty(cx, cy) { if (roam?.path.length) roam.path = []; setParty(cx, cy); },
    setPartySheet: (sheet) => overlay.setPartySheet(sheet),
    /** Where a place stands in the scene, as a map cell with fractions (a town's square, a site's mouth). */
    spotOf(id) { const at = placeSpot(id); return at ? [at[0] / C - PAD - .5, at[1] / C - PAD - .5] : null; },
    /** Free roaming: stop the party where it is (a meeting on the way) and drop the steps not yet sent, or let
     *  it walk again; `at` puts it on the spot the Engine stopped it at. */
    partyAt() { return partyCell(); },
    /** The id of the map pack whose tiles the ground is drawn with, or null for the setting family's own. */
    groundPack() { return packGround ? (opts.tilePack?.id ?? null) : null; },
    setWeather(weather) { WX?.set(weather); },
    setNodes(list) { NODES.set(list || []); nodeNear = undefined; },
    nodeList() { return NODES.list(); },
    setSeen(width, height, bits) { UNSEEN?.set(width, height, bits); },
    /** Map cells washed in a colour ([r, g, b]) each, by cell (y * width + x), over the land as it stands; null clears. */
    setMarks(marks) { DANGER?.set(data.width, data.height, marks && marks.size ? Uint8Array.from({ length: data.width * data.height }, (_, i) => (marks.has(i) ? 1 : 0)) : null, marks); },
    setDanger(width, height, levels) { DANGER?.set(width, height, levels); if (reading) reading.intensity = DANGER.on() ? 2.4 : 0; },
    /** Whether the party is walking itself somewhere (roamTo) and not there yet. */
    walkingItself() { return !!roam?.auto; },
    stopRoam(at) { keys.clear(); api.haltRoam(false, at); },
    haltRoam(on, at) { if (!roam) return; roam.held = !!on; roam.path = []; roam.auto = null; if (at) setParty(at[0], at[1]); },
    /** Free roaming: the party walks itself toward a map cell (fractions allowed) until it is `within` of it, the way
     *  the keys walk it (same rules, same batches to the Engine); a key pressed takes over. False when not roaming. */
    roamTo(at, within = .8) { if (!roam || !roam.on) return false; roam.auto = { to: at, within, stuck: 0, best: Infinity }; el.focus(); return true; },
    /** The view follows the party (while it walks). */
    follow(on) { follow = !!on; goal = on ? null : party.clone(); },   // let go: the view still settles on the party
    /** The places a click picks (settlements and sites shown on the map). */
    setPickable(ids) { pickable = ids; },
    /** Rings the chosen place, or none. */
    setQuests(names) { overlay.setQuests?.(names); },
    setNotes(notes) { overlay.setNotes?.(notes); },
    /** What a drag draws with: called with each map cell it passes over (and whether it is the stroke's first), or null
     *  for a drag that moves the map. */
    setBrush(fn) { brush = fn || null; el.style.cursor = fn ? 'crosshair' : ''; },
    setSelected(id) { const at = id ? placeSpot(id) : null; overlay.setSelected?.(at ? [at[0], at[1], Math.max(1.4, at[2] * .9)] : null); },
    /** Keeps an element (absolutely placed in the host's box) on a place's spot on screen, each frame; null lets go. */
    // the narration box's cover (Sonnet company playtest, 2026-12-23: a place near the bottom put its card over the box)
    pause(on) { paused = !!on; },
    isPaused() { return paused; },
    /** Dev chat: this frame as a PNG data URL (drawn again here, so the buffer is read before the browser clears it). */
    capture() { place(); renderer.shadowMap.needsUpdate = true; composer.render(); return renderer.domElement.toDataURL('image/png'); },
    /** Dev chat: where the camera looks (map cell with fractions), how far and how steep, and the scene's build options. */
    view() { return { target: [+(tgt.x / C - PAD - .5).toFixed(2), +(tgt.z / C - PAD - .5).toFixed(2)], distance: +P.d.toFixed(2), pitch: P.pitch, season: P.season, night: !!P.night, detail: P.low ? 'low' : 'high', party: partyCell() }; },
    dispose() {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener('keydown', onWindowKey); el.removeEventListener('keydown', onKeyDown); el.removeEventListener('keyup', onKeyUp); el.removeEventListener('blur', onBlur);
      el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointerup', onUp); el.removeEventListener('pointercancel', onUp); el.removeEventListener('pointermove', onMove);
      el.removeEventListener('wheel', onWheel);
      packGround?.dispose();
      overlay.dispose?.();
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; for (const x of Array.isArray(m) ? m : m ? [m] : []) { for (const k in x) if (x[k]?.isTexture) x[k].dispose(); x.dispose(); } });
      composer?.dispose(); renderer.dispose(); renderer.forceContextLoss(); el.remove();
    },
  };
  // whatever the Engine changes shows at full rate straight away
  for (const name of ['lookAt', 'glideTo', 'setParty', 'setPartySheet', 'setWeather', 'setNodes', 'setSeen', 'setDanger', 'setMarks', 'haltRoam', 'stopRoam', 'roamTo', 'follow', 'setSelected', 'setQuests', 'setNotes', 'pause']) {
    const run = api[name]; api[name] = (...a) => { wake(); return run(...a); };
  }
  return api;
}

// a soft additive pool of light on the ground under each street lamp (W.lampPts [x, z, colour], gathered while building)
/** One soft pool of light on the ground, `size` across, as the street lamps' are drawn. */
function lightPool(size, opacity, color) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.35, 'rgba(255,255,255,.35)'); gr.addColorStop(.7, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
  const g = new THREE.PlaneGeometry(size, size); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity, fog: false, toneMapped: false }));
  m.renderOrder = 2; return m;
}

function lampPools(W) {
  let pts = W.lampPts; if (!pts?.length) return null;
  // the haunted condition: most streetlights are dead, and the ones that work burn cold
  if (W.data?.variant === 'haunted') pts = pts.filter(([x, z]) => Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1 < .3).map(([x, z]) => [x, z, 0x9ab8e0]);
  if (!pts.length) return null;
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.3, 'rgba(255,255,255,.3)'); gr.addColorStop(.6, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv), g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .3, fog: false, toneMapped: false });
  const im = new THREE.InstancedMesh(g, m, pts.length), M = new THREE.Matrix4(), c = new THREE.Color();
  pts.forEach(([x, z, col], i) => { const s = .75; M.makeScale(s, 1, s); M.setPosition(x, W.heightAt(x, z) + .02, z); im.setMatrixAt(i, M); im.setColorAt(i, c.setHex(col)); });
  im.renderOrder = 2; im.frustumCulled = false; return im;
}
