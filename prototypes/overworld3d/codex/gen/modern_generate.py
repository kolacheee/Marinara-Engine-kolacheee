#!/usr/bin/env python3
"""Set A only. Run with /home/kolache/art-tools/venv/bin/python -B modern_generate.py.

Integer drawing, explicit hue-shifted palettes, fixed motifs, no noise or filtering.
Only writes Set A files in ../modern; --check validates without writing.
"""

import argparse
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[1] / "modern"
REF = Path(__file__).resolve().parents[2] / "assets" / "m"

# Dark cool recess -> body -> warmer light. Each material has 3–6 tones.
PALETTES = {
    "siding_white": ["a9afaa", "c7c9bc", "e2d9c3", "ede3cb"],
    "siding_blue": ["637a87", "7b929c", "9bafb1", "b3c2bc"],
    "siding_yellow": ["a39c79", "c5b88a", "dec892", "ebd5a4"],
    "brick_red": ["755956", "965f50", "aa7059", "ba8162", "c68f6c", "a99b88"],
    "brick_brown": ["625b59", "7d6558", "8e735e", "9f836a", "b09273", "a99b88"],
    "trim": ["979e98", "c8c8b7", "e2d6bb"],
    "glass": ["394e5b", "526f7c", "78929a", "9eafb0"],
    "lit_glass": ["a18c64", "c4ad79", "dfca95"],
    "metal": ["535e64", "7d8888", "a9afaa"],
    "concrete": ["898c88", "a1a39a", "b9b8a9", "cbc7b5"],
    "awning": ["465f5c", "69847a", "9aa891"],
    "shingles_grey": ["50565d", "656b71", "70777b", "7b8283", "8d9290"],
    "shingles_brown": ["5c5656", "74675e", "807061", "8d7b68", "9e8c76"],
    "roof_flat": ["7f8784", "8d948c", "999e94", "a5a99c", "b0b2a3"],
    "asphalt": ["59646b", "636c71", "6c7578", "79817f", "5e686e"],
    "road_paint": ["b3b8ad", "d6d4c1", "e4dfc9"],
    "sidewalk": ["8e9692", "b2b5a8", "c4c4b3", "d5cfba"],
    "lawn": ["637c50", "6e8753", "758c55", "859a60", "94a56b"],
    "container_red": ["784f50", "9c6156", "b7785e", "c98e6b"],
    "container_blue": ["4f6878", "648396", "82a0aa", "a1b7b5"],
    "container_green": ["4e6b61", "698572", "88a080", "a1b292"],
    # Neutral on purpose: multiplicative tint must not inherit a blue/yellow cast.
    "car_paint": ["dddddd", "ebebeb", "f3f3f3"],
}
COLORS = {name: [tuple(bytes.fromhex(c)) for c in ramp] for name, ramp in PALETTES.items()}


class Tile:
    """Draw exact, half-open integer rectangles; wrap motifs across UV boundaries."""

    def __init__(self, width, height, material, tone):
        self.width, self.height = width, height
        self.pixels = np.empty((height, width, 3), dtype=np.uint8)
        self.pixels[:] = COLORS[material][tone]

    def rect(self, x, y, width, height, material, tone):
        for dy in range(height):
            for dx in range(width):
                self.pixels[(y + dy) % self.height, (x + dx) % self.width] = COLORS[material][tone]

    def image(self):
        return Image.fromarray(self.pixels)


def siding(material):
    t = Tile(32, 32, material, 2)
    for y in range(0, 32, 2):
        t.rect(0, y + 1, 32, 1, material, 1)
    # Quiet board colour changes, not grain/noise or broad shading.
    t.rect(0, 8, 32, 1, material, 3)
    t.rect(0, 22, 32, 1, material, 3)
    return t


def brick(material, width=32, height=32, bw=8, bh=4):
    t = Tile(width, height, material, 5)
    courses = ((2, 3, 2, 1, 3, 2, 4, 2), (3, 2, 1, 2, 2, 4, 2, 3))
    for row in range(height // bh):
        for col in range(width // bw):
            x, y = col * bw + (row % 2) * (bw // 2), row * bh
            tone = courses[row % 2][(col + row // 2) % 8]
            t.rect(x, y, bw - 1, bh - 1, material, tone)
            if bh >= 4:
                t.rect(x, y + bh - 2, bw - 1, 1, material, max(1, tone - 1))
    return t


def facade_brick():
    # Four repeatable 7px floors below a separate 4px cornice. At this scale
    # staggered 4x1 tone clusters imply mortar without spending a row on it.
    floor = Tile(64, 7, "brick_red", 0)
    courses = ((2, 2, 3, 2, 2, 3, 2, 2), (1, 2, 1, 2, 2, 1, 2, 1))
    for y in range(6):
        for col in range(16):
            floor.rect(col * 4 + (y % 2) * 2, y, 4, 1,
                       "brick_red", courses[y % 2][(col + y // 2) % 8])
    for bay in range(8):
        x = bay * 8 + 2
        floor.rect(x, 0, 4, 4, "trim", 1)
        floor.rect(x + 1, 1, 2, 1, "glass", 1)
        floor.rect(x + 1, 2, 2, 1, "trim", 0)  # Sash meeting rail.
        floor.rect(x + 1, 3, 2, 1, "glass", 0)
        floor.rect(x - 1, 4, 6, 1, "trim", 2)  # Projecting sill.
    t = Tile(64, 32, "brick_red", 2)
    t.rect(0, 0, 64, 1, "trim", 2)
    t.rect(0, 2, 64, 1, "brick_red", 1)
    t.rect(0, 3, 64, 1, "brick_red", 0)
    for x in range(2, 64, 8):
        t.rect(x, 1, 4, 1, "trim", 1)  # Small cornice dentils.
    t.pixels[4:] = np.tile(floor.pixels, (4, 1, 1))
    return t


FLOOR_STARTS = (0, 6, 13, 19, 26, 32)


def facade_office():
    t = Tile(64, 32, "metal", 1)
    lit = {(2, 0), (11, 0), (5, 1), (13, 2), (1, 3), (9, 4)}
    for floor, (y, end) in enumerate(zip(FLOOR_STARTS, FLOOR_STARTS[1:])):
        h = end - y
        t.rect(0, end - 1, 64, 1, "metal", 0)
        for bay in range(16):
            x = bay * 4 + 1
            is_lit = (bay, floor) in lit
            material = "lit_glass" if is_lit else "glass"
            tone = 1 if is_lit else 1 + ((bay + 2 * floor) % 7 == 0)
            t.rect(x, y, 3, h - 1, material, tone)
            t.rect(x, y, 3, 1, material, 0)
            if is_lit:
                t.rect(x, end - 2, 3, 1, material, 2)
            elif (bay, floor) in {(6, 0), (7, 0), (2, 2), (3, 2), (12, 4)}:
                t.rect(x, y + 2, 3, 1, material, 2)
    return t


def facade_concrete():
    t = Tile(64, 32, "concrete", 2)
    for floor, (y, end) in enumerate(zip(FLOOR_STARTS, FLOOR_STARTS[1:])):
        t.rect(0, y, 64, 1, "concrete", 3)
        for bay in range(8):
            x = bay * 8
            t.rect(x, y + 1, 1, end - y - 1, "concrete", 1)
            t.rect(x + 1, y + 1, 7, 3, "glass", 1)
            t.rect(x + 1, y + 1, 7, 1, "glass", 0)
            t.rect(x + 4, y + 1, 1, 3, "metal", 1)
            if (bay + floor) % 4 == 0:
                t.rect(x + 5, y + 2, 3, 1, "glass", 2)
            # Balcony rails and posts remain visible at two/three-pixel glazing scale.
            if bay % 2 == 0:
                t.rect(x + 1, y + 4, 7, 1, "metal", 0)
                for post in (1, 4, 7):
                    t.rect(x + post, y + 3, 1, 1, "metal", 1)
                t.rect(x + 1, y + 5, 7, 1, "concrete", 3)
    return t


def shopfront():
    t = Tile(64, 16, "trim", 1)
    t.rect(0, 0, 64, 1, "trim", 2)
    t.rect(2, 1, 60, 3, "trim", 2)  # Deliberately blank sign band.
    t.rect(0, 4, 64, 2, "awning", 1)
    for x in range(0, 64, 8):
        t.rect(x, 4, 3, 1, "awning", 2)
        t.rect(x, 5, 3, 1, "awning", 0)
    for x, width in ((2, 24), (36, 26)):
        t.rect(x, 7, width, 7, "metal", 0)
        t.rect(x + 1, 8, width - 2, 5, "glass", 1)
        t.rect(x + 2, 9, width - 4, 1, "glass", 2)
        t.rect(x + width // 2, 8, 1, 5, "metal", 1)
        t.rect(x, 14, width, 1, "trim", 2)
    t.rect(28, 6, 6, 9, "metal", 0)
    t.rect(29, 7, 4, 6, "glass", 1)
    t.rect(29, 8, 4, 1, "glass", 2)
    t.rect(32, 11, 1, 1, "trim", 2)
    t.rect(28, 15, 6, 1, "trim", 0)
    t.rect(0, 15, 27, 1, "concrete", 1)
    t.rect(35, 15, 29, 1, "concrete", 1)
    return t


def shingles(material):
    t = Tile(32, 32, material, 0)
    courses = ((2, 2, 1, 2), (1, 2, 2, 2), (2, 3, 2, 1), (2, 2, 2, 3),
               (3, 2, 1, 2), (2, 1, 2, 2), (2, 2, 3, 2), (1, 2, 2, 2))
    for row, tones in enumerate(courses):
        for col, tone in enumerate(tones):
            x, y = col * 8 + (row % 2) * 4, row * 4
            t.rect(x, y, 8, 3, material, tone)
            t.rect(x, y + 2, 1, 1, material, 0)
            t.rect(x + 4, y + 2, 1, 1, material, 0)
            # Sparse mineral flecks; avoid identical bright notches on every tab.
            if (row, col) in {(0, 1), (2, 3), (3, 0), (5, 2), (7, 1)}:
                t.rect(x + 2, y + 1, 2, 1, material, 4)
    return t


# Sparse fixed aggregate clusters, with different placement per material.
CHIPS = ((4, 6), (19, 3), (36, 8), (54, 4), (11, 20), (29, 16),
         (46, 22), (60, 17), (2, 35), (22, 30), (39, 38), (56, 32),
         (13, 47), (31, 51), (49, 48), (61, 58), (7, 60), (43, 61))


def roof_flat():
    t = Tile(64, 64, "roof_flat", 2)
    # Smaller roll widths read as roofing, not enormous sidewalk slabs.
    for i, x in enumerate(range(0, 64, 16)):
        t.rect(x, 0, 1, 64, "roof_flat", 0)
        t.rect(x, (0, 23, 45, 12)[i], 16, 1, "roof_flat", 0)
    # Filled, low-contrast repair membranes, without picture-frame borders.
    t.rect(6, 18, 7, 5, "roof_flat", 1)
    t.rect(38, 47, 9, 4, "roof_flat", 1)
    for i, (x, y) in enumerate(CHIPS):
        x, y = (x + 7) % 64, (y + 11) % 64
        if x % 16 not in (0, 15):
            t.rect(x, y, 2 if i % 4 == 0 else 1, 1, "roof_flat", 3)
            if i % 5 == 0:
                t.rect(x + 1, y + 1, 1, 1, "roof_flat", 4)
    return t


def asphalt():
    t = Tile(64, 64, "asphalt", 1)
    # Two quiet repairs of different proportions. Only short fragments of the
    # tar seam remain dark: no outlined badge repeated across the entire road.
    t.rect(31, 34, 20, 10, "asphalt", 4)
    t.rect(30, 37, 22, 4, "asphalt", 4)
    t.rect(32, 34, 7, 1, "asphalt", 0)
    t.rect(50, 39, 2, 1, "asphalt", 0)
    t.rect(7, 9, 10, 5, "asphalt", 4)
    t.rect(8, 13, 4, 1, "asphalt", 0)
    for i, (x, y) in enumerate(CHIPS):
        t.rect(x, y, 1 + (i % 5 == 0), 1, "asphalt", 2)
        if i % 7 == 0:
            t.rect(x + 2, y + 1, 1, 1, "asphalt", 3)
    return t


def sidewalk():
    t = Tile(32, 32, "sidewalk", 2)
    for row in range(2):
        for col in range(2):
            x, y = 16 * col, 16 * row
            t.rect(x, y, 16, 1, "sidewalk", 0)
            t.rect(x, y, 1, 16, "sidewalk", 0)
            t.rect(x + 1, y + 1, 15, 1, "sidewalk", 3)
    for x, y in ((5, 7), (22, 4), (12, 25), (25, 27)):
        t.rect(x, y, 2, 1, "sidewalk", 1)
    return t


def parking():
    t = asphalt()
    # Opposed 20px-deep rows, 16px bay pitch, sharing the baseline at y=0.
    # The upper row faces down; the lower row faces up into the 25px aisle.
    t.rect(0, 0, 64, 1, "road_paint", 1)
    for x in range(0, 64, 16):
        t.rect(x, 0, 1, 20, "road_paint", 1)
        t.rect(x, 45, 1, 19, "road_paint", 1)
    # Only a few paint wear pixels, never breaks through a boundary joint.
    for x, y in ((16, 11), (48, 49), (25, 0)):
        t.rect(x, y, 1, 1, "road_paint", 0)
    t.rect(0, 0, 1, 1, "road_paint", 2)
    return t


def lawn():
    t = Tile(64, 64, "lawn", 1)
    for y in (16, 48):
        t.rect(0, y, 64, 16, "lawn", 2)
    # Low, clipped grass marks, without flowers, checker dither or long blades.
    for i, (x, y) in enumerate(CHIPS):
        t.rect(x, y, 2, 1, "lawn", 3 if i % 3 else 0)
        if i % 5 == 0:
            t.rect(x + 1, y - 1, 1, 1, "lawn", 4)
    return t


def container(material):
    t = Tile(32, 16, material, 2)
    for x in range(0, 32, 4):
        t.rect(x, 0, 1, 16, material, 0)
        t.rect(x + 1, 0, 1, 16, material, 3)
    # One top rail per repeated container; each relief edge is exactly one pixel.
    t.rect(0, 0, 32, 1, material, 1)
    t.rect(0, 1, 32, 1, material, 3)
    for x in (2, 18):
        t.rect(x, 0, 1, 1, material, 0)
    return t


def car_paint():
    t = Tile(16, 16, "car_paint", 1)
    t.rect(0, 0, 1, 16, "car_paint", 0)
    t.rect(1, 0, 1, 16, "car_paint", 2)
    return t


def build():
    result = {}

    def add(name, tile, materials, description, repeat="xy", storey=None):
        result[name] = {"tile": tile, "materials": materials, "description": description,
                        "repeat": repeat, "storey_px": storey}

    for name in ("siding_white", "siding_blue", "siding_yellow"):
        add(name, siding(name), [name], "Horizontal lap siding; exactly two texels per board.")
    for name in ("brick_red", "brick_brown"):
        add(name, brick(name), [name], "Staggered modern 8x4 brick courses with one-pixel mortar.")
    add("facade_brick", facade_brick(), ["brick_red", "trim", "glass"],
        "Four 7px storeys below a 4px cornice; staggered 4x1 brick, eight sash windows per floor with 2px panes, pale frames/sills and string courses.",
        repeat="x/storey", storey=7)
    # Half-open source region in x, y, width, height order; repeat it vertically
    # without repeating the cornice. The complete face still repeats along x.
    result["facade_brick"]["storey_rect_px"] = [0, 4, 64, 7]
    result["facade_brick"]["cornice_rect_px"] = [0, 0, 64, 4]
    add("facade_office", facade_office(), ["metal", "glass", "lit_glass"],
        "Curtain wall; 3px glass, 1px mullions; six of 80 panes lit warm.", storey=[6, 7, 6, 7, 6])
    add("facade_concrete", facade_concrete(), ["concrete", "glass", "metal"],
        "Concrete apartments with ribbon glazing and alternating railed balconies.", storey=[6, 7, 6, 7, 6])
    add("shopfront", shopfront(), ["trim", "awning", "metal", "glass", "concrete"],
        "Single storefront: blank sign, sage awning stub, display glazing and central door.", repeat="single")
    for name in ("shingles_grey", "shingles_brown"):
        add(name, shingles(name), [name], "Staggered asphalt shingle strips with small tab cutouts.")
    add("roof_flat", roof_flat(), ["roof_flat"], "Membrane roof, 16px roll seams, two subdued repairs and sparse gravel.")
    add("asphalt", asphalt(), ["asphalt"], "Muted road aggregate with two low-contrast repairs and short tar seams.")
    add("sidewalk", sidewalk(), ["sidewalk"], "Four 16px concrete slabs, expansion joints and restrained wear.")
    add("parking", parking(), ["asphalt", "road_paint"], "Repeating opposed white parking bays and a clear central aisle.")
    add("lawn", lawn(), ["lawn"], "Faint 16px mowing bands and a few clipped grass clusters.")
    for name in ("container_red", "container_blue", "container_green"):
        add(name, container(name), [name], "Shipping-container side, vertical 4px ribs and a top rail.")
    add("car_paint", car_paint(), ["car_paint"], "Clean neutral tintable body panel with a one-pixel joint and bevel.")
    return result


EXPECTED_SIZES = {
    **{n: (32, 32) for n in ("siding_white", "siding_blue", "siding_yellow", "brick_red",
                            "brick_brown", "shingles_grey", "shingles_brown", "sidewalk")},
    **{n: (64, 32) for n in ("facade_brick", "facade_office", "facade_concrete")},
    **{n: (64, 64) for n in ("roof_flat", "asphalt", "parking", "lawn")},
    **{n: (32, 16) for n in ("container_red", "container_blue", "container_green")},
    "shopfront": (64, 16), "car_paint": (16, 16),
}


def edge_metrics(pixels):
    """Measure wrap jumps against real internal transitions, not duplicate borders.

    Duplicate rows would break two-texel siding and double mortar/paint lines.
    This guard detects anomalous boundary contrast; pattern tests and visual
    repeats are still needed to judge architecture and motif repetition.
    """
    p = pixels.astype(np.int16)
    return {
        "x_wrap_mean": float(np.abs(p[:, 0] - p[:, -1]).mean()),
        "x_internal_max_mean": float(np.abs(np.diff(p, axis=1)).mean(axis=(0, 2)).max()),
        "y_wrap_mean": float(np.abs(p[0] - p[-1]).mean()),
        "y_internal_max_mean": float(np.abs(np.diff(p, axis=0)).mean(axis=(1, 2)).max()),
    }


def validate(textures, disk=False):
    assert set(textures) == set(EXPECTED_SIZES), "Set A inventory mismatch"
    for name, entry in textures.items():
        t = entry["tile"]
        assert (t.width, t.height) == EXPECTED_SIZES[name], name
        used = set(map(tuple, t.pixels.reshape(-1, 3)))
        allowed = {c for m in entry["materials"] for c in COLORS[m]}
        assert used <= allowed, f"Unapproved colour: {name}"
        assert all(3 <= len(COLORS[m]) <= 6 for m in entry["materials"])
        if len(entry["materials"]) == 1:
            assert 3 <= len(used) <= 6, f"Material tone count: {name}"
        if entry["repeat"] in ("xy", "x/storey"):
            pixels = t.pixels
            if entry["repeat"] == "x/storey":
                full_metrics = edge_metrics(pixels)
                assert full_metrics["x_wrap_mean"] <= full_metrics["x_internal_max_mean"] + 1, "Cornice horizontal wrap"
                x, y, w, h = entry["storey_rect_px"]
                pixels = pixels[y:y + h, x:x + w]
            metrics = edge_metrics(pixels)
            for axis in ("x", "y"):
                assert metrics[f"{axis}_wrap_mean"] <= metrics[f"{axis}_internal_max_mean"] + 1, f"Anomalous {axis} edge: {name}"
        if disk:
            with Image.open(OUT / f"{name}.png") as im:
                assert im.mode == "RGB" and im.size == EXPECTED_SIZES[name], name
                assert np.array_equal(np.asarray(im), t.pixels), f"Stale or changed PNG: {name}"
    # Meaningful pattern checks: periodic seams, including the wrap join.
    for name in ("siding_white", "siding_blue", "siding_yellow"):
        p = textures[name]["tile"].pixels
        assert np.all(p[1::2] == COLORS[name][1]), "Lap course pitch"
        assert np.all(p[::2] != p[1::2]), "Board face must remain distinct"
    for name in ("brick_red", "brick_brown"):
        p = textures[name]["tile"].pixels
        assert np.all(p[3::4] == COLORS[name][5]), "Mortar course pitch"
    brick_entry = textures["facade_brick"]
    p = brick_entry["tile"].pixels
    assert brick_entry["repeat"] == "x/storey" and brick_entry["storey_px"] == 7, "Brick storey scale"
    assert brick_entry["storey_rect_px"] == [0, 4, 64, 7], "Brick repeat region"
    assert brick_entry["cornice_rect_px"] == [0, 0, 64, 4], "Brick cornice region"
    assert np.array_equal(p[4:], np.tile(p[4:11], (4, 1, 1))), "Four identical 7px storeys"
    assert np.all(p[0] == COLORS["trim"][2]), "Continuous cornice cap"
    for y in (4, 11, 18, 25):
        assert np.all(p[y + 6] == COLORS["brick_red"][0]), "Brick string course"
        piers = p[y:y + 4, [x for x in range(64) if x % 8 in (0, 1, 6, 7)]]
        assert set(map(tuple, piers.reshape(-1, 3))) <= set(COLORS["brick_red"][1:4]), "Brick tones imply mortar"
        assert np.all(np.any(np.diff(piers.astype(int), axis=0) != 0, axis=(1, 2))), "One-texel brick courses"
        for x in range(2, 64, 8):
            assert np.all(p[y, x:x + 4] == COLORS["trim"][1]), "Pale sash header"
            assert np.all(p[y:y + 4, [x, x + 3]] == COLORS["trim"][1]), "Pale sash jambs"
            assert np.all(p[y + 1, x + 1:x + 3] == COLORS["glass"][1]), "Two-texel upper sash"
            assert np.all(p[y + 2, x + 1:x + 3] == COLORS["trim"][0]), "Sash meeting rail"
            assert np.all(p[y + 3, x + 1:x + 3] == COLORS["glass"][0]), "Two-texel lower sash"
            assert np.all(p[y + 4, x - 1:x + 5] == COLORS["trim"][2]), "Projecting pale sill"
    assert tuple(np.diff(FLOOR_STARTS)) == (6, 7, 6, 7, 6), "Five cyclic floors in 32px"
    office = textures["facade_office"]["tile"].pixels
    concrete = textures["facade_concrete"]["tile"].pixels
    for y, end in zip(FLOOR_STARTS, FLOOR_STARTS[1:]):
        assert np.all(office[end - 1] == COLORS["metal"][0]), "Office floor joint"
        assert np.all(concrete[y] == COLORS["concrete"][3]), "Concrete floor alignment"
        assert np.all(office[y:end - 1, ::4] == COLORS["metal"][1]), "One-pixel mullions / three-pixel panes"
    for name in ("shingles_grey", "shingles_brown"):
        assert np.all(textures[name]["tile"].pixels[3::4] == COLORS[name][0]), "Four-pixel shingle courses"
    for name in ("container_red", "container_blue", "container_green"):
        p = textures[name]["tile"].pixels
        assert np.all(p[2:, ::4] == COLORS[name][0]), "Container rib pitch"
    roof = textures["roof_flat"]["tile"].pixels
    assert np.all(roof[:, ::16] == COLORS["roof_flat"][0]), "Continuous membrane laps"
    grass = textures["lawn"]["tile"].pixels
    assert np.array_equal(grass[:, 0], grass[:, -1]), "Lawn horizontal wrap"
    for y in range(64):
        assert np.all(grass[y, 0] == COLORS["lawn"][1 + (y // 16) % 2]), "Mowing stripe pitch"
    asphalt_pixels = textures["asphalt"]["tile"].pixels
    for border in (asphalt_pixels[0], asphalt_pixels[-1], asphalt_pixels[:, 0], asphalt_pixels[:, -1]):
        assert np.all(border == COLORS["asphalt"][1]), "Asphalt repair/aggregate crosses boundary"
    road = textures["parking"]["tile"].pixels
    paint = set(COLORS["road_paint"])
    assert all(tuple(road[0, x]) in paint for x in range(64)), "Continuous shared baseline"
    assert all(tuple(road[y, x]) in paint for x in (0, 16, 32, 48)
               for y in (*range(20), *range(45, 64)))
    assert not any(tuple(c) in paint for c in road[20:45].reshape(-1, 3)), "Clear aisle"
    sign = textures["shopfront"]["tile"].pixels[1:4, 2:62]
    assert np.all(sign == COLORS["trim"][2]), "Sign must stay blank"
    car = textures["car_paint"]["tile"].pixels
    assert np.all(car[:, :, 0] == car[:, :, 1]) and np.all(car[:, :, 1] == car[:, :, 2])
    assert np.all(car[:, 2:] == COLORS["car_paint"][1]), "Clean tintable body"
    print("PASS: 20 textures, dimensions, RGB, palettes, wrap contrast, facade scale, material pitch, parking joins, blank sign, neutral paint" +
          (", saved PNGs match regeneration" if disk else ""))


FONT = ImageFont.load_default(size=13)
BG, INK, MUTED = "#282f32", "#e2d6bc", "#a9b5b4"


def label(draw, xy, message, color=INK):
    draw.text(xy, message, fill=color, font=FONT)


def enlarged(im, factor):
    return im.resize((im.width * factor, im.height * factor), Image.Resampling.NEAREST)


def emit_png(im, path, check):
    data = io.BytesIO()
    im.save(data, format="PNG")
    emit_bytes(path, data.getvalue(), check)


def emit_bytes(path, data, check):
    if check:
        assert path.read_bytes() == data, f"Non-identical regeneration: {path.name}"
    else:
        path.write_bytes(data)


def reference_header(sheet, title):
    draw = ImageDraw.Draw(sheet)
    label(draw, (16, 12), title)
    for filename, x, crop in (("plaster_cream.png", 16, (0, 0, 32, 32)),
                              ("roof_terra.png", 294, (0, 0, 32, 32))):
        with Image.open(REF / filename) as im:
            sheet.paste(enlarged(im.convert("RGB").crop(crop), 8), (x, 56))
        label(draw, (x, 35), filename + " | 32px crop x8", MUTED)
    label(draw, (574, 64), "SOURCE PIXELS / NEAREST x8")
    label(draw, (574, 88), "References are crops, never resampled.", MUTED)
    label(draw, (574, 112), "Flat colour; no blur, random noise or AA.", MUTED)
    label(draw, (574, 136), "RGB diffuse maps; no emission baked in.", MUTED)


def previews(textures, check=False):
    # All source textures at exactly x8; reference crops on every page.
    groups = [
        ("surfaces", ["siding_white", "siding_blue", "siding_yellow", "brick_red", "brick_brown",
                       "shingles_grey", "shingles_brown", "sidewalk", "car_paint",
                       "container_red", "container_blue", "container_green"]),
        ("facades", ["facade_brick", "facade_office", "facade_concrete", "shopfront"]),
        ("ground", ["roof_flat", "asphalt", "parking", "lawn"]),
    ]
    artifacts = {}
    for title, names in groups:
        columns, cell_w, cell_h = (3, 280, 300) if title == "surfaces" else (2, 536, 300 if title == "facades" else 550)
        sheet = Image.new("RGB", (max(1120, columns * cell_w + 32), 340 + ((len(names) + columns - 1) // columns) * cell_h), BG)
        reference_header(sheet, "SET A / MODERN / " + title.upper())
        draw = ImageDraw.Draw(sheet)
        for i, name in enumerate(names):
            im = textures[name]["tile"].image()
            x, y = 16 + (i % columns) * cell_w, 340 + (i // columns) * cell_h
            label(draw, (x, y), f"{name} / {im.width}x{im.height}")
            sheet.paste(enlarged(im, 8), (x, y + 24))
        path = OUT / f"review_{title}_x8.png"
        emit_png(sheet, path, check)
        artifacts[path.name] = "Nearest-neighbour x8 comparison sheet with original plaster and roof reference crops."

    # Include the single shopfront as a diagnostic only; it must clamp in-engine.
    for name, entry in textures.items():
        p = entry["tile"].pixels
        im = enlarged(Image.fromarray(np.tile(p, (3, 3, 1))), 4)
        storey = entry.get("storey_rect_px")
        extra_height = 212 if storey else 0
        sheet = Image.new("RGB", (max(820, im.width + 32), im.height + 76 + extra_height), BG)
        draw = ImageDraw.Draw(sheet)
        label(draw, (16, 12), f"{name} / 3x3 REPEATS / NEAREST x4")
        note = "Single face: repetition is diagnostic; clamp this map." if entry["repeat"] == "single" else "Unmasked joins; ticks mark the first tile boundary."
        if storey:
            note = "Full-face repeat diagnostic above; use the 7px storey strip below for vertical tiling."
        label(draw, (16, 36), note, MUTED)
        sheet.paste(im, (16, 68))
        draw.line((16 + p.shape[1] * 4, 62, 16 + p.shape[1] * 4, 66), fill=INK)
        draw.line((10, 68 + p.shape[0] * 4, 14, 68 + p.shape[0] * 4), fill=INK)
        if storey:
            x, y, w, h = storey
            top = im.height + 96
            label(draw, (16, top - 20), "STOREY REPEAT / source [0,4,64,7] / six floors x three widths / NEAREST x4", MUTED)
            strip = enlarged(Image.fromarray(np.tile(p[y:y + h, x:x + w], (6, 3, 1))), 4)
            sheet.paste(strip, (16, top))
            draw.line((10, top + h * 4, 14, top + h * 4), fill=INK)
        path = OUT / f"review_repeat_{name}_x4.png"
        emit_png(sheet, path, check)
        artifacts[path.name] = ("Full-face 3x3 diagnostic plus six 7px storey repeats at x4; cornice excluded from vertical storey tiling."
                                if storey else "Unmasked 3x3 repetition at x4; shopfront is diagnostic only.")

    return artifacts


def box_image(wall, roof, width=32, depth=20, height=13, single=False):
    """Orthographic box, nearest sampling, three constant face-light levels.

    A source texel spans one screen pixel horizontally before projection.
    No texture shading, outlines, windows, props or postprocessing are added.
    """
    canvas = np.empty((height + (width + depth) // 2 + 17, width + depth + 17, 3), dtype=np.uint8)
    canvas[:] = tuple(bytes.fromhex("70765b"))
    yy, xx = np.indices(canvas.shape[:2], dtype=float)
    points = np.stack((xx + 0.5, yy + 0.5), axis=-1)
    a = np.array((depth + 8, 8))
    u, v, z = np.array((width, width / 2)), np.array((-depth, depth / 2)), np.array((0, height))

    def face(origin, along, down, pixels, uv_width, uv_height, light, clamp=False):
        uv = (points - origin) @ np.linalg.inv(np.column_stack((along, down))).T
        inside = np.all((uv >= 0) & (uv < 1), axis=-1)
        tx = np.floor(uv[..., 0] * uv_width).astype(int)
        ty = np.floor(uv[..., 1] * uv_height).astype(int)
        if clamp:
            tx = np.clip(tx, 0, pixels.shape[1] - 1)
            ty = np.clip(ty, 0, pixels.shape[0] - 1)
        else:
            tx %= pixels.shape[1]
            ty %= pixels.shape[0]
        canvas[inside] = (pixels[ty[inside], tx[inside]].astype(np.uint16) * light // 100).astype(np.uint8)

    face(a + v, u, z, wall, wall.shape[1] if single else width,
         wall.shape[0] if single else height, 84, single)
    face(a + u, v, z, wall, wall.shape[1] if single else depth,
         wall.shape[0] if single else height, 67, single)
    face(a, u, v, roof, width, depth, 100)
    return Image.fromarray(canvas)


def on_boxes(textures, check=False):
    with Image.open(REF / "plaster_cream.png") as im:
        plaster = np.asarray(im.convert("RGB"))
    with Image.open(REF / "roof_terra.png") as im:
        terra = np.asarray(im.convert("RGB"))
    pixels = {n: e["tile"].pixels for n, e in textures.items()}
    cases = [("reference houses", plaster, terra, 13, False, "plaster + roof_terra / 24 texels per unit")]
    walls = [n for n in textures if n.startswith(("siding_", "brick_", "facade_", "container_")) or n == "shopfront"]
    for name in walls:
        roof_name = "shingles_brown" if name in ("siding_white", "siding_yellow", "brick_brown") else "shingles_grey"
        if name.startswith("facade_") or name == "shopfront":
            roof_name = "roof_flat"
        roof = pixels[name] if name.startswith("container_") else pixels[roof_name]
        height = 32 if name.startswith("facade_") else 16 if name.startswith("container_") or name == "shopfront" else 13
        caption = "7px floors + 4px cornice; 2px glass" if name == "facade_brick" else "6/7px floors; 3px glazing" if name.startswith("facade_") else "single face / clamp UV" if name == "shopfront" else "24 texels per world unit"
        cases.append((name, pixels[name], roof, height, name == "shopfront", caption))
    for name in ("shingles_grey", "shingles_brown", "roof_flat"):
        cases.append((name + " / roof", plaster, pixels[name], 13, False, "Reference plaster walls"))
    cases.append(("car_paint / panel", pixels["car_paint"], pixels["car_paint"], 7, False, "Neutral panel; no body geometry"))
    cell_w, cell_h, columns = 280, 270, 4
    sheet = Image.new("RGB", (columns * cell_w, 110 + ((len(cases) + columns - 1) // columns) * cell_h), BG)
    draw = ImageDraw.Draw(sheet)
    label(draw, (16, 12), "MODERN / ON-BOX REVIEW / native scale left; nearest x2 right")
    label(draw, (16, 36), "32x20 texel footprint, 24 texels/unit. Face light: roof 100%, front 84%, side 67%.", MUTED)
    label(draw, (16, 60), "Facade boxes show all 32 rows at native density: brick four 7px floors + cornice; office/concrete five 6/7px floors.", MUTED)
    label(draw, (16, 84), "Shopfront uses its complete 64x16 single face. This is a scale proof, not an engine screenshot.", MUTED)
    for i, (name, wall, roof, height, single, caption) in enumerate(cases):
        x, y = (i % columns) * cell_w + 12, 110 + (i // columns) * cell_h
        box = box_image(wall, roof, height=height, single=single)
        label(draw, (x, y), name)
        sheet.paste(box, (x, y + 22))
        sheet.paste(enlarged(box, 2), (x + 90, y + 22))
        label(draw, (x, y + 184), caption, MUTED)
    path = OUT / "review_on_box.png"
    emit_png(sheet, path, check)
    return {path.name: "All building/container/car surfaces and all roof maps on nearest-sampled isometric boxes; native and x2."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Read-only regeneration and asset assertions")
    args = parser.parse_args()
    textures = build()
    validate(textures, disk=args.check)
    if not args.check:
        OUT.mkdir(parents=True, exist_ok=True)
    for name, entry in textures.items():
        emit_png(entry["tile"].image(), OUT / f"{name}.png", args.check)
    artifacts = previews(textures, args.check)
    artifacts.update(on_boxes(textures, args.check))
    manifest = {"set": "A", "palette_hex": PALETTES, "textures": [], "preview_files": artifacts}
    for name, entry in textures.items():
        path = OUT / f"{name}.png"
        t = entry["tile"]
        manifest["textures"].append({
            "file": path.name, "size_px": [t.width, t.height], "mode": "RGB",
            "bytes": path.stat().st_size, "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "repeat": entry["repeat"], "storey_px": entry["storey_px"],
            **{key: entry[key] for key in ("storey_rect_px", "cornice_rect_px") if key in entry},
            "materials": entry["materials"], "description": entry["description"],
            "colors_used": len(np.unique(t.pixels.reshape(-1, 3), axis=0)),
        })
    emit_bytes(OUT / "manifest.json", (json.dumps(manifest, indent=2) + "\n").encode(), args.check)
    validate(textures, disk=True)
    # A second full render verifies byte identity, including review images.
    for name, entry in build().items():
        emit_png(entry["tile"].image(), OUT / f"{name}.png", True)
    previews(build(), True)
    on_boxes(build(), True)
    files = [f"{name}.png" for name in textures] + list(artifacts) + ["manifest.json"]
    report = {
        "status": "pass", "runtime_textures": len(textures), "review_images": len(artifacts),
        "dimensions_rgb_palettes": "pass", "pattern_and_scale_assertions": "pass",
        "byte_identical_second_render": "pass",
        "edge_method": "Wrap contrast versus internal transitions plus structural assertions; not duplicated border pixels.",
        "edges": {f"{n}.png": edge_metrics(e["tile"].pixels) for n, e in textures.items() if e["repeat"] == "xy"},
        "facade_brick": {
            "storey_px": 7, "storeys": 4, "cornice_px": 4,
            "storey_rect_px": textures["facade_brick"]["storey_rect_px"],
            "full_face_x_wrap": edge_metrics(textures["facade_brick"]["tile"].pixels)["x_wrap_mean"],
            "storey_edges": edge_metrics(textures["facade_brick"]["tile"].pixels[4:11]),
            "four_identical_storeys_frames_sashes_sills_string_courses": "pass",
        },
        "sha256": {name: hashlib.sha256((OUT / name).read_bytes()).hexdigest() for name in files},
        "limits": ["Shopfront is single/clamp; its repeated preview is diagnostic only.",
                   "Brick facade: tile the 7px storey region vertically; the top 4px cornice is a separate cap.",
                   "Box composites approximate scale; engine UV, lighting and bloom are untested."],
    }
    emit_bytes(OUT / "validation.json", (json.dumps(report, indent=2) + "\n").encode(), args.check)
    if args.check:
        assert not list(OUT.glob("modern_*.png")), "Legacy prefixed PNGs remain"
    print(f"{'Checked byte-identical' if args.check else 'Wrote and re-rendered'} 20 textures, {len(artifacts)} reviews, manifest.json and validation.json")


if __name__ == "__main__":
    main()
