"""64px cliff faces: integer polygons, small hue-shifted ramps, horizontal wrapping.

Run with /home/kolache/art-tools/venv/bin/python generate.py --job-dir <preview-dir>.
The full image maps to the exposed height (normally .7 cells); U repeats per cell.
No random noise, filters, antialiasing or directional face lighting is used.
"""

import argparse
import base64
import json
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[5]
ASSETS = ROOT / "packages/client/public/overworld3d"
OUT = ASSETS / "m"
N = 64

# Dark joints -> cool shadow -> neutral body -> warm edge. Each material has 3–6 tones.
STONE = ["#4f4c50", "#6c6663", "#857c71", "#9c9383", "#b5aa96", "#c5baa5"]
SAND = ["#71605b", "#94755e", "#b3916a", "#c4a779", "#d1b98a", "#dfc99a"]
SNOW_ROCK = ["#505663", "#686e78", "#858991", "#a1a2a4", "#b8b7b1", "#cbc7bb"]
BASALT = ["#34343e", "#46454d", "#56545a", "#686361", "#7b7268", "#938374"]
EARTH = ["#4d4546", "#65554d", "#7e6854", "#958061", "#b09a74", "#c1ad86"]
CAVE = ["#41434e", "#565965", "#6b707b", "#858995", "#a0a1a8", "#b4b2b3"]
WASTE = ["#565157", "#6d6562", "#867a6b", "#9d8e77", "#b4a389", "#c6b69a"]
GRASS = ["#354e35", "#4d6638", "#668143", "#899755"]
ICE = ["#8292ac", "#aebcd8", "#dce4f2", "#f2f6fc"]


class Face:
    def __init__(self, palette):
        self.p = palette
        self.im = Image.new("RGB", (N, N), palette[2])
        self.d = ImageDraw.Draw(self.im)

    def poly(self, points, color):
        for dx in (-N, 0, N):
            self.d.polygon([(x + dx, y) for x, y in points], fill=color)

    def line(self, points, color):
        for dx in (-N, 0, N):
            self.d.line([(x + dx, y) for x, y in points], fill=color, width=1)

    def below(self, points, color):
        self.poly(points + [(points[-1][0], N), (points[0][0], N)], color)


# Authored, periodic bedding planes. Ends have the same height and a flat run
# across the seam; internal terraces are stepped rather than smooth/noisy.
BEDS = [
    [(0, 12), (8, 12), (12, 10), (24, 10), (29, 13), (42, 13), (47, 11), (56, 11), (60, 12), (64, 12)],
    [(0, 24), (6, 24), (12, 21), (25, 21), (30, 23), (39, 23), (46, 26), (54, 26), (59, 24), (64, 24)],
    [(0, 35), (10, 35), (17, 38), (28, 38), (34, 34), (46, 34), (52, 32), (57, 32), (61, 35), (64, 35)],
    [(0, 47), (7, 47), (13, 44), (22, 44), (30, 48), (41, 48), (48, 46), (56, 46), (61, 47), (64, 47)],
    [(0, 57), (8, 57), (14, 55), (27, 55), (33, 58), (43, 58), (50, 56), (58, 56), (62, 57), (64, 57)],
]


def bedrock(palette):
    f = Face(palette)
    for i, bed in enumerate(BEDS):
        f.below(bed, palette[[3, 2, 3, 2, 1][i]])
        f.line(bed, palette[1 if i < 4 else 0])
        # Interrupted one-pixel bedding bevels, never a broad shaded facet.
        for start, end in ((1, 4), (6, 8)):
            f.line([(x, y + 1) for x, y in bed[start:end]], palette[4 if i < 3 else 3])
    for points in [
        [(18, 11), (18, 14), (15, 18), (15, 21)],
        [(49, 12), (47, 17), (49, 20)],
        [(34, 24), (36, 28), (34, 34)],
        [(8, 35), (6, 39), (9, 44)],
        [(53, 34), (53, 39), (49, 45)],
        [(26, 47), (24, 51), (27, 55)],
    ]:
        f.line(points, palette[1])
    for x, y, w in [(5, 18, 7), (27, 17, 12), (43, 29, 10), (18, 31, 8), (30, 42, 9), (3, 52, 8), (42, 53, 7)]:
        f.line([(x, y), (x + w, y), (x + w + 2, y - 1)], palette[2 if y < 48 else 1])
    return f


def soil_cap(f, palette, grassy=False):
    edge = [(0, 8), (5, 8), (8, 10), (16, 10), (20, 7), (28, 7), (32, 9), (43, 9), (47, 7), (55, 7), (59, 8), (64, 8)]
    f.poly([(0, 0), (64, 0)] + list(reversed(edge)), palette[2])
    f.line(edge, palette[0])
    f.line([(0, 3), (8, 3), (11, 4), (20, 4), (23, 2), (38, 2), (42, 4), (53, 4), (57, 3), (64, 3)], palette[3])
    if grassy:
        grass = [(0, 3), (6, 3), (8, 5), (12, 5), (14, 3), (24, 3), (27, 4), (34, 4), (37, 2), (43, 2), (47, 4), (56, 4), (59, 3), (64, 3)]
        f.poly([(0, 0), (64, 0)] + list(reversed(grass)), GRASS[1])
        f.line(grass, GRASS[0])
        for x, w in [(-3, 7), (9, 5), (23, 8), (39, 5), (51, 6)]:
            f.line([(x, 0), (x + w, 0)], GRASS[2])
            f.line([(x + 2, 1), (x + w - 1, 1)], GRASS[2])


def strata():
    f = bedrock(STONE)
    soil_cap(f, EARTH)
    return f.im


def sandstone():
    f = bedrock(SAND)
    # Thin warm sediment veins, kept continuous across the horizontal join.
    for bed in BEDS[:4]:
        f.line([(x, y + 4) for x, y in bed], SAND[3])
    soil_cap(f, SAND)
    f.line([(0, 0), (64, 0)], SAND[5])
    return f.im


def snow():
    f = bedrock(SNOW_ROCK)
    edge = [(0, 8), (6, 8), (8, 10), (12, 10), (12, 13), (15, 13), (17, 9), (25, 9), (28, 7), (37, 7), (40, 9), (42, 14), (45, 14), (47, 10), (53, 10), (57, 8), (64, 8)]
    f.poly([(0, 0), (64, 0)] + list(reversed(edge)), ICE[2])
    f.line(edge, ICE[0])
    f.line([(x, y - 1) for x, y in edge], ICE[1])
    f.line([(0, 1), (10, 1), (14, 2), (23, 2), (28, 0), (36, 0), (42, 2), (52, 2), (57, 1), (64, 1)], ICE[3])
    return f.im


def basalt():
    f = Face(BASALT)
    # Unequal columns, with oblique contraction joints at different heights.
    boundaries = [-5, 6, 17, 26, 39, 49, 59]
    for i, (a, b) in enumerate(zip(boundaries, boundaries[1:] + [69])):
        seam = [(a, 6), (a, 17), (a + 1, 21), (a + 1, 37), (a - 1, 42), (a - 1, 56), (a, 63)]
        right = [(x + b - a, y) for x, y in seam]
        f.poly(seam + list(reversed(right)), BASALT[2 + i % 2])
        f.line(seam, BASALT[0])
        f.line([(x + 1, y) for x, y in seam], BASALT[3])
        for y in (19 + (i * 7) % 13, 43 + (i * 3) % 9):
            f.line([(a + 1, y), (a + 4, y + 2), (b - 1, y + 1)], BASALT[1])
            f.line([(a + 2, y + 1), (a + 4, y + 3), (b - 2, y + 2)], BASALT[3])
    f.below(BEDS[-1], BASALT[1])
    for x, y, w in [(3, 58, 8), (18, 60, 5), (35, 57, 7), (47, 61, 9)]:
        f.poly([(x, y), (x + 2, y - 2), (x + w, y - 1), (x + w + 2, y + 2), (x, y + 2)], BASALT[2])
    soil_cap(f, BASALT[0:2] + [BASALT[4], BASALT[5]])
    return f.im


def earth():
    f = Face(EARTH)
    # Broad compacted clods, not masonry blocks or point noise.
    for points, tone in [
        ([(-6, 10), (8, 11), (14, 17), (10, 24), (-4, 22)], 3),
        ([(20, 9), (38, 12), (41, 19), (32, 23), (19, 19)], 3),
        ([(49, 14), (58, 12), (68, 19), (65, 27), (50, 25)], 1),
        ([(5, 29), (17, 25), (29, 29), (24, 35), (12, 38), (4, 35)], 3),
        ([(34, 28), (49, 26), (56, 33), (52, 41), (40, 42), (32, 36)], 1),
        ([(-7, 42), (5, 39), (15, 43), (24, 41), (33, 46), (29, 52), (11, 50), (3, 54), (-7, 51)], 1),
    ]:
        f.poly(points, EARTH[tone])
    f.below(BEDS[-1], EARTH[0])
    for x, y, w in [(-3, 55, 10), (13, 57, 11), (29, 54, 8), (43, 56, 12), (55, 61, 8)]:
        pts = [(x, y + 3), (x + 2, y), (x + w - 2, y - 1), (x + w, y + 2), (x + w - 2, y + 5), (x + 2, y + 5)]
        f.poly(pts, EARTH[1])
        f.line(pts[:3], EARTH[2])
    for path in [
        [(10, 6), (10, 12), (13, 16), (12, 22), (16, 28), (16, 32)],
        [(12, 19), (8, 23), (7, 27)],
        [(37, 6), (36, 14), (32, 19), (33, 26), (30, 31), (31, 36)],
        [(33, 23), (39, 27), (41, 32)],
        [(56, 5), (54, 10), (56, 16), (53, 21)],
    ]:
        f.line([(x + 1, y) for x, y in path], EARTH[0])
        f.line(path, EARTH[4])
    soil_cap(f, EARTH, grassy=True)
    return f.im


def rubble(f):
    f.below([(0, 32), (8, 32), (14, 28), (26, 29), (32, 34), (44, 33), (53, 30), (60, 32), (64, 32)], f.p[1])
    for x, y, w, h, tone in [(-6, 33, 19, 13, 3), (12, 30, 17, 16, 2), (28, 35, 23, 13, 3), (50, 30, 16, 17, 2), (-2, 47, 20, 16, 2), (17, 46, 17, 18, 2), (33, 48, 25, 14, 2), (57, 47, 12, 17, 3)]:
        pts = [(x, y + h - 2), (x + 2, y + 2), (x + w - 5, y), (x + w, y + 4), (x + w - 2, y + h), (x + 4, y + h)]
        f.poly(pts, f.p[tone])
        f.line(pts[1:3], f.p[tone + 1])
        f.line(pts[3:] + pts[:1], f.p[0])
    f.below([(0, 62), (8, 62), (12, 61), (25, 61), (29, 63), (43, 63), (49, 62), (64, 62)], f.p[0])


def cave():
    f = Face(CAVE)
    rubble(f)
    for pts, tone in [
        ([(-5, -2), (11, -2), (16, 8), (11, 20), (1, 24), (-5, 17)], 2),
        ([(13, -2), (33, -2), (37, 8), (30, 14), (18, 11)], 3),
        ([(36, -2), (53, -2), (56, 11), (46, 18), (38, 12)], 2),
        ([(55, -2), (69, -2), (70, 16), (60, 25), (53, 17)], 3),
        ([(16, 14), (29, 16), (35, 24), (28, 33), (12, 31), (9, 25)], 3),
        ([(37, 16), (47, 20), (51, 29), (44, 35), (32, 32), (37, 25)], 2),
    ]:
        f.poly(pts, CAVE[tone])
        f.line(pts[1:] + pts[:1], CAVE[1])
        f.line([(x + 1, y + 1) for x, y in pts[1:3]], CAVE[tone + 1])
    return f.im


def wasteland():
    f = Face(WASTE)
    f.poly([(0, 0), (64, 0), (64, 17), (49, 16), (39, 22), (25, 18), (12, 21), (0, 17)], WASTE[3])
    rubble(f)
    for path in [
        [(-4, 9), (5, 9), (11, 14), (21, 12), (29, 16), (38, 13), (47, 17), (56, 12), (60, 9), (68, 9)],
        [(11, 14), (10, 21), (15, 26), (15, 30)],
        [(21, 12), (24, 6), (22, 0)],
        [(38, 13), (37, 6), (42, 1)],
        [(47, 17), (44, 24), (48, 29)],
        [(56, 12), (54, 5), (56, 0)],
    ]:
        f.line(path, WASTE[0])
        f.line([(x, y + 1) for x, y in path], WASTE[4])
    f.line([(0, 1), (9, 1), (14, 3), (20, 3)], WASTE[4])
    f.line([(26, 1), (34, 1)], WASTE[4])
    f.line([(59, 1), (64, 1)], WASTE[4])
    return f.im


MAKERS = dict(strata=strata, sandstone=sandstone, snow=snow, basalt=basalt, earth=earth, cave=cave, wasteland=wasteland)
GROUND = dict(strata="rock", sandstone="sand", snow="snow", basalt="ash", earth="grass@summer", cave="rock_dark", wasteland="cracked")


def preview(job, images):
    job.mkdir(parents=True, exist_ok=True)
    meta = json.loads((ASSETS / "ground.json").read_text())
    atlas = Image.open(ASSETS / "ground.png")
    limestone = Image.open(OUT / "limestone.png").resize((256, 256), Image.Resampling.NEAREST)
    ashlar = Image.open(OUT / "ashlar.png").resize((256, 256), Image.Resampling.NEAREST)
    rows = []
    for name, im in images.items():
        data = base64.b64encode((OUT / f"cliff_{name}.png").read_bytes()).decode()
        rows.append(f'<section><h2>cliff_{name}</h2><div class="tiles" style="background-image:url(data:image/png;base64,{data})"></div></section>')
        # x8 review beside the named references; ground is a native 64px crop.
        sheet = Image.new("RGB", (1312, 840), "#25272c")
        d = ImageDraw.Draw(sheet)
        d.text((8, 8), f"cliff_{name}: 8x", fill="white")
        d.text((528, 8), "limestone: 8x / ashlar: 4x", fill="white")
        d.text((792, 8), GROUND[name] + ": 8x crop", fill="white")
        sheet.paste(im.resize((512, 512), Image.Resampling.NEAREST), (8, 32))
        sheet.paste(limestone, (528, 32))
        sheet.paste(ashlar, (528, 288))
        y = meta["layers"].index(GROUND[name]) * meta["size"]
        sheet.paste(atlas.crop((0, y, 64, y + 64)).resize((512, 512), Image.Resampling.NEAREST), (792, 32))
        d.text((8, 560), "4x, three repeats (joins at 264 and 520px)", fill="white")
        for x in (8, 264, 520):
            sheet.paste(im.resize((256, 256), Image.Resampling.NEAREST), (x, 580))
        sheet.save(job / f"review_{name}.png")
    (job / "preview.html").write_text('<!doctype html><meta charset="utf-8"><title>Cliff faces</title><style>body{background:#25272c;color:#ede4d5;font:16px system-ui;margin:24px}h2{font-size:16px}.tiles{width:768px;height:256px;background-size:256px 256px;image-rendering:pixelated}section{margin:24px 0}</style><h1>Cliff faces</h1><p>64 × 64 pixels, nearest-neighbour 4×, three horizontal repeats. Full height spans one exposed cliff face.</p>' + "\n".join(rows) + '\n')
    (job / "CREDITS.md").write_text("# Preview credits\n\n" + "\n".join(f"- `review_{name}.png`: generated by script; cliff face from `generate.py`, existing limestone, ashlar and ground atlas shown for comparison." for name in images) + "\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--job-dir", type=Path, help="also write a standalone 4x tiled HTML preview and 8x review sheets")
    args = parser.parse_args()
    images = {name: make() for name, make in MAKERS.items()}
    for name, im in images.items():
        assert im.size == (64, 64) and im.mode == "RGB"
        assert len(im.getcolors()) <= 14, name
        im.save(OUT / f"cliff_{name}.png")
    if args.job_dir:
        preview(args.job_dir, images)
    print(f"Generated {len(images)} cliff textures (64x64 RGB, integer pixels).")


if __name__ == "__main__":
    main()
