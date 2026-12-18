// Exploration (gameplay plan step 4): a light fog over the land the party has not seen. One sheet over the whole
// map, low enough that hills and towers stand out of it; its thickness per cell comes from a small texture of
// the seen cells (smoothly filtered, so the edge of the known land is soft), broken up by drifting noise.
import * as THREE from 'three';

export function buildUnseen(W, C, PAD) {
  const w = W.GW - PAD * 2, h = W.GH - PAD * 2;
  const data = new Uint8Array(w * h).fill(255);
  const tex = new THREE.DataTexture(data, w, h, THREE.RedFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { tSeen: { value: tex }, uT: { value: 0 }, uOn: { value: 0 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vWP; void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.); vWP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }',
    fragmentShader: `varying vec2 vUv; varying vec3 vWP; uniform sampler2D tSeen; uniform float uT, uOn;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        float u = texture2D(tSeen, vUv).r;   // 1 unseen, 0 seen
        vec2 q = floor(vWP.xz * 4.) / 4.;      // stepped, like the map's pixels
        float c = n(q * .35 + vec2(uT * .05, uT * .02)) * .6 + n(q * .9 - vec2(uT * .03, 0.)) * .4;
        float a = smoothstep(.15, .85, u) * (.42 + c * .3) * uOn;
        if (a < .01) discard;
        gl_FragColor = vec4(mix(vec3(.80, .84, .90), vec3(.94, .95, .97), c), a); }`,
  });
  const g = new THREE.PlaneGeometry(w * C, h * C); g.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(g, mat); mesh.position.set((PAD + w / 2) * C, .9, (PAD + h / 2) * C); mesh.renderOrder = 5; mesh.name = 'unseen';
  return {
    mesh,
    // bits: per map cell (y * width + x) 1 when seen; null shows no fog
    set(width, height, bits) {
      if (!bits || width !== w || height !== h) { mat.uniforms.uOn.value = 0; return; }
      // the texture's rows run up the plane's v, which runs against the map's y
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) data[(h - 1 - y) * w + x] = bits[y * w + x] ? 0 : 255;
      tex.needsUpdate = true; mat.uniforms.uOn.value = 1;
    },
    tick(t) { mat.uniforms.uT.value = t; },
  };
}
