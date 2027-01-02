// Build mode, step 2 (owner 2027-01-02, design "Build mode: placing furniture and designating rooms"): moving, turning
// and selling the pieces of a building the party owns. These are the checks on a floor of the plan; town-scene.js does
// the drawing, the clicks and the keys.
import { buildingPieceMovable, buildingPieceSellable, BUILDING_PAINTS, BUILDING_ROOM_NEEDS, buildingRoomUseOf, buildingRoomMissing, buildingPieceFor, buildingCataloguePiece } from '@marinara-engine/shared';
import { doorGaps } from './room-flair.js';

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
    for (const r of F.rooms || []) { const w = r.x1 - r.x0 + 1, h = r.y1 - r.y0 + 1, at = { room: r.id, x: r.x0, y: r.y0, w, h, rot: 0, walk: 1 };
      if (r.floor) F.props.unshift({ type: 'roomfloor', ...at, floor: r.floor, colour: r.paint ? parseInt(BUILDING_PAINTS[r.paint].slice(1), 16) : undefined });
      if (r.paint && BUILDING_PAINTS[r.paint]) { F.props = F.props.filter((p) => !(p.type === 'flairpaint' && p.room === r.id)); F.props.push({ type: 'roompaint', ...at, colour: parseInt(BUILDING_PAINTS[r.paint].slice(1), 16), gaps: doorGaps(F, r) }); } } }
}

/** A new piece put in the first spot of the room where it fits: the piece, or why not. */
export function placeNew(F, room, type, extra = {}) {
  const c = buildingCataloguePiece(type); if (!c) return { why: 'fixed' };
  for (const [w, h, rot] of [[c.w, c.h, 0], [c.h, c.w, 1]]) for (let y = room.y1; y >= room.y0; y--) for (let x = room.x0; x <= room.x1; x++) {
    const piece = { type, room: room.id, x, y, w, h, rot, ...(type === 'flairrug' || type === 'hanging' ? { walk: type === 'flairrug' ? 1 : 0 } : {}), ...extra };
    if (!whyNot(F, piece, x, y, w, h)) { F.props.push(piece); return { piece }; } }
  return { why: 'full' };
}

/** What a room still needs for the use it has (the player's, else what the plan made it), and a little light and seating
 *  for a room used for living. */
export function roomWants(F, room) {
  const use = room.use || buildingRoomUseOf(room.t), pieces = (F.props || []).filter((p) => p.room === room.id).map((p) => p.type);
  const needs = [...buildingRoomMissing(use, pieces)];
  if (use === 'living' || use === 'other') for (const n of ['seats', 'table']) if (!BUILDING_ROOM_NEEDS.dining.includes(n) || !pieces.some((t) => buildingPieceFor(n)?.type === t)) needs.push(n);
  if (use === 'bedroom' && !pieces.some((t) => /chest|coffer|cupboard|dresser|clothshelf/.test(t))) needs.push('storage');
  return [...new Set(needs)].map((n) => buildingPieceFor(n)?.type).filter(Boolean);
}
