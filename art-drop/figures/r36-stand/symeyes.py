"""Front view: make the two eyes a matched pair. The image tool's pixel pitch wanders, so after sampling one iris often
comes out a cell wider than the other. The better eye (wider iris) is mirrored to the other side about the midline of the
two eyes; the iris block itself is flipped back so pupil and glint stay on the same side in both eyes (same gaze)."""
import numpy as np
from scipy import ndimage as ndi
EYE = (10, 11)
def eye_boxes(cls):
    lab, n = ndi.label(cls == 11)
    if n < 2: return None
    sz = ndi.sum(cls == 11, lab, range(1, n+1)); order = np.argsort(sz)[::-1][:2]
    boxes = []
    for j in order:
        ys, xs = np.nonzero(lab == j+1); boxes.append([ys.min(), ys.max(), xs.min(), xs.max()])
    boxes.sort(key=lambda b: b[2])
    if abs(boxes[0][0]-boxes[1][0]) > 3 or boxes[1][2]-boxes[0][3] < 4: return None
    out = []
    for y0, y1, x0, x1 in boxes:
        # grow over the eye white and the pupil/lash pixels that belong to this eye
        m = np.zeros(cls.shape, bool); m[y0:y1+1, x0:x1+1] = True
        eyeish = np.isin(cls, EYE) | (cls == 9)
        for _ in range(3):
            g = ndi.binary_dilation(m, np.ones((3, 3))) & np.isin(cls, EYE)
            g[:y0-1] = False; g[y1+2:] = False
            m |= g
        ys, xs = np.nonzero(m)
        out.append(dict(iris=(y0, y1, x0, x1), box=(min(ys.min(), y0-1), max(ys.max(), y1+1), xs.min()-1, xs.max()+1)))
    return out
def clean(cls, tone):
    """eye band tidy-up before matching: hair-grey flecks inside an eye white are white; green that touches no eye white is
    not an iris (shadow beside the nose read as green) and becomes skin"""
    cls = cls.copy(); tone = tone.copy()
    ys = np.nonzero(cls == 11)[0]
    if not len(ys): return cls, tone
    y0, y1 = int(np.percentile(ys, 10))-2, int(np.percentile(ys, 90))+2
    band = np.zeros(cls.shape, bool); band[y0:y1+1] = True
    eyeish = np.isin(cls, EYE)
    lab, n = ndi.label((cls == 2) & band)
    for j in range(1, n+1):
        c = lab == j
        if c.sum() > 3: continue
        ring = ndi.binary_dilation(c, np.array([[0, 1, 0], [1, 1, 1], [0, 1, 0]])) & ~c
        if eyeish[ring].sum() >= 2: cls[c] = 10
    nearw = ndi.binary_dilation(cls == 10, np.ones((3, 3)), iterations=2)
    lab, n = ndi.label(cls == 11)
    skin_t = int(np.median(tone[cls == 1])) if (cls == 1).any() else 2
    for j in range(1, n+1):
        c = lab == j
        if not (c & nearw).any(): cls[c] = 1; tone[c] = max(1, skin_t-1)
    return cls, tone
def sym(cls, tone, report=None):
    cls, tone = clean(cls, tone)
    e = eye_boxes(cls)
    if e is None: return cls, tone, False
    L, R = e
    wl = L['iris'][3]-L['iris'][2]+1; wr = R['iris'][3]-R['iris'][2]+1
    al = int((cls[L['iris'][0]:L['iris'][1]+1, L['iris'][2]:L['iris'][3]+1] == 11).sum()); ar = int((cls[R['iris'][0]:R['iris'][1]+1, R['iris'][2]:R['iris'][3]+1] == 11).sum())
    src, dst = (L, R) if (wl, al) >= (wr, ar) else (R, L)
    # midline: halfway between the outer edges of the two eye boxes, on a half-cell
    mid2 = L['box'][2]+R['box'][3]          # = 2*mid
    y0 = min(L['box'][0], R['box'][0]); y1 = max(L['box'][1], R['box'][1])
    sx0, sx1 = src['box'][2], src['box'][3]
    cls = cls.copy(); tone = tone.copy()
    patch_c = cls[y0:y1+1, sx0:sx1+1].copy(); patch_t = tone[y0:y1+1, sx0:sx1+1].copy()
    # flip the iris block back inside the patch so the gaze matches after mirroring
    iy0, iy1, ix0, ix1 = src['iris']
    pc = patch_c[:, ::-1].copy(); pt = patch_t[:, ::-1].copy()
    w = sx1-sx0+1
    a, b = w-1-(ix1-sx0), w-1-(ix0-sx0)
    pc[iy0-y0:iy1-y0+1, a:b+1] = pc[iy0-y0:iy1-y0+1, a:b+1][:, ::-1]; pt[iy0-y0:iy1-y0+1, a:b+1] = pt[iy0-y0:iy1-y0+1, a:b+1][:, ::-1]
    dx0 = mid2-sx1; dx1 = mid2-sx0
    if dx0 < 0 or dx1 >= cls.shape[1]: return cls, tone, False
    # clear the old destination eye first (its box may be wider than the new one): eye pixels there become skin
    oy0, oy1, ox0, ox1 = dst['box']
    old = np.zeros(cls.shape, bool); old[oy0:oy1+1, ox0:ox1+1] = True
    old &= np.isin(cls, EYE)
    skin_t = int(np.median(tone[cls == 1])) if (cls == 1).any() else 2
    cls[old] = 1; tone[old] = skin_t
    keep = np.isin(pc, (1, 9, 10, 11))
    reg_c = cls[y0:y1+1, dx0:dx1+1]; reg_t = tone[y0:y1+1, dx0:dx1+1]
    ok = keep & np.isin(reg_c, (1, 9, 10, 11))      # never paint over hair
    reg_c[ok] = pc[ok]; reg_t[ok] = pt[ok]
    if report is not None: report.append((wl, wr, al, ar))
    return cls, tone, True
