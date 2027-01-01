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
import { C, PAD } from './worldmap.js';

const KINDS = ['ion_storm', 'nebula_surge', 'debris_shower', 'solar_flare', 'radiation', 'gravity_lensing'];
const N = KINDS.length;

export function build(W, { scene, sun, hemi, ambient, floorH, stars = [], wells = [] }) {
  const GW = W.UW / C, GH = W.UH / C, cells = GW * GH;
  const field = new Float32Array(cells * N);
  const maskData = new Uint8Array(cells * 4), mask2Data = new Uint8Array(cells * 4);
  const mask = new THREE.DataTexture(maskData, GW, GH, THREE.RGBAFormat), mask2 = new THREE.DataTexture(mask2Data, GW, GH, THREE.RGBAFormat);
  for (const t of [mask, mask2]) { t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.flipY = false; t.needsUpdate = true; }
  const group = new THREE.Group(); group.name = 'space-weather';
  const floor = (x, z) => (floorH ? floorH(x, z) : 0);
  const time = { value: 0 }, center = { value: new THREE.Vector3() }, flash = { value: 0 }, wxU = { value: new THREE.Vector2(W.UW, W.UH) };

  // ---- clouds (ion storm, nebula surge): stepped pixel puffs laid where the mask is, drifting slowly
  const PUFFS = 9000;
  function puffLayer(color, blend, size) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PUFFS * 3), 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(PUFFS * 2), 2));
    const pts = new THREE.Points(geo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, blending: blend,
      uniforms: { uTime: time, uColor: { value: new THREE.Color(color) }, uFlash: flash },
      vertexShader: `attribute vec2 seed; uniform float uTime; varying float vA, vS;
        void main(){
          vec3 p = position + vec3(sin(uTime * .05 + seed.x * 6.28) * 1.8, sin(uTime * .3 + seed.x * 20.) * .12, cos(uTime * .04 + seed.x * 9.) * 1.4);
          vA = seed.y; vS = seed.x;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (${size.toFixed(1)} + seed.x * ${(size * .8).toFixed(1)}) * (300. / -mv.z);
        }`,
      fragmentShader: `uniform vec3 uColor; uniform float uFlash; varying float vA, vS;
        void main(){
          vec2 cell = floor(gl_PointCoord * 14.), q = cell / 14. - .46;   // stepped, so the clouds keep the map's pixels
          float r = dot(q, q) * 4.;
          if (r > 1.) discard;
          // ordered dither at the edge instead of a soft fade, as the nebulae and coronas are drawn
          vec2 b = mod(cell, 4.);
          float bayer = (mod(b.x + b.y * 4. + b.x * 2., 16.) + .5) / 16.;
          if ((1. - r) * 1.6 < bayer) discard;
          gl_FragColor = vec4(uColor * (1. + uFlash * 1.5 * step(.5, vS)), vA);
        }`,
    }));
    pts.frustumCulled = false; pts.renderOrder = 6; geo.setDrawRange(0, 0); group.add(pts);
    return pts;
  }
  const ionClouds = puffLayer(0x5a5ad0, THREE.AdditiveBlending, 7);
  const surgeClouds = puffLayer(0x6c4a92, THREE.NormalBlending, 10);
  const radClouds = puffLayer(0x2c8a48, THREE.AdditiveBlending, 8);
  function lay(pts, k, per, height, opacity) {
    const at = pts.geometry.attributes.position.array, sd = pts.geometry.attributes.seed.array; let n = 0;
    for (let y = 0; y < GH && n < PUFFS; y++) for (let x = 0; x < GW && n < PUFFS; x++) {
      const v = field[(y * GW + x) * N + k]; if (v < .15) continue;
      for (let j = Math.round(v * per); j > 0 && n < PUFFS; j--, n++) {
        const wx = (x + Math.random()) * C, wz = (y + Math.random()) * C;
        at.set([wx, floor(wx, wz) + .8 + Math.random() * height, wz], n * 3); sd.set([Math.random(), opacity * (.5 + v * .5)], n * 2);
      }
    }
    pts.geometry.setDrawRange(0, n); pts.geometry.attributes.position.needsUpdate = pts.geometry.attributes.seed.needsUpdate = true;
  }

  // ---- ion arcs: a few jagged white-blue arcs between the clouds, drawn as runs of square pixels, redrawn at each crackle
  const ARC = 2400;
  const arcGeo = new THREE.BufferGeometry(); arcGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ARC * 3), 3)); arcGeo.setDrawRange(0, 0);
  const arcMat = new THREE.PointsMaterial({ color: 0xdce8ff, size: 4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const arcs = new THREE.Points(arcGeo, arcMat); arcs.frustumCulled = false; arcs.renderOrder = 8;
  const glowMat = new THREE.PointsMaterial({ color: 0x6a78ff, size: 11, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const arcGlow = new THREE.Points(arcGeo, glowMat); arcGlow.frustumCulled = false; arcGlow.renderOrder = 7; group.add(arcGlow, arcs);
  function crackle(tgt) {
    const a = arcGeo.attributes.position.array; let n = 0;
    for (let b = 0, tries = 0; b < 3 && tries < 40; tries++) {
      const x0 = tgt.x + (Math.random() - .5) * 56, z0 = tgt.z + (Math.random() - .5) * 30;   // round the view, where they can be seen
      if (at(x0, z0, 0) < .4) continue;
      b++; let x = x0, z = z0, y = floor(x, z) + 1.5 + Math.random() * 2; const h = Math.random() * 6.3;
      for (let s = 0; s < 9; s++) {
        const nx = x + Math.cos(h) * 1.1 + (Math.random() - .5) * 2.2, nz = z + Math.sin(h) * 1.1 + (Math.random() - .5) * 2.2, ny = y + (Math.random() - .5) * .7;
        const steps = Math.ceil(Math.hypot(nx - x, nz - z, ny - y) / .12);
        for (let k = 0; k < steps && n < ARC; k++, n++) { const f = k / steps; a.set([x + (nx - x) * f, y + (ny - y) * f, z + (nz - z) * f], n * 3); }
        x = nx; z = nz; y = ny;
      }
    }
    arcGeo.setDrawRange(0, n); arcGeo.attributes.position.needsUpdate = true;
    return n > 0;
  }

  // ---- debris: rocks streaking on one heading in a box round the view, each shown only where the debris mask is:
  // a bright square head and a fading line tail, the map's pixels
  const BOX = 110, TOP = 6, DN = 1400;
  const debrisVert = (tail) => `attribute vec4 seed; uniform sampler2D uMask; uniform vec2 uWorld; uniform vec3 uCenter; uniform float uTime; varying float vA, vHot;
    void main(){
      float B = ${BOX.toFixed(1)};
      vec3 p = vec3(mod(seed.x * B + uTime * (7. + seed.w * 5.), B), .6 + seed.y * ${TOP.toFixed(1)}, mod(seed.z * B + uTime * (3. + seed.w * 2.), B));
      vec3 w = vec3(uCenter.x - B * .5 + p.x, uCenter.y + p.y, uCenter.z - B * .5 + p.z);
      float m = texture2D(uMask, vec2(w.x / uWorld.x, w.z / uWorld.y)).b;
      float edge = smoothstep(0., 8., p.x) * smoothstep(B, B - 8., p.x) * smoothstep(0., 8., p.z) * smoothstep(B, B - 8., p.z);
      vA = step(seed.w * .9 + .05, m) * edge; vHot = step(.8, seed.y); float vis = vA;
      ${tail ? 'float end = position.x; w -= vec3(.92, -.12, .39) * end * (1.2 + seed.w * 1.6); vA *= 1. - end;' : ''}
      vec4 mv = modelViewMatrix * vec4(w, 1.);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = vis > 0. ? clamp(.32 * (300. / -mv.z), 2., 6.) : 0.;
      if (vis <= 0.) gl_Position = vec4(2., 2., 2., 1.);
    }`;
  const debrisFrag = (tail) => `varying float vA, vHot;
    void main(){ vec3 c = mix(vec3(.62, .52, .46), vec3(1., .74, .45), vHot); gl_FragColor = vec4(c, vA * ${tail ? '.55' : '.95'}); }`;
  const dSeed = new Float32Array(DN * 4); for (let i = 0; i < DN; i++) dSeed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  const dUni = { uMask: { value: mask }, uWorld: wxU, uCenter: center, uTime: time };
  const headGeo = new THREE.BufferGeometry(); headGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(DN * 3), 3)); headGeo.setAttribute('seed', new THREE.BufferAttribute(dSeed, 4));
  const tailSeed = new Float32Array(DN * 8), tailPos = new Float32Array(DN * 6);
  for (let i = 0; i < DN; i++) { tailSeed.set(dSeed.subarray(i * 4, i * 4 + 4), i * 8); tailSeed.set(dSeed.subarray(i * 4, i * 4 + 4), i * 8 + 4); tailPos[i * 6 + 3] = 1; }
  const tailGeo = new THREE.BufferGeometry(); tailGeo.setAttribute('position', new THREE.BufferAttribute(tailPos, 3)); tailGeo.setAttribute('seed', new THREE.BufferAttribute(tailSeed, 4));
  const shaderOf = (tail) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: dUni, vertexShader: debrisVert(tail), fragmentShader: debrisFrag(tail) });
  const heads = new THREE.Points(headGeo, shaderOf(false)), tails = new THREE.LineSegments(tailGeo, shaderOf(true));
  for (const o of [heads, tails]) { o.frustumCulled = false; o.renderOrder = 7; group.add(o); }

  // ---- radiation: green motes rising slowly off the floor where the mask is (laid like the clouds, so they follow a
  // well's sunken floor)
  const RN = 5000, rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RN * 3), 3)); rGeo.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(RN * 2), 2)); rGeo.setDrawRange(0, 0);
  const motes = new THREE.Points(rGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time },
    vertexShader: `attribute vec2 seed; uniform float uTime; varying float vA;
      void main(){
        float up = mod(seed.x * 4. + uTime * (.2 + seed.y * .25), 4.);
        vec3 p = position + vec3(0., up, 0.);
        vA = smoothstep(0., .8, up) * smoothstep(4., 2.8, up) * (.5 + .5 * sin(uTime * 3. + seed.x * 50.));
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(.5 * (300. / -mv.z), 4., 8.);
      }`,
    fragmentShader: `varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; if (max(abs(q.x), abs(q.y)) > .4) discard; gl_FragColor = vec4(.5, 1., .6, vA); }`,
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

  // ---- flare: a pixel glow card facing the camera round the star, swelling and fading in slow pulses
  const flareTex = (() => {
    const n = 64, cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'), img = g.createImageData(n, n);
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = (x + .5) / n * 2 - 1, dy = (y + .5) / n * 2 - 1, r = Math.hypot(dx, dy);
      const ray = Math.max(0, 1 - Math.min(Math.abs(dx), Math.abs(dy)) * 18) * Math.max(0, 1 - r) * .8;
      const glow = Math.max(0, 1 - r) ** 2.4 + ray;
      const level = Math.floor(glow * 5) / 5, edge = glow * 5 - Math.floor(glow * 5) > (bayer[(y % 4) * 4 + (x % 4)] + .5) / 16 ? .2 : 0;
      const a = glow < .12 ? 0 : Math.min(1, level + edge), k = (y * n + x) * 4;
      img.data.set([255, 200 + 55 * Math.min(1, glow * 1.5), 130 + 110 * Math.min(1, glow * 1.5), Math.round(a * 255)], k);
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
        float px = uR * 8.; vec2 q = (floor((vUv - .5) * px) + .5) / px;      // quarter-unit pixels, as the floor's own
        float r = length(q) * 2.;
        if (r > 1.) discard;
        float a = 0.; vec3 c;
        ${kind === 'flare'
          // the star's glow swelling: a soft warm falloff in a few stepped levels, and faint rays turning slowly
          ? `float pulse = .7 + .3 * sin(uTime * .9 + uPhase);
             float glow = pow(max(0., 1. - r), 2.2);
             a = floor(glow * 6.) / 6. * .5 * pulse;
             float ray = step(.97, fract(atan(q.y, q.x) / 6.2832 * 12. + uTime * .008)) * smoothstep(.95, .2, r) * smoothstep(.1, .3, r);
             a += ray * .18 * pulse; c = mix(vec3(1., .62, .3), vec3(1., .9, .7), glow);`
          : kind === 'radiation'
          // a faint green band at the belt's edge, shimmering
          ? `float ring = step(abs(r - .85) * uR, .26) * step(.2, sin(atan(q.y, q.x) * 24. - uTime * .8));
             a = ring * .16; c = vec3(.4, 1., .5);`
          // lensing: thin faint rings rippling outward from the heart
          : `float w = fract(r * 4. - uTime * .2 + uPhase);
             float thin = step(1. - 1.5 / uR, w);
             a = thin * smoothstep(1., .4, r) * smoothstep(.08, .22, r) * .11; c = vec3(.7, .62, 1.);`}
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
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .55 }));
      sp.position.set(at.x, floor(at.x, at.z) + 2.5, at.z); sp.renderOrder = 9; sp.userData.phase = Math.random() * 6; group.add(sp); flares.push(sp);
    }
    for (const p of patches(4)) add('radiation', p.x, p.z, Math.max(2 * C, p.r), floor(p.x, p.z) + .3);
    // lensing rings centre on the well's heart (its black hole), else the patch's middle
    for (const p of patches(5)) {
      let best = null, bd = Infinity;
      for (const w of wells) { const d = Math.hypot(w.x - p.x, w.z - p.z); if (d < bd) { bd = d; best = w; } }
      const at = best && bd < p.r + C ? best : p;
      add('lensing', at.x, at.z, Math.max(2 * C, Math.min(p.r + bd, 9 * C)), floor(p.x, p.z) + .4);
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
    }
    const b = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255);
    for (let i = 0; i < cells; i++) {
      const f = i * N;
      maskData.set([b(field[f]), b(field[f + 1]), b(field[f + 2]), b(field[f + 3])], i * 4);
      mask2Data.set([b(field[f + 4]), b(field[f + 5]), 0, 255], i * 4);
      for (let k = 0; k < N; k++) if (field[f + k] > .05) any = true;
    }
    mask.needsUpdate = mask2.needsUpdate = true;
    lay(ionClouds, 0, 3, 2.6, .12); lay(surgeClouds, 1, 7, 3, .2); lay(radClouds, 4, 3, 2, .1); layMotes();
    layDiscs();
    group.visible = any;
  }

  let lastT = 0;
  function tick(t, cam, tgt) {
    const f = Math.max(0, Math.min(15, (t - lastT) * 60)); lastT = t;
    time.value = t;
    if (!tgt || !any) return;
    center.value.set(tgt.x, tgt.y, tgt.z);
    for (let k = 0; k < N; k++) here[k] += (at(tgt.x, tgt.z, k) - here[k]) * (1 - .97 ** f);
    // ion arcs: a crackle now and then while a storm is in view
    if (here[0] > .25 && t > nextBolt && !group.userData.hold) { if (crackle(tgt)) bolt = 1; nextBolt = t + 1 + Math.random() * 3 / here[0]; }
    if (!group.userData.hold) bolt *= .93 ** f;   // userData.hold keeps an arc lit for review stills
    arcMat.opacity = bolt * .9; glowMat.opacity = bolt * .18; flash.value = bolt * .6;
    for (const d of discs) d.material.uniforms.uAmount.value = 1;
    for (const f of flares) { const pulse = .5 + .5 * Math.sin(t * .8 + f.userData.phase); f.scale.setScalar(9 + pulse * 4); f.material.opacity = .35 + pulse * .3; }
    // the light where the view is: a flare warms and brightens it, a surge and a storm close the view in
    const flare = here[3];
    sun.intensity = base.sun * (1 + flare * .35) + bolt * .8;
    sun.color.copy(base.sunColor).lerp(warm, flare * .5);
    if (hemi) hemi.intensity = base.hemi * (1 - here[1] * .2) + bolt * .6;
    if (ambient) ambient.intensity = base.amb * (1 + flare * .3);
    if (scene.fog && base.fogColor) {
      const thick = Math.min(1, here[1] * .9 + here[0] * .4);
      scene.fog.color.copy(base.fogColor).lerp(haze, thick * .35);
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
