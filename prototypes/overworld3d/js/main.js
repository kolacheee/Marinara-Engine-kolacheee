// Prototype page for the 3D Overworld: loads a dumped world (worlds/<name>.json) and mounts the scene that lives in
// the client (packages/client/src/lib/overworld3d). Serve the repo root and open
// /prototypes/overworld3d/index.html?world=fantasy-21&x=26&y=29&d=34&season=1&night=0&hq=1
import * as THREE from 'three';
import { mountOverworld3d } from '../../../packages/client/src/lib/overworld3d/scene.js';

const Q = new URLSearchParams(location.search);
const cell = (k) => (Q.has(k) ? Q.get(k).split(',').map(Number) : null);
const data = await (await fetch(`worlds/${Q.get('world') || 'fantasy-21'}.json`)).json();
const api = await mountOverworld3d(document.body, {
  data, assetBase: '../../packages/client/public/overworld3d/', debug: true,
  season: +(Q.get('season') ?? 1), night: Q.has('night') ? Q.get('night') === '1' : undefined, hq: Q.get('hq') !== '0',
  distance: +(Q.get('d') || 34), pitch: +(Q.get('pitch') || 52),
  target: Q.has('x') ? [+Q.get('x'), +Q.get('y')] : null, party: cell('party'), labels: Q.get('labels') !== '0',
  water: Q.get('nowater') !== '1', contact: Q.get('contact') !== '0',
  gallery: Q.get('sites') === 'gallery' ? [+Q.get('x'), +Q.get('y')] : null,
  onReady: () => (document.body.dataset.ready = '1'),
});
window.__W = api.W;
window.__ow3d = { THREE, scene: api.scene, W: api.W, camera: api.camera, api };
