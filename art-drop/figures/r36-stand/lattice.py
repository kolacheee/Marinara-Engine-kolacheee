"""Read a drawing on ITS OWN pixel grid. The image tool draws pixel art whose 'pixels' are about 9.94 px (heads) or
7.94 px (bodies) wide and wander a little; sampling them with fixed 5 or 4 px blocks cuts every drawn pixel unevenly
(slivers, outlines of mixed width). Here the grid lines are fitted to the drawing's own colour edges, then each drawn
pixel is read exactly once from its interior."""
import numpy as np
def fit_lines(E, p):
    """E: edge strength per position. -> sorted line positions with steps p-1, p or p+1 that collect the most edge"""
    n = len(E); p = int(round(p)); pen = .08*float(E.mean()+1e-9)
    best = np.full(n, -1e18); prev = np.full(n, -1, int)
    best[:p+1] = E[:p+1]
    for x in range(1, n):
        for st in (p-1, p, p+1):
            q = x-st
            if q < 0 or best[q] < -1e17: continue
            v = best[q]+E[x]-(pen if st != p else 0)
            if v > best[x]: best[x] = v; prev[x] = q
    x = n-p-1+int(np.argmax(best[n-p-1:])); lines = []
    while x >= 0: lines.append(x); x = prev[x]
    return np.array(lines[::-1])
def sample(img, bg, x0, y0, w, h, p, anchor, out_shape, out_anchor):
    """img region (x0,y0,w,h) with drawn-pixel pitch p. anchor = image px (x,y) that must land on out_anchor (col,row)
    of the result. -> (rgb (H,W,3) int, filled (H,W) bool)"""
    reg = img[y0:y0+h, x0:x0+w]
    dx = (np.abs(np.diff(reg, axis=1)).sum(2) > 45).sum(0).astype(float); dy = (np.abs(np.diff(reg, axis=0)).sum(2) > 45).sum(1).astype(float)
    lx = fit_lines(np.concatenate([[0], dx]), p); ly = fit_lines(np.concatenate([[0], dy]), p)
    # a sheet drawn at another pixel size (or with too few edges) would change scale: fall back to the plain grid
    if abs(len(lx)-1-w/p) > max(2, .03*w/p): lx = np.arange(0, w+1, int(round(p)))
    if abs(len(ly)-1-h/p) > max(2, .03*h/p): ly = np.arange(0, h+1, int(round(p)))
    nx, ny = len(lx)-1, len(ly)-1
    nat = np.zeros((ny, nx, 3), int); fl = np.zeros((ny, nx), bool)
    for j in range(ny):
        for i in range(nx):
            a, b, c, d = ly[j], ly[j+1], lx[i], lx[i+1]
            m = max(1, (b-a)//4); k = max(1, (d-c)//4)
            cell = reg[a+m:b-m, c+k:d-k].reshape(-1, 3)
            f = ~bg(cell)
            # edge pixels blended with the magenta backdrop are backdrop too (they came out as orange specks)
            f &= ~((cell[:, 0] > cell[:, 1]*1.35) & (cell[:, 2] > cell[:, 1]*1.35) & (cell[:, 0]+cell[:, 2] > 200) & (cell[:, 2] > cell[:, 0]*.6) & (cell[:, 0] > cell[:, 2]*.6))   # magenta keeps R ~ B; purple-shaded red cloth does not
            if f.mean() >= .5: nat[j, i] = np.median(cell[f], 0); fl[j, i] = True
    ai = int(np.searchsorted(lx, anchor[0]-x0, 'right')-1); aj = int(np.searchsorted(ly, anchor[1]-y0, 'right')-1)
    H, W = out_shape; out = np.zeros((H, W, 3), int); of = np.zeros((H, W), bool)
    for r in range(H):
        j = aj+r-out_anchor[1]
        if not 0 <= j < ny: continue
        for cc in range(W):
            i = ai+cc-out_anchor[0]
            if 0 <= i < nx: out[r, cc] = nat[j, i]; of[r, cc] = fl[j, i]
    return out, of, (lx, ly)
