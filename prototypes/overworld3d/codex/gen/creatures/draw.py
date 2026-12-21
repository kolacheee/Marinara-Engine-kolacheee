"""Grid-authored creature sheets. Pillow only; no resampling in production sprites.

Run from any directory with the art-tools Python. Each 48x96 frame is drawn with
integer coordinates and a fixed indexed palette. Rows: down, left, right, up.
"""
from PIL import Image, ImageDraw
from inventory import ART, JOB

# Three material ramps, cool darks to warm lights. Index zero is transparent.
COLORS = ['#000000', '#211d20', '#3d3236', '#62505a', '#94817a', '#d2baa0',
          '#38242f', '#653137', '#984431', '#c56b3c', '#e6a454', '#f3d58d',
          '#33312d', '#5b5141', '#857451', '#b3a072', '#ded1a2',
          '#344a4e', '#58766d', '#849b7a', '#b8bf8e', '#e4dba7',
          '#293e39', '#3e6150', '#668163', '#91a477', '#c3cd94', '#e9e4b4',
          '#452d32', '#76513a', '#a98042', '#cba951', '#e4ce7e', '#f7e6b0',
          '#283744', '#3c5664', '#60858b', '#8baeb0', '#bad1c9', '#e9e9cc',
          '#313141', '#505565', '#7a8390', '#a5b2b6', '#d4dad0', '#f4efdc',
          '#44302e', '#795134', '#a97b3d', '#d3a54c', '#ebcc7d', '#f6e5b2']
INK, ASH0, ASH1, ASH2, ASH3 = 1, 2, 3, 4, 5
COAL, RUST, EMBER, FIRE, GOLD, GLOW = 6, 7, 8, 9, 10, 11
BARK0, BARK1, BARK2, BARK3, BARK4 = 12, 13, 14, 15, 16
MOSS0, MOSS1, MOSS2, MOSS3, MOSS4 = 17, 18, 19, 20, 21
PALETTE = [v for col in COLORS for v in bytes.fromhex(col[1:])]
PALETTE += [0] * (768 - len(PALETTE))


def canvas(size=(48, 96)):
    im = Image.new('P', size)
    im.putpalette(PALETTE)
    im.info['transparency'] = 0
    return im


def moth(facing, phase, flying):
    im = canvas()
    d = ImageDraw.Draw(im)
    # Wings are authored in local coordinates then projected at integer positions.
    # No rotated/resized bitmaps: foreshortening preserves the native pixel grid.
    cy = 70 + ([0, -1, 0][phase] if flying else 0)
    back = facing == 3
    side = facing in (1, 2)
    spread = ([1.0, 0.78, 0.34][phase] if flying else [0.64, 0.79, 0.52][phase])
    if not side:
        def pts(points, sign):
            return [(24 + sign * round(x * spread), cy + y) for x, y in points]
        for sign in (-1, 1):
            # Scalloped hindwings remain separate from pointed forewings.
            hind = [(1, 1), (11, 0), (15, 5), (14, 9), (12, 9), (11, 12),
                    (8, 11), (6, 13), (3, 10)]
            d.polygon(pts(hind, sign), fill=RUST, outline=INK)
            d.polygon(pts([(3, 3), (11, 3), (12, 7), (9, 10), (6, 9)], sign), fill=EMBER)
            d.line(pts([(4, 3), (7, 6), (9, 9)], sign), fill=FIRE)
            fore = [(2, 0), (7, -7), (17, -12), (19, -10), (18, -5),
                    (16, -3), (16, 0), (13, 2), (10, 5), (5, 4)]
            d.polygon(pts(fore, sign), fill=RUST, outline=INK)
            d.polygon(pts([(3, 0), (8, -6), (16, -10), (16, -6), (13, -2), (9, 3)], sign), fill=RUST)
            d.polygon(pts([(5, -1), (9, -6), (14, -8), (14, -5), (10, 0)], sign), fill=EMBER)
            d.line(pts([(6, -1), (10, -5), (14, -7)], sign), fill=FIRE)
            d.line(pts([(9, 2), (13, -2), (16, -5)], sign), fill=ASH2)
            d.line(pts([(4, 1), (8, -2), (15, -8)], sign), fill=RUST)
            d.line(pts([(7, 2), (10, 0), (15, -1)], sign), fill=COAL)
            d.line(pts([(13, -9), (17, -10)], sign), fill=FIRE)
            # A single bordered ember eyespot on each forewing, not noise/dither.
            x, y = pts([(11, -3)], sign)[0]
            if spread > .5:
                d.rectangle((x-1, y-1, x+1, y+1), fill=COAL)
                d.point((x, y), fill=GLOW)
        # Segmented abdomen, thorax ruff, tiny tucked legs.
        d.polygon([(22, cy-1), (26, cy-1), (26, cy+7), (24, cy+11), (22, cy+7)], fill=COAL, outline=INK)
        d.line([(24, cy+2), (24, cy+7)], fill=FIRE)
        for yy in (cy+3, cy+6):
            d.line([(22, yy), (26, yy)], fill=RUST)
        for sign in (-1, 1):
            d.line([(24+sign*2, cy), (24+sign*4, cy+3), (24+sign*4, cy+6)], fill=INK)
        d.polygon([(22, cy-6), (25, cy-6), (27, cy-4), (26, cy), (24, cy+2),
                   (21, cy), (20, cy-3)], fill=BARK2, outline=INK)
        d.line([(22, cy-4), (22, cy-1), (24, cy)], fill=BARK3)
        d.point((23, cy-4), fill=BARK4)
        d.rectangle((22, cy-8, 25, cy-6), fill=ASH0)
        if not back:
            d.point((22, cy-7), fill=GOLD)
            d.point((25, cy-7), fill=GOLD)
        # Feathered antennae point toward the head direction in each view.
        for sign in (-1, 1):
            d.line([(24+sign, cy-8), (24+sign*3, cy-11), (24+sign*5, cy-12)], fill=INK)
            d.point((24+sign*4, cy-12), fill=BARK3)
            d.point((24+sign*3, cy-13), fill=BARK2)
        if back:
            # Rear three-quarter view: dark folded shoulders obscure face and spots.
            d.line((22, cy-5, 25, cy-5), fill=ASH1)
            d.line((23, cy-3, 23, cy+3), fill=BARK1)
    else:
        wing_top = [-16, -12, -7][phase] if flying else [-11, -12, -11][phase]
        # Far wing, body and legs first; near wing overlaps the thorax naturally.
        d.polygon([(22, cy), (29, cy+wing_top-2), (34, cy+wing_top), (32, cy-2), (28, cy+5)], fill=ASH0, outline=INK)
        d.line([(19, cy+3), (18, cy+7), (15, cy+7)], fill=INK)
        d.line([(23, cy+4), (25, cy+8), (28, cy+8)], fill=INK)
        d.polygon([(16, cy), (22, cy-2), (31, cy+3), (33, cy+5), (27, cy+7), (21, cy+5)], fill=RUST, outline=INK)
        d.line([(24, cy+3), (28, cy+4)], fill=FIRE)
        d.polygon([(21, cy), (23, cy-9), (29, cy+wing_top), (34, cy+wing_top),
                   (36, cy+wing_top+3), (33, cy-2), (31, cy+3), (27, cy+6), (23, cy+5)], fill=RUST, outline=INK)
        d.polygon([(23, cy), (25, cy-7), (30, cy+wing_top+2), (33, cy+wing_top+2),
                   (31, cy-2), (27, cy+3)], fill=RUST)
        d.line([(24, cy), (28, cy-5), (31, cy+wing_top+3)], fill=FIRE)
        d.line([(27, cy+3), (31, cy), (33, cy-4)], fill=ASH2)
        d.rectangle((28, cy-5, 30, cy-3), fill=COAL)
        d.point((29, cy-4), fill=GLOW)
        d.polygon([(17, cy-4), (21, cy-4), (23, cy-1), (21, cy+3), (17, cy+2), (15, cy)], fill=BARK2, outline=INK)
        d.line((17, cy-2, 19, cy), fill=BARK4)
        d.rectangle((14, cy-5, 17, cy-2), fill=ASH0)
        d.point((14, cy-4), fill=GOLD)
        d.line([(15, cy-5), (13, cy-9), (10, cy-10)], fill=INK)
        d.line([(17, cy-5), (17, cy-10), (15, cy-12)], fill=BARK2)
        if facing == 2:
            im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return im


def tick(facing, phase):
    im = canvas()
    d = ImageDraw.Draw(im)
    side = facing in (1, 2)
    stride = [-2, 0, 2][phase]
    if not side:
        # Eight articulated legs, drawn behind the shell. Opposite tripods alternate.
        for sign in (-1, 1):
            for i in range(4):
                y = 65 + i*5
                step = stride * (1 if i % 2 == 0 else -1) * sign
                d.line([(24+sign*6, y+3), (24+sign*12, y-1),
                        (24+sign*16, y+step+2)], fill=INK, width=2)
                d.line([(24+sign*7, y+2), (24+sign*12, y),
                        (24+sign*15, y+step+2)], fill=BARK1)
        d.polygon([(19, 61), (27, 60), (32, 65), (33, 74), (30, 80),
                   (25, 83), (19, 80), (15, 73), (16, 66)], fill=MOSS0, outline=INK)
        d.polygon([(20, 62), (27, 62), (30, 66), (30, 74), (26, 79),
                   (20, 76), (17, 70)], fill=MOSS1)
        d.polygon([(20, 63), (25, 63), (27, 66), (27, 72), (23, 75), (19, 70)], fill=MOSS2)
        d.line([(20, 65), (22, 63), (25, 64)], fill=MOSS3)
        d.line([(29, 65), (30, 69), (29, 73)], fill=BARK1)
        d.line([(18, 73), (20, 76), (26, 78)], fill=MOSS0)
        # The hard brown scutum sits nearest the head; the soft abdomen has folds.
        shield_y = 76 if facing == 0 else 63
        d.polygon([(19, shield_y), (28, shield_y-1), (29, shield_y+3),
                   (25, shield_y+6), (20, shield_y+4)], fill=BARK0)
        d.polygon([(20, shield_y), (26, shield_y), (27, shield_y+3),
                   (23, shield_y+4)], fill=BARK1)
        d.line((21, shield_y+1, 25, shield_y+1), fill=BARK2)
        d.line([(19, 68), (18, 71), (20, 73)], fill=MOSS0)
        d.line([(28, 68), (29, 71), (28, 73)], fill=MOSS0)
        d.line((22, 67, 24, 67), fill=MOSS3)
        y = 80 if facing == 0 else 58
        d.polygon([(20, y), (27, y), (28, y+3), (25, y+6), (21, y+5), (19, y+2)], fill=BARK1, outline=INK)
        d.line((22, y+1, 25, y+1), fill=BARK3)
        delta = 1 if facing == 0 else -1
        d.line([(21, y+3), (20, y+4*delta), (22, y+5*delta)], fill=INK)
        d.line([(26, y+3), (28, y+4*delta), (26, y+5*delta)], fill=INK)
        d.point((20, y+2), fill=EMBER)
        d.point((27, y+2), fill=EMBER)
    else:
        for i in range(4):
            x = 17+i*5
            step = stride*(1 if i%2 else -1)
            d.line([(x, 76), (x+4, 80), (x+step+6, 87)], fill=INK, width=2)
            d.line([(x, 77), (x+4, 80), (x+step+6, 86)], fill=BARK1)
        d.polygon([(19, 66), (28, 63), (35, 66), (38, 72), (36, 77),
                   (30, 80), (20, 79), (15, 75)], fill=MOSS0, outline=INK)
        d.polygon([(20, 66), (29, 65), (34, 68), (34, 74), (28, 77),
                   (19, 75), (17, 72)], fill=MOSS1)
        d.polygon([(20, 67), (27, 66), (30, 68), (30, 71), (24, 74), (19, 72)], fill=MOSS2)
        d.line((21, 67, 26, 67), fill=MOSS3)
        d.line([(32,68),(34,71),(33,74)], fill=MOSS0)
        d.line([(28,75),(25,76),(22,75)], fill=MOSS0)
        d.polygon([(17,70),(21,69),(23,73),(21,77),(17,76)],fill=BARK0)
        d.line([(18,71),(20,70),(21,74)],fill=BARK2)
        d.polygon([(12, 72), (17, 71), (20, 74), (17, 78), (12, 77), (10, 74)], fill=BARK1, outline=INK)
        d.point((12, 73), fill=EMBER)
        d.line([(12, 76), (8, 78), (9, 80)], fill=INK)
        d.line([(13, 77), (10, 81), (12, 82)], fill=BARK2)
        if facing == 2:
            im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return im


GEL_RAMPS = {'mire-gel': 22, 'bile-gel': 28, 'quickglass-gel': 34,
             'quicksilver-gel': 40, 'gilt-gloop': 46}


def gel(facing, phase, kind):
    im = canvas()
    d = ImageDraw.Draw(im)
    ramp = GEL_RAMPS[kind]
    lean = [-2, 0, 2][phase]
    side = facing in (1, 2)
    top = 60 + (1 if phase != 1 else 0)
    # Crawling lobes extend in front while the mass compresses above the planted base.
    points = [(8, 83), (10, 79), (12, 78), (13+lean, 70), (17+lean, top+2),
              (22+lean, top), (28+lean, top+1), (32+lean, top+5), (34, 76),
              (38, 80), (40, 84), (37, 87), (31, 88), (27, 87), (22, 89),
              (17, 88), (13, 89), (8, 87), (6, 85)]
    d.polygon(points, fill=ramp, outline=INK)
    d.polygon([(10, 82), (14+lean, 74), (16+lean, 67), (21+lean, top+1),
               (27+lean, top+2), (30+lean, top+6), (32, 76), (35, 82),
               (31, 85), (25, 83), (18, 86), (11, 85)], fill=ramp+1)
    d.polygon([(16+lean, 74), (17+lean, 67), (22+lean, top+2),
               (27+lean, top+3), (29+lean, top+7), (29, 75), (25, 79), (20, 78)], fill=ramp+2)
    d.polygon([(18+lean, 70), (20+lean, top+4), (23+lean, top+3),
               (26+lean, top+5), (25+lean, top+8), (22+lean, 72)], fill=ramp+3)
    d.line([(18+lean, 69), (20+lean, top+5), (23+lean, top+4)], fill=ramp+4)
    d.line((20+lean, top+5, 22+lean, top+4), fill=ramp+5)
    # Small caustic strokes and embedded inclusions establish slime rather than a stone.
    d.line([(11, 83), (14, 84), (18, 83)], fill=ramp+2)
    d.line([(28, 84), (32, 86), (36, 84)], fill=ramp+2)
    d.line([(31, 74), (32, 79), (34, 81)], fill=ramp)
    if facing != 3:
        ox = -4 if side else 0
        d.rectangle((20+ox, 75, 22+ox, 77), fill=ramp)
        d.point((20+ox, 75), fill=ramp+4)
        if not side:
            d.rectangle((27, 74, 29, 76), fill=ramp)
            d.point((27, 74), fill=ramp+3)
    if kind == 'quickglass-gel':
        d.polygon([(24, 70), (27, 73), (25, 80), (23, 77)], fill=ramp+3)
        d.line([(24, 70), (25, 73), (25, 78)], fill=ramp+5)
    if kind == 'gilt-gloop':
        # Three crown-like trapped coins read as hoarded gold; no floating sparkles.
        for x,y in [(15,80),(27,78),(31,83)]:
            d.rectangle((x,y,x+3,y+2), fill=ramp)
            d.line((x,y,x+2,y), fill=ramp+4)
            d.point((x+1,y+1), fill=ramp+3)
    if facing == 2:
        im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return im


def sheet(name, painter):
    out = canvas((144, 384))
    for direction in range(4):
        for phase in range(3):
            out.paste(painter(direction, phase), (phase * 48, direction * 96))
    out.save(ART / f'{name}.png', transparency=0, optimize=False)
    return out


def review(name):
    """All twelve frames at x8 (empty padding cropped), beside a full x8 gnoll."""
    im = Image.open(ART / f'{name}.png').convert('RGBA')
    gnoll = Image.open(ART / 'gnoll-walk.png').convert('RGBA')
    rows = [im.crop((0, direction*96, 144, (direction+1)*96)) for direction in range(4)]
    top = min(row.getbbox()[1] for row in rows)
    bottom = max(row.getbbox()[3] for row in rows)
    row_height = bottom-top+5
    bg = Image.new('RGBA', (192, max(100,row_height*4)), '#45484a')
    for direction, row in enumerate(rows):
        bg.alpha_composite(row.crop((0,top,144,bottom)),(0,direction*row_height+4))
    bg.alpha_composite(gnoll.crop((48,0,96,96)),(144,4))
    out = bg.resize((bg.width*8,bg.height*8),Image.Resampling.NEAREST).convert('RGB')
    d = ImageDraw.Draw(out)
    for direction,label in enumerate(['DOWN / 0  1  2','LEFT / 0  1  2','RIGHT / 0  1  2','UP / 0  1  2']):
        d.text((8,direction*row_height*8+8),label,fill='#e4dac4')
    d.text((1160,8),'GNOLL / DOWN / STAND',fill='#e4dac4')
    out.save(JOB / f'{name}-all-frames-x8.png')


def main():
    JOB.mkdir(parents=True, exist_ok=True)
    for mode in ['walk', 'fly']:
        name = 'cinder-moth-' + mode
        sheet(name, lambda direction, phase: moth(direction, phase, mode == 'fly'))
        review(name)
    sheet('mire-tick-walk', tick)
    review('mire-tick-walk')
    for kind in GEL_RAMPS:
        sheet(kind + '-walk', lambda direction, phase: gel(direction, phase, kind))
        review(kind + '-walk')


if __name__ == '__main__':
    main()
