// @ts-nocheck
// A foe drawn from its own picture (a creature pack's block of four facings) on a dungeon's map in 3D, so a creature a
// maker drew looks on the map as it does in the fight. It moves as the 3D bodies of foes.js do: { root, tall, wide,
// face(yaw), update(dt, speed), dispose() }.
import * as THREE from "three";

/** How tall a cell of the picture stands: a person's two cells are a person's height beside the party. */
const CELL = 0.72;
const STEPS = [0, 1, 2, 1];
const { abs, sin, cos, floor } = Math;

/** picture: { png, sheet: [width, height], at: [x, y], frame: [width, height], frames, cells: [w, h] }, in pixels of its
 *  sheet. Rows are the facings down, left, right, up. The camera always looks north, so the picture stands facing it. */
export function pictureBody(picture) {
  const [sheetW, sheetH] = picture.sheet,
    [frameW, frameH] = picture.frame,
    w = picture.cells[0] * CELL,
    h = picture.cells[1] * CELL;
  const map = new THREE.TextureLoader().load(picture.png);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = map.minFilter = frameW >= 96 ? THREE.LinearFilter : THREE.NearestFilter;
  map.generateMipmaps = false;
  map.repeat.set(frameW / sheetW, frameH / sheetH);
  const geometry = new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0),
    material = new THREE.MeshStandardMaterial({
      map,
      alphaTest: 0.5,
      roughness: 1,
      side: THREE.DoubleSide,
      emissive: 0xffffff,
      emissiveMap: map,
      emissiveIntensity: 0.14,
    }),
    depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 }),
    root = new THREE.Mesh(geometry, material);
  root.customDepthMaterial = depth;
  root.rotation.x = -0.18;
  let row = 0,
    walked = 0;
  const show = (column) =>
    map.offset.set((picture.at[0] + column * frameW) / sheetW, 1 - (picture.at[1] + (row + 1) * frameH) / sheetH);
  const still = picture.frames === 3 ? 1 : 0;
  show(still);
  return {
    root,
    tall: h,
    wide: w,
    face(yaw) {
      const [x, z] = [sin(yaw), cos(yaw)];
      row = abs(x) > abs(z) ? (x > 0 ? 2 : 1) : z >= 0 ? 0 : 3;
    },
    update(dt, speed) {
      const walks = speed > 0.1 && picture.frames === 3;
      walked = walks ? walked + dt : 0;
      show(walks ? STEPS[floor(walked / 0.15) % 4] : still);
    },
    dispose() {
      map.dispose();
      geometry.dispose();
      material.dispose();
      depth.dispose();
    },
  };
}
