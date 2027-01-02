// Weather on the 3D Overworld (phase 3; the owner 12-16: tint, cloud shadows and effects, and the effects LOCAL,
// each weather block its own, so a storm can sit over one valley while the next is clear).
//
// The Engine's weather is a type per map cell (worldWeatherBlocks, the Game Master's holds over it). It is turned
// into masks over the world (cloud cover, rain, snow, fog, dust), blurred so blocks blend at their edges, and read by:
//   - cloud shadows: an invisible sheet high over the land that only casts shadows, cut into drifting pixel clouds
//     where the cover is (so overcast land lies in shade and a clear valley beside it in sun);
//   - rain, snow and dust: particles in a box round the view, each shown only where its mask says;
//   - fog banks: low stacked sheets, shown where the fog mask is;
//   - the light at the view's centre: the sun dims under heavy cloud, fog closes in, a storm flashes.
import * as THREE from 'three';
import { C, PAD } from './worldmap.js';
import { vnoise } from './noise.js';
import { GROUND_WX } from './terrain.js';
import { TREE_WIND } from './trees.js';

// cloud cover, rain, snow, fog, dust, sun dimming, wind (cloud drift), hail, heat, blown leaves
const LOOK = {
  clear: [.04, 0, 0, 0, 0, 0, 1],
  cloudy: [.42, 0, 0, 0, 0, .12, 1],
  overcast: [.9, 0, 0, .1, 0, .4, 1],
  rain: [.85, .55, 0, .12, 0, .45, 1.3],
  heavy_rain: [.95, 1, 0, .25, 0, .55, 1.6],
  storm: [1, 1, 0, .2, 0, .65, 2.4],
  snow: [.8, 0, .6, .15, 0, .4, 1],
  blizzard: [.95, 0, 1, .55, 0, .55, 2.6],
  fog: [.3, 0, 0, 1, 0, .3, .5],
  wind: [.35, 0, 0, 0, .15, .1, 3, 0, 0, 1],
  hail: [.9, .45, 0, .1, 0, .5, 1.6, 1],
  sandstorm: [.25, 0, 0, .3, 1, .4, 3],
  heat_wave: [0, 0, 0, 0, 0, -.1, .6, 0, 1],
};
const N = 10;


// The mask read between cell centres by hand (some GPUs fetch it nearest, which leaves cell-shaped stairs).
const MASK_AT = `vec4 maskAt(sampler2D m, vec2 uv, vec2 size){ vec2 p = uv * size - .5, i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  vec2 a = (i + .5) / size, d = 1. / size;
  return mix(mix(texture2D(m, a), texture2D(m, a + vec2(d.x, 0.)), f.x), mix(texture2D(m, a + vec2(0., d.y)), texture2D(m, a + d), f.x), f.y); }`;

export function build(W, { scene, sun, hemi, ambient, day }) {
  const GW = W.UW / C, GH = W.UH / C;
  const cells = GW * GH;
  // per padded cell, each of the N channels
  const field = new Float32Array(cells * N);
  const maskData = new Uint8Array(cells * 4), dustData = new Uint8Array(cells * 4);
  const mask = new THREE.DataTexture(maskData, GW, GH, THREE.RGBAFormat);
  const dust = new THREE.DataTexture(dustData, GW, GH, THREE.RGBAFormat);
  for (const t of [mask, dust]) { t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.flipY = false; t.needsUpdate = true; }
  const group = new THREE.Group(); group.name = 'weather';
  let any = false;

  // ---- cloud shadows: an invisible sheet that casts pixel-cloud shadows where the cover is. Its own depth
  // shader cuts the clouds out (half-unit pixels of drifting noise under the cover mask), so they stay crisp
  // at any zoom and drift without repainting anything.
  const wxU = { value: new THREE.Vector2(W.UW, W.UH) };
  const cloudU = { uMask: { value: mask }, uWorld: wxU, uDrift: { value: new THREE.Vector2() }, uShift: { value: new THREE.Vector2() } };
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(W.UW + 80, W.UH + 80), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  sheet.rotation.x = -Math.PI / 2; sheet.position.set(W.UW / 2, 34, W.UH / 2);
  sheet.castShadow = true; sheet.receiveShadow = false; sheet.frustumCulled = false; sheet.renderOrder = -10;
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  depth.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, cloudU);
    sh.vertexShader = 'varying vec2 vCloudXZ;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vCloudXZ = (modelMatrix * vec4(transformed, 1.)).xz;');
    sh.fragmentShader = `varying vec2 vCloudXZ; uniform sampler2D uMask; uniform vec2 uWorld, uDrift, uShift;
      float ch(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float cn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(ch(i), ch(i + vec2(1, 0)), f.x), mix(ch(i + vec2(0, 1)), ch(i + 1.), f.x), f.y); }
      ${MASK_AT}
      ` + sh.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        vec2 g = floor((vCloudXZ - uShift) * 4.) / 4.;          // the ground this bit of sheet shades, in quarter-unit pixels (the ground textures' own)
        // read the cover a little off where it is (warped by noise), so a bank's rim wanders instead of tracing cells
        vec2 warp = (vec2(cn(g / 9.7), cn(g / 9.7 + 33.)) - .5) * 16. + (vec2(cn(g / 3.9 + 71.), cn(g / 3.9 + 5.)) - .5) * 7. + (vec2(cn(g / 1.6 + 13.), cn(g / 1.6 + 57.)) - .5) * 2.5;   // wide enough that a block's straight side never shows (a square shadow edge still read in a wind, 2027-01-02)
        float cover = maskAt(uMask, (g + warp) / uWorld, uWorld / ${C.toFixed(1)}).r;
        vec2 q = g - uDrift;
        // each octave turned a different way: value noise cut low keeps its lattice's straight sides and right angles
        // (a cloud shadow with a square corner in a wind, 2027-01-02)
        vec2 q1 = mat2(.8, -.6, .6, .8) * q, q2 = mat2(.34, .94, -.94, .34) * q, q3 = mat2(-.5, .87, -.87, -.5) * q;
        float n = cn(q1 / 22.) * .5 + cn(q2 / 10. + 17.) * .28 + cn(q3 / 4.3 + 41.) * .14 + cn(q / 1.7 + 9.) * .08;
        // the cover's middle, not its faint blurred fringe, sets the edge: the fringe follows the cell grid
        float c = smoothstep(.15, .72, cover);
        if (c < .02 || n > c * .97) discard;`);
  };
  sheet.customDepthMaterial = depth;
  sheet.visible = false;
  group.add(sheet);
  let drift = 0;

  // ---- precipitation: particles in a box round the view, each shown only where its mask is
  const BOX = 110, TOP = 14; // low over the land, so a shower reads as standing where it is, not across the view
  const center = { value: new THREE.Vector3() };
  const drive = { value: 0 };   // how hard the wind drives the snow sideways where the view is (a blizzard)
  const time = { value: 0 };
  const flash = { value: 0 };
  function particles(count, { kind, color, size, fall, sway, streak }) {
    const geo = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) seeds.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seeds, 4));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false,
      uniforms: { uMask: { value: kind >= 3 ? dust : mask }, uWorld: wxU, uCenter: center, uTime: time, uColor: { value: new THREE.Color(color) }, uSize: { value: size }, uFlash: flash, uDrive: drive },
      vertexShader: `attribute vec4 seed; uniform sampler2D uMask; uniform vec2 uWorld; uniform vec3 uCenter; uniform float uTime, uSize, uDrive;
        varying float vA;
        void main(){
          float B = ${BOX.toFixed(1)}, H = ${TOP.toFixed(1)};
          vec3 p = vec3(seed.x * B, seed.y * H, seed.z * B);
          p.y = mod(p.y - uTime * ${fall.toFixed(2)} * (.8 + seed.w * .4), H);
          p.x = mod(p.x + uTime * ${sway.toFixed(2)} + ${kind === 2 ? 'uDrive * (uTime * 9. + seed.w * 3.) + ' : ''}sin(uTime * 1.3 + seed.w * 40.) * ${(sway * .08 + (kind === 2 ? .6 : 0)).toFixed(2)}, B);
          vec3 w = vec3(uCenter.x - B * .5 + p.x, uCenter.y + p.y - 4., uCenter.z - B * .5 + p.z);
          vec4 m = texture2D(uMask, vec2(w.x / uWorld.x, w.z / uWorld.y));
          // the same edge as the cloud shadows (their middle, not the blurred fringe), so a shower stops where its shade does
          float amount = smoothstep(.2, .75, ${kind === 1 || kind === 4 ? 'm.g' : kind === 2 || kind === 5 ? 'm.b' : 'm.r'});
          vA = step(seed.w, amount) * smoothstep(0., 3., p.y) * smoothstep(H, H - 4., p.y);
          vec4 mv = modelViewMatrix * vec4(w, 1.);
          gl_Position = projectionMatrix * mv;
          // a drop right by a close camera stays a streak, not a slab as tall as a house (Sonnet 1920s playtest, 2026-12-23)
          gl_PointSize = vA > 0. ? min(uSize * (300. / -mv.z), 28.) : 0.;
          if (vA <= 0.) gl_Position = vec4(2., 2., 2., 1.);
        }`,
      fragmentShader: `uniform vec3 uColor; uniform float uFlash; varying float vA;
        void main(){ vec2 q = gl_PointCoord - .5; ${streak ? 'if (abs(q.x + q.y * .18) > .06) discard;' : 'if (max(abs(q.x), abs(q.y)) > .42) discard;'}
          gl_FragColor = vec4(uColor * (1. + uFlash * 2.), vA * ${streak ? '.7' : kind === 3 ? '.35' : kind === 5 ? '.9' : '.85'}); }`,
    });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 5;
    return pts;
  }
  const rain = particles(22000, { kind: 1, color: day ? 0xaec4dc : 0x6c7c98, size: 2.4, fall: 30, sway: 2, streak: true });
  const snow = particles(10000, { kind: 2, color: 0xf4f8ff, size: .55, fall: 3.2, sway: 1.2 });
  const sand = particles(7000, { kind: 3, color: 0xd8b07a, size: .5, fall: 1.5, sway: 26 });
  // hail: hard white pellets falling fast, drawn among the rain (hail brings less of it); wind: leaves and bits blown across
  const hail = particles(5000, { kind: 4, color: 0xeef4fa, size: .42, fall: 26, sway: 1 });
  const leaves = particles(3000, { kind: 5, color: 0xd0a450, size: .6, fall: .9, sway: 16 });
  group.add(rain, snow, sand, hail, leaves);

  // ---- lightning: a jagged pixel bolt from the cloud to the ground with each flash, somewhere in the storm near the view
  const BOLT = 3000, boltGeo = new THREE.BufferGeometry(); boltGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(BOLT * 3), 3)); boltGeo.setDrawRange(0, 0);
  const boltMat = new THREE.PointsMaterial({ color: 0xf4f8ff, size: 4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const boltGlow = new THREE.PointsMaterial({ color: 0x8fa8ff, size: 10, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
  const bolts = new THREE.Points(boltGeo, boltMat), boltHalo = new THREE.Points(boltGeo, boltGlow);
  bolts.frustumCulled = boltHalo.frustumCulled = false; bolts.renderOrder = 9; boltHalo.renderOrder = 8; group.add(boltHalo, bolts);
  function strike(tgt) {
    let x0 = 0, z0 = 0, ok = false;   // near the middle of the view first, then anywhere round it
    for (let i = 0; i < 30 && !ok; i++) { x0 = tgt.x + (Math.random() - .5) * (i < 15 ? 24 : 44); z0 = tgt.z + (Math.random() - .5) * (i < 15 ? 12 : 26); const cx = Math.floor(x0 / C), cy = Math.floor(z0 / C); ok = cx >= 0 && cy >= 0 && cx < GW && cy < GH && field[(cy * GW + cx) * N + 1] > .8 && field[(cy * GW + cx) * N + 6] > 2; }
    if (!ok) return;
    const a = boltGeo.attributes.position.array, gy = Math.max(0, W.heightAt(x0, z0)); let n = 0;
    const run = (x, y, z, toY, branch) => {
      while (y > toY && n < BOLT) {
        const ny = y - (.4 + Math.random() * 1.1), nx = x + (Math.random() - .5) * 2.4, nz = z + (Math.random() - .5) * 1.2, k = Math.ceil(Math.hypot(y - ny, nx - x) / .06);
        for (let i = 0; i < k && n < BOLT; i++, n++) { const f = i / k; a.set([x + (nx - x) * f, y + (ny - y) * f, z + (nz - z) * f], n * 3); }
        if (branch && Math.random() < .2) run(nx, ny, nz, ny - 2 - Math.random() * 4, false);
        x = nx; y = ny; z = nz;
      }
    };
    run(x0 + (Math.random() - .5) * 4, gy + 15, z0, gy, true);
    boltGeo.setDrawRange(0, n); boltGeo.attributes.position.needsUpdate = true;
  }

  // ---- fog banks: soft puffs lying on the land (its own height, so they hug valleys and shores), laid
  // out where the fog mask is each time the weather is set, drifting slowly
  const PUFFS = 14000;
  const puffGeo = new THREE.BufferGeometry();
  const puffAt = new Float32Array(PUFFS * 3), puffSeed = new Float32Array(PUFFS * 2);
  puffGeo.setAttribute('position', new THREE.BufferAttribute(puffAt, 3));
  puffGeo.setAttribute('seed', new THREE.BufferAttribute(puffSeed, 2));
  const puffs = new THREE.Points(puffGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: { uTime: time, uColor: { value: new THREE.Color(day ? 0xdde3ec : 0x5a6480) } },
    vertexShader: `attribute vec2 seed; uniform float uTime; varying float vA, vS;
      void main(){
        vec3 p = position + vec3(sin(uTime * .07 + seed.x * 6.28) * 1.6, 0., cos(uTime * .05 + seed.x * 9.) * 1.2);
        vA = seed.y;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (9. + seed.x * 8.) * (300. / -mv.z); vS = gl_PointSize;
      }`,
    fragmentShader: `uniform vec3 uColor; varying float vA, vS;
      void main(){
        float st = max(12., vS / 4.);   // steps of about four screen pixels (the map's own), not twelve across however near the puff is: near puffs drew a coarse grid
        vec2 q = floor(gl_PointCoord * st) / st - .5 + .5 / st;          // stepped, so the puffs keep the map's pixels
        float r = dot(q, q) * 4.;
        if (r > 1.) discard;
        gl_FragColor = vec4(uColor, (1. - r) * (1. - r) * vA);
      }`,
  }));
  puffs.frustumCulled = false; puffs.renderOrder = 6;
  group.add(puffs);
  function layFog() {
    let n = 0;
    for (let y = 0; y < GH && n < PUFFS; y++) for (let x = 0; x < GW && n < PUFFS; x++) {
      const fog = field[(y * GW + x) * N + 3];
      if (fog < .12) continue;
      // a storm's or a shower's thin mist lies only over open water, never as pale smudges on fields
      if (fog < .3 && W.heightAt((x + .5) * C, (y + .5) * C) > .02) continue;
      for (let k = Math.round(fog * 26); k > 0 && n < PUFFS; k--, n++) {
        const wx = (x + Math.random()) * C, wz = (y + Math.random()) * C;
        puffAt.set([wx, Math.max(0, W.heightAt(wx, wz)) + .5 + Math.random() * 1.6, wz], n * 3);
        puffSeed.set([Math.random(), .035 + fog * .05], n * 2);
      }
    }
    puffGeo.setDrawRange(0, n);
    puffGeo.attributes.position.needsUpdate = puffGeo.attributes.seed.needsUpdate = true;
  }

  scene.add(group);
  const base = { sun: sun.intensity, hemi: hemi?.intensity ?? 0, amb: ambient?.intensity ?? 0, fogNear: scene.fog?.near ?? 60, fogFar: scene.fog?.far ?? 140, fogColor: scene.fog?.color.clone() };
  const grey = new THREE.Color(day ? 0x9aa3ad : 0x1c2230), white = new THREE.Color(0xe6ebf0), haze = new THREE.Color(day ? 0xf0dcb4 : 0x3a3020);
  const here = new Float32Array(N);
  let lightning = 0, nextBolt = 0;

  /** Weather per map cell (`types`, row by row, `width` x `height`): masks rebuilt, blended at block edges. */
  function set(weather) {
    group.userData.set = { cells: weather?.types?.length ?? 0, kinds: [...new Set(weather?.types ?? [])] };
    any = false;
    if (!weather?.types?.length) { field.fill(0); }
    else {
      const raw = new Float32Array(cells * N);
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const cx = Math.max(0, Math.min(weather.width - 1, x - PAD)), cy = Math.max(0, Math.min(weather.height - 1, y - PAD));
        const look = LOOK[weather.types[cy * weather.width + cx]] ?? LOOK.clear;
        raw.set(look, (y * GW + x) * N);
      }
      // blur twice (radius 2) so a block's weather fades into the next over a few cells
      const tmp = new Float32Array(cells * N);
      const pass = (src, dst, dx, dy) => {
        for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) for (let k = 0; k < N; k++) {
          let s = 0, n = 0;
          for (let o = -2; o <= 2; o++) { const xx = x + o * dx, yy = y + o * dy; if (xx < 0 || yy < 0 || xx >= GW || yy >= GH) continue; s += src[(yy * GW + xx) * N + k]; n++; }
          dst[(y * GW + x) * N + k] = s / n;
        }
      };
      pass(raw, tmp, 1, 0); pass(tmp, field, 0, 1);
    }
    // the haunted condition: whatever the weather, thin mist banks lie in patches over the land and a grey sky hangs low
    if (W.data?.variant === 'haunted') for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const f = (y * GW + x) * N, m = Math.max(0, vnoise(x * .22, y * .22, 771) - .42) * 1.1;
      field[f] = Math.max(field[f], .45); field[f + 3] = Math.max(field[f + 3], Math.min(.38, m)); field[f + 5] = Math.max(field[f + 5], .15); }
    for (let i = 0; i < cells; i++) {
      const f = i * N, b = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255);
      maskData.set([b(field[f]), b(field[f + 1]), b(field[f + 2]), b(field[f + 3])], i * 4);
      dustData.set([b(field[f + 4]), b(field[f + 7]), b(field[f + 9]), 255], i * 4);
      if (field[f] > .1 || field[f + 1] > .05 || field[f + 2] > .05 || field[f + 3] > .05 || field[f + 4] > .05 || field[f + 7] > .05 || field[f + 8] > .05 || field[f + 9] > .05) any = true;
    }
    mask.needsUpdate = dust.needsUpdate = true;
    GROUND_WX.uWxMask.value = mask; GROUND_WX.uWxWorld.value.set(W.UW, W.UH); GROUND_WX.uWxOn.value = any ? 1 : 0;
    sheet.visible = any;
    layFog();
    group.visible = any;
  }

  let lastT = 0;
  function tick(t, cam, tgt) {
    // everything below goes by the time since the last draw, counted in sixtieths of a second (the map draws less often at rest)
    const f = Math.max(0, Math.min(15, (t - lastT) * 60)); lastT = t;
    time.value = t;
    if (!tgt) return;
    center.value.set(tgt.x, tgt.y, tgt.z);
    // the cloud sheet sits up-sun of the land, so each cloud's shadow falls on the cells it covers
    const k = (sheet.position.y - tgt.y) / Math.max(1, sun.position.y - tgt.y);
    sheet.position.x = W.UW / 2 + (sun.position.x - tgt.x) * k; sheet.position.z = W.UH / 2 + (sun.position.z - tgt.z) * k;
    cloudU.uShift.value.set(sheet.position.x - W.UW / 2, sheet.position.z - W.UH / 2);
    // the weather where the view is
    const cx = Math.max(0, Math.min(GW - 1, Math.floor(tgt.x / C))), cy = Math.max(0, Math.min(GH - 1, Math.floor(tgt.z / C)));
    for (let k = 0; k < N; k++) here[k] += (field[(cy * GW + cx) * N + k] - here[k]) * (1 - .97 ** f);
    // clouds drift with the wind; repainted a few times a second
    drift += (.6 + here[6] * .9) * f / 60;
    // the woods lean in a strong wind (a storm, a gale, a blizzard): still in a breeze
    { const tw = TREE_WIND.uTreeWind.value; tw.x += f / 60; tw.y += (Math.min(1, Math.max(0, (here[6] - 1.1) / 1.6)) - tw.y) * (1 - .97 ** f); }
    cloudU.uDrift.value.set(drift, drift * .3);
    // storm lightning: a flash now and then while a storm is over the view
    const storm = Math.max(0, here[1] - .8) * 5 * Math.max(0, here[6] - 2);
    if (storm > .2 && t > nextBolt && !group.userData.hold) { lightning = 1; strike(tgt); nextBolt = t + 3 + Math.random() * 7 / storm; }
    if (!group.userData.hold) lightning *= .86 ** f; flash.value = lightning;   // userData.hold keeps a bolt lit for review stills
    boltMat.opacity = lightning > .35 ? 1 : 0; boltGlow.opacity = lightning > .35 ? .5 : 0;
    drive.value = Math.max(0, here[2] - .6) * Math.max(0, here[6] - 1.2) * 1.2;   // only a blizzard (deep snow and strong wind)
    const dim = Math.max(-.15, here[5]);
    sun.intensity = base.sun * (1 - dim) + lightning * 2;
    if (hemi) hemi.intensity = base.hemi * (1 - dim * .35) + lightning * 1.5;
    if (ambient) ambient.intensity = base.amb * (1 + dim * .2);
    if (scene.fog && base.fogColor) {
      const thick = Math.min(1, here[3] + here[4] * .8 + drive.value * .5);
      scene.fog.color.copy(base.fogColor).lerp(grey, Math.min(1, dim * .8 + thick * .6));
      if (day) scene.fog.color.lerp(white, Math.min(.85, drive.value * 1.4));   // a blizzard whites out the distance
      scene.fog.color.lerp(haze, here[8] * .35);   // a heat wave: a warm, washed-out distance
      scene.fog.near = base.fogNear * (1 - thick * .6); scene.fog.far = base.fogFar * (1 - thick * .45);
      if (scene.background?.isColor) scene.background.copy(scene.fog.color);
    }
  }

  /** The fog distances the scene fits to the zoom are the weather's base. */
  function refit() { if (scene.fog) { base.fogNear = scene.fog.near; base.fogFar = scene.fog.far; } }

  set(null);
  /** How lively the weather at the view is: 2 a lightning flash, 1 rain, snow or dust falling, 0 still. */
  const motion = () => (lightning > .03 ? 2 : here[1] + here[2] + here[4] + here[7] + here[8] + here[9] > .05 ? 1 : 0);
  group.userData.strike = (tgt) => { lightning = 1; strike(tgt); };
  /** How strong a heat wave is where the view is, 0..1 (the heat shimmer pass reads it). */
  const heat = () => here[8];
  return { group, set, tick, refit, motion, heat };
}
