"""Grid-authored creature sheets. Pillow only; no resampling in production sprites.

Run with the art-tools Python; --batch2 draws spirits; --batch3 draws/registers
the drakes, courtiers and two corrections; --batch4 draws/registers the louts and
undead; --batch5 rebuilds gorgers and adds cyberpunk. All include review plates
and MISSING.md. Frames
are 48x96, or 96x144 for colossi, drawn with integer coordinates and fixed indexed
palettes. Rows: down, left, right, up. No argument reproduces batch 1.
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
BASE_PALETTE = PALETTE.copy()


def canvas(size=(48, 96)):
    im = Image.new('P', size)
    im.putpalette(BASE_PALETTE)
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


def sheet(name, painter, frame=(48, 96)):
    w, h = frame
    out = canvas((w * 3, h * 4))
    out.putpalette(painter(0, 0).getpalette())
    for direction in range(4):
        for phase in range(3):
            out.paste(painter(direction, phase), (phase * w, direction * h))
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



# Batch 2: bespoke Classic spirit stages. All coordinates below are native-grid
# polygons; the larger colossi are drawn directly, never resized from a spirit.
SPIRITS = {
    'cinder': ['Ember Mote', 'Blaze Spirit', 'Pyre Colossus'],
    'rime': ['Rime Mote', 'Hoarfrost Spirit', 'Glacier Colossus'],
    'storm': ['Spark Mote', 'Thunder Spirit', 'Tempest Colossus'],
    'grove': ['Sapling Mote', 'Briarheart Spirit', 'Elderbough Colossus'],
    'clay': ['Pebble Mote', 'Bedrock Spirit', "Mountain's Heart"],
    'tide': ['Dew Mote', 'Undertow Spirit', 'Tidewrack Colossus'],
    'edge': ['Filing Mote', 'Swordsong Spirit', 'Anvil Colossus'],
    'gale': ['Breeze Mote', 'Galeborn Spirit', 'Skyrend Colossus'],
}
SPIRIT_IDS = {
    family: [name.lower().replace("'", '').replace(' ', '-') for name in names]
    for family, names in SPIRITS.items()
}
# Additional six-tone material ramps, sharing the muted gnoll/gel gamut.
SPIRIT_RAMPS = {}
for material, colors in {
    'ice': ['#29384e','#435a75','#64869b','#8db3bd','#bbd9d5','#eef0d9'],
    'cloud': ['#302e47','#4c4b67','#6d7089','#969eae','#c4cfcf','#eee8d2'],
    'water': ['#253b4d','#315c70','#43888e','#70b2ac','#abd7c3','#e6eed1'],
    'wind': ['#313d4b','#526774','#7b9599','#a6bfb7','#d0ddc6','#f0ebd4'],
}.items():
    SPIRIT_RAMPS[material] = len(COLORS)
    COLORS.extend(colors)
PALETTE = [v for col in COLORS for v in bytes.fromhex(col[1:])]
PALETTE += [0] * (768 - len(PALETTE))


class Figure:
    """Integer material strokes in local anatomy coordinates, with a real profile."""
    def __init__(self, stage, facing, phase):
        self.large = stage == 2
        self.im = canvas((96,144) if self.large else (48,96))
        self.im.putpalette(PALETTE)
        self.d = ImageDraw.Draw(self.im)
        self.side = facing in (1,2)
        self.back = facing == 3
        self.facing = facing
        self.phase = phase
        self.step = [-1,0,1][phase]
        self.sx = 1.75 if self.large else 1
        self.sy = 1.5 if self.large else 1
        self.cx = 48 if self.large else 24
        self.base = 138 if self.large else 90
        self.bob = 1 if phase != 1 else 0

    def pts(self, pts):
        return [(self.cx+round(x*self.sx), self.base+round(y*self.sy)+self.bob) for x,y in pts]

    def poly(self, pts, fill, edge=INK):
        self.d.polygon(self.pts(pts),fill=fill,outline=edge)

    def line(self, pts, fill, width=1):
        self.d.line(self.pts(pts),fill=fill,width=width)

    def plate(self, x, y, w, h, ramp, bright=True):
        self.poly([(x-w,y-h+2),(x-w+2,y-h),(x+w-2,y-h),(x+w,y-h+3),
                   (x+w-1,y),(x-w+2,y+1),(x-w,y-2)],ramp)
        self.poly([(x-w+1,y-h+3),(x-w+3,y-h+1),(x+w-2,y-h+1),
                   (x+w-2,y-3),(x,y-1),(x-w+1,y-3)],ramp+1,None)
        if bright:
            self.line([(x-w+2,y-h+3),(x-w+4,y-h+2),(x+w-3,y-h+2)],ramp+3)
            self.poly([(x-w+2,y-h+4),(x,y-h+3),(x-1,y-4),(x-w+2,y-3)],ramp+2,None)

    def eyes(self, y, glow, width=2):
        if self.back:
            return
        elif self.side:
            self.line([(-6,y),(-6+width,y)],INK,2)
            self.line([(-6,y),(-5,y)],glow)
        else:
            for x in (-5,3):
                self.line([(x,y),(x+width,y)],INK,2)
                self.line([(x,y),(x+1,y)],glow)

    def finish(self):
        if self.facing == 2:
            return self.im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        return self.im


def flame(p, x, y, w, h, tip=0):
    p.poly([(x-w,y),(x-w-1,y-h//2),(x-w+2,y-h//3),
            (x+tip,y-h),(x+2,y-h//2),(x+w,y-h*3//4),(x+w,y-2),(x,y+2)],RUST)
    p.poly([(x-w+2,y-1),(x,y-h*2//3),(x+1,y-h//3),(x+w-1,y-3),(x,y)],FIRE,None)
    p.line([(x,y-1),(x,y-h//3),(x-1,y-h//2)],GLOW)


def crystal(p,x,y,w,h,ramp):
    p.poly([(x,y-h),(x+w,y-h//2),(x+w-1,y-1),(x,y+2),(x-w,y-1),(x-w,y-h//2)],ramp)
    p.poly([(x,y-h+2),(x+w-1,y-h//2),(x+w-2,y-2),(x,y)],ramp+2,None)
    p.poly([(x,y-h+2),(x,y),(x-w+1,y-2),(x-w+1,y-h//2)],ramp+3,None)
    p.line([(x,y-h+1),(x,y-1)],ramp+5)


def branch(p,pts,width=3):
    p.line(pts,BARK0,width+2)
    p.line(pts,BARK2,width)
    p.line([(x-1,y) for x,y in pts],BARK3)


def leaf(p,x,y,sign=1):
    p.poly([(x,y),(x+sign*2,y-5),(x+sign*7,y-7),(x+sign*6,y-2)],MOSS1)
    p.line([(x+sign,y-1),(x+sign*5,y-5)],MOSS3)


def bolt(p,x,y,sign=1,length=18):
    p.poly([(x,y),(x+sign*5,y),(x+sign,y+length//2-1),
            (x+sign*5,y+length//2-2),(x-sign*2,y+length),(x,y+length//2+2),
            (x-sign*3,y+length//2+3)],GOLD,SPIRIT_RAMPS['cloud'])
    p.line([(x+sign*2,y+1),(x-sign,y+length//2+1),(x+sign*2,y+length//2)],GLOW)


def mote(family,facing,phase):
    if family=='clay':return pebble(facing,phase)
    p=Figure(0,facing,phase)
    s=p.step
    if p.side:return mote_profile(p,family)
    ice,cloud,water,wind=[SPIRIT_RAMPS[k] for k in ('ice','cloud','water','wind')]
    if family=='cinder':
        # Coal salamander with a split fire crest and four little ember claws.
        for x in (-7,6):
            p.line([(x,-8),(x+s,-3),(x+s-3,-2)],COAL,3)
            p.line([(x+s-2,-3),(x+s,-3)],FIRE)
        p.poly([(7,-9),(13,-12),(14,-19),(11,-16),(10,-19),(10,-11)],EMBER)
        flame(p,-2,-15,6,16,s)
        p.plate(-1,-6,8,12,COAL)
        p.eyes(-14,GLOW)
        p.line([(-4,-8),(0,-7),(3,-8)],RUST)
    elif family=='rime':
        # Snow-crystal imp, a six-point crown and distinct forked icicle feet.
        for x in (-8,8):
            crystal(p,x,-13+s*(1 if x<0 else -1),3,9,ice)
        for x in (-4,4):
            p.poly([(x-2,-8),(x+2,-7),(x+s,-1)],ice+2)
        crystal(p,0,-7,7,18,ice)
        for x,h in [(-5,8),(0,13),(5,8)]:
            crystal(p,x,-24,2,h,ice)
        p.eyes(-17,ice+5,1)
    elif family=='storm':
        # Tiny charged arthropod: angular antennae and four zigzag legs.
        for sign in (-1,1):
            for y in (-13,-7):
                p.line([(sign*5,y),(sign*(11+s),y-3),(sign*13,y+4)],cloud,3)
                p.line([(sign*5,y),(sign*(11+s),y-3),(sign*13,y+4)],GOLD)
            p.line([(sign*3,-20),(sign*8,-26),(sign*5,-30)],GOLD,2)
        p.plate(0,-7,7,15,cloud)
        p.line([(0,-20),(-2,-15),(2,-15),(0,-9)],GLOW)
        p.eyes(-17,GLOW,1)
    elif family=='grove':
        # Seed husk, root legs and leaves; never a miniature tree silhouette.
        for x in (-5,5):
            branch(p,[(x,-9),(x+s,-3),(x+s*2-3,-1)],1)
        p.poly([(-7,-17),(-4,-23),(4,-23),(8,-17),(6,-8),(0,-5),(-6,-9)],BARK1)
        p.poly([(-5,-18),(-2,-21),(0,-21),(0,-7),(-4,-10)],BARK3,None)
        branch(p,[(0,-23),(s,-29),(s-2,-34)],1)
        leaf(p,s-1,-30,-1);leaf(p,s,-27)
        p.eyes(-16,MOSS4,1)
        for sign in (-1,1):
            branch(p,[(sign*7,-15),(sign*11,-10),(sign*14,-12)],1)
    elif family=='tide':
        # Droplet axolotl: gill fans, four fins and tapering tail.
        p.poly([(4,-8),(13,-11),(15,-17),(17,-11),(13,-5),(5,-3)],water+1)
        for sign in (-1,1):
            for y in (-22,-17):
                p.line([(sign*5,y+4),(sign*11,y+s),(sign*13,y+1+s)],water+3,2)
            p.poly([(sign*4,-8),(sign*10,-3),(sign*5,-3)],water+2)
        p.poly([(0,-28),(7,-19),(8,-11),(4,-6),(-5,-6),(-8,-12),(-6,-20)],water+1)
        p.poly([(-1,-25),(-5,-18),(-5,-12),(-2,-10),(1,-15)],water+3,None)
        p.line([(-2,-21),(-4,-17)],water+5)
        p.eyes(-14,water+5,1)
    elif family=='edge':
        # Magnetic iron shavings around a horseshoe core, on little nail feet.
        for x in (-5,5):
            p.line([(x,-9),(x+s,-2),(x+s-2,-2)],40,3)
            p.line([(x,-9),(x+s,-3)],43)
        for x,y,h in [(-9,-12,10),(-6,-19,12),(0,-23,10),(6,-19,12),(10,-11,9)]:
            crystal(p,x,-8+y//4+s,2,h,40)
        p.poly([(-7,-20),(-3,-22),(-3,-13),(3,-13),(3,-22),(7,-20),(7,-10),(3,-7),(-4,-7),(-7,-11)],41)
        p.line([(-6,-18),(-6,-11),(-3,-9),(3,-9)],44)
        p.eyes(-11,GOLD,1)
    else:
        # Feathered seed-wisp with an open, curling ribbon tail.
        p.poly([(-2,-10),(8,-8),(11,-12),(10,-17),(7,-16),(8,-12),(4,-12),
                (0,-17),(-5,-20),(-7,-16),(-6,-11),(0,-6),(9,-5),(14,-10+s)],wind+1)
        p.line([(-4,-16),(0,-12),(4,-10),(9,-10)],wind+4)
        for sign in (-1,1):
            p.poly([(sign*3,-18),(sign*14,-27+s),(sign*12,-19),(sign*8,-15)],wind+2)
            p.line([(sign*5,-18),(sign*11,-23+s)],wind+5)
        p.poly([(-5,-26),(0,-30),(5,-26),(4,-19),(0,-16),(-4,-20)],wind+2)
        p.eyes(-24,wind+5,1)
    # Profiles move the muzzle to the forward edge, backs have no facial glints.
    return p.finish()


def cinder(p):
    s=p.step
    # Separate charcoal shins, a narrow waist, and broad broken kiln shoulders.
    for sign in (-1,1):
        x=sign*(4 if p.side else 7)
        off=s*sign*2
        p.plate(x+off,-3,4,16,COAL)
        p.line([(x+off-1,-15),(x+off,-9),(x+off-2,-4)],EMBER)
        p.plate(x,-17,4,12,COAL)
    p.plate(0,-27,8,9,COAL)
    p.poly([(-12,-51),(-7,-57),(7,-57),(12,-49),(8,-31),(-7,-31)],COAL)
    for y in (-48,-42,-36):
        p.line([(-7,y),(-2,y+2),(2,y+2),(7,y)],EMBER,2)
        if not p.back:p.line([(-3,y+1),(2,y+2)],GOLD)
    for sign in (-1,1):
        x=sign*(9 if p.side else 14)
        p.plate(x,-40+s*sign,5,14,COAL)
        flame(p,x,-49,4,13+(5 if p.large else 0),s*sign)
        p.plate(x+sign,-24-s*sign,5,13,COAL)
        p.line([(x-2,-34),(x,-31),(x-1,-26)],FIRE)
    flame(p,0,-59,6,17,s)
    p.plate(-2 if p.side else 0,-51,7,12,COAL)
    p.eyes(-58,GLOW)
    if p.large:
        for x in (-7,7):flame(p,x,-60,3,18,-s)
        p.poly([(-5,-28),(-3,-24),(3,-24),(5,-28)],EMBER)


def rime(p):
    r=SPIRIT_RAMPS['ice'];s=p.step
    # Long icicle greaves and angular pauldrons; narrow crystal face.
    for sign in (-1,1):
        x=sign*(3 if p.side else 6)
        crystal(p,x+s*sign*2,-2,4,24,r)
        crystal(p,x,-23,4,12,r)
    p.poly([(-8,-54),(0,-59),(9,-52),(6,-33),(0,-27),(-6,-32)],r)
    p.poly([(0,-57),(6,-51),(4,-34),(0,-30)],r+2,None)
    p.poly([(-6,-51),(-1,-55),(-1,-32),(-5,-35)],r+3,None)
    for sign in (-1,1):
        x=sign*(8 if p.side else 13)
        crystal(p,x,-44,5,18,r)
        crystal(p,x+sign,-27+s*sign*2,3,19,r)
        if p.large:
            crystal(p,x+sign*4,-46,3,23,r)
            crystal(p,x-sign*3,-52,3,24,r)
    crystal(p,-2 if p.side else 0,-51,6,17,r)
    p.eyes(-60,r+5)
    if p.large:
        for x,h in [(-5,14),(0,20),(5,12)]:crystal(p,x,-65,2,h,r)
        # Blue glacier strata distinguish this from upscaled armor.
        for y in (-43,-38):p.line([(-5,y),(0,y+2),(5,y)],r+5)
    else:
        crystal(p,0,-64,2,10,r)


def storm(p):
    r=SPIRIT_RAMPS['cloud'];s=p.step
    # Cloud jinn: separated cuffs, lightning legs, and ram-like thunderhead horns.
    for sign in (-1,1):
        bolt(p,sign*5+s*sign,-24,sign,23)
        x=sign*(10 if p.side else 15)
        cloud(p,x,-24+s*sign*2,5,8,r)
        bolt(p,x,-23+s*sign*2,-sign,13)
        cloud(p,x-sign*2,-37+s*sign,5,10,r)
    p.poly([(-9,-51),(-4,-55),(6,-55),(11,-48),(8,-34),(3,-27),(-5,-29),(-9,-39)],r)
    p.poly([(-6,-49),(0,-51),(5,-46),(2,-32),(-3,-32),(-6,-40)],r+2,None)
    bolt(p,0,-49,1,19)
    for sign in (-1,1):
        x=sign*(8 if p.side else 12)
        cloud(p,x,-45,6,12,r)
        if p.large:
            p.poly([(sign*5,-60),(sign*9,-71),(sign*17,-73),(sign*21,-68),
                    (sign*20,-60),(sign*16,-57),(sign*13,-60),(sign*17,-61),
                    (sign*17,-66),(sign*13,-68),(sign*9,-60)],r)
            p.line([(sign*9,-68),(sign*14,-71),(sign*18,-68)],r+3)
    cloud(p,0,-51,7,14,r)
    p.eyes(-59,GLOW)
    p.line([(-4,-64),(0,-69),(3,-64)],r+3)
    if p.large:
        for sign in (-1,1):bolt(p,sign*18,-49,sign,16)


def grove(p):
    s=p.step
    # Root legs, bent branch arms, antler crown; oldest tree has buttress roots.
    for sign in (-1,1):
        x=sign*(4 if p.side else 6)
        branch(p,[(x,-29),(x+sign*2,-16),(x+s*sign*2,-5),(x+sign*5+s*sign,-2)],5 if p.large else 3)
        branch(p,[(x,-10),(x+sign*6,-5),(x+sign*8,-4)],2)
        armx=sign*(10 if p.side else 14)
        branch(p,[(sign*6,-49),(armx,-40),(armx-sign*2,-27),(armx+sign*2,-23+s*sign)],3)
        for i in (-1,1):branch(p,[(armx,-27),(armx+sign*4,-22+s*sign+i*2)],1)
    p.poly([(-7,-55),(6,-56),(9,-43),(7,-27),(11,-19),(2,-24),(-3,-23),(-11,-18),(-7,-31),(-9,-43)],BARK0)
    p.poly([(-5,-52),(1,-53),(3,-41),(0,-29),(-4,-26),(-6,-35)],BARK2,None)
    for x in (-4,3):p.line([(x,-49),(x+2,-41),(x,-32)],BARK3)
    # Face is carved into the trunk, not a separate human head.
    p.plate(-2 if p.side else 0,-49,6,13,BARK0)
    p.eyes(-57,MOSS4)
    if not p.back:p.line([(-3,-52),(0,-50),(3,-53)],BARK0)
    for sign in (-1,1):
        branch(p,[(sign*4,-60),(sign*9,-68),(sign*8,-77)],2)
        branch(p,[(sign*8,-67),(sign*15,-69),(sign*18,-74)],2)
        leaf(p,sign*9,-70,sign);leaf(p,sign*5,-62,-sign)
        if p.large:
            # Connect the lowest leaf fan to the living bough.
            branch(p,[(sign*8,-63),(sign*13,-60),(sign*18,-59)],2)
            # Three separate tiered leaf fans retain gaps between boughs.
            for x,y in [(sign*14,-70),(sign*18,-59),(sign*8,-78)]:
                p.poly([(x-6,y),(x-5,y-5),(x,y-8),(x+6,y-5),(x+7,y-1),(x+3,y+2)],MOSS0)
                p.poly([(x-4,y-4),(x,y-6),(x+4,y-4),(x+1,y-1)],MOSS2,None)
                p.line([(x-3,y-4),(x,y-5),(x+2,y-4)],MOSS3)
        else:leaf(p,sign*15,-69,sign)
    if p.large:
        p.poly([(-3,-43),(0,-47),(4,-43),(3,-36),(0,-33),(-3,-37)],BARK0)
        p.line([(0,-42),(1,-40),(0,-37)],MOSS3)


def clay(p):
    s=p.step
    # Broad ape stance of stacked sediment slabs. Colossus has an entire ridge.
    for sign in (-1,1):
        x=sign*(4 if p.side else 8)
        p.plate(x+s*sign*2,-2,6,10,ASH0)
        p.plate(x,-13,5,13,ASH0)
    p.plate(0,-26,10,12,ASH0)
    p.poly([(-13,-53),(-5,-58),(8,-56),(14,-48),(11,-33),(-10,-33)],ASH0)
    p.poly([(-10,-51),(-3,-55),(4,-52),(7,-42),(3,-35),(-8,-36)],ASH1,None)
    p.line([(-10,-46),(-4,-44),(1,-45),(8,-42)],BARK3,2)
    for sign in (-1,1):
        x=sign*(9 if p.side else 15)
        p.plate(x,-36+s*sign,6,19,ASH0)
        p.plate(x+sign,-17-s*sign*2,6,15,ASH0)
        p.line([(x-4,-28-s*sign*2),(x,-26-s*sign*2),(x+3,-27-s*sign*2)],BARK2)
    if p.large:
        for x,y,w,h in [(-10,-51,7,19),(1,-55,7,23),(11,-52,6,16)]:
            p.poly([(x-w,y),(x-w+1,y-h//2),(x-2,y-h),(x+2,y-h+1),(x+w,y-3)],ASH0)
            p.poly([(x-2,y-h+2),(x,y-h+3),(x+3,y-3),(x-3,y-2)],ASH2,None)
            p.line([(x-w+2,y-5),(x,y-7),(x+3,y-6)],MOSS1,2)
    p.plate(-3 if p.side else 0,-47,7,13,ASH0)
    p.eyes(-54,BARK4)
    if not p.back:p.line([(-4,-49),(0,-50),(3,-49)],ASH0)
    p.line([(-5,-37),(-2,-33),(-4,-30),(1,-26)],ASH0)


def tide(p):
    r=SPIRIT_RAMPS['water'];s=p.step
    # Open serpent tail, fin arms and a continuous foam crown.
    p.poly([(-3,-32),(6,-30),(10,-21),(8,-14),(0,-8),(-8,-7),(-11,-11),(-9,-16),
            (-5,-17),(-7,-13),(-4,-11),(2,-14),(4,-19),(0,-23),(-5,-24)],r)
    p.line([(-3,-28),(3,-25),(6,-21),(5,-17),(-1,-11),(-7,-10)],r+3,2)
    p.poly([(-8,-51),(0,-55),(8,-50),(7,-39),(3,-29),(-4,-29),(-8,-40)],r)
    p.poly([(-5,-49),(0,-52),(3,-47),(1,-37),(-3,-32),(-5,-39)],r+2,None)
    for sign in (-1,1):
        x=sign*(9 if p.side else 13)
        p.poly([(sign*5,-49),(x,-51),(x+sign*5,-45+s*sign),(x+sign*4,-31+s*sign),
                (x+sign*1,-25+s*sign),(x-sign*2,-29),(x,-38),(x-sign*3,-43)],r+1)
        p.line([(x,-47),(x+sign*3,-43),(x+sign*2,-34+s*sign)],r+4)
        p.poly([(x,-35),(x+sign*7,-40+s),(x+sign*5,-30),(x,-28)],r+2)
    # Wave crest wraps behind a stern, fin-eared face.
    p.poly([(-7,-57),(-9,-67),(-3,-72),(6,-72),(10,-68),(10,-63),(6,-61),
            (8,-65),(5,-68),(0,-67),(-2,-61),(5,-57)],r+1)
    p.line([(-6,-65),(-2,-70),(5,-70),(8,-67)],r+5)
    p.plate(-2 if p.side else 0,-50,6,12,r)
    p.eyes(-57,r+5)
    if p.large:
        for sign in (-1,1):
            # Swept foam lobes grow from the existing water crest, with no coral.
            p.poly([(sign*5,-65),(sign*10,-72),(sign*12,-76),
                    (sign*16,-75),(sign*18,-70),(sign*14,-72),
                    (sign*12,-68),(sign*8,-62)],r+1)
            p.line([(sign*8,-68),(sign*11,-72),(sign*13,-74),
                    (sign*16,-72)],r+5)
        for y in (-43,-37):p.line([(-5,y),(0,y+2),(5,y)],r+4)
        p.poly([(6,-22),(15,-21),(19,-15),(18,-8),(13,-5),(16,-12),(13,-16),(7,-16)],r+2)
        p.line([(10,-20),(15,-18),(17,-14)],r+5)


def edge(p):
    s=p.step;r=40
    # Jointed steel sword dancer; the giant has a literal horned anvil torso.
    for sign in (-1,1):
        x=sign*(3 if p.side else 6)
        p.poly([(x-3,-29),(x+3,-28),(x+4+s*sign*2,-8),(x+s*sign*2,-1),
                (x-4+s*sign*2,-5)],r)
        p.line([(x,-26),(x+1+s*sign*2,-9),(x+s*sign*2,-4)],r+4)
        p.plate(x,-21,3,6,r)
    if p.large:
        p.poly([(-21,-55),(14,-55),(21,-51),(14,-46),(7,-46),(5,-34),(10,-30),
                (9,-26),(-9,-26),(-10,-30),(-5,-34),(-7,-46),(-17,-46)],r)
        p.line([(-19,-53),(13,-53),(18,-51)],r+4,2)
        p.poly([(-5,-44),(0,-43),(0,-32),(-6,-30),(-8,-29),(7,-29),(3,-34),(4,-45)],r+2,None)
    else:
        p.poly([(-8,-52),(0,-57),(8,-52),(5,-39),(0,-33),(-5,-39)],r)
        p.poly([(-6,-51),(0,-54),(0,-37),(-3,-40)],r+3,None)
        p.line([(0,-53),(5,-50),(2,-41)],r+1)
    for sign in (-1,1):
        x=sign*(9 if p.side else 13)
        p.plate(x,-35+s*sign,4,12,r)
        if p.large:
            p.plate(x+sign*2,-21-s*sign*2,6,12,r)
            p.line([(x,-31-s*sign*2),(x,-23-s*sign*2)],r+4)
        else:
            p.poly([(x-2,-37),(x+3,-36),(x+sign*5,-10+s*sign),(x-3,-22)],r)
            p.line([(x,-34),(x+sign*3,-14+s*sign)],r+5)
            p.line([(x-4,-32),(x+4,-32)],BARK3,2)
        crystal(p,x,-45,4,16,r)
    p.poly([(-6,-61),(0,-68),(6,-61),(5,-52),(0,-48),(-5,-52)],r)
    p.poly([(-4,-60),(0,-65),(0,-51),(-3,-54)],r+3,None)
    p.eyes(-58,GOLD)
    if p.large:
        p.line([(-4,-65),(-7,-71),(-12,-71)],r+3,3)
        p.line([(4,-65),(7,-71),(12,-71)],r+3,3)
        for y in (-40,-35):p.line([(-2,y),(2,y)],BARK3)


def gale(p):
    r=SPIRIT_RAMPS['wind'];s=p.step
    # Wind harpy, open feathered wings and braided winds instead of a solid base.
    for sign in (-1,1):
        reach=23 if p.large else 21
        p.poly([(sign*5,-52),(sign*12,-61),(sign*reach,-68+s),
                (sign*(reach-2),-59),(sign*14,-51),(sign*(reach-2),-56+s),
                (sign*17,-48),(sign*10,-43),(sign*5,-44)],r)
        for i in range(3):
            p.line([(sign*(8+i*2),-49-i*3),(sign*(reach-3),-59-i*2+s)],r+3+i%2)
    p.poly([(-5,-50),(3,-52),(7,-44),(4,-32),(-2,-24),(-8,-20),(-9,-15),
            (-5,-12),(2,-15),(8,-21),(11,-19),(9,-12),(2,-8),(-6,-9),(-12,-14),
            (-11,-21),(-6,-28),(-4,-36)],r+1)
    p.line([(-2,-47),(0,-38),(-4,-28),(-9,-21),(-10,-16),(-6,-11),(1,-12),(7,-17)],r+4)
    p.poly([(3,-30),(9,-26),(12,-19),(10,-11),(5,-6),(-3,-3),(-7,-5),
            (2,-8),(7,-13),(8,-19),(5,-23),(1,-24)],r+2)
    p.line([(8,-24),(10,-19),(8,-12),(3,-7)],r+5)
    p.poly([(-6,-61),(-2,-66),(4,-64),(7,-57),(3,-51),(-4,-51),(-7,-55)],r+1)
    p.line([(-4,-61),(-1,-63),(3,-61)],r+4)
    p.eyes(-58,r+5)
    # Swept feather ears make the side view unmistakable.
    for sign in (-1,1):
        p.poly([(sign*4,-61),(sign*12,-72),(sign*10,-63),(sign*7,-57)],r+2)
        p.line([(sign*6,-62),(sign*10,-68)],r+5)
    if p.large:
        p.poly([(-3,-65),(0,-81),(4,-73),(2,-67)],r+2)
        for sign in (-1,1):
            p.poly([(sign*6,-40),(sign*15,-39),(sign*21,-45),(sign*23,-44),
                    (sign*19,-36),(sign*13,-33),(sign*7,-34)],r+2)
            p.line([(sign*10,-36),(sign*16,-37),(sign*20,-41)],r+5)



def profile(p,family):
    """Authored left views: far leg first, trunk, then the near arm/wing."""
    s=p.step
    ramps={'cinder':COAL,'rime':SPIRIT_RAMPS['ice'],'storm':SPIRIT_RAMPS['cloud'],
           'grove':BARK0,'clay':ASH0,'tide':SPIRIT_RAMPS['water'],
           'edge':40,'gale':SPIRIT_RAMPS['wind']}
    r=ramps[family]
    if family in ('tide','gale'):
        # Sideways S tail; an open loop behind the body gives a visible wake.
        p.poly([(-3,-38),(5,-35),(8,-26),(4,-19),(-3,-13),(-3,-8),(3,-6),
                (11,-10),(13,-16),(11,-20),(9,-19),(10,-15),(7,-11),(3,-10),
                (2,-13),(10,-23),(9,-33),(4,-41)],r)
        p.line([(0,-35),(3,-28),(0,-21),(-6,-14),(-5,-8),(2,-4),(10,-8),(12,-13)],r+3)
    elif family=='storm':
        bolt(p,5-s*2,-27,1,24)
        bolt(p,-4+s*2,-25,-1,22)
    else:
        # Two bent side-view strides: lead knee and trailing heel exchange.
        for sign in (1,-1):
            x=sign*3;stride=s*sign*4
            if family=='grove':
                branch(p,[(x,-29),(x+stride,-16),(x+stride-2,-3),(x+stride-7,-2)],3)
                branch(p,[(x+stride,-7),(x+stride+4,-3)],1)
            else:
                p.poly([(x-3,-31),(x+4,-30),(x+stride+4,-17),(x+stride+2,-6),
                        (x+stride+3,-2),(x+stride-7,-2),(x+stride-6,-5),(x+stride-3,-17)],r)
                p.poly([(x-1,-28),(x+1,-27),(x+stride+1,-17),(x+stride-1,-6),
                        (x+stride-4,-5),(x+stride-1,-18)],r+2,None)
                p.line([(x+stride-2,-18),(x+stride+2,-17)],r+3)
    if family=='grove':
        p.poly([(-4,-60),(3,-62),(7,-51),(8,-38),(5,-27),(9,-22),(1,-24),
                (-4,-20),(-6,-31),(-5,-44)],r)
        p.poly([(-3,-56),(0,-58),(3,-46),(1,-34),(-2,-27),(-4,-35)],BARK2,None)
        for x in (-2,3):p.line([(x,-52),(x+2,-43),(x,-33)],BARK3)
        for x,y in [(3,-62),(6,-67)]:
            branch(p,[(x,y),(x+7,y-5),(x+8,y-13)],2)
            branch(p,[(x+5,y-4),(x-4,y-8)],1)
            leaf(p,x+7,y-6);leaf(p,x-2,y-6,-1)
        if p.large:
            for x,y in [(-3,-71),(12,-74),(16,-63)]:
                p.poly([(x-7,y),(x-5,y-6),(x,y-10),(x+7,y-5),(x+6,y+2)],MOSS0)
                p.poly([(x-4,y-5),(x,y-8),(x+5,y-4),(x,y-1)],MOSS2,None)
        branch(p,[(1,-49),(-3,-40),(-2+s*2,-29),(-6+s*2,-23)],3)
        for x in (-3,1):branch(p,[(-5+s*2,-26),(-8+x+s*2,-22)],1)
    elif family=='rime':
        # Rear glacier spires project behind the chest, near arm is one long shard.
        for x,h in ([(5,23),(10,16),(13,11)] if p.large else [(7,13)]):
            crystal(p,x,-49,4,h,r)
        p.poly([(-6,-55),(2,-58),(8,-49),(6,-33),(0,-26),(-5,-33)],r)
        p.poly([(-4,-52),(0,-55),(3,-46),(1,-32),(-3,-35)],r+3,None)
        crystal(p,1,-43,5,19,r)
        crystal(p,-1-s*2,-23,3,22,r)
        for x,h in ([(0,18),(5,12)] if p.large else [(0,10)]):crystal(p,x,-65,2,h,r)
    elif family=='edge':
        if p.large:
            p.poly([(-18,-54),(9,-54),(15,-49),(6,-46),(4,-34),(8,-29),
                    (7,-26),(-8,-26),(-8,-30),(-4,-35),(-6,-46),(-13,-46)],r)
            p.line([(-16,-52),(8,-52),(12,-49)],r+4,2)
        else:
            p.poly([(-5,-55),(3,-57),(8,-49),(4,-36),(-3,-30),(-7,-41)],r)
            p.poly([(-4,-52),(0,-53),(3,-47),(-1,-35),(-4,-39)],r+3,None)
        crystal(p,2,-44,4,17,r)
        p.plate(0+s*2,-34,4,10,r)
        if p.large:p.plate(-3+s*2,-20,6,12,r)
        else:
            p.poly([(-3+s*2,-33),(2+s*2,-32),(-6+s*2,-8),(-7+s*2,-22)],r)
            p.line([(-1+s*2,-31),(-6+s*2,-12)],r+5)
            p.line([(-6+s*2,-30),(3+s*2,-30)],BARK3,2)
    elif family=='clay':
        if p.large:
            p.poly([(-8,-54),(-4,-67),(2,-76),(6,-74),(9,-62),(15,-57),(16,-41)],r)
            p.poly([(1,-72),(4,-70),(7,-58),(2,-54),(-1,-60)],r+2,None)
            p.line([(-3,-61),(3,-60),(10,-54)],MOSS1,2)
        p.poly([(-8,-51),(-2,-58),(7,-56),(11,-46),(8,-32),(-3,-29),(-8,-39)],r)
        p.poly([(-5,-50),(-1,-54),(5,-52),(6,-39),(0,-33),(-5,-39)],r+1,None)
        p.line([(-5,-47),(3,-43),(7,-44)],BARK3)
        p.plate(3,-35,6,19,r)
        p.plate(-1+s*3,-18,6,14,r)
        p.line([(-5+s*3,-28),(0+s*3,-25),(4+s*3,-27)],BARK2)
    elif family=='cinder':
        p.poly([(-7,-53),(1,-58),(7,-53),(8,-41),(4,-29),(-4,-29),(-8,-39)],r)
        for y in (-48,-42,-36):p.line([(-6,y),(-3,y+2),(3,y+1)],EMBER,2)
        p.plate(3,-41,5,15,r)
        flame(p,3,-49,4,18 if p.large else 13,s)
        p.plate(1+s*3,-24,5,14,r)
        p.line([(-1+s*3,-34),(1+s*3,-30),(0+s*3,-26)],FIRE)
        flame(p,-1,-62,5,17,s)
        if p.large:flame(p,6,-59,3,21,-s)
    elif family=='storm':
        cloud(p,2,-29,9,26,r)
        bolt(p,-6,-46,1,16)
        cloud(p,5,-43,7,15,r)
        cloud(p,2+s*3,-27,5,9,r)
        bolt(p,0+s*3,-26,-1,13)
        if p.large:
            p.poly([(-1,-62),(1,-72),(8,-74),(14,-69),(14,-62),(10,-58),
                    (6,-60),(10,-63),(11,-67),(7,-70),(4,-68),(4,-62)],r)
            p.line([(2,-69),(7,-72),(12,-68)],r+3)
    else:
        # Tide crest / gale's swept-back wing are independently shaped in profile.
        p.poly([(-6,-53),(0,-56),(6,-51),(7,-40),(2,-28),(-5,-31),(-8,-42)],r)
        p.poly([(-4,-50),(0,-52),(3,-44),(0,-34),(-4,-35)],r+2,None)
        if family=='tide':
            p.poly([(-7,-61),(-5,-71),(1,-75),(8,-73),(12,-67),(10,-61),
                    (7,-60),(9,-66),(6,-70),(1,-70),(-1,-64)],r+1)
            p.line([(-4,-69),(1,-73),(7,-71),(10,-67)],r+5)
            p.poly([(1,-49),(7,-47),(7,-39),(0+s*2,-28),(-5+s*2,-26),
                    (-4+s*2,-34),(2,-41)],r+1)
            p.line([(4,-47),(5,-41),(-2+s*2,-30)],r+4)
            p.poly([(2,-37),(11,-39),(7,-32),(0,-29)],r+2)
            if p.large:
                p.poly([(3,-69),(6,-75),(10,-78),(14,-77),(17,-73),
                        (16,-70),(13,-74),(10,-74),(9,-71),(6,-66)],r+1)
                p.line([(5,-72),(9,-76),(12,-76),(15,-73)],r+5)
        else:
            p.poly([(-1,-50),(6,-60),(19,-70+s),(16,-61),(10,-55),(19,-59),
                    (15,-52),(7,-44),(0,-43)],r)
            for i in range(3):p.line([(2+i*2,-49-i*3),(16,-63-i*2+s)],r+3+i%2)
            p.poly([(0,-62),(8,-75),(7,-65),(4,-60)],r+2)
            if p.large:
                p.poly([(2,-65),(3,-82),(8,-77),(6,-68)],r+2)
                p.poly([(6,-39),(16,-37),(20,-43),(21,-40),(18,-33),(11,-32)],r+2)
                p.line([(10,-35),(16,-35),(19,-39)],r+5)
    # Profile brow, jutting nose and receding chin: same eye height as the front.
    y=-57 if family!='clay' else -52
    if family in ('rime','edge'):
        p.poly([(-7,y-6),(0,y-11),(5,y-4),(3,y+5),(-3,y+10),
                (-7,y+5),(-10,y+2),(-8,y-1)],r)
    elif family=='clay':
        p.poly([(-9,y-5),(-4,y-8),(5,y-7),(7,y-2),(5,y+6),
                (-2,y+9),(-9,y+6),(-11,y+1)],r)
    else:
        p.poly([(-8,y-6),(-1,y-8),(5,y-3),(4,y+5),(-1,y+9),(-7,y+7),
                (-7,y+3),(-11,y+2),(-10,y-1)],r)
    p.poly([(-7,y-4),(-2,y-5),(0,y-1),(-3,y+5),(-6,y+5),(-6,y+1),(-9,y+1)],r+2,None)
    p.line([(-8,y-1),(-5,y-1)],INK,2)
    p.line([(-8,y-1),(-7,y-1)],GLOW if family in ('cinder','storm','edge') else r+3)
    p.line([(-7,y+4),(-4,y+4)],r)
    if family=='edge':p.line([(0,y-5),(1,y+3)],r+4)


def cloud(p,x,y,w,h,r):
    """Stepped cloud lobes, unlike bevelled stone and metal plates."""
    p.poly([(x-w,y-3),(x-w-2,y-7),(x-w,y-h+5),(x-w+3,y-h+5),
            (x-w+2,y-h+1),(x-1,y-h-2),(x+4,y-h),(x+5,y-h+4),
            (x+w,y-h+4),(x+w+2,y-6),(x+w-1,y-2),(x+3,y),(x-3,y+1)],r)
    p.poly([(x-w+2,y-h+7),(x-w+4,y-h+2),(x,y-h+1),(x+3,y-h+5),
            (x+w-1,y-h+6),(x+w-2,y-6),(x+2,y-3),(x-4,y-4)],r+1,None)
    p.line([(x-w+4,y-h+3),(x,y-h+2),(x+2,y-h+5)],r+3)
    p.poly([(x-w+3,y-h+8),(x-2,y-h+4),(x+1,y-h+7),(x-1,y-7),(x-4,y-6)],r+2,None)


def mote_profile(p,family):
    """Tiny side anatomy stays legible: muzzle to the left, tail/crest to right."""
    s=p.step
    r={'cinder':COAL,'rime':SPIRIT_RAMPS['ice'],'storm':SPIRIT_RAMPS['cloud'],
       'grove':BARK0,'clay':ASH0,'tide':SPIRIT_RAMPS['water'],
       'edge':40,'gale':SPIRIT_RAMPS['wind']}[family]
    if family=='gale':
        p.poly([(-5,-16),(2,-20),(7,-18),(8,-12),(5,-8),(0,-8),(3,-5),
                (10,-8),(12,-13),(11,-19),(7,-23),(-1,-23)],r+1)
        p.line([(0,-19),(5,-16),(4,-12),(1,-11)],r+4)
        p.poly([(-2,-23),(7,-33+s),(5,-25),(1,-19)],r+2)
    else:
        for sign in (1,-1):
            x=sign*4+s*sign*2
            p.line([(sign*3,-10),(x,-3),(x-3,-2)],r,3)
            p.line([(x,-5),(x-2,-3)],r+2)
    if family=='cinder':
        p.poly([(5,-9),(12,-10),(15,-15),(13,-20),(12,-14),(6,-13)],EMBER)
        flame(p,1,-18,5,15,s)
    elif family=='rime':
        for x,h in [(0,20),(5,15)]:crystal(p,x,-16,2,h,r)
        crystal(p,6,-9,3,13,r)
    elif family=='storm':
        for x in (3,8):p.line([(x,-13),(x+5,-17+s),(x+8,-7+s)],GOLD,2)
        p.line([(-2,-22),(1,-29),(6,-32)],GOLD,2)
    elif family=='grove':
        branch(p,[(2,-20),(4,-29),(1,-34)],1)
        leaf(p,3,-28,1);leaf(p,2,-31,-1)
        branch(p,[(3,-15),(7,-9+s),(4,-6+s)],1)
    elif family=='tide':
        p.poly([(4,-11),(12,-13),(16,-20),(18,-14),(14,-7),(5,-5)],r+1)
        for y in (-22,-18):p.line([(0,-15),(6,y+s),(9,y+1+s)],r+3,2)
    elif family=='edge':
        for x,h in [(1,21),(5,17),(9,11)]:crystal(p,x,-9,2,h,r)
    eye_y=-17
    if family=='cinder':
        p.poly([(-9,-21),(-3,-23),(3,-20),(4,-12),(1,-8),(-6,-8),(-9,-12)],r)
        p.poly([(-7,-20),(-3,-21),(1,-18),(-1,-11),(-6,-12)],EMBER,None)
        p.line([(-7,-21),(-3,-21)],FIRE)
    elif family=='rime':
        # The side still reads as a splinter, including its triangular feet.
        crystal(p,-3,-8,6,21,r)
        p.poly([(-5,-8),(-1,-7),(-4+s,-2)],r+2)
        eye_y=-18
    elif family=='storm':
        # Low thorax with a jagged charge line, not a round head on two legs.
        p.poly([(-10,-18),(-7,-22),(2,-21),(7,-17),(6,-10),(-5,-9),(-10,-12)],r)
        p.poly([(-8,-17),(-5,-20),(1,-19),(3,-15),(-5,-12),(-8,-13)],r+2,None)
        p.line([(1,-20),(-1,-16),(2,-16),(0,-12)],GLOW)
        p.line([(5,-12),(10+s,-8),(8+s,-3)],GOLD,2)
    elif family=='grove':
        # Split seed husk, with no muzzle jutting out of the seed.
        p.poly([(-3,-25),(3,-22),(5,-16),(2,-8),(-3,-6),(-7,-12),(-7,-20)],r)
        p.poly([(-3,-23),(-1,-21),(-1,-10),(-3,-8),(-5,-13),(-5,-19)],BARK3,None)
        p.line([(1,-20),(2,-16),(0,-11)],BARK1)
    elif family=='tide':
        # Teardrop crest and a low rounded belly, flowing into the tail.
        p.poly([(-2,-29),(2,-23),(2,-20),(6,-16),(4,-10),(-3,-7),(-9,-11),(-10,-17),(-6,-23)],r+1)
        p.poly([(-2,-26),(-5,-21),(-7,-16),(-6,-12),(-3,-12),(-1,-20)],r+3,None)
        p.line([(-3,-23),(-5,-19)],r+5)
        eye_y=-15
    elif family=='edge':
        # Keep the horseshoe opening visible in profile; a narrow far prong.
        p.poly([(-9,-22),(-5,-24),(-4,-22),(-5,-14),(-1,-11),(2,-14),(2,-22),
                (5,-20),(6,-12),(2,-7),(-4,-7),(-9,-12)],r)
        p.line([(-7,-21),(-7,-14),(-4,-10),(1,-10)],r+4)
        eye_y=-12
    else:
        p.poly([(-8,-25),(-2,-30),(3,-26),(2,-20),(-2,-17),(-6,-20),(-10,-21)],r+2)
        p.line([(-7,-24),(-2,-28),(0,-25)],r+4)
        eye_y=-24
    eye_x=-8 if family not in ('grove','edge') else -6
    p.line([(eye_x,eye_y),(eye_x+2,eye_y)],INK,2)
    p.line([(eye_x,eye_y),(eye_x+1,eye_y)],GLOW if family in ('cinder','storm','edge') else r+3)
    return p.finish()



def spirit_back(p,family):
    """Back materials cover front-only chest symbols; neck seams establish facing."""
    if family=='cinder':
        p.poly([(-9,-50),(-5,-53),(6,-53),(10,-47),(7,-32),(-6,-32)],COAL)
        p.poly([(-7,-48),(-2,-50),(0,-35),(-5,-34)],RUST,None)
        p.line([(2,-50),(0,-44),(3,-40),(1,-34)],EMBER)
        p.line([(-3,-61),(0,-57),(0,-53)],RUST)
    elif family=='rime':
        r=SPIRIT_RAMPS['ice']
        p.poly([(-7,-52),(0,-56),(7,-50),(5,-33),(0,-28),(-5,-33)],r)
        p.poly([(-5,-50),(-1,-53),(1,-34),(-3,-32)],r+2,None)
        for y in (-50,-43,-36):
            p.poly([(0,y-4),(3,y),(0,y+4),(-2,y)],r+3)
        p.line([(0,-65),(1,-58),(0,-53)],r+1)
    elif family=='storm':
        r=SPIRIT_RAMPS['cloud']
        cloud(p,0,-29,8,23,r)
        p.line([(-4,-46),(1,-48),(4,-44),(1,-41),(-2,-42)],r+3)
    elif family=='grove':
        p.poly([(-6,-52),(5,-52),(7,-42),(5,-28),(8,-22),(1,-25),(-7,-21),(-5,-34),(-7,-43)],BARK0)
        p.poly([(-4,-49),(0,-50),(2,-40),(-1,-30),(-3,-28),(-5,-38)],BARK2,None)
        for x in (-3,2):p.line([(x,-49),(x+2,-42),(x,-36),(x+1,-28)],BARK3)
        p.line([(-2,-60),(0,-56),(-1,-51)],BARK1)
    elif family=='clay':
        p.poly([(-10,-50),(-3,-54),(8,-51),(10,-41),(8,-34),(-8,-34)],ASH0)
        p.poly([(-8,-48),(-2,-51),(2,-46),(1,-36),(-6,-36)],ASH1,None)
        p.line([(-8,-44),(-2,-42),(2,-43),(8,-41)],ASH2)
        p.line([(1,-50),(0,-44),(3,-40),(2,-35)],ASH0)
        p.line([(-2,-57),(1,-54),(0,-50)],ASH0)
    elif family=='tide':
        r=SPIRIT_RAMPS['water']
        p.poly([(-6,-50),(0,-53),(6,-49),(6,-40),(2,-29),(-3,-29),(-6,-40)],r)
        p.poly([(-3,-49),(0,-51),(3,-44),(0,-32),(-3,-35)],r+2,None)
        p.line([(0,-50),(-2,-45),(1,-40),(-1,-34)],r+4)
        p.line([(0,-61),(2,-57),(0,-52)],r+1)
    elif family=='edge':
        r=40
        p.poly([(-4,-47),(4,-47),(3,-35),(0,-30),(-3,-35)],r)
        p.line([(0,-46),(0,-34)],r+3)
        for y in (-43,-38):p.line([(-2,y),(2,y)],r+1)
        p.line([(0,-64),(0,-52)],r+1)
    else:
        r=SPIRIT_RAMPS['wind']
        p.poly([(-3,-50),(3,-50),(5,-43),(2,-34),(-2,-29),(-4,-35)],r)
        p.line([(-2,-48),(1,-44),(-1,-39),(0,-34)],r+3)
        p.line([(-1,-63),(1,-59),(0,-54)],r+1)


def spirit(facing,phase,family,stage):
    if stage==0:return mote(family,facing,phase)
    p=Figure(stage,facing,phase)
    if p.side:
        profile(p,family)
        return p.finish()
    {'cinder':cinder,'rime':rime,'storm':storm,'grove':grove,
     'clay':clay,'tide':tide,'edge':edge,'gale':gale}[family](p)
    if p.back:spirit_back(p,family)
    return p.finish()


def spirits_main():
    """Draw only batch 2; keep batch 1's approved files byte-for-byte untouched."""
    import os
    from pathlib import Path
    global JOB
    JOB=Path(os.environ.get('SPRITE_JOB_DIR', JOB.parent / 'sprites2'))
    JOB.mkdir(parents=True,exist_ok=True)
    for family,ids in SPIRIT_IDS.items():
        for stage,cid in enumerate(ids):
            frame=(96,144) if stage==2 else (48,96)
            sheet(cid+'-walk',lambda d,p:spirit(d,p,family,stage),frame)
    spirits_review()


def spirits_review():
    """Review each row at x8 beside gnoll and both matte/translucent batch-1 gels."""
    credits=[]
    refs=['gnoll','mire-gel','quickglass-gel']
    contact=Image.new('RGB',(5*96*4,8*160*4),'#45484a')
    cd=ImageDraw.Draw(contact)
    for row,(family,ids) in enumerate(SPIRIT_IDS.items()):
        for stage,cid in enumerate(ids):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            w,h=im.width//3,im.height//4
            for facing,label in enumerate(['down','left','right','up']):
                # Each plate is a single facing, so viewing tools need not shrink
                # a 4-row giant image to fit. All three animation phases visible.
                plate=Image.new('RGBA',(w*3+144,h+10),'#45484a')
                plate.alpha_composite(im.crop((0,facing*h,w*3,(facing+1)*h)),(0,10))
                for i,ref in enumerate(refs):
                    r=Image.open(ART/(ref+'-walk.png')).convert('RGBA')
                    plate.alpha_composite(r.crop((48,0,96,96)),(w*3+i*48,h-96+10))
                plate=plate.resize((plate.width*8,plate.height*8),Image.Resampling.NEAREST).convert('RGB')
                ImageDraw.Draw(plate).text((8,6),f'{cid} / {label} / step - stand - step / x8 | gnoll / mire / quickglass',fill='#eee8d2')
                filename=f'{cid}-{label}-x8.png'
                plate.save(JOB/filename)
                credits.append(f'- `{filename}` — generated by script from draw.py sprites and existing reference art; nearest-neighbour x8.')
            stand=im.crop((w,0,w*2,h)).resize((w*4,h*4),Image.Resampling.NEAREST)
            contact.paste(stand,(stage*384+(384-w*4)//2,row*640+(144-h)*4),stand)
            cd.text((stage*384+12,row*640+582),SPIRITS[family][stage],fill='#eee8d2')
        for i,ref in enumerate(['gnoll','mire-gel']):
            im=Image.open(ART/(ref+'-walk.png')).convert('RGBA').crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(im,((3+i)*384+96,row*640+192),im)
            cd.text(((3+i)*384+12,row*640+582),ref+' (reference)',fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; all 24 stages beside gnoll and mire gel; nearest-neighbour x4.')
    (JOB/'CREDITS.md').write_text('# Batch 2 review images\n\nExisting reference art retains its provenance in the creature-art README.\n\n'+'\n'.join(credits)+'\n')


# Batch 3 uses the same sheet contract and material gamut as the accepted spirits.
# Keep the old palettes intact so unrelated sheets regenerate byte-for-byte.
BATCH3_COLORS = COLORS + [
    '#292735', '#494052', '#716477', '#aaa0ac', '#d4cccb', '#f1e5d3',  # pale skin
    '#291f30', '#4c293d', '#75384a', '#a1535b', '#ce7b78', '#e6ac94',  # velvet
    '#252c3c', '#3b4d65', '#567892', '#84a6b7', '#b9ced0', '#e5e7d3',  # storm hide
]
SKIN, VELVET, BLUE = len(COLORS), len(COLORS)+6, len(COLORS)+12
BATCH3_PALETTE = [v for c in BATCH3_COLORS for v in bytes.fromhex(c[1:])]
BATCH3_PALETTE += [0] * (768-len(BATCH3_PALETTE))
BATCH3 = {
    'hatchling-drake': ('Hatchling Drake', 'small', 1, 2),
    'crag-drake': ('Crag Drake', 'large', 1, 2),
    'sky-tyrant-drake': ('Sky-Tyrant Drake', 'huge', 2, 3),
    'pale-thrall': ('Pale Thrall', 'medium', 1, 2),
    'blood-courtier': ('Blood Courtier', 'medium', 1, 2),
    'count-of-the-long-night': ('Count of the Long Night', 'medium', 1, 2),
}
REDOS = ['pebble-mote', 'tidewrack-colossus']


def pebble(facing, phase):
    """A round face stone nestled in a mobile cluster of smaller river pebbles."""
    p = Figure(0, facing, phase)
    s = p.step

    def stone(x,y,w,h):
        p.poly([(x-w,y-1),(x-w,y-h+3),(x-w+3,y-h),(x+w-2,y-h),
                (x+w,y-h+3),(x+w,y-2),(x+2,y+1),(x-2,y+1)],ASH0)
        p.poly([(x-w+1,y-h+4),(x-w+3,y-h+1),(x+w-3,y-h+1),
                (x+w-1,y-h+4),(x+1,y-1),(x-3,y-2)],ASH1,None)
        p.line([(x-w+2,y-h+4),(x-w+4,y-h+2),(x+1,y-h+2)],ASH2)
        p.line([(x-w+3,y-h+3),(x-1,y-h+2)],ASH3)

    # Thick rounded feet, no straight table legs or horizontal slab.
    for sign in (-1,1):
        stone(sign*5+s*sign,-2,4,6)
    stone(4,-9,6,11)
    stone(-5,-8,5,10)
    stone(0,-12,7,14)
    stone(-10,-9+s,4,8)
    stone(10,-9-s,4,8)
    if p.side:
        stone(5,-14,4,9)
        # Forward eye and a distinct little nose; the back stays faceless.
        p.line([(-6,-20),(-4,-20)],INK,3)
        p.line([(-6,-21),(-5,-21)],BARK4)
        p.poly([(-7,-18),(-9,-16),(-6,-15)],ASH2,ASH0)
        p.line([(-6,-14),(-3,-13),(-1,-14)],INK)
    elif not p.back:
        for x in (-4,3):
            p.line([(x,-20),(x+1,-20)],INK,3)
            p.line([(x,-21),(x+1,-21)],BARK4)
        p.line([(-3,-15),(-2,-14),(1,-14),(3,-16)],INK)
        p.line([(-1,-13),(1,-13)],ASH2)
    else:
        p.line([(-3,-23),(0,-20),(-2,-17)],ASH0)
    return p.finish()


def drake(facing, phase, stage):
    p = Figure(2 if stage==2 else 1, facing, phase)
    p.im.putpalette(BATCH3_PALETTE)
    hatch = stage==0
    # Hatchling has its own oversized head, short soft muzzle and little winglets.
    r = BLUE if stage==2 else 40
    m = BLUE+1 if stage==2 else BARK1
    s = p.step
    if hatch:
        neck_top, hip, wing_top, wing_w = -31, -13, -31, 18
    else:
        neck_top, hip, wing_top, wing_w = -54, -22, -59, 22
        if stage==2:neck_top, wing_top, wing_w = -61, -66, 25
    wing_y = wing_top + abs(s)*2
    if p.side:
        # Tail, far leg and far wing sit behind the lean haunch.
        p.poly([(5,hip-6),(12,hip-4),(17,-13),(19,-19),(20,-25),
                (22,-26),(22,-16),(18,-8),(13,-9),(4,hip)],r)
        p.line([(10,hip-3),(16,-11),(19,-16)],r+2)
        p.poly([(1,hip),(5,hip+2),(3-s*2,-5),(6-s*2,-2),
                (0-s*2,-2),(-2,hip+5)],r)
        p.poly([(1,hip-5),(3,wing_y-3),(wing_w-4,wing_y-7),
                (wing_w-6,wing_y+4),(12,hip-7)],m)
        p.line([(2,hip-7),(5,wing_y-2),(wing_w-5,wing_y-5)],r+2)
        # S-curving neck: clear space under the jaw makes the length readable.
        p.poly([(-2,hip+3),(-9,hip-2),(-9,hip-11),(-6,hip-19),
                (-8,neck_top+7),(-13,neck_top+5),(-12,neck_top),
                (-5,neck_top),(-2,neck_top+8),(-3,hip-13),(5,hip-9),(8,hip-3),(5,hip+3)],r)
        p.poly([(-7,hip-2),(-7,hip-11),(-4,hip-20),(-6,neck_top+7),
                (-9,neck_top+5),(-7,neck_top+3),(-3,neck_top+10),(-4,hip-11),(0,hip-5)],r+2,None)
        p.line([(-8,hip-3),(-8,hip-12),(-5,hip-21),(-7,neck_top+6)],BARK3 if stage<2 else BLUE+4)
        # Near wing is a narrow elbow with a swept, scalloped membrane.
        p.poly([(1,hip-4),(1,wing_y+9),(6,wing_y),(wing_w-2,wing_y-4),
                (wing_w-4,wing_y+5),(wing_w-9,wing_y+3),(wing_w-9,wing_y+13),
                (wing_w-14,wing_y+11),(8,hip-7),(4,hip)],m)
        p.poly([(3,hip-7),(3,wing_y+10),(7,wing_y+2),(wing_w-5,wing_y-1),
                (wing_w-11,wing_y+8),(8,hip-10)],m+1,None)
        p.line([(2,hip-6),(3,wing_y+9),(7,wing_y+1),(wing_w-3,wing_y-3)],r+3)
        for x,y in [(wing_w-5,wing_y+3),(wing_w-10,wing_y+11),(8,hip-7)]:
            p.line([(7,wing_y+2),(x,y)],m)
        # Birdlike bent knee and three toe claws.
        p.poly([(1,hip-2),(7,hip-1),(6+s*2,-10),(2+s*2,-6),(3+s*2,-3),
                (-4+s*2,-2),(-5+s*2,-4),(-1+s*2,-7),(-1,hip+4)],r)
        p.line([(4,hip+1),(3+s*2,-10),(-1+s*2,-6)],r+2)
        for x in (-4,-1,2):p.line([(x+s*2,-3),(x-1+s*2,-2)],BARK4)
        hy=neck_top
        p.poly([(-13,hy-7),(-7,hy-9),(-3,hy-6),(-2,hy),(-7,hy+5),
                (-16,hy+5),(-19,hy+2),(-19,hy-1),(-14,hy-2)],r)
        p.poly([(-13,hy-6),(-7,hy-7),(-5,hy-4),(-7,hy+1),(-17,hy+2),(-17,hy),(-12,hy-2)],r+2,None)
        p.line([(-17,hy+3),(-10,hy+3),(-7,hy+2)],r)
        p.line([(-12,hy-3),(-10,hy-3)],INK,3 if hatch else 2)
        p.line([(-12,hy-4),(-11,hy-4)],GLOW if stage<2 else BLUE+5)
        p.line([(-18,hy),(-17,hy)],r)
        if not hatch:
            p.line([(-13,hy-5),(-10,hy-4),(-8,hy-5)],r+1)
            p.line([(-17,hy+2),(-11,hy+2)],r+3)
        if stage==2:
            for x,y in [(-3,hy-8),(0,hy-4),(2,hy)]:
                p.poly([(x-2,y+2),(x+4,y-6),(x+3,y),(x,y+3)],BLUE+2)
                p.line([(x,y),(x+2,y-3)],BLUE+4)
            p.line([(10,wing_y+4),(13,wing_y+8),(11,wing_y+8),(14,wing_y+13)],BLUE+4)
        # Swept horns merge into skull; hatchling gets soft nubs.
        p.poly([(-8,hy-7),(-4,hy-12 if not hatch else hy-10),(-4,hy-6)],BARK3)
        if not hatch:
            p.poly([(-4,hy-5),(2,hy-10),(0,hy-3),(-3,hy)],r+2)
            p.line([(-6,hy-6),(-3,hy-10)],BARK4)
    else:
        # A long tapering tail curls beside, rather than forming a third leg.
        p.poly([(2,hip+3),(7,-10),(10,-5),(15,-6),(18,-12),(18,-16),
                (20,-12),(18,-5),(13,-2),(8,-3),(3,-8),(-2,hip+2)],r)
        p.line([(6,-10),(10,-4),(14,-4),(17,-8)],r+2)
        for sign in (-1,1):
            def flip(points):return [(sign*x,y) for x,y in points]
            tip=wing_y+s*sign
            p.poly(flip([(3,hip-7),(8,tip+4),(wing_w,tip-3),(wing_w-2,tip+7),
                         (wing_w-6,tip+7),(wing_w-5,tip+16),(wing_w-10,tip+13),
                         (wing_w-11,tip+23),(7,hip-2)]),m)
            p.poly(flip([(5,hip-8),(9,tip+6),(wing_w-3,tip),(wing_w-7,tip+10),
                         (wing_w-12,tip+17),(8,hip-6)]),m+1,None)
            p.line(flip([(4,hip-5),(9,tip+4),(wing_w-1,tip-2)]),r+3)
            for x,y in [(wing_w-3,tip+7),(wing_w-6,tip+15),(wing_w-11,tip+22)]:
                p.line(flip([(9,tip+5),(x,y)]),m)
            p.poly(flip([(3,hip-2),(8,hip+1),(8+s*sign,-9),(5+s*sign,-5),
                         (8+s*sign,-2),(2+s*sign,-2),(1+s*sign,-5),(4,hip+5)]),r)
            p.line(flip([(6,hip+1),(6+s*sign,-9),(3+s*sign,-5)]),r+2)
            for x in (3,6):p.line(flip([(x+s*sign,-3),(x+s*sign,-2)]),BARK4)
        p.poly([(-5,hip+2),(-7,hip-6),(-4,hip-14),(-3,neck_top+4),
                (3,neck_top+4),(4,hip-14),(7,hip-6),(5,hip+2),(0,hip+5)],r)
        if p.back:
            p.line([(0,neck_top+4),(0,hip+1)],r+2)
            for y in range(neck_top+7,hip,5):
                p.poly([(0,y-3),(2,y),(0,y+2),(-1,y)],BARK2 if stage<2 else BLUE+3)
        else:
            p.poly([(-2,neck_top+5),(2,neck_top+5),(2,hip-12),(4,hip-5),
                    (2,hip+2),(-2,hip+2),(-4,hip-5),(-2,hip-12)],BARK3 if stage<2 else BLUE+3,None)
            for y in range(neck_top+9,hip+1,5):p.line([(-2,y),(2,y)],BARK1 if stage<2 else BLUE+1)
        hy=neck_top
        hw=7 if hatch else 6
        p.poly([(-hw,hy-6),(-hw+3,hy-9),(hw-3,hy-9),(hw,hy-6),
                (hw,hy+1),(4,hy+5),(-4,hy+5),(-hw,hy+1)],r)
        p.poly([(-hw+2,hy-5),(-3,hy-7),(3,hy-7),(hw-2,hy-4),
                (hw-2,hy+1),(2,hy+3),(-4,hy+2)],r+2,None)
        for sign in (-1,1):
            p.poly([(sign*4,hy-7),(sign*7,hy-12 if not hatch else hy-10),
                    (sign*7,hy-6)],BARK3)
        if not p.back:
            for x in (-4,3):
                p.line([(x,hy-3),(x+1,hy-3)],INK,3 if hatch else 2)
                p.d.point(p.pts([(x,hy-4)])[0],fill=GLOW if stage<2 else BLUE+5)
            p.poly([(-4,hy),(4,hy),(5,hy+3),(2,hy+5),(-3,hy+4),(-5,hy+2)],r+1,None)
            p.line([(-3,hy+3),(0,hy+4),(3,hy+3)],r)
            for x in (-2,2):p.d.point(p.pts([(x,hy+1)])[0],fill=r)
        else:
            p.line([(-3,hy-5),(0,hy-2),(3,hy-5)],r+3)
        if not hatch and not p.back:
            p.line([(-5,hy-5),(-2,hy-4)],r+1)
            p.line([(5,hy-5),(2,hy-4)],r+1)
        if stage==2:
            for sign in (-1,1):
                p.poly([(sign*4,hy-7),(sign*9,hy-16),(sign*9,hy-10),
                        (sign*7,hy-5)],BLUE+2)
                p.line([(sign*6,hy-8),(sign*8,hy-12)],BLUE+4)
                p.line([(sign*12,wing_y+9),(sign*16,wing_y+14),
                        (sign*13,wing_y+14),(sign*16,wing_y+19)],BLUE+4)
    return p.finish()


def courtier(facing,phase,stage):
    p=Figure(1,facing,phase)
    p.im.putpalette(BATCH3_PALETTE)
    s=p.step
    top=[-58,-69,-81][stage]
    shoulder=top+16
    waist=top+35
    hem=[-13,-9,-5][stage]
    cloth=40 if stage==0 else VELVET
    trim=BARK3 if stage==2 else VELVET+3
    # Cape's shoulder attachment is fixed; hem/folds lag behind the stride.
    if p.side:
        p.poly([(1,shoulder-1),(7,shoulder+2),(9,waist),(12+s*2,hem-3),
                (8+s*2,hem),(2+s,hem-2),(-1,waist),(0,shoulder+6)],cloth)
        p.poly([(4,shoulder+3),(6,waist),(10+s*2,hem-3),(6+s,hem-4),
                (2,waist)],cloth+1,None)
        p.line([(5,shoulder+6),(7,waist+3),(9+s*2,hem-4)],cloth+2)
        p.line([(9+s*2,hem-2),(5+s,hem-1)],trim)
        # Far stocking and shoe, then near leg with a clearly bent knee.
        for sign in (1,-1):
            st=s*sign*3
            p.poly([(-3,-25),(2,-25),(2+st,-15),(-1+st,-6),(-1+st,-3),
                    (-7+st,-2),(-8+st,-4),(-4+st,-6),(-4+st,-14)],SKIN+1 if stage==0 else 40)
            p.line([(-3,-22),(-2+st,-14),(-3+st,-8)],SKIN+3 if stage==0 else 42)
            p.line([(-7+st,-3),(-2+st,-3)],INK,2)
        p.poly([(-5,shoulder+1),(2,shoulder+1),(4,waist),
                (4,-19),(-1,-16),(-5,-19),(-6,waist)],40)
        p.poly([(-4,shoulder+4),(0,shoulder+5),(1,waist),(-3,waist+1)],41,None)
        p.line([(-4,shoulder+6),(-3,waist)],trim)
        # Puffed sleeve, lace cuff and pale hand swing against the cape.
        arm=s*2
        p.poly([(-1,shoulder+2),(4,shoulder+4),(5,shoulder+12),(1+arm,waist+3),
                (-2+arm,waist+3),(-2,shoulder+13),(-3,shoulder+7)],cloth+1)
        p.line([(1,shoulder+5),(2,shoulder+11),(arm,waist)],cloth+3)
        p.line([(-2+arm,waist+2),(1+arm,waist+3)],SKIN+4,2)
        p.poly([(-2+arm,waist+4),(1+arm,waist+4),(1+arm,waist+8),
                (-1+arm,waist+9),(-3+arm,waist+7)],SKIN+2)
        p.line([(-2+arm,waist+5),(-2+arm,waist+7)],SKIN+4)
        # Raised collar frames the profile without covering the nose.
        p.poly([(-3,shoulder+2),(-4,shoulder-7),(4,shoulder-5),(5,shoulder+4)],cloth)
        p.line([(3,shoulder-4),(3,shoulder+1)],trim)
        p.poly([(-6,top+2),(-2,top),(3,top+3),(3,top+10),(0,top+14),
                (-5,top+13),(-6,top+10),(-9,top+9),(-7,top+6)],SKIN+2)
        p.poly([(-6,top+4),(-2,top+3),(0,top+5),(-1,top+10),(-4,top+11),(-6,top+8)],SKIN+4,None)
        p.line([(-7,top+6),(-5,top+6)],VELVET+1)
        p.d.point(p.pts([(-6,top+6)])[0],fill=VELVET+4)
        p.line([(-6,top+10),(-4,top+10)],VELVET+2)
        p.poly([(-7,top+3),(-5,top),(-1,top-1),(3,top+1),(4,top+6),
                (2,top+11),(0,top+10),(0,top+4),(-3,top+2)],INK)
        p.line([(-4,top+1),(0,top+1),(2,top+3)],41)
        if stage==2:p.line([(2,top+4),(2,top+8),(1,top+9)],43)
        p.d.point(p.pts([(-2,top+7)])[0],fill=SKIN+2)
        if stage==2:
            # Small gold ear-drop and ivory-topped walking cane.
            p.line([(-1,top+9),(-1,top+11)],BARK3)
            p.line([(-4+arm,waist+7),(-6+s,-2)],BARK1)
            p.line([(-5+arm,waist+6),(-3+arm,waist+6)],BARK4,2)
    else:
        p.poly([(-7,shoulder),(-11,shoulder+5),(-10,waist),(-14+s*2,hem-1),
                (-8+s,hem+1),(0+s,hem-2),(8+s,hem+1),(14+s*2,hem-1),
                (10,waist),(11,shoulder+5),(7,shoulder)],cloth)
        for sign in (-1,1):
            p.poly([(sign*7,shoulder+4),(sign*8,waist),(sign*11+s*2,hem-2),
                    (sign*6+s,hem-2),(sign*4,waist)],cloth+1,None)
            p.line([(sign*8,shoulder+7),(sign*8,waist),(sign*11+s*2,hem-3)],cloth+2)
        p.line([(-12+s*2,hem),(-8+s,hem),(s,hem-3),(8+s,hem),(12+s*2,hem)],trim)
        # Shoes point out slightly; alternating planted ankles retain ground contact.
        for sign in (-1,1):
            st=s*sign
            x=sign*4
            p.poly([(x-2,-26),(x+2,-26),(x+2,-15+st*2),(x+2,-5+st),
                    (x+sign*3,-3+st),(x-sign*2,-2+st),(x-2,-5+st),(x-2,-15)],40)
            p.line([(x,-23),(x,-14+st*2),(x,-7+st)],SKIN+3 if stage==0 else 42)
            p.line([(x-2,-4+st),(x+2,-4+st)],INK,2)
        if not p.back:
            p.poly([(-7,shoulder+2),(7,shoulder+2),(5,waist),
                    (7,-23),(3,-18),(0,-23),(-3,-18),(-7,-23),(-5,waist)],40)
            p.poly([(-5,shoulder+3),(0,shoulder+5),(4,shoulder+3),
                    (3,waist+3),(-3,waist+3)],cloth+2,None)
            for sign in (-1,1):
                p.poly([(sign*2,shoulder+2),(sign*7,shoulder+1),(sign*5,shoulder+13),
                        (sign*2,shoulder+10),(sign*3,waist)],41)
                p.line([(sign*6,shoulder+3),(sign*4,shoulder+12)],trim)
            for y in range(shoulder+12,waist+2,4):p.d.point(p.pts([(0,y)])[0],fill=BARK4)
            p.line([(-3,waist+4),(-4,-25),(-2,-22)],41)
            p.line([(3,waist+4),(4,-25),(2,-22)],41)
            if stage==2:
                for sign in (-1,1):
                    p.line([(sign*6,waist+5),(sign*6,-25),(sign*4,-22)],BARK2)
                    p.line([(sign*7,shoulder+2),(sign*10,shoulder+5)],BARK3)
            # Folded cravat and a single red/gold clasp.
            p.poly([(-3,shoulder),(3,shoulder),(2,shoulder+5),(0,shoulder+8),
                    (-2,shoulder+5)],SKIN+4,SKIN+1)
            p.line([(-1,shoulder+2),(1,shoulder+2)],SKIN+5)
            p.d.point(p.pts([(0,shoulder+5)])[0],fill=VELVET+3)
        for sign in (-1,1):
            arm=s*sign*2
            p.poly([(sign*7,shoulder+2),(sign*10,shoulder+5),
                    (sign*11,shoulder+12),(sign*9,waist+arm),
                    (sign*6,waist+arm),(sign*6,shoulder+13)],cloth+1)
            p.line([(sign*8,shoulder+5),(sign*9,shoulder+11),(sign*8,waist-2+arm)],cloth+3)
            p.line([(sign*6,waist+arm),(sign*9,waist+arm)],SKIN+4,2)
            p.poly([(sign*6,waist+arm+2),(sign*9,waist+arm+2),
                    (sign*9,waist+arm+6),(sign*7,waist+arm+7),(sign*6,waist+arm+5)],SKIN+2)
            p.line([(sign*7,waist+arm+2),(sign*7,waist+arm+5)],SKIN+4)
        if p.back:
            # Full back cloth occludes the waistcoat, with attached shoulder yoke.
            p.poly([(-7,shoulder),(7,shoulder),(6,waist),(9+s,hem-2),
                    (0+s,hem-4),(-9+s,hem-2),(-6,waist)],cloth)
            p.line([(-5,shoulder+3),(0,shoulder+5),(5,shoulder+3)],trim)
            for x in (-4,2):p.line([(x,shoulder+8),(x,waist),(x+s,hem-4)],cloth+2)
        p.poly([(-6,shoulder+3),(-8,shoulder-7),(-3,shoulder-4),(0,shoulder+1),
                (3,shoulder-4),(8,shoulder-7),(6,shoulder+3)],cloth)
        p.line([(-7,shoulder-5),(-5,shoulder+1)],trim)
        p.line([(7,shoulder-5),(5,shoulder+1)],trim)
        p.poly([(-4,top), (3,top),(5,top+3),(5,top+9),(2,top+14),
                (-2,top+14),(-5,top+9),(-5,top+3)],SKIN+2)
        if not p.back:
            p.poly([(-3,top+3),(2,top+2),(3,top+7),(1,top+12),
                    (-2,top+11),(-4,top+7)],SKIN+4,None)
            p.poly([(-5,top+5),(-6,top+1),(-3,top-1),(2,top-1),(5,top+2),
                    (5,top+6),(3,top+3),(1,top+2),(0,top+4),(-2,top+2)],INK)
            p.line([(-3,top),(1,top)],41)
            if stage==2:
                for x in (-4,4):p.line([(x,top+4),(x,top+8)],43)
            for x in (-3,2):p.d.point(p.pts([(x,top+6)])[0],fill=VELVET+2)
            p.line([(0,top+7),(-1,top+9)],SKIN+2)
            p.line([(-2,top+11),(1,top+11)],VELVET+1)
            for x in (-2,1):p.d.point(p.pts([(x,top+12)])[0],fill=SKIN+5)
        else:
            p.poly([(-4,top),(3,top),(5,top+3),(4,top+10),(1,top+12),
                    (-3,top+10),(-5,top+5)],INK)
            p.line([(-3,top+2),(-3,top+7),(-1,top+10)],43 if stage==2 else 41)
        if stage==2:
            p.line([(10,waist+5-s*2),(12,-2)],BARK1)
            p.line([(9,waist+5-s*2),(11,waist+5-s*2)],BARK4,2)
    return p.finish()


def batch3_painter(cid):
    if cid=='pebble-mote':return pebble
    if cid=='tidewrack-colossus':return lambda d,p:spirit(d,p,'tide',2)
    if cid.endswith('-drake'):
        stage=list(BATCH3).index(cid)
        return lambda d,p:drake(d,p,stage)
    stage=list(BATCH3).index(cid)-3
    return lambda d,p:courtier(d,p,stage)


def batch3_review():
    credits=[]
    ids=REDOS+list(BATCH3)
    refs=['gnoll','pebble-mote','bedrock-spirit']
    contact=Image.new('RGB',(5*384,3*640),'#45484a')
    cd=ImageDraw.Draw(contact)
    groups=[REDOS,list(BATCH3)[:3],list(BATCH3)[3:]]
    for row,group in enumerate(groups):
        for col,cid in enumerate(group+['gnoll','bedrock-spirit']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            w,h=im.width//3,im.height//4
            stand=im.crop((w,0,2*w,h)).resize((w*4,h*4),Image.Resampling.NEAREST)
            contact.paste(stand,(col*384+(384-w*4)//2,row*640+(144-h)*4),stand)
            cd.text((col*384+8,row*640+586),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with existing reference art.')
    for cid in ids:
        im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
        w,h=im.width//3,im.height//4
        # Keep all rows, phases and full frame padding in the retained x8 plates.
        for facing,label in enumerate(['down','left','right','up']):
            plate=Image.new('RGBA',(w*3+144,max(h,96)+10),'#45484a')
            plate.alpha_composite(im.crop((0,facing*h,w*3,(facing+1)*h)),(0,10))
            for i,ref in enumerate(refs):
                refim=Image.open(ART/(ref+'-walk.png')).convert('RGBA')
                plate.alpha_composite(refim.crop((48,0,96,96)),(w*3+i*48,max(h,96)-86))
            plate=plate.resize((plate.width*8,plate.height*8),Image.Resampling.NEAREST).convert('RGB')
            ImageDraw.Draw(plate).text((8,6),f'{cid} / {label} / step - stand - step / x8 | gnoll / pebble / bedrock',fill='#eee8d2')
            name=f'{cid}-{label}-x8.png'
            plate.save(JOB/name)
            credits.append(f'- `{name}` — generated by script; nearest-neighbour x8, with existing reference art.')
    (JOB/'CREDITS.md').write_text('# Batch 3 review images\n\nExisting reference art retains its provenance in the creature-art README.\n\n'+'\n'.join(credits)+'\n')


def batch3_register():
    """Add only this batch's aliases; retain every old SRD entry and sheet."""
    import json
    from pathlib import Path
    from inventory import families, find, write_report
    pack_path=ART/'pack.json'
    pack=json.loads(pack_path.read_text())
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    old_ids=['red-dragon-wyrmling','young-red-dragon','adult-red-dragon',
             'vampire-spawn','vampire','vampire']
    for (cid,(name,size,w,h)),old_id in zip(BATCH3.items(),old_ids):
        if name in creatures[old_id]['match']:creatures[old_id]['match'].remove(name)
        c={'id':cid,'match':[name],'size':size,'w':w,'h':h,'frames':3,
           'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        entry={'id':cid+'-walk','png':f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',
               'width':w*144,'height':h*192}
        if cid in creatures:assert creatures[cid]==c, cid
        else:pack['creatures'].append(c)
        if entry['id'] in sheets:assert sheets[entry['id']]==entry,cid
        else:pack['sheets'].append(entry)
    pack_path.write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    credits_path=ART/'CREDITS.md'
    credits=credits_path.read_text()
    for cid in BATCH3:
        if f'`{cid}-walk.png`' not in credits:
            credits+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    credits_path.write_text(credits)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    path=JOB/'MISSING.md'
    text=path.read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    text+='\n## Classic art assignments\n\nBatch 3 adds six bespoke drake/courtier sheets and revises Pebble Mote and Tidewrack Colossus. '
    text+='Sky-Tyrant uses the established 96×144 colossus frame route; the other five new creatures use 48×96. '
    text+='The Count is tall within the normal frame. Classic fantasy has 40 names assigned to scripted art and 73 borrowing existing figures. '
    text+='Louts and gorgers remain borrowed and are the next optional families. No rules or combat footprints change.\n\n'
    text+='| Family | Display name | Pack art | Source |\n| --- | --- | --- | --- |\n'
    bespoke=set(BATCH3)|{c for ids in SPIRIT_IDS.values() for c in ids}|set(GEL_RAMPS)|{'mire-tick','cinder-moth'}
    for family in families():
        for name in family['names'].get('high_fantasy',[]):
            cid=find(pack,name)
            text+=f"| {family['id']} | {name} | {cid} | {'scripted' if cid in bespoke else 'existing'} |\n"
    path.write_text(text)


def batch3_main():
    import os
    from pathlib import Path
    global JOB
    JOB=Path(os.environ.get('SPRITE_JOB_DIR',JOB.parent/'sprites3'))
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in REDOS+list(BATCH3):
        frame=(96,144) if cid in ('sky-tyrant-drake','tidewrack-colossus') else (48,96)
        sheet(cid+'-walk',batch3_painter(cid),frame)
    batch3_register()
    batch3_review()


# Batch 4: offset heads, turned chests and near/far limb overlap in down poses.
# Material ramps are shared with earlier batches; all geometry stays on native pixels.
BATCH4 = {
    'hill-lout': ('Hill Lout', 'large', 1, 2),
    'boulder-thrower': ('Boulder-Thrower', 'huge', 1, 2),
    'peak-colossus': ('Peak Colossus', 'gargantuan', 2, 3),
    'ditch-ghoul': ('Ditch Ghoul', 'medium', 1, 2),
    'crypt-gorger': ('Crypt Gorger', 'medium', 1, 2),
    'mound-glutton': ('Mound Glutton', 'large', 1, 2),
    'oathbroken-squire': ('Oathbroken Squire', 'medium', 1, 2),
    'grave-sentinel': ('Grave Sentinel', 'medium', 1, 2),
    'barrow-kings-champion': ("Barrow King's Champion", 'medium', 1, 2),
    'barrow-bones': ('Barrow Bones', 'medium', 1, 2),
    'grave-legionary': ('Grave Legionary', 'medium', 1, 2),
    'ossuary-knight': ('Ossuary Knight', 'medium', 1, 2),
    'marsh-light': ('Marsh Light', 'tiny', 1, 2),
    'weeping-shade': ('Weeping Shade', 'medium', 1, 2),
    'bell-tolled-wraith': ('Bell-Tolled Wraith', 'medium', 1, 2),
}


def batch4_figure(facing, phase, large=False):
    p=Figure(2 if large else 1,facing,phase)
    p.im.putpalette(BATCH3_PALETTE)
    return p


def rock(p,x,y,w,h):
    p.poly([(x-w,y-h+3),(x-w+3,y-h),(x+w-2,y-h+1),(x+w,y-3),
            (x+w-3,y),(x-w+1,y-1)],40)
    p.poly([(x-w+2,y-h+3),(x-w+4,y-h+1),(x+1,y-h+2),(x+3,y-3),
            (x-w+2,y-2)],42,None)
    p.line([(x-w+3,y-h+3),(x,y-h+2)],44)
    p.line([(x+2,y-h+3),(x,y-4),(x+3,y-2)],41)


def lout(facing,phase,stage):
    p=batch4_figure(facing,phase,stage==2)
    s=p.step
    top=[-65,-77,-78][stage]
    sh=top+17
    r=[28,12,40][stage]
    # Bent legs have different projected widths and heights, even at rest.
    for x,near in [(6,False),(-5,True)]:
        st=s*(1 if near else -1)
        xx=(-1 if near else 4) if p.side else x
        p.poly([(xx-4,-26),(xx+4,-26),(xx+4+st,-14),
                (xx+3+st*2,-5+st),(xx+4+st*2,-2+st),
                (xx-6+st*2,-2+st),(xx-7+st*2,-4+st),(xx-3+st,-13)],r)
        p.poly([(xx-3,-22),(xx+1,-22),(xx+1+st,-13),(xx-1+st*2,-6+st),
                (xx-4+st*2,-5+st),(xx-2+st,-14)],r+2,None)
        p.line([(xx-5+st*2,-3+st),(xx+1+st*2,-3+st)],r+3)
    if p.side:
        # Hunched profile: belly forward, shoulder and neck rising behind it.
        p.poly([(-7,sh+3),(1,sh-3),(9,sh+1),(12,-34),(9,-23),
                (3,-20),(-8,-23),(-12,-31),(-11,sh+10)],r)
        p.poly([(-7,sh+5),(-1,sh+1),(5,sh+3),(7,-30),(3,-24),
                (-7,-26),(-9,-32)],r+1,None)
        p.line([(-8,sh+8),(-9,-35),(-7,-30)],r+3)
        hx=-7
    else:
        # Compressed far shoulder and broad near shoulder establish the turn.
        p.poly([(-10,sh+2),(-1,sh-2),(7,sh),(11,sh+7),(10,-31),
                (8,-23),(-6,-22),(-13,-29),(-14,sh+10)],r)
        p.poly([(-9,sh+3),(-2,sh),(4,sh+4),(4,-29),(-4,-25),
                (-10,-29),(-12,sh+10)],r+1,None)
        p.poly([(-8,sh+4),(-3,sh+3),(0,sh+8),(-1,-32),(-7,-31),
                (-10,sh+12)],r+2,None)
        if not p.back:
            p.line([(-10,sh+12),(-6,sh+14),(-2,sh+12)],r+3)
            p.line([(1,sh+12),(5,sh+11)],r+2)
            p.line([(-3,-29),(-1,-28)],r)
        else:
            p.line([(-1,sh+4),(0,sh+14),(1,-31)],r)
            p.line([(-9,sh+9),(-5,sh+6),(-2,sh+8)],r+3)
        hx=-3
    # Ragged hide kilt and diagonal sling; tier two carries a boulder at the hip.
    p.poly([(-9,-28),(8,-27),(10,-18),(5,-17),(2,-19),(-3,-16),(-10,-19)],BARK0)
    p.poly([(-8,-26),(-2,-26),(0,-20),(-4,-19),(-8,-20)],BARK2,None)
    p.line([(-7,sh+1),(2,-24)],BARK0,3)
    p.line([(-7,sh+1),(1,-24)],BARK3)
    if stage==2:
        # Crags on the shoulder grow from the hide; no floating debris.
        for x,y,w,h in [(7,sh+7,6,12),(-10,sh+8,5,9),(9,-28,4,8)]:
            rock(p,x,y,w,h)
        p.line([(-5,sh+18),(-2,sh+20),(-4,-32)],41)
        p.line([(-7,-34),(-5,-32),(-6,-29)],43)
    # Near arm is thick and low; the far hand stays behind the body/equipment.
    ax=3 if p.side else 10
    p.poly([(ax-3,sh+5),(ax+3,sh+6),(ax+5,-33-s),(ax+3,-26-s),
            (ax-1,-26-s),(ax-3,-30-s)],r)
    p.line([(ax+1,sh+8),(ax+2,-33-s)],r+2,2)
    ax=-1 if p.side else -12
    p.poly([(ax-3,sh+4),(ax+3,sh+3),(ax+5,sh+10),(ax+3,-31+s),
            (ax+2,-23+s),(ax-4,-22+s),(ax-6,-27+s),(ax-4,-33+s)],r)
    p.poly([(ax-2,sh+6),(ax+1,sh+6),(ax+2,sh+12),(ax,-30+s),
            (ax-3,-27+s),(ax-4,-30+s)],r+2,None)
    p.line([(ax-3,-26+s),(ax,-25+s)],r+3)
    if stage==0:
        p.line([(ax-1,-24+s),(ax+2,-8)],BARK0,3)
        p.poly([(ax-1,-17),(ax+4,-18),(ax+7,-10),(ax+5,-6),
                (ax,-7),(ax-2,-12)],BARK1)
        p.line([(ax,-15),(ax+3,-9)],BARK3)
    else:
        rock(p,ax-1,-18+s,9 if stage==1 else 8,17)
        p.line([(ax-5,-24+s),(ax-3,-22+s),(ax,-22+s)],r+2,2)
    # Heavy brow, off-centre nose and jaw. Back view has no facial features.
    p.poly([(hx-5,top+3),(hx,top),(hx+6,top+2),(hx+8,top+8),
            (hx+5,top+17),(hx-2,top+19),(hx-7,top+13),(hx-8,top+8)],r)
    if not p.back:
        p.poly([(hx-5,top+4),(hx,top+2),(hx+3,top+5),(hx+2,top+10),
                (hx-3,top+13),(hx-6,top+10)],r+2,None)
        p.line([(hx-6,top+7),(hx-2,top+7)],r,2)
        p.line([(hx-5,top+8),(hx-4,top+8)],GOLD)
        if not p.side:p.line([(hx+2,top+7),(hx+4,top+7)],INK)
        p.poly([(hx-4,top+9),(hx-2,top+9),(hx-2,top+12),(hx-6,top+12)],r+3,r+1)
        p.line([(hx-5,top+15),(hx+1,top+15),(hx+3,top+13)],INK)
        p.line([(hx-4,top+14),(hx-4,top+15)],BARK4)
    else:
        p.line([(hx-5,top+5),(hx-4,top+10),(hx,top+13)],r+2)
    if stage==0:
        p.poly([(hx-6,top+4),(hx-5,top),(hx-1,top-2),(hx+4,top),
                (hx+6,top+5),(hx+1,top+3),(hx-2,top+4)],BARK0)
    elif stage==1:
        p.line([(hx+4,top+10),(hx+3,top+17),(hx,top+20),(hx-4,top+17)],BARK0,3)
        p.line([(hx+2,top+17),(hx,top+18)],BARK2)
    else:
        rock(p,hx+1,top+5,7,9)
    return p.finish()


def gorger(facing,phase,stage):
    """Three anatomies: starved crawler, pendulous corpse, low heaving mound."""
    p=batch4_figure(facing,phase)
    s=p.step
    if p.side:p.sx=.78
    r=[SKIN,22,12][stage]
    def flesh(points,light=None):
        p.poly(points,r if light is None else r+light)
    def claw(x,y):
        for dx,dy in [(-2,1),(0,3),(2,2)]:
            p.line([(x+dx,y),(x+dx-1,y+dy+2),(x+dx-3,y+dy+3)],r+3)
    if stage==0:
        # Knocked knees, pinched waist and long forearms carry the hunched rib cage.
        for x,st in [(4,-s),(-5,s)]:
            flesh([(x-2,-23),(x+2,-22),(x+4+st,-13),(x+st,-6),
                   (x+st,-3),(x-6+st,-2),(x-6+st,-4),(x-2+st,-7),
                   (x+st,-13),(x-3,-19)])
            p.line([(x,-20),(x+2+st,-13),(x-2+st,-6)],r+2)
        p.poly([(-7,-26),(5,-26),(7,-20),(3,-17),(0,-20),(-4,-18),(-7,-21)],VELVET)
        flesh([(-9,-40),(-4,-49),(3,-51),(8,-47),(10,-39),(4,-31),
               (2,-24),(-4,-24),(-7,-31)])
        flesh([(-5,-41),(-2,-47),(3,-48),(6,-44),(4,-35),(-1,-30),(-5,-33)],2)
        if p.back:
            p.line([(2,-48),(4,-42),(1,-33),(-1,-26)],r+3)
            for y in (-43,-39,-35):p.line([(1,y),(4,y+1)],r)
        else:
            for y in (-40,-36,-32):p.line([(-5,y),(-2,y+2),(2,y)],r)
        for x,st,y in [(7,-s,-39),(-9,s,-35)]:
            flesh([(x-2,y-3),(x+2,y),(x+3,y+8),(x+st+1,-15),
                   (x+st-1,-12),(x+st-4,-14),(x+st-3,-20),(x-3,y+8)])
            p.line([(x,y),(x+1,y+8),(x+st-2,-16)],r+3)
            claw(x+st-2,-14)
        p.line([(3,-48),(6,-44),(7,-40)],r+3)
        if not p.back:
            for y in (-39,-35):p.line([(-4,y),(-1,y+1),(2,y-1)],r+3)
        hx,hy=(-11,-40) if p.side else (-7,-42)
    elif stage==1:
        # Short legs disappear into a heavy pendulous belly; the upper back arches.
        for x,st in [(6,-s),(-5,s)]:
            flesh([(x-4,-22),(x+4,-23),(x+3+st,-12),(x+1+st,-5),
                   (x+3+st,-2),(x-5+st,-2),(x-5+st,-6),(x-2+st,-12)])
            p.line([(x,-18),(x+st,-10),(x-2+st,-5)],r+2,2)
        flesh([(-8,-46),(-2,-55),(7,-56),(13,-48),(14,-36),(16,-27),
               (12,-17),(5,-13),(-5,-15),(-12,-23),(-14,-34)])
        flesh([(-6,-45),(0,-52),(6,-52),(9,-45),(9,-34),(12,-27),
               (8,-19),(-1,-17),(-8,-23),(-10,-33)],1)
        flesh([(-8,-32),(-2,-38),(5,-36),(9,-28),(5,-21),(-2,-21),(-7,-25)],2)
        p.line([(-6,-23),(-2,-20),(5,-21)],r+3)
        p.line([(0,-30),(-1,-28),(1,-27)],r)
        # Grave earth is clustered mud on the shoulder, belly underside and feet.
        for pts in [[(8,-49),(12,-44),(10,-38),(7,-40)],
                    [(-9,-24),(-3,-19),(5,-18),(2,-15),(-6,-18)],
                    [(-3,-36),(0,-37),(3,-34),(1,-32),(-3,-33)]]:
            p.poly(pts,BARK1,None)
        p.line([(-5,-19),(0,-17),(3,-18)],BARK2)
        if p.back:
            p.line([(3,-51),(5,-43),(3,-34)],r,2)
            p.poly([(-7,-39),(-3,-43),(0,-39),(-1,-33),(-6,-32)],BARK1,None)
        for x,st in [(13,-s),(-12,s)]:
            flesh([(x-3,-43),(x+2,-40),(x+3,-30),(x+st+3,-21),
                   (x+st,-16),(x+st-4,-18),(x-3,-29)])
            p.line([(x,-39),(x,-31),(x+st,-22)],r+2,2)
            claw(x+st,-18)
        if p.back:
            flesh([(-7,-46),(-1,-51),(6,-51),(10,-43),(11,-31),(10,-21),
                   (3,-17),(-6,-20),(-9,-29)],1)
            p.line([(3,-49),(5,-41),(3,-32),(3,-23)],r)
            p.line([(-5,-43),(-1,-46),(1,-43)],r+2)
            p.poly([(-6,-28),(-2,-26),(0,-21),(-5,-22)],BARK1,None)
        else:
            p.line([(-7,-31),(-5,-35),(-1,-36)],r+3)
            p.line([(6,-33),(9,-29),(8,-25)],r+1)
            p.line([(3,-49),(7,-46),(8,-42)],r+2)
            p.line([(-5,-20),(0,-18),(5,-20)],BARK2)
        hx,hy=(-11,-46) if p.side else (-7,-49)
    else:
        # Wide, low flesh mound: a buried pelvis, folded flanks and knuckle supports.
        for x,st in [(10,-s),(-9,s)]:
            flesh([(x-5,-15),(x+4,-16),(x+5+st,-7),(x+8+st,-3),
                   (x+2+st,-2),(x-3+st,-5),(x-5,-9)])
            p.line([(x,-10),(x+1+st,-6),(x+5+st,-4)],r+2,2)
        flesh([(-18,-22),(-17,-33),(-13,-43),(-5,-48),(4,-47),
               (13,-41),(18,-31),(20,-19),(17,-11),(8,-6),(-2,-7),(-14,-12)])
        flesh([(-15,-29),(-12,-40),(-5,-45),(3,-44),(10,-39),(13,-29),
               (15,-19),(9,-11),(0,-10),(-11,-15)],1)
        flesh([(-13,-26),(-8,-35),(-1,-34),(5,-28),(9,-20),(6,-14),
               (-2,-13),(-11,-18)],2)
        p.line([(-11,-19),(-5,-15),(3,-15)],r+3)
        p.line([(3,-37),(9,-32),(11,-25)],r)
        p.line([(7,-24),(11,-20),(10,-17)],r)
        p.poly([(11,-15),(16,-19),(17,-13),(10,-8),(3,-9),(5,-12)],BARK0,None)
        p.poly([(-13,-39),(-9,-43),(-5,-42),(-7,-37),(-11,-35)],BARK0,None)
        p.line([(-11,-39),(-8,-41)],BARK2)
        if p.back:
            p.line([(-1,-44),(5,-38),(7,-30)],r+2,2)
            p.line([(5,-37),(9,-36)],r)
        # Unequal forelimbs bracket the sagging mass; no upright human trunk.
        flesh([(12,-32),(17,-30),(19,-22),(18+s,-9),(13+s,-5),(9+s,-7),
               (10+s,-11),(14,-15),(13,-23)])
        p.line([(15,-28),(16,-21),(15+s,-10)],r+2,2)
        claw(13+s,-7)
        flesh([(-13,-31),(-17,-28),(-19,-18),(-20-s,-9),(-16-s,-5),
               (-11-s,-6),(-11-s,-9),(-15,-13),(-12,-23)])
        p.line([(-15,-27),(-16,-19),(-17-s,-10)],r+3,2)
        claw(-15-s,-7)
        if p.back:
            flesh([(-10,-40),(-4,-44),(3,-43),(10,-36),(13,-26),(10,-18),
                   (1,-14),(-9,-18),(-13,-28)],1)
            p.line([(-1,-42),(4,-36),(5,-28),(2,-19)],r)
            p.line([(-8,-36),(-4,-38),(-1,-35)],r+2)
            p.line([(7,-33),(10,-27),(8,-23)],r+2)
        else:
            p.line([(0,-41),(6,-38),(9,-34)],r+2,2)
            p.line([(-10,-22),(-6,-18),(-1,-17)],r+3)
            p.line([(0,-32),(4,-29),(6,-25)],r+1)
            p.poly([(9,-25),(12,-23),(11,-19),(8,-18)],BARK0,None)
        hx,hy=(-12,-34) if p.side else (-8,-37)
    # Bald skull, one broad dark opening and two separated fangs. Never tooth bars.
    p.poly([(hx-4,hy+1),(hx,hy-1),(hx+5,hy+1),(hx+7,hy+5),
            (hx+5,hy+12),(hx+1,hy+16),(hx-5,hy+14),(hx-7,hy+9),(hx-7,hy+5)],r)
    p.poly([(hx-4,hy+2),(hx,hy),(hx+3,hy+2),(hx+3,hy+5),
            (hx-1,hy+7),(hx-5,hy+5)],r+2,None)
    p.line([(hx-3,hy+2),(hx,hy+1)],r+3)
    if not p.back:
        p.line([(hx-5,hy+6),(hx-2,hy+7)],INK,2)
        p.line([(hx-4,hy+6),(hx-3,hy+6)],EMBER)
        if not p.side:p.line([(hx+2,hy+6),(hx+4,hy+5)],INK)
        p.poly([(hx-6,hy+9),(hx-2,hy+8),(hx+3,hy+9),(hx+3,hy+12),
                (hx,hy+15),(hx-4,hy+14),(hx-6,hy+12)],INK,None)
        p.poly([(hx-5,hy+9),(hx-3,hy+9),(hx-4,hy+11)],BARK4,None)
        p.line([(hx+1,hy+13),(hx+1,hy+14)],BARK4)
        p.line([(hx-4,hy+15),(hx-1,hy+16),(hx+2,hy+14)],r+2)
        p.line([(hx+4,hy+8),(hx+3,hy+11)],r+1)
        p.line([(hx-6,hy+7),(hx-5,hy+7)],r+3)
    else:
        p.line([(hx+3,hy+4),(hx+4,hy+8),(hx+1,hy+12)],r+1)
    return p.finish()


def blade(p,x,y,length,royal=False):
    p.line([(x,y+2),(x,y+7)],BARK1,2)
    p.poly([(x-1,y),(x-1,y-length+3),(x+1,y-length),
            (x+2,y-length+4),(x+1,y)],40)
    p.line([(x,y-2),(x,y-length+4)],44)
    p.line([(x+1,y-3),(x+1,y-length+5)],42)
    p.line([(x-4,y),(x+4,y)],BARK3 if royal else 42,2)
    if royal:p.line([(x,y+5),(x,y+6)],GOLD)


def skull(p,x,y,side=False,back=False,large=False):
    w=5 if large else 4
    p.poly([(x-w,y+2),(x-2,y),(x+3,y),(x+w+1,y+3),
            (x+w,y+8),(x+2,y+9),(x+1,y+13),(x-3,y+13),
            (x-4,y+9),(x-w-1,y+6)],BARK1)
    p.poly([(x-w+1,y+3),(x-2,y+1),(x+2,y+1),(x+3,y+5),
            (x+1,y+8),(x-3,y+8)],BARK3,None)
    p.line([(x-2,y+2),(x+1,y+2)],BARK4)
    if back:
        p.line([(x+1,y+4),(x,y+7),(x+1,y+9)],BARK2)
    else:
        p.poly([(x-4,y+5),(x-1,y+5),(x-1,y+8),(x-3,y+8)],INK,None)
        p.line([(x-3,y+6),(x-2,y+6)],SPIRIT_RAMPS['water']+3)
        if not side:p.line([(x+2,y+5),(x+3,y+6)],INK,2)
        p.line([(x-1,y+9),(x-2,y+10)],INK)
        p.line([(x-3,y+12),(x+1,y+12)],BARK4)
        p.line([(x-1,y+11),(x-1,y+12)],BARK1)


def undead_warrior(facing,phase,stage,bones=False):
    p=batch4_figure(facing,phase)
    s=p.step
    top=([-60,-65,-73] if bones else [-62,-71,-80])[stage]
    sh=top+16
    # Lengthen the legs as the upper tiers grow; chest stays anatomical.
    # This is a coordinate projection before drawing, never bitmap resizing.
    waist=[-28,-33,-38][stage]
    native_pts=p.pts
    def anatomy(points):
        def ycoord(y):
            if y<=sh:return y
            if y>=-27:return y*waist/-27
            return sh+(y-sh)*(waist-sh)/(-27-sh)
        return native_pts([(round(x*.78) if p.side else x,round(ycoord(y))) for x,y in points])
    p.pts=anatomy
    cloth=VELVET if not bones else 34
    armor=40
    # Trailing cape belongs to duelists; legionaries have short split tabards.
    if not bones:
        tail=[-16,-10,-7][stage]
        p.poly([(-4,sh),(7,sh+1),(10,-31),(14+s,tail),
                (8+s,tail+2),(4+s,tail-2),(-1+s,tail+1),(-6,-30)],cloth)
        p.poly([(2,sh+5),(6,sh+5),(7,-31),(10+s,tail-1),
                (6+s,tail),(3,-30)],cloth+1,None)
        p.line([(5,sh+8),(5,-30),(8+s,tail-1)],cloth+3)
        if stage==2:p.line([(5+s,tail),(8+s,tail+1),(12+s,tail-1)],BARK3)
    for near in (False,True):
        x=(-4 if near else 5) if not p.side else (-2 if near else 2)
        st=s*(1 if near else -1)
        if bones and stage<2:
            p.line([(x,-25),(x+st*2,-14),(x-1+st*3,-4)],BARK1,4)
            p.line([(x-1,-24),(x-1+st*2,-15)],BARK4)
            p.line([(x+st*2,-12),(x-2+st*3,-5)],BARK3,2)
            p.line([(x-3+st*3,-3),(x+1+st*3,-3)],BARK3,2)
        else:
            p.poly([(x-3,-27),(x+3,-27),(x+3+st,-16),
                    (x+2+st*2,-5),(x+1+st*3,-2),(x-5+st*3,-2),
                    (x-6+st*3,-4),(x-2+st*2,-7),(x-3+st,-16)],armor)
            p.line([(x-1,-24),(x+st,-17),(x-1+st*2,-8)],43,2)
            p.line([(x-2+st,-15),(x+2+st,-15)],44)
            p.line([(x-4+st*3,-3),(x+st*3,-3)],42)
    # Chest plane is shifted left, with the narrow side plane on screen right.
    chest=[(-7,sh+1),(2,sh-1),(8,sh+3),(7,-27),(2,-23),(-6,-25),(-9,sh+9)]
    p.poly(chest,armor if not bones or stage else BARK1)
    if bones and stage==0:
        p.poly([(-6,sh+4),(2,sh+3),(5,sh+7),(4,-29),(-5,-29)],INK,None)
        p.line([(-1,sh+4),(0,-27)],BARK2,2)
        for y in range(sh+5,-29,4):
            p.line([(-6,y),(-4,y+2),(0,y+1),(4,y-1)],BARK3)
        p.poly([(-6,-28),(0,-26),(5,-29),(4,-24),(0,-23),(-4,-24)],BARK2)
    else:
        p.poly([(-6,sh+2),(1,sh+1),(3,sh+6),(2,-29),(-4,-28),(-7,sh+9)],42,None)
        p.line([(-5,sh+4),(0,sh+3),(1,sh+9)],44)
        p.line([(3,sh+5),(5,sh+8),(4,-29)],41)
        # Overlapping lower breastplate/lames prevent a featureless metal tube.
        for y in (-35,-31):
            if y>sh+12:p.line([(-5,y),(-1,y+1),(4,y-1)],41)
        if stage==2 and not p.back:
            p.line([(-4,sh+14),(-3,-33),(0,-31),(2,-33),(3,sh+14)],BARK2)
        if p.back:p.line([(-3,sh+7),(1,sh+10),(3,sh+7)],41)
        else:
            p.line([(-5,sh+11),(-1,sh+14),(2,sh+12)],43)
            p.line([(-2,sh+7),(-2,sh+11)],BARK3 if stage==2 else VELVET+3)
        p.poly([(-7,-29),(6,-29),(8,-22),(4,-20),(0,-23),(-5,-21),(-8,-23)],41)
        p.line([(-6,-27),(5,-27)],BARK2)
        if bones:
            p.poly([(-3,-26),(3,-26),(4,-16),(0,-18),(-3,-17)],cloth)
            p.line([(-1,-25),(0,-19)],cloth+3)
    if p.back and not bones:
        p.poly([(-6,sh),(5,sh),(7,-30),(11+s,-10),(5+s,-7),
                (0+s,-10),(-4+s,-8),(-7,-29)],cloth)
        p.line([(-5,sh+2),(0,sh+5),(4,sh+2)],BARK2 if stage==2 else cloth+2)
        p.line([(-3,sh+7),(-3,-29),(s,-12)],cloth+2)
        p.line([(3,sh+8),(4,-28),(7+s,-11)],cloth+1)
    if p.back and bones and stage==0:
        p.line([(0,sh+4),(1,-26)],BARK1,3)
        for y in range(sh+5,-27,3):p.line([(-1,y),(1,y)],BARK4)
    # Narrow far arm and sword project outside the torso, held on the far side.
    ax=7 if not p.side else -7
    st=-s
    p.line([(ax,sh+5),(ax+2,sh+15),(ax+3,-26+st)],BARK1 if bones and stage==0 else 41,3)
    p.line([(ax,sh+7),(ax+1,sh+14)],BARK3 if bones and stage==0 else 43)
    swordx=-13 if p.side else ax+4
    if p.side:p.line([(ax+2,sh+15),(swordx,-24+st)],BARK1 if bones and stage==0 else 41,3)
    blade(p,swordx,-28+st,[18,24,30][stage],stage==2)
    p.line([(swordx-1,-24+st),(swordx+2,-24+st)],BARK3,2)
    # Near pauldron overlaps chest; a larger shield changes armored silhouettes.
    ax=-3 if p.side else -9
    if bones and stage==0:
        p.line([(ax,sh+5),(ax-2,sh+14),(ax-1,-21+s)],BARK1,3)
        p.line([(ax,sh+6),(ax-2,sh+13)],BARK4)
        p.line([(ax-2,sh+16),(ax-2,-22+s)],BARK3)
        p.line([(ax-3,-21+s),(ax,-21+s)],BARK4)
    else:
        p.plate(ax,sh+10,5 if stage==2 else 4,10,armor)
        p.line([(ax-1,sh+10),(ax-2,-27+s)],41,4)
        p.line([(ax-2,sh+11),(ax-3,-29+s)],43)
        shield=(bones and stage>=1) or (not bones and stage==1)
        if shield:
            w=3 if p.side else 6
            y=-24+s
            p.poly([(ax-w,y-13),(ax+w,y-12),(ax+w,y-2),
                    (ax,y+4),(ax-w,y-2)],BARK1)
            p.poly([(ax-w+1,y-11),(ax+w-1,y-10),(ax+w-1,y-3),
                    (ax,y+1),(ax-w+1,y-3)],cloth+1,None)
            if p.back:
                p.line([(ax-w+2,y-9),(ax+w-2,y-2)],BARK1,2)
                p.line([(ax-1,y-7),(ax+1,y-5)],43,2)
            else:
                p.line([(ax,y-9),(ax,y-1)],BARK3,2)
                p.line([(ax-w+2,y-6),(ax+w-2,y-6)],BARK3)
        else:
            p.line([(ax-2,-28+s),(ax-1,-23+s)],43,3)
            p.line([(ax-2,-22+s),(ax,-21+s)],BARK3,2)
    hx=-5 if p.side else -3
    # Vertebrae physically join jaw and gorget in every view.
    p.line([(hx,top+11),(hx+1,sh+3)],BARK1,4)
    p.line([(hx-1,top+13),(hx,sh+1)],BARK3)
    p.line([(hx-2,sh),(hx+3,sh)],41,2)
    skull(p,hx,top,p.side,p.back,stage==2)
    if stage>=1:
        # Open-faced sallet leaves the skull jaw visible from the down view.
        p.poly([(hx-6,top+5),(hx-5,top),(hx,top-3),(hx+5,top-1),
                (hx+7,top+4),(hx+5,top+10),(hx+3,top+9),(hx+3,top+3),
                (hx-2,top+2),(hx-4,top+5)],armor)
        p.line([(hx-4,top),(hx,top-2),(hx+3,top)],43)
        if p.back:p.poly([(hx-4,top+3),(hx+4,top+2),(hx+4,top+9),(hx-2,top+11)],41)
        if stage==2 and not bones:
            p.poly([(hx-5,top),(hx-6,top-6),(hx-2,top-3),(hx,top-7),
                    (hx+2,top-3),(hx+5,top-5),(hx+4,top)],BARK2)
            p.line([(hx-4,top-1),(hx+3,top-1)],BARK4)
        elif bones:
            p.poly([(hx+1,top-2),(hx+2,top-7),(hx+5,top-8),
                    (hx+8,top-4),(hx+8,top+4),(hx+5,top+1),(hx+4,top-4)],cloth)
            p.line([(hx+3,top-5),(hx+5,top-5),(hx+6,top-2)],cloth+3)
    elif not bones:
        p.poly([(hx-5,top+3),(hx-4,top-1),(hx+1,top-3),(hx+5,top),
                (hx+5,top+5),(hx+2,top+2),(hx-1,top+1)],41)
        p.line([(hx-3,top),(hx+1,top-1)],43)
    if stage==2 and bones:
        # An ossuary reliquary fixed to the near shoulder, rather than a crown.
        skull(p,ax,sh-1,p.side,p.back)
    return p.finish()


def shade(facing,phase,stage):
    p=batch4_figure(facing,phase)
    s=p.step
    r=SPIRIT_RAMPS['water'] if stage==0 else SPIRIT_RAMPS['wind']
    if stage==0:
        # A small lantern soul with a turned face and one long trailing flame.
        ox=-3 if p.side else 0
        p.poly([(ox+2,-42),(ox+6,-35),(ox+9,-30),(ox+8,-23),
                (ox+4,-18),(ox+3+s*2,-13),(ox+8+s*2,-9),
                (ox+1+s,-10),(ox-3,-17),(ox-8,-21),(ox-9,-28),
                (ox-6,-34),(ox-1,-36)],r)
        p.poly([(ox,-37),(ox+4,-31),(ox+5,-26),(ox+2,-20),
                (ox-3,-21),(ox-6,-26),(ox-4,-31)],r+2,None)
        p.poly([(ox-1,-33),(ox+2,-29),(ox+1,-24),(ox-3,-25),(ox-4,-28)],r+4,None)
        if not p.back:
            p.line([(ox-4,-28),(ox-2,-28)],r)
            if not p.side:p.line([(ox+2,-28),(ox+3,-29)],r)
            p.line([(ox-2,-24),(ox,-23)],r+1)
        else:p.line([(ox+2,-31),(ox+3,-27),(ox+1,-24)],r+3)
        p.line([(ox+4,-17),(ox+5+s,-14),(ox+9+s,-12)],r+2)
        return p.finish()
    top=-62 if stage==1 else -78
    sh=top+16
    # Attached drifting robe tails; no blurred glow or disconnected noise pixels.
    p.poly([(-8,sh+2),(-2,sh-2),(7,sh),(10,sh+8),(7,-29),
            (12+s*2,-13),(8+s,-7),(2+s,-10),(-1+s,-6),(-5,-14),
            (-10+s,-10),(-13+s,-15),(-10,-30)],r)
    p.poly([(-7,sh+4),(-2,sh),(2,sh+4),(2,-30),(5+s,-15),
            (2+s,-13),(-2,-21),(-5,-16),(-8,-20),(-8,-32)],r+1,None)
    p.poly([(-5,sh+6),(-2,sh+5),(-1,-31),(-3,-22),(-6,-26)],r+2,None)
    p.line([(-6,-30),(-5,-22),(-7+s,-16)],r+3)
    p.line([(5,sh+7),(4,-31),(8+s,-15)],r+2)
    if p.back:
        p.line([(-3,sh+3),(1,sh+8),(4,sh+4)],r+3)
        p.line([(0,sh+10),(1,-30),(3+s,-17)],r)
    # Trailing far sleeve; near arm crosses the body or carries the tolling bell.
    p.poly([(7,sh+3),(11,sh+8),(12,-30-s),(15,-25-s),(11,-24-s),
            (7,-29-s),(5,sh+13)],r)
    p.line([(9,sh+7),(10,-30-s),(12,-27-s)],r+2)
    ax=-4 if p.side else -10
    p.poly([(ax,sh+2),(ax+4,sh+5),(ax+3,sh+15),(ax+5,-29+s),
            (ax+1,-24+s),(ax-3,-26+s),(ax-4,sh+14)],r)
    p.line([(ax,sh+6),(ax-1,sh+14),(ax+1,-28+s)],r+3)
    hx=-5 if p.side else -3
    p.poly([(hx-6,top+6),(hx-3,top),(hx+3,top-1),(hx+8,top+6),
            (hx+7,top+16),(hx+3,top+20),(hx-5,top+18),(hx-8,top+12)],r)
    if not p.back:
        p.poly([(hx-4,top+5),(hx+1,top+3),(hx+4,top+7),(hx+3,top+13),
                (hx-1,top+17),(hx-5,top+12)],r+3,None)
        p.line([(hx-3,top+5),(hx,top+4),(hx+1,top+7)],r+5)
        p.line([(hx-4,top+8),(hx-2,top+8),(hx-2,top+12)],r)
        if not p.side:p.line([(hx+1,top+8),(hx+2,top+8),(hx+2,top+13)],r)
        p.line([(hx-1,top+13),(hx-1,top+15)],r)
    else:p.line([(hx-3,top+4),(hx+1,top+2),(hx+4,top+7),(hx+3,top+13)],r+2)
    p.line([(hx-5,top+3),(hx-7,top+9),(hx-5,top+15)],r+2)
    if stage==1:
        # A mourning veil trails behind the head; near hand clutches the breast.
        p.poly([(hx+5,top+2),(hx+9,top+8),(hx+8,-35),
                (hx+12+s,-28),(hx+6,-31),(hx+4,top+15)],r)
        p.line([(hx+7,top+9),(hx+6,-37),(hx+8,-32)],r+2)
        if not p.back:p.line([(ax+2,-28+s),(ax+5,-32+s),(ax+7,-32+s)],r+4,2)
    else:
        # Bronze funeral bell hangs visibly from the near hand on a short chain.
        bx=ax+1
        p.line([(bx,-26+s),(bx,-20+s)],BARK3)
        p.poly([(bx-3,-19+s),(bx-4,-13+s),(bx-6,-11+s),
                (bx-6,-9+s),(bx+6,-9+s),(bx+6,-11+s),
                (bx+4,-13+s),(bx+3,-19+s),(bx,-21+s)],28)
        p.poly([(bx-2,-18+s),(bx+1,-19+s),(bx+2,-12+s),
                (bx-3,-12+s)],30,None)
        p.line([(bx-1,-18+s),(bx-2,-13+s)],32)
        p.line([(bx-5,-10+s),(bx+5,-10+s)],31)
        p.line([(bx,-8+s),(bx+s,-6+s)],BARK3,2)
        p.line([(-5,sh+2),(0,sh+5),(6,sh+2)],BARK1,2)
        for x,y in [(-5,sh+4),(0,sh+7),(6,sh+4)]:p.line([(x,y),(x,y+2)],BARK3)
    return p.finish()


def batch4_painter(cid):
    family,stage=divmod(list(BATCH4).index(cid),3)
    painters=[lout,gorger,
              lambda f,p,s:undead_warrior(f,p,s,False),
              lambda f,p,s:undead_warrior(f,p,s,True),shade]
    return lambda f,p:painters[family](f,p,stage)


def batch4_review():
    credits=[]
    refs=['gnoll','pebble-mote','bedrock-spirit']
    contact=Image.new('RGB',(5*384,5*640),'#45484a')
    cd=ImageDraw.Draw(contact)
    ids=list(BATCH4)
    for row in range(5):
        for col,cid in enumerate(ids[row*3:row*3+3]+['gnoll','bedrock-spirit']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            w,h=im.width//3,im.height//4
            stand=im.crop((w,0,2*w,h)).resize((w*4,h*4),Image.Resampling.NEAREST)
            contact.paste(stand,(col*384+(384-w*4)//2,row*640+(144-h)*4),stand)
            cd.text((col*384+8,row*640+586),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with existing reference art.')
    for cid in ids:
        im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
        w,h=im.width//3,im.height//4
        for facing,label in enumerate(['down','left','right','up']):
            plate=Image.new('RGBA',(w*3+144,max(h,96)+10),'#45484a')
            plate.alpha_composite(im.crop((0,facing*h,w*3,(facing+1)*h)),(0,10))
            for i,ref in enumerate(refs):
                refim=Image.open(ART/(ref+'-walk.png')).convert('RGBA')
                plate.alpha_composite(refim.crop((48,0,96,96)),(w*3+i*48,max(h,96)-86))
            plate=plate.resize((plate.width*8,plate.height*8),Image.Resampling.NEAREST).convert('RGB')
            ImageDraw.Draw(plate).text((8,6),f'{cid} / {label} / step - stand - step / x8 | gnoll / pebble / bedrock',fill='#eee8d2')
            name=f'{cid}-{label}-x8.png'
            plate.save(JOB/name)
            credits.append(f'- `{name}` — generated by script; nearest-neighbour x8, with existing reference art.')
        # Compact all-direction plate for inspecting a whole gait at once.
        rows=[im.crop((0,row*h,w*3,(row+1)*h)) for row in range(4)]
        top=min(row.getbbox()[1] for row in rows)
        bottom=max(row.getbbox()[3] for row in rows)
        rh=max(bottom-top,96)+5
        allviews=Image.new('RGBA',(w*3+96,rh*4),'#45484a')
        for row,crop in enumerate(rows):
            allviews.alpha_composite(crop.crop((0,top,w*3,bottom)),(0,row*rh+rh-(bottom-top)))
            for i,ref in enumerate(['gnoll','bedrock-spirit']):
                refim=Image.open(ART/(ref+'-walk.png')).convert('RGBA')
                allviews.alpha_composite(refim.crop((48,0,96,96)),(w*3+i*48,row*rh+rh-96))
        allviews=allviews.resize((allviews.width*8,allviews.height*8),Image.Resampling.NEAREST).convert('RGB')
        d=ImageDraw.Draw(allviews)
        for row,label in enumerate(['down','left','right','up']):
            d.text((8,row*rh*8+4),f'{cid} / {label} / x8',fill='#eee8d2')
        name=f'{cid}-all-frames-x8.png'
        allviews.save(JOB/name)
        credits.append(f'- `{name}` — generated by script; all twelve frames, nearest-neighbour x8, with existing reference art.')
    (JOB/'CREDITS.md').write_text('# Batch 4 review images\n\nExisting reference art retains its provenance in the creature-art README.\n\n'+'\n'.join(credits)+'\n')


def batch4_register():
    import json
    from pathlib import Path
    from inventory import families,find,write_report
    path=ART/'pack.json'
    pack=json.loads(path.read_text())
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    old_ids=['ogre','hill-giant','stone-giant','ghoul','ghast','ghast',
             'skeleton','wight','wight','skeleton','skeleton','wight',
             'will-o-wisp','specter','wraith']
    for (cid,(name,size,w,h)),old in zip(BATCH4.items(),old_ids):
        if name in creatures[old]['match']:creatures[old]['match'].remove(name)
        c={'id':cid,'match':[name],'size':size,'w':w,'h':h,'frames':3,
           'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        entry={'id':cid+'-walk','png':f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',
               'width':w*144,'height':h*192}
        if cid in creatures:assert creatures[cid]==c,cid
        else:pack['creatures'].append(c)
        if entry['id'] in sheets:assert sheets[entry['id']]==entry,cid
        else:pack['sheets'].append(entry)
    path.write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    path=ART/'CREDITS.md'
    text=path.read_text()
    for cid in BATCH4:
        if f'`{cid}-walk.png`' not in text:
            text+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    path.write_text(text)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    path=JOB/'MISSING.md'
    text=path.read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    text+='\n## Classic art assignments\n\nBatch 4 adds fifteen bespoke sheets for louts, gorgers, grave-duelists, bones and shades. '
    text+='Only Peak Colossus uses 96×144 frames; the other fourteen use 48×96. Down poses turn in three-quarter view. '
    text+='Classic fantasy now has 55 names using scripted art and 58 borrowing existing figures. No rules or combat footprints change.\n\n'
    text+='| Family | Display name | Pack art | Source |\n| --- | --- | --- | --- |\n'
    bespoke=set(BATCH4)|set(BATCH3)|{c for ids in SPIRIT_IDS.values() for c in ids}|set(GEL_RAMPS)|{'mire-tick','cinder-moth'}
    for family in families():
        for name in family['names'].get('high_fantasy',[]):
            cid=find(pack,name)
            text+=f"| {family['id']} | {name} | {cid} | {'scripted' if cid in bespoke else 'existing'} |\n"
    path.write_text(text)


def batch4_main():
    import os
    from pathlib import Path
    global JOB
    JOB=Path(os.environ.get('SPRITE_JOB_DIR',JOB.parent/'sprites4'))
    JOB.mkdir(parents=True,exist_ok=True)
    for cid,(_,_,w,h) in BATCH4.items():
        sheet(cid+'-walk',batch4_painter(cid),(w*48,h*48))
    batch4_register()
    batch4_review()


# Batch 5: cyberpunk equipment, compact restrained signal colors, no fantasy props.
BATCH5_COLORS = BATCH3_COLORS + [
    '#392b3c','#71504f','#a97962','#d4ab83','#efd2a2',  # human skin
    '#203341','#315765','#498c95','#7bc5bc','#d0e8cc',  # status glass
    '#31253f','#59395e','#905675','#bf8397','#e4bdb5',  # technical fabric
]
HUMAN, SIGNAL, TECH = len(BATCH3_COLORS),len(BATCH3_COLORS)+5,len(BATCH3_COLORS)+10
BATCH5_PALETTE = [v for c in BATCH5_COLORS for v in bytes.fromhex(c[1:])]
BATCH5_PALETTE += [0]*(768-len(BATCH5_PALETTE))
BATCH5 = {
    **{cid:BATCH4[cid] for cid in ['ditch-ghoul','crypt-gorger','mound-glutton']},
    'corp-security': ('Corp Security','medium',1,2),
    'riot-trooper': ('Riot Trooper','medium',1,2),
    'tower-guard-captain': ('Tower Guard Captain','medium',1,2),
    'gang-shooter': ('Gang Shooter','medium',1,2),
    'optic-wired-gunner': ('Optic-Wired Gunner','medium',1,2),
    'rooftop-ghost': ('Rooftop Ghost','medium',1,2),
    'script-kid': ('Script Kid','medium',1,2),
    'wire-burner': ('Wire Burner','medium',1,2),
    'daemon-weaver': ('Daemon Weaver','medium',1,2),
    'gnatcam': ('Gnatcam','tiny',1,2),
    'hornet-kite': ('Hornet-Kite','small',1,2),
    'halo-overseer': ('Halo Overseer','medium',1,2),
}


# Per-person five-tone ramps: cool shadows, restrained warm skin highlights.
CYBER_SKIN_RAMPS = [
    ['#302633','#59404a','#855b55','#b88168','#dba88a'],  # gang: warm brown
    ['#282431','#44343d','#654747','#906354','#b88b71'],  # gunner: deep brown
    ['#3a3040','#71606a','#a58a85','#c7aaa0','#e3c9b6'],  # ghost: cool fair
    ['#39303e','#706066','#a58b78','#cbb393','#e8d4b3'],  # kid: olive
    ['#352833','#61434a','#966456','#c18c72','#e0b194'],  # burner: copper
    ['#3a3042','#75616e','#ad8c92','#d1b1ae','#ecd3c6'],  # weaver: rose fair
]


def cyber_skin_palette(index):
    palette=BATCH5_PALETTE.copy()
    palette[HUMAN*3:(HUMAN+5)*3]=[v for c in CYBER_SKIN_RAMPS[index] for v in bytes.fromhex(c[1:])]
    return palette


def cyber_person(facing,phase,family,stage):
    p=batch4_figure(facing,phase)
    p.im.putpalette(BATCH5_PALETTE)
    s=p.step
    if p.side:p.sx=.76
    guard=family=='security'
    hacker=family=='hacker'
    if not guard:p.im.putpalette(cyber_skin_palette(stage+(3 if hacker else 0)))
    coat=(hacker and stage>0) or (family=='shooter' and stage==2)
    sh=(-49 if hacker else -53)-stage*3
    hip=-25
    r=BLUE if guard else TECH if hacker else [VELVET,40,BLUE][stage]
    hx=-4 if not p.side else -6
    hy=sh-11
    # Separated trouser legs and thick sneaker/boot soles; no robes under the coat.
    for near,x,st in [(False,4,-s),(True,-5,s)]:
        if p.side:x=2 if not near else -2
        p.poly([(x-3,hip),(x+3,hip),(x+3+st,-14),(x+1+st*2,-6),
                (x+3+st*2,-3),(x-5+st*2,-2),(x-6+st*2,-5),
                (x-3+st*2,-8),(x-2+st,-15)],40)
        p.line([(x-1,hip+3),(x+st,-14),(x-2+st*2,-8)],42 if near else 41,2)
        p.line([(x-5+st*2,-3),(x+2+st*2,-3)],43)
        if guard:
            p.plate(x+st,-13,3,6,BLUE)
    # Back-mounted equipment is visibly different from the front in every row.
    if hacker and stage==2:
        for x in (-10,8):
            p.poly([(x-3,sh-4),(x+3,sh-4),(x+4,sh+20),(x-2,sh+23)],40)
            p.line([(x-1,sh-2),(x-1,sh+18)],42)
            p.line([(x+1,sh+2),(x+1,sh+8)],SIGNAL+3)
        p.line([(8,sh-4),(9,sh-12),(13,sh-16)],41,2)
        p.line([(12,sh-16),(14,sh-16)],SIGNAL+3)
    if coat:
        p.poly([(-9,sh+6),(8,sh+5),(10,-28),(13+s,-12),(5+s,-15),
                (0,-22),(-3,-14),(-12-s,-12),(-9,-29)],r)
        p.poly([(-8,sh+10),(-4,sh+12),(-4,-26),(-8-s,-15),(-10-s,-14)],r+1,None)
        p.line([(7,sh+12),(7,-27),(10+s,-15)],r+2)
        p.line([(-10-s,-14),(-6-s,-15)],SIGNAL+2 if hacker else r+3)
    # Torso seam sits off center for a down-left three-quarter pose.
    width=11 if (guard and stage==2) or (family=='shooter' and stage==1) else 9 if guard else 8
    p.poly([(-width,sh+4),(-4,sh),(4,sh+1),(width,sh+6),
            (width-2,-28),(3,-23),(-6,-24),(-width,-31)],r)
    p.poly([(-width+2,sh+5),(-4,sh+2),(0,sh+4),(1,-26),
            (-5,-26),(-width+1,-32)],r+1,None)
    p.line([(-width+3,sh+5),(-5,sh+3)],r+3)
    p.line([(2,sh+6),(3,-28)],r)
    p.line([(-6,-26),(6,-26)],INK,2)
    p.line([(-1,-26),(1,-26)],43)
    if guard:
        p.plate(-1,sh+20,7,16,40)
        p.line([(-6,sh+7),(2,sh+7)],43)
        for x in (-5,0,4):p.plate(x,sh+25,2,5,BLUE,False)
        # One amber rank patch, no ornamental heraldry.
        p.line([(4,sh+10),(5,sh+10)],GOLD,2)
        if stage==2:
            p.plate(9,sh+10,5,10,BLUE)
            p.line([(7,sh+3),(11,sh+4)],GOLD)
            p.line([(7,sh),(7,sh-12)],40)
    elif hacker:
        p.line([(-3,sh+5),(-2,-29)],SIGNAL+1)
        p.line([(-3,sh+8),(-2,sh+8)],SIGNAL+3)
        if stage==0:
            # Slung courier bag and hoodie drawstring.
            p.line([(5,sh+3),(-8,-31)],40,3)
            p.plate(-8,-24,5,10,40)
            p.line([(-11,-31),(-6,-31)],SIGNAL+2)
    else:
        p.line([(6,sh+3),(-6,-29)],40,3)
        for x,y in [(2,sh+10),(-1,sh+16),(-4,sh+22)]:
            p.line([(x,y),(x+2,y+1)],BARK3)
        if stage==1:p.plate(0,sh+20,6,14,BLUE)
    if p.back:
        p.plate(1,sh+24,6,21,40)
        p.line([(-3,sh+6),(4,sh+6)],42)
        p.line([(-2,sh+14),(4,sh+14)],SIGNAL+2 if hacker else 41)
        if hacker:
            p.line([(6,sh+3),(11,sh+13),(10,-27),(5,-25)],INK,2)
            p.line([(7,sh+4),(12,sh+13),(11,-28)],SIGNAL+1)
    # Far arm hangs by the weapon or the shield, near arm bends over the chest.
    for near in (False,True):
        x=-9 if near else width
        if p.side:x=-4 if near else 5
        y=sh+7
        end=-7 if near else 11
        ey=-35+s if near else -29-s
        if family=='shooter' and stage and not near and not p.back:
            end,ey=4,-33+s
        p.poly([(x-3,y),(x+2,y-1),(x+4,y+8),(end+3,ey-1),
                (end+1,ey+4),(end-3,ey+3),(x-3,y+11)],r)
        p.line([(x-1,y+2),(x,y+9),(end,ey)],r+2 if near else r+1,2)
        p.plate(end,ey+4,3,6,40 if guard or stage==1 else HUMAN)
    # A visible neck bridges the offset jaw and high jacket collar.
    p.poly([(hx-1,hy+10),(hx+4,hy+10),(hx+5,sh+4),(hx+1,sh+7),
            (hx-2,sh+4)],HUMAN if not guard else 40)
    p.line([(hx+2,hy+12),(hx+2,sh+3)],HUMAN+2 if not guard else 42,2)
    p.line([(hx-2,sh+3),(hx+1,sh+6),(hx+5,sh+3)],r+2)
    # Heads include scalp/hair or a helmet, a visible near ear and offset jaw.
    p.poly([(hx-4,hy+3),(hx-1,hy),(hx+4,hy+1),(hx+6,hy+5),
            (hx+5,hy+12),(hx+1,hy+15),(hx-4,hy+12),(hx-5,hy+8)],HUMAN)
    p.poly([(hx-3,hy+4),(hx+1,hy+2),(hx+3,hy+5),(hx+1,hy+12),
            (hx-3,hy+10)],HUMAN+2,None)
    p.line([(hx-3,hy+4),(hx,hy+3)],HUMAN+3)
    p.poly([(hx+2,hy+5),(hx+4,hy+6),(hx+3,hy+11),(hx+1,hy+13),
            (hx,hy+10)],HUMAN+1,None)
    if guard:p.line([(hx-3,hy+9),(hx-1,hy+10)],HUMAN+3)
    if guard:
        p.poly([(hx-6,hy+7),(hx-6,hy+2),(hx-2,hy-1),(hx+4,hy),
                (hx+7,hy+4),(hx+6,hy+11),(hx+3,hy+12),(hx+3,hy+6)],40)
        p.poly([(hx-4,hy+2),(hx-1,hy),(hx+3,hy+1),(hx+5,hy+4),(hx-4,hy+4)],42,None)
        if not p.back:
            p.line([(hx-5,hy+6),(hx+2,hy+7)],SIGNAL,3)
            p.line([(hx-4,hy+6),(hx,hy+6)],SIGNAL+3)
            if stage:p.line([(hx-4,hy+11),(hx+3,hy+12)],41,3)
    elif hacker:
        # Hoodie on the junior; cropped sides and plug crown on the specialists.
        if stage==0:
            p.poly([(hx-6,hy+9),(hx-7,hy+3),(hx-3,hy-2),(hx+4,hy-1),
                    (hx+7,hy+4),(hx+5,hy+13),(hx+3,hy+11),(hx+3,hy+3),
                    (hx-2,hy+2),(hx-4,hy+7)],TECH)
            p.line([(hx-5,hy+2),(hx-2,hy-1),(hx+3,hy)],TECH+2)
        else:
            p.poly([(hx-5,hy+4),(hx-4,hy),(hx-1,hy-2),(hx+4,hy),
                    (hx+5,hy+3),(hx+1,hy+2),(hx-1,hy+5)],ASH0)
            p.line([(hx-2,hy),(hx+1,hy+1)],ASH2)
        p.plate(hx+5,hy+10,2,7,40)
        p.line([(hx+5,hy+5),(hx+5,hy+8)],SIGNAL+3)
        if stage:
            p.line([(hx+6,hy+10),(10,sh+10),(9,-29),(4,-30)],40,2)
            p.line([(hx+7,hy+11),(11,sh+10),(10,-29)],SIGNAL+1)
    elif stage==2:
        p.poly([(hx-7,hy+10),(hx-7,hy+3),(hx-2,hy-3),(hx+5,hy-1),
                (hx+8,hy+7),(hx+6,hy+14),(hx+2,hy+14),(hx+3,hy+4),
                (hx-3,hy+4),(hx-4,hy+11)],BLUE)
        p.line([(hx-5,hy+2),(hx-1,hy-1),(hx+3,hy)],BLUE+2)
        if not p.back:p.line([(hx-4,hy+10),(hx+2,hy+11)],40,3)
    elif stage==0:
        # Plum street undercut; the gunner's cropped hair is drawn below.
        p.poly([(hx-4,hy+3),(hx-3,hy-2),(hx,hy-4),(hx+3,hy-1),
                (hx+5,hy+2),(hx+2,hy+3),(hx,hy+1)],VELVET)
        p.line([(hx-1,hy-2),(hx+1,hy)],VELVET+3)
    # Hair silhouettes: plum undercut, cropped dark curls, ash fringe under hood,
    # sandy fringe, copper sweep, and pale swept-back hair around the plugs.
    hair=[VELVET,40,ASH0,BARK0,COAL,SKIN][stage+(3 if hacker else 0)] if not guard else 40
    if not guard:
        if hacker and stage==2:
            p.poly([(hx-5,hy+3),(hx-4,hy),(hx,hy-2),(hx+4,hy),
                    (hx+5,hy+4),(hx+2,hy+3),(hx,hy+1),(hx-2,hy+4)],hair)
            p.line([(hx-3,hy+1),(hx,hy),(hx+3,hy+2)],hair+3)
        elif hacker and stage==1:
            p.poly([(hx-5,hy+4),(hx-5,hy+1),(hx-2,hy-2),(hx+4,hy-1),
                    (hx+5,hy+3),(hx+1,hy+2),(hx-2,hy+5)],hair)
            p.line([(hx-3,hy+1),(hx+1,hy)],hair+2)
        elif family=='shooter' and stage==1:
            p.poly([(hx-4,hy+3),(hx-5,hy),(hx-3,hy-2),(hx,hy-1),
                    (hx+2,hy-2),(hx+4,hy),(hx+4,hy+3)],hair)
            p.line([(hx-3,hy),(hx-1,hy+1)],hair+2)
        elif (hacker and stage==0) or stage==2:
            p.line([(hx-3,hy+3),(hx,hy+3),(hx+1,hy+4)],hair+2,2)
    if not p.back and not guard:
        # The nose stays INSIDE the face: two cool shade pixels, no protrusion.
        p.line([(hx-3,hy+8),(hx-3,hy+9)],HUMAN+1)
        p.line([(hx-2,hy+10),(hx,hy+10)],HUMAN+3)
        p.line([(hx-2,hy+12),(hx,hy+12)],HUMAN+1)
        # A dark brow and a bright sclera beside its dark pupil survive at 1x.
        p.line([(hx-4,hy+6),(hx-1,hy+6)],HUMAN)
        p.line([(hx-4,hy+7),(hx-1,hy+7)],INK)
        p.line([(hx-2,hy+7),(hx-2,hy+7)],HUMAN+4)
        if not p.side:
            p.line([(hx+1,hy+7),(hx+1,hy+7)],INK)
        p.line([(hx+3,hy+8),(hx+3,hy+9)],HUMAN+3)
        # Optics occupy the temple, leaving the human eye and nose unobscured.
        if stage or hacker:
            p.line([(hx+3,hy+5),(hx+4,hy+6)],40)
            p.line([(hx+4,hy+6),(hx+4,hy+6)],SIGNAL+3)
    if p.back:
        p.poly([(hx-4,hy+3),(hx+3,hy+2),(hx+5,hy+8),(hx+2,hy+12),
                (hx-3,hy+11)],40 if guard else TECH if hacker and stage==0 else BLUE if family=='shooter' and stage==2 else hair,None)
        if not guard and not (hacker and stage==0) and not (family=='shooter' and stage==2):
            p.line([(hx-2,hy+3),(hx+2,hy+4),(hx+3,hy+7)],hair+2)
    # Seams, cuffs and pockets are clustered material marks, never noise.
    p.line([(6,sh+13),(8,sh+17)],r+2)
    p.line([(7,-32),(9,-33)],r+1)
    if not p.back and not guard:
        p.line([(3,sh+7),(5,sh+10),(4,sh+16)],r+2)
        p.line([(-5,-29),(-2,-28)],r+2)
    if guard and not p.back:
        p.line([(-5,sh+13),(2,sh+14)],41)
        p.line([(-4,sh+16),(1,sh+17)],41)
    # Tools sit in the hands and are authored in profile too.
    if guard:
        if stage==0:
            x=-14 if not p.side else -10
            p.line([(x,-39+s),(x-3,-19+s)],40,3)
            p.line([(x-1,-36+s),(x-3,-22+s)],43)
        else:
            x=-11 if not p.side else -8
            w=5 if p.side else 8
            p.poly([(x-w,-43),(x+w-1,-45),(x+w,-17),(x+2,-12),
                    (x-w,-15)],40)
            p.poly([(x-w+1,-41),(x+w-2,-42),(x+w-1,-20),(x+1,-15),
                    (x-w+2,-17)],BLUE+1,None)
            p.line([(x-w+2,-37),(x+w-3,-38)],SIGNAL+3,2)
            p.line([(x-w+3,-27),(x+1,-28)],43)
            if stage==2:p.line([(x-w+2,-19),(x,-17),(x+3,-20)],GOLD)
            if p.back:
                p.poly([(x-w+2,-40),(x+w-2,-41),(x+w-1,-20),(x+1,-15),
                        (x-w+2,-17)],41,None)
                p.line([(x-2,-37),(x-2,-20)],40,2)
                p.line([(x-4,-29),(x+1,-29)],43,2)
    elif hacker:
        # Cyberdeck is a tilted solid screen with pixel UI, not floating magic.
        x=-10 if not p.side else -12
        y=-34+s
        p.poly([(x-7,y-5),(x+5,y-7),(x+7,y+1),(x-5,y+4)],40)
        p.poly([(x-5,y-4),(x+3,y-5),(x+4,y),(x-3,y+2)],SIGNAL,None)
        p.line([(x-4,y-3),(x,y-4)],SIGNAL+3)
        p.line([(x-3,y),(x+2,y-1)],SIGNAL+2)
        p.line([(x+5,y),(x+6,y+1)],43)
        if p.back:
            p.poly([(x-5,y-4),(x+3,y-5),(x+4,y),(x-3,y+2)],41,None)
            p.line([(x-3,y-2),(x+1,y-3)],43)
        if stage==1:
            p.poly([(10,sh-4),(14,sh-4),(15,sh+14),(11,sh+17)],40)
            for yy in range(sh,sh+13,4):p.line([(11,yy),(14,yy+1)],GOLD)
    else:
        y=-34+s
        if p.back:
            # Carried forward: the stock/receiver is occluded by the back.
            p.line([(-10,y-2),(-19,y-4)],40,3)
            p.line([(-13,y-3),(-19,y-5)],43)
        elif stage==0:
            # Compact machine pistol held low, with a clear grip and short muzzle.
            p.poly([(-17,y-5),(-6,y-5),(-4,y-3),(-6,y),(-8,y),
                    (-7,y+5),(-11,y+5),(-12,y),(-18,y-1)],40)
            p.line([(-16,y-4),(-7,y-4)],43)
            p.line([(-18,y-4),(-20,y-4)],INK,2)
            p.line([(-10,y+1),(-9,y+3)],HUMAN+2,2)
            p.line([(-7,y-2),(-6,y-2)],SIGNAL+2)
        else:
            # Rifle stock at the shoulder side, magazine below, barrel to the left.
            end=-21 if stage==2 else -18
            p.poly([(10,y-5),(10,y+1),(4,y-1),(-7,y-1),(-8,y+5),
                    (-11,y+4),(-10,y-1),(-15,y-2),(-15,y-6),(4,y-6)],40)
            p.line([(-14,y-5),(5,y-5)],43)
            p.line([(-15,y-4),(end,y-4)],41,3)
            p.line([(-15,y-5),(end,y-5)],43)
            p.line([(end,y-5),(end,y-3)],INK,2)
            p.line([(-5,y-8),(2,y-8)],40,3)
            p.line([(-5,y-9),(-1,y-9)],SIGNAL+3)
            p.line([(-11,y-1),(-8,y)],HUMAN+2,2)
            p.line([(3,y),(5,y+1)],43 if stage==1 else HUMAN+2,2)
            p.line([(-2,y-3),(1,y-3)],41)
            if stage==2:p.line([(end+3,y-4),(end,y-4)],43,2)
    return p.finish()


def cyber_drone(facing,phase,stage):
    p=batch4_figure(facing,phase)
    p.im.putpalette(BATCH5_PALETTE)
    if p.side:p.sx=.72
    p.base=76
    p.bob=[1,-1,0][phase]
    s=p.step
    # Mechanical fans stay sharp. Blade angle alternates without blurred disks.
    def fan(x,y,w):
        p.poly([(x-w,y),(x-w+2,y-3),(x+w-2,y-3),(x+w,y),
                (x+w-2,y+3),(x-w+2,y+3)],40)
        p.line([(x-w+2,y-2),(x+w-2,y-2)],43)
        p.line([(x-w+2,y+1),(x+w-2,y+1)],41)
        p.line([(x-w+2,y+s),(x+w-2,y-s)],SIGNAL+2)
        p.line([(x,y-2),(x,y+2)],40)
        p.line([(x,y),(x+1,y)],44)
    if stage==0:
        # Small exposed quadcopter, camera gimbal lower and forward of its hull.
        for x,y in [(-11,-16),(9,-19),(-13,-4),(12,-7)]:
            p.line([(0,-10),(x,y)],40,3)
            p.line([(0,-11),(x,y-1)],42)
            fan(x,y,6 if not p.side else 5)
        p.poly([(-5,-16),(1,-18),(6,-13),(5,-7),(0,-3),(-5,-6)],40)
        p.poly([(-4,-15),(0,-16),(4,-13),(1,-9),(-4,-10)],43,None)
        p.line([(-3,-15),(0,-16)],45)
        p.line([(-4,-6),(-6,0),(-3,1)],41)
        p.line([(4,-6),(6,-1),(9,-1)],41)
        x=-3 if not p.side else -7
        p.plate(x,-2,4,6,40)
        if not p.back:
            p.line([(x-2,-4),(x+1,-4)],SIGNAL+1,3)
            p.line([(x-1,-5),(x,-5)],SIGNAL+4)
    elif stage==1:
        # Swept armored kite with paired duct fans and an underslung weapon.
        p.poly([(-20,-17),(-13,-25),(-6,-23),(0,-30),(6,-26),(14,-27),
                (20,-19),(13,-14),(6,-12),(4,-4),(-5,-2),(-10,-12)],40)
        p.poly([(-17,-18),(-12,-23),(-7,-21),(-3,-13),(-8,-12)],BLUE+2,None)
        p.poly([(6,-24),(13,-25),(17,-20),(11,-17),(5,-16)],BLUE+1,None)
        p.line([(-17,-18),(-12,-23),(-8,-22)],43)
        p.line([(7,-24),(13,-25),(16,-21)],43)
        fan(-13,-16,6);fan(12,-20,6)
        p.poly([(-5,-24),(0,-28),(5,-22),(5,-10),(1,-4),(-4,-7)],BLUE)
        p.poly([(-3,-23),(0,-26),(2,-22),(1,-11),(-3,-9)],BLUE+2,None)
        p.line([(-2,-22),(-1,-17)],GOLD)
        p.line([(-4,-7),(-9,0)],40,4)
        p.line([(-4,-8),(-8,-1)],43)
        if not p.back:p.line([(-4,-12),(-1,-12)],SIGNAL+3,2)
    else:
        # Large annular surveillance platform, with genuine transparent center.
        outer=[(-21,-24),(-15,-34),(-4,-38),(9,-36),(18,-30),(21,-21),
               (17,-13),(6,-8),(-8,-9),(-18,-15)]
        p.poly(outer,40)
        p.poly([(-19,-24),(-13,-32),(-3,-35),(9,-33),(17,-28),(18,-22),
                (13,-16),(5,-13),(-7,-14),(-16,-19)],42,None)
        p.poly([(-12,-24),(-8,-28),(0,-30),(8,-28),(12,-24),(10,-20),
                (3,-18),(-6,-19)],0,INK)
        p.line([(-18,-26),(-13,-32),(-3,-35),(8,-33)],44)
        p.line([(-15,-18),(-7,-14),(5,-13),(13,-16)],41,2)
        for x,y in [(-17,-24),(15,-25),(-1,-34)]:
            p.line([(x-2,y),(x+2,y)],SIGNAL+3)
        # Suspended core hangs from three struts inside the ring.
        p.line([(-10,-23),(-3,-18),(0,-12)],40,2)
        p.line([(11,-23),(5,-18),(3,-12)],40,2)
        p.plate(0,-3,6,13,BLUE)
        p.line([(-4,-13),(2,-14)],BLUE+3)
        if not p.back:
            p.plate(-2,-5,4,6,SIGNAL)
            p.line([(-4,-9),(-2,-9)],SIGNAL+4)
        else:p.line([(-3,-8),(3,-8)],41,2)
        for x in (-12,11):
            p.line([(x,-14),(x,-4),(x-2,-1)],40,3)
            p.line([(x,-13),(x,-6)],43)
    if p.back:
        p.line([(-2,-16),(2,-16)],EMBER,2)
    if p.side:
        # Profile lens projects beyond the hull while the rear has an antenna.
        p.line([(-9,-9),(-13,-7)],40,3)
        p.line([(-14,-8),(-14,-6)],SIGNAL+3)
        p.line([(7,-17),(10,-24),(10,-28)],41)
    return p.finish()


def batch5_painter(cid):
    family,stage=divmod(list(BATCH5).index(cid),3)
    if family==0:return lambda f,p:gorger(f,p,stage)
    if family==4:return lambda f,p:cyber_drone(f,p,stage)
    return lambda f,p:cyber_person(f,p,['security','shooter','hacker'][family-1],stage)


def batch5_review():
    credits=[]
    ids=list(BATCH5)
    contact=Image.new('RGB',(4*256,5*416),'#45484a')
    d=ImageDraw.Draw(contact)
    for row in range(5):
        for col,cid in enumerate(ids[row*3:row*3+3]+['gnoll']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            stand=im.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(stand,(col*256+32,row*416),stand)
            d.text((col*256+8,row*416+390),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with gnoll reference.')
    gnoll=Image.open(ART/'gnoll-walk.png').convert('RGBA').crop((48,0,96,96))
    for cid in ids:
        im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
        allviews=Image.new('RGBA',(192,4*100),'#45484a')
        for facing,label in enumerate(['down','left','right','up']):
            plate=Image.new('RGBA',(192,100),'#45484a')
            plate.alpha_composite(im.crop((0,facing*96,144,(facing+1)*96)),(0,4))
            plate.alpha_composite(gnoll,(144,4))
            allviews.alpha_composite(plate,(0,facing*100))
            plate=plate.resize((1536,800),Image.Resampling.NEAREST).convert('RGB')
            ImageDraw.Draw(plate).text((8,6),f'{cid} / {label} / step - stand - step / x8 | gnoll',fill='#eee8d2')
            name=f'{cid}-{label}-x8.png';plate.save(JOB/name)
            credits.append(f'- `{name}` — generated by script; nearest-neighbour x8, with gnoll reference.')
        allviews=allviews.resize((1536,3200),Image.Resampling.NEAREST).convert('RGB')
        for row,label in enumerate(['down','left','right','up']):
            ImageDraw.Draw(allviews).text((8,row*800+6),f'{cid} / {label} / x8 | gnoll',fill='#eee8d2')
        name=f'{cid}-all-frames-x8.png';allviews.save(JOB/name)
        credits.append(f'- `{name}` — generated by script; twelve frames at nearest-neighbour x8, with gnoll reference.')
    (JOB/'CREDITS.md').write_text('# Batch 5 review images\n\nGnoll reference retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def batch5_register():
    import json
    from pathlib import Path
    from inventory import families,find,write_report
    path=ART/'pack.json'
    pack=json.loads(path.read_text())
    names={spec[0] for spec in BATCH5.values()}
    for c in pack['creatures']:
        if c['id'] not in BATCH5:c['match']=[n for n in c['match'] if n not in names]
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    for cid,(name,size,w,h) in BATCH5.items():
        c={'id':cid,'match':[name],'size':size,'w':w,'h':h,'frames':3,
           'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        # Drones hover in their default pose; the same cycle serves airborne boards.
        if cid in list(BATCH5)[12:]:c['fly']=[{'sheet':cid+'-walk','x':0,'y':0}]
        entry={'id':cid+'-walk','png':f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',
               'width':144,'height':384}
        if cid in creatures:assert creatures[cid]==c,cid
        else:pack['creatures'].append(c)
        if entry['id'] in sheets:assert sheets[entry['id']]==entry,cid
        else:pack['sheets'].append(entry)
    path.write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    path=ART/'CREDITS.md';text=path.read_text()
    for cid in BATCH5:
        if f'`{cid}-walk.png`' not in text:
            text+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    path.write_text(text)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    path=JOB/'MISSING.md'
    text=path.read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    text+='\n## Batch 5 selection and remaining work\n\n'
    text+='Cyberpunk was chosen for the strongest equipment mismatch: guns, cyberdecks, modern security and flying machines cannot read as fantasy figures. '
    text+='The current pack actually had no exact cyberpunk name matches (57 missing), rather than mapped fantasy stand-ins. '
    text+='Four ordinary level-1 families now have all three level forms: shieldbearer, shooter, adept and drone (12 sheets). '
    text+='There are no encounter-frequency weights to rank these statistically; level availability and ordinary combat roles drove the choice. '
    text+='Cyberpunk now has 12 bespoke matches and 45 names still missing. Prioritize cutpurse, sellsword, warder and field-medic next.\n\n'
    text+='The three rejected gorgers are rebuilt: a gaunt hunched crawler, a dirt-stained swollen corpse and a low heaving mound. '
    text+='Classic fantasy again has 55 names with scripted art and 58 borrowed figures. No combat rules or footprints change. '
    text+='Drones use their hovering cycle for both variants and fly; all fifteen sheets have 48×96 frames.\n\n'
    text+='| Setting | Family | Name | Art |\n| --- | --- | --- | --- |\n'
    for setting in ['high_fantasy','cyberpunk']:
        for family in families():
            for name in family['names'].get(setting,[]):
                cid=find(pack,name)
                text+=f"| {setting} | {family['id']} | {name} | {cid or 'Missing'} |\n"
    path.write_text(text)


def batch5_main():
    import os
    from pathlib import Path
    global JOB
    JOB=Path(os.environ.get('SPRITE_JOB_DIR',JOB.parent/'sprites5'))
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in BATCH5:sheet(cid+'-walk',batch5_painter(cid))
    batch5_register()
    batch5_review()


if __name__ == '__main__':
    import sys
    if '--batch5' in sys.argv:
        batch5_main()
    elif '--batch4' in sys.argv:
        batch4_main()
    elif '--batch3' in sys.argv:
        batch3_main()
    elif '--batch2' in sys.argv:
        spirits_main()
    else:
        main()
