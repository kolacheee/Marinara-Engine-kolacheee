// Run with node prototypes/overworld3d/codex/gen/cliffs/verify.mjs.
// Exercises the actual scene selectors and UV loop without a browser or Three.js.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../../../../../', import.meta.url);
const source = readFileSync(new URL('packages/client/src/lib/board3d/scene.js', root), 'utf8');
const between = (start, end) => {
  assert.ok(source.includes(start) && source.includes(end), 'scene proof anchors still exist');
  return source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start)));
};
const looks = new Function('G', 'H', 'O', between('const LOOKS =', '/** What stands') + 'return LOOKS;')(...Array(3).fill(() => () => null));
const choose = new Function('b', 'look', 'D', 'RM', 'town',
  between('const cliffs =', 'const tops =') +
  between('const face =', '\n      const m = new THREE.Mesh(mergeGeometries(cliffRock)') +
  'return { cliffs: !!cliffs, face };');
const rows = [
  ['default', 'strata'], ['mountains', 'strata'], ['ruins', 'strata'], ['unknown', 'strata'],
  ['desert', 'sandstone'], ['water', 'sandstone'], ['snow', 'snow'], ['volcanic', 'basalt'],
  ['plains', 'earth'], ['forest', 'earth'], ['swamp', 'earth'], ['wasteland', 'wasteland'], ['cave', 'cave'],
];
for (const [environment, expected] of rows) {
  const result = choose({ environment }, looks[environment] || looks.default, null, null, false);
  assert.deepEqual(result, { cliffs: true, face: expected }, environment);
  assert.ok(existsSync(new URL(`packages/client/public/overworld3d/m/cliff_${result.face}.png`, root)));
}
for (const environment of ['castle', 'mansion', 'dungeon', 'spaceship']) {
  assert.equal(choose({ environment }, looks[environment], null, null, false).cliffs, false, environment);
}
assert.equal(choose({ environment: 'forest' }, looks.forest, null, null, true).cliffs, false, 'town override');
assert.equal(choose({ environment: 'mountains' }, looks.mountains, null, {}, false).cliffs, false, 'room override');
for (const environment of ['dungeon', 'snow', 'volcanic']) {
  assert.deepEqual(choose({ environment }, { ...looks[environment], indoor: true }, { cave: true }, null, false),
    { cliffs: true, face: 'cave' }, 'dungeon cave wins over the environment and snow look');
}
assert.equal(choose({ environment: 'cave' }, looks.cave, { cave: false }, null, false).cliffs, false, 'built dungeon override');

const side = between('const side = (x0', 'const BASE =');
const loop = side.slice(side.indexOf('for (let k = 0; k < uv.count; k++)'), side.indexOf("q.setAttribute('color'"));
const map = new Function('uv', 'p', 'col', 'len', 'zTop', 'zBot', 'cliffs', loop);
let cases = 0;
for (const cliffs of [true, false]) for (const len of [1, 2, 3]) for (const [zTop, zBot] of [[.7, 0], [1.4, 0], [2.1, .7], [.7, -.2]]) {
  // PlaneGeometry's two lip vertices have V=1; rotating X by PI/2 makes Y into Z.
  const values = [[0, 1], [1, 1], [0, 0], [1, 0]];
  const uv = { count: 4, getX: k => values[k][0], getY: k => values[k][1], setXY: (k, x, y) => { values[k] = [x, y]; } };
  const p = { getZ: k => k < 2 ? zTop : zBot };
  const col = new Float32Array(12);
  map(uv, p, col, len, zTop, zBot, cliffs);
  assert.deepEqual(values, [[0, cliffs ? 1 : (zTop - zBot) / 4], [cliffs ? len : len / 4, cliffs ? 1 : (zTop - zBot) / 4], [0, 0], [cliffs ? len : len / 4, 0]]);
  assert.ok(Math.abs(col[0] - (cliffs ? 1 : 1.15)) < 1e-6);
  assert.ok(Math.abs(col[6] - (cliffs ? .85 : .72)) < 1e-6);
  cases++;
}
assert.ok(!source.includes('cliffEarth'), 'no second soil-band mesh');
console.log(`Passed environment selection, interior exclusions, asset existence and ${cases} UV/shading cases. No WebGL rendering exercised.`);
