// Prototype page for the 3D Overworld: loads a dumped world (worlds/<name>.json) and mounts the scene that lives in
// the client (packages/client/src/lib/overworld3d). Serve the repo root and open
// /prototypes/overworld3d/index.html?world=fantasy-21&x=26&y=29&d=34&season=1&night=0&hq=1
import * as THREE from 'three';
import { mountOverworld3d } from '../../../packages/client/src/lib/overworld3d/scene.js';

const Q = new URLSearchParams(location.search);
const cell = (k) => (Q.has(k) ? Q.get(k).split(',').map(Number) : null);
const data = await (await fetch(`worlds/${Q.get('world') || 'fantasy-21'}.json`)).json();
// ?ruined=start or ?ruined=p3,p7 : settlements the story ruined, built as burnt shells
if (Q.has('ruined')) { const ids = Q.get('ruined').split(',').map((id) => (id === 'start' ? data.startId : id)); for (const p of data.places) if (ids.includes(p.id)) p.ruined = true; }
const api = await mountOverworld3d(document.body, {
  data, assetBase: '../../packages/client/public/overworld3d/', debug: true,
  season: +(Q.get('season') ?? 1), night: Q.has('night') ? Q.get('night') === '1' : undefined, hq: Q.get('hq') !== '0', detail: Q.get('detail') || 'high',
  distance: +(Q.get('d') || 34), pitch: +(Q.get('pitch') || 52),
  partySheet: Q.has('party') ? '/packages/client/public/party-sprites/high_fantasy/0.png' : null,
  target: Q.has('x') ? [+Q.get('x'), +Q.get('y')] : null, party: cell('party'), labels: Q.get('labels') !== '0',
  water: Q.get('nowater') !== '1', contact: Q.get('contact') !== '0',
  gallery: Q.get('sites') === 'gallery' ? [+Q.get('x'), +Q.get('y')] : null,
  onReady: () => (document.body.dataset.ready = '1'),
});
// ?weather=rain or rain@x,y,r;fog@x,y,r : local weather patches (default: radius 7 round the view), clear elsewhere.
if (Q.has('weather')) {
  const { width, height } = data.world ?? data;
  const types = new Array(width * height).fill('clear');
  for (const part of Q.get('weather').split(';')) {
    const [type, where] = part.split('@');
    const [px, py, r] = where ? where.split(',').map(Number) : [+(Q.get('x') || width / 2), +(Q.get('y') || height / 2), 7];
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (Math.hypot(x - px, y - py) <= r) types[y * width + x] = type;
  }
  api.setWeather({ width, height, types });
}
// ?seen=x,y,r : exploration fog everywhere but a circle (radius r cells round x,y)
if (Q.has('seen')) {
  const { width, height } = data.world ?? data, [px, py, r] = Q.get('seen').split(',').map(Number), bits = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (Math.hypot(x - px, y - py) <= r) bits[y * width + x] = 1;
  api.setSeen(width, height, bits);
}
// ?nodes=1 : one gathering node of each kind in a 2x2 square by the view (?nodes=taken: taken ones), for looks
if (Q.has('nodes')) { const x0 = +(Q.get('x') || 0), y0 = +(Q.get('y') || 0), t = Q.get('nodes') === 'taken', kinds = ['herb', 'ore', 'timber', 'salvage', 'fish'];
  api.setNodes(kinds.map((kind, i) => ({ id: `g${i + 1}`, kind, at: i === 4 ? { x: x0 + +(Q.get('fx') || 0), y: y0 + +(Q.get('fy') || 0) } : { x: x0 + (i % 2 ? .3 : -.3), y: y0 + (i < 2 ? -.25 : .25) }, taken: t }))); }
window.__W = api.W;
window.__ow3d = { THREE, scene: api.scene, W: api.W, camera: api.camera, api };
// ?stones=1 : an unlit and a lit waystone side by side by the view (?stones=lit: both lit), for looks
if (Q.has('stones')) { const x0 = +(Q.get('x') || 0), y0 = +(Q.get('y') || 0), lit = Q.get('stones') === 'lit';
  api.setNodes([{ id: 'w1', kind: 'waystone', at: { x: x0 - .22, y: y0 }, lit }, { id: 'w2', kind: 'waystone', at: { x: x0 + .22, y: y0 }, lit: true }]); }
