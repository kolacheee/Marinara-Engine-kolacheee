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

// A person named after a beast is not the beast: no figure, or the person's own ("Crow Cultist" is a cultist).
const notTheBeast = (name) => {
  const own = /^(?:not|no|without) /i.test(name) ? null : lookup.findCreatureArt(pack, { name: name.split(' ').at(-1) });
  assert.equal(lookup.findCreatureArt(pack, { name })?.id ?? null, own?.id ?? null, name);
};

// Batch 12: invented shape nouns, without changing catalog/exact/pack precedence.
const shapeCases = [
  ['Crown-Gold Ooze Spawn', 'crown-gold-ooze'], ['Cutter Drone Hatchling #2', 'cutter-drone'],
  ['Hull Slick', 'mire-gel'], ['Hull Slick Spawn', 'mire-gel'],
  ['Gnatcam A', 'gnatcam'], ['Gnatcam B', 'gnatcam'], ['Chrome Cultist A', 'cultist'], ['Gutter Mutt', 'mastiff'], ['Drone Bay Guard', 'guard'],
  ['HULL-SLICK SPAWN #2', 'mire-gel'], ['Reactor Gel', 'mire-gel'],
  ['Maintenance Drone', 'cutter-drone'], ['Maintenance Drones #3', 'cutter-drone'],
  ['Scout Drone', 'gnatcam'], ['Damaged Service Frame', 'service-frame'],
  ['Boarding War Frame', 'war-frame'], ['Riot Mech', 'war-frame'],
  ['Old Siege Walker', 'siege-walker'], ['Checkpoint Robot', 'lobby-bulkbot'],
  ['Security Turret', 'tollgate-turret'], ['Aft Rail Turret', 'rail-picket'],
  ['Port Lance Battery', 'lance-battery'], ['Escaped Nanite Swarm', 'glitch-swarm'],
  ['Living Bulkhead Swarm', 'bulkhead-swarm'], ['Escaped Nanite Swarms #2', 'glitch-swarm'], ['Hungry Nanite Sludge', 'nanite-sludge'],
  ['Rogue Cyber Hound', 'chromejaw'], ['Hungry Vent Larva', 'vent-larva'],
  ['Overgrown Snap Pod', 'snap-pod'], ['Lost Static Ghost', 'static-ghost'],
  ['Wild Ion Spirit', 'thunder-spirit'], ['Haunted Station Ghost', 'weeping-shade'],
  ['Dock Rat', 'tunnel-gnawer'], ['Feral Hound', 'mastiff'], ['Cave Bear', 'brown-bear'],
];
for (const [name, id] of shapeCases) assert.equal(lookup.findCreatureArt(pack, { name })?.id, id, name);
for (const name of ['Dronekeeper', 'Drone Pilot', 'Frame Mechanic', 'Slick Rick', 'Robot Technician',
  'Not a Drone', 'No Mech', 'Without a Ghost', 'Sentry Gunner', 'Spiritualist', 'Bearskin Raider',
  'A Nameless Enemy', 'Hull']) notTheBeast(name);
assert.equal(lookup.findCreatureArt({ ...pack, id: 'local/custom' }, { name: 'Maintenance Drone' }), null);
assert.equal(lookup.findCreatureArt(null, { name: 'Hull Slick' }), null);
assert.equal(lookup.findCreatureArt({ ...pack, creatures: [] }, { name: 'Hull Slick' }), null);
assert.equal(lookup.findCreatureArt(pack, { name: 'Scout Drone', rulesetId: '5e-2014',
  creature: { catalogId: 'creatures', entryId: 'goblin' } }).id, 'goblin');
assert.equal(lookup.findCreatureArt(pack, { name: 'Nanite Swarm', rulesetId: 'another',
  creature: { catalogId: 'ignored', entryId: 'goblin',
    from: { ruleset: 'community:5e-2014', catalog: 'creatures' } } }).id, 'goblin');
const exactFirst = { ...pack, creatures: [
  { ...pack.creatures[0], id: 'custom-drone', match: ['Maintenance Drone'] }, ...pack.creatures,
] };
assert.equal(lookup.findCreatureArt(exactFirst, { name: 'Maintenance Drone #2' }).id, 'custom-drone');
const newIds = ['hull-popgun', 'rail-picket', 'lance-battery', 'tollgate-turret', 'glitch-swarm',
  'bulkhead-swarm', 'chromejaw', 'vent-larva', 'snap-pod', 'static-ghost', 'nanite-sludge', 'lobby-bulkbot'];
for (const id of newIds) {
  const c = pack.creatures.find(c => c.id === id);
  assert(c, id);
  for (const name of c.match) {
    assert.equal(lookup.findCreatureArt(pack, { name: name.toUpperCase() + ' #2' }).id, id);
    assert.equal(pack.creatures.filter(c => c.match.includes(name)).length, 1, name);
  }
  for (const [row, facing] of schema.CREATURE_FACINGS.entries()) for (const step of [0, 1, 2]) {
    assert.deepEqual(lookup.creatureArtFrame(pack, c, 0, facing, step), {
      sheet: id+'-walk', sx: step*48, sy: row*96, sw: 48, sh: 96,
    });
  }
}
console.info('PASS: batch 12: 30 invented names; 14 negative controls; catalog/exact/custom-pack precedence; 144 new crops.');

// Batch 13: fauna and summons; terminal nouns never turn a human role into a beast.
const faunaCases = [
  ['Wasteland Mutant Hound', 'scorchfang'], ['Wild Mutated Dogs', 'scorchfang'],
  ['Feral Dog', 'mastiff'], ['Rogue Cyber Hound', 'chromejaw'],
  ['Raider Scrap Boar', 'scrap-boar'], ['Wild Boar', 'boar'],
  ['Northern Ash Vultures', 'ash-vulture'], ['Carrion Buzzard', 'vulture'],
  ['Irradiated Glass Roach', 'glass-roach'], ['Golden Beetle', 'giant-fire-beetle'],
  ['Hungry Spore Shambler', 'spore-shambler'], ['Basement Fungal Beast', 'spore-shambler'],
  ['Haunted Gallows Vine', 'gallows-vine'], ['Temple Vine Demon', 'gallows-vine'],
  ['Cellar Summoned Tentacle', 'ritual-tentacle'], ['Cult Ritual Tendrils', 'ritual-tentacle'],
  ['White Bladefeather Crane', 'bladefeather-crane'], ['Mountain Nine-Tailed Fox', 'ninefold-fox'],
  ['Awakened Jade Guardian Lion', 'jade-guardian-lion'], ['Temple Golden Toad', 'copper-cash-toad'],
  ['Mud Paddy Leech', 'paddy-leech'], ['Hungry Blood Leeches', 'paddy-leech'],
  ['Ectoplasm Pool', 'mire-gel'], ['Weeping Residue', 'mire-gel'],
  ['Furnace Burn Wisp', 'blaze-spirit'], ['Snow Maiden Wisp', 'hoarfrost-spirit'],
  ['Thunder Sprite', 'thunder-spirit'], ['Creeper Wisp', 'briarheart-spirit'],
  ['Dust Wisp', 'bedrock-spirit'], ['Runoff Wisp', 'undertow-spirit'],
  ['Rust Wisp', 'swordsong-spirit'], ['Willow-Wind Sprite', 'galeborn-spirit'],
  ['Hanging Tree', 'awakened-tree'], ['Iron-Palm Ape', 'ape'],
  ['Omen Crow', 'raven'], ['Coin-Hoarding Magpie', 'raven'], ['Hill Jackal', 'jackal'],
  ['Jade Centipede', 'giant-centipede'], ['Bamboo Viper', 'giant-poisonous-snake'],
  ['Thousand-Year Python', 'giant-poisonous-snake'], ['Kiln Lizard', 'giant-lizard'],
  ['Swamp Toad', 'giant-toad'], ['Bound Contract Imp', 'imp'],
];
for (const [name, id] of faunaCases) {
  for (const suffix of ['', ' Spawn #3']) assert.equal(lookup.findCreatureArt(pack, { name: name + suffix })?.id, id, name + suffix);
}
const humanControls = ['Dog Handler', 'Boar Hunter', 'Crow Cultist', 'Vine Keeper', 'Tentacle Summoner',
  'Crane Disciple', 'Lion Dancer', 'Fox Bandit', 'Toad Priest', 'Leech Doctor', 'Mutant Raider',
  'Gangster Muscle', 'Ash Cultist', 'Mushroom Farmer', 'Vulture Gang Enforcer', 'Roachkeeper',
  'Crane Operator', 'Fire Wisp Caller', 'Not a Tentacle', 'No Leech', 'Without a Crane',
  'Moon Beast', 'Rad Beast', 'Hunger Incarnate', 'Black ICE'];
// A person named after a beast is not the beast: no figure, or the person's own ("Crow Cultist" is a cultist).
for (const name of humanControls) {
  const own = lookup.findCreatureArt(pack, { name: name.split(' ').at(-1) });
  assert.equal(lookup.findCreatureArt(pack, { name })?.id ?? null, /^(?:not|no|without) /i.test(name) ? null : own?.id ?? null, name);
}
assert.equal(lookup.findCreatureArt({ ...pack, id: 'local/custom' }, { name: 'Temple Golden Toad' }), null);
assert.equal(lookup.findCreatureArt(pack, { name: 'Temple Golden Toad', rulesetId: '5e-2014',
  creature: { catalogId: 'creatures', entryId: 'goblin' } })?.id, 'goblin');
const faunaIds = ['scorchfang', 'scrap-boar', 'ash-vulture', 'glass-roach', 'spore-shambler', 'gallows-vine',
  'ritual-tentacle', 'bladefeather-crane', 'ninefold-fox', 'jade-guardian-lion', 'copper-cash-toad', 'paddy-leech'];
let faunaCrops = 0;
for (const id of faunaIds) {
  const c = pack.creatures.find(c => c.id === id);
  assert(c, id);
  for (const name of c.match) {
    assert.equal(lookup.findCreatureArt(pack, { name: name.toUpperCase() + ' #2' })?.id, id, name);
    assert.equal(pack.creatures.filter(c => c.match.includes(name)).length, 1, name);
  }
  for (const [row, facing] of schema.CREATURE_FACINGS.entries()) for (const step of [0, 1, 2]) {
    for (const flying of c.fly ? [false, true] : [false]) {
      assert.deepEqual(lookup.creatureArtFrame(pack, c, 0, facing, step, flying), {
        sheet: `${id}-${flying ? 'fly' : 'walk'}`, sx: step*48, sy: row*96, sw: 48, sh: 96,
      });
      faunaCrops++;
    }
  }
}
assert.equal(pack.creatures.length, 560);
assert.equal(pack.creatures.filter(c => c.fly).length, 126);
assert.equal(faunaCrops, 168);
console.info(`PASS: batch 13: ${faunaCases.length} shapes and numbered spawns; ${humanControls.length} negative controls; 168 crops; 560 creatures / 126 flyers.`);

// Batch 14: remaining small fauna, grazers, insects and wuxia summons.
const batch14Cases = [
  ['Reactor Hull Mites', 'hull-mite'], ['Ancient Prism Mite', 'hull-mite'],
  ['Hungry Iridium Ticks', 'ore-tick'], ['Archive Spirit Moth', 'lore-moth'],
  ['Forgotten Moths of Old Secrets', 'lore-moth'], ['Territorial Geese', 'angry-goose'],
  ['Silver Squirrel', 'sterling-squirrel'], ['Winter Hare', 'sterling-hare'],
  ['Wild Rabbits', 'sterling-hare'], ['Forest Stag', 'sterling-stag'], ['Silver Deer', 'sterling-stag'],
  ['Thorny Oxen', 'bramble-ox'], ['Lunar Dust Grazers', 'bramble-ox'],
  ['Mutant Mantis', 'hive-lancer'], ['Cave Mantises', 'hive-lancer'], ['Alien Hive Lancers', 'hive-lancer'],
  ['Golden Chitin Pickers', 'hive-lancer'], ['Ancient Ginseng', 'ginseng-sprite'],
  ['Wild Herb Sprite', 'ginseng-sprite'], ['Radiant Qi Pearl Hopper', 'qi-pearl-hopper'],
  ['Old Qi Pearls', 'qi-pearl-hopper'], ['Young Flood Jiao', 'flood-jiao'],
  ['Storm River Dragons', 'flood-jiao'],
  ['White Ape of the Peaks', 'ape'], ['Cellar Weaver', 'giant-spider'],
  ['Mourning Weavers', 'giant-spider'], ['Lash Coil', 'giant-poisonous-snake'],
  ['Sand Coils', 'giant-poisonous-snake'], ['Glow Grub', 'vent-larva'],
  ['Bunker Gun', 'tollgate-turret'], ['Fortress Battery', 'tollgate-turret'],
  ['Junk Rotor', 'gnatcam'], ['Backyard Buzzer', 'gnatcam'],
];
for (const [name,id] of batch14Cases) for (const suffix of ['', ' Spawn #3']) {
  assert.equal(lookup.findCreatureArt(pack, { name:name+suffix })?.id,id,name+suffix);
}
const batch14Negative = ['Mite Researcher', 'Tick Collector', 'Dynamite', 'Moth Keeper', 'Goose Farmer',
  'Squirrel Handler', 'Hare Hunter', 'Stag Knight', 'Ox Driver', 'Mantis Disciple', 'Hive Lancer Pilot',
  'Ginseng Merchant', 'Qi Pearl Cultist', 'Jiao Summoner', 'River Dragon Priest', 'Silk Weaver',
  'Coil Technician', 'K-9 Handler', 'Grub Cook', 'Bunker Gunner', 'Rotor Mechanic',
  'No Mite', 'Not a Goose', 'Without a Rabbit', 'Crew Boss', 'Lumbering Mutant'];
for (const name of batch14Negative) notTheBeast(name);
assert.equal(lookup.findCreatureArt({...pack,id:'local/custom'}, {name:'Wild Rabbits'}),null);
assert.equal(lookup.findCreatureArt(pack,{name:'Wild Rabbits',rulesetId:'5e-2014',
  creature:{catalogId:'creatures',entryId:'goblin'}})?.id,'goblin');
const batch14Exact={...pack,creatures:[{...pack.creatures[0],id:'custom-hare',match:['Winter Hare']},...pack.creatures]};
assert.equal(lookup.findCreatureArt(batch14Exact,{name:'Winter Hare #2'})?.id,'custom-hare');
const batch14Ids=['hull-mite','ore-tick','lore-moth','angry-goose','sterling-squirrel','sterling-hare',
  'sterling-stag','bramble-ox','hive-lancer','ginseng-sprite','qi-pearl-hopper','flood-jiao'];
let batch14Crops=0;
for (const id of batch14Ids) {
  const c=pack.creatures.find(c=>c.id===id);assert(c,id);
  for(const name of c.match){
    assert.equal(lookup.findCreatureArt(pack,{name:name.toUpperCase()+' #2'})?.id,id,name);
    assert.equal(pack.creatures.filter(c=>c.match.includes(name)).length,1,name);
  }
  for(const [row,facing] of schema.CREATURE_FACINGS.entries()) for(const step of [0,1,2]) {
    for(const flying of c.fly?[false,true]:[false]) {
      assert.deepEqual(lookup.creatureArtFrame(pack,c,0,facing,step,flying),{
        sheet:`${id}-${flying?'fly':'walk'}`,sx:step*48,sy:row*96,sw:48,sh:96,
      });batch14Crops++;
    }
  }
}
assert.equal(batch14Crops,180);
assert.equal(pack.sheets.length,682);
console.info(`PASS: batch 14: ${batch14Cases.length} shape names and numbered spawns; ${batch14Negative.length} negative controls; precedence; 180 crops; 560 creatures / 126 flyers.`);

// Batch 15: fauna profiles and nonhuman elemental shapes; no human role matching.
const batch15Cases = [
  ['Ancient Red Kites','red-kite'], ['Marsh Swans','territorial-swan'],
  ['Wild Mutant Bears','ashback'], ['Scorched Bear','ashback'],
  ['Young Vane Gliders','vane-glider'], ['Alien Skimmers','vane-glider'], ['Feral Stormskimmers','vane-glider'],
  ['Hungry Sandworms','dune-swallower'], ['Deep Dune Worm','dune-swallower'], ['Old Dune Swallowers','dune-swallower'],
  ['Neon Grasshoppers','glow-hopper'], ['Wasteland Locusts','glow-hopper'], ['Luminous Glow Hoppers','glow-hopper'],
  ['Living Acid Bloom','toxic-bloom'], ['Radioactive Blooms','toxic-bloom'],
  ['Ancient Reclaimer Blooms','reclaimer-bloom'], ['Cemetery Ivy Haunts','reclaimer-bloom'], ['Living Overgrowth','reclaimer-bloom'],
  ['Escaped Live Wires','live-wire'], ['Hungry Blackout Storms','live-wire'],
  ['Haunted Window Frost','window-frost'], ['Living Frost Crystals','window-frost'], ['Giant Snowflakes','window-frost'],
  ['Hungry Cyclones','rooftop-gale'], ['Dust Tornado','rooftop-gale'], ['Wild Whirlwinds','rooftop-gale'], ['Living Rooftop Gales','rooftop-gale'],
  ['Ancient Wishing Well Wardens','wishing-well-sprite'], ['Lost Wishing-Well Sprites','wishing-well-sprite'],
  ['Samadhi Flames','blaze-spirit'], ['Ground Zero Flames','blaze-spirit'],
  ['Ninefold Tribulations','tempest-colossus'], ['Wild Corona Colossus','tempest-colossus'],
  ['Cellar Clods','bedrock-spirit'], ['Five Peaks Ancestors','bedrock-spirit'], ['Crater Colossus','bedrock-spirit'],
  ['Four Seas Sovereigns','undertow-spirit'], ['Flood Widows','undertow-spirit'], ['Drowned Coasts','undertow-spirit'],
  ['Chrome Gremlins','swordsong-spirit'], ['Foundry Saints','swordsong-spirit'], ['White Gold Sovereigns','swordsong-spirit'],
  ['Junkyard Colossus','swordsong-spirit'], ['Hounds of the Last Gate','mastiff'], ['Lurcher Alphas','mastiff'],
  ['Old World Sentries','lobby-bulkbot'], ['War Machine Relics','lobby-bulkbot'], ['Tower Sentinels','lobby-bulkbot'],
  ['Sky Warden Relics','gnatcam'],
];
for (const [name,id] of batch15Cases) for(const suffix of ['', ' SPAWN #3']) {
  assert.equal(lookup.findCreatureArt(pack,{name:name+suffix})?.id,id,name+suffix);
}
const batch15Negative = ['Bear Handler','Red Kite Falconer','Kite Flyer','Swan Keeper',
  'Glider Pilot','Vane Glider Mechanic','Sandworm Rider','Grasshopper Farmer','Locust Priest',
  'Toxic Bloom Researcher','Ivy Haunt Summoner','Live Wire Technician','Snowflake Collector',
  'Frost Crystal Mage','Cyclone Captain','Wishing Well Priest','Well Warden','Temple Warden',
  'Dune Soldier','Swansea','Wireman','Storm Chaser','Rooftop Gunner','Tower Guard',
  'Bureau Captain','Hired Muscle','Ruin Brute','Lumbering Mutant',
  'No Swans','Not a Sandworm','Without a Cyclone','No Live Wires','Not a Wishing Well Sprite'];
for (const name of batch15Negative) notTheBeast(name);
assert.equal(lookup.findCreatureArt({...pack,id:'local/custom'},{name:'Marsh Swans'}),null);
assert.equal(lookup.findCreatureArt(pack,{name:'Marsh Swans',rulesetId:'5e-2014',
  creature:{catalogId:'creatures',entryId:'goblin'}})?.id,'goblin');
const batch15Exact={...pack,creatures:[{...pack.creatures[0],id:'custom-swan',match:['Marsh Swan']},...pack.creatures]};
assert.equal(lookup.findCreatureArt(batch15Exact,{name:'Marsh Swan Spawn #2'})?.id,'custom-swan');
assert.equal(lookup.findCreatureArt({...pack,creatures:pack.creatures.filter(c=>c.id!=='red-kite')},{name:'Ancient Red Kite'}),null);
const batch15Ids=['ashback','red-kite','territorial-swan','vane-glider','dune-swallower','glow-hopper',
  'toxic-bloom','reclaimer-bloom','live-wire','window-frost','rooftop-gale','wishing-well-sprite'];
let batch15Crops=0;
for(const id of batch15Ids){
  const c=pack.creatures.find(c=>c.id===id);assert(c,id);
  for(const name of c.match){
    assert.equal(lookup.findCreatureArt(pack,{name:name.toUpperCase()+' #2'})?.id,id,name);
    assert.equal(pack.creatures.filter(c=>c.match.includes(name)).length,1,name);
  }
  for(const [row,facing] of schema.CREATURE_FACINGS.entries())for(const step of [0,1,2]){
    for(const flying of c.fly?[false,true]:[false]){
      assert.deepEqual(lookup.creatureArtFrame(pack,c,0,facing,step,flying),{
        sheet:`${id}-${flying?'fly':'walk'}`,sx:step*48,sy:row*96,sw:48,sh:96,
      });batch15Crops++;
    }
  }
}
assert.equal(batch15Crops,180);
console.info(`PASS: batch 15: ${batch15Cases.length} shape names and numbered spawns; ${batch15Negative.length} negative controls; precedence; 180 crops; 560 creatures / 126 flyers / 682 sheets.`);

// Batch 16: descriptive nonhuman nouns, with named people and ambiguous roles excluded.
const batch16Cases = [
  ['Spectral Black-Eyed Strays','black-eyed-stray'], ['Haunted Black Eyed Dogs','black-eyed-stray'],
  ['Feral Moonsick Strays','moonsick-stray'], ['Silver Moon Wolves','moonsick-stray'],
  ['Blood Moon Wolf','moonsick-stray'], ['Ancient Lycan Beasts','moonsick-stray'],
  ['Alien Armored Grazers','ridge-hulk'], ['Heavy Armoured Rhinos','ridge-hulk'], ['Old Ridge Hulks','ridge-hulk'],
  ['Hive Xenomorphs','brood-apex'], ['Nest Chitin Stalkers','brood-apex'], ['Young Alien Predators','brood-apex'],
  ['Blind Salamanders','tunnel-lurker'], ['Venomous Cave Salamander','tunnel-lurker'],
  ['Ancient Pale Stalkers','tunnel-lurker'], ['Hungry Tunnel Lurkers','tunnel-lurker'],
  ['Basalt Wyrms','crater-wyrm'], ['Old Cinder Wyrm','crater-wyrm'],
  ['Sewer Rat Broods','tunnel-brood'], ['Hungry Rat Colony','tunnel-brood'], ['Plague Rat Colonies','tunnel-brood'],
  ['Irradiated Rodent Broods','tunnel-brood'], ['Radiant Crystal Seraphs','prism-seraph'],
  ['Ancient Prism Seraph','prism-seraph'], ["Fen Will-o'-the-Wisps",'remembering-light'],
  ["Bog Will-o'-Wisp",'remembering-light'], ['Lost Memory Orbs','remembering-light'],
  ['Old Memory Lights','remembering-light'], ['Fading Remembering Lights','remembering-light'],
  ['Wailing Ghost Choirs','derelict-choir'], ['Spectral Choir','derelict-choir'],
  ['Hungry Haunted Choirs','derelict-choir'], ['Forgotten Derelict Choirs','derelict-choir'],
  ['Basement Cold Spots','cold-spot'], ['Old Frost Haunts','cold-spot'],
  ['Summoned Bargain Fiends','bargain-fiend'], ['Crimson Winged Devils','bargain-fiend'], ['Infernal Bat Fiends','bargain-fiend'],
  ['Stiff Corpse','zombie'], ['Iron Corpses','zombie'], ['Bronze Armour Corpse','zombie'],
  ['Hungry Gravewalkers','zombie'], ['Restless Charnel Walkers','zombie'], ['Burnt Skeletons','skeleton'],
  ['Corpse-Eating Ghouls','ghoul'], ['Vault Gorgers','crypt-gorger'], ['Hungry Corpse Eaters','crypt-gorger'],
  ['Basement Morgue Eaters','crypt-gorger'], ['Bone-Gnawing Fiends','crypt-gorger'],
];
for (const [name,id] of batch16Cases) for (const suffix of ['', ' Spawn #3', ' OFFSPRING #2']) {
  assert.equal(lookup.findCreatureArt(pack,{name:name+suffix})?.id,id,name+suffix);
}
const batch16Negative = ['Black Eyed Dog Handler','Moon Wolf Rider','Moonsick Stray Keeper',
  'Armored Grazer Herder','Ridge Hulk Rider','Xenomorph Researcher','Alien Predator Hunter',
  'Blind Salamander Keeper','Tunnel Lurker Trapper','Pale Stalker Detective','Wyrm Cultist',
  'Rat Brood Keeper','Rat Colony Exterminator','Crystal Seraph Summoner','Memory Orb Merchant',
  'Ghost Choir Conductor','Cold Spot Researcher','Winged Devil Priest','Bat Fiend Cultist',
  'Corpse Collector','Skeleton Warrior Trainer','Ghoul Hunter','Morgue Eater Cultist',
  'School Choir','Church Choir','Brood Mother','Predator','Stalker','Hunter','Brute','Stray',
  'Gangster Muscle','Ruin Brute','Lumbering Mutant','Coven Witch','Syndicate Head',
  'Not a Wyrm','No Ghost Choir','Without a Rat Brood','No Corpse','Wyrmkeeper'];
for (const name of batch16Negative) notTheBeast(name);
assert.equal(lookup.findCreatureArt({...pack,id:'local/custom'},{name:'Basalt Wyrm'}),null);
assert.equal(lookup.findCreatureArt(pack,{name:'Basalt Wyrm',rulesetId:'5e-2014',
  creature:{catalogId:'creatures',entryId:'goblin'}})?.id,'goblin');
const batch16Exact={...pack,creatures:[{...pack.creatures[0],id:'custom-wyrm',match:['Basalt Wyrm']},...pack.creatures]};
assert.equal(lookup.findCreatureArt(batch16Exact,{name:'Basalt Wyrm Spawn #2'})?.id,'custom-wyrm');
assert.equal(lookup.findCreatureArt({...pack,creatures:pack.creatures.filter(c=>c.id!=='crater-wyrm')},{name:'Basalt Wyrm'}),null);
const batch16Ids=['black-eyed-stray','moonsick-stray','ridge-hulk','brood-apex','tunnel-lurker','crater-wyrm',
  'tunnel-brood','prism-seraph','remembering-light','derelict-choir','cold-spot','bargain-fiend'];
let batch16Crops=0;
for (const id of batch16Ids) {
  const c=pack.creatures.find(c=>c.id===id);assert(c,id);
  for (const name of c.match) {
    assert.equal(lookup.findCreatureArt(pack,{name:name.toUpperCase()+' #2'})?.id,id,name);
    assert.equal(pack.creatures.filter(c=>c.match.includes(name)).length,1,name);
  }
  for (const [row,facing] of schema.CREATURE_FACINGS.entries()) for (const step of [0,1,2]) {
    for (const flying of c.fly?[false,true]:[false]) {
      assert.deepEqual(lookup.creatureArtFrame(pack,c,0,facing,step,flying), {
        sheet:`${id}-${flying?'fly':'walk'}`,sx:step*48,sy:row*96,sw:48,sh:96,
      });batch16Crops++;
    }
  }
}
assert.equal(batch16Crops,168);
assert.equal(pack.creatures.length,560);
assert.equal(pack.creatures.filter(c=>c.fly).length,126);
assert.equal(pack.sheets.length,682);
console.info(`PASS: batch 16: ${batch16Cases.length} names and numbered spawns/offspring; ${batch16Negative.length} negative controls; precedence; 168 crops; 560 creatures / 126 flyers / 682 sheets.`);

// Batch 17: reusable nouns for creatures and constructs, never ordinary human roles.
const batch17Cases = [
  ['Sewer Carrion Crawlers','carrion-crawler'], ['Hungry Carrion Things','carrion-crawler'],
  ['Old Veiled Haunts','veiled-haunt'], ['Haunted Funeral Veils','veiled-haunt'], ['Lost Spectral Veils','veiled-haunt'],
  ['Awakened Bonfire Hearts','bonfire-heart'], ['Living Fire Hearts','bonfire-heart'], ['Sacred Living Bonfires','bonfire-heart'],
  ['Awakened Faultline Cores','faultline-core'], ['Shattered Fault-Line Cores','faultline-core'], ['Cavern Living Geodes','faultline-core'],
  ['Temple Sparring Dummies','sparring-dummy'], ['Broken Training Dummy','sparring-dummy'], ['Haunted Wooden Dummies','sparring-dummy'],
  ['Ancient Bronze Idols','bronze-idol'], ['Temple Bronze Guardians','bronze-idol'], ['Awakened Bronze Arhats','bronze-idol'],
  ['Feral Cyber Wolves','leashless-hunter'], ['Damaged Robotic Wolf','leashless-hunter'], ['Rogue Mechanical Wolves','leashless-hunter'],
  ['Forest Thorn Beasts','thorn-beast'], ['Hungry Bramble Beast','thorn-beast'], ['Wild Briar Beasts','thorn-beast'],
  ['Mountain Cloud Beasts','cloud-ram'], ['Celestial Cloud Rams','cloud-ram'], ['Silver Mist Ram','cloud-ram'],
  ['Ash Phoenixes','jade-phoenix'], ['Celestial Phoenix','jade-phoenix'], ['Winter Phoenixes','jade-phoenix'],
  ['Ancient Rubble Giants','rubble-giant'], ['Broken Rubble Golems','rubble-giant'], ['Awakened Stone Hulks','rubble-giant'],
  ['Temple Yakshas','mountain-yaksha'], ['Bronze Yaksha','mountain-yaksha'], ['Hungry Yakshas','mountain-yaksha'],
];
for (const [name,id] of batch17Cases) for (const suffix of ['', ' Spawn #3', ' HATCHLING A', ' OFFSPRING #2']) {
  assert.equal(lookup.findCreatureArt(pack,{name:name+suffix})?.id,id,name+suffix);
}
const batch17Negative = ['Carrion Crawler Keeper','Veiled Haunt Cultist','Funeral Veil Merchant',
  'Bonfire Heart Priest','Fire Heart Mechanic','Faultline Core Researcher','Living Geode Collector',
  'Training Dummy Instructor','Wooden Dummy Maker','Bronze Idol Priest','Bronze Guardian Smith',
  'Cyber Wolf Handler','Mechanical Wolf Mechanic','Thorn Beast Hunter','Cloud Ram Herder',
  'Phoenix Knight','Yaksha Cultist','Rubble Giant Sculptor','Stone Hulk Mason',
  'Phoenixkeeper','Yakshaman','Thornbeastkeeper','Geologist','Fire Chief','Cloud Rider',
  'Gangster Muscle','Ruin Brute','Lumbering Mutant','Heavyworlder','Gravity Brute','Cultist',
  'No Phoenixes','Not a Cloud Ram','Without a Training Dummy','No Bronze Idols',
  'No Temple Yakshas','Not a Carrion Crawler','No Living Geodes'];
for (const name of batch17Negative) notTheBeast(name);
assert.equal(lookup.findCreatureArt({...pack,id:'local/custom'},{name:'Temple Yakshas'}),null);
assert.equal(lookup.findCreatureArt(pack,{name:'Temple Yakshas',rulesetId:'5e-2014',
  creature:{catalogId:'creatures',entryId:'goblin'}})?.id,'goblin');
const batch17Exact={...pack,creatures:[{...pack.creatures[0],id:'custom-phoenix',match:['Winter Phoenix']},...pack.creatures]};
assert.equal(lookup.findCreatureArt(batch17Exact,{name:'Winter Phoenix Spawn #2'})?.id,'custom-phoenix');
for (const [name,id] of batch17Cases) {
  assert.equal(lookup.findCreatureArt({...pack,creatures:pack.creatures.filter(c=>c.id!==id)},{name}),null,name);
}
const batch17Ids=['carrion-crawler','veiled-haunt','bonfire-heart','faultline-core','sparring-dummy',
  'bronze-idol','leashless-hunter','thorn-beast','cloud-ram','jade-phoenix','rubble-giant','mountain-yaksha'];
let batch17Crops=0;
for (const id of batch17Ids) {
  const c=pack.creatures.find(c=>c.id===id);assert(c,id);
  for (const name of c.match) {
    assert.equal(lookup.findCreatureArt(pack,{name:name.toUpperCase()+' #2'})?.id,id,name);
    assert.equal(lookup.findCreatureArt(pack,{name:name+' A'})?.id,id,name);
    assert.equal(pack.creatures.filter(c=>c.match.includes(name)).length,1,name);
  }
  for (const [row,facing] of schema.CREATURE_FACINGS.entries()) for (const step of [0,1,2]) {
    for (const flying of c.fly?[false,true]:[false]) {
      assert.deepEqual(lookup.creatureArtFrame(pack,c,0,facing,step,flying), {
        sheet:`${id}-${flying?'fly':'walk'}`,sx:step*48,sy:row*96,sw:48,sh:96,
      });batch17Crops++;
    }
  }
}
assert.equal(batch17Crops,156);
console.info(`PASS: batch 17: ${batch17Cases.length} shape names with spawn/hatchling/offspring labels; ${batch17Negative.length} negative controls; precedence; missing art; 156 crops.`);
