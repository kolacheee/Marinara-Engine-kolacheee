#!/usr/bin/env python3
"""Set B: deterministic, integer-grid pixel textures; Pillow + numpy only.

Run with /home/kolache/art-tools/venv/bin/python -B path/to/cyber_textures.py
Use --check to rebuild in memory and verify the delivered PNGs without writing.
All output paths are fixed under ../cyber. No randomness, filtering, or AA.
"""

from __future__ import annotations

import argparse
import hashlib
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "codex" / "cyber"
REF = ROOT / "assets" / "m"

# Each physical material has 3–6 discrete tones. Composite faces reuse ramps.
METAL = ("#202630", "#333c46", "#475052", "#606661", "#828278")
GLASS = ("#171e29", "#2c3c49", "#435560")
WARM = ("#795440", "#c08c57", "#e4be7e")
CYAN = ("#284e5b", "#4e9eaa", "#b0d7c6")
TEAL = ("#263e44", "#365354", "#4e6b64", "#738879")
RUST = ("#49343c", "#704a42", "#94654b", "#b38b62")
PLUM = ("#343442", "#4f4652", "#70606a", "#94817e")
PATCH = ("#45494d", "#646861", "#8c8a77")
ASPHALT = ("#252b35", "#30353d", "#3b3e44", "#4c4d4e")
WATER = ("#1b2533", "#314958", "#729b9b")
ROOF = ("#343a43", "#42494e", "#505654", "#666a60")
HOLO_C = ("#163943", "#27727d", "#76c9c4")
HOLO_M = ("#432b4c", "#8b4e83", "#d788b3")
BLACK = "#000000"
NEON = {
    "pink": ("#50233f", "#f078b4", "#ffd1d8"),
    "cyan": ("#173e50", "#65cbd2", "#d5f1da"),
    "amber": ("#513229", "#eab15f", "#ffe1a0"),
    "green": ("#1d413c", "#7ecb88", "#daf1ad"),
    "violet": ("#30274e", "#b398e2", "#ead0ef"),
    "red": ("#502333", "#e66565", "#ffb99b"),
}

# filename suffix, dimensions, repeats, description
SPECS = {
    "facade_mega": ((64, 64), True, "Megablock, 100 windows / 25 lit, service vents and cables."),
    "facade_stack": ((64, 32), True, "Five rows of patched, corrugated container homes."),
    **{f"neon_{hue}": ((32, 16), False, f"{hue.title()} abstract tube glyphs; black-backed single sign.")
       for hue in NEON},
    "holo_ad_face": ((32, 48), False, "Cyan profile portrait with magenta hair and scanlines; single."),
    "holo_ad_bottle": ((32, 48), False, "Cyan product bottle, magenta label and scanlines; single."),
    "holo_ad_shoe": ((32, 48), False, "Cyan high-top shoe, magenta sole and scanlines; single."),
    "grate": ((32, 32), True, "Steel floor grating with open dark slots and bolted supports."),
    "asphalt_wet": ((64, 64), True, "Dark road, stepped puddles, restrained cyan / warm glints."),
    "roof_tech": ((64, 64), True, "Top-down membrane roof, AC fans, ducts, pipes and dish bases."),
}


def rgb(hex_color):
    return tuple(bytes.fromhex(hex_color[1:]))


def canvas(size, color):
    im = Image.new("RGB", size, color)
    return im, ImageDraw.Draw(im)


def line(d, points, color):
    d.line(points, fill=color, width=1)


def window(d, x, y, light=None):
    """3x2 pane, 1px sill; a whole storey remains only 6–7 texels."""
    d.rectangle((x, y, x + 2, y + 1), fill=GLASS[0])
    if light:
        line(d, [(x, y), (x + 2, y)], light[1])
        line(d, [(x, y + 1), (x + 2, y + 1)], light[2])
    else:
        d.point((x + 2, y), fill=GLASS[1])
    line(d, [(x, y + 2), (x + 2, y + 2)], METAL[3])


def facade_mega():
    im, d = canvas((64, 64), METAL[2])
    # Flat panel variation, never broad directional shading.
    for x, y, w, h in [(1, 1, 29, 11), (34, 20, 28, 12), (1, 39, 29, 12),
                        (34, 52, 28, 10), (18, 14, 11, 5)]:
        d.rectangle((x, y, x + w - 1, y + h - 1), fill=METAL[1])
    floors = [0, 6, 13, 19, 26, 32, 38, 45, 51, 58]
    columns = [3, 9, 15, 21, 27, 35, 41, 47, 53, 59]
    # An authored occupancy map avoids random speckle and a lit diagonal repeat.
    lit = {(0, 1), (0, 5), (0, 8), (1, 2), (1, 7), (2, 0), (2, 4), (2, 5),
           (3, 3), (3, 9), (4, 1), (4, 6), (4, 8), (5, 0), (5, 7),
           (6, 2), (6, 3), (6, 9), (7, 4), (7, 8), (8, 1), (8, 5),
           (8, 6), (9, 2), (9, 9)}
    for row, y in enumerate(floors):
        # Last row uses y=63 as the same joint as y=0. Across repeat it is a
        # two-pixel structural floor band; all other details stay within a floor.
        line(d, [(0, y), (63, y)], METAL[1])
        for col, x in enumerate(columns):
            light = (WARM if (row + col) % 3 else CYAN) if (row, col) in lit else None
            window(d, x, y + 2, light)
    line(d, [(0, 63), (63, 63)], METAL[1])
    # A narrow service chase has vents and kinked conduits, outside the panes.
    d.rectangle((31, 0, 33, 63), fill=METAL[1])
    line(d, [(32, 0), (32, 10), (33, 11), (33, 24), (32, 25),
             (32, 43), (31, 44), (31, 55), (32, 56), (32, 63)], METAL[0])
    for y in (16, 34, 47):
        for yy in (y, y + 2):
            line(d, [(31, yy), (33, yy)], METAL[4])
        d.point((32, y + 1), fill=METAL[0])
    for x, y in [(1, 10), (23, 24), (38, 37), (54, 50), (11, 56)]:
        line(d, [(x, y), (x + 2, y)], METAL[3])
    # Side edges share their structural material, without stretching artwork.
    for x in (0, 63):
        line(d, [(x, 0), (x, 63)], METAL[1])
    return im


def facade_stack():
    im, d = canvas((64, 32), METAL[1])
    rows = [(0, 5), (6, 12), (13, 18), (19, 25), (26, 31)]
    paints = [TEAL, RUST, PLUM, PATCH]
    for r, (top, bottom) in enumerate(rows):
        # Offset alternate rows by half a container; wrap complete homes.
        offset = 0 if r % 2 == 0 else -8
        for c in range(5):
            x = offset + c * 16
            if x >= 64:
                continue
            paint = paints[(r * 3 + c) % 4]
            d.rectangle((x + 1, top + 1, x + 14, bottom - 1), fill=paint[1])
            for rib in (2, 5, 8, 11, 14):
                line(d, [(x + rib, top + 1), (x + rib, bottom - 1)], paint[2])
            line(d, [(x, top), (x + 15, top)], METAL[1])
            line(d, [(x, bottom), (x + 15, bottom)], METAL[1])
            if (r + c) % 3 == 0:
                d.rectangle((x + 10, top + 2, x + 12, top + 3), fill=PATCH[1])
                d.point((x + 10, top + 2), fill=PATCH[2])
            light = None if (r * 2 + c) % 5 == 2 else CYAN if (r + c) % 4 == 0 else WARM
            window(d, x + 4, top + 2, light)
            if (r + c) % 2 == 0:
                d.point((x + 13, bottom - 1), fill=RUST[2])
                d.point((x + 12, bottom - 2), fill=RUST[1])
    # One common steel end-post is intentionally shared at the repeating joint.
    for x in (0, 63):
        line(d, [(x, 0), (x, 31)], METAL[1])
    # Wire occupies the gap between panels, not a second storey-height detail.
    line(d, [(0, 19), (15, 19), (16, 20), (30, 20), (31, 19), (63, 19)], METAL[0])
    for x in (0, 63):
        d.point((x, 19), fill=METAL[1])
    return im


# Each motif is a small invented symbol. No font, word, logo or brand is used.
# Paths are one-pixel strokes, with at least one black pixel between halos.
GLYPHS = [
    [[(0, 1), (4, 1), (4, 5), (0, 5), (0, 9)], [(2, 0), (2, 7)], [(3, 9), (5, 9)]],
    [[(2, 0), (5, 3), (2, 6), (0, 4), (0, 2), (2, 0)], [(2, 6), (2, 9)], [(0, 9), (4, 9)]],
    [[(0, 0), (0, 7), (4, 7), (4, 3), (2, 3)], [(2, 1), (5, 1)], [(2, 9), (5, 9)]],
    [[(0, 1), (3, 1), (3, 4), (0, 4), (0, 8), (4, 8)], [(5, 0), (5, 5)], [(2, 6), (5, 6)]],
    [[(0, 0), (2, 2), (4, 0)], [(2, 2), (2, 7)], [(0, 5), (4, 5)], [(0, 9), (4, 9)]],
    [[(0, 1), (5, 1), (5, 4), (2, 4), (2, 8), (0, 8)], [(0, 3), (0, 5)], [(4, 7), (4, 9)]],
    [[(2, 0), (4, 2), (4, 7), (2, 9), (0, 7), (0, 2), (2, 0)], [(2, 3), (2, 5)]],
    [[(0, 0), (4, 0), (4, 3)], [(0, 3), (2, 3), (2, 9)], [(0, 6), (5, 6)], [(5, 8), (5, 9)]],
    [[(0, 2), (2, 0), (4, 2), (2, 4), (0, 2)], [(0, 6), (4, 6), (4, 9)], [(0, 8), (1, 8)]],
]


def dilate(mask):
    """One Chebyshev pixel, no interpolated blur and no wrap across single signs."""
    padded = np.pad(mask, 1)
    h, w = mask.shape
    return np.logical_or.reduce([padded[dy:dy + h, dx:dx + w]
                                 for dy in range(3) for dx in range(3)])


def neon(hue, index):
    mask = Image.new("1", (32, 16))
    d = ImageDraw.Draw(mask)
    for slot, motif in enumerate((index, index + 3, index + 5)):
        for path in GLYPHS[motif % len(GLYPHS)]:
            d.line([(x + 3 + slot * 10, y + 3) for x, y in path], fill=1, width=1)
    tube = np.asarray(mask, dtype=bool)
    halo = dilate(tube) & ~tube
    a = np.zeros((16, 32, 3), dtype=np.uint8)
    a[halo] = rgb(NEON[hue][0])
    a[tube] = rgb(NEON[hue][1])
    # Tiny hot joints, never a white stripe broadening the tube.
    for y, x in np.argwhere(tube)[::23]:
        a[y, x] = rgb(NEON[hue][2])
    return Image.fromarray(a)


def holo_ad(kind):
    im, d = canvas((32, 48), BLACK)
    line(d, [(3, 8), (3, 4), (6, 1), (25, 1), (28, 4), (28, 10)], HOLO_C[1])
    line(d, [(3, 38), (3, 43), (6, 46), (25, 46), (28, 43), (28, 36)], HOLO_M[1])
    line(d, [(1, 13), (1, 24)], HOLO_C[0])
    line(d, [(30, 22), (30, 33)], HOLO_M[0])
    for x, y, w in [(6, 4, 5), (14, 4, 2), (23, 7, 3), (5, 41, 3), (10, 41, 5), (19, 43, 7)]:
        line(d, [(x, y), (x + w - 1, y)], HOLO_C[1] if y < 20 else HOLO_M[1])
    if kind == "face":
        d.polygon([(10, 10), (17, 9), (21, 12), (21, 17), (25, 21), (22, 22),
                   (23, 25), (21, 29), (18, 29), (18, 32), (25, 35), (26, 38),
                   (6, 38), (7, 35), (12, 32), (12, 28), (8, 24), (7, 17)], fill=HOLO_C[2])
        d.polygon([(8, 11), (12, 8), (17, 8), (21, 11), (20, 14), (15, 13),
                   (12, 16), (12, 22), (10, 25), (7, 22), (7, 15)], fill=HOLO_M[2])
        line(d, [(18, 18), (20, 18)], HOLO_C[0])
        line(d, [(21, 25), (22, 25)], HOLO_M[0])
        d.rectangle((13, 22, 14, 24), fill=HOLO_M[2])
        line(d, [(10, 35), (14, 37), (20, 34)], HOLO_C[0])
    elif kind == "bottle":
        d.rectangle((12, 9, 20, 12), fill=HOLO_M[2])
        d.rectangle((14, 13, 18, 15), fill=HOLO_C[2])
        d.polygon([(14, 15), (18, 15), (23, 20), (23, 34), (21, 36), (11, 36),
                   (9, 34), (9, 20)], fill=HOLO_C[2])
        d.rectangle((11, 22, 21, 30), fill=HOLO_M[2])
        line(d, [(16, 23), (19, 26), (16, 29), (13, 26), (16, 23)], HOLO_M[0])
        line(d, [(7, 16), (5, 18), (7, 20)], HOLO_C[1])
        line(d, [(25, 16), (27, 18), (25, 20)], HOLO_M[1])
        line(d, [(11, 39), (21, 39)], HOLO_C[1])
    else:
        # Orthographic side silhouette of a high-top product, no cast shadow.
        d.polygon([(6, 15), (13, 14), (14, 20), (18, 24), (24, 26), (27, 29),
                   (27, 32), (5, 32), (4, 29), (6, 24)], fill=HOLO_C[2])
        d.rectangle((5, 30, 27, 33), fill=HOLO_M[2])
        d.rectangle((7, 16, 11, 19), fill=HOLO_M[2])
        line(d, [(7, 21), (7, 27), (12, 27), (16, 29)], HOLO_C[0])
        for x, y in [(13, 21), (15, 23), (18, 25)]:
            line(d, [(x, y), (x + 2, y)], HOLO_C[0])
        line(d, [(9, 37), (20, 37), (22, 35)], HOLO_M[1])
        line(d, [(19, 11), (23, 11), (23, 15)], HOLO_C[1])
    # Only the silhouette receives scanlines; replace with a palette entry,
    # never blend or dither. Three fixed cyan tones + three fixed magenta tones.
    a = np.array(im)
    scan = np.indices(a.shape[:2])[0] % 3 == 0
    for ramp in (HOLO_C, HOLO_M):
        selected = np.all(a == rgb(ramp[2]), axis=2) & scan
        a[selected] = rgb(ramp[1])
    return Image.fromarray(a)


def grate():
    im, d = canvas((32, 32), METAL[2])
    for y in range(0, 32, 8):
        for x in range(0, 32, 8):
            for dx in (2, 5):
                d.rectangle((x + dx, y + 2, x + dx + 1, y + 5), fill=METAL[0])
                line(d, [(x + dx, y + 1), (x + dx + 1, y + 1)], METAL[3])
            d.point((x + 1, y + 6), fill=METAL[1])
    for x in (0, 15, 16, 31):
        line(d, [(x, 0), (x, 31)], METAL[3])
    for y in (0, 15, 16, 31):
        line(d, [(0, y), (31, y)], METAL[3])
    for x in (1, 17):
        for y in (1, 17):
            d.point((x, y), fill=METAL[4])
    return im


def asphalt_wet():
    im, d = canvas((64, 64), ASPHALT[1])
    # Authored aggregate chips, not stochastic noise / dither.
    for i, (x, y) in enumerate([(4, 6), (18, 4), (29, 9), (45, 5), (58, 12),
                                (8, 19), (21, 18), (35, 17), (52, 22), (5, 38),
                                (17, 34), (28, 39), (43, 33), (59, 39), (12, 47),
                                (23, 52), (37, 48), (54, 54), (8, 59), (39, 60)]):
        line(d, [(x, y), (x + (i % 3 == 0), y)], ASPHALT[2 if i % 4 else 0])
    line(d, [(20, 1), (20, 7), (18, 9), (18, 14)], ASPHALT[0])
    line(d, [(45, 44), (48, 47), (48, 54), (51, 57)], ASPHALT[0])
    pools = [
        [(8, 10), (16, 10), (16, 11), (22, 11), (22, 14), (19, 14),
         (19, 16), (9, 16), (9, 15), (5, 15), (5, 12), (8, 12)],
        [(37, 21), (46, 21), (46, 23), (49, 23), (49, 27), (44, 27),
         (44, 29), (33, 29), (33, 27), (30, 27), (30, 24), (37, 24)],
        [(17, 41), (27, 41), (27, 42), (31, 42), (31, 46), (26, 46),
         (26, 48), (18, 48), (18, 47), (14, 47), (14, 43), (17, 43)],
        [(43, 56), (54, 56), (54, 58), (58, 58), (58, 60), (51, 60),
         (51, 61), (42, 61), (42, 59), (39, 59), (39, 57), (43, 57)],
    ]
    for p in pools:
        d.polygon(p, fill=WATER[0])
    # A fifth pool crosses the repeat boundary, with identical edge pixels.
    for offset in (0, 64):
        p = [(x + offset, y) for x, y in [(-7, 29), (5, 29), (5, 31), (9, 31),
             (9, 34), (4, 34), (4, 35), (-5, 35), (-5, 34), (-9, 34), (-9, 31), (-7, 31)]]
        d.polygon(p, fill=WATER[0])
        line(d, [(offset - 4, 31), (offset + 3, 31)], WATER[1])
    for x, y, w in [(9, 12, 11), (10, 14, 6), (36, 25, 11), (34, 27, 7),
                     (18, 43, 11), (17, 45, 6), (43, 58, 10)]:
        line(d, [(x, y), (x + w - 1, y)], WATER[1])
    for x, y, w in [(12, 12, 2), (40, 25, 2), (20, 43, 3)]:
        line(d, [(x, y), (x + w - 1, y)], WATER[2])
    # Glints follow stepped water shapes, not a broad fake environment reflection.
    line(d, [(46, 58), (48, 58)], WARM[0])
    d.point((47, 58), fill=WARM[1])
    return im


def roof_tech():
    im, d = canvas((64, 64), ROOF[1])
    for box in [(2, 2, 29, 29), (34, 34, 61, 61)]:
        d.rectangle(box, fill=ROOF[2])
    for x in (0, 32, 63):
        line(d, [(x, 0), (x, 63)], ROOF[0])
    for y in (0, 32, 63):
        line(d, [(0, y), (63, y)], ROOF[0])
    # Pipes: a 1px bevel on each edge of a 3px conduit, no cast shadows.
    for x in (24, 25, 26):
        line(d, [(x, 0), (x, 19)], METAL[x - 23])
        line(d, [(x, 47), (x, 63)], METAL[x - 23])
    for y in (22, 23, 24):
        line(d, [(0, y), (17, y)], METAL[y - 21])
        line(d, [(51, y), (63, y)], METAL[y - 21])
    for x, y in [(24, 8), (24, 53), (7, 22), (57, 22)]:
        d.rectangle((x, y, x + 2, y + 2), outline=METAL[4])
    # Rectangular AC cabinets with round fan apertures and louvred ends.
    for x, y, vertical in [(5, 5, False), (37, 7, False), (6, 40, True), (42, 42, False)]:
        w, h = (10, 15) if vertical else (15, 10)
        d.rectangle((x, y, x + w - 1, y + h - 1), fill=METAL[2], outline=METAL[1])
        line(d, [(x + 1, y + 1), (x + w - 2, y + 1)], METAL[4])
        line(d, [(x + 1, y + 2), (x + 1, y + h - 2)], METAL[3])
        d.ellipse((x + 3, y + 3, x + 7, y + 7), fill=METAL[0])
        line(d, [(x + 3, y + 5), (x + 7, y + 5)], METAL[3])
        line(d, [(x + 5, y + 3), (x + 5, y + 7)], METAL[3])
        d.point((x + 5, y + 5), fill=METAL[4])
        for n in (10, 12):
            if vertical:
                line(d, [(x + 3, y + n), (x + 6, y + n)], METAL[0])
            else:
                line(d, [(x + n, y + 3), (x + n, y + 6)], METAL[0])
    # Short right-angle duct, with strictly 1px surface-edge accents.
    d.rectangle((36, 19, 40, 27), fill=METAL[2], outline=METAL[1])
    d.rectangle((40, 23, 48, 27), fill=METAL[2], outline=METAL[1])
    line(d, [(37, 20), (37, 25), (47, 25)], METAL[3])
    # Two circular mounting pads; the 3D model can supply an actual dish above.
    for x, y in [(46, 34), (21, 37)]:
        d.ellipse((x, y, x + 6, y + 6), fill=METAL[3], outline=METAL[1])
        d.rectangle((x + 2, y + 2, x + 4, y + 4), fill=METAL[2])
        d.point((x + 3, y + 3), fill=METAL[4])
    # Small access hatch and an authored membrane repair patch.
    d.rectangle((35, 54, 41, 60), fill=ROOF[0], outline=ROOF[3])
    line(d, [(37, 56), (39, 56)], METAL[3])
    d.rectangle((15, 23, 21, 28), fill=ROOF[0])
    line(d, [(16, 24), (20, 24)], ROOF[2])
    # Sparse authored scuffs keep the industrial finish related to the plaster
    # and corrugated reference materials without turning it into noise.
    for x, y in [(10, 19), (28, 12), (55, 10), (57, 28), (18, 36), (30, 55), (48, 57)]:
        line(d, [(x, y), (x + 1, y)], ROOF[0])
        d.point((x + 2, y + 1), fill=ROOF[3])
    d.point((18, 6), fill=METAL[1])
    line(d, [(18, 7), (19, 7)], RUST[1])
    d.point((54, 50), fill=RUST[2])
    return im


def build():
    return {
        "facade_mega": facade_mega(),
        "facade_stack": facade_stack(),
        **{f"neon_{hue}": neon(hue, i) for i, hue in enumerate(NEON)},
        **{f"holo_ad_{kind}": holo_ad(kind) for kind in ("face", "bottle", "shoe")},
        "grate": grate(), "asphalt_wet": asphalt_wet(), "roof_tech": roof_tech(),
    }


def color_set(im):
    return {tuple(c) for c in np.unique(np.asarray(im).reshape(-1, 3), axis=0)}


def validate(textures):
    assert textures.keys() == SPECS.keys(), "missing / extra texture"
    palettes = [METAL, GLASS, WARM, CYAN, TEAL, RUST, PLUM, PATCH,
                ASPHALT, WATER, ROOF, HOLO_C, HOLO_M, *NEON.values()]
    allowed = {rgb(c) for ramp in palettes for c in ramp} | {rgb(BLACK)}
    for name, im in textures.items():
        size, repeats, _ = SPECS[name]
        assert im.size == size and im.mode == "RGB", (name, "format")
        assert color_set(im) <= allowed, (name, "unplanned color / interpolation")
        a = np.asarray(im)
        if repeats:
            assert np.array_equal(a[:, 0], a[:, -1]), (name, "horizontal seam")
            assert np.array_equal(a[0], a[-1]), (name, "vertical seam")
        if name.startswith("neon_"):
            hue = name.removeprefix("neon_")
            halo_color, tube_color, hot_color = map(rgb, NEON[hue])
            tube = np.all(a == tube_color, axis=2) | np.all(a == hot_color, axis=2)
            halo = np.all(a == halo_color, axis=2)
            assert np.array_equal(halo, dilate(tube) & ~tube), (name, "halo width")
            assert not np.any(tube[:-1, :-1] & tube[1:, :-1] & tube[:-1, 1:] & tube[1:, 1:]), (name, "thick tube")
            assert not np.any(a[0]) and not np.any(a[-1]), (name, "clipped halo")
            assert not np.any(a[:, 0]) and not np.any(a[:, -1]), (name, "clipped halo")
    mega = np.asarray(textures["facade_mega"])
    lit = sum(np.count_nonzero(np.all(mega == rgb(ramp[2]), axis=2)) for ramp in (WARM, CYAN))
    assert lit == 25 * 3, "megablock must have 25 three-pixel illuminated panes"
    assert len({im.tobytes() for im in textures.values()}) == len(textures), "duplicate image"


def review_sheets(textures):
    """Presentation only: nearest-neighbour scaling and bitmap text."""
    font = ImageFont.load_default()

    def sheet(size, title):
        im, d = canvas(size, "#171c24")
        d.fontmode = "1"
        d.text((20, 14), title, fill="#e2d6bc", font=font)
        return im, d

    def item(im, d, src, xy, label, scale=8):
        x, y = xy
        d.text((x, y), label, fill="#c4c6bf", font=font)
        im.paste(src.resize((src.width * scale, src.height * scale), Image.Resampling.NEAREST), (x, y + 20))

    surfaces, d = sheet((1624, 900), "SET B / SURFACE REVIEW / 8x nearest-neighbour; reference crops are labelled")
    item(surfaces, d, textures["facade_mega"], (20, 44), "cyber_facade_mega | 64 x 64 | 25 / 100 lit")
    item(surfaces, d, textures["roof_tech"], (552, 44), "cyber_roof_tech | 64 x 64 | overhead")
    item(surfaces, d, textures["asphalt_wet"], (1084, 44), "cyber_asphalt_wet | 64 x 64")
    item(surfaces, d, textures["facade_stack"], (20, 598), "cyber_facade_stack | 64 x 32 | five storeys")
    item(surfaces, d, textures["grate"], (552, 598), "cyber_grate | 32 x 32")
    plaster = Image.open(REF / "plaster_cream.png").convert("RGB").crop((80, 52, 112, 84))
    terra = Image.open(REF / "roof_terra.png").convert("RGB").crop((0, 0, 32, 32))
    item(surfaces, d, plaster, (820, 598), "REF plaster_cream | 32px crop")
    item(surfaces, d, terra, (1088, 598), "REF roof_terra | 32px crop")
    corr = Image.open(REF / "corr_rust.png").convert("RGB")
    item(surfaces, d, corr, (1356, 598), "REF corr_rust | full")

    signs, d = sheet((848, 812), "SET B / SIGNS + HOLOGRAMS / 8x nearest-neighbour / all single, black-backed")
    for i, hue in enumerate(NEON):
        item(signs, d, textures[f"neon_{hue}"], (20 + (i % 3) * 276, 44 + (i // 3) * 168), f"cyber_neon_{hue} | 32 x 16")
    for i, kind in enumerate(("face", "bottle", "shoe")):
        item(signs, d, textures[f"holo_ad_{kind}"], (20 + i * 276, 390), f"cyber_holo_ad_{kind} | 32 x 48")

    tiled, d = sheet((1624, 1140), "SET B / REPEAT REVIEW / 4x nearest-neighbour / no gap at tile joins")
    for i, name in enumerate(("facade_mega", "roof_tech", "asphalt_wet", "facade_stack", "grate")):
        src = textures[name]
        nx, ny = (4, 4) if name == "grate" else (2, 4) if name == "facade_stack" else (2, 2)
        repeat = Image.fromarray(np.tile(np.asarray(src), (ny, nx, 1)))
        item(tiled, d, repeat, (20 + (i % 3) * 532, 44 + (i // 3) * 550), f"cyber_{name} | {nx} x {ny} repeats", 4)
    # The required reference pair appears together at native density, scaled 8x.
    item(tiled, d, Image.open(REF / "plaster_cream.png").convert("RGB").crop((64, 32, 128, 64)),
         (1084, 594), "REF plaster_cream | 64 x 32 crop | 8x", 8)
    item(tiled, d, Image.open(REF / "roof_terra.png").convert("RGB").crop((0, 0, 48, 24)),
         (1084, 890), "REF roof_terra | 48 x 24 crop | 8x", 8)
    return {"review_surfaces_x8": surfaces, "review_signs_x8": signs, "review_tiling": tiled}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify existing assets; write nothing")
    args = parser.parse_args()
    textures = build()
    validate(textures)
    outputs = textures | review_sheets(textures)
    if not args.check:
        OUT.mkdir(exist_ok=True)
    for name, im in outputs.items():
        path = OUT / f"cyber_{name}.png"
        if args.check:
            with Image.open(path) as actual:
                assert actual.mode == im.mode and actual.size == im.size, (name, "stored format")
                assert actual.tobytes() == im.tobytes(), (name, "stored pixels differ from generator")
        else:
            im.save(path, optimize=False, compress_level=9)
        digest = hashlib.sha256(path.read_bytes()).hexdigest()[:16]
        if name in SPECS:
            colors = len(color_set(im))
            repeat = "repeat XY" if SPECS[name][1] else "single"
            print(f"{path.name}: {im.width}x{im.height}, {colors} colors, {repeat}, {path.stat().st_size} B, sha256 {digest}")
    print(f"PASS: {len(textures)} textures; dimensions, palettes, seams, 1px neon halos, 25% megablock occupancy.")
    print(f"{'Verified' if args.check else 'Wrote'} {len(outputs)} PNGs, including three nearest-neighbour review sheets.")


if __name__ == "__main__":
    main()
