#!/usr/bin/env python3
"""Set B: deterministic, integer-grid pixel textures; Pillow + numpy only.

Run with /home/kolache/art-tools/venv/bin/python -B path/to/cyber_textures.py
Use --check to rebuild in memory and verify the delivered PNGs without writing.
All output paths are fixed under ../cyber. Native maps have no randomness,
filtering, or AA; only the engine review adds a simulated bloom blur.
"""

from __future__ import annotations

import argparse
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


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
ASPHALT = ("#2a3039", "#30353d", "#3b3e44", "#4c4d4e")
WATER = ("#242e39", "#394e59", "#80a09d")
ROOF = ("#363e47", "#444c50", "#4e5556", "#63685f")
CONCRETE = ("#343d46", "#41494e", "#4c5353", "#5e625c", "#74796d")
FLOORS = (0, 6, 13, 19, 26)
COLUMNS = (3, 9, 15, 21, 27, 35, 41, 47, 53, 59)
# Off-row contour, sparse scanline, outline, isolated highlight. The !n engine
# path uses the same RGB map as emission at 2.4. Checked in engine (cyberpunk-21,
# night): a 105 ceiling read too dim, so the ramps are the 105-capped ones x2.4;
# the art is sparse 1-texel lines, so the brightest only just reaches bloom.
HOLO_C = ("#113e48", "#1d7382", "#30c0c0", "#52fcfc")
HOLO_M = ("#48133a", "#82266a", "#c03aa3", "#fc4dd3")
BLACK = "#000000"
NEON = {
    "pink": ("#50233f", "#f078b4", "#ffd1d8"),
    "cyan": ("#173e50", "#65cbd2", "#d5f1da"),
    "amber": ("#513229", "#eab15f", "#ffe1a0"),
    "green": ("#1d413c", "#7ecb88", "#daf1ad"),
    "violet": ("#30274e", "#b398e2", "#ead0ef"),
    "red": ("#502333", "#e66565", "#ffb99b"),
}

MATERIALS = {
    "metal": METAL, "glass": GLASS, "warm_light": WARM, "cyan_light": CYAN,
    "teal_paint": TEAL, "rust": RUST, "plum_paint": PLUM, "patch": PATCH,
    "asphalt": ASPHALT, "water": WATER, "roof": ROOF, "concrete": CONCRETE,
    "holo_cyan": HOLO_C, "holo_magenta": HOLO_M,
    **{f"neon_{hue}": ramp for hue, ramp in NEON.items()},
}

# Plain delivery stem, dimensions, repeats, description
SPECS = {
    "facade_mega": ((64, 64), True, "Megablock, 100 windows / 25 lit, service vents and cables."),
    "facade_stack": ((64, 32), True, "Five rows of patched, corrugated container homes."),
    **{f"neon_{hue}": ((32, 16), False, f"{hue.title()} abstract tube glyphs; black-backed single sign.")
       for hue in NEON},
    "holo_ad_face": ((32, 48), False, "Cyan profile outline, magenta hair, sparse scanlines; emission-safe single."),
    "holo_ad_bottle": ((32, 48), False, "Cyan bottle outline, magenta label, sparse scanlines; emission-safe single."),
    "holo_ad_shoe": ((32, 48), False, "Cyan high-top outline, magenta sole, sparse scanlines; emission-safe single."),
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


def window(d, x, y, light=None, sill=METAL[2]):
    """3x2 pane, 1px sill; a whole storey remains only 6–7 texels."""
    d.rectangle((x, y, x + 2, y + 1), fill=GLASS[0])
    if light:
        line(d, [(x, y), (x + 2, y)], light[1])
        line(d, [(x, y + 1), (x + 2, y + 1)], light[2])
    else:
        d.point((x + 2, y), fill=GLASS[1])
    line(d, [(x, y + 2), (x + 2, y + 2)], sill)


def facade_mega():
    im, d = canvas((64, 64), CONCRETE[2])
    # Subtle, stepped repairs in the wall strips; no giant checkerboard panels.
    for x, y, w in [(5, 1, 5), (18, 12, 8), (38, 7, 5), (51, 18, 9),
                    (12, 31, 7), (40, 25, 6), (3, 44, 9), (50, 50, 5),
                    (21, 57, 8), (35, 38, 5), (7, 24, 4), (55, 62, 4)]:
        line(d, [(x, y), (x + w, y)], CONCRETE[1])
        line(d, [(x + 2, y - 1), (x + w - 1, y - 1)], CONCRETE[1])
    floors = [offset + y for offset in (0, 32) for y in FLOORS]
    columns = COLUMNS
    # An authored occupancy map avoids random speckle and a lit diagonal repeat.
    lit = {(0, 1), (0, 5), (0, 8), (1, 2), (1, 7), (2, 0), (2, 4), (2, 5),
           (3, 3), (3, 9), (4, 1), (4, 6), (4, 8), (5, 0), (5, 7),
           (6, 2), (6, 3), (6, 9), (7, 4), (7, 8), (8, 1), (8, 5),
           (8, 6), (9, 2), (9, 9)}
    for row, y in enumerate(floors):
        # Last row uses y=63 as the same joint as y=0. Across repeat it is a
        # two-pixel structural floor band; all other details stay within a floor.
        line(d, [(0, y), (63, y)], CONCRETE[1])
        for col, x in enumerate(columns):
            light = (WARM if (row + col) % 3 else CYAN) if (row, col) in lit else None
            window(d, x, y + 2, light, CONCRETE[3])
    line(d, [(0, 63), (63, 63)], CONCRETE[1])
    # A narrow service chase has vents and kinked conduits, outside the panes.
    d.rectangle((31, 0, 33, 63), fill=METAL[1])
    line(d, [(32, 0), (32, 10), (33, 11), (33, 24), (32, 25),
             (32, 43), (31, 44), (31, 55), (32, 56), (32, 63)], METAL[0])
    for y in (16, 34, 47):
        for yy in (y, y + 2):
            line(d, [(31, yy), (33, yy)], METAL[4])
        d.point((32, y + 1), fill=METAL[0])
    for x, y in [(1, 10), (23, 24), (38, 37), (54, 50), (11, 56)]:
        line(d, [(x, y), (x + 2, y)], CONCRETE[3])
    # Keep a continuous wall at the lateral join, instead of a thick picture frame.
    for x in (0, 63):
        for y in range(64):
            d.point((x, y), fill=CONCRETE[1] if y in floors + [63] else CONCRETE[2])
    return im


def facade_stack():
    im, d = canvas((64, 32), METAL[1])
    rows = list(zip(FLOORS, (*FLOORS[1:], 32)))
    paints = [TEAL, RUST, PLUM, PATCH]
    # Authored rows remove the previous repeating colour diagonal; the fifth
    # home on offset rows is the wrapped first home, including its occupancy.
    paint_rows = [(0, 1, 1, 2), (3, 0, 2, 0), (1, 3, 0, 3), (0, 2, 1, 1), (2, 0, 3, 0)]
    occupied = {(0, 0), (0, 2), (1, 1), (1, 2), (2, 0), (2, 3), (3, 1), (3, 3), (4, 0), (4, 2)}
    repairs = {(0, 1), (1, 0), (2, 2), (3, 3), (4, 1)}
    for r, (top, end) in enumerate(rows):
        offset = 0 if r % 2 == 0 else -8
        for c in range(5 if offset else 4):
            home = c % 4
            x = offset + c * 16
            paint = paints[paint_rows[r][home]]
            d.rectangle((x + 1, top + 1, x + 14, end - 2), fill=paint[1])
            for rib in (2, 8, 11, 14):
                line(d, [(x + rib, top + 1), (x + rib, end - 2)], paint[0])
            # Short chipped rib highlights avoid barcode stripes.
            for rib in (2, 11):
                d.point((x + rib, top + 1), fill=paint[2])
            if (r, home) in repairs:
                d.rectangle((x + 9, top + 2, x + 13, end - 2), fill=PATCH[1])
                line(d, [(x + 9, top + 2), (x + 12, top + 2)], PATCH[2])
                d.point((x + 13, end - 2), fill=METAL[1])
            light = (CYAN if (r + home) % 3 == 0 else WARM) if (r, home) in occupied else None
            window(d, x + 4, top + 2, light)
            if (r + home) % 3 == 0:
                line(d, [(x + 10, end - 2), (x + 12, end - 2)], RUST[1])
    for x in (0, 63):
        line(d, [(x, 0), (x, 31)], METAL[1])
    # A thin sagging cable belongs to one service gap, not every container.
    line(d, [(1, 19), (15, 19), (16, 20), (30, 20), (31, 19), (62, 19)], METAL[0])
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
        # A readable nose/lip/chin contour and open neck, never a filled bust.
        line(d, [(21, 15), (21, 17), (25, 21), (22, 22),
                 (22, 24), (23, 25), (21, 28), (18, 28), (18, 32),
                 (25, 35), (26, 38), (6, 38), (7, 35), (12, 32),
                 (12, 28), (8, 24)], HOLO_C[2])
        line(d, [(8, 24), (7, 20), (7, 14), (9, 10), (12, 8), (17, 8),
                 (21, 11), (20, 14), (15, 14), (12, 17), (12, 22),
                 (10, 24)], HOLO_M[2])
        for x, y, end in [(10, 12, 17), (8, 16, 10), (8, 20, 10)]:
            line(d, [(x, y), (end, y)], HOLO_M[1])
        for x, y, end in [(14, 24, 19), (14, 32, 16), (10, 36, 22)]:
            line(d, [(x, y), (end, y)], HOLO_C[1])
        line(d, [(18, 18), (20, 18)], HOLO_C[3])
        line(d, [(21, 24), (22, 24)], HOLO_M[2])
        line(d, [(14, 20), (14, 22)], HOLO_M[2])
        d.point((24, 20), fill=HOLO_C[3])
        d.point((12, 8), fill=HOLO_M[3])
    elif kind == "bottle":
        d.rectangle((12, 8, 20, 12), outline=HOLO_M[2], width=1)
        line(d, [(14, 13), (14, 15), (9, 20), (9, 34), (11, 36),
                 (21, 36), (23, 34), (23, 20), (18, 15), (18, 13)], HOLO_C[2])
        for y in (20, 32):
            line(d, [(12, y), (20, y)], HOLO_C[1])
        # Label rails and an empty diamond keep the bottle's center black.
        for y in (22, 30):
            line(d, [(12, y), (20, y)], HOLO_M[1])
        line(d, [(16, 24), (18, 26), (16, 28), (14, 26), (16, 24)], HOLO_M[2])
        line(d, [(14, 10), (18, 10)], HOLO_M[1])
        d.point((12, 8), fill=HOLO_M[3])
        d.point((10, 34), fill=HOLO_C[3])
        d.point((22, 20), fill=HOLO_C[3])
        line(d, [(7, 16), (5, 18), (7, 20)], HOLO_C[1])
        line(d, [(25, 16), (27, 18), (25, 20)], HOLO_M[1])
        line(d, [(11, 39), (21, 39)], HOLO_C[1])
    else:
        # Orthographic high-top with empty ankle, tongue, laces and sole rails.
        line(d, [(5, 30), (4, 28), (6, 24), (6, 14), (13, 14),
                 (14, 20), (18, 24), (24, 26), (27, 29), (27, 30)], HOLO_C[2])
        line(d, [(5, 30), (27, 30), (27, 34), (5, 34), (5, 30)], HOLO_M[2])
        line(d, [(8, 16), (11, 16), (11, 18), (8, 18)], HOLO_M[1])
        line(d, [(8, 22), (8, 26), (12, 26), (14, 28)], HOLO_C[1])
        for x, y in [(12, 20), (14, 22), (17, 24)]:
            line(d, [(x - 1, y), (x + 1, y)], HOLO_M[2])
        line(d, [(17, 28), (24, 28)], HOLO_C[1])
        for x in (8, 13, 18, 23):
            line(d, [(x, 32), (x + 1, 32)], HOLO_M[1])
        d.point((6, 14), fill=HOLO_C[3])
        d.point((24, 26), fill=HOLO_C[3])
        d.point((27, 30), fill=HOLO_M[3])
        line(d, [(9, 37), (20, 37), (22, 35)], HOLO_M[1])
        line(d, [(19, 11), (23, 11), (23, 15)], HOLO_C[1])
    # Alternate rows retain only a dark contour. Empty interior stays black;
    # sparse authored horizontal strokes provide the sole interior "fill".
    a = np.array(im)
    off_row = np.indices(a.shape[:2])[0] % 2 == 1
    for ramp in (HOLO_C, HOLO_M):
        selected = np.any([np.all(a == rgb(c), axis=2) for c in ramp[1:]], axis=0)
        a[selected & off_row] = rgb(ramp[0])
    return Image.fromarray(a)


def grate():
    im, d = canvas((32, 32), METAL[2])
    # Close-set 1px slots, small enough to read as floor mesh instead of windows.
    for y in range(2, 32, 8):
        for x in range(2, 31, 3):
            line(d, [(x, y), (x, y + 4)], METAL[0])
            line(d, [(x + 1, y), (x + 1, y + 3)], METAL[3])
    for y in (0, 15, 16, 31):
        line(d, [(0, y), (31, y)], METAL[2])
    for x in (0, 31):
        line(d, [(x, 0), (x, 31)], METAL[2])
    # Discrete fixings and a few worn bars, not a bright regular support grid.
    for x, y in ((1, 1), (29, 1), (1, 17), (29, 17)):
        d.point((x, y), fill=METAL[4])
    for x, y in ((8, 4), (20, 12), (5, 22), (26, 28)):
        line(d, [(x + 1, y), (x + 1, y + 1)], METAL[2])
    return im


def asphalt_wet():
    im, d = canvas((64, 64), ASPHALT[1])
    # Broad, low-contrast repair footprints; irregular edges are authored.
    patches = [([(3, 3), (14, 3), (14, 5), (23, 5), (23, 11), (19, 11),
                 (19, 13), (7, 13), (7, 10), (3, 10)], ASPHALT[0]),
               ([(40, 36), (49, 36), (49, 39), (56, 39), (56, 48), (52, 48),
                 (52, 51), (42, 51), (42, 46), (39, 46), (39, 40)], ASPHALT[0])]
    for shape, color in patches:
        d.polygon(shape, fill=color)
    for x, y, w in [(5, 18, 3), (28, 7, 2), (42, 4, 3), (56, 16, 2), (22, 32, 4),
                    (8, 43, 2), (33, 54, 4), (55, 56, 3), (16, 59, 2), (49, 28, 2),
                    (31, 19, 3), (11, 34, 2), (37, 45, 2)]:
        line(d, [(x, y), (x + w - 1, y)], ASPHALT[2])
    # Pools vary in extent and contour, and two continue across repeat edges.
    # Every contour has only three water tones, with sparse short glints.
    pools = [
        ([(7, 9), (15, 9), (15, 11), (24, 11), (24, 14), (21, 14), (21, 17),
          (11, 17), (11, 15), (5, 15), (5, 12), (7, 12)], [(9, 12, 9), (14, 15, 5)], [(12, 12, 2)]),
        ([(37, 22), (44, 22), (44, 23), (49, 23), (49, 25), (45, 25), (45, 27),
          (33, 27), (33, 26), (29, 26), (29, 24), (37, 24)], [(35, 24, 10)], []),
        ([(18, 38), (23, 38), (23, 40), (26, 40), (26, 45), (24, 45), (24, 49),
          (20, 49), (20, 51), (16, 51), (16, 47), (14, 47), (14, 41), (18, 41)],
         [(18, 42, 5), (16, 46, 6), (20, 48, 3)], [(19, 42, 2)]),
        ([(39, 54), (48, 54), (48, 55), (57, 55), (57, 58), (53, 58), (53, 59),
          (41, 59), (41, 58), (36, 58), (36, 56), (39, 56)], [(41, 56, 11)], []),
    ]
    for shape, bands, glints in pools:
        d.polygon(shape, fill=WATER[0])
        for marks, color in ((bands, WATER[1]), (glints, WATER[2])):
            for x, y, w in marks:
                line(d, [(x, y), (x + w - 1, y)], color)
    for ox in (0, 64):
        d.polygon([(x + ox, y) for x, y in [(-8, 28), (3, 28), (3, 30), (8, 30),
                  (8, 33), (5, 33), (5, 36), (-4, 36), (-4, 34), (-10, 34), (-10, 30), (-8, 30)]], fill=WATER[0])
        line(d, [(ox - 5, 31), (ox + 2, 31)], WATER[1])
    for oy in (0, 64):
        d.polygon([(x, y + oy) for x, y in [(30, -4), (36, -4), (36, -2), (39, -2),
                  (39, 3), (36, 3), (36, 5), (28, 5), (28, 2), (26, 2), (26, -2), (30, -2)]], fill=WATER[0])
        line(d, [(29, oy + 2), (34, oy + 2)], WATER[1])
    line(d, [(44, 56), (46, 56)], WARM[0])
    d.point((45, 56), fill=WARM[1])
    # Low-contrast, short fractures avoid a repeating long dark lightning bolt.
    line(d, [(40, 40), (40, 43), (42, 45), (42, 47)], WATER[0])
    line(d, [(6, 6), (9, 6), (11, 8)], WATER[0])
    return im


def roof_tech():
    im, d = canvas((64, 64), ROOF[1])
    # Unequal membrane runs, with offset seams instead of four framed squares.
    for y in (16, 48):
        line(d, [(0, y), (63, y)], ROOF[0])
    line(d, [(32, 0), (32, 16)], ROOF[0])
    line(d, [(32, 48), (32, 63)], ROOF[0])
    line(d, [(19, 17), (19, 47)], ROOF[0])
    for shape in [([(3, 29), (13, 29), (13, 32), (16, 32), (16, 36), (5, 36), (5, 34), (3, 34)]),
                  ([(45, 54), (58, 54), (58, 58), (55, 58), (55, 60), (43, 60), (43, 57), (45, 57)]),
                  ([(36, 3), (43, 3), (43, 5), (46, 5), (46, 11), (36, 11)])]:
        d.polygon(shape, fill=ROOF[2])
    # Pipes remain orthographic, with only 1px bevels and no cast shadows.
    for x in (24, 25, 26):
        line(d, [(x, 0), (x, 19)], METAL[x - 23])
        line(d, [(x, 47), (x, 63)], METAL[x - 23])
    for y in (22, 23, 24):
        line(d, [(0, y), (17, y)], METAL[y - 21])
        line(d, [(51, y), (63, y)], METAL[y - 21])
    for x, y in [(24, 8), (24, 53), (7, 22), (57, 22)]:
        d.rectangle((x, y, x + 2, y + 2), outline=METAL[3])
    # Three smaller AC cabinets: one texel still equals 1/24 world unit.
    for x, y, w, h in [(5, 5, 12, 9), (40, 35, 11, 9), (7, 45, 9, 12)]:
        d.rectangle((x, y, x + w - 1, y + h - 1), fill=METAL[2], outline=METAL[1])
        line(d, [(x + 1, y + 1), (x + w - 2, y + 1)], METAL[3])
        line(d, [(x + 1, y + 2), (x + 1, y + h - 2)], METAL[3])
        d.ellipse((x + 2, y + 2, x + 6, y + 6), fill=METAL[0])
        line(d, [(x + 2, y + 4), (x + 6, y + 4)], METAL[3])
        line(d, [(x + 4, y + 2), (x + 4, y + 6)], METAL[3])
        d.point((x + 4, y + 4), fill=METAL[4])
        for n in (8, 10):
            if h > w:
                line(d, [(x + 2, y + n), (x + 5, y + n)], METAL[0])
            elif n < w - 1:
                line(d, [(x + n, y + 2), (x + n, y + 5)], METAL[0])
    # Small bank of slotted vents, a narrow duct and a service hatch.
    d.rectangle((45, 7, 56, 13), fill=METAL[1])
    for x in (47, 50, 53):
        line(d, [(x, 8), (x, 11)], METAL[0])
        line(d, [(x + 1, 8), (x + 1, 11)], METAL[3])
    d.rectangle((36, 18, 39, 27), fill=METAL[1])
    d.rectangle((39, 24, 48, 27), fill=METAL[1])
    line(d, [(37, 19), (37, 25), (47, 25)], METAL[3])
    for x, y in [(51, 45), (24, 33)]:
        d.ellipse((x, y, x + 6, y + 6), fill=METAL[2], outline=METAL[1])
        d.rectangle((x + 2, y + 2, x + 4, y + 4), fill=METAL[3])
        d.point((x + 3, y + 3), fill=METAL[4])
    d.rectangle((35, 53, 40, 59), fill=ROOF[0])
    line(d, [(36, 54), (39, 54)], ROOF[3])
    d.point((38, 57), fill=METAL[3])
    # Compact wear clusters and repairs use the same short ramps as the houses.
    for x, y in [(10, 19), (28, 12), (57, 28), (5, 38), (30, 55), (48, 57), (36, 31)]:
        line(d, [(x, y), (x + 2, y)], ROOF[0])
        d.point((x + 1, y + 1), fill=ROOF[2])
    line(d, [(14, 11), (15, 11)], RUST[1])
    d.point((49, 41), fill=RUST[2])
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
    for name, ramp in MATERIALS.items():
        assert 3 <= len(ramp) <= 6, (name, "material must have 3-6 tones")
    palettes = {
        "facade_mega": (CONCRETE, METAL, GLASS, WARM, CYAN),
        "facade_stack": (METAL, GLASS, WARM, CYAN, TEAL, RUST, PLUM, PATCH),
        "grate": (METAL,), "asphalt_wet": (ASPHALT, WATER, WARM),
        "roof_tech": (ROOF, METAL, RUST),
        **{f"neon_{hue}": (ramp,) for hue, ramp in NEON.items()},
        **{f"holo_ad_{kind}": (HOLO_C, HOLO_M) for kind in ("face", "bottle", "shoe")},
    }
    for name, im in textures.items():
        size, repeats, _ = SPECS[name]
        assert im.size == size and im.mode == "RGB", (name, "format")
        allowed = {rgb(c) for ramp in palettes[name] for c in ramp}
        if not repeats:
            allowed.add(rgb(BLACK))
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
        if name.startswith("holo_ad_"):
            peak = a.max(axis=2)
            lit = peak > 0
            assert peak.max() <= 252, (name, "emission ceiling")
            assert peak[1::2].max() <= 72, (name, "missing alternate dark rows")
            assert lit.mean() < .25, (name, "dense hologram fill")
            assert not np.any(lit[:-1, :-1] & lit[1:, :-1] & lit[:-1, 1:] & lit[1:, 1:]), (name, "solid 2x2 hologram block")
            assert np.count_nonzero((peak >= 96) & (peak <= 192)) > lit.sum() / 2, (name, "midrange emission")
            assert np.count_nonzero(peak > 192) <= 6, (name, "too many hot highlights")
            assert not np.any(a[0]) and not np.any(a[-1]), (name, "black margin")
            assert not np.any(a[:, 0]) and not np.any(a[:, -1]), (name, "black margin")
    mega = np.asarray(textures["facade_mega"])
    # Verify actual 3x2 panes, not just a count of bright pixels anywhere.
    dark = np.full((2, 3, 3), rgb(GLASS[0]), dtype=np.uint8)
    dark[0, 2] = rgb(GLASS[1])
    illuminated = [np.array([[rgb(ramp[1])] * 3, [rgb(ramp[2])] * 3], dtype=np.uint8)
                   for ramp in (WARM, CYAN)]
    heights = np.diff((*FLOORS, 32))
    assert set(heights) == {6, 7}, "storey heights must be 6-7 texels"
    lit = 0
    for y in [offset + floor for offset in (0, 32) for floor in FLOORS]:
        for x in COLUMNS:
            pane = mega[y + 2:y + 4, x:x + 3]
            is_lit = any(np.array_equal(pane, expected) for expected in illuminated)
            assert is_lit or np.array_equal(pane, dark), "malformed megablock window"
            lit += is_lit
    assert lit == 25, "megablock must have 25 illuminated windows out of 100"
    stack = np.asarray(textures["facade_stack"])
    for row, y in enumerate(FLOORS):
        columns = (4, 20, 36, 52) if row % 2 == 0 else (12, 28, 44, 60)
        for x in columns:
            pane = stack[y + 2:y + 4, x:x + 3]
            assert any(np.array_equal(pane, expected) for expected in [dark, *illuminated]), "malformed container window"
    assert len({im.tobytes() for im in textures.values()}) == len(textures), "duplicate image"


def review_sheets(textures):
    """Every map at literal 8x beside reference crops, then 3x3 at literal 4x.

    Single signs are deliberately repeated as a stress test, not a UV instruction.
    Reference crops preserve native texel density; no texture is fit-to-box scaled.
    """
    font = ImageFont.load_default()
    plaster = Image.open(REF / "plaster_cream.png").convert("RGB").crop((80, 52, 112, 84))
    terra = Image.open(REF / "roof_terra.png").convert("RGB").crop((0, 0, 32, 32))
    sheets = {}
    for name, src in textures.items():
        top_height = max(src.height * 8, 256)
        repeat_y = 94 + top_height
        im, d = canvas((1104, repeat_y + 40 + src.height * 12), "#171c24")
        d.fontmode = "1"
        d.text((16, 12), f"SET B / {name} / native {src.width} x {src.height} / nearest-neighbour", fill="#e2d6bc", font=font)
        for image, x, label in ((src, 16, "TEXTURE / 8x"),
                                (plaster, 552, "REF plaster_cream / 32px crop / 8x"),
                                (terra, 824, "REF roof_terra / 32px crop / 8x")):
            d.text((x, 40), label, fill="#c4c6bf", font=font)
            im.paste(image.resize((image.width * 8, image.height * 8), Image.Resampling.NEAREST), (x, 60))
        label = "REPEAT XY" if SPECS[name][1] else "SINGLE PANEL / repetition stress test only; clamp in use"
        d.text((16, repeat_y), f"3 x 3 tiles / 4x / {label}", fill="#c4c6bf", font=font)
        repeated = Image.fromarray(np.tile(np.asarray(src), (3, 3, 1)))
        im.paste(repeated.resize((src.width * 12, src.height * 12), Image.Resampling.NEAREST), (16, repeat_y + 24))
        sheets[f"review_{name}"] = im
    sheets["review_on_box"] = review_on_box(textures)
    sheets["review_holo_engine"] = review_holo_engine(textures)
    return sheets


def simulate_emission(src):
    """Requested RGB approximation, not Three.js tone mapping or actual bloom.

    Clamp RGB * 2.4, enlarge exactly 4x, then add a Gaussian glow (sigma 6
    screen pixels = 1.5 texels, gain .65). Padding lets the glow spill outside
    the black panel. The identical transform is used for neon_pink.
    """
    boosted = Image.fromarray(np.clip(np.asarray(src, dtype=np.float32) * 2.4, 0, 255).astype(np.uint8))
    preview = Image.new("RGB", ((src.width + 12) * 4, (src.height + 12) * 4))
    preview.paste(boosted.resize((src.width * 4, src.height * 4), Image.Resampling.NEAREST), (24, 24))
    glow = np.asarray(preview.filter(ImageFilter.GaussianBlur(6)), dtype=np.float32)
    return Image.fromarray(np.clip(np.asarray(preview, dtype=np.float32) + .65 * glow, 0, 255).astype(np.uint8))


def review_holo_engine(textures):
    im, d = canvas((1120, 800), "#171c24")
    d.fontmode = "1"
    font = ImageFont.load_default()
    d.text((16, 14), "HOLOGRAMS / NIGHT EMISSION REVIEW / black-backed RGB / native 32 x 48", fill="#e2d6bc", font=font)
    d.text((16, 34), "Simulation: clamp(RGB x 2.4) + 0.65 x Gaussian glow (sigma 1.5 texels), clamped again. Same settings for neon_pink.", fill="#c4c6bf", font=font)
    for index, kind in enumerate(("face", "bottle", "shoe")):
        x = 16 + index * 368
        src = textures[f"holo_ad_{kind}"]
        d.text((x, 62), f"holo_ad_{kind} / AS IS / 8x nearest", fill="#c4c6bf", font=font)
        im.paste(src.resize((256, 384), Image.Resampling.NEAREST), (x, 84))
        d.text((x, 490), "SIMULATED / 4x", fill="#e2d6bc", font=font)
        d.text((x + 184, 490), "neon_pink / SAME / 4x", fill="#e2d6bc", font=font)
        im.paste(simulate_emission(src), (x, 514))
        im.paste(simulate_emission(textures["neon_pink"]), (x + 184, 578))
    d.text((16, 774), "Preview only: runtime exposure, tone mapping and bloom still need an engine check. Blur is never baked into the native maps.", fill="#c4c6bf", font=font)
    return im


def review_on_box(textures):
    """Small orthographic box compositor, nearest samples and three face levels.

    Each source texel occupies one box-space unit (24 per world unit). The
    small panels use 1 screen pixel per texel before isometric projection;
    their large copies are exact 3x enlargements, never stretched UVs.
    """
    def face(dest, tex, origin, u, v, extent, light):
        # Inverse-map an affine parallelogram with pixel-center sampling.
        points = np.array([origin, np.add(origin, u), np.add(origin, v), np.add(np.add(origin, u), v)])
        x0, y0 = np.floor(points.min(axis=0)).astype(int)
        x1, y1 = np.ceil(points.max(axis=0)).astype(int)
        yy, xx = np.mgrid[y0:y1, x0:x1]
        uv = np.linalg.solve(np.array([u, v]).T, np.stack((xx + .5 - origin[0], yy + .5 - origin[1])).reshape(2, -1))
        valid = ((uv >= 0) & (uv < 1)).all(axis=0)
        tx, ty = np.floor(uv * np.array(extent)[:, None]).astype(int)
        colors = np.asarray(tex)[ty % tex.height, tx % tex.width]
        colors = (colors.astype(np.uint16) * light // 100).astype(np.uint8)
        dest[yy.ravel()[valid], xx.ravel()[valid]] = colors[valid]

    def box(wall, roof, width, depth, height):
        a = np.full((164, 176, 3), rgb("#252b30"), dtype=np.uint8)
        # Constant levels on faces: top 100%, left 84%, right 64%.
        x, y = 88, 16
        ux, uy = .8660254 * width, .5 * width
        vx, vy = -.8660254 * depth, .5 * depth
        face(a, wall, (x + vx, y + vy), (ux, uy), (0, height), (width, height), 84)
        face(a, wall, (x + ux + vx, y + uy + vy), (-vx, -vy), (0, height), (depth, height), 64)
        face(a, roof, (x, y), (ux, uy), (vx, vy), (width, depth), 100)
        return Image.fromarray(a)

    im, d = canvas((1176, 984), "#171c24")
    d.fontmode = "1"
    font = ImageFont.load_default()
    d.text((20, 14), "SET B / ISOMETRIC BOX CHECK / 24 texels per world unit / face lighting 100 : 84 : 64", fill="#e2d6bc", font=font)
    d.text((20, 34), "Small panels: roughly screenshot scale (1 px/texel); enlarged copies: exact 3x. No bloom or emissive pass.", fill="#c4c6bf", font=font)
    plaster = Image.open(REF / "plaster_cream.png").convert("RGB")
    terra = Image.open(REF / "roof_terra.png").convert("RGB")
    entries = [
        ("facade_mega + roof_tech / 10 storeys", textures["facade_mega"], textures["roof_tech"], 64, 48, 64),
        ("facade_stack + roof_tech / 5 storeys", textures["facade_stack"], textures["roof_tech"], 64, 32, 32),
        ("SCALE CROP / mega / 3 storeys", textures["facade_mega"], textures["roof_tech"], 32, 24, 19),
        ("SCALE CROP / stack / 3 storeys", textures["facade_stack"], textures["roof_tech"], 32, 24, 19),
        ("REFERENCE / plaster_cream + roof_terra", plaster, terra, 32, 24, 19),
    ]
    for i, (label, wall, roof, w, dep, h) in enumerate(entries):
        # Tall full-tile models have their own columns; smaller street models below.
        if i < 2:
            x, y = 20 + i * 580, 68
            sample = box(wall, roof, w, dep, h)
            d.text((x, y), label, fill="#e2d6bc", font=font)
            im.paste(sample, (x, y + 24))
            detail = sample.crop((16, 8, 160, 144))
            im.paste(detail.resize((432, 408), Image.Resampling.NEAREST), (x + 80, y + 202))
        else:
            x, y = 20 + (i - 2) * 388, 712
            sample = box(wall, roof, w, dep, h).crop((56, 8, 124, 76))
            d.text((x, y), label, fill="#c4c6bf", font=font)
            im.paste(sample, (x, y + 24))
            im.paste(sample.resize((204, 204), Image.Resampling.NEAREST), (x + 84, y + 24))
    return im


def png_bytes(im):
    data = io.BytesIO()
    im.save(data, format="PNG", optimize=False, compress_level=9)
    return data.getvalue()


def manifest(textures, encoded):
    entries = {}
    for name, im in textures.items():
        a = np.asarray(im)
        entries[f"{name}.png"] = {
            "size": list(im.size), "mode": im.mode, "colors": len(color_set(im)),
            "tile_xy": SPECS[name][1], "description": SPECS[name][2],
            "edge_match_xy": [bool(np.array_equal(a[:, 0], a[:, -1])), bool(np.array_equal(a[0], a[-1]))],
            "bytes": len(encoded[name]), "sha256": hashlib.sha256(encoded[name]).hexdigest(),
        }
        if name.startswith("holo_ad_"):
            peak = a.max(axis=2)
            entries[f"{name}.png"]["emission"] = {
                "max_channel": int(peak.max()), "off_row_max_channel": int(peak[1::2].max()),
                "nonblack_texels": int(np.count_nonzero(peak)),
                "midrange_texels_40_to_80": int(np.count_nonzero((peak >= 40) & (peak <= 80))),
                "highlight_texels_above_80": int(np.count_nonzero(peak > 80)),
            }
    return json.dumps({
        "set": "cyber", "generator": "../gen/cyber_textures.py",
        "texels_per_world_unit": 24, "storey_starts_32px": list(FLOORS),
        "window_pane_size": [3, 2], "megablock_windows": {"total": 100, "lit": 25},
        "material_ramps": MATERIALS,
        "validation": {"sizes_modes": "pass", "per_material_palettes": "pass",
                       "repeat_edges": "pass", "neon_1px_tubes_and_halos": "pass",
                       "holo_emission_ceiling_sparse_fill_dark_rows": "pass",
                       "independent_rebuild_png_bytes": "pass", "stored_png_bytes": "pass"},
        "holo_engine_preview": {"rgb_multiplier": 2.4, "scale": 4,
                                "glow_sigma_texels": 1.5, "glow_gain": .65,
                                "reference": "neon_pink.png", "runtime_capture": False},
        "textures": entries,
        "reviews": {f"{name}.png": {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
                    for name, data in encoded.items() if name not in SPECS},
    }, indent=2) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify existing assets and JSON; write nothing")
    args = parser.parse_args()
    textures = build()
    validate(textures)
    outputs = textures | review_sheets(textures)
    encoded = {name: png_bytes(im) for name, im in outputs.items()}
    # Independent in-memory regeneration, including reviews, proves exact PNG
    # encoding rather than only pixel equality. No temporary output directory.
    rebuilt = build()
    validate(rebuilt)
    for name, im in (rebuilt | review_sheets(rebuilt)).items():
        assert encoded[name] == png_bytes(im), (name, "non-deterministic PNG bytes")
    if not args.check:
        OUT.mkdir(exist_ok=True)
    for name, data in encoded.items():
        path = OUT / f"{name}.png"
        if not args.check:
            path.write_bytes(data)
        assert path.read_bytes() == data, (name, "stored PNG bytes differ from generator")
        if name in SPECS:
            im = textures[name]
            print(f"{path.name}: {im.width}x{im.height}, {len(color_set(im))} colors, {len(data)} B")
    assert {path.name for path in OUT.glob("*.png")} == {f"{name}.png" for name in outputs}, "unexpected / legacy PNG delivery name"
    report = manifest(textures, encoded)
    report_path = OUT / "validation.json"
    if not args.check:
        report_path.write_text(report)
    assert report_path.read_text() == report, "stale validation / manifest JSON"
    print(f"PASS: {len(textures)} textures; dimensions, palettes, seams, 1px neon halos, sparse emission-safe holograms, 25% megablock occupancy.")
    print(f"{'Verified' if args.check else 'Wrote and verified'} {len(outputs)} byte-identical PNGs and validation.json.")


if __name__ == "__main__":
    main()
