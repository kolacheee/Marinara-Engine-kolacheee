#!/usr/bin/env python3
"""Set A only. Run with /home/kolache/art-tools/venv/bin/python -B modern_generate.py.

Integer drawing, explicit hue-shifted palettes, fixed motifs, no noise or filtering.
Only writes modern_* files in ../modern; --check validates without writing.
"""

import argparse
import hashlib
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
    "shingles_grey": ["4f555e", "636972", "747b80", "878c8a", "999d94"],
    "shingles_brown": ["5e5656", "75665b", "877362", "9b826b", "ac9379"],
    "roof_flat": ["737b7b", "89908b", "999e94", "afb0a2", "bdbbac"],
    "asphalt": ["535e66", "606970", "6b7376", "7e8583", "5b656c"],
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
    # Explicit exception in brief: two 16px storeys, 3px sash glazing.
    t = brick("brick_red", 64, 32, 4, 2)
    for floor in range(2):
        y = floor * 16
        t.rect(0, y + 15, 64, 1, "brick_red", 1)
        for bay in range(8):
            x = bay * 8 + 2
            t.rect(x, y + 3, 5, 10, "trim", 1)
            t.rect(x + 1, y + 4, 3, 8, "glass", 0)
            t.rect(x + 1, y + 4, 3, 3, "glass", 1 + ((bay + floor) % 3 == 0))
            t.rect(x + 1, y + 8, 3, 3, "glass", 1)
            t.rect(x, y + 7, 5, 1, "trim", 1)
            t.rect(x, y + 3, 5, 1, "trim", 2)
            t.rect(x - 1, y + 12, 7, 1, "trim", 2)
            t.rect(x - 1, y + 13, 7, 1, "brick_red", 0)
    return t


def facade_office():
    t = Tile(64, 32, "metal", 1)
    lit = {(2, 0), (11, 0), (5, 1), (13, 2), (1, 3), (9, 3)}
    for floor in range(4):
        y = floor * 8
        t.rect(0, y + 6, 64, 1, "metal", 0)
        t.rect(0, y + 7, 64, 1, "metal", 2)
        for bay in range(16):
            x = bay * 4 + 1
            is_lit = (bay, floor) in lit
            material = "lit_glass" if is_lit else "glass"
            tone = 1 if is_lit else 1 + ((bay + 2 * floor) % 5 == 0)
            t.rect(x, y, 3, 6, material, tone)
            t.rect(x, y, 3, 1, material, 0)
            if is_lit:
                t.rect(x, y + 4, 3, 1, material, 2)
            elif (bay + floor) % 4 == 0:
                t.rect(x, y + 4, 3, 1, material, 3)
    return t


def facade_concrete():
    t = Tile(64, 32, "concrete", 2)
    for floor in range(4):
        y = floor * 8
        t.rect(0, y, 64, 1, "concrete", 3)
        for bay in range(8):
            x = bay * 8
            t.rect(x, y + 1, 1, 6, "concrete", 1)
            t.rect(x + 1, y + 2, 7, 3, "glass", 1)
            t.rect(x + 1, y + 2, 7, 1, "glass", 0)
            t.rect(x + 4, y + 2, 1, 3, "metal", 1)
            if (bay + floor) % 3 == 0:
                t.rect(x + 5, y + 3, 3, 1, "glass", 2)
            # Alternating projecting balconies; 1px rail and slab, no cast shadow.
            if bay % 2 == 0:
                t.rect(x + 1, y + 5, 7, 1, "metal", 0)
                for post in (1, 4, 7):
                    t.rect(x + post, y + 6, 1, 1, "metal", 1)
                t.rect(x + 1, y + 7, 7, 1, "concrete", 3)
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
    tones = (2, 2, 3, 1, 2, 3, 2, 1)
    for row in range(8):
        for col in range(4):
            x, y = col * 8 + (row % 2) * 4, row * 4
            tone = tones[(col + row * 3) % 8]
            t.rect(x, y, 8, 3, material, tone)
            t.rect(x, y + 2, 1, 1, material, 0)  # Three-tab cutout.
            t.rect(x + 4, y + 2, 1, 1, material, 0)
            t.rect(x + 1, y, 2, 1, material, min(4, tone + 1))
    return t


# Sparse hand-placed chips: clusters represent physical aggregate, not noise dither.
CHIPS = ((4, 6), (19, 3), (36, 8), (54, 4), (11, 20), (29, 16),
         (46, 22), (60, 17), (2, 35), (22, 30), (39, 38), (56, 32),
         (13, 47), (31, 51), (49, 48), (61, 58), (7, 60), (43, 61))


def roof_flat():
    t = Tile(64, 64, "roof_flat", 2)
    for x, y in ((11, 18), (43, 47)):
        t.rect(x, y, 10, 7, "roof_flat", 1)
        t.rect(x + 1, y + 1, 8, 5, "roof_flat", 2)
    for i, (x, y) in enumerate(CHIPS):
        t.rect(x, y, 2, 1, "roof_flat", 3)
        if i % 3 == 0:
            t.rect(x + 1, y + 1, 1, 1, "roof_flat", 4)
    # Membrane roll laps; actual material seams, not a directional light gradient.
    for x in (0, 32):
        t.rect(x, 0, 1, 64, "roof_flat", 0)
    t.rect(0, 0, 32, 1, "roof_flat", 0)
    t.rect(32, 32, 32, 1, "roof_flat", 0)
    return t


def asphalt():
    t = Tile(64, 64, "asphalt", 1)
    # A quiet, stepped resurfacing patch, kept away from the tile boundaries.
    t.rect(32, 34, 20, 13, "asphalt", 0)
    t.rect(31, 37, 22, 7, "asphalt", 0)
    t.rect(33, 35, 18, 11, "asphalt", 4)
    t.rect(32, 38, 20, 5, "asphalt", 4)
    for i, (x, y) in enumerate(CHIPS):
        t.rect(x, y, 1 + (i % 3 == 0), 1, "asphalt", 2)
        if i % 4 == 0:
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
        "Two 16px storeys, eight 3px-wide sash panes per storey, cream frames and sills.", storey=16)
    add("facade_office", facade_office(), ["metal", "glass", "lit_glass"],
        "Curtain wall; 3px glass, 1px mullions; six of 64 panes lit warm.", storey=8)
    add("facade_concrete", facade_concrete(), ["concrete", "glass", "metal"],
        "Concrete apartments with ribbon glazing and alternating railed balconies.", storey=8)
    add("shopfront", shopfront(), ["trim", "awning", "metal", "glass", "concrete"],
        "Single storefront: blank sign, sage awning stub, display glazing and central door.", repeat="single")
    for name in ("shingles_grey", "shingles_brown"):
        add(name, shingles(name), [name], "Staggered asphalt shingle strips with small tab cutouts.")
    add("roof_flat", roof_flat(), ["roof_flat"], "Membrane roof, offset roll seams, two repairs and sparse gravel.")
    add("asphalt", asphalt(), ["asphalt"], "Muted road aggregate with a stepped resurfacing patch.")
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
        if disk:
            with Image.open(OUT / f"modern_{name}.png") as im:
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
    print("PASS: 20 textures, dimensions, RGB, explicit palettes, board/brick pitch, parking joins, blank sign, neutral paint" +
          (", saved PNGs match regeneration" if disk else ""))


FONT = ImageFont.load_default(size=13)
BG, INK, MUTED = "#282f32", "#e2d6bc", "#a9b5b4"


def label(draw, xy, message, color=INK):
    draw.text(xy, message, fill=color, font=FONT)


def enlarged(im, factor):
    return im.resize((im.width * factor, im.height * factor), Image.Resampling.NEAREST)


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


def previews(textures):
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
        path = OUT / f"modern_preview_{title}_x8.png"
        sheet.save(path)
        artifacts[path.name] = "Nearest-neighbour x8 comparison sheet with original plaster and roof reference crops."

    # Every repeating material gets a 3x3 neighbourhood; joins are not overdrawn.
    names = [name for name, e in textures.items() if e["repeat"] == "xy"]
    for page in range((len(names) + 5) // 6):
        subset = names[page * 6:page * 6 + 6]
        sheet = Image.new("RGB", (1216, 76 + ((len(subset) + 1) // 2) * 420), BG)
        draw = ImageDraw.Draw(sheet)
        label(draw, (16, 12), f"SET A / 3x3 REPEATS / PAGE {page + 1} / NEAREST x2")
        label(draw, (16, 36), "No seam masking. Small ticks outside the image mark the first tile boundary.", MUTED)
        for i, name in enumerate(subset):
            p = textures[name]["tile"].pixels
            im = enlarged(Image.fromarray(np.tile(p, (3, 3, 1))), 2)
            x, y = 16 + (i % 2) * 600, 76 + (i // 2) * 420
            label(draw, (x, y), name)
            sheet.paste(im, (x, y + 24))
            draw.line((x + p.shape[1] * 2, y + 19, x + p.shape[1] * 2, y + 22), fill=INK)
            draw.line((x - 5, y + 24 + p.shape[0] * 2, x - 2, y + 24 + p.shape[0] * 2), fill=INK)
        path = OUT / f"modern_preview_repeat_{page + 1}.png"
        sheet.save(path)
        artifacts[path.name] = "3x3 unmasked tile neighbourhoods at x2 for inspecting wrap joins."
    return artifacts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Read-only regeneration and asset assertions")
    args = parser.parse_args()
    textures = build()
    validate(textures, disk=args.check)
    if args.check:
        return
    OUT.mkdir(parents=True, exist_ok=True)
    for name, entry in textures.items():
        entry["tile"].image().save(OUT / f"modern_{name}.png")
    artifacts = previews(textures)
    manifest = {"set": "A", "palette_hex": PALETTES, "textures": [], "preview_files": artifacts}
    for name, entry in textures.items():
        path = OUT / f"modern_{name}.png"
        t = entry["tile"]
        manifest["textures"].append({
            "file": path.name, "size_px": [t.width, t.height], "mode": "RGB",
            "bytes": path.stat().st_size, "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "repeat": entry["repeat"], "storey_px": entry["storey_px"],
            "materials": entry["materials"], "description": entry["description"],
            "colors_used": len(np.unique(t.pixels.reshape(-1, 3), axis=0)),
        })
    (OUT / "modern_manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    validate(textures, disk=True)
    print(f"Wrote 20 textures, {len(artifacts)} preview sheets and modern_manifest.json to {OUT}")


if __name__ == "__main__":
    main()
