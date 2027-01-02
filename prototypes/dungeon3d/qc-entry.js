// QC entry for the dungeon review panel (untracked bundle source): generates a map in the page from the shared generators
// and mounts the client's dungeon scene. Query:
//  set=<DUNGEON_SETS id>&seed=N&size=small|medium|large&floor=N            carved maps (caves, crypt, sewer, ruin, station...)
//  plan=manor|keep|temple|crypt&seed=N&wealth=1-3&level=N&undead=1&fate=war&terrain=hill   planned buildings
//  setting=<world kit id>  at=auto|entrance|heart|x,y  zoom= lift= low=1
//  window.__qc = { map (DungeonMap), plan (level list), text (ASCII plan) }
import * as S from '@marinara-engine/shared';
import { mountDungeon3d } from '../../packages/client/src/lib/dungeon3d/scene.js';
globalThis.__d3still = true; { let t = 20270102; Math.random = () => { t = (t + 0x6D2B79F5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }   /* seeded, so blinks and idle phases repeat shot to shot */
globalThis.HD2D_ASSETS = '/packages/client/public/hd2d/assets/';
globalThis.OW3D_ASSETS = '/packages/client/public/overworld3d/';
const Q = new URLSearchParams(location.search), n = (k, d) => (Q.has(k) ? +Q.get(k) : d);
let map, site, info = {}, kept;
if (Q.get('plan')) {
  const input = { template: Q.get('plan'), seed: n('seed', 1), wealth: n('wealth', 2), ...(Q.get('undead') === '1' ? { undead: true } : {}), ...(Q.get('fate') ? { fate: Q.get('fate') } : {}), ...(Q.get('terrain') ? { terrain: Q.get('terrain') } : {}), ...(/^wuxia/.test(Q.get('setting') || '') ? { style: 'eastern' } : /^the_1920s/.test(Q.get('setting') || '') ? { style: 'twenties' } : /^modern/.test(Q.get('setting') || '') ? { style: 'modern' } : /^post_apo/.test(Q.get('setting') || '') ? { style: 'wasteland' } : {}) };
  const plan = S.sitePlan(input);
  const level = Q.has('level') ? n('level', 0) : plan.entry;
  kept = S.gameDungeonPlannedMap({ plan: input, name: Q.get('name') || 'Site', id: 'qc', level, traps: Q.get('traps') !== '0' });
  { const st = Q.get('setting') || '', period = /^the_1920s/.test(st) ? 'twenties' : /^modern/.test(st) ? 'modern' : /^post_apo/.test(st) ? 'wasteland' : null; if (period) kept = { ...kept, period }; }
  map = S.dungeonFromGameDungeonMap(kept);
  site = { level, depth: plan.levels[level]?.depth, links: kept.links || [], traps: (kept.traps || []).map((t) => ({ x: t.x, y: t.y })) };
  info.levels = plan.levels.map((l, i) => `${i}: ${l.name} (depth ${l.depth}${l.flooded ? ', flooded' : ''}) rooms: ${l.rooms.map((r) => r.name).join(', ')}`);
  info.level = level; info.entry = plan.entry;
} else {
  const setId = Q.get('set') || 'cave_rock';
  if (Q.get('floor') || Q.get('floors')) kept = S.gameDungeonMapForFloor({ setId, name: Q.get('name') || 'Site', siteSeed: n('seed', 1), floor: n('floor', 1), floors: n('floors', 2), id: 'qc', size: Q.get('size') || 'medium' });
  else kept = S.gameDungeonMapFromDungeon(S.generateDungeonMap(setId, n('seed', 1), Q.get('size') || 'medium', Q.get('setting') || undefined), 'Site', 'qc');
  { const st = Q.get('setting') || '', period = /^wuxia/.test(st) ? 'eastern' : /^the_1920s/.test(st) ? 'twenties' : /^modern/.test(st) ? 'modern' : /^post_apo/.test(st) ? 'wasteland' : /^cyber/.test(st) && !/^station_/.test(kept.set) ? 'cyberpunk' : /^space/.test(st) && !/^station_/.test(kept.set) ? 'space' : null; if (period) kept = { ...kept, period }; }
  map = S.dungeonFromGameDungeonMap(kept);
}
// finds=1: the searchable containers the game puts on this floor (dungeon-finds.ts), drawn as the game draws them
let finds = [], doors = [];
if (Q.get('finds') === '1') {
  const st = Q.get('setting') || 'high_fantasy', genre = st.replace(/_/g, ' ').replace(/^wuxia xianxia/, 'wuxia').replace(/^the 1920s/, '1920s').replace(/^space opera/, 'sci-fi').replace(/^post apocalyptic/, 'post-apocalyptic');
  kept = { ...kept, place: 'qc', ...S.dungeonFinds({ ...kept, place: 'qc' }, { loot: S.WORLD_STARTER_KITS.find((k) => k.id === st)?.loot || S.worldLootWords(null, genre), coin: /space|cyber/.test(st) ? 'credit' : /post_apo/.test(st) ? 'cap' : /modern|1920/.test(st) ? 'dollar' : /wuxia/.test(st) ? 'copper cash' : 'copper', traps: true, lore: Q.has('lore') ? [{ title: 'Torn journal page', text: 'It tells of something that happened 40 years ago: the keep\'s lord walled up the lower cellars after the plague.' }, { title: 'Old letter with a map', text: 'A rough map on it marks Grey Barrow, to the north of this keep.', place: 'qc2' }] : undefined }) };
  finds = kept.chests || []; doors = kept.doors || [];
  if (kept.props !== undefined) map = S.dungeonFromGameDungeonMap(kept);
}
// secrets=1: the hidden doors on this floor (dungeon-secrets.ts), still shut; secrets=found: every one found and open
let secrets = [];
if (Q.has('secrets')) { const st = Q.get('setting') || 'high_fantasy', loot = S.WORLD_STARTER_KITS.find((k) => k.id === st)?.loot || S.worldLootWords(null, 'fantasy');
  kept = { ...kept, place: kept.place || 'qc', ...S.dungeonSecrets({ ...kept, place: kept.place || 'qc' }, { loot, coin: 'copper' }) }; secrets = kept.secrets || [];
  if (Q.get('secrets') === 'found') for (const h of secrets) kept = S.gameDungeonSecretFound(kept, h.id);
  finds = kept.chests || finds; map = S.dungeonFromGameDungeonMap(kept); }
const set = S.DUNGEON_SETS.find((s) => s.id === map.set);
// ASCII plan: # wall, ~ liquid, . floor, digits = prop slot, E = way in, L = link, T = trap, room letters in a legend
const W = map.width, rows = [];
const linkAt = new Map((kept.links || []).map((l) => [l.y * W + l.x, l])), trapAt = new Set((kept.traps || []).map((t) => t.y * W + t.x));
for (let y = 0; y < map.height; y++) { let r = ''; for (let x = 0; x < W; x++) { const i = y * W + x, g = map.ground[i], p = map.props[i];
  r += map.entrance.x === x && map.entrance.y === y ? 'E' : linkAt.has(i) ? 'L' : trapAt.has(i) ? 'T' : p >= 0 ? String(p) : g === 'wall' ? '#' : g === 'liquid' ? '~' : g === 'floor' ? '.' : ' '; } rows.push(r.replace(/\s+$/, '')); }
const names = kept.roomInfo || [];
const legend = [`set ${map.set} (${set?.label}) seed ${map.seed} ${W}x${map.height}`, `(base set, slot legend only; what the game says is the game master words line) floor: ${set?.floor}; walls: ${set?.wall}`,
  'props: ' + (set?.props || []).map((p, i) => `${i}=${p}`).join(', '), 'game master words: ' + S.dungeonMapWords(map).slice(0, 3000), ...(info.levels ? ['levels (top to bottom):', ...info.levels, `this level: ${info.level} (entry level ${info.entry})`] : []),
  'rooms (x,y,w,h):', ...map.rooms.map((r, i) => `  ${i + 1}. ${names[i] ? names[i].name + ' [' + names[i].use + (names[i].heart ? ', heart' : '') + ']' : 'area'} at ${r.x},${r.y} ${r.w}x${r.h}`),
  ...(kept.links?.length ? ['links: ' + kept.links.map((l) => `${l.kind} to level ${l.level} at ${l.x},${l.y}`).join('; ')] : []),
  ...(kept.locks?.length ? ['locks: ' + kept.locks.map((l) => `${l.x},${l.y}`).join('; ')] : []),
  ...(kept.down ? [`way down at ${kept.down.x},${kept.down.y}`] : []), 'key: # wall, ~ liquid, . floor, 0-7 prop slot, E way in, L link to another level, T trap', ''];
const text = legend.join('\n') + rows.join('\n');
const roomy = () => { let best = map.entrance, bs = -1; const op = (x, y) => x >= 0 && y >= 0 && x < W && y < map.height && map.ground[y * W + x] === 'floor';
  for (let y = 0; y < map.height; y++) for (let x = 0; x < W; x++) { if (!op(x, y) || map.props[y * W + x] >= 0) continue; let c = 0, p = 0; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { if (op(x + dx, y + dy)) c++; if (x + dx >= 0 && map.props[(y + dy) * W + x + dx] >= 0) p++; } if (c + p * 3 > bs) { bs = c + p * 3; best = { x, y }; } } return best; };
const freeIn = (r) => { const cx = r.x + (r.w >> 1), cy = r.y + (r.h >> 1); let best = null, bd = 1e9; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { const i = y * W + x; if (map.ground[i] !== 'floor' || map.props[i] >= 0) continue; const d = Math.abs(x - cx) + Math.abs(y - cy); if (d < bd) { bd = d; best = { x, y }; } } return best || map.entrance; };
const atQ0 = Q.get('at') || 'entrance';
// at=find (or find2...): beside that find, on the open cell nearest the camera side
const findAt = (() => { const m = /^(find|door)(\d*)$/.exec(atQ0); const list = m?.[1] === 'door' ? doors : finds; if (!m || !list.length) return null; const f = list[Math.min(list.length, +(m[2] || 1)) - 1]; const open = (x, y) => map.ground[y * W + x] === 'floor' && map.props[y * W + x] < 0;
  for (const [dx, dy] of [[0, 1], [1, 1], [-1, 1], [1, 0], [-1, 0], [0, -1]]) if (open(f.x + dx, f.y + dy)) return { x: f.x + dx, y: f.y + dy }; return null; })();
/* hazards=1: rubble, gates, flooded passages, levers, valves, vents, dark rooms and bad air (dungeon-hazards.ts); hazards=used: every fixture used */
let fixtures = [], hazards = [];
if (Q.has('hazards')) { kept = { ...kept, place: kept.place || 'qc', ...S.dungeonHazards({ ...kept, place: kept.place || 'qc' }) }; fixtures = kept.fixtures || []; hazards = kept.hazards || [];
  if (Q.get('hazards') === 'used') for (const f of fixtures) kept = S.useGameDungeonFixture(kept, f.id).map;
  fixtures = kept.fixtures || []; hazards = kept.hazards || []; doors = kept.doors || doors; map = S.dungeonFromGameDungeonMap(kept); }
/* at=fixN: on the floor below that fixture; at=blockN: beside the Nth rubble, gate or flooded passage */
const hazardAt = (() => { const m = /^(fix|block)(\d*)$/.exec(atQ0); if (!m) return null; const list = m[1] === 'fix' ? fixtures.map((f) => ({ x: f.x, y: f.y + 1, fix: true })) : doors.filter((d) => d.how); if (!list.length) return null; const f = list[Math.min(list.length, +(m[2] || 1)) - 1]; if (f.fix) return { x: f.x, y: f.y };
  const open = (x, y) => map.ground[y * W + x] === 'floor' && map.props[y * W + x] < 0; for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1], [0, 2]]) if (open(f.x + dx, f.y + dy)) return { x: f.x + dx, y: f.y + dy }; return null; })();
/* at=secret (or secret2): on the open side of that hidden door, nearest the camera */
const secretAt = (() => { const m = /^secret(\d*)$/.exec(atQ0); if (!m || !secrets.length) return null; const h = secrets[Math.min(secrets.length, +(m[1] || 1)) - 1]; const open = (x, y) => map.ground[y * W + x] === 'floor' && map.props[y * W + x] < 0;
  for (const [dx, dy] of [[0, 1], [1, 1], [-1, 1], [1, 0], [-1, 0], [0, 2], [0, -1]]) if (open(h.x + dx, h.y + dy) && !(h.room && h.x + dx >= h.room.x && h.x + dx < h.room.x + h.room.w && h.y + dy >= h.room.y && h.y + dy < h.room.y + h.room.h)) return { x: h.x + dx, y: h.y + dy }; return null; })();
const atQ = findAt || secretAt || hazardAt ? 'entrance' : atQ0;
const at = findAt || secretAt || hazardAt ? (findAt || secretAt || hazardAt) : atQ === 'auto' ? roomy() : atQ === 'entrance' ? (kept.at || map.entrance) : atQ === 'heart' ? freeIn(map.rooms[Math.max(0, names.findIndex((r) => r.heart))] || map.rooms[0]) : /^room\d+$/.test(atQ) ? freeIn(map.rooms[+atQ.slice(4) - 1] || map.rooms[0]) : (([x, y]) => ({ x: +x, y: +y }))(atQ.split(','));
// a cave's gathering nodes as the game seeds them, near the party for a look (the region is unknown here: copper and a herb)
const gather = [];
if (/^cave_/.test(map.set)) for (let y = 1; y < map.height - 1 && gather.length < 4; y++) for (let x = 1; x < map.width - 1 && gather.length < 4; x++) {
  const i = y * map.width + x; if (map.ground[i] !== 'floor' || map.props[i] !== -1 || Math.hypot(x - at.x, y - at.y) > 7 || Math.hypot(x - at.x, y - at.y) < 2) continue;
  if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => map.ground[(y + dy) * map.width + x + dx] === 'wall')) continue;
  if (gather.some((g) => Math.hypot(g.at.x - x, g.at.y - y) < 3)) continue;
  const k = gather.length; gather.push({ id: `d${100 + k}`, kind: k === 1 ? 'herb' : 'ore', at: { x, y }, item: ['copper ore', 'cave herb', 'silver ore', 'copper ore'][k], rare: k === 2 ? 'silver ore' : 'gem', ...(k === 3 ? { taken: true } : {}), ...(k === 0 ? { quality: 'fine' } : {}) });
}
const api = await mountDungeon3d(document.getElementById('host'), { map, at, dark: hazards.filter((z) => z.kind === 'dark' && !z.gone).map((z) => z.room), gas: hazards.filter((z) => z.kind === 'gas' && !z.gone).map((z) => z.room), things: [...doors.map(({ id, x, y, open, how }) => ({ id, kind: 'door', x, y, open: !!open, how })), ...fixtures.map(({ id, kind, x, y, used }) => ({ id, kind, x, y, open: !!used })), ...(kept.secrets || []).filter((h) => h.found).map(({ id, x, y }) => ({ id, kind: 'door', x, y, open: true, how: 'secret' })), ...finds.map(({ id, x, y, empty, locked }) => ({ id, kind: 'chest', x, y, open: !!empty, locked: !!locked }))], stay: atQ === 'heart' || /^room\d+$/.test(atQ) || !!secretAt || !!hazardAt, stayRoom: atQ === 'heart' ? map.rooms[Math.max(0, names.findIndex((r) => r.heart))] : /^room\d+$/.test(atQ) ? map.rooms[+atQ.slice(4) - 1] : undefined, setting: Q.get('setting') || undefined, site, gather, hoard: Q.get('hoard') === '1', low: Q.get('low') === '1', full: true,
  partySheets: [0, 1, 2, 3].map((i) => `/packages/client/public/party-sprites/high_fantasy/${i}.png`), zoom: Q.has('zoom') ? 1.69 / Math.max(.5, n('zoom', 1.3)) : 1.3 /* zoom= is a magnification (2.4 = close-up); the scene's zoom is a camera distance: round-19 to 26 panels, zoom shots were wide */, lift: n('lift', 1.6), onPick: (x, y) => api.walk([{ x, y }], 600) });
api?.setTurn(n('turn', 0), !Q.has('swing')); if (Q.has('swing')) globalThis.__d3still = false;
const strangers = Q.has('strangers') ? S.dungeonStrangers(kept, { raiders: Q.get('strangers') === 'raiders', origin: S.dungeonSiteOrigin(kept.set, kept.name), names: { given: ['Ama', 'Tobin', 'Mira', 'Oswin', 'Bryn', 'Calla'], family: ['Holt', 'Drey'], order: 'given-family' } }) : [];
if (strangers.length) { const W0 = kept.width, openAt = (x, y) => kept.ground[y * W0 + x] === '.' && kept.props[y * W0 + x] === '-';
  api.setPeople(strangers.flatMap((g) => { const cells = [[0, 0], [1, 0], [-1, 0], [0, 1], [1, 1], [-1, 1]].map(([dx, dy]) => ({ x: g.x + dx, y: g.y + dy })).filter((c, i) => i === 0 || openAt(c.x, c.y)); return g.names.slice(0, cells.length).map((name, i) => ({ id: g.id + '-' + i, x: cells[i].x, y: cells[i].y, sheet: null })); })); if (at) api.place(at); }
window.__qc = { map, kept, finds, doors, secrets, fixtures, hazards, hazardText: S.dungeonHazardsPromptText(kept), text, rooms: map.rooms.length, at, api, strangers, strangersText: S.dungeonStrangersPromptText({ ...kept, strangers }) };
setTimeout(() => (document.body.dataset.ready = '1'), 300);
