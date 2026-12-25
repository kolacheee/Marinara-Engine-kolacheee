// Exploration (gameplay plan step 4): a light fog over the land the party has not seen. One sheet over the whole
// map, over the woods, following the land; its thickness per cell comes from a small texture of
// the seen cells (smoothly filtered, so the edge of the known land is soft), broken up by drifting noise.
import * as THREE from 'three';

export function buildUnseen(W, C, PAD, night = false) {
  const w = W.GW - PAD * 2, h = W.GH - PAD * 2;
  // four texels a cell, the seen mask blurred over them, so the known land's edge is round and soft
  const K = 4, tw = w * K, th = h * K;
  const data = new Uint8Array(tw * th).fill(255), tmp = new Float32Array(tw * th), tmp2 = new Float32Array(tw * th);
  const tex = new THREE.DataTexture(data, tw, th, THREE.RedFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uRim: { value: new THREE.Vector2(PAD / w, PAD / h) }, tSeen: { value: tex }, uT: { value: 0 }, uOn: { value: 0 }, uTint: { value: new THREE.Color(...(night ? [.17, .2, .3] : [1, 1, 1])) } },
    vertexShader: 'varying vec2 vUv; varying vec3 vWP; void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.); vWP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }',
    fragmentShader: `varying vec2 vUv; varying vec3 vWP; uniform sampler2D tSeen; uniform float uT, uOn; uniform vec3 uTint; uniform vec2 uRim;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        float u = texture2D(tSeen, vUv).r;   // 1 unseen, 0 seen
        vec2 q = floor(vWP.xz * 4.) / 4.;      // stepped, like the map's pixels
        float c = n(q * .35 + vec2(uT * .05, uT * .02)) * .6 + n(q * .9 - vec2(uT * .03, 0.)) * .4;
        // banks and thin places far wider than a cell: over open water nothing else breaks up the sheet
        float bank = n(q * .07 + vec2(uT * .012, 0.)) * .65 + n(q * .17 - vec2(0., uT * .016)) * .35;
        vec2 out2 = max(max(-vUv, vUv - 1.), 0.) / uRim;   // past the known map's border it thins out, with no edge
        float veil = smoothstep(.12, .88, u); veil *= veil;   // the light adds up linearly, so over a dark sea the first hint of white already shows
        float a = veil * (.16 + c * .2 + smoothstep(.3, .75, bank) * .24) * (1. - smoothstep(0., .9, max(out2.x, out2.y))) * uOn;
        if (a < .0004) discard;
        gl_FragColor = vec4(mix(vec3(.80, .84, .90), vec3(.94, .95, .97), c) * uTint, a); }`,
  });
  // the sheet follows the land a little above the treetops (the highest ground round each point), so woods
  // and hills are veiled as the plains are and nothing pokes through
  const sw = Math.round(W.GW * C / 1.5), sh = Math.round(W.GH * C / 1.5), g = new THREE.PlaneGeometry(W.GW * C, W.GH * C, sw, sh); g.rotateX(-Math.PI / 2);
  g.translate((PAD + w / 2) * C, 0, (PAD + h / 2) * C);
  // the texture covers the map alone; its border's cells go on into the land past it
  for (let uv = g.attributes.uv, i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * W.GW - PAD) / w, (uv.getY(i) * W.GH - PAD) / h);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); let top = 0;
    for (const [dx, dz] of [[0, 0], [1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) top = Math.max(top, W.heightAt(x + dx, z + dz));
    pos.setY(i, top + 2.8); }
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mat); mesh.renderOrder = 5; mesh.name = 'unseen';
  return {
    mesh,
    // bits: per map cell (y * width + x) 1 when seen; null shows no fog
    set(width, height, bits) {
      if (!bits || width !== w || height !== h) { mat.uniforms.uOn.value = 0; return; }
      // the texture's rows run up the plane's v, which runs against the map's y
      for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) tmp[(th - 1 - ty) * tw + tx] = bits[Math.floor(ty / K) * w + Math.floor(tx / K)] ? 0 : 1;
      const R = 5, blur = (src, dst, dx, dy) => { for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { let sum = 0, n = 0;
        for (let k = -R; k <= R; k++) { const xx = x + dx * k, yy = y + dy * k; if (xx < 0 || yy < 0 || xx >= tw || yy >= th) continue; sum += src[yy * tw + xx]; n++; }
        dst[y * tw + x] = sum / n; } };
      blur(tmp, tmp2, 1, 0); blur(tmp2, tmp, 0, 1);
      for (let i = 0; i < tmp.length; i++) data[i] = Math.round(tmp[i] * 255);
      tex.needsUpdate = true; mat.uniforms.uOn.value = 1;
    },
    tick(t) { mat.uniforms.uT.value = t; },
  };
}
