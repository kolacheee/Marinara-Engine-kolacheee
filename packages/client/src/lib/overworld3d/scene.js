// The 3D Overworld scene: a compiled world built as a lit HD-2D diorama (tilted camera looking north, bloom,
// tilt-shift, grade). mountOverworld3d(host, opts) builds it inside `host` and returns a handle; the data is the
// world object made by the shared worldOverworld3dData (see index.d.ts for the options and the handle).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorldMap, C, PAD } from './worldmap.js';
import { loadGround, buildTerrain } from './terrain.js';
import { heightTexture, buildWater } from './water.js';
import { ASSETS } from './mats.js';
import * as SP from './space.js';
import * as SET from './settlements.js';
import * as URB from './urban.js';
import * as TREES from './trees.js';
import * as PROPS from './props.js';
import * as CONTACT from './contact.js';
import * as OV from './overlay.js';

export async function mountOverworld3d(host, opts) {
  const data = opts.data;
  const P = { season: opts.season ?? 1, night: opts.night ?? data.kit === 'cyberpunk', hq: opts.hq !== false, d: opts.distance ?? 34, pitch: opts.pitch ?? 52 };
  const T0 = performance.now();
  const log = (...a) => { if (opts.debug) console.log(`[ow3d ${((performance.now() - T0) / 1000).toFixed(2)}s]`, ...a); };
  ASSETS.base = opts.assetBase ?? '/overworld3d/';
  const size = () => [Math.max(1, host.clientWidth), Math.max(1, host.clientHeight)];

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.debug });
  renderer.setPixelRatio(1); renderer.setSize(...size());
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.domElement.style.display = 'block'; renderer.domElement.style.touchAction = 'none';
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const [w0, h0] = size();
  const cam = new THREE.PerspectiveCamera(30, w0 / h0, .5, 400);
  let disposed = false;

  log('world', data.width, data.height);
  const W = buildWorldMap(data); W.opts = { gallery: opts.gallery ?? null }; log('worldmap');
  const SPACE = SP.isSpace(data) ? await SP.build(W, { scene }) : null;   // a star map: its own floor and models (space.js)
  const extras = [];
  let water = { tick() {}, group: null };
  if (SPACE) { scene.add(SPACE.group); extras.push(SPACE); log('space'); }
  else {
    SET.prepare(W); URB.prepare(W); PROPS.prepare(W); log('plan');
    const G = await loadGround(ASSETS.base);
    const terrain = buildTerrain(W, G, { season: P.season, family: W.data.family, night: P.night }); scene.add(terrain.group); log('terrain');
    const hTex = heightTexture(W);
    water = buildWater(W, hTex, { ice: false, winter: P.season === 3 }); scene.add(water.group); if (opts.water === false) water.group.visible = false;
    // models (settlements, streets, trees, props); one that fails leaves the rest standing
    for (const [name, M] of [['settlements', SET], ['urban', URB], ['trees', TREES], ['props', PROPS]]) {
      try { const r = await M.build(W, { season: P.season, night: P.night, G, scene }); if (r?.group) scene.add(r.group); if (r) extras.push(r); log(name); }
      catch (e) { console.error('[ow3d]', name, e); }
    }
    if (opts.contact !== false) { CONTACT.apply(renderer, scene, W, terrain, hTex, [terrain.group, water.group]); log('contact'); }   // soft dark rims where models meet the ground
  }
  const overlay = OV.build(W, { scene, P, host, labels: opts.labels !== false, party: opts.party ?? null, space: !!SPACE }); extras.push(overlay); log('overlay');

  // ---- light: a warm low sun from the south-east (shadows fall north-west, toward the back of the view), cool sky fill
  const day = !P.night, neonNight = !day && data.kit === 'cyberpunk';
  const sky = day ? 0x9fc3e0 : neonNight ? 0x1a1030 : 0x0c1226;
  const sun = new THREE.DirectionalLight(day ? 0xffe2b8 : 0x8aa0f0, day ? 3.1 : 1.0);
  scene.background = new THREE.Color(sky); scene.fog = new THREE.Fog(sky, 60, 140);
  let fitD = 0;
  const fogFit = () => { if (fitD === P.d) return; fitD = P.d; const e = Math.max(45, P.d * 1.05); Object.assign(sun.shadow.camera, { left: -e, right: e, top: e, bottom: -e, far: Math.max(160, P.d * 3) }); sun.shadow.camera.updateProjectionMatrix(); if (!scene.fog) return; scene.fog.near = Math.max(60, P.d * 1.6); scene.fog.far = Math.max(140, P.d * 3.2); };
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 160 });
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(day ? 0xcfe0f8 : neonNight ? 0x7a68b8 : 0x5c6890, day ? 0x5a4a38 : neonNight ? 0x184048 : 0x1c2238, day ? 1.15 : neonNight ? 1.5 : 1.0));
  scene.add(new THREE.AmbientLight(day ? 0x8a8478 : 0x4a5068, day ? .5 : .55));
  if (SPACE) SPACE.light(scene, sun);

  // ---- camera: looks north, tilted; target is a map cell (default: the start settlement)
  const start = data.places.find((p) => p.id === data.startId) || data.places.find((p) => p.rank !== undefined);
  const tgt = new THREE.Vector3();
  const lookAt = (cx, cy) => { const [x, z] = W.cellPos(cx, cy); tgt.set(x, Math.max(0, W.heightAt(x, z)), z); };
  if (opts.target) lookAt(opts.target[0], opts.target[1]); else if (start) lookAt(start.at.x, start.at.y);
  function place() {
    const a = THREE.MathUtils.degToRad(P.pitch);
    cam.position.set(tgt.x, tgt.y + Math.sin(a) * P.d, tgt.z + Math.cos(a) * P.d); cam.lookAt(tgt);
    sun.position.set(tgt.x + 30, tgt.y + 55, tgt.z + 38); sun.target.position.copy(tgt);
  }
  place();

  // ---- post: bloom, tilt-shift (top and bottom of the frame soft), vignette, grade
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }';
  let composer = null;
  function makeComposer() {
    const [w, h] = size();
    composer?.dispose();
    composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, cam));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), ...(SPACE ? SPACE.bloom : [day ? .16 : neonNight ? .7 : .45, .45, day ? .96 : .78])));
    const tilt = (dir) => new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(w, h) }, dir: { value: dir }, focus: { value: .5 }, band: { value: .26 }, amount: { value: 2.4 * Math.min(1, w / 1600) + .8 } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform vec2 dir; uniform float focus, band, amount; varying vec2 vUv;
      void main(){ float dy = vUv.y - focus; float b = dy < 0. ? band * 1.4 : band; float d = max(0., abs(dy) - b) / (0.5 - b); float r = amount * d * d;
        vec4 c = vec4(0.); float tw = 0.; for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); c += texture2D(tDiffuse, vUv + dir * float(i) * r / res) * w; tw += w; } gl_FragColor = c / tw; }` });
    if (P.hq) { composer.addPass(tilt(new THREE.Vector2(1, 0))); composer.addPass(tilt(new THREE.Vector2(0, 1))); }
    composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - .5; float v = smoothstep(.95, .35, length(p * vec2(1.05, 1.25))); gl_FragColor = vec4(c.rgb * mix(.74, 1., v), 1.); }` }));
    composer.addPass(new OutputPass());
    composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(.299,.587,.114));
        c = mix(c, c * vec3(.88,.92,1.1) + vec3(.01,.01,.025), 1. - smoothstep(.0, .45, l)); c = mix(c, c * vec3(1.05,1.0,.93), smoothstep(.5, 1., l)); c = (c - .5) * 1.08 + .5; gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }` }));
  }
  makeComposer();
  const resize = () => { const [w, h] = size(); renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); makeComposer(); };
  const ro = new ResizeObserver(resize); ro.observe(host);

  // ---- controls: drag to pan, wheel to zoom, WASD/arrows while the map has focus
  const el = renderer.domElement; el.tabIndex = 0; el.style.outline = 'none';
  const keys = new Set();
  const onKeyDown = (e) => keys.add(e.key.toLowerCase()), onKeyUp = (e) => keys.delete(e.key.toLowerCase()), onBlur = () => keys.clear();
  let drag = null;
  const onDown = (e) => { drag = [e.clientX, e.clientY]; el.focus(); el.setPointerCapture?.(e.pointerId); };
  const onUp = () => (drag = null);
  const onMove = (e) => { if (!drag) return; const k = P.d / 700; tgt.x -= (e.clientX - drag[0]) * k; tgt.z -= (e.clientY - drag[1]) * k * 1.3; drag = [e.clientX, e.clientY]; };
  const onWheel = (e) => { e.preventDefault(); P.d = Math.max(10, Math.min(120, P.d * (e.deltaY > 0 ? 1.1 : .9))); };
  el.addEventListener('keydown', onKeyDown); el.addEventListener('keyup', onKeyUp); el.addEventListener('blur', onBlur);
  el.addEventListener('pointerdown', onDown); el.addEventListener('pointerup', onUp); el.addEventListener('pointercancel', onUp); el.addEventListener('pointermove', onMove);
  el.addEventListener('wheel', onWheel, { passive: false });

  let last = performance.now(), frames = 0, raf = 0, paused = false, readyCb = opts.onReady;
  function tick(now) {
    if (disposed) return;
    raf = requestAnimationFrame(tick);
    if (paused) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const sp = P.d * .8 * dt;
    if (keys.has('a') || keys.has('arrowleft')) tgt.x -= sp; if (keys.has('d') || keys.has('arrowright')) tgt.x += sp;
    if (keys.has('w') || keys.has('arrowup')) tgt.z -= sp; if (keys.has('s') || keys.has('arrowdown')) tgt.z += sp;
    tgt.x = Math.max(PAD * C, Math.min(W.UW - PAD * C, tgt.x)); tgt.z = Math.max(PAD * C, Math.min(W.UH - PAD * C, tgt.z));
    tgt.y += (Math.max(0, W.heightAt(tgt.x, tgt.z)) - tgt.y) * .1;
    place(); fogFit();
    water.tick(now / 1000); for (const x of extras) x.tick?.(now / 1000, cam);
    composer.render(); frames++;
    if (frames === 3) { log('ready'); readyCb?.(); readyCb = null; }
  }
  raf = requestAnimationFrame(tick);

  return {
    W, scene, camera: cam, THREE,
    lookAt(x, y, distance) { lookAt(x, y); if (distance) P.d = distance; },
    pause(on) { paused = !!on; },
    dispose() {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect();
      el.removeEventListener('keydown', onKeyDown); el.removeEventListener('keyup', onKeyUp); el.removeEventListener('blur', onBlur);
      el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointerup', onUp); el.removeEventListener('pointercancel', onUp); el.removeEventListener('pointermove', onMove);
      el.removeEventListener('wheel', onWheel);
      overlay.dispose?.();
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; for (const x of Array.isArray(m) ? m : m ? [m] : []) { for (const k in x) if (x[k]?.isTexture) x[k].dispose(); x.dispose(); } });
      composer?.dispose(); renderer.dispose(); renderer.forceContextLoss(); el.remove();
    },
  };
}
