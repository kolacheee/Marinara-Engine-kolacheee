// Water: the sea and lakes as one plane at level 0, rivers as ribbons at their own falling level. Pixel-snapped colour
// by depth over the ground's height (shallows, foam at the shore, drifting glints), lit like the ground.
import * as THREE from 'three';
import { landHaze, GROUND_WX } from './terrain.js';
import { tileSurfaceGLSL } from './tilepack.js';
import { C, PAD, LID, S } from './worldmap.js';

export function heightTexture(W) {
  const { NW, NH, height } = W, d = new Uint8Array(NW * NH * 4);
  for (let k = 0; k < NW * NH; k++) { const v = Math.max(0, Math.min(65535, Math.round((height[k] + 20) * 1000))); d[k * 4] = v >> 8; d[k * 4 + 1] = v & 255; { const x = ((k % NW) + .5) / S, z = (Math.floor(k / NW) + .5) / S; d[k * 4 + 3] = W.isWater(x, z) || (W.pools && W.pools.some((P) => Math.hypot(x - P.x, z - P.z) < P.r * 1.3)) ? (W.lookName(x, z) === 'sea' ? 0 : 40) : (W.estF && W.estF[k] > .05) || (W.riverF && W.riverF.d && W.riverF.d[k] < .8) ? 255 : W.lookName(x, z) === 'marsh' || (height[k] < 0 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => W.lookName(x + a, z + b) === 'marsh')) ? 100 : 255; } }   // A: land (255), bog (100: still pools may stand in its hollows) or open water (0)
  // B: how toxic the water is here (toxic_water look, softened over ~2 units so it bleeds into clean water)
  const tox = new Float32Array(NW * NH); let any = false;
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) if (W.lookName((i + .5) / S, (j + .5) / S) === 'toxic_water') { tox[j * NW + i] = 1; any = true; }
  if (any) { const R = 6, t2 = new Float32Array(NW * NH);
    for (let pass = 0; pass < 2; pass++) { const src = pass ? t2 : tox, dst = pass ? tox : t2;
      for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) { let s = 0, n = 0; for (let q = -R; q <= R; q++) { const ii = pass ? i : i + q, jj = pass ? j + q : j; if (ii < 0 || jj < 0 || ii >= NW || jj >= NH) continue; s += src[jj * NW + ii]; n++; } dst[j * NW + i] = s / n; } }
    for (let k = 0; k < NW * NH; k++) d[k * 4 + 2] = Math.round(Math.min(1, tox[k] * 1.6) * 255); }
  const t = new THREE.DataTexture(d, NW, NH, THREE.RGBAFormat, THREE.UnsignedByteType); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}

export function waterMaterial(W, hTex, opts = {}) {
  // river mouths: where each course meets open water, its outward direction and width; the silt the river carries fans
  // at the shoreline. Keep the mixing zone compact so it never draws a triangular river tail across the sea.
  const mouths = [], mdirs = [], WL = W.data && W.data.family === 'wasteland' && !['overgrown', 'frozen', 'flooded'].includes(W.data.variant), FL = W.data?.variant === 'flooded';   // the ruined city of today keeps clean water; the drowned one a murky teal over the streets
  for (const R of W.rivers || []) { const M = R.mouth; if (!M || mouths.length >= 16) continue;
    mouths.push(new THREE.Vector4(M.x, M.z, Math.max(.4, M.w * .65), 0)); mdirs.push(new THREE.Vector4(M.dx, M.dz, M.w, 0)); }
  while (mouths.length < 16) { mouths.push(new THREE.Vector4(-999, -999, 1, 0)); mdirs.push(new THREE.Vector4(1, 0, 1, 0)); }
  const uniforms = { uMouth: { value: mouths }, uMouthD: { value: mdirs }, tH: { value: hTex }, uN: { value: new THREE.Vector2(W.NW, W.NH) }, uTime: { value: 0 }, uNight: { value: opts.night ? 1 : 0 }, uIce: { value: opts.ice ? 1 : 0 }, uWinter: { value: opts.winter ? 1 : 0 },
    uDeep: { value: new THREE.Color(opts.deep ?? (WL ? 0x2a3a34 : FL ? 0x1c4a5a : 0x1f5a78)) }, uMid: { value: new THREE.Color(opts.mid ?? (WL ? 0x4a5a40 : FL ? 0x2c6670 : 0x2f7f96)) }, uShallow: { value: new THREE.Color(opts.shallow ?? (WL ? 0x7a7a52 : FL ? 0x4a807a : 0x5faeb0)) } };   // the wastes' water runs murky olive-brown
  const m = new THREE.MeshStandardMaterial({ roughness: .55, metalness: 0, side: THREE.DoubleSide });
  if (W.data?.variant === 'flooded') { m.transparent = true; m.depthWrite = false; }
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms, opts.pack?.uniforms, GROUND_WX);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float flow; varying vec3 vWP; varying float vFlow; varying vec2 vDir; varying float vSide;\nattribute vec2 dir; attribute float side;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed,1.)).xyz; vFlow = flow; vDir = dir; vSide = side;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      ${opts.pack ? tileSurfaceGLSL : ''}
      varying vec3 vWP; varying float vFlow; varying vec2 vDir; varying float vSide; uniform vec4 uMouth[16]; uniform vec4 uMouthD[16]; uniform sampler2D tH; uniform vec2 uN; uniform float uTime; uniform float uNight; uniform float uIce; uniform float uWinter; uniform vec3 uDeep, uMid, uShallow;
      uniform sampler2D uWxMask; uniform vec2 uWxWorld; uniform float uWxOn;
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
      float hAt(ivec2 q){ vec4 c = texelFetch(tH, clamp(q, ivec2(0), ivec2(uN) - 1), 0); return (c.r * 255. * 256. + c.g * 255.) / 1000. - 20.; }
      float terrainH(vec2 p){ vec2 g = p * ${S}.0 - .5; ivec2 i = ivec2(floor(g)); vec2 f = fract(g);
        return mix(mix(hAt(i), hAt(i + ivec2(1,0)), f.x), mix(hAt(i + ivec2(0,1)), hAt(i + ivec2(1,1)), f.x), f.y); }
    `).replace('#include <map_fragment>', `
      vec2 tp = (floor(vWP.xz * 16.) + .5) / 16.;
      bool outside = any(lessThan(tp, vec2(0.))) || any(greaterThanEqual(tp, uN / ${S}.));
      float depth = vWP.y - (outside ? -3. : terrainH(tp));
      // drifting light ripples: short horizontal dashes, two layers
      vec2 q = tp + (vFlow > .5 ? vDir * uTime * .6 : vec2(uTime * .05, uTime * .02));
      float r1 = vn(vec2(q.x * 4.4, q.y * 14.)), r2 = vn(vec2(q.x * 7. + 9., q.y * 18. - uTime * .1));
      vec3 col = depth > 1.2 ? uDeep : depth > .5 ? mix(uMid, uDeep, step(.5, h21(floor(tp * 16.)) * .3 + (depth - .5) / .7)) : depth > .16 ? uMid : uShallow;
      if (r1 > .82 && r2 > .68) col = mix(col, vec3(.7, .88, .92), .35);
      else if (r1 < .2) col *= .9;
      // shore foam: a broken ring that breathes
      float fo = .06 + .05 * sin(uTime * 1.3 + tp.x * .8 + tp.y * .6);
      // estuary: how near the closest river mouth (1 at it, 0 a few metres out)
      // A rounded mixing zone just at the mouth; upstream silt joins it without a long wedge on the sea.
      float est = 0.; for (int i = 0; i < 16; i++) { vec4 m = uMouth[i], md = uMouthD[i]; vec2 r = tp - m.xy;
        float a = dot(r, md.xy), b = abs(dot(r, vec2(-md.y, md.x))), hw = md.z * 1.05;
        float al = a > 0. ? 1. - length(vec2(a / m.z, b / hw)) : 1. + a / (md.z * 3. + 3.);
        est = max(est, min(al, (1. - b / hw) * 2.2)); }
      est = clamp(est + (vn(tp * .55 + vec2(uTime * .04, -uTime * .03)) - .5) * .25 * step(.01, est), 0., 1.);
      float dth = h21(floor(tp * 16.) + 3.1);
      // silt-laden water: a greener, earthier blue between the river's and the sea's, three dithered steps
      vec3 silt0 = mix(uMid, vec3(.2, .56, .5), .3), silt1 = mix(uMid, vec3(.26, .58, .48), .45), siltS = mix(uShallow, vec3(.5, .66, .52), .3);
      // steps broken by soft blobs and a sparse dither only along each step's edge, so it reads as swirls of silt
      float es = est > .01 ? floor(clamp(est * 3. + (vn(tp * 1.4 + vec2(uTime * .06, 0.)) - .5) * .6 + (dth - .5) * .25, 0., 3.)) : 0.;
      float bogA = outside ? 0. : vFlow < .5 ? texelFetch(tH, clamp(ivec2(tp * ${S}.0), ivec2(0), ivec2(uN) - 1), 0).a : 1.; bool bog = bogA > .2 && bogA < .6${FL ? ' && false' : ''};
      if (vFlow > .5) {   // rivers: darker mid-channel, a shallow margin that comes and goes along the banks, no surf
        float mg = .55 + vn(tp * .7) * .3 + (dth - .5) * .08;
        col = depth > .2 ? mix(uMid, uDeep, .5) : depth > .07 ? uMid : mix(uMid, uShallow, .55);
        if (abs(vSide) > mg && depth < .3) col = mix(uMid, uShallow, abs(vSide) > mg + .12 ? .7 : .4);
        if (r1 > .82 && r2 > .68) col = mix(col, vec3(.7, .88, .92), .35);
        if (depth < .035 && vn(tp * 3. + vDir * uTime) > .45) col = mix(col, vec3(.8, .9, .9), .5);   // a lap of light at the edge
        if (uWinter > .5) {   // winter: the stream freezes, grey-blue ice with snow along the banks; a deep river keeps a dark open lead down its middle
          col = pow(mix(vec3(.66, .74, .8), vec3(.74, .81, .86), step(.55, vn(tp * 1.7))), vec3(2.2));
          if (abs(vSide) > .62 + (vn(tp * 2.1) - .5) * .2) col = pow(vec3(.9, .93, .96), vec3(2.2));
          if (depth > .35 && abs(vSide) < .18 + (vn(tp * 1.3) - .5) * .12) col = mix(uMid, uDeep, .6); }
      }
      else {
        if (bog) {   // a bog pool: still peaty water, duckweed at the margins, a lily pad here and there
          col = pow(depth > .1 ? vec3(.13, .2, .15) : vec3(.2, .27, .17), vec3(2.2));   // (sRGB picks, made linear)
          if (depth < .05 && vn(tp * 3.1) > .45) col = pow(vec3(.32, .42, .16), vec3(2.2));
          if (h21(floor(tp * 16.) + 7.7) > .985) col = pow(vec3(.34, .52, .22), vec3(2.2));
          if (r1 > .86 && r2 > .7) col = mix(col, pow(vec3(.5, .6, .56), vec3(2.2)), .3); 
          if (uWinter > .5) {   // winter: the still pool freezes over, grey-blue ice with snow drifted at its rim and in streaks
            col = pow(mix(vec3(.66, .74, .8), vec3(.74, .81, .86), step(.55, vn(tp * 1.7))), vec3(2.2));
            if (depth < .035 || vn(tp * 2.3 + 3.1) > .7) col = pow(vec3(.9, .93, .96), vec3(2.2));
            if (h21(floor(tp * 16.) + 2.3) > .97) col = pow(vec3(.56, .64, .72), vec3(2.2)); } }
        else if (depth < (${FL ? '.025' : 'fo + .04'}) && vn(tp * 2.5 + uTime * .3) > .3) col = ${FL ? 'mix(col, vec3(.6, .7, .66), .5)' : 'vec3(.86, .94, .95)'};   // (the drowned town: a thin wet edge, no surf over its streets)
      }
      // the estuary: river and sea take the same silty water, by plume strength and depth only (no seam where the
      // river ribbon hands over to the sea), with pale shallows over the bars and flats
      if (es > 0. && !bog && !(uWinter > .5 && vFlow > .5)) { vec3 sc = depth < .12 ? siltS : es > 2.5 ? silt1 : es > 1.5 ? silt0 : mix(col, silt0, .3);
        col = sc;
        if (r1 > .82 && r2 > .68) col = mix(col, vec3(.78, .86, .82), .35);
        if (depth < .04 && vn(tp * 3. + uTime * .25) > .5) col = mix(col, vec3(.86, .9, .84), .55); }
      // inland water (lakes, pools a stream ends in): frozen over in winter; the sea stays open. The ice edge is looked up
      // through a noise warp so it breaks into floes instead of following the map's cell lines
      float iceA = bogA;
      if (uWinter > .5 && vFlow < .5 && !outside) { vec2 wq = tp + (vec2(vn(tp * .45 + 11.), vn(tp * .45 + 47.)) - .5) * 3.2;
        iceA = texelFetch(tH, clamp(ivec2(wq * ${S}.0), ivec2(0), ivec2(uN) - 1), 0).a; }
      if (uWinter > .5 && vFlow < .5 && iceA > .1 && iceA < .2 && !(bogA > .2 && bogA < .6)) {
        float cr = abs(vn(tp * .9 + 5.) - .5), cr2 = abs(vn(tp * 2.1 + 9.) - .5);
        col = pow(mix(vec3(.58, .7, .78), vec3(.68, .78, .84), step(.5, vn(tp * .6 + 2.))), vec3(2.2));
        if (cr < .018 || cr2 < .012) col = pow(vec3(.44, .56, .66), vec3(2.2));
        if (depth < .04 || vn(tp * 1.3 + 3.1) > .8) col = pow(vec3(.9, .93, .96), vec3(2.2)); }
      if (uIce > .5) { col = mix(vec3(.74, .84, .9), vec3(.86, .92, .96), step(.5, vn(tp * .9))); if (h21(floor(tp * 16.)) > .97) col = vec3(.96); }
      // toxic water: a sickly green-yellow scum with oily dark swirls
      float tox = outside ? 0. : texelFetch(tH, clamp(ivec2(tp * ${S}.0), ivec2(0), ivec2(uN) - 1), 0).b;
      vec3 toxG = vec3(0.); float toxR = 0.;
      if (tox > .02 && uIce < .5) { vec3 tc = pow(depth > 1.2 ? vec3(.17, .26, .06) : depth > .5 ? vec3(.24, .36, .07) : depth > .16 ? vec3(.4, .56, .1) : vec3(.62, .78, .16), vec3(2.2));   // acid green, deeper = darker sludge
        float sw = vn(tp * 1.3 + vec2(uTime * .03, 0.)); if (sw > .74) tc = mix(tc, pow(vec3(.12, .1, .12), vec3(2.2)), .6); if (sw > .72 && sw < .74) tc = pow(vec3(.55, .45, .6), vec3(2.2));   // oily swirls with a violet rim
        if (r1 > .8 && r2 > .64) tc = pow(vec3(.85, .95, .3), vec3(2.2));   // bubbles of scum
        if (depth < fo + .06 && vn(tp * 2.5 + uTime * .3) > .25) tc = pow(vec3(.9, .95, .55), vec3(2.2));   // yellow foam at the shore
        float on = step(.5, tox + (h21(floor(tp * 16.)) - .5) * .3); col = mix(col, tc, on); toxG = tc * on * .22 * (sw > .74 ? .2 : 1.); toxR = on; }
      ${opts.pack ? `// Stationary pack colours; existing masks, depth clipping and material lighting remain.
      int waterSlot = tox > .5 ? ${LID.toxic_water} : (vFlow > .5 || bogA > .1) ? ${LID.lake} : ${LID.sea};
      vec4 art = tileSurface(waterSlot, vWP.xz / ${C}. - ${PAD}.);
      col = mix(col, art.rgb, art.a); toxG = mix(toxG, art.rgb * toxR * .22, art.a);` : ''}
      ${FL ? `if (depth < .35 && !bog && tox < .02) {   // the drowned streets: dark standing water with slow ripple lines and drifting flecks, not a teal floor
        col = mix(pow(vec3(.13, .25, .28), vec3(2.2)), pow(vec3(.19, .33, .35), vec3(2.2)), vn(tp * 1.1 + uTime * .02));
        float rl = abs(fract(vn(tp * .8 + vec2(uTime * .04, 0.)) * 7.) - .5); if (rl < .045) col = mix(col, pow(vec3(.6, .72, .72), vec3(2.2)), .4);
        if (h21(floor(tp * 16.) + 3.1) > .993) col = pow(vec3(.38, .32, .22), vec3(2.2)); }` : ''}
      // rain on open water: rings spreading where the drops land, one to a patch of water, each at its own moment
      if (uWxOn > .5 && uWinter < .5 && uIce < .5 && !bog) {
        float rainHere = smoothstep(.2, .75, texture2D(uWxMask, vWP.xz / uWxWorld).g);
        if (rainHere > .01) { vec2 cellR = floor(vWP.xz * 2.5); float hr = h21(cellR + 5.3);
          vec2 at = (cellR + .2 + .6 * vec2(h21(cellR + 1.7), h21(cellR + 8.9))) / 2.5;
          float life = fract(uTime * (.7 + hr * .6) + hr * 7.), rad = life * .17, d = length(tp - at);
          if (hr < rainHere * .55 && abs(d - rad) < .035) col = mix(col, vec3(.82, .9, .94), .55 * (1. - life)); } }
      diffuseColor.rgb = col;${FL ? '\n      diffuseColor.a = depth < .35 ? .86 + depth * .4 : 1.;   // the drowned town: standing water, only a ghost of the street under it' : ''}
      // a river ends where it meets open water: the sea plane takes over (no lighter ribbon laid over the sea)
      if (vFlow > .5 && texelFetch(tH, clamp(ivec2(tp * ${S}.0), ivec2(0), ivec2(uN) - 1), 0).a < .2) discard;
      if (depth < -.02) discard;
      if (vFlow > .5 && vWP.y < .03 && terrainH(tp) < -.06) discard;   // a river at sea level over sea-deep ground: the sea plane alone shows (no two surfaces fighting)
      if (${FL ? 'false' : 'true'} && vFlow < .5 && texelFetch(tH, clamp(ivec2(tp * ${S}.0), ivec2(0), ivec2(uN) - 1), 0).a > .5 && depth < .08) discard;   // land at sea level (marsh): no sea over it
    `).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += toxG;   // toxic water glows faintly of itself
      if (uNight > .5 && depth >= 0. && depth < .16) totalEmissiveRadiance += col * .1 + vec3(.006, .009, .014);   // moonlight along the waterline
    `).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      if (toxR > .5) roughnessFactor = .18;   // an oily sheen
      if (bog) roughnessFactor = uWinter > .5 ? .7 : 1.; if (vFlow > .5 && uWinter > .5) roughnessFactor = .75;   // a peaty pool: no sheen of sky on it
    `);
    landHaze(W, sh);
  };
  m.userData.uniforms = uniforms;
  return m;
}

export function buildWater(W, hTex, opts = {}) {
  const group = new THREE.Group();
  const mat = waterMaterial(W, hTex, opts);
  opts.seasons?.paint(mat, (sh, at, uniforms) => { sh.fragmentShader = sh.fragmentShader.replace('uniform float uWinter;', `${uniforms} float uWinter;`)
    .replace('void main() {', `void main() {\n uWinter = ${at} == 3 ? 1. : 0.;`); });
  // Extend the sea past the camera far plane; off-map samples are deep water, never clamped coastal foam.
  const plane = new THREE.PlaneGeometry(W.UW + 800, W.UH + 800, 1, 1); plane.rotateX(-Math.PI / 2); plane.translate(W.UW / 2, 0, W.UH / 2);
  plane.setAttribute('flow', new THREE.BufferAttribute(new Float32Array(4), 1)); plane.setAttribute('dir', new THREE.BufferAttribute(new Float32Array(8), 2)); plane.setAttribute('side', new THREE.BufferAttribute(new Float32Array(4), 1));
  const sea = new THREE.Mesh(plane, mat); sea.receiveShadow = true; group.add(sea);
  // rivers: ribbons along each smoothed course, at its level
  for (const R of W.rivers) {
    // Trim only the submerged tail: a river may cross an inland lake and continue on the other side.
    let end = R.pts.length;
    while (end > 1 && W.isWater(...R.pts[end - 1])) end--;
    const P = R.pts.slice(0, end + 1), n = P.length, pos = [], flow = [], dir = [], idx = [], side = [];
    const X = (x) => Math.max(0, Math.min(W.UW, x)), Z = (z) => Math.max(0, Math.min(W.UH, z));
    for (let k = 0; k < n; k++) {
      const a = P[Math.max(0, k - 1)], b = P[Math.min(n - 1, k + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
      const w = R.w[k] + .35, y = R.level[k] + .001;
      pos.push(X(P[k][0] - tz * w), y, Z(P[k][1] + tx * w), X(P[k][0] + tz * w), y, Z(P[k][1] - tx * w)); flow.push(1, 1); dir.push(tx, tz, tx, tz); side.push(-w / Math.max(.15, R.w[k]), w / Math.max(.15, R.w[k]));
      if (k) { const i = (k - 1) * 2; idx.push(i, i + 2, i + 1, i + 1, i + 2, i + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('flow', new THREE.Float32BufferAttribute(flow, 1));
    g.setAttribute('dir', new THREE.Float32BufferAttribute(dir, 2)); g.setAttribute('side', new THREE.Float32BufferAttribute(side, 1)); g.setIndex(idx); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3));   // lit flat like the sea, so no shading line where they meet
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; group.add(m);
  }
  return { group, mat, tick: (t) => (mat.userData.uniforms.uTime.value = t) };
}
