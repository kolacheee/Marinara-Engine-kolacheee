// Mock-up only: rough space-weather effects dropped into the 3D star map for the plan (not game code).
const q = new URLSearchParams(location.search), kind = q.get('fx');
const wait = () => new Promise((ok) => { const t = setInterval(() => { if (window.__ow3d && document.body.dataset.ready) { clearInterval(t); ok(); } }, 100); });
await wait();
const { THREE, scene } = window.__ow3d, C = 4, PAD = 3;
const [cx, cy] = (q.get('at') || `${q.get('x')},${q.get('y')}`).split(',').map(Number);
const X = (cx + PAD + .5) * C, Z = (cy + PAD + .5) * C, R = +(q.get('r') || 6) * C;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const soft = (inner, outer) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
// pixel-ish cloud: noise blobs stamped on a small canvas, drawn nearest so it keeps the map's pixel look
const cloudTex = (col) => { const n = 48, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d');
  for (let i = 0; i < 60; i++) { const x = n / 2 + (rnd() - .5) * n * .6, y = n / 2 + (rnd() - .5) * n * .6, r = 3 + rnd() * 9; g.fillStyle = col.replace('A', (.08 + rnd() * .12).toFixed(2)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; };
const flat = (tex, size, x, y, z, op, add = true) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = rnd() * 6.3; m.position.set(x, y, z); m.renderOrder = 20; scene.add(m); return m; };
const lines = (pts, color, op) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); l.renderOrder = 21; scene.add(l); return l; };
const inDisc = () => { const a = rnd() * 6.3, d = Math.sqrt(rnd()) * R; return [X + Math.cos(a) * d, Z + Math.sin(a) * d]; };
if (kind === 'ion') {
  for (let i = 0; i < 16; i++) { const [x, z] = inDisc(); flat(cloudTex('rgba(120,90,255,A)'), 8 + rnd() * 10, x, 1.5 + rnd() * 2.5, z, .22); }
  flat(soft('rgba(70,50,180,0.5)', 'rgba(0,0,0,0)'), R * 2.2, X, 1, Z, .35, false);
  const pts = []; for (let b = 0; b < 5; b++) { let [x, z] = inDisc(), y = 3; const a = rnd() * 6.3; for (let s = 0; s < 6; s++) { const nx = x + Math.cos(a) * 1 + (rnd() - .5) * 1.4, nz = z + Math.sin(a) * 1 + (rnd() - .5) * 1.4, ny = y + (rnd() - .5) * .8; pts.push(x, y, z, nx, ny, nz); x = nx; z = nz; y = ny; } }
  lines(pts, 0xc8e4ff, .7); const glow = []; for (let i = 0; i < pts.length; i += 6) glow.push(pts[i] + .08, pts[i + 1], pts[i + 2], pts[i + 3] + .08, pts[i + 4], pts[i + 5]); lines(glow, 0x7a8cff, .6);
}
if (kind === 'flare') {
  flat(soft('rgba(255,240,200,0.9)', 'rgba(255,170,60,0)'), R * .7, X, 2, Z, .45);
  flat(soft('rgba(255,190,110,0.5)', 'rgba(255,120,40,0)'), R * 2.6, X, 1.8, Z, .28);
  const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.3 + rnd() * .3, l = R * (.4 + rnd() * .5); pts.push(X + Math.cos(a) * R * .2, 2.1, Z + Math.sin(a) * R * .2, X + Math.cos(a) * l, 2.1, Z + Math.sin(a) * l); }
  lines(pts, 0xffc070, .18);
}
if (kind === 'meteor') {
  const pts = [], heads = []; for (let i = 0; i < 70; i++) { const [x, z] = inDisc(), y = 1 + rnd() * 4, l = 1.5 + rnd() * 3.5; pts.push(x, y, z, x - l * .8, y + l * .25, z - l * .45); heads.push(x, y, z); }
  lines(pts, 0xffb070, .5);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(heads, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff0c0, size: 3, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.renderOrder = 22; scene.add(p);
}
if (kind === 'rad') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let r = 60; r < 128; r += 2) { g.strokeStyle = `rgba(110,255,140,${(Math.sin(r * .7) * .5 + .5) * .35 * Math.sin((r - 60) / 68 * Math.PI)})`; g.lineWidth = 1; g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; flat(t, R * 2.4, X, 1.2, Z, .6);
  flat(soft('rgba(60,200,90,0.0)', 'rgba(0,0,0,0)'), 1, X, 1, Z, 0);
  for (let i = 0; i < 8; i++) { const [x, z] = inDisc(); if (Math.hypot(x - X, z - Z) < R * .55) continue; flat(cloudTex('rgba(80,255,120,A)'), 4 + rnd() * 4, x, 1.4, z, .1); }
}
if (kind === 'surge') {
  for (let i = 0; i < 14; i++) { const [x, z] = inDisc(); flat(cloudTex(rnd() < .5 ? 'rgba(170,90,200,A)' : 'rgba(110,80,190,A)'), 9 + rnd() * 10, x, 1 + rnd() * 3, z, .3, false); }
}
if (kind === 'lens') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let r = 20; r < 128; r += 9) { g.strokeStyle = `rgba(200,180,255,${.5 * (1 - r / 128)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(128, 128, r, r * .92, .3, 0, 7); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; flat(t, R * 2.2, X, 1.3, Z, .45);
}
document.body.dataset.fx = '1';
