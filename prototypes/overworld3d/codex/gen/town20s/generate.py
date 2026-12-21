"""Jazz-age Overworld faces. Integer pixels only; deterministic, no noise/dither.

Run with /home/kolache/art-tools/venv/bin/python. Facades are 32x28:
four 7-texel storeys at 24 texels/unit, with 2x3 sash windows.
Shopfront/cornice are horizontal bands; other surfaces wrap on both axes.
"""
from pathlib import Path
import argparse
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[5]
OUT = ROOT / 'packages/client/public/overworld3d/m'
BRICK = ['#57434c', '#795049', '#9d6150', '#b77b59', '#d39b6b']
BROWN = ['#54434b', '#79584f', '#9b745a', '#b38e68', '#cfad7f']
STONE = ['#736868', '#9d917d', '#c4b494', '#e3cf9f']
GLASS = ['#253b47', '#3c5961', '#73928c', '#c2b18a']
SLATE = ['#303441', '#444958', '#596373', '#78828c', '#a2a49d']
GOLD = ['#6f5142', '#aa7c49', '#d1ad65', '#edce86']
GREEN = ['#263c3b', '#3e5750', '#638074', '#a8ad8d']
made = {}

def canvas(size, color):
    im = Image.new('RGB', size, color)
    return im, ImageDraw.Draw(im)

def save(name, im):
    assert im.mode == 'RGB'
    im.save(OUT / ('twenties_' + name + '.png'))
    made[name] = im

def masonry(size, brown=False):
    ramp = BROWN if brown else BRICK
    im, d = canvas(size, ramp[1])
    bw, bh = (8, 4) if brown else (4, 2)
    # Repeating coursed blocks, colour changes are whole bricks, never scatter.
    for row, y in enumerate(range(0, size[1], bh)):
        for col, x in enumerate(range(-bw, size[0] + bw, bw)):
            x += (row % 2) * (bw // 2)
            tone = [2, 2, 3, 2][(col + row * 3) % 4]
            d.rectangle((x, y, x + bw - 2, y + bh - 2), fill=ramp[tone])
    return im

for name, brown in [('brownstone', True), ('brick', False)]:
    save(name, masonry((32, 32), brown))
    im = masonry((32, 28), brown); d = ImageDraw.Draw(im)
    if brown:
        # Align ashlar joints to the seven-pixel floor rhythm, not a four-pixel
        # masonry course that would drift through the lintels on every floor.
        for y in range(0, 28, 7):
            d.rectangle((0, y, 31, y + 6), fill=BROWN[2])
            d.line((0, y + 6, 31, y + 6), fill=BROWN[1])
            for x in range(0, 32, 8):
                d.line((x + 7, y, x + 7, y + 5), fill=BROWN[1])
                d.line((x, y, x + 5, y), fill=BROWN[3])
    for row, y in enumerate(range(0, 28, 7)):
        for col, x in enumerate(range(0, 32, 8)):
            # Four-pixel stone lintel/sill framing a two-by-three sash.
            d.line((x + 1, y + 1, x + 4, y + 1), fill=STONE[3 if brown else 2])
            d.rectangle((x + 2, y + 2, x + 3, y + 4), fill=GLASS[0])
            d.point((x + 3, y + 2), fill=GLASS[1])
            d.line((x + 2, y + 3, x + 3, y + 3), fill=STONE[1])
            d.point((x + 3, y + 4), fill=GLASS[2])
            if (row * 3 + col) % 7 == 4:
                d.line((x + 2, y + 4, x + 3, y + 4), fill=GOLD[2])
            d.line((x + 1, y + 5, x + 4, y + 5), fill=STONE[2])
            if brown:
                d.line((x + 6, y + 1, x + 6, y + 5), fill=BROWN[3])
    save('facade_' + name, im)

im, d = canvas((32, 7), GREEN[0])
for x in range(0, 32, 8):
    # Gilt fascia with a stepped deco cartouche; transom, display, recessed door.
    d.line((x, 0, x + 7, 0), fill=GOLD[2])
    d.line((x + 2, 1, x + 4, 1), fill=GOLD[1])
    d.point((x + 3, 1), fill=GOLD[3])
    d.line((x, 2, x + 7, 2), fill=GREEN[2])
    d.rectangle((x + 1, 3, x + 4, 5), fill=GLASS[1])
    d.line((x + 1, 3, x + 4, 3), fill=GLASS[2])
    d.line((x + 2, 4, x + 2, 5), fill=GREEN[0])
    d.line((x + 6, 3, x + 6, 6), fill=GLASS[0])
    d.point((x + 6, 5), fill=GOLD[2])
    d.line((x, 6, x + 4, 6), fill=GREEN[1])
    d.line((x, 3, x, 6), fill=GOLD[1])
save('shopfront', im)

im, d = canvas((32, 4), STONE[0])
d.line((0, 0, 31, 0), fill=STONE[3]); d.line((0, 1, 31, 1), fill=STONE[2])
for x in range(0, 32, 4): d.rectangle((x, 2, x + 1, 2), fill=STONE[1])
save('cornice', im)

im, d = canvas((32, 32), SLATE[0])
for row, y in enumerate(range(0, 32, 4)):
    for col, x in enumerate(range(-4, 36, 4)):
        x += (row % 2) * 2
        tone = [1, 2, 2, 1][(col + row) % 4]
        d.rectangle((x, y, x + 2, y + 2), fill=SLATE[tone])
        d.line((x, y + 2, x + 2, y + 2), fill=SLATE[3])
save('roof_slate', im)

TAR = ['#2e303b', '#3c3e48', '#484c53', '#626466']
im, d = canvas((32, 32), TAR[1])
for y in range(0, 32, 16):
    for x in range(0, 32, 8):
        d.rectangle((x + 1, y + 1, x + 7, y + 15), fill=TAR[1 + (x // 8 + y // 16) % 2])
        d.line((x, y, x + 7, y), fill=TAR[0])
        d.line((x, y, x, y + 15), fill=TAR[0])
        d.line((x + 1, y + 1, x + 1, y + 14), fill=TAR[2])
# One rectangular overlapping repair, not random gravel or baked shadows.
d.rectangle((18, 10, 23, 14), fill=TAR[0]); d.rectangle((19, 11, 23, 14), fill=TAR[2])
save('roof_tar', im)

im, d = canvas((32, 16), '#40434b')
# Asphalt with broad repaired islands and cobbled gutters. Travel runs along X.
for rect in [(2, 5, 8, 7), (18, 9, 26, 11), (12, 5, 19, 6)]:
    d.rectangle(rect, fill='#494c53')
for y0 in [0, 13]: d.rectangle((0, y0, 31, y0 + 2), fill=STONE[0])
for y in [0, 13]:
    for i, x in enumerate(range(-4, 36, 4)):
        x += 2 if y % 2 else 0
        d.rectangle((x, y, x + 2, y + 1), fill=STONE[1])
        if i % 3 == 1: d.line((x, y, x + 2, y), fill=STONE[2])
        d.line((x, y + 2, x + 2, y + 2), fill=STONE[0])
save('street', im)

im, d = canvas((32, 32), GREEN[0])
for x in range(0, 32, 8):
    d.rectangle((x, 0, x + 3, 31), fill=STONE[2])
    d.line((x, 0, x, 31), fill=STONE[3])
    d.line((x + 4, 0, x + 4, 31), fill=GREEN[1])
save('awning', im)

credits = OUT / 'CREDITS.md'
existing = credits.read_text() if credits.exists() else '# Material credits\n'
lines = [line for line in existing.splitlines() if not line.startswith('- `twenties_')]
lines += ['', *[f'- `twenties_{name}.png`: generated by script (`prototypes/overworld3d/codex/gen/town20s/generate.py`).' for name in made]]
credits.write_text('\n'.join(lines) + '\n')

parser = argparse.ArgumentParser()
parser.add_argument('--job', type=Path, default=ROOT.parents[1] / 'codex-jobs/town2')
job = parser.parse_args().job; job.mkdir(parents=True, exist_ok=True)

def tiled(im, size):
    result = Image.new('RGB', size)
    for y in range(0, size[1], im.height):
        for x in range(0, size[0], im.width): result.paste(im, (x, y))
    return result

pairs = [('facade_brownstone', 'modern_facade_brick'), ('facade_brick', 'modern_facade_brick'),
         ('shopfront', 'modern_shopfront'), ('roof_tar', 'modern_roof_flat'),
         ('roof_slate', 'roof_terra'), ('cornice', 'plaster_cream'),
         ('street', 'modern_asphalt'), ('brick', 'modern_brick_red'),
         ('brownstone', 'modern_brick_brown'), ('awning', 'cyber_facade_mega')]
for scale in [4, 8]:
    cw, ch = 64 * scale + 24, 32 * scale + 32
    sheet, d = canvas((cw * 2, ch * len(pairs)), '#232631')
    for row, (a, b) in enumerate(pairs):
        for col, (label, im) in enumerate([(f'twenties_{a}', made[a]), (b, Image.open(OUT / (b + '.png')))]):
            x, y = col * cw + 12, row * ch
            d.text((x, y + 6), f'{label} | {im.width}x{im.height} | x{scale}', fill='#e3cf9f')
            sheet.paste(tiled(im, (64, 32)).resize((64 * scale, 32 * scale), Image.Resampling.NEAREST), (x, y + 24))
    sheet.save(job / f'contact-x{scale}.png')

baseline, d = canvas((1100, 760), '#21232c')
for i, name in enumerate(['modern_facade_brick', 'cyber_facade_mega', 'roof_terra', 'plaster_cream']):
    im = Image.open(OUT / (name + '.png')).convert('RGB')
    w, h = min(im.width, 64), min(im.height, 40)
    x, y = (i % 2) * 550, (i // 2) * 380
    d.text((x + 10, y + 5), name + ' native crop at x8', fill='white')
    baseline.paste(im.crop((0, 0, w, h)).resize((w * 8, h * 8), Image.Resampling.NEAREST), (x + 10, y + 30))
baseline.save(job / 'baseline-x8.png')
print(f'Generated {len(made)} textures and x4/x8 contact sheets.')
