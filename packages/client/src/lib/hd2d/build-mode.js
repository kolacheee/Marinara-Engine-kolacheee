// Build mode, step 2 (owner 2027-01-02, design "Build mode: placing furniture and designating rooms"): moving, turning
// and selling the pieces of a building the party owns. These are the checks on a floor of the plan; town-scene.js does
// the drawing, the clicks and the keys.
import { buildingPieceMovable, buildingPieceSellable, BUILDING_PAINTS, BUILDING_ROOM_NEEDS, buildingRoomUseOf, buildingRoomMissing, buildingPieceFor, buildingCataloguePiece } from '@marinara-engine/shared';
import { doorGaps, windowGaps } from './room-flair.js';
import { FINISH_COLOUR } from './tint.js';

const cellsOf = (p) => { const out = []; for (let x = p.x; x < p.x + (p.w || 1); x++) for (let y = p.y; y < p.y + (p.h || 1); y++) out.push([x, y]); return out; };
export const roomOf = (F, x, y) => (F.rooms || []).find((q) => x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1 && (!q.has || q.has(x, y))) || null;

/** The cells a door needs kept clear, two deep on both sides so it opens onto a path, and the stairs' cells. */
export function keptClear(F) {
  const out = new Set();
  for (const d of F.doors || []) { const [k, a, b] = String(d.e ?? d).split(','), x = +a, y = +b; if (Number.isNaN(x) || Number.isNaN(y)) continue; for (const c of k === 'h' ? [[x, y], [x, y - 1], [x, y + 1], [x, y - 2]] : [[x, y], [x - 1, y], [x + 1, y], [x - 2, y]]) out.add(c.join(',')); }
  for (const c of F.stair?.cells || F.stair?.need || []) if (Array.isArray(c)) out.add(c[0] + ',' + c[1]);
  return out;
}

/** The piece standing on a cell: a solid one before a rug or a painted wall. */
export function pieceAt(F, x, y) {
  const on = (F.props || []).filter((p) => x >= p.x && x < p.x + (p.w || 1) && y >= p.y && y < p.y + (p.h || 1));
  return on.find((p) => !p.walk) || on.find((p) => p.type !== 'flairpaint' && !DRAWN.test(p.type)) || null;
}

/** Why a piece can't stand at x, y with w, h, or null when it can: it must lie inside one room, on no other solid
 *  piece, and off the cells doors and stairs need. */
export function whyNot(F, piece, x, y, w = piece.w, h = piece.h) {
  const at = { x, y, w, h }, cells = cellsOf(at), room = roomOf(F, x, y);
  if (!room || cells.some(([cx, cy]) => roomOf(F, cx, cy) !== room)) return 'room';
  if (!piece.walk) { const clear = keptClear(F); if (cells.some(([cx, cy]) => clear.has(cx + ',' + cy))) return 'door'; }
  const solid = new Set(); for (const q of F.props || []) if (q !== piece && !q.walk && !piece.walk) for (const [cx, cy] of cellsOf(q)) solid.add(cx + ',' + cy);
  if (!piece.walk && cells.some(([cx, cy]) => solid.has(cx + ',' + cy))) return 'taken';
  return null;
}

/** The floors' pieces as plain data, for undo and for saving. */
const DRAWN = /^room(?:paint|floor)$/;   // drawn from the room record each time, never kept as pieces
export const snapshot = (pl) => pl.floors.map((F) => ({ f: F.f, props: (F.props || []).filter((p) => !DRAWN.test(p.type)).map((p) => JSON.parse(JSON.stringify(p))) }));
export function restore(pl, snap) { for (const F of pl.floors) { const s = snap.find((q) => q.f === F.f); if (s) F.props = s.props.map((p) => ({ ...p })); } }

/** Moves a piece so its middle lands on the cell (turned: its sides swapped). Returns why not, or null when done. */
export function movePiece(F, piece, cx, cy, turn = false) {
  if (!buildingPieceMovable(piece.type)) return 'fixed';
  const w = turn ? piece.h : piece.w, h = turn ? piece.w : piece.h;
  const x = turn ? piece.x + Math.floor((piece.w - w) / 2) : cx - Math.floor((w - 1) / 2), y = turn ? piece.y + Math.floor((piece.h - h) / 2) : cy - Math.floor((h - 1) / 2);
  const why = whyNot(F, piece, x, y, w, h); if (why) return why;
  const room = roomOf(F, x, y);
  Object.assign(piece, { x, y, w, h, rot: turn ? ((piece.rot || 0) + 1) % 4 : piece.rot, room: room ? room.id : piece.room });
  return null;
}

/** Takes a piece out to sell it: returns it, or why not. */
export function sellPiece(F, piece) {
  if (!buildingPieceSellable(piece.type)) return 'fixed';
  F.props = F.props.filter((p) => p !== piece);
  return null;
}

/** The paint and floor chosen for each room, drawn as pieces that lie under everything else; a painted room hides the
 *  dado a member put up (the player's choice wins). */
export function decorRooms(pl) {
  for (const F of pl?.floors || []) { F.props = (F.props || []).filter((p) => !DRAWN.test(p.type));
    for (const r of F.rooms || []) { const w = r.x1 - r.x0 + 1, h = r.y1 - r.y0 + 1, at = { room: r.id, x: r.x0, y: r.y0, w, h, rot: 0, walk: 1 }, colour = paintColour(r);
      if (r.floor) F.props.unshift({ type: 'roomfloor', ...at, floor: r.floor, colour: colour ?? undefined, ...(r.floorTint ? { tint: r.floorTint } : {}) });
      if (colour != null) { F.props = F.props.filter((p) => !(p.type === 'flairpaint' && p.room === r.id)); F.props.push({ type: 'roompaint', ...at, colour, ...(r.wall ? { finish: r.wall } : {}), gaps: doorGaps(F, r), win: windowGaps(F, r, pl), full: 1 }); } } }
}
/** A room's wall colour as a number: the picked colour ("#rrggbb"), an old paint name, else its finish's own colour. */
export const paintColour = (r) => (/^#[0-9a-f]{6}$/i.test(r.paint || '') ? parseInt(r.paint.slice(1), 16) : BUILDING_PAINTS[r.paint] ? parseInt(BUILDING_PAINTS[r.paint].slice(1), 16) : r.wall ? FINISH_COLOUR[r.wall] ?? null : null);

/** A new piece put in the first spot of the room where it fits: the piece, or why not. */
/** A new piece of a catalogue type, not yet set down: a rug is walked over, a hanging stands on a wall. */
export const newPiece = (type, extra = {}) => ({ type, ...(type === 'flairrug' || type === 'hanging' ? { walk: type === 'flairrug' ? 1 : 0 } : {}), ...extra });

/** Where a w x h piece held over a cell would stand (its middle on the cell), and why it can't, or null when it can. The
 *  Sims-like build mode (owner 2027-01-02) shows this as a green or red ghost under the pointer. */
export function spotFor(F, piece, cx, cy, w, h) {
  const x = cx - Math.floor((w - 1) / 2), y = cy - Math.floor((h - 1) / 2);
  return { x, y, w, h, why: whyNot(F, piece, x, y, w, h) };
}

export function placeNew(F, room, type, extra = {}) {
  const c = buildingCataloguePiece(type); if (!c) return { why: 'fixed' };
  for (const [w, h, rot] of [[c.w, c.h, 0], [c.h, c.w, 1]]) for (let y = room.y1; y >= room.y0; y--) for (let x = room.x0; x <= room.x1; x++) {
    const piece = newPiece(type, { room: room.id, x, y, w, h, rot, ...extra });
    if (!whyNot(F, piece, x, y, w, h)) { F.props.push(piece); return { piece }; } }
  return { why: 'full' };
}

/** What a room still needs for the use it has (the player's, else what the plan made it), and a little light and seating
 *  for a room used for living. */
/** What a room is used for: the player's choice, else what the plan made it. */
export const roomUse = (room) => room.use || buildingRoomUseOf(room.t);

export function roomWants(F, room) {
  const use = room.use || buildingRoomUseOf(room.t), pieces = (F.props || []).filter((p) => p.room === room.id).map((p) => p.type);
  const needs = [...buildingRoomMissing(use, pieces)];
  if (use === 'living' || use === 'other') for (const n of ['seats', 'table']) if (!BUILDING_ROOM_NEEDS.dining.includes(n) || !pieces.some((t) => buildingPieceFor(n)?.type === t)) needs.push(n);
  if (use === 'bedroom' && !pieces.some((t) => /chest|coffer|cupboard|dresser|clothshelf/.test(t))) needs.push('storage');
  return [...new Set(needs)].map((n) => buildingPieceFor(n)?.type).filter(Boolean);
}

// ---------- step 5 (owner 2027-01-02, design: walls take building days): inner walls put up and taken down ----------
const plainRoom = (r) => r && !r.has && !r.open && !/passage|lobby|yard|stair/.test(r.t || '');
/** Where a room may be split in two: down the middle of its longer side, each half at least two cells. */
export function splitAt(r) {
  if (!plainRoom(r)) return null; const w = r.x1 - r.x0 + 1, h = r.y1 - r.y0 + 1;
  if (w >= h && w >= 4) return { axis: 'v', at: r.x0 + Math.floor(w / 2) };
  if (h >= 4) return { axis: 'h', at: r.y0 + Math.floor(h / 2) };
  return null;
}
/** The rooms a room may be joined with: plain rooms sharing a whole side with it. */
export function joinable(F, r) {
  if (!plainRoom(r)) return [];
  return (F.rooms || []).filter((o) => o !== r && plainRoom(o) && ((o.y0 === r.y0 && o.y1 === r.y1 && (o.x0 === r.x1 + 1 || o.x1 === r.x0 - 1)) || (o.x0 === r.x0 && o.x1 === r.x1 && (o.y0 === r.y1 + 1 || o.y1 === r.y0 - 1))));
}
/** Puts up or takes down a wall on a floor of the plan: { op: 'split', room, axis, at } gives the room's far half to a new
 *  room with a door between; { op: 'merge', a, b } makes the two one room and takes away the doors between them. Returns
 *  the floor changed, or null when the change no longer fits the plan. */
export function wallChange(F, ch) {
  if (ch.op === 'split') { const r = (F.rooms || []).find((q) => q.id === ch.room); if (!plainRoom(r)) return null;
    const v = ch.axis === 'v', lo = v ? r.x0 : r.y0, hi = v ? r.x1 : r.y1; if (!(ch.at > lo + 1 && ch.at <= hi - 1)) return null;
    const id = Math.max(...F.rooms.map((q) => q.id)) + 1, nr = { ...r, id, ...(v ? { x0: ch.at } : { y0: ch.at }), name: undefined, label: null, use: null, paint: null, floor: null };
    if (v) r.x1 = ch.at - 1; else r.y1 = ch.at - 1; F.rooms.push(nr);
    // the door between goes where nothing stands on either side of it, as near the middle as can be
    const span = v ? [r.y0, r.y1] : [r.x0, r.x1], mid = Math.floor((span[0] + span[1]) / 2), order = [];
    for (let d = 0; d <= span[1] - span[0]; d++) for (const s of d ? [mid - d, mid + d] : [mid]) if (s >= span[0] && s <= span[1]) order.push(s);
    const solid = (x, y) => (F.props || []).some((p) => !p.walk && x >= p.x && x < p.x + (p.w || 1) && y >= p.y && y < p.y + (p.h || 1));
    const s = order.find((s) => (v ? !solid(ch.at - 1, s) && !solid(ch.at, s) : !solid(s, ch.at - 1) && !solid(s, ch.at))) ?? mid;
    F.doors = [...(F.doors || []), v ? { e: `v,${ch.at},${s}`, x: ch.at, y: s, a: r.id, b: id } : { e: `h,${s},${ch.at}`, x: s, y: ch.at, a: r.id, b: id }];
    for (const d of F.doors) { const [k, a, b] = String(d.e ?? d).split(','), x = +a, y = +b; if (d.a === r.id || d.b === r.id) { const inNew = k === 'h' ? (y - 1 >= nr.y0 && y - 1 <= nr.y1 && x >= nr.x0 && x <= nr.x1) || (y >= nr.y0 && y <= nr.y1 && x >= nr.x0 && x <= nr.x1) : (x - 1 >= nr.x0 && x - 1 <= nr.x1 && y >= nr.y0 && y <= nr.y1) || (x >= nr.x0 && x <= nr.x1 && y >= nr.y0 && y <= nr.y1); if (inNew && !(d.a === r.id && d.b === id)) { if (d.a === r.id) d.a = id; else d.b = id; } } }
    return F; }
  if (ch.op === 'merge') { const a = (F.rooms || []).find((q) => q.id === ch.a), b = (F.rooms || []).find((q) => q.id === ch.b); if (!a || !b || !joinable(F, a).includes(b)) return null;
    Object.assign(a, { x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) });
    F.rooms = F.rooms.filter((q) => q !== b); F.doors = (F.doors || []).filter((d) => !((d.a === a.id && d.b === b.id) || (d.a === b.id && d.b === a.id))).map((d) => (d.a === b.id ? { ...d, a: a.id } : d.b === b.id ? { ...d, b: a.id } : d));
    return F; }
  return null;
}
/** Applies the walls built so far to a plan, then gives every piece the room it now stands in. */
export function applyWalls(pl, walls) {
  for (const ch of walls || []) { const F = pl?.floors?.find((q) => q.f === ch.f); if (F) wallChange(F, ch); }
  for (const F of pl?.floors || []) for (const p of F.props || []) { const r = roomOf(F, p.x, p.y); if (r) p.room = r.id; }
}
