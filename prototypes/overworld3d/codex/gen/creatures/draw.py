"""Grid-authored creature sheets. Pillow only; no resampling in production sprites.

Run with the art-tools Python; --batch2 draws the 24 spirit sheets only. Frames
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
    elif family=='clay':
        # Flat pebble crab with a lifted knuckle and ochre mineral bands.
        for sign in (-1,1):
            for x,y in [(5,-8),(9,-12)]:
                p.line([(sign*x,y),(sign*(x+4),y+3+s*sign),(sign*(x+3),-1)],BARK0,3)
        p.plate(0,-8,10,10,ASH0)
        p.line([(-8,-15),(-2,-14),(0,-12),(8,-12)],BARK3)
        p.plate(-12,-13+s,3,7,ASH0)
        p.plate(12,-12-s,3,6,ASH0)
        p.eyes(-12,BARK4,1)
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
    # Open serpent tail, fin arms, coral crown: no closed slime silhouette.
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
            # Reef antlers, muted coral distinct from water.
            p.line([(sign*7,-62),(sign*11,-70),(sign*10,-80)],RUST,3)
            p.line([(sign*11,-70),(sign*16,-74),(sign*17,-79)],FIRE,2)
            p.line([(sign*10,-73),(sign*5,-77)],FIRE,2)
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
                p.line([(4,-67),(8,-77),(6,-83)],RUST,3)
                p.line([(8,-76),(15,-79),(17,-84)],FIRE,2)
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
    elif family=='clay':
        p.plate(6,-9,4,6,r)
        p.plate(-8,-10+s,3,7,r)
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
    elif family=='clay':
        # Flat pebble body stays low and wide when rotated.
        p.poly([(-12,-15),(-7,-20),(3,-19),(7,-15),(6,-9),(-6,-8),(-11,-11)],r)
        p.poly([(-10,-15),(-6,-18),(2,-17),(4,-13),(-4,-11),(-9,-12)],r+2,None)
        p.line([(-9,-14),(-3,-13),(4,-14)],BARK3)
        eye_y=-15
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


if __name__ == '__main__':
    import sys
    if '--batch2' in sys.argv:
        spirits_main()
    else:
        main()
