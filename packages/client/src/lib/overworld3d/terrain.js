// The overworld's ground as one moulded mesh in chunks, wearing 16-texel-per-unit pixel textures chosen per texel from the
// warped look map, slope, height, roads, rivers and fields. Lit by the scene's sun (MeshStandardMaterial, patched).
import * as THREE from 'three';
import { WORLD_GROUND_LOOK_FALLBACK } from '@marinara-engine/shared';
import { loadTileSurfaces, tileSurfaceGLSL } from './tilepack.js';
import { C, PAD, S, LOOKS, LID } from './worldmap.js';
import { vnoise } from './noise.js';

// woods' edges, warped a second time at a finer scale than the look map's own warp, so no wood keeps the map grid's
// straight runs: each sample of a wood (or next to one) takes the look of a noise-displaced point, squares (fields,
// towns) never move. Shared by the ground shader (forest floor) and the trees, so floor and trees keep one edge.
const WOODS = new Set(['forest', 'autumn_forest', 'conifer_forest', 'jungle', 'bamboo', 'dead_forest'].map((l) => LID[l]));
const SQ = new Set(['farmland', 'suburb', 'city', 'industry', 'slums', 'paddies'].map((l) => LID[l]));
// open ground whose edges against another look would otherwise keep the map grid's stair steps (strong contrasts:
// scorched crater fields, rubble, toxic mud); warped the same way as the woods
const EDGY = new Set(['craters', 'wasteland', 'ruins', 'toxic_water', 'scrub', 'desert', 'snow', 'marsh', 'grass', 'plains', 'hills'].map((l) => LID[l]));
const NATURAL = (l) => !SQ.has(l) && l !== LID.sea && l !== LID.lake && l !== LID.mountains;
// The weather's masks (weather.js) reach the ground through these: rain wets it (darker, with a shine) and snow
// falling lays a thin fresh cover on flat ground, both only where that weather is. One set for every map, as only
// one map is shown at a time; weather.js fills it in.
export const GROUND_WX = { uWxMask: { value: null }, uWxWorld: { value: new THREE.Vector2(1, 1) }, uWxOn: { value: 0 } };
export function woodLook(W) {
  if (W._lookW) return W._lookW;
  const { NW, NH, look } = W, out = new Uint8Array(look), sd = (W.seed | 0) + 77;
  const at = (x, z) => look[Math.max(0, Math.min(NH - 1, Math.floor(z * S))) * NW + Math.max(0, Math.min(NW - 1, Math.floor(x * S)))];
  const modern = W.data?.family === 'modern', SUB = LID.suburb;
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
    const k = j * NW + i, own = look[k], x = (i + .5) / S, z = (j + .5) / S;
    const wx = x + (vnoise(x * .32, z * .32, sd) - .5) * 3.4 + (vnoise(x * 1.1, z * 1.1, sd + 2) - .5) * 1.1;
    const wz = z + (vnoise(x * .32, z * .32, sd + 1) - .5) * 3.4 + (vnoise(x * 1.1, z * 1.1, sd + 3) - .5) * 1.1;
    // modern towns: mown lawn (the suburb look) only round the streets, out to a ragged, noise-broken line a unit and a
    // half to three units from them; past it the land round about (wood, scrub, meadow) comes back up to the gardens,
    // rough grass where it is still the town's own ground
    if (modern && !W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] && !W.isWater(x, z)) {
      const st = W.street[k], edge = 1.55 + vnoise(x * .35, z * .35, sd + 5) * 1.6 + (vnoise(x * 1.3, z * 1.3, sd + 6) - .5) * .6;
      if (st < edge || st === 3) { out[k] = SUB; continue; }
      if (st < 3.5 || own === SUB) { const od = W.ownDist ? W.ownDist(x, z) : 99;
        let n = od < 1 ? LID.grass : at(wx, wz);
        if (!NATURAL(n)) { n = LID.grass; search: for (let r = 1; r <= 10; r += 1) for (let a = 0; a < 16; a++) { const t = a / 16 * 6.283 + r * .7, m = at(wx + Math.cos(t) * r, wz + Math.sin(t) * r); if (NATURAL(m)) { n = m; break search; } } }
        out[k] = n; continue; }
    }
    if (SQ.has(own)) continue;
    const n = at(wx, wz); if (n === own || SQ.has(n) || !(WOODS.has(own) || WOODS.has(n) || (EDGY.has(own) && EDGY.has(n)))) continue;
    out[k] = n;
  }
  W._lookW = out;
  W.woodLookName = (x, z) => LOOKS[out[Math.max(0, Math.min(NH - 1, Math.floor(z * S))) * NW + Math.max(0, Math.min(NW - 1, Math.floor(x * S)))]];
  return out;
}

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
export function loadPackGround(pack, season = 1) {
  const seasonal = (id) => [`${id}@${SEASONS[season]}`, id];
  return loadTileSurfaces(pack, LOOKS.map((look) => [
    ...seasonal(`floor_${look}`), ...seasonal(look),
    ...(WORLD_GROUND_LOOK_FALLBACK[look] ? seasonal(WORLD_GROUND_LOOK_FALLBACK[look]) : []),
  ]));
}
// which ground layer each look wears
const LOOK_MAT = { grass: 'grass', plains: 'meadow', farmland: 'wheat', forest: 'forestfloor', autumn_forest: 'forestfloor', conifer_forest: 'needles', jungle: 'jungle',
  bamboo: 'forestfloor', dead_forest: 'deadfloor', hills: 'hillgrass', marsh: 'marsh', paddies: 'paddy', scrub: 'scrub', desert: 'sand', snow: 'snow',
  mountains: 'scree', wasteland: 'cracked', ruins: 'rubbleground', craters: 'scorch', sea: 'shingle', lake: 'shingle', toxic_water: 'toxicmud', suburb: 'grass', city: 'grass',
  industry: 'farmyard', slums: 'farmyard', space: 'rock_dark', nebula: 'rock_dark', asteroids: 'rock_dark', gravity_well: 'rock_dark' };

// ground by world family where a look means something else (a cyberpunk 'city' is wet asphalt, not a green)
// and by the kit's look within its family: the overgrown city's paving and lawns gone to grass (tools/tex_ow.py wild*)
const VARIANT_MAT = { overgrown: { ruins: 'wildslabs', wasteland: 'scrub', city: 'wildasphalt', industry: 'wildasphalt', slums: 'wildslabs', suburb: 'meadow' } };
VARIANT_MAT.frozen = VARIANT_MAT.overgrown;   // under the forced winter the same ground lies under snow (the @winter layers)
VARIANT_MAT.flooded = { ...VARIANT_MAT.overgrown, wasteland: 'marsh', suburb: 'marsh' };   // the drowned town: silt and reeds between the streets
VARIANT_MAT.arabian = { grass: 'scrub', plains: 'scrub', suburb: 'scrub', hills: 'scrub' };   // the Arabian lands: dry scrub round the oasis towns
VARIANT_MAT.western = { grass: 'scrub', plains: 'scrub', suburb: 'scrub', city: 'scrub', hills: 'scrub', meadow: 'scrub', farmland: 'scrub' };   // the frontier: dry range grass and scrub, not a green meadow
const FAM_MAT = { scifi: { city: 'wetasphalt', industry: 'cracked', slums: 'cracked', suburb: 'cracked' }, modern: { city: 'sidewalk', industry: 'cracked', suburb: 'lawn', slums: 'cracked' } };
// Past the sides where land runs on (W.landSides), the ground, its waters and all go into haze, whole this far out (units).
const HAZE = 34;
/** Lays that haze on a material (`sh` its shader, `vWP` its world position, `vn` its value noise). */
export function landHaze(W, sh) {
  const [west, east, north, south] = W.landSides.map(Number);
  sh.uniforms.uLandLo = { value: new THREE.Vector2(west, north) }; sh.uniforms.uLandHi = { value: new THREE.Vector2(east, south) }; sh.uniforms.uMapEnd = { value: new THREE.Vector2(W.UW, W.UH) };
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uLandLo, uLandHi, uMapEnd;').replace('#include <fog_fragment>', `#include <fog_fragment>
      vec2 past = max(max(-vWP.xz * uLandLo, (vWP.xz - uMapEnd) * uLandHi), 0.);
      if (past.x + past.y > 0.) gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(0., ${HAZE}., length(past) + (vn(vWP.xz * .2) - .5) * 5.));`);
}

export function buildTerrain(W, G, opts = {}) {
  const { NW, NH, height } = W;
  // snow line: high peaks only in summer (top quarter of the tallest range), far lower in winter
  // snow line from the mountains' own heights: summer caps the top fifth of the range, winter most of it
  let hMax = 0; for (let k = 0; k < height.length; k++) if (height[k] > hMax) hMax = height[k];
  const mh = []; for (let k = 0; k < height.length; k += 5) if (W.look[k] === LID.mountains) mh.push(height[k]); mh.sort((a, b) => a - b);
  const q = (f) => mh[Math.floor(f * (mh.length - 1))];
  W.snowLineIn = (season) => opts.snowLine ?? ((opts.family === 'wuxia' && season !== 3 ? hMax + 1 : 0) || (mh.length > 50 ? (season === 3 ? Math.max(3, q(.3)) : Math.max(5.5, q(.86))) : (season === 3 ? Math.max(3.5, hMax * .4) : Math.max(6.5, hMax * .74))));   // wuxia karst stays green
  W.snowLine = W.snowLineIn(opts.season);
  // ---- data textures: looks (nearest) and distances (linear)
  const lookTex = new THREE.DataTexture(woodLook(W), NW, NH, THREE.RedFormat, THREE.UnsignedByteType);
  lookTex.magFilter = lookTex.minFilter = THREE.NearestFilter; lookTex.needsUpdate = true;
  const dist = new Uint8Array(NW * NH * 4);
  for (let k = 0; k < NW * NH; k++) {
    dist[k * 4] = Math.max(0, Math.min(255, W.roadF.d[k] * 50));
    dist[k * 4 + 1] = Math.max(0, Math.min(255, (W.riverF.d[k] + 1) * 50));
    dist[k * 4 + 2] = W.street ? Math.max(0, Math.min(255, W.street[k] * 50)) : 255;
    dist[k * 4 + 3] = Math.max(0, Math.min(255, W.coast[k] * 255));
  }
  // nearness to the mountains (the mountain look blurred over ~3 units): talus spills out onto the ground at their feet
  const mN = new Float32Array(NW * NH); for (let k = 0; k < NW * NH; k++) mN[k] = W.look[k] === LID.mountains ? 1 : 0;
  { const t = new Float32Array(NW * NH), R = 6;
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < NH; j++) { let a = 0; const row = j * NW; for (let i = -R; i <= R; i++) a += mN[row + Math.max(0, Math.min(NW - 1, i))];
        for (let i = 0; i < NW; i++) { t[row + i] = a / (2 * R + 1); a += mN[row + Math.min(NW - 1, i + R + 1)] - mN[row + Math.max(0, i - R)]; } }
      for (let i = 0; i < NW; i++) { let a = 0; for (let j = -R; j <= R; j++) a += t[Math.max(0, Math.min(NH - 1, j)) * NW + i];
        for (let j = 0; j < NH; j++) { mN[j * NW + i] = a / (2 * R + 1); a += t[Math.min(NH - 1, j + R + 1) * NW + i] - t[Math.max(0, j - R) * NW + i]; } } } }
  // R: mountain nearness; G: estuary (sand flats and bars round a river mouth)
  const mB = new Uint8Array(NW * NH * 2); for (let k = 0; k < NW * NH; k++) { mB[k * 2] = Math.min(255, mN[k] * 255); mB[k * 2 + 1] = W.estF ? Math.min(255, W.estF[k] * 255) : 0; }
  const mtnTex = new THREE.DataTexture(mB, NW, NH, THREE.RGFormat, THREE.UnsignedByteType); mtnTex.magFilter = mtnTex.minFilter = THREE.LinearFilter; mtnTex.needsUpdate = true;
  // crater fields: how deep each sample lies in its bowl (ground below its surroundings' mean), so the scorch sits in the
  // blast pits and the ground between wears ash and cracked earth
  const cB = new Uint8Array(NW * NH);
  { const CR = LID.craters, lk = woodLook(W); let any = false; for (let k = 0; k < NW * NH; k++) if (lk[k] === CR) { any = true; break; }
    if (any) { const hb = new Float32Array(height), t = new Float32Array(NW * NH), R = 9;
      for (let pass = 0; pass < 2; pass++) {
        for (let j = 0; j < NH; j++) { let a = 0; const row = j * NW; for (let i = -R; i <= R; i++) a += hb[row + Math.max(0, Math.min(NW - 1, i))];
          for (let i = 0; i < NW; i++) { t[row + i] = a / (2 * R + 1); a += hb[row + Math.min(NW - 1, i + R + 1)] - hb[row + Math.max(0, i - R)]; } }
        for (let i = 0; i < NW; i++) { let a = 0; for (let j = -R; j <= R; j++) a += t[Math.max(0, Math.min(NH - 1, j)) * NW + i];
          for (let j = 0; j < NH; j++) { hb[j * NW + i] = a / (2 * R + 1); a += t[Math.min(NH - 1, j + R + 1) * NW + i] - t[Math.max(0, j - R) * NW + i]; } } }
      for (let k = 0; k < NW * NH; k++) cB[k] = Math.max(0, Math.min(255, 128 + (hb[k] - height[k]) * 400)); } }
  const cratTex = new THREE.DataTexture(cB, NW, NH, THREE.RedFormat, THREE.UnsignedByteType); cratTex.magFilter = cratTex.minFilter = THREE.LinearFilter; cratTex.needsUpdate = true;
  const distTex = new THREE.DataTexture(dist, NW, NH, THREE.RGBAFormat, THREE.UnsignedByteType);
  distTex.magFilter = distTex.minFilter = THREE.LinearFilter; distTex.needsUpdate = true;
  const fieldTex = new THREE.DataTexture(W.fields || new Uint8Array(W.GW * W.GH * 4), W.GW, W.GH, THREE.RGBAFormat, THREE.UnsignedByteType);
  fieldTex.magFilter = fieldTex.minFilter = THREE.NearestFilter; fieldTex.needsUpdate = true;
  // layer table: look x season -> layer
  const lay = new Float32Array(LOOKS.length * 4);
  LOOKS.forEach((l, i) => SEASONS.forEach((s, j) => { let m = VARIANT_MAT[opts.variant]?.[l] || FAM_MAT[opts.family]?.[l] || LOOK_MAT[l] || 'grass'; if (m === 'paddy' && s === 'winter') m = 'plough';   // paddies drained for the winter: snow in the furrows
    lay[i * 4 + j] = G.index[m + '@' + s] ?? G.index[m] ?? 0; }));
  const L = (n) => SEASONS.map((s) => G.index[n + '@' + s] ?? G.index[n] ?? 0);
  const uniforms = {
    tGround: { value: G.tex }, tMtn: { value: mtnTex }, tCrat: { value: cratTex }, uCrat: { value: LID.craters }, uSub: { value: LID.suburb }, uAsh: { value: G.index.ash ?? 0 }, uScorch: { value: G.index.scorch ?? 0 }, tFields: { value: fieldTex }, tLook: { value: lookTex }, tDist: { value: distTex }, uSize: { value: new THREE.Vector2(NW / S, NH / S) },
    uLay: { value: lay }, uSeason: { value: opts.season ?? 1 },
    uRock: { value: G.index.rock }, uRockD: { value: G.index.rock_dark }, uScree: { value: G.index.scree }, uSnow: { value: G.index.snow }, uRoad: { value: G.index.road },
    uSetts: { value: G.index.setts }, uSand: { value: new THREE.Vector2(G.index.sand, G.index['sand@winter']) }, uShingle: { value: G.index.shingle }, uMud: { value: G.index.mud },
    uBed: { value: G.index.riverbed }, uGarden: { value: 0 }, uNight: { value: opts.night ? 1 : 0 }, uWild: { value: ['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? 1 : 0 }, uTownKind: { value: ['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? 3 : opts.family === 'wasteland' || opts.variant === 'western' || opts.variant === 'arabian' ? 2 : opts.family === 'wuxia' ? 1 : opts.family === 'modern' ? 3 : opts.family === 'scifi' ? 4 : 0 }, uAsph: { value: (['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? G.index['wildasphalt@' + SEASONS[opts.season ?? 1]] : null) ?? G.index.asphalt ?? 0 }, uWalk: { value: (['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? G.index['wildslabs@' + SEASONS[opts.season ?? 1]] : null) ?? G.index.sidewalk ?? 0 }, uLawn: { value: new Float32Array(L(['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? 'meadow' : 'lawn')) }, uWet: { value: G.index.wetasphalt ?? 0 }, uGrate: { value: G.index.grate ?? 0 }, uPark: { value: (['overgrown', 'frozen', 'flooded'].includes(opts.variant) ? G.index['wildasphalt@' + SEASONS[opts.season ?? 1]] : null) ?? G.index.parking ?? 0 }, uCracked: { value: G.index.cracked ?? 0 }, uYard: { value: G.index.farmyard }, uRuin: { value: ruinCircles(W) }, uRuinN: { value: Math.min(8, (W.settlements || []).filter((q) => q.ruined).length) },
    uFields: { value: new THREE.Vector4(...[L('wheat'), L('greencrop'), L('plough'), L('fallow')].map((a) => 0)) },
    uFieldL: { value: new Float32Array([...L('wheat'), ...L('greencrop'), ...L('plough'), ...L('fallow'), ...L('meadow'), ...L('hillgrass'), ...L('grass')]) },
    uFarm: { value: LOOKS.indexOf('farmland') }, uMtn: { value: LOOKS.indexOf('mountains') }, uHill: { value: LOOKS.indexOf('hills') }, uPaddy: { value: LOOKS.indexOf('paddies') },
    uDesert: { value: LOOKS.indexOf('desert') }, uSea: { value: LOOKS.indexOf('sea') }, uSnowLine: { value: W.snowLine },
  };
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms, G.pack?.uniforms, GROUND_WX);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed,1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray;
      ${G.pack ? tileSurfaceGLSL : ''}
      varying vec3 vWP; varying vec3 vWN;
      uniform sampler2DArray tGround; uniform sampler2D tMtn; uniform sampler2D tCrat; uniform int uCrat, uSub; uniform float uAsh, uScorch; uniform sampler2D tLook; uniform sampler2D tDist; uniform sampler2D tFields; uniform vec2 uSize;
      uniform float uLay[${LOOKS.length * 4}]; uniform int uSeason; uniform float uGarden; uniform float uNight; uniform float uWild; uniform float uTownKind, uCracked, uAsph, uWalk, uWet, uGrate, uPark; uniform float uLawn[4]; uniform vec3 uRuin[8]; uniform int uRuinN; uniform float uRock, uRockD, uScree, uSnow, uRoad, uSetts, uShingle, uMud, uBed, uYard, uSnowLine; uniform sampler2D uWxMask; uniform vec2 uWxWorld; uniform float uWxOn;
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
      // crater fields: cracked earth and drifts of ash between the pits, the pits themselves burnt black-brown with a
      // ragged pixel edge (depth in the bowl, broken by noise), so the field reads as blasted ground, not a dark mask
      if (look == uCrat) { float cd = (texture(tCrat, tp / uSize).r * 255. - 128.) / 400., cn = vn(tp * 1.3 + 4.), cs = cd + (cn - .5) * .07 + (h21(tp * 16. + 5.) - .5) * .035;
        layer = cs > .15 ? uScorch : cs > .05 || vn(tp * 1.1 + 8.) + (cn - .5) * .3 > .8 ? uAsh : uCracked; }   // ash in the pits' throats and on their thrown-up rims, a few small drifts between (no broad dark mask)
      // fields: each farmland cell two or three plots of its own crop, rows turned per plot, a worn margin between
      if (look == uFarm) {
        vec2 c = floor(tp / 4.), f = fract(tp / 4.);
        vec4 fd = texelFetch(tFields, clamp(ivec2(c), ivec2(0), ivec2(uSize / 4.) - 1), 0) * 255.;
        float split = fd.r / 255.; bool vert = fd.g > 127.;
        float side = vert ? step(split, f.x) : step(split, f.y);
        float cp = side > .5 ? fd.a : fd.b; int crop = int(mod(cp, 8.)); bool turn = cp >= 8.;
        layer = crop >= 4 ? (crop == 5 ? uFieldL[2 * 4 + uSeason] : uFieldL[6 * 4 + uSeason]) : uFieldL[crop * 4 + uSeason];
        if (turn) luv = luv.yx;
        float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)), m = abs((vert ? f.x : f.y) - split);
        if (crop < 4 && (e < .035 || m < .03)) layer = uFieldL[6 * 4 + uSeason];
      }
      // mountains: alpine meadow and talus fans at the feet (a ragged line), cliffs of banded rock on steep ground,
      // scree and bare rock above, snow caps on the gentler high ground with streaks down the gullies
      float hgt = vWP.y, nA = vn(tp * .7), nB = vn(tp * .21 + 5.), nC = vn(tp * 1.9 + 2.), nD = h21(tp * 16. + 3.);
      bool mtn = look == uMtn;
      if (mtn) {
        float foot = 2.3 + nB * 1.5 + (nC - .5) * .5, cliff = .4 + (nA - .5) * .14;
        // talus: below the cliffs and round the feet, pebbles dithered out into the grass over a metre or so
        float talus = smoothstep(foot - 1.6, foot, hgt) * (.55 + slope) + (nC - .5) * .5;
        if (slope > cliff) layer = hgt < foot + 1.2 && nC + nD * .35 > .52 ? uScree : nB > .42 ? uRock : uRockD;   // talus cones at the cliff foot
        else if (hgt < foot) layer = talus > .35 + nD * .55 ? uScree : uFieldL[5 * 4 + uSeason];
        else if (hgt < foot + 1.1 && slope < .3 && vn(tp * 1.2 + 9.) > .55) layer = uFieldL[5 * 4 + uSeason];
        else layer = slope > .27 ? (nA > .55 ? uRockD : uRock) : (vn(tp * .9 + 4.) > .62 ? uRock : uScree);
        // snow: a ragged, pixel-dithered line; lying on the gentler ground, steep faces only well above it
        float sl = uSnowLine + (vn(tp * .4) - .5) * 1.8 + (nC - .5) * .7 + (nD - .5) * .25;
        if (uTownKind > .5 && uTownKind < 1.5) {   // wuxia karst: green crowns and ledges, moss streaks down the grey faces
          if (slope < .34 + (nC - .5) * .1) layer = uFieldL[5 * 4 + uSeason]; else if (vn(vec2(tp.x * 1.6, hgt * .9) + 3.) > .84 && slope < .8) layer = uFieldL[5 * 4 + uSeason]; else layer = nB > .45 ? uRock : uRockD; }
        if ((hgt > sl && slope < (uSeason == 3 ? .48 : .42) + min(.1, (hgt - sl) * .025) && vn(tp * .6 + 20.) < .74 + (hgt - sl) * .05) || (hgt > sl - .8 && slope < .26 && vn(tp * .8 + 1.) > .62 + (sl - hgt) * .2 + nD * .08)) layer = uSnow;
      }
      else if (slope > .62) layer = uRock;
      else if (look != uSea && look != uFarm && coast < .35) { float mn = texture(tMtn, tp / uSize).r;   // talus spilling out at the range's feet
        if (mn > .02 && (uSeason != 3 || slope > .4) && mn * 3.2 + slope * 1.5 + (vn(tp * 1.1 + 6.) - .5) * .8 + (nD - .5) * .5 > .8) layer = uScree; }   // talus on steep ground just off the range
      else if (look == uHill && slope > .45) layer = uScree;
      // shores: sand or shingle down to the waterline and under it
      if (coast > .4 && vWP.y < .45) layer = vn(tp * .25) > .45 ? (uSeason == 3 ? uSand.y : uSand.x) : uShingle;
      if (vWP.y < -.05) layer = uShingle;
      // rivers: a muddy bed and bank
      // rivers: a bed, then banks that widen and narrow along the course: mud at the water, shingle bars on the
      // inside of bends (noise), a ragged pixel fringe into the grass
      { float bn = vn(tp * 1.3), bw = .1 + vn(tp * .28 + 2.) * .5 + bn * .12, fr = h21(tp * 16. + 9.);
        if (river < .1) layer = uBed;
        else if (river < bw) layer = vn(tp * .5 + 7.) > .58 ? uShingle : (bn > .62 ? uShingle : uMud);
        else if (river < bw + .14 && fr > .45 + (river - bw) * 3.) layer = fr > .8 ? uShingle : uMud; }
      // estuary: the flats and bars round a river mouth are sand, a ragged rim of wet mud at the waterline
      { float es = texture(tMtn, tp / uSize).g + (h21(tp * 16. + 13.) - .5) * .2;
        if (es > .3 && vWP.y < .3 && (slope < .5 || es > .6)) layer = uSeason == 3 ? (vWP.y > .035 + (vn(tp * 2.3) - .5) * .03 ? uSnow : uSand.y) : uSand.x; }   // winter: the bars' crowns under snow
      // ways: worn earth, a ragged edge pixel
      float rw = .3 + (h21(tp * 3.1) - .5) * .06;
      if (road < rw && river > .05) layer = uTownKind > 3.5 ? uWet : uTownKind > 2.5 ? uAsph : uRoad;
      // town ground: paved streets with gardens and yards between (medieval), more packed-earth yards (eastern),
      // dirt lanes over cracked earth and yards (scrap towns)
      // modern: asphalt streets, a sidewalk kerb, lawns between; cyberpunk: wet asphalt, grated walkways, wet yards
      if (uTownKind > 2.5) { if (street < .2) layer = uTownKind > 3.5 ? uWet : uAsph; else if (street < .3) layer = uTownKind > 3.5 ? uGrate : uWalk;
        else if (street > 3.7 && street < 4.) layer = uTownKind > 3.5 ? (vn(tp * .8) > .55 ? uCracked : uWet) : (vn(tp * .7) > .62 ? uPark : uWalk);
        else if ((uTownKind > 3.5 ? street < 3.5 : look == uSub) && layer != uRoad && layer != uAsph && layer != uWet) layer = uTownKind > 3.5 ? (vn(tp * .9) > .5 ? uWet : uCracked) : uLawn[uSeason]; }
      else if (street < .22) layer = uTownKind > 1.5 ? uRoad : uSetts;
      else if (street < 3.5 && layer != uRoad) { float v = vn(tp * .9);
        bool green = layer == uFieldL[4 * 4 + uSeason] || layer == uFieldL[5 * 4 + uSeason] || layer == uFieldL[6 * 4 + uSeason];
        layer = uTownKind > 1.5 ? (v > .55 ? uYard : uCracked) : v > (uTownKind > .5 ? .7 : .86) ? uYard : green ? layer : uFieldL[6 * 4 + uSeason]; }
      // a town the story ruined: its ground burnt, cracked earth and ash drifts with scorched patches, the lanes
      // still showing as worn earth through the ash (a ragged, noise-broken edge)
      for (int i = 0; i < 8; i++) { if (i >= uRuinN) break; vec3 rc = uRuin[i];
        float rd = length(tp - rc.xy) - rc.z + (vn(tp * .6 + float(i) * 3.1) - .5) * 1.6 + (vn(tp * 2.4) - .5) * .5 + (h21(tp * 16. + 3.) - .5) * .3;
        if (rd < 0. && river > .05 && slope < .5) { float v = vn(tp * 1.2 + 5.), w = vn(tp * 3.1 + 1.);
          layer = street < .22 || road < rw ? (w > .6 ? uAsh : uRoad) : v > .6 ? uAsh : v > .52 && rd < -.8 ? uScorch : w > .7 ? uYard : uCracked; } }
      // rock and scree on steep ground: projected from the side (triplanar-lite), snapped per texel in 3D, so cliffs
      // show their strata instead of top-down texels stretched down the face
      if ((layer == uRock || layer == uRockD || layer == uScree) && slope > .3) {
        vec3 t3 = (floor(vWP * 16.) + .5) / 16.;
        luv = (abs(vWN.x) > abs(vWN.z) ? t3.zy : t3.xy) / 8.;
      }
      vec3 col = G(layer, luv);
      // rock strata: bands by height (a gently warped dip), each its own tone, lit ledge above a dark crack, so a
      // cliff reads as layered stone from afar as well as up close
      if (layer == uRock || layer == uRockD) {
        float sy = (floor(vWP.y * 16.) + .5) / 16. * 2.3 + vn(tp * .09 + 3.) * 3.2 + vn(tp * .45) * .55;
        float bi = floor(sy), bf = fract(sy), bt = h21(vec2(bi, 7.3 + layer));
        col *= bt < .3 ? vec3(1.1, 1.02, .9) : bt < .55 ? vec3(.93, .95, 1.0) : bt < .8 ? vec3(1.0) : vec3(.8, .8, .84);
        if (slope > .3) { if (bf > .9) col *= 1.2; else if (bf < .08) col *= .6; }
        col *= .88 + .24 * step(.5, vn(tp * .6 + 11.));   // broad lit / shaded facets
      } else if (layer == uSnow && slope > .3) col *= vec3(.86, .9, 1.02);   // snow on steep faces: cool, in shade

      if (road >= rw && road < rw + .1 && river > .05 && layer != uSetts) col *= .86;
      // the land's slow variation, so no layer's repeat shows
      float mv = vn(tp * .05) * .6 + vn(tp * .13) * .4; col *= .9 + .2 * mv; col = mix(col, col * vec3(1.08, 1.04, .82), smoothstep(.55, .8, vn(tp * .035 + 3.)) * .5);
      ${G.pack ? `// Pack colours on terrain; cliff faces, roads, banks and settlement paving keep their materials.
      if (slope < (mtn ? .3 : .62) && road >= rw && river > .7 && street >= 3.5 && coast < .4 && vWP.y >= 0.) {
        vec4 art = tileSurface(look, vWP.xz / ${C}. - ${PAD}.);
        col = mix(col, art.rgb, art.a);
      }` : ''}
      // weather on the ground: fresh snow settling on flat land while it snows, wet ground under rain
      float gWet = 0.;
      if (uWxOn > .5 && vWP.y >= 0.) {
        vec4 wx = texture2D(uWxMask, vWP.xz / uWxWorld);
        float sn = smoothstep(.3, .85, wx.b), lie = step(slope, .5) * step(vn(tp * 1.3 + 5.) * .55 + vn(tp * 4.1) * .25 + .12, sn);
        if (layer != uSnow) col = mix(col, G(uSnow, luv) * vec3(.97, .99, 1.03), lie * .9);
        gWet = smoothstep(.25, .8, wx.g) * (1. - lie);
        col *= 1. - gWet * (coast > .4 ? .12 : .3);
      }
      diffuseColor.rgb *= col;
      // night streets: modern asphalt catches the sodium lamps; cyberpunk kerbs glow neon (cyan / magenta by block)
      // Faint moonlight preserves the route's value even under trees, without washing out the ground textures.
      vec3 gGlow = vec3(0.);
      if (uNight > .5) {
        if ((road < rw && river > .05) || street < .22) gGlow = vec3(.006, .009, .014) + col * .06;
        else if (coast > .4 && vWP.y >= 0. && vWP.y < .3) gGlow = vec3(.008, .012, .02) + col * .06;
      }
      if (uNight > .5 && uTownKind > 2.5 && uWild < .5 && (street < .3 || (road < rw && river > .05))) {
        bool kerb = street >= .17 && street < .3;
        if (uTownKind > 3.5) gGlow += kerb ? (h21(floor(tp * .5)) > .5 ? vec3(.0, .13, .17) : vec3(.15, .01, .13)) : col * vec3(.25, .3, .5);
        else gGlow += kerb ? vec3(.05, .04, .025) : col * vec3(.3, .22, .1);
      }
    `).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n      roughnessFactor = mix(roughnessFactor, .38, gWet * .8);')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n      totalEmissiveRadiance += gGlow;')
    landHaze(W, sh);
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
  if (W.landSides.some(Boolean)) group.add(skirt(W, mat, step, VW, VH));
  // the land of a story in several seasons at once (seasons.js)
  opts.seasons?.paint(mat, (sh, at, uniforms) => { sh.uniforms.uSnowLines = { value: new THREE.Vector2(W.snowLineIn(1), W.snowLineIn(3)) };
    sh.fragmentShader = sh.fragmentShader.replace('uniform int uSeason;', `${uniforms} uniform vec2 uSnowLines; int uSeason;`).replace('uYard, uSnowLine;', 'uYard; float uSnowLine;')
      .replace('void main() {', `void main() {\n uSeason = ${at}; uSnowLine = uSeason == 3 ? uSnowLines.y : uSnowLines.x;`); });
  return { group, mat, uniforms, setSeason: (s) => (uniforms.uSeason.value = s) };
}

// the land past the map's edge: its border heights carried outward, easing to a level plain (under the sea on its sides)
function skirt(W, mat, step, VW, VH) {
  const { NW, NH, height } = W, rim = [], at = (i, j) => [i * step / S, height[j * step * NW + i * step], j * step / S];
  for (let i = 0; i < VW - 1; i++) rim.push(at(i, 0));
  for (let j = 0; j < VH - 1; j++) rim.push(at(VW - 1, j));
  for (let i = VW - 1; i > 0; i--) rim.push(at(i, VH - 1));
  for (let j = VH - 1; j > 0; j--) rim.push(at(0, j));
  let mean = 0, dry = 0; for (const p of rim) if (p[1] > 0) { mean += p[1]; dry++; } mean = dry ? mean / dry : .2;
  const OUT = [0, 1.5, 4, 8, 14, 24, HAZE + 6, 500], n = rim.length, x1 = rim[VW - 1][0], z1 = rim[VW + VH - 2][2], cx = x1 / 2, cz = z1 / 2, pos = [], idx = [];
  const side = (x, z) => [x === 0, x === x1, z === 0, z === z1].some((on, k) => on && !W.landSides[k]);
  OUT.forEach((d, k) => rim.forEach(([x, y, z], i) => {
    const t = Math.min(1, d / 24), e = t * t * (3 - 2 * t);
    // straight out from the middle, scaled so every ring stays a rectangle and no two strips cross
    pos.push(cx + (x - cx) * (1 + d / cx), y + ((side(x, z) ? -3 : mean) - y) * e, cz + (z - cz) * (1 + d / cz));
    if (k) { const a = (k - 1) * n + i, b = (k - 1) * n + (i + 1) % n, c = a + n, e2 = b + n; idx.push(a, b, c, b, e2, c); }
  }));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
}

// ruined towns' burnt ground: centre and reach (units) of each, at most 8
function ruinCircles(W) {
  const a = new Array(8).fill(0).map(() => new THREE.Vector3(-1e4, -1e4, 0));
  (W.settlements || []).filter((q) => q.ruined && q.units?.length).slice(0, 8).forEach((q, i) => {
    let cx = 0, cz = 0; for (const [x, z] of q.units) { cx += x + .5; cz += z + .5; } cx /= q.units.length; cz /= q.units.length;
    let r = 0; for (const [x, z] of q.units) r = Math.max(r, Math.hypot(x + .5 - cx, z + .5 - cz));
    a[i].set(cx, cz, r + .3);
  });
  return a;
}
