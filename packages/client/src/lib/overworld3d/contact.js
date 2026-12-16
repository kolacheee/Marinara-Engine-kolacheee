// Contact shadows: a soft darkening of the ground right round the foot of everything standing on it (rocks,
// boulders, scree, trunks, walls, houses). The sun is low in the south-east, so a model's own shadow falls
// north-west, behind it as the map looks north. Without this, small things on bright grass have nothing dark
// where they meet the ground and read as floating.
// How it works, once after the models are built:
//  1. Render every model straight down from above, keeping only the parts within FOOT of the ground under
//     them. That gives a footprint mask.
//  2. Blur the mask a little.
//  3. The ground shader darkens by the blurred mask. The footprint itself is hidden under the model, so what
//     shows is a soft rim round it.
import * as THREE from 'three';
import { S } from './worldmap.js';

const PX = 16, FOOT = .22, STRENGTH = .5, BLUR = 2.4;   // mask texels per unit, height kept above ground, darkening, blur radius (texels)
const quadVS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

export function apply(renderer, scene, W, terrain, hTex, hide = []) {
  const res = Math.min(PX, 4096 / Math.max(W.UW, W.UH)), w = Math.round(W.UW * res), h = Math.round(W.UH * res);
  const opt = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
  const foot = new THREE.WebGLRenderTarget(w, h, opt), tmp = new THREE.WebGLRenderTarget(w, h, { ...opt, depthBuffer: false }), out = new THREE.WebGLRenderTarget(w, h, { ...opt, depthBuffer: false });
  // 1. the footprints: fragments of models no higher than FOOT above the ground (hTex: R,G = (height + 20) * 1000)
  const footMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { hTex: { value: hTex }, uN: { value: new THREE.Vector2(W.NW, W.NH) } },
    vertexShader: `#include <common>
      varying vec3 vW;
      void main(){ vec4 p = vec4(position, 1.);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        vW = (modelMatrix * p).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: `uniform sampler2D hTex; uniform vec2 uN; varying vec3 vW;
      void main(){ vec4 t = texelFetch(hTex, ivec2(clamp(vW.xz * ${S}.0, vec2(0.), uN - 1.)), 0); float g = (t.r * 255. * 256. + t.g * 255.) / 1000. - 20.;
        if (vW.y - g > ${FOOT} || vW.y < g - .6) discard; gl_FragColor = vec4(1.); }` });
  const cam = new THREE.OrthographicCamera(-W.UW / 2, W.UW / 2, W.UH / 2, -W.UH / 2, 1, 400);
  cam.position.set(W.UW / 2, 200, W.UH / 2); cam.up.set(0, 0, -1); cam.lookAt(W.UW / 2, 0, W.UH / 2);   // image right = +x, image up = -z
  const was = hide.map((o) => o.visible), bg = scene.background, fog = scene.fog;
  hide.forEach((o) => (o.visible = false)); scene.overrideMaterial = footMat; scene.background = null; scene.fog = null;
  renderer.setRenderTarget(foot); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
  scene.overrideMaterial = null; scene.background = bg; scene.fog = fog; hide.forEach((o, i) => (o.visible = was[i]));
  // 2. a two-pass blur
  const blur = new THREE.ShaderMaterial({ uniforms: { src: { value: null }, dir: { value: new THREE.Vector2() } }, vertexShader: quadVS, depthTest: false,
    fragmentShader: `uniform sampler2D src; uniform vec2 dir; varying vec2 vUv;
      void main(){ float s = 0., tw = 0.; for (int i = -4; i <= 4; i++){ float wt = exp(-float(i * i) / ${(2 * BLUR * BLUR).toFixed(2)}); s += texture2D(src, vUv + dir * float(i)).r * wt; tw += wt; } gl_FragColor = vec4(s / tw); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blur), qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.Camera();
  for (const [src, dst, d] of [[foot, tmp, [1 / w, 0]], [tmp, out, [0, 1 / h]]]) { blur.uniforms.src.value = src.texture; blur.uniforms.dir.value.set(...d); renderer.setRenderTarget(dst); renderer.render(qs, qc); }
  renderer.setRenderTarget(null); foot.dispose(); tmp.dispose(); footMat.dispose(); blur.dispose(); quad.geometry.dispose();
  // 3. the ground darkens by it, before its colour is handed to the lighting (so the rim is a darker ground colour, lit like the rest)
  const mat = terrain.mat, prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => { prev.call(mat, sh, r);
    sh.uniforms.tContact = { value: out.texture }; sh.uniforms.uCSize = { value: new THREE.Vector2(W.UW, W.UH) };
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tContact; uniform vec2 uCSize;')
      .replace('#include <lights_physical_fragment>', `{ float cm = texture2D(tContact, vec2(vWP.x / uCSize.x, 1. - vWP.z / uCSize.y)).r; diffuseColor.rgb *= 1. - ${STRENGTH} * smoothstep(.02, .3, cm); }\n#include <lights_physical_fragment>`); };
  mat.needsUpdate = true;
  return out.texture;
}
