// Exercise the actual shared source without installing packages or building the worktree.
// Only the unused airborne helper's grid import is removed. This proof covers art
// lookup/schema/frame cropping, not flight rules, rendering, or a running server.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../../..');
const art = resolve(root, 'packages/server/src/assets/creature-art/srd-monsters');
const read = (name) => readFileSync(resolve(root, name), 'utf8');
const asModule = (code) => import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
let zod;
const dependencyRoots = [root, process.env.SPRITE_DEPENDENCY_ROOT, resolve(root, '../../repo')].filter(Boolean);
for (const base of dependencyRoots) {
  try {
    zod = createRequire(resolve(base, 'packages/shared/package.json')).resolve('zod');
    break;
  } catch { /* Try the review checkout's existing dependencies; never install. */ }
}
assert(zod, 'Set SPRITE_DEPENDENCY_ROOT to a checkout with installed zod');
const esm = zod.replace(/\.cjs$/, '.js');
if (existsSync(esm)) zod = esm;
const schemaSource = stripTypeScriptTypes(read('packages/shared/src/features/world/creature-pack.ts'))
  .replace('from "zod"', `from ${JSON.stringify(pathToFileURL(zod).href)}`);
const schema = await asModule(schemaSource);
const lookupSource = stripTypeScriptTypes(read('packages/shared/src/features/tactical-combat/creature-art.ts'));
const gridImport = /import \{ rulesetAirborne \} from "\.\.\/ruleset-combat\/grid\.js";\s*/;
assert(gridImport.test(lookupSource), 'Revisit the source proof when the grid import changes');
const lookup = await asModule(lookupSource.replace(gridImport, ''));
const pack = JSON.parse(readFileSync(resolve(art, 'pack.json'), 'utf8'));
const parsed = schema.builtInCreaturePackSchema.safeParse(pack);
assert(parsed.success, JSON.stringify(parsed.error?.issues));
const before = JSON.parse(readFileSync(resolve(here, 'coverage-before.json'), 'utf8'));
let count = 0;
for (const family of before.high_fantasy) {
  for (const name of family.missing) {
    assert(lookup.findCreatureArt(pack, { name }), name);
    assert(lookup.findCreatureArt(pack, { name: `${name.toUpperCase()} #2` }), name);
    count++;
  }
}
assert.equal(count, 113);
assert.equal(lookup.findCreatureArt(pack, { name: 'Goblin 2' }).id, 'goblin');
assert.equal(lookup.findCreatureArt(pack, { name: 'A custom moth name', rulesetId: 'ember-roads',
  creature: { catalogId: 'road_trouble', entryId: 'cinder-moth' } }).id, 'cinder-moth');
assert.equal(lookup.findCreatureArt(pack, { name: 'Borrowed moth', rulesetId: 'another-game',
  creature: { catalogId: 'borrowed', entryId: 'cinder-moth',
    from: { ruleset: 'community:ember-roads', catalog: 'road_trouble' } } }).id, 'cinder-moth');
assert.equal(lookup.findCreatureArt(pack, { name: 'Unknown moth', rulesetId: 'another-game',
  creature: { catalogId: 'road_trouble', entryId: 'cinder-moth' } }), null);
assert.equal(lookup.findCreatureArt(pack, { name: 'Cinder Moth King' }), null);
assert.equal(lookup.findCreatureArt(pack, { name: 'Not a goblin' }), null);
const moth = pack.creatures.find(c => c.id === 'cinder-moth');
for (const [row, facing] of schema.CREATURE_FACINGS.entries()) {
  for (const step of [0, 1, 2]) {
    for (const flying of [false, true]) {
      assert.deepEqual(lookup.creatureArtFrame(pack, moth, 0, facing, step, flying), {
        sheet: `cinder-moth-${flying ? 'fly' : 'walk'}`, sx: step*48, sy: row*96, sw: 48, sh: 96,
      });
    }
  }
}
assert.deepEqual(schema.CREATURE_FLY_STEPS, [0, 1, 2, 1]);
console.info(`PASS: source pack schema; ${count} Classic names; goblin; moth catalog/borrowed refs; 24 moth crops; negative controls.`);

// Batch 2: exact destination, no earlier stand-in, every real crop at both sizes.
const spiritNames = [
  'Ember Mote', 'Blaze Spirit', 'Pyre Colossus',
  'Rime Mote', 'Hoarfrost Spirit', 'Glacier Colossus',
  'Spark Mote', 'Thunder Spirit', 'Tempest Colossus',
  'Sapling Mote', 'Briarheart Spirit', 'Elderbough Colossus',
  'Pebble Mote', 'Bedrock Spirit', "Mountain's Heart",
  'Dew Mote', 'Undertow Spirit', 'Tidewrack Colossus',
  'Filing Mote', 'Swordsong Spirit', 'Anvil Colossus',
  'Breeze Mote', 'Galeborn Spirit', 'Skyrend Colossus',
];
for (const [index, name] of spiritNames.entries()) {
  const id = name.toLowerCase().replaceAll("'", '').replaceAll(' ', '-');
  const c = lookup.findCreatureArt(pack, { name });
  assert.equal(c.id, id);
  assert.equal(lookup.findCreatureArt(pack, { name: name.toUpperCase() + ' #2' }).id, id);
  assert.equal(pack.creatures.filter(c => c.match.includes(name)).length, 1);
  const [w, h] = index % 3 === 2 ? [96, 144] : [48, 96];
  for (const [row, facing] of schema.CREATURE_FACINGS.entries()) {
    for (const step of [0, 1, 2]) {
      assert.deepEqual(lookup.creatureArtFrame(pack, c, 0, facing, step), {
        sheet: id+'-walk', sx: step*w, sy: row*h, sw: w, sh: h,
      });
    }
  }
  assert.deepEqual(lookup.creatureArtBox(c), {
    left: (1 - w/48)/2, top: 1-h/48, width: w/48, height: h/48,
  });
}
console.info('PASS: 24 bespoke spirit destinations; unique aliases; 288 crops; normal and colossus board boxes.');
