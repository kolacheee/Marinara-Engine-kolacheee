// Street paving for a 3D combat board: stones laid square by square, so every joint either is a line of the
// board's grid or falls inside one square. (The town view's own paving has stones of uneven widths, whose joints
// ran across the grid and made the squares hard to count.) In the colours of those textures, at their scale: 32 px a square.
import * as THREE from 'three';

const hash = (x, y, k = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
const PX = 32, N = 8;   // 8 by 8 squares before it repeats
const STYLES = {
  modern: { joint: '#8a877e', stones: ['#b8b3ab', '#bfbaad', '#b0aba3', '#bab5a8'], mark: '#a7a299', split: .62 },
  eastern: { joint: '#5f5b53', stones: ['#8f8a81', '#969081', '#85817a', '#8c8880'], mark: '#7d7971', split: .16 },
};
const shade = (hex, by) => '#' + [1, 3, 5].map((k) => Math.max(0, Math.min(255, parseInt(hex.slice(k, k + 2), 16) + by)).toString(16).padStart(2, '0')).join('');
const cache = {};

/** The paving of a setting's town board (span 8 squares, starting at the board's corner), or null where the setting has none. */
export function pavingTex(kit) {
  const S = STYLES[kit]; if (!S) return null;
  if (cache[kit]) return cache[kit];
  const cv = document.createElement('canvas'); cv.width = cv.height = PX * N; const d = cv.getContext('2d');
  d.fillStyle = S.joint; d.fillRect(0, 0, cv.width, cv.height);
  const stone = (x, y, w, h, r) => { const c = S.stones[Math.floor(r(1) * S.stones.length)];
    d.fillStyle = c; d.fillRect(x, y, w, h);
    d.fillStyle = shade(c, 12); d.fillRect(x, y, w, 1); d.fillRect(x, y, 1, h);      // lit along the top and left
    d.fillStyle = shade(c, -18); d.fillRect(x, y + h - 1, w, 1); d.fillRect(x + w - 1, y, 1, h);
    d.fillStyle = S.mark; for (let k = 0; k < 2; k++) if (r(4 + k) < .55) d.fillRect(x + 3 + Math.floor(r(6 + k) * (w - 10)), y + 3 + Math.floor(r(8 + k) * (h - 6)), 3 + Math.floor(r(10 + k) * 4), 1); };
  for (let cy = 0; cy < N; cy++) for (let cx = 0; cx < N; cx++) {
    const x = cx * PX + 1, y = cy * PX + 1, w = PX - 2, h = PX - 2, R = (k) => hash(cx, cy, k), half = (w - 2) / 2;
    const at = (i) => (k) => hash(cx + i * 17, cy + i * 31, k);
    const how = R(50) < S.split ? R(51) : 1;   // whole, two across, two down or four
    if (how < .4) { stone(x, y, half, h, at(1)); stone(x + half + 2, y, half, h, at(2)); }
    else if (how < .75) { stone(x, y, w, half, at(1)); stone(x, y + half + 2, w, half, at(2)); }
    else if (how < 1) for (let i = 0; i < 4; i++) stone(x + (i % 2) * (half + 2), y + (i >> 1) * (half + 2), half, half, at(1 + i));
    else stone(x, y, w, h, at(1)); }
  const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (cache[kit] = t);
}
