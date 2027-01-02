// Build mode, step 2 (owner 2027-01-02, design "Build mode: placing furniture and designating rooms"): moving, turning
// and selling the pieces of a building the party owns. These are the checks on a floor of the plan; town-scene.js does
// the drawing, the clicks and the keys.
import { buildingPieceMovable, buildingPieceSellable } from '@marinara-engine/shared';

const cellsOf = (p) => { const out = []; for (let x = p.x; x < p.x + (p.w || 1); x++) for (let y = p.y; y < p.y + (p.h || 1); y++) out.push([x, y]); return out; };
const roomOf = (F, x, y) => (F.rooms || []).find((q) => x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1 && (!q.has || q.has(x, y))) || null;

/** The cells a door needs kept clear on both sides, and the stairs' cells. */
export function keptClear(F) {
  const out = new Set();
  for (const d of F.doors || []) { const [k, a, b] = String(d.e ?? d).split(','), x = +a, y = +b; if (Number.isNaN(x) || Number.isNaN(y)) continue; for (const c of k === 'h' ? [[x, y], [x, y - 1]] : [[x, y], [x - 1, y]]) out.add(c.join(',')); }
  for (const c of F.stair?.cells || F.stair?.need || []) if (Array.isArray(c)) out.add(c[0] + ',' + c[1]);
  return out;
}

/** The piece standing on a cell: a solid one before a rug or a painted wall. */
export function pieceAt(F, x, y) {
  const on = (F.props || []).filter((p) => x >= p.x && x < p.x + (p.w || 1) && y >= p.y && y < p.y + (p.h || 1));
  return on.find((p) => !p.walk) || on.find((p) => p.type !== 'flairpaint') || null;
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
export const snapshot = (pl) => pl.floors.map((F) => ({ f: F.f, props: (F.props || []).map((p) => JSON.parse(JSON.stringify(p))) }));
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
