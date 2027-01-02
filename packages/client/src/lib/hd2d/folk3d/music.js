// @ts-nocheck
// Who plays what, where: the acts of each setting's streets, taverns and stages (instruments.js has the instruments), and where
// in a building they stand. Plain lists and plans, nothing drawn here.

/** the setting's own music: its streets' name where they have one (Norse, pirate…), else the setting its folk dress for */
export const musicStyle = ({ folk, name, mood } = {}) => (mood === 'victorian' ? 'victorian' : ACTS[name] ? name : ACTS[folk] ? folk : folk === 'twenties' ? 'twenties' : 'medieval');

/** street: one to three players; tavern: small rooms; stage: clubs, theaters and large inns. The first of an act leads. */
export const ACTS = {
  medieval: {
    street: [['lute'], ['fiddle'], ['bagpipes'], ['flute'], ['panflute'], ['hurdygurdy'], ['lyre'], ['dulcimer'], ['harp'], ['fiddle', 'drum'], ['shawm', 'drum'], ['lute', 'tambourine'], ['flute', 'lute', 'drum'], ['bagpipes', 'drum', 'shawm'], ['fiddle', 'dulcimer', 'framedrum']],
    tavern: [['lute'], ['fiddle'], ['hurdygurdy'], ['recorder'], ['harp'], ['dulcimer'], ['lute', 'flute'], ['fiddle', 'framedrum'], ['viol', 'lute'], ['psaltery', 'recorder'], ['fiddle', 'lute', 'drum'], ['hurdygurdy', 'flute', 'tambourine']],
    stage: [['greatharp', 'flute', 'viol'], ['lute', 'viol', 'recorder', 'framedrum'], ['fiddle', 'dulcimer', 'horn', 'drum'], ['shawm', 'lute', 'psaltery', 'drum']],
  },
  norse: { street: [['lyre'], ['tagelharpa'], ['horn'], ['tagelharpa', 'framedrum'], ['lur', 'drum'], ['lyre', 'flute', 'framedrum']], tavern: [['lyre'], ['tagelharpa'], ['lyre', 'framedrum'], ['tagelharpa', 'flute']], stage: [['lyre', 'tagelharpa', 'framedrum'], ['lur', 'tagelharpa', 'drum']] },
  arabian: { street: [['oud'], ['ney'], ['rebab'], ['oud', 'darbuka'], ['zurna', 'framedrum'], ['qanun', 'riq'], ['oud', 'ney', 'darbuka']], tavern: [['oud'], ['qanun'], ['oud', 'riq'], ['ney', 'qanun'], ['rebab', 'darbuka']], stage: [['oud', 'qanun', 'ney', 'darbuka'], ['rebab', 'oud', 'riq']] },
  pirate: { street: [['concertina'], ['fiddle'], ['tinwhistle'], ['guitar'], ['fiddle', 'drum'], ['concertina', 'tinwhistle'], ['fiddle', 'concertina', 'handdrum']], tavern: [['concertina'], ['fiddle'], ['hurdygurdy'], ['fiddle', 'concertina'], ['guitar', 'handdrum'], ['tinwhistle', 'fiddle', 'drum']], stage: [['fiddle', 'concertina', 'guitar', 'drum'], ['tinwhistle', 'fiddle', 'handdrum']] },
  victorian: { street: [['barrelorgan'], ['violin'], ['concertina'], ['cornet'], ['tinwhistle'], ['violin', 'concertina'], ['cornet', 'trombone', 'drum']], tavern: [['concertina'], ['violin'], ['grandpiano'], ['violin', 'concertina']], stage: [['violin', 'cello', 'concertflute'], ['grandpiano', 'violin', 'cello'], ['violin', 'violin', 'cello', 'clarinet']] },
  western: { street: [['guitar'], ['banjo'], ['harmonica'], ['fiddle'], ['fiddle', 'banjo'], ['bugle'], ['guitar', 'harmonica'], ['fiddle', 'banjo', 'washboard']], tavern: [['grandpiano'], ['banjo'], ['fiddle'], ['fiddle', 'guitar'], ['grandpiano', 'fiddle']], stage: [['grandpiano', 'fiddle', 'banjo'], ['fiddle', 'guitar', 'doublebass', 'washboard']] },
  twenties: { street: [['saxophone'], ['trumpet'], ['banjo'], ['violin'], ['accordion'], ['clarinet', 'banjo'], ['cornet', 'trombone', 'washboard'], ['trumpet', 'banjo', 'doublebass']], tavern: [['grandpiano'], ['ukulele'], ['clarinet'], ['grandpiano', 'saxophone'], ['banjo', 'doublebass']], stage: [['trumpet', 'grandpiano', 'doublebass', 'drumkit'], ['saxophone', 'grandpiano', 'drumkit', 'trombone'], ['clarinet', 'banjo', 'doublebass', 'drumkit'], ['microphone', 'grandpiano', 'saxophone', 'doublebass']] },
  modern: { street: [['guitar'], ['violin'], ['saxophone'], ['buckets'], ['accordion'], ['cello'], ['ukulele'], ['harmonica', 'guitar'], ['violin', 'cello'], ['microphone', 'guitar'], ['trumpet', 'doublebass', 'buckets']], tavern: [['guitar'], ['grandpiano'], ['microphone', 'guitar'], ['mandolin', 'guitar'], ['saxophone', 'doublebass']], stage: [['microphone', 'electricguitar', 'electricbass', 'drumkit'], ['electricguitar', 'keyboard', 'electricbass', 'drumkit'], ['saxophone', 'keyboard', 'doublebass', 'drumkit']] },
  cyber: { street: [['neonguitar'], ['guitar'], ['trumpet', 'padrig'], ['keytar'], ['saxophone'], ['padrig'], ['violin'], ['keytar', 'padrig'], ['microphone', 'neonguitar', 'padrig']], tavern: [['keytar'], ['saxophone'], ['microphone', 'keytar'], ['neonguitar', 'padrig']], stage: [['microphone', 'neonguitar', 'keytar', 'padrig'], ['saxophone', 'keytar', 'padrig']] },
  space: { street: [['theremin'], ['guitar'], ['violin'], ['crystalflute'], ['steelpan'], ['lightharp'], ['theremin', 'steelpan'], ['crystalflute', 'lightharp']], tavern: [['lightharp'], ['theremin'], ['guitar'], ['saxophone', 'keyboard'], ['steelpan'], ['crystalflute', 'lightharp'], ['theremin', 'keyboard']], stage: [['theremin', 'lightharp', 'keyboard', 'padrig'], ['crystalflute', 'lightharp', 'steelpan'], ['microphone', 'keytar', 'lightharp', 'padrig']] },
  scrap: { street: [['guitar'], ['harmonica'], ['violin'], ['canguitar'], ['banjo'], ['junkfiddle'], ['buckets'], ['accordion'], ['trumpet'], ['pipeflute'], ['ukulele'], ['guitar', 'harmonica'], ['canguitar', 'washboard'], ['violin', 'guitar'], ['junkfiddle', 'buckets'], ['saxophone', 'buckets'], ['banjo', 'harmonica', 'washboard'], ['guitar', 'violin', 'handdrum'], ['canguitar', 'harmonica', 'buckets']], tavern: [['guitar'], ['accordion'], ['violin'], ['canguitar'], ['banjo'], ['mandolin', 'guitar'], ['guitar', 'harmonica'], ['junkfiddle', 'washboard'], ['saxophone', 'handdrum']], stage: [['electricguitar', 'electricbass', 'drumkit'], ['guitar', 'violin', 'doublebass', 'buckets'], ['trumpet', 'guitar', 'doublebass', 'drumkit'], ['canguitar', 'junkfiddle', 'washboard', 'buckets'], ['banjo', 'accordion', 'violin', 'handdrum']] },
  eastern: { street: [['erhu'], ['dizi'], ['pipa'], ['xiao'], ['suona', 'gong'], ['erhu', 'yangqin'], ['ruan'], ['suona', 'tanggu', 'gong'], ['dizi', 'pipa', 'erhu']], tavern: [['guzheng'], ['pipa'], ['erhu'], ['guqin'], ['xiao', 'guqin'], ['pipa', 'ruan'], ['erhu', 'guzheng']], stage: [['guzheng', 'erhu', 'dizi', 'pipa'], ['sheng', 'pipa', 'yangqin', 'tanggu'], ['dizi', 'guzheng', 'ruan']] },
  korean: { street: [['haegeum'], ['daegeum'], ['janggu'], ['piri'], ['daegeum', 'janggu'], ['kkwaenggwari', 'buk'], ['kkwaenggwari', 'janggu', 'buk'], ['taepyeongso', 'janggu', 'gong'], ['haegeum', 'piri', 'janggu']], tavern: [['gayageum'], ['geomungo'], ['haegeum'], ['gayageum', 'janggu'], ['daegeum', 'gayageum']], stage: [['gayageum', 'haegeum', 'daegeum', 'janggu'], ['geomungo', 'piri', 'haegeum', 'buk']] },
  japanese: { street: [['shamisen'], ['shakuhachi'], ['biwa'], ['shinobue'], ['shamisen', 'tsuzumi'], ['shinobue', 'taiko'], ['shinobue', 'taiko', 'gong'], ['kokyu', 'shamisen']], tavern: [['shamisen'], ['koto'], ['biwa'], ['koto', 'shakuhachi'], ['shamisen', 'tsuzumi']], stage: [['koto', 'shamisen', 'shakuhachi'], ['shinobue', 'tsuzumi', 'taiko', 'shamisen'], ['koto', 'kokyu', 'shakuhachi', 'tsuzumi']] },
};
/** settings from before the piano: what stands in its place there is a harp or a zither */
const OLD = (style) => !['western', 'twenties', 'modern', 'cyber', 'space', 'victorian'].includes(style);
/** Somebody who plays alone, by the setting their clothes are of: their own instrument, or one of the setting that is easily carried. */
export function soloFor(set, own, name = '') { const style = ACTS[set] ? set : /cyber|neon/.test(set ?? '') ? 'cyber' : /space|star|scifi/.test(set ?? '') ? 'space' : /modern/.test(set ?? '') ? 'modern' : 'medieval', light = ACTS[style].street.filter((a) => a.length === 1 && !WIDE[a[0]]).map((a) => a[0]); let h = 7; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0; return { style, k: own ?? light[h % light.length] ?? 'lute' }; }
/** how much floor a player takes up from side to side; those who sit at something large stand at the back */
const WIDE = { drumkit: 1.45, buckets: 1.1, taiko: 1.0, barrelorgan: 0.9, keyboard: 1.05, padrig: 1.0, doublebass: 0.95, guqin: 1.2, guzheng: 1.35, gayageum: 1.3, geomungo: 1.3, koto: 1.4, qanun: 1.05, lightharp: 0.9, greatharp: 0.9, theremin: 0.95, cello: 0.9, viol: 0.9, steelpan: 0.85, tanggu: 0.8, trombone: 0.85 };
export const widthOf = (k) => WIDE[k] ?? 0.75;
export const actWidth = (act) => act.reduce((a, k) => a + widthOf(k), 0);

/** an act of the style for a place: kind street, tavern or stage; n: 0..1 picks it; most: how many players fit; width: in cells; skip: instruments there is no room or prop for */
export function actFor(style, kind, n, { most = 4, width = 99, skip = [] } = {}) {
  const fits = (a) => a.length <= most && actWidth(a) <= width && !a.some((k) => skip.includes(k)), S = ACTS[style] ?? ACTS.medieval;
  let list = (S[kind] ?? S.street).filter(fits); if (kind === 'stage' && !list.length) list = S.tavern.filter(fits); if (!list.length) list = S.street.filter(fits); return list.length ? list[Math.floor(Math.max(0, Math.min(0.9999, n)) * list.length)] : null; }

/** the players side by side round a middle: [{ k, x, back }], x from -width/2; two rows when one is too long */
export function lineUp(act, width) { const rows = actWidth(act) <= width || act.length < 3 ? [act] : [act.filter((_, i) => i % 2 === 0 && !(act[i] === 'drumkit')), act.filter((k, i) => i % 2 === 1 || k === 'drumkit')], out = [];
  rows.forEach((row, r) => { const W = actWidth(row), gap = row.length > 1 ? Math.max(0, Math.min(0.5, (width - W) / (row.length))) : 0; let x = -(W + gap * (row.length - 1)) / 2; for (const k of row) { const w = widthOf(k); out.push({ k, x: x + w / 2, back: rows.length > 1 ? r : 0.5 }); x += w + gap; } });
  return out; }

// ---------------------------------------------------------------- in a building
const TAP = /^(tap|barroom|lounge|canteen|guesthall|great|hall|room|floor|open|lobby|foyer)$/, key = (x, y) => x + ',' + y;
/** where a piece's front looks, in plan steps, by its turn */
const FRONT = [[0, -1], [1, 0], [0, 1], [-1, 0]];
/** Where music is played in a building's plan, or null: { kind: 'stage' | 'tavern', zone: { x, y, w, h, up }, piano, booth, hides }.
 *  drinks: guests sit and drink here (an inn, a tavern). r: 0..1 for this building. A roomy tavern may get a low platform. */
export function bandPlace(pl, { drinks = false, r = 0.5, platform = true, most = 4, style = 'medieval' } = {}) {
  const old = OLD(style);
  const F = (pl?.floors || []).find((q) => q.f === 0); if (!F?.rooms) return null; const props = F.props || [], of = (...t) => props.find((p) => t.includes(p.type)), piano = of('piano') ?? null, booth = of('djbooth') ?? null, stage = of('stage'), band = of('band');
  if (stage) return { kind: 'stage', zone: { x: stage.x, y: stage.y, w: stage.w, h: stage.h, up: 0.325, turn: stage.rot, on: 1 }, piano: null, booth: null, hides: [] };
  if (booth && ['twenties', 'western', 'victorian'].includes(style)) return { kind: 'piano', piano: booth, hides: [] };   // before there were decks, a piano stands there
  if (booth) return { kind: 'booth', booth, piano: null, hides: [] };
  if (band) { const d = FRONT[band.rot] ?? FRONT[0], x = band.x + Math.min(0, d[0]), y = band.y + Math.min(0, d[1]); return { kind: 'stage', zone: { x, y, w: band.w + Math.abs(d[0]), h: band.h + Math.abs(d[1]), up: 0, turn: band.rot }, piano, booth: null, hides: old && piano ? [band, piano] : [band] }; }
  if (!drinks) return piano && !old ? { kind: 'piano', piano, hides: [] } : null;
  // the floor of the room guests sit in: free cells, and none just inside a door
  const rooms = F.rooms.filter((q) => TAP.test(q.t)).sort((a, b) => (b.t === 'tap') - (a.t === 'tap') || (b.x1 - b.x0 + 1) * (b.y1 - b.y0 + 1) - (a.x1 - a.x0 + 1) * (a.y1 - a.y0 + 1)), R = rooms[0]; if (!R) return piano && !old ? { kind: 'piano', piano, hides: [] } : null;
  const shut = new Set(), doorway = new Set(); for (const p of props) if (!p.walk) for (let j = 0; j < (p.h || 1); j++) for (let i = 0; i < (p.w || 1); i++) shut.add(key(p.x + i, p.y + j));
  for (const q of F.stair ? [...(F.stair.block || []), ...(F.stair.need || [])] : []) shut.add(key(...q));
  for (const d of F.doors || []) { const [way, x, y] = String(d.e || '').split(',').map((v, i) => (i ? +v : v)); if (way === 'h') for (const c of [[x, y], [x, y - 1]]) doorway.add(key(...c)); else if (way === 'v') for (const c of [[x, y], [x - 1, y]]) doorway.add(key(...c)); }
  for (const q of Array.isArray(pl.doorX) ? pl.doorX : [pl.doorX]) if (q !== undefined) for (const dy of [0, 1]) doorway.add(key(q, dy));
  const inR = (x, y) => x >= R.x0 && x <= R.x1 && y >= R.y0 && y <= R.y1, free = (x, y) => inR(x, y) && !shut.has(key(x, y)), cells = []; for (let y = R.y0; y <= R.y1; y++) for (let x = R.x0; x <= R.x1; x++) if (free(x, y)) cells.push([x, y]);
  /** the floor still hangs together with these cells shut: at most a nook of three cells is cut off, and no doorway */
  const whole = (gone) => { const left = cells.filter(([x, y]) => !gone.has(key(x, y))); if (left.length < 6) return false; const seen = new Set(), parts = [];
    for (const c of left) { if (seen.has(key(...c))) continue; seen.add(key(...c)); const q = [c]; for (let i = 0; i < q.length; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = q[i][0] + dx, y = q[i][1] + dy, k = key(x, y); if (free(x, y) && !gone.has(k) && !seen.has(k)) { seen.add(k); q.push([x, y]); } } parts.push(q); }
    parts.sort((a, b) => b.length - a.length); const nooks = parts.slice(1).flat(); return nooks.length <= 3 && !nooks.some((c) => doorway.has(key(...c))); };
  const spot = (w, h) => { let best = null, bs = -1; for (let y = R.y0; y + h - 1 <= R.y1; y++) for (let x = R.x0; x + w - 1 <= R.x1; x++) { let ok = true; const gone = new Set(); for (let j = 0; j < h && ok; j++) for (let i = 0; i < w && ok; i++) { const k = key(x + i, y + j); if (!free(x + i, y + j) || doorway.has(k)) ok = false; gone.add(k); } if (!ok) continue;
      // against the back wall first, in a corner next, with somebody able to stand in front of it, away from the street door
      let front = 0; for (let i = 0; i < w; i++) if (free(x + i, y - 1)) front++; if (!front) continue; const s = (y + h - 1 === R.y1 ? 3 : 0) + (x === R.x0 || x + w - 1 === R.x1 ? 1.5 : 0) + front / w + Math.min(3, y * 0.4) + ((x * 7 + y * 3) % 5) * 0.1 - (Array.from({ length: w }, (_, i) => doorway.has(key(x + i, y + h)) || doorway.has(key(x + i, y + h + 1))).some(Boolean) ? 2.5 : 0); if (s > bs && whole(gone)) { bs = s; best = { x, y, w, h, up: 0, turn: 0 }; } } return best; };
  const roomy = cells.length; let zone = null, raised = false;
  if (roomy >= 26) { zone = spot(3, 2); raised = !!zone && platform && r < 0.6; } if (!zone && roomy >= 16) zone = spot(2, 2) ?? spot(2, 1); if (!zone && roomy >= 9) zone = spot(1, 1);
  if (most === 1 && roomy >= 9) { zone = spot(1, 1); raised = false; }
  if (!zone) return piano && !old ? { kind: 'piano', piano, hides: [] } : null; if (raised) { zone.up = 0.325; zone.on = 1; }
  return { kind: 'tavern', zone, piano, booth: null, hides: [], raised }; }

/** the players of a building, each with their place in the plan: [{ k, x, y, up, turn, seat }] (x, y in plan cells, turn in quarters) */
export function bandIn(place, style, r) { if (!place) return []; const out = [], { piano, booth, zone } = place;
  const old = OLD(style), noPiano = !piano || old ? ['grandpiano'] : [];
  const sitAt = (p) => { const d = FRONT[p.rot] ?? FRONT[0]; return { k: 'grandpiano', x: p.x + p.w / 2 + d[0] * 0.56, y: p.y + p.h / 2 + d[1] * 0.56, up: 0, turn: (p.rot + 2) % 4, seat: 0.5 }; };
  if (booth) { const d = FRONT[booth.rot] ?? FRONT[0]; return [{ k: 'djdeck', x: booth.x + booth.w / 2 - d[0] * 0.4, y: booth.y + booth.h / 2 - d[1] * 0.4, up: 0.3, turn: booth.rot }]; }
  if (place.kind === 'piano') return old ? [] : [sitAt(piano)];
  const across = zone.turn % 2 === 0, W = across ? zone.w : zone.h, D = across ? zone.h : zone.w, act = actFor(style, place.kind === 'stage' || W >= 3 ? 'stage' : 'tavern', r, { most: place.kind === 'stage' || W >= 4 ? 4 : W >= 3 ? 3 : W >= 2 ? 2 : 1, width: D >= 2 ? W * 1.7 : W + 0.25, skip: noPiano }); if (!act) return piano && !old ? [sitAt(piano)] : [];
  if (act.includes('grandpiano')) out.push(sitAt(piano)); const d = FRONT[zone.turn] ?? FRONT[0], side = [-d[1], d[0]], cx = zone.x + zone.w / 2, cy = zone.y + zone.h / 2;
  for (const q of lineUp(act.filter((k) => k !== 'grandpiano'), W - 0.2)) { const f = D >= 2 ? (q.back === 0.5 ? 0 : q.back ? -0.42 : 0.45) : 0; out.push({ k: q.k, x: cx + side[0] * q.x + d[0] * f, y: cy + side[1] * q.x + d[1] * f, up: zone.up || 0, turn: zone.turn }); }
  return out; }
/** when music is played indoors: taverns from late afternoon, clubs into the night */
export const playsAt = (hour, late) => (late ? hour >= 18 || hour < 4 : hour >= 16 || hour < 0.5);

/** Street acts for a town: where each stands, who is in it and where its listeners do. cells: the open squares' cells [x, y];
 *  clear(x, y): how far it is to the nearest stall, seat, wall, door or road; n: townsfolk. rnd: 0..1. */
export function streetActs({ cells, clear, n, style, rnd, most = 4 }) {
  const acts = [], want = Math.min(most, 1 + (n > 160) + (n > 420) + (n > 1100)), list = []; if (!ACTS[style]) style = 'medieval';
  for (const [cx, cy] of cells) { const x = cx + 0.5, y = cy + 0.5, d = clear(x, y); if (d >= 0.9) list.push([x, y, d, Math.min(d, 2.4) + rnd() * 0.5]); }
  list.sort((a, b) => b[3] - a[3]);
  for (const [x, y, d] of list) { if (acts.length >= want) break; if (acts.some((a) => Math.hypot(a.x - x, a.y - y) < 9)) continue;
    // the more room, the bigger the act may be: a player alone in a small square, three in a large one
    const size = d >= 2.1 ? 3 : d >= 1.5 ? 2 : 1, act = actFor(style, 'street', rnd(), { most: size, width: size === 3 ? 3.3 : size === 2 ? 2.3 : 1.25, skip: acts.flatMap((a) => a.act) }); if (!act) continue;
    const r = Math.max(0.75, actWidth(act) / 2 + 0.15), lean = (rnd() - 0.5) * 0.7, f = [Math.sin(lean), Math.cos(lean)], s = [f[1], -f[0]];   // they look down the picture, a little to one side
    const players = lineUp(act, 9).map((q) => { const bow = (q.x * q.x) * 0.16, px = x + s[0] * q.x + f[0] * bow, py = y + s[1] * q.x + f[1] * bow; return { k: q.k, x: px, y: py, face: [x + f[0] * 7 + s[0] * q.x * 0.2, y + f[1] * 7 + s[1] * q.x * 0.2] }; });
    // the half circle they play to, its middle left open so the players are seen from the front
    const ears = []; for (const [deg, far] of [[14, 0.75], [-14, 0.75], [40, 1.0], [-40, 1.0], [62, 1.55], [-62, 1.55], [27, 1.75], [-27, 1.75]]) { const a = (deg * Math.PI) / 180, side = Math.sign(deg), dir = [s[0] * side * Math.cos(a) + f[0] * Math.sin(Math.abs(a)), s[1] * side * Math.cos(a) + f[1] * Math.sin(Math.abs(a))]; ears.push([x + dir[0] * (r + far), y + dir[1] * (r + far)]); }
    // not all at once: one from the morning market on, the next from noon, the first and best spot till late
    const [from, to] = [[15, 22.5], [9.5, 16], [12, 20], [10.5, 18]][acts.length]; acts.push({ id: 'street' + acts.length, x, y, r, act, style, players, ears, from, to, seed: Math.floor(rnd() * 1e9) }); }
  return acts; }

/** The band of a festival: a stage's act with the street's players joining it, five or six in all. No piano: it is out of doors. */
export function feastAct(style, n) { const S = ACTS[style] ?? ACTS.medieval, r = (k) => (Math.sin((n + k) * 91.7) * 43758.5453) % 1, pick = (l, k) => l[Math.floor(Math.abs(r(k)) * l.length) % l.length], out = [];
  for (const k of [...pick(S.stage, 1), ...pick(S.street.filter((a) => a.length > 1), 2), ...pick(S.street, 3), ...pick(S.street, 4)]) if (out.length < 6 && !out.includes(k) && !['grandpiano', 'djdeck', 'barrelorgan', 'greatharp'].includes(k)) out.push(k); return out; }
/** Where an audience stands for somebody who plays at x, y and looks down the picture: [{ x, y, dance }], the nearest first. dance: how many
 *  places straight in front are for dancing. */
export function audience(x, y, r, { dance = 0, most = 12 } = {}) { const out = []; for (let k = 0; k < dance; k++) out.push({ x: x + (k % 4 - 1.5) * 0.95, y: y + r + 0.55 + Math.floor(k / 4) * 0.95 + (k % 2) * 0.2, dance: true });
  const back = dance ? Math.ceil(dance / 4) * 0.95 + 0.3 : 0; for (const [deg, far] of [[24, 0.7], [-24, 0.7], [48, 0.95], [-48, 0.95], [70, 1.4], [-70, 1.4], [34, 1.55], [-34, 1.55], [56, 1.9], [-56, 1.9], [84, 1.95], [-84, 1.95], [44, 2.5], [-44, 2.5], [66, 2.7], [-66, 2.7]]) { if (out.length >= most + dance) break; const a = deg * Math.PI / 180; out.push({ x: x + Math.cos(a) * Math.sign(deg) * (r + far), y: y + Math.sin(Math.abs(a)) * (r + far + back * Math.sin(Math.abs(a))) }); }
  return out; }
