/** Where the middle of a cell lies in board space: on a square board, and on one of hexes in rows `rowHeight` apart. */
export function cellCenters(hexes, width, height, rowHeight) {
  const cx = (x) => x + 0.5 - width / 2;
  const cy = (y) => height / 2 - y - 0.5;
  return {
    cx,
    cy,
    hcx: (c) => (hexes ? c.x + (c.y & 1 ? 1 : 0.5) - width / 2 : cx(c.x)),
    hcy: (c) => (hexes ? height / 2 - (c.y + 2 / 3) * rowHeight : cy(c.y)),
  };
}
