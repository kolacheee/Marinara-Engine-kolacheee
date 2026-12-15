// The overworld's ground as one moulded mesh in chunks, wearing 16-texel-per-unit pixel textures chosen per texel from the
// warped look map, slope, height, roads, rivers and fields. Lit by the scene's sun (MeshStandardMaterial, patched).
import * as THREE from 'three';
import { S, LOOKS } from './worldmap.js';

export async function loadGround(base = 'assets/') {
  const meta = await (await fetch(base + 'ground.json')).json();
  const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = base + 'ground.png'; });
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
  const px = cx.getImageData(0, 0, img.width, img.height).data;
  const n = meta.layers.length, N = meta.size;
  const tex = new THREE.DataArrayTexture(new Uint8Array(px.buffer.slice(0)), N, N, n);
  tex.format = THREE.RGBAFormat; tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.needsUpdate = true;
  const index = Object.fromEntries(meta.layers.map((l, i) => [l, i]));
  return { tex, index, layers: meta.layers };
}
const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
// which ground layer each look wears
const LOOK_MAT = { grass: 'grass', plains: 'meadow', farmland: 'wheat', forest: 'forestfloor', autumn_forest: 'forestfloor', conifer_forest: 'needles', jungle: 'jungle',
  bamboo: 'forestfloor', dead_forest: 'deadfloor', hills: 'hillgrass', marsh: 'marsh', paddies: 'paddy', scrub: 'scrub', desert: 'sand', snow: 'snow',
  mountains: 'scree', wasteland: 'ash', ruins: 'grass', craters: 'scorch', sea: 'shingle', lake: 'shingle', toxic_water: 'mud', suburb: 'grass', city: 'grass',
  industry: 'farmyard', slums: 'farmyard', space: 'rock_dark', nebula: 'rock_dark', asteroids: 'rock_dark', gravity_well: 'rock_dark' };

export function buildTerrain(W, G, opts = {}) {
  const { NW, NH, height } = W;
  // ---- data textures: looks (nearest) and distances (linear)
  const lookTex = new THREE.DataTexture(W.look, NW, NH, THREE.RedFormat, THREE.UnsignedByteType);
  lookTex.magFilter = lookTex.minFilter = THREE.NearestFilter; lookTex.needsUpdate = true;
  const dist = new Uint8Array(NW * NH * 4);
  for (let k = 0; k < NW * NH; k++) {
    dist[k * 4] = Math.max(0, Math.min(255, W.roadF.d[k] * 50));
    dist[k * 4 + 1] = Math.max(0, Math.min(255, (W.riverF.d[k] + 1) * 50));
    dist[k * 4 + 2] = W.street ? Math.max(0, Math.min(255, W.street[k] * 50)) : 255;
    dist[k * 4 + 3] = Math.max(0, Math.min(255, W.coast[k] * 255));
  }
  const distTex = new THREE.DataTexture(dist, NW, NH, THREE.RGBAFormat, THREE.UnsignedByteType);
  distTex.magFilter = distTex.minFilter = THREE.LinearFilter; distTex.needsUpdate = true;
  // layer table: look x season -> layer
  const lay = new Float32Array(LOOKS.length * 4);
  LOOKS.forEach((l, i) => SEASONS.forEach((s, j) => { const m = LOOK_MAT[l] || 'grass'; lay[i * 4 + j] = G.index[m + '@' + s] ?? G.index[m] ?? 0; }));
  const L = (n) => SEASONS.map((s) => G.index[n + '@' + s] ?? G.index[n] ?? 0);
  const uniforms = {
    tGround: { value: G.tex }, tLook: { value: lookTex }, tDist: { value: distTex }, uSize: { value: new THREE.Vector2(NW / S, NH / S) },
    uLay: { value: lay }, uSeason: { value: opts.season ?? 1 },
    uRock: { value: G.index.rock }, uRockD: { value: G.index.rock_dark }, uScree: { value: G.index.scree }, uSnow: { value: G.index.snow }, uRoad: { value: G.index.road },
    uSetts: { value: G.index.setts }, uSand: { value: new THREE.Vector2(G.index.sand, G.index['sand@winter']) }, uShingle: { value: G.index.shingle }, uMud: { value: G.index.mud },
    uBed: { value: G.index.riverbed }, uYard: { value: G.index.farmyard },
    uFields: { value: new THREE.Vector4(...[L('wheat'), L('greencrop'), L('plough'), L('fallow')].map((a) => 0)) },
    uFieldL: { value: new Float32Array([...L('wheat'), ...L('greencrop'), ...L('plough'), ...L('fallow'), ...L('meadow'), ...L('hillgrass'), ...L('grass')]) },
    uFarm: { value: LOOKS.indexOf('farmland') }, uMtn: { value: LOOKS.indexOf('mountains') }, uHill: { value: LOOKS.indexOf('hills') }, uPaddy: { value: LOOKS.indexOf('paddies') },
    uDesert: { value: LOOKS.indexOf('desert') }, uSea: { value: LOOKS.indexOf('sea') }, uSnowLine: { value: opts.snowLine ?? (opts.season === 3 ? 3.5 : 7.0) },
  };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed,1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray;
      varying vec3 vWP; varying vec3 vWN;
      uniform sampler2DArray tGround; uniform sampler2D tLook; uniform sampler2D tDist; uniform vec2 uSize;
      uniform float uLay[${LOOKS.length * 4}]; uniform int uSeason; uniform float uRock, uRockD, uScree, uSnow, uRoad, uSetts, uShingle, uMud, uBed, uYard, uSnowLine;
      uniform vec2 uSand; uniform float uFieldL[28]; uniform int uFarm, uMtn, uHill, uPaddy, uDesert, uSea;
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
      vec3 G(float layer, vec2 uv){ return texture(tGround, vec3(uv, layer)).rgb; }
      int lookAt(vec2 p){ return int(texelFetch(tLook, ivec2(clamp(p * ${S}.0, vec2(0.), uSize * ${S}.0 - 1.)), 0).r * 255. + .5); }
      float layOf(int look){ return uLay[look * 4 + uSeason]; }
    `).replace('#include <map_fragment>', `
      // texel-snapped world point: every decision is made per pixel-art texel (16 a unit)
      vec2 tp = (floor(vWP.xz * 16.) + .5) / 16.;
      vec2 uv = tp / 8.;                       // 128-texel layers repeat every 8 units
      vec4 D = texture(tDist, tp / uSize);
      float road = D.r * 255. / 50., river = D.g * 255. / 50. - 1., street = D.b * 255. / 50., coast = D.a;
      // dithered look: a per-texel jitter of under a sample blurs the look map's steps into pixel dither
      vec2 jit = (vec2(h21(tp * 16.), h21(tp * 16. + 7.1)) - .5) * .42;
      int look = lookAt(tp + jit);
      float slope = 1. - clamp(vWN.y, 0., 1.);
      float layer = layOf(look);
      vec2 luv = uv;
      // fields: each farmland cell two or three plots of its own crop, rows turned per plot, a worn margin between
      if (look == uFarm) {
        vec2 c = floor(tp / 4.), f = fract(tp / 4.); float hs = h21(c + 3.3), split = .35 + .3 * h21(c + 9.1);
        bool vert = hs < .5; float side = vert ? step(split, f.x) : step(split, f.y);
        float pid = h21(c * 1.7 + side * 5.3 + 1.1);
        int crop = pid < .38 ? 0 : pid < .66 ? 1 : pid < .86 ? 2 : 3;
        layer = uFieldL[crop * 4 + uSeason];
        if (h21(c + side + 2.2) < .5) luv = luv.yx;
        float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)), m = abs((vert ? f.x : f.y) - split);
        if (e < .03 || m < .025) layer = uFieldL[6 * 4 + uSeason];
      }
      if (look == uMtn) { float n = vn(tp * .7); layer = slope > .34 ? (n > .4 ? uRock : uRockD) : vWP.y > 4.2 + n * 2. ? uScree : uFieldL[5 * 4 + uSeason]; if (vWP.y > uSnowLine + (vn(tp * .4) - .5) * 1.8 && slope < .62) layer = uSnow; }
      else if (slope > .62) layer = uRock;
      else if (look == uHill && slope > .45) layer = uScree;
      // shores: sand or shingle down to the waterline and under it
      if (coast > .4 && vWP.y < .45) layer = vn(tp * .25) > .45 ? (uSeason == 3 ? uSand.y : uSand.x) : uShingle;
      if (vWP.y < -.05) layer = uShingle;
      // rivers: a muddy bed and bank
      if (river < .18) layer = river < -.05 ? uBed : uMud;
      // ways: worn earth, a ragged edge pixel
      float rw = .3 + (h21(tp * 3.1) - .5) * .06;
      if (road < rw && river > .05) layer = uRoad;
      if (street < .22) layer = uSetts;
      vec3 col = G(layer, luv);
      if (road >= rw && road < rw + .1 && river > .05 && layer != uSetts) col *= .86;
      // the land's slow variation, so no layer's repeat shows
      col *= .93 + .14 * vn(tp * .07);
      diffuseColor.rgb *= col;
    `);
  };
  // ---- mesh: a grid every 2 samples, in chunks
  const step = 2, VW = Math.floor(NW / step), VH = Math.floor(NH / step), CH = 64;
  const group = new THREE.Group();
  for (let cz = 0; cz < VH - 1; cz += CH) for (let cx = 0; cx < VW - 1; cx += CH) {
    const w = Math.min(CH, VW - 1 - cx) + 1, h = Math.min(CH, VH - 1 - cz) + 1;
    const pos = new Float32Array(w * h * 3), idx = [];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const si = (cx + i) * step, sj = (cz + j) * step, k = (j * w + i) * 3;
      pos[k] = si / S; pos[k + 1] = height[Math.min(NH - 1, sj) * NW + Math.min(NW - 1, si)]; pos[k + 2] = sj / S;
    }
    for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; group.add(m);
  }
  return { group, mat, uniforms, setSeason: (s) => (uniforms.uSeason.value = s) };
}
