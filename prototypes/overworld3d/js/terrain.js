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
  mountains: 'scree', wasteland: 'cracked', ruins: 'rubbleground', craters: 'scorch', sea: 'shingle', lake: 'shingle', toxic_water: 'toxicmud', suburb: 'grass', city: 'grass',
  industry: 'farmyard', slums: 'farmyard', space: 'rock_dark', nebula: 'rock_dark', asteroids: 'rock_dark', gravity_well: 'rock_dark' };

// ground by world family where a look means something else (a cyberpunk 'city' is wet asphalt, not a green)
const FAM_MAT = { scifi: { city: 'wetasphalt', industry: 'cracked', slums: 'cracked', suburb: 'cracked' }, modern: { city: 'sidewalk', industry: 'cracked', suburb: 'lawn', slums: 'cracked' } };
export function buildTerrain(W, G, opts = {}) {
  const { NW, NH, height } = W;
  // snow line: high peaks only in summer (top quarter of the tallest range), far lower in winter
  let hMax = 0; for (let k = 0; k < height.length; k++) if (height[k] > hMax) hMax = height[k];
  W.snowLine = opts.snowLine ?? (opts.season === 3 ? Math.max(3.5, hMax * .4) : Math.max(6.5, hMax * .74));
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
  const fieldTex = new THREE.DataTexture(W.fields || new Uint8Array(W.GW * W.GH * 4), W.GW, W.GH, THREE.RGBAFormat, THREE.UnsignedByteType);
  fieldTex.magFilter = fieldTex.minFilter = THREE.NearestFilter; fieldTex.needsUpdate = true;
  // layer table: look x season -> layer
  const lay = new Float32Array(LOOKS.length * 4);
  LOOKS.forEach((l, i) => SEASONS.forEach((s, j) => { const m = FAM_MAT[opts.family]?.[l] || LOOK_MAT[l] || 'grass'; lay[i * 4 + j] = G.index[m + '@' + s] ?? G.index[m] ?? 0; }));
  const L = (n) => SEASONS.map((s) => G.index[n + '@' + s] ?? G.index[n] ?? 0);
  const uniforms = {
    tGround: { value: G.tex }, tFields: { value: fieldTex }, tLook: { value: lookTex }, tDist: { value: distTex }, uSize: { value: new THREE.Vector2(NW / S, NH / S) },
    uLay: { value: lay }, uSeason: { value: opts.season ?? 1 },
    uRock: { value: G.index.rock }, uRockD: { value: G.index.rock_dark }, uScree: { value: G.index.scree }, uSnow: { value: G.index.snow }, uRoad: { value: G.index.road },
    uSetts: { value: G.index.setts }, uSand: { value: new THREE.Vector2(G.index.sand, G.index['sand@winter']) }, uShingle: { value: G.index.shingle }, uMud: { value: G.index.mud },
    uBed: { value: G.index.riverbed }, uGarden: { value: 0 }, uNight: { value: opts.night ? 1 : 0 }, uTownKind: { value: opts.family === 'wasteland' ? 2 : opts.family === 'wuxia' ? 1 : opts.family === 'modern' ? 3 : opts.family === 'scifi' ? 4 : 0 }, uAsph: { value: G.index.asphalt ?? 0 }, uWalk: { value: G.index.sidewalk ?? 0 }, uLawn: { value: new Float32Array(L('lawn')) }, uWet: { value: G.index.wetasphalt ?? 0 }, uGrate: { value: G.index.grate ?? 0 }, uPark: { value: G.index.parking ?? 0 }, uCracked: { value: G.index.cracked ?? 0 }, uYard: { value: G.index.farmyard },
    uFields: { value: new THREE.Vector4(...[L('wheat'), L('greencrop'), L('plough'), L('fallow')].map((a) => 0)) },
    uFieldL: { value: new Float32Array([...L('wheat'), ...L('greencrop'), ...L('plough'), ...L('fallow'), ...L('meadow'), ...L('hillgrass'), ...L('grass')]) },
    uFarm: { value: LOOKS.indexOf('farmland') }, uMtn: { value: LOOKS.indexOf('mountains') }, uHill: { value: LOOKS.indexOf('hills') }, uPaddy: { value: LOOKS.indexOf('paddies') },
    uDesert: { value: LOOKS.indexOf('desert') }, uSea: { value: LOOKS.indexOf('sea') }, uSnowLine: { value: W.snowLine },
  };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed,1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray;
      varying vec3 vWP; varying vec3 vWN;
      uniform sampler2DArray tGround; uniform sampler2D tLook; uniform sampler2D tDist; uniform sampler2D tFields; uniform vec2 uSize;
      uniform float uLay[${LOOKS.length * 4}]; uniform int uSeason; uniform float uGarden; uniform float uNight; uniform float uTownKind, uCracked, uAsph, uWalk, uWet, uGrate, uPark; uniform float uLawn[4]; uniform float uRock, uRockD, uScree, uSnow, uRoad, uSetts, uShingle, uMud, uBed, uYard, uSnowLine;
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
        vec2 c = floor(tp / 4.), f = fract(tp / 4.);
        vec4 fd = texelFetch(tFields, ivec2(c), 0) * 255.;
        float split = fd.r / 255.; bool vert = fd.g > 127.;
        float side = vert ? step(split, f.x) : step(split, f.y);
        float cp = side > .5 ? fd.a : fd.b; int crop = int(mod(cp, 8.)); bool turn = cp >= 8.;
        layer = crop >= 4 ? (crop == 5 ? uFieldL[2 * 4 + uSeason] : uFieldL[6 * 4 + uSeason]) : uFieldL[crop * 4 + uSeason];
        if (turn) luv = luv.yx;
        float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)), m = abs((vert ? f.x : f.y) - split);
        if (crop < 4 && (e < .035 || m < .03)) layer = uFieldL[6 * 4 + uSeason];
      }
      if (look == uMtn) { float n = vn(tp * .7); layer = slope > .34 ? (n > .4 ? uRock : uRockD) : vWP.y > 4.2 + n * 2. ? uScree : uFieldL[5 * 4 + uSeason]; if (vWP.y > uSnowLine + (vn(tp * .4) - .5) * 1.8 + (vn(tp * 1.7) - .5) * .8 && slope < (uSeason == 3 ? .62 : .5)) layer = uSnow; }
      else if (slope > .62) layer = uRock;
      else if (look == uHill && slope > .45) layer = uScree;
      // shores: sand or shingle down to the waterline and under it
      if (coast > .4 && vWP.y < .45) layer = vn(tp * .25) > .45 ? (uSeason == 3 ? uSand.y : uSand.x) : uShingle;
      if (vWP.y < -.05) layer = uShingle;
      // rivers: a muddy bed and bank
      { float bn = vn(tp * 1.3); if (river < .1) layer = uBed; else if (river < .2 + bn * .16) layer = bn > .55 ? uShingle : uMud; }
      // ways: worn earth, a ragged edge pixel
      float rw = .3 + (h21(tp * 3.1) - .5) * .06;
      if (road < rw && river > .05) layer = uTownKind > 3.5 ? uWet : uTownKind > 2.5 ? uAsph : uRoad;
      // town ground: paved streets with gardens and yards between (medieval), more packed-earth yards (eastern),
      // dirt lanes over cracked earth and yards (scrap towns)
      // modern: asphalt streets, a sidewalk kerb, lawns between; cyberpunk: wet asphalt, grated walkways, wet yards
      if (uTownKind > 2.5) { if (street < .2) layer = uTownKind > 3.5 ? uWet : uAsph; else if (street < .3) layer = uTownKind > 3.5 ? uGrate : uWalk;
        else if (street > 3.7 && street < 4.) layer = uTownKind > 3.5 ? (vn(tp * .8) > .55 ? uCracked : uWet) : (vn(tp * .7) > .62 ? uPark : uWalk);
        else if (street < 3.5 && layer != uRoad && layer != uAsph && layer != uWet) layer = uTownKind > 3.5 ? (vn(tp * .9) > .5 ? uWet : uCracked) : uLawn[uSeason]; }
      else if (street < .22) layer = uTownKind > 1.5 ? uRoad : uSetts;
      else if (street < 3.5 && layer != uRoad) { float v = vn(tp * .9);
        bool green = layer == uFieldL[4 * 4 + uSeason] || layer == uFieldL[5 * 4 + uSeason] || layer == uFieldL[6 * 4 + uSeason];
        layer = uTownKind > 1.5 ? (v > .55 ? uYard : uCracked) : v > (uTownKind > .5 ? .7 : .86) ? uYard : green ? layer : uFieldL[6 * 4 + uSeason]; }
      // rock and scree on steep ground: projected from the side (triplanar-lite), snapped per texel in 3D, so cliffs
      // show their strata instead of top-down texels stretched down the face
      if ((layer == uRock || layer == uRockD || layer == uScree) && slope > .3) {
        vec3 t3 = (floor(vWP * 16.) + .5) / 16.;
        luv = (abs(vWN.x) > abs(vWN.z) ? t3.zy : t3.xy) / 8.;
      }
      vec3 col = G(layer, luv);
      if (road >= rw && road < rw + .1 && river > .05 && layer != uSetts) col *= .86;
      // the land's slow variation, so no layer's repeat shows
      float mv = vn(tp * .05) * .6 + vn(tp * .13) * .4; col *= .9 + .2 * mv; col = mix(col, col * vec3(1.08, 1.04, .82), smoothstep(.55, .8, vn(tp * .035 + 3.)) * .5);
      diffuseColor.rgb *= col;
      // night streets: modern asphalt catches the sodium lamps; cyberpunk kerbs glow neon (cyan / magenta by block)
      vec3 gGlow = vec3(0.);
      if (uNight > .5 && uTownKind > 2.5 && (street < .3 || (road < rw && river > .05))) {
        bool kerb = street >= .17 && street < .3;
        if (uTownKind > 3.5) gGlow = kerb ? (h21(floor(tp * .5)) > .5 ? vec3(.0, .13, .17) : vec3(.15, .01, .13)) : col * vec3(.25, .3, .5);
        else gGlow = kerb ? vec3(.05, .04, .025) : col * vec3(.3, .22, .1);
      }
    `).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n      totalEmissiveRadiance += gGlow;');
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
    // normals from the whole height field (central differences), so chunk borders shade without a seam
    const nrm = new Float32Array(w * h * 3), H = (a, b) => height[Math.max(0, Math.min(NH - 1, b)) * NW + Math.max(0, Math.min(NW - 1, a))];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const si = (cx + i) * step, sj = (cz + j) * step, k = (j * w + i) * 3, sp = 2 * step / S;
      const nx = -(H(si + step, sj) - H(si - step, sj)) / sp, nz = -(H(si, sj + step) - H(si, sj - step)) / sp, l = Math.hypot(nx, 1, nz); nrm[k] = nx / l; nrm[k + 1] = 1 / l; nrm[k + 2] = nz / l; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; group.add(m);
  }
  return { group, mat, uniforms, setSeason: (s) => (uniforms.uSeason.value = s) };
}
