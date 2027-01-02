// Space weather on the 3D star map (owner, 2027-01-01: space gets weather too). The Engine gives a weather per map
// cell as on a planet's map (worldWeatherBlocks: ion storms and nebula surges in nebulae, debris showers in asteroid
// fields, lensing and radiation in gravity wells, flares near stars). Each kind is a mask over the map, blurred so
// blocks blend at their edges, and drawn in the star map's stepped pixel style, low over the floor and local:
//   - ion storm: violet pixel clouds with white-blue arcs crackling between them now and then;
//   - nebula surge: the nebula's gas thickening into slow glowing banks;
//   - debris shower: small rocks streaking across on one heading;
//   - solar flare: the nearest star's glow swelling in stepped rings and the light warming;
//   - radiation: green motes rising and a faint stepped ring round the belt;
//   - gravity lensing: thin rings rippling out from the well's heart.
// Same API as weather.js: build() returns { group, set, tick, refit, motion }.
import * as THREE from 'three';
import { C, PAD, LID } from './worldmap.js';

const KINDS = ['ion_storm', 'nebula_surge', 'debris_shower', 'solar_flare', 'radiation', 'gravity_lensing'];
const N = KINDS.length;

export function build(W, { scene, sun, hemi, ambient, floorH, renderer, stars = [], wells = [] }) {
  const GW = W.UW / C, GH = W.UH / C, cells = GW * GH;
  const field = new Float32Array(cells * N);
  const maskData = new Uint8Array(cells * 4), mask2Data = new Uint8Array(cells * 4);
  const mask = new THREE.DataTexture(maskData, GW, GH, THREE.RGBAFormat), mask2 = new THREE.DataTexture(mask2Data, GW, GH, THREE.RGBAFormat);
  for (const t of [mask, mask2]) { t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.flipY = false; t.needsUpdate = true; }
  const group = new THREE.Group(); group.name = 'space-weather';
  const floor = (x, z) => (floorH ? floorH(x, z) : 0);
  const time = { value: 0 }, center = { value: new THREE.Vector3() }, flash = { value: 0 }, wxU = { value: new THREE.Vector2(W.UW, W.UH) };
  // screen pixels per map texel (the floor and nebulae are drawn at 16 texels a unit), so every point below is a whole
  // number of the map's own pixels at any zoom and screen size, never finer than the ground under it
  const tx = { value: 1.5 }, TEX = 16;

  // ---- clouds (ion storm, nebula surge, radiation haze): flat sheets drawn in the nebulae's pixel grain (16 pixels a
  // unit, drifting noise, ordered dither at every edge), each showing its cloud only where its mask is, so a storm is a
  // few uneven masses over its patch rather than stamped blobs
  const CLOUD_GLSL = `
    float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * vn(p); p = p * 2.03 + 17.; a *= .5; } return v / .9375; }
    float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
    float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }`;
  function cloudSheet(y, tex, channel, { colA, colB, alpha, scale, speed, th, seed, blend = THREE.NormalBlending, flashy = 0 }) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(W.UW, W.UH, 24, 16), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, blending: blend,
      uniforms: { uMask: { value: tex }, uWorld: wxU, uTime: time, uFlash: flash, uA: { value: new THREE.Color(colA) }, uB: { value: new THREE.Color(colB) } },
      vertexShader: 'varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec3 vWP; uniform sampler2D uMask; uniform vec2 uWorld; uniform float uTime, uFlash; uniform vec3 uA, uB; ${CLOUD_GLSL}
        void main(){
          vec2 tc = floor(vWP.xz * 16.), tp = (tc + .5) / 16.; float by = bayer4(tc);
          // the mask read through the same wide sway as the nebula's own (space.js warp), so the weather's patch has bays and
          // capes rather than the straight sides of its map block (recheck 2027-01-02: a long slanted edge by Veldrassol)
          vec2 sw = tp + (vec2(vn(tp * .21), vn(tp * .21 + 41.)) - .5) * 3.4 + (vec2(vn(tp * .06 + 7.), vn(tp * .06 + 83.)) - .5) * 9.;
          float m = texture2D(uMask, sw / uWorld).${channel};
          vec2 bd = smoothstep(vec2(0.), vec2(9.), sw) * smoothstep(vec2(0.), vec2(9.), uWorld - sw); m *= bd.x * bd.y;   // thin out toward the map's border, as the nebula does, not a straight cut there
          if (m < .02) discard;
          vec2 q = tp * ${scale.toFixed(3)} + vec2(uTime * ${speed.toFixed(3)}, uTime * ${(speed * .4).toFixed(3)}) + ${seed.toFixed(1)};
          float w = fbm(q * .5), d = fbm(q + vec2(w * 2.1, -w * 1.6));
          float dens = d + m * .3 - .2 + (by - .5) * .12;   // the noise shapes the masses; the mask only fades them out at the patch's edge
          if (dens < ${th.toFixed(2)}) discard;
          // the mask's edge ragged by the noise, or a sheet ends in one straight line where its ground stops (space playtest 2027-01-02)
          float edge = smoothstep(.05, .5, m + (w - .5) * .5 + (by - .5) * .08); if (edge < .03) discard;
          vec3 c = mix(uA, uB, smoothstep(.45, .8, fbm(q * .7 + 31.)));
          c *= 1. + uFlash * ${flashy.toFixed(1)} * step(.55, d);
          gl_FragColor = vec4(c, ${alpha.toFixed(2)} * edge * smoothstep(${th.toFixed(2)}, ${(th + .12).toFixed(2)}, dens));
        }`,
    }));
    m.rotation.x = -Math.PI / 2; m.position.set(W.UW / 2, y, W.UH / 2); m.renderOrder = 6; m.frustumCulled = false; group.add(m);
    return m;
  }
  // ion storm: muted indigo masses in two layers, lit from inside when an arc strikes
  cloudSheet(1.9, mask, 'r', { colA: 0x3b3796, colB: 0x7a70d8, alpha: .2, scale: .07, speed: .08, th: .56, seed: 3, flashy: 2.5 });
  cloudSheet(2.6, mask, 'r', { colA: 0x4a46a8, colB: 0x8a80e0, alpha: .14, scale: .11, speed: .12, th: .62, seed: 11, flashy: 3 });
  // nebula surge: the nebula's own pink and teal, brighter and thicker, a little past its edge
  // (brighter and hotter than the calm nebula under it, with a second faster layer, or it reads as the nebula itself: space playtest 2027-01-01)
  cloudSheet(2.1, mask, 'g', { colA: 0xff70d8, colB: 0x60f0e0, alpha: .42, scale: .09, speed: .09, th: .46, seed: 23, blend: THREE.AdditiveBlending });
  cloudSheet(2.9, mask, 'g', { colA: 0xffb0f0, colB: 0xa0fff0, alpha: .24, scale: .16, speed: .2, th: .6, seed: 29, blend: THREE.AdditiveBlending });
  // radiation: a thin lime haze over the belt
  cloudSheet(.9, mask2, 'r', { colA: 0x7ad040, colB: 0xa8f060, alpha: .08, scale: .1, speed: .04, th: .62, seed: 37, blend: THREE.AdditiveBlending });

  // ---- ion arcs: a jagged bolt with a branch or two, a white core two pixels wide with a blue fringe, redrawn at each
  // crackle and gone in a blink
  const ARC = 4000;
  const arcGeo = new THREE.BufferGeometry(); arcGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ARC * 3), 3)); arcGeo.setDrawRange(0, 0);
  const arcMat = new THREE.PointsMaterial({ color: 0xf2f6ff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const glowMat = new THREE.PointsMaterial({ color: 0x5a74ff, size: 4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const arcs = new THREE.Points(arcGeo, arcMat), arcGlow = new THREE.Points(arcGeo, glowMat);
  arcs.frustumCulled = arcGlow.frustumCulled = false; arcs.renderOrder = 8; arcGlow.renderOrder = 7; group.add(arcGlow, arcs);
  function crackle(tgt) {
    const a = arcGeo.attributes.position.array; let n = 0;
    const run = (x, y, z, h, steps, branch) => {
      for (let s = 0; s < steps; s++) {
        h += (Math.random() - .5) * 1.5;   // zigzag: every joint turns hard
        const l = .35 + Math.random() * .5, nx = x + Math.cos(h) * l, nz = z + Math.sin(h) * l, ny = y + (Math.random() - .5) * .3;
        const k = Math.ceil(l / .05);
        for (let i = 0; i < k && n < ARC; i++, n++) { const f = i / k; a.set([x + (nx - x) * f, y + (ny - y) * f, z + (nz - z) * f], n * 3); }
        if (branch && Math.random() < .14) run(nx, ny, nz, h + (Math.random() < .5 ? 1 : -1) * (.6 + Math.random() * .6), 3 + (Math.random() * 4 | 0), false);
        x = nx; z = nz; y = ny;
      }
    };
    for (let b = 0, tries = 0; b < 2 && tries < 40; tries++) {
      const x0 = tgt.x + (Math.random() - .5) * 40, z0 = tgt.z + (Math.random() - .5) * 20;   // round the view, where they can be seen
      if (at(x0, z0, 0) < .4) continue;
      b++; run(x0, floor(x0, z0) + 2 + Math.random() * .8, z0, Math.random() * 6.3, 14 + (Math.random() * 8 | 0), true);
    }
    arcGeo.setDrawRange(0, n); arcGeo.attributes.position.needsUpdate = true;
    return n > 0;
  }

  // ---- debris: rocks streaking on one heading in a box round the view, each shown only where the debris mask is: a warm
  // three-pixel head and a stepped tail of fading two-pixel squares behind it
  const BOX = 110, TOP = 6, DN = 800, TAIL = 12;
  const dSeed = new Float32Array(DN * TAIL * 4), dPos = new Float32Array(DN * TAIL * 3);
  for (let i = 0; i < DN; i++) { const r = [Math.random(), Math.random(), Math.random(), Math.random()]; for (let k = 0; k < TAIL; k++) { dSeed.set(r, (i * TAIL + k) * 4); dPos[(i * TAIL + k) * 3] = k / (TAIL - 1); } }
  const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3)); dGeo.setAttribute('seed', new THREE.BufferAttribute(dSeed, 4));
  const debris = new THREE.Points(dGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uMask: { value: mask }, uWorld: wxU, uCenter: center, uTime: time, uTx: tx },
    vertexShader: `attribute vec4 seed; uniform sampler2D uMask; uniform vec2 uWorld; uniform vec3 uCenter; uniform float uTime, uTx; varying float vA, vHead, vHot;
      void main(){
        float B = ${BOX.toFixed(1)}, back = position.x;
        vec3 p = vec3(mod(seed.x * B + uTime * (7. + seed.w * 5.), B), .6 + seed.y * ${TOP.toFixed(1)}, mod(seed.z * B + uTime * (3. + seed.w * 2.), B));
        vec3 w = vec3(uCenter.x - B * .5 + p.x, uCenter.y + p.y, uCenter.z - B * .5 + p.z);
        float m = texture2D(uMask, vec2(w.x / uWorld.x, w.z / uWorld.y)).b;
        float edge = smoothstep(0., 8., p.x) * smoothstep(B, B - 8., p.x) * smoothstep(0., 8., p.z) * smoothstep(B, B - 8., p.z);
        float vis = step(seed.w * .7 + .2, m) * edge;
        w -= vec3(.92, -.12, .39) * back * (.5 + seed.w * seed.w * 2.2);   // mostly short trails, a few long ones
        vA = vis * (1. - back * .7); vHead = step(back, .01); vHot = step(.75, seed.y);
        vec4 mv = modelViewMatrix * vec4(w, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = vis > 0. ? floor(uTx * (vHead > .5 ? 2.5 : 2.) + .5) : 0.;
        if (vis <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,
    fragmentShader: `varying float vA, vHead, vHot;
      void main(){ if (vA < .02) discard; vec3 c = vHead > .5 ? mix(vec3(1., .72, .38), vec3(1., .92, .7), vHot) : vec3(.8, .56, .38); gl_FragColor = vec4(c, vA * (vHead > .5 ? .9 : .6)); }`,
  }));
  debris.frustumCulled = false; debris.renderOrder = 7; group.add(debris);
  // fine grit drifting on the same heading, one map pixel each, so the field reads as a shower even between streaks
  const GN = 5000, gSeed = new Float32Array(GN * 4); for (let i = 0; i < GN * 4; i++) gSeed[i] = Math.random();
  const gGeo = new THREE.BufferGeometry(); gGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(GN * 3), 3)); gGeo.setAttribute('seed', new THREE.BufferAttribute(gSeed, 4));
  const grit = new THREE.Points(gGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uMask: { value: mask }, uWorld: wxU, uCenter: center, uTime: time, uTx: tx },
    vertexShader: `attribute vec4 seed; uniform sampler2D uMask; uniform vec2 uWorld; uniform vec3 uCenter; uniform float uTime, uTx; varying float vA;
      void main(){
        float B = ${BOX.toFixed(1)};
        vec3 p = vec3(mod(seed.x * B + uTime * (2.5 + seed.w * 2.), B), .4 + seed.y * ${TOP.toFixed(1)}, mod(seed.z * B + uTime * (1. + seed.w), B));
        vec3 w = vec3(uCenter.x - B * .5 + p.x, uCenter.y + p.y, uCenter.z - B * .5 + p.z);
        float m = texture2D(uMask, vec2(w.x / uWorld.x, w.z / uWorld.y)).b;
        vA = step(seed.w * .6 + .1, m) * (.45 + .4 * step(.5, fract(seed.x * 91. + uTime * .7)));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.);
        gl_PointSize = vA > 0. ? max(1., floor(uTx + .5)) : 0.;
        if (vA <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(.78, .62, .5, vA); }`,
  }));
  grit.frustumCulled = false; grit.renderOrder = 7; group.add(grit);

  // ---- radiation: green motes rising slowly off the floor where the mask is (laid like the clouds, so they follow a
  // well's sunken floor)
  const RN = 5000, rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RN * 3), 3)); rGeo.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(RN * 2), 2)); rGeo.setDrawRange(0, 0);
  const motes = new THREE.Points(rGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, uTx: tx },
    vertexShader: `attribute vec2 seed; uniform float uTime, uTx; varying float vA;
      void main(){
        float up = mod(seed.x * 4. + uTime * (.2 + seed.y * .25), 4.);
        vec3 p = position + vec3(0., up, 0.);
        vA = smoothstep(0., .8, up) * smoothstep(4., 2.8, up) * (.5 + .5 * sin(uTime * 3. + seed.x * 50.));
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = floor(uTx * 3. + .5);
      }`,
    fragmentShader: `varying float vA;
      // a small plus of three map pixels a side, a glint rather than a stray square (space playtest 2027-01-01)
      void main(){ vec2 c = floor(gl_PointCoord * 3.); if (c.x != 1. && c.y != 1.) discard; float core = c.x == 1. && c.y == 1. ? 1. : .55;
        gl_FragColor = vec4(mix(vec3(.55, 1., .3), vec3(.9, 1., .75), core - .55), vA * .8 * core); }`,
  }));
  motes.frustumCulled = false; motes.renderOrder = 7; group.add(motes);
  function layMotes() {
    const a = rGeo.attributes.position.array, sd = rGeo.attributes.seed.array; let n = 0;
    for (let y = 0; y < GH && n < RN; y++) for (let x = 0; x < GW && n < RN; x++) {
      const v = field[(y * GW + x) * N + 4]; if (v < .2) continue;
      for (let j = Math.round(v * 20); j > 0 && n < RN; j--, n++) { const wx = (x + Math.random()) * C, wz = (y + Math.random()) * C; a.set([wx, floor(wx, wz) + .2, wz], n * 3); sd.set([Math.random(), Math.random()], n * 2); }
    }
    rGeo.setDrawRange(0, n); rGeo.attributes.position.needsUpdate = rGeo.attributes.seed.needsUpdate = true;
  }

  // ---- flare: a pixel glow card facing the camera round the star, brightening and fading in slow pulses; its size
  // stays fixed so its pixels stay the map's own
  const FLARE = 10;
  const flareTex = (() => {
    const n = FLARE * TEX, cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'), img = g.createImageData(n, n);
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = (x + .5) / n * 2 - 1, dy = (y + .5) / n * 2 - 1, r = Math.hypot(dx, dy);
      const ray = Math.max(0, 1 - Math.min(Math.abs(dx), Math.abs(dy)) * 18) * Math.max(0, 1 - r) * .3;
      const glow = Math.max(0, 1 - r) ** 2.4 + ray;
      const level = Math.floor(glow * 5) / 5, edge = glow * 5 - Math.floor(glow * 5) > (bayer[(y % 4) * 4 + (x % 4)] + .5) / 16 ? .2 : 0;
      const a = glow < .2 ? 0 : Math.min(1, level + edge), k = (y * n + x) * 4;
      const band = 1;
      img.data.set([255, Math.round((225 + 30 * Math.min(1, glow * 1.5)) * band), Math.round((175 + 70 * Math.min(1, glow * 1.5)) * band), Math.round(a * 255)], k);
    }
    g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const flares = [];

  // ---- rings (flare, radiation belt, lensing): one flat disc per patch of cells, its shader drawing stepped rings
  const ringMat = (kind) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, uAmount: { value: 0 }, uPhase: { value: Math.random() * 10 }, uR: { value: 10 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uTime, uAmount, uPhase, uR; varying vec2 vUv;
      void main(){
        float px = uR * ${(2 * TEX).toFixed(1)}; vec2 q = (floor((vUv - .5) * px) + .5) / px;      // the floor's own pixels (16 a unit)
        float r = length(q) * 2.;
        if (r > 1.) discard;
        float a = 0.; vec3 c;
        ${kind === 'flare'
          // a flare: hot shock rings bursting out of the star one after another, fading as they spread
          ? `float an = atan(q.y, q.x), jag = .03 * sin(an * 9. + uPhase) / uR;   // ragged fronts with gaps, not clean orbit circles
             float rr = r + jag, gap = step(-.2, sin(an * 5. + uPhase * 3.) + .5 * sin(an * 13. - uPhase));
             float w1 = .18 + fract(uTime * .3 + uPhase) * .4, w2 = .18 + fract(uTime * .3 + uPhase + .5) * .4,   // each front dies out well inside the star's orbits
                   px1 = 1. / (uR * 16.);   // one map pixel
             float s1 = step(abs(rr - w1), px1 * 2.5) * (1. - (w1 - .18) / .4), s2 = step(abs(rr - w2), px1 * 2.5) * (1. - (w2 - .18) / .4);
             float t1 = step(rr, w1) * step(w1 - px1 * 12., rr) * (1. - (w1 - .18) / .4) * .35, t2 = step(rr, w2) * step(w2 - px1 * 12., rr) * (1. - (w2 - .18) / .4) * .35;
             a = max(s1, s2) * gap * smoothstep(.12, .25, r); c = mix(vec3(1., .5, .15), vec3(1., .9, .55), max(s1, s2));`   // hotter orange than the star's white, from well outside its glow
          : kind === 'radiation'
          // a faint green band at the belt's edge, shimmering
          // (brighter, with a dimmer inner band, as the first one could not be seen: space playtest 2027-01-01)
          ? `float an = atan(q.y, q.x);
             float ring = step(abs(r - .85) * uR, .13) * step(-.3, sin(an * 40. - uTime * .8));
             float inner = step(abs(r - .7) * uR, .04) * step(.2, sin(an * 80. + uTime * .6));
             a = ring * .65 + inner * .3; c = vec3(.5, 1., .4);`
          // lensing: thin faint rings rippling outward from the heart
          : `float an = atan(q.y, q.x), wob = .06 * sin(an * 3. + uTime * .7 + uPhase) + .03 * sin(an * 5. - uTime * .4);   // the rings warp as they go, never true circles like an orbit
             float w = fract((r + wob * .5) * 2.5 - uTime * .2 + uPhase), px1 = .32 / uR;   // two map pixels wide   // a quarter unit: four map pixels
             float lead = step(1. - px1, w);                           // the wave's bright leading edge, one pixel
             float trail = step(1. - px1 * 1.5, w) * (1. - lead);       // and a short dithered fade behind it (wider read as solid bands, space playtest)
             vec2 cell = floor((vUv - .5) * px); float by = fract(cell.x / 2. + cell.y * cell.y * .75);
             float fade = (w - (1. - px1 * 1.5)) / (px1 * .5);
             a = (lead * .28 + trail * step(by, fade * .8) * .1) * smoothstep(1., .3, r) * smoothstep(.08, .22, r); c = vec3(.95, .85, 1.);   // pale lilac-white, apart from the map's blue grid (space playtest 2027-01-01)`}
        gl_FragColor = vec4(c, a * uAmount);
      }`,
  });
  const discs = [];
  function patches(k) {
    const seen = new Uint8Array(cells), out = [];
    for (let i = 0; i < cells; i++) {
      if (seen[i] || field[i * N + k] < .45) continue;
      const list = [i]; seen[i] = 1;
      for (let h = 0; h < list.length; h++) {
        const c = list[h], x = c % GW, y = (c / GW) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
          const j = ny * GW + nx; if (!seen[j] && field[j * N + k] >= .45) { seen[j] = 1; list.push(j); }
        }
      }
      let mx = 0, mz = 0; for (const c of list) { mx += c % GW + .5; mz += ((c / GW) | 0) + .5; } mx /= list.length; mz /= list.length;
      let r = 0; for (const c of list) r = Math.max(r, Math.hypot(c % GW + .5 - mx, ((c / GW) | 0) + .5 - mz));
      out.push({ x: mx * C, z: mz * C, r: (r + 1) * C, n: list.length });
    }
    return out;
  }
  function layDiscs() {
    for (const d of discs) { group.remove(d); d.geometry.dispose(); d.material.dispose(); }
    for (const f of flares) { group.remove(f); f.material.dispose(); }
    discs.length = flares.length = 0;
    const add = (kind, x, z, r, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), ringMat(kind)); m.material.uniforms.uR.value = r; m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 5; m.userData.kind = kind; group.add(m); discs.push(m); };
    // a flare swells round the star whose reach it is in (the patch's nearest star), else the patch's middle
    for (const p of patches(3)) {
      let best = null, bd = Infinity;
      for (const s of stars) { const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < bd) { bd = d; best = s; } }
      const at = best && bd < p.r + 3 * C ? best : p;
      add('flare', at.x, at.z, 5 * C, floor(at.x, at.z) + .3);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .55 }));
      sp.position.set(at.x, floor(at.x, at.z) + 2.5, at.z); sp.renderOrder = 9; sp.userData.phase = Math.random() * 6; group.add(sp); flares.push(sp);
    }
    // lensing rings centre on the well's heart (its black hole), else the patch's middle
    for (const p of patches(5)) {
      let best = null, bd = Infinity;
      for (const w of wells) { const d = Math.hypot(w.x - p.x, w.z - p.z); if (d < bd) { bd = d; best = w; } }
      const at = best && bd < p.r + C ? best : p;
      add('lensing', at.x, at.z, Math.max(2 * C, Math.min(p.r, 4 * C)), floor(p.x, p.z) + .4);   // close round the well: wide rings read as orbit lines (space playtest)
    }
    // the radiation belt's ring round the well (it was never laid, so the belt had no edge: space playtest 2027-01-01)
    for (const p of patches(4)) {
      let best = null, bd = Infinity;
      for (const w of wells) { const d = Math.hypot(w.x - p.x, w.z - p.z); if (d < bd) { bd = d; best = w; } }
      const at = best && bd < p.r + C ? best : p;
      add('radiation', at.x, at.z, Math.max(2.5 * C, Math.min(p.r, 5 * C)), floor(p.x, p.z) + .35);
    }
  }

  // the mask at a point, blurred field, one kind
  function at(x, z, k) { const cx = Math.max(0, Math.min(GW - 1, Math.floor(x / C))), cy = Math.max(0, Math.min(GH - 1, Math.floor(z / C))); return field[(cy * GW + cx) * N + k]; }

  scene.add(group);
  const base = { sun: sun.intensity, sunColor: sun.color.clone(), hemi: hemi?.intensity ?? 0, amb: ambient?.intensity ?? 0, fogNear: scene.fog?.near ?? 80, fogFar: scene.fog?.far ?? 200, fogColor: scene.fog?.color.clone() };
  const warm = new THREE.Color(0xffd6a0), haze = new THREE.Color(0x24163a);
  const here = new Float32Array(N);
  let any = false, bolt = 0, nextBolt = 0;

  /** Weather per map cell (`types`, row by row, `width` x `height`). Planet weathers are not drawn here. */
  function set(weather) {
    group.userData.set = { cells: weather?.types?.length ?? 0, kinds: [...new Set(weather?.types ?? [])] };
    field.fill(0); any = false;
    if (weather?.types?.length) {
      const raw = new Float32Array(cells * N);
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const cx = Math.max(0, Math.min(weather.width - 1, x - PAD)), cy = Math.max(0, Math.min(weather.height - 1, y - PAD));
        const k = KINDS.indexOf(weather.types[cy * weather.width + cx]); if (k >= 0) raw[(y * GW + x) * N + k] = 1;
      }
      const tmp = new Float32Array(cells * N);
      const pass = (src, dst, dx, dy) => { for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) for (let k = 0; k < N; k++) { let s = 0, n = 0; for (let o = -2; o <= 2; o++) { const xx = x + o * dx, yy = y + o * dy; if (xx < 0 || yy < 0 || xx >= GW || yy >= GH) continue; s += src[(yy * GW + xx) * N + k]; n++; } dst[(y * GW + x) * N + k] = s / n; } };
      pass(raw, tmp, 1, 0); pass(tmp, field, 0, 1);
      // each weather stays on its own ground (a cell of it or next to it): a surge on the nebula, debris in the field,
      // radiation in the well, though the block it came in spills past them
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const near = (look) => { let v = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (W.cl(x + dx, y + dy) === look) v = Math.max(v, dx || dy ? .3 : 1); return v; };
        const f = (y * GW + x) * N;
        field[f + 1] *= near(LID.nebula); field[f + 2] *= near(LID.asteroids); field[f + 4] *= near(LID.gravity_well);
      }
    }
    const b = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255);
    for (let i = 0; i < cells; i++) {
      const f = i * N;
      maskData.set([b(field[f]), b(field[f + 1]), b(field[f + 2]), b(field[f + 3])], i * 4);
      mask2Data.set([b(field[f + 4]), b(field[f + 5]), 0, 255], i * 4);
      for (let k = 0; k < N; k++) if (field[f + k] > .05) any = true;
    }
    mask.needsUpdate = mask2.needsUpdate = true;
    layMotes();
    layDiscs();
    group.visible = any;
  }

  let lastT = 0;
  function tick(t, cam, tgt) {
    const f = Math.max(0, Math.min(15, (t - lastT) * 60)); lastT = t;
    time.value = t;
    if (!tgt || !any) return;
    if (cam?.isPerspectiveCamera) { const h = renderer ? renderer.domElement.height : innerHeight, d = cam.position.distanceTo(tgt);
      tx.value = Math.max(1, h / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * d) / TEX);
      arcMat.size = Math.max(2, Math.round(tx.value * 1.5)); glowMat.size = Math.round(arcMat.size * 2); }
    center.value.set(tgt.x, tgt.y, tgt.z);
    for (let k = 0; k < N; k++) here[k] += (at(tgt.x, tgt.z, k) - here[k]) * (1 - .97 ** f);
    // ion arcs: a crackle now and then while a storm is in view
    if (here[0] > .25 && t > nextBolt && !group.userData.hold) { if (crackle(tgt)) bolt = 1; nextBolt = t + 1 + Math.random() * 3 / here[0]; }
    if (!group.userData.hold) bolt *= .93 ** f;   // userData.hold keeps an arc lit for review stills
    arcMat.opacity = bolt * .9; glowMat.opacity = bolt * .18; flash.value = bolt * .6;
    for (const d of discs) d.material.uniforms.uAmount.value = 1;
    for (const f of flares) { const pulse = .5 + .5 * Math.sin(t * .8 + f.userData.phase); f.scale.setScalar(FLARE); f.material.opacity = .3 + pulse * .45; }
    // the light where the view is: a flare warms and brightens it, a surge and a storm close the view in
    const flare = here[3];
    sun.intensity = base.sun * (1 + flare * .35) + bolt * .8;
    sun.color.copy(base.sunColor).lerp(warm, flare * .5);
    if (hemi) hemi.intensity = base.hemi * (1 - here[1] * .2) + bolt * .6;
    if (ambient) ambient.intensity = base.amb * (1 + flare * .3);
    if (scene.fog && base.fogColor) {
      const thick = Math.min(1, here[1] * .9 + here[0] * .4);
      scene.fog.color.copy(base.fogColor).lerp(haze, thick * .12);
      scene.fog.near = base.fogNear * (1 - thick * .45); scene.fog.far = base.fogFar * (1 - thick * .3);
      if (scene.background?.isColor) scene.background.copy(scene.fog.color);
    }
  }

  function refit() { if (scene.fog) { base.fogNear = scene.fog.near; base.fogFar = scene.fog.far; } }

  group.userData.crackle = (tgt) => { if (crackle(tgt)) bolt = 1; };
  set(null);
  /** How lively the weather at the view is: 2 an arc, 1 something moving, 0 still. */
  const motion = () => (bolt > .03 ? 2 : any ? 1 : 0);
  return { group, set, tick, refit, motion };
}
