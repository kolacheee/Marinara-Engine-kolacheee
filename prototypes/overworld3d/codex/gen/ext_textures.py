#!/usr/bin/env python3
"""Exterior pixel materials. Python + numpy + Pillow; no installs, AA or image tools.

Run: /home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/ext_textures.py
Check without writes: append --check. All paths are anchored to this repository.
Every mark is an integer rectangle, polygon or line; all primitives wrap in XY.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import random
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[4]
OUT = ROOT / 'packages/client/public/hd2d/ext'
REVIEW = ROOT / 'prototypes/overworld3d/codex/ext'
SOURCE = ROOT / 'packages/client/src/lib/hd2d/extkits.js'
REF = ROOT / 'packages/client/public/hd2d/assets/m'
KITS = ('modern', 'cyber', 'space', 'scrap', 'eastern')
# The explicit round-three edit boundary; all other delivered PNGs are pinned.
REVISED = {f'{kit}/{name}.png' for kit, names in {
    'modern': 'paint_cream paint_white felt',
    'cyber': 'concrete concrete_mauve corrugated',
    'space': 'panel_white concrete broken hydro',
    'scrap': 'corrugated_grey corrugated_rust corrugated_blue corrugated',
    'eastern': 'paint_cream paint_ochre tile_dark tile_slate tile_brown',
}.items() for name in names.split()}



@dataclass(frozen=True)
class Spec:
    kit: str
    name: str
    kind: str
    colors: tuple[str, ...]
    slot: str
    call: str
    description: str
    size: int = 32
    step: int = 16


SPECS: list[Spec] = []


def add(kit, name, kind, colors, slot, description, size=32, step=16, call=None):
    colors = tuple(colors.split())
    fn = {'plaster': 'paint', 'lime': 'paint', 'hab': 'panel', 'metal': 'panel',
          'corrugated': 'corr', 'bricks': 'slabs', 'wet': 'asphalt',
          'dry_grass': 'dry', 'roof_panel': 'panel'}.get(kind, kind)
    if call is None:
        args = ', '.join(repr(c) for c in colors)
        if kind == 'concrete' and slot != 'mats.stone':
            args += ', true'
        if kind in ('slabs', 'bricks') and (step != 16 or kit == 'eastern'):
            args += ', ' + str(step)
        call = f'G.{fn}({args})'
    SPECS.append(Spec(kit, name, kind, colors, slot, call, description, size, step))


# The first colors of each ramp are the exact extkits.js arguments, in order.
add('modern','paint_cream','plaster','#e6dfcf #ddd6c6 #eee8da','mats.plaster_cream','Cream render; quiet three-tone trowel grain without decals')
add('modern','paint_white','plaster','#f0eee8 #e6e4de #f8f6f0','mats.plaster_white','White render; soft plaster grain without bright dashes or cracks')
add('modern','siding_yellow','siding','#e4d6a8 #d8ca9c #b8aa80','mats.plaster_ochre','Yellow lap siding; four-texel boards')
add('modern','siding_blue','siding','#c8d4dc #bcc8d0 #98a4ac','mats.plaster_rose','Blue lap siding; four-texel boards')
add('modern','concrete','concrete','#bdb9b0 #b0aca4 #a09c94','mats.ashlar','Cast concrete panels, form seams and tie holes')
add('modern','concrete_dark','concrete','#8e8a84 #84807a #76726c','mats.ashlar_dark','Dark cast concrete panels')
add('modern','felt','felt','#5a5a5c #646466 #4c4c4e','mats.roof_flat','Bitumen rolls with bonded gravel')
add('modern','asphalt','asphalt','#4a4a4e #424246 #56565a','ground.setts','Road aggregate, repair patches and hairline cracks',128)
add('modern','asphalt_light','asphalt','#525256 #4a4a4e #5e5e62','ground.cobble','Worn lane dashes, drain grille and resurfaced asphalt',128)
add('modern','slabs','slabs','#b8b4ac #aca8a0 #8a8680','ground.pave','Concrete pavement; 16-texel slabs',128)
add('modern','slabs_big','slabs','#a8a49c #9c988f #807c74','ground.path','Concrete pavement; 32-texel slabs',128,32)
add('cyber','concrete','concrete','#62646e #5a5c66 #4e505a','mats.plaster_cream','Cool cast panels; form seams, tie holes and quiet cement grain')
add('cyber','concrete_mauve','concrete','#6a5e6a #625662 #544854','mats.plaster_rose','Mauve cast panels; form seams and fine cement grain')
add('cyber','panel','metal','#4e525e #5a5e6a #3a3e48','mats.plaster_ochre','Bolted gunmetal wall plates')
add('cyber','panel_light','metal','#70747e #7c808a #5a5e68','mats.plaster_white','Lighter bolted wall plates')
add('cyber','corrugated','corrugated','#4a4e56 #3e424a #5a3a4a','mats.brick_old','Four-texel folded steel; sparse narrow plum wear in the troughs')
add('cyber','felt','felt','#2e3036 #383a42 #26282e','mats.roof_flat','Dark membrane roof and gravel')
add('cyber','asphalt_wet','wet','#26282e #22242a #30323a','ground.setts','Wet road; shallow puddles and restrained glints',128)
add('cyber','asphalt','asphalt','#2c2e34 #26282e #34363e','ground.cobble','Dark asphalt with fine aggregate and repairs',128)
add('cyber','slabs','slabs','#4a4c56 #42444e #2a2c34','ground.pave','Dark 16-texel pavement slabs',128)
add('cyber','broken','broken','#3e3c40 #36343a #2a282c','ground.dirt','Fractured concrete with dark dirt joints',128)
add('space','panel_white','hab','#eef0f2 #f8f8fa #c0c6cc','mats.plaster_white','White hab panels; unequal subdivisions, cool face variation and fasteners')
add('space','panel_blue','hab','#d8dee6 #e6eaf0 #a8b2bc','mats.plaster_ochre','Full-height blue hab cassettes; one inset access hatch')
add('space','panel_lilac','hab','#dcd8e4 #e8e4ee #aca8b8','mats.plaster_rose','Full-height lilac hab cassettes with a small recessed ID strip')
add('space','panel_steel','hab','#b8c0c8 #c8ced4 #8a929c','mats.ashlar','Full-height steel hab cassettes; one louvred service vent')
add('space','concrete','concrete','#b0b8c0 #a8b0b8 #98a0a8','mats.stone','Cool cast concrete; form-panel joints and restrained cement grain')
add('space','panel','roof_panel','#a8b0b8 #b8c0c8 #7a828c','mats.roof_flat','Walkable roof plate, traction embossing and drainage channel')
add('space','deck','deck','#8a929c #828a94 #5a626c','ground.setts','Riveted 32-texel deck plates and traction grooves',128)
add('space','deck_light','deck','#9aa2ac #929aa4 #6a727c','ground.cobble','Service walkway plates, drainage grilles and interrupted guide stripe',128)
add('space','slabs','slabs','#c4ccd4 #b8c0c8 #8a929c','ground.pave','Cool 32-texel concrete flags',128,32)
add('space','broken','broken','#8a7e74 #7e7268 #6a6058','ground.dirt','Broken warm concrete; irregular fractures without repeated hardware clusters',128)
add('space','hydro','hydro','#7a828c #3a4048 #5aa84a #78c860 #c0e8ff #6a727c','ground.field','Two troughs at 32-texel pitch; dense tall shoots, return pipe and grating',128,call='G.hydro()')
add('scrap','corrugated_grey','corrugated','#8c8e8a #7c7e7a #8a6a4e','mats.plaster_cream','Grey corrugated sheet; two thin rust runs and lap fasteners')
add('scrap','corrugated_rust','corrugated','#8a6a4a #7a5a3e #5a3e28','mats.plaster_ochre','Rust-brown corrugation; long vertical streaks, orange flecks and small bare-steel scars')
add('scrap','corrugated_blue','corrugated','#5e7a8a #526e7e #7a5a42','mats.plaster_rose','Blue corrugated sheet; sparse vertical rust streaks')
add('scrap','concrete','concrete','#9a968c #8e8a80 #7a766c','mats.plaster_white','Weathered cast concrete panels')
add('scrap','corrugated','corrugated','#7a6a5c #6a5a4e #8a5a3a','mats.roof_terra','Corrugated shed roof; sheet lap and thin rust runs')
add('scrap','dry','dry','#7a6248 #6a5440 #4e3e2e','ground.field','Dry cracked dirt, small stones and dead stalks',128)
add('scrap','dry_grass','dry_grass','#8a7a58 #7a6a4a #5e5038','ground.grass','Olive soil; 42 clustered yellow-olive grass tufts and fewer fissures',128)
add('scrap','broken','broken','#6e6a64 #646058 #4e4a42','ground.setts','Broken grey concrete with dirt in fractures',128)
add('scrap','broken_light','broken','#8a8478 #7e786c #5e584c','ground.pave','Light broken concrete and exposed dirt',128)
add('eastern','paint_cream','lime','#ece6d8 #e2dccc #f2ece0','mats.plaster_cream','Cream lime plaster; quiet limewash texture, no exposed-brick decals')
add('eastern','paint_ochre','lime','#e0cfa8 #d6c49c #e8d8b4','mats.plaster_ochre','Ochre lime plaster; soft trowel grain, no exposed-brick decals')
add('eastern','shoji','shoji','#f2ead8 #4a2e1e','mats.shoji; shutter_g/b/r, stained, shoji_lit','Paper screen; dark wood lattice at eight texels',call='G.shoji()')
add('eastern','brick_grey','bricks','#6e6c6a #62605e #4a4846','mats.brick','Small grey bricks in staggered eight-texel courses',step=8)
add('eastern','tile_dark','tile','#5e6066 #4a4c52 #3a3c42','mats.roof_terra','Charcoal kawara; continuous convex columns and eight-texel courses')
add('eastern','tile_slate','tile','#565a62 #44484e #34383e','mats.roof_slate','Slate kawara; dark troughs between continuous cover-tile columns')
add('eastern','tile_brown','tile','#62605c #4e4c48 #3c3a36','mats.roof_brown','Brown kawara; aligned convex columns with rounded course bottoms')
add('eastern','slabs_big','slabs','#8e8a84 #84807a #5e5a54','ground.setts','Large 32-texel stone flags',128,32)
add('eastern','slabs','slabs','#9a968e #908c84 #6a665e','ground.cobble','Hand-dressed flags; varied nominal 22-texel courses and chipped edges',128)


def rgb(c):
    return tuple(bytes.fromhex(c.removeprefix('#')))


def shift(c, delta):
    return tuple(max(0, min(255, a + b)) for a, b in zip(c, delta))


def palette(s):
    # Original anchors remain exact. New colors describe form and material,
    # not a long lighting ramp. Every renderer uses at most eight flat tones.
    p = [rgb(c) for c in s.colors]
    if s.kind in ('hydro','plaster','lime'):
        return p
    if s.kind == 'shoji':
        return p + [rgb('#e3d9c3'), rgb('#745339'), rgb('#fff6e3'), rgb('#30251f')]
    dark, light = min(p, key=sum), max(p, key=sum)
    extra = [shift(dark, (-18,-16,-11)), shift(light,(18,16,10)),
             shift(p[0],(7,6,2)), shift(p[0],(-25,-22,-19)), shift(p[0],(25,21,12))]
    if s.kind in ('asphalt','wet'):
        extra = [shift(p[0],(-23,-21,-17)), shift(p[0],(24,23,20)),
                 shift(p[0],(-12,-11,-7)), rgb('#b4b09a'), rgb('#827f6d')]
        if s.kind == 'wet':
            extra[2:] = [rgb('#121820'), rgb('#63b9c9'), rgb('#b86eac')]
    elif s.kind == 'hab' and s.name == 'panel_white':
        extra[2] = rgb('#e1e5e9')
    elif s.kind == 'corrugated':
        if s.name == 'corrugated_rust':
            return p + [rgb('#7c8a8c'), rgb('#9c7951'), rgb('#b57643')]
        return p + [shift(p[1],(-10,-8,-4)), shift(p[0],(12,10,6)),
                    shift(p[2],(10,8,4))]
    elif s.kind in ('dry','dry_grass'):
        extra = [rgb('#4d4431'), shift(p[0],(21,17,9)), rgb('#8a7a50'),
                 rgb('#b0a060'), rgb('#6a613b')]
    elif s.kind == 'tile':
        if s.name == 'tile_brown':
            return p + [rgb('#80664e'), rgb('#9b7f5e'), rgb('#65503e')]
        return p + [shift(p[2],(-4,-3,0)), shift(p[0],(10,8,2)),
                    shift(p[0],(-4,-3,-1))]
    elif s.kind == 'broken':
        extra[2:] = [shift(p[0],(11,10,6)), rgb('#63503e'), rgb('#a27a53')]
        if s.kit == 'space':
            extra[2:] = [rgb('#9c9d98'), rgb('#65727c'), rgb('#c1c7c5')]
        elif s.kit == 'cyber':
            extra[2:] = [rgb('#535360'), rgb('#303747'), rgb('#73818b')]
    return p + extra


class Tile:
    """Integer marks on a torus, repeated BEFORE clipping to the output canvas.

    repeat=3 renders a continuous 3x3 field from source geometry, independently
    of PNG tiling. offset checks joins at another UV origin. No edge copying.
    """
    def __init__(self, s, repeat=1, offset=(0, 0)):
        self.n, self.repeat, self.offset = s.size, repeat, offset
        self.p = palette(s)
        # Rasterize with a halo so Pillow never clips a sloping polygon at a UV edge.
        self.padding = s.size * 2
        self.im = Image.new('RGB', (s.size * repeat + self.padding * 2,) * 2, self.p[0])
        self.d = ImageDraw.Draw(self.im)

    def draw(self, method, box, tone, **kwargs):
        points = list(zip(box[::2], box[1::2]))
        minx, miny = min(x for x, _ in points), min(y for _, y in points)
        maxx, maxy = max(x for x, _ in points), max(y for _, y in points)
        n, out = self.n, self.n * self.repeat
        ox, oy = self.offset
        for dy in range(-n * 2, out + n * 2, n):
            for dx in range(-n * 2, out + n * 2, n):
                tx, ty = dx - ox, dy - oy
                if maxx + tx < 0 or maxy + ty < 0 or minx + tx >= out or miny + ty >= out:
                    continue
                coords = [(x + tx + self.padding, y + ty + self.padding) for x, y in points]
                getattr(self.d, method)(coords, fill=self.p[tone], **kwargs)

    def rect(self, x, y, w, h, tone):
        if w > 0 and h > 0:
            self.draw('rectangle', (x, y, x + w - 1, y + h - 1), tone)

    def line(self, pts, tone):
        self.draw('line', tuple(v for pt in pts for v in pt), tone, width=1)

    def poly(self, pts, tone):
        self.draw('polygon', tuple(v for pt in pts for v in pt), tone)

    def dot(self, x, y, tone):
        self.rect(x, y, 1, 1, tone)


def seed(s, label):
    # Each material owns its layout; stable across Python versions and runs.
    value = hashlib.sha256((s.kit + '/' + s.name + ':' + label).encode()).digest()[:8]
    return random.Random(int.from_bytes(value, 'big'))


def chip(t, x, y, tone, shape=0):
    # Connected mineral/trowel shapes, never independent random single pixels.
    if shape % 4 == 0:
        t.rect(x, y, 3, 1, tone); t.rect(x + 1, y + 1, 2, 1, tone)
    elif shape % 4 == 1:
        t.rect(x, y, 2, 1, tone)
    elif shape % 4 == 2:
        t.rect(x + 1, y, 2, 1, tone); t.rect(x, y + 1, 3, 1, tone)
    else:
        t.rect(x, y, 2, 2, tone); t.dot(x + 2, y + 1, tone)


def island(t, x, y, w, h, tone):
    t.poly([(x+2,y),(x+w-3,y),(x+w-1,y+1),(x+w,y+h//2),
            (x+w-2,y+h-1),(x+w//2,y+h),(x+1,y+h-1),(x,y+2)], tone)


def plate(t, x, y, w, h, face=0, light=4, dark=3):
    t.rect(x,y,w,h,face)
    t.rect(x,y,w-1,1,light); t.rect(x,y,1,h-1,light)
    t.rect(x,y+h-1,w,1,dark); t.rect(x+w-1,y,1,h,dark)


def plaster(t, s):
    r=seed(s,'quiet-render-v3')
    # A storey is only eight texels. No crack, white dash, brick loss or basal
    # band: keep recurring marks below architectural detail scale. Three low-contrast
    # pigments form connected trowel grain across the entire wrapping face.
    for i in range(19):
        x,y=r.randrange(32),r.randrange(32)
        w,h=r.randrange(3,8),r.randrange(2,4)
        tone=1 if i%3 else 2
        t.rect(x+1,y,w-2,h,tone)
        t.rect(x,y+1,w,1,tone)
        if i%4==0:t.rect(x+2,y+h,w-3,1,tone)


def siding(t, s):
    r=seed(s,'lap-siding')
    for row in range(8):
        y=row*4
        t.rect(0,y+3,32,1,2)
        t.rect(0,y,32,1,4 if row in (1,5) else 5)
        x=r.randrange(32)
        t.rect(x,y+1,1,2,1)
        if row in (1,4,7):
            t.dot(x+2,y+1,3)
        if row in (2,5,6):
            t.rect(r.randrange(32),y+2,r.randrange(3,8),1,1)


def concrete(t, s):
    if s.kit in ('cyber','space'):
        r=seed(s,'quiet-cast-v3')
        # Form joints, with no cabinet fittings, brush stamp or label.
        t.rect(31,0,1,32,2);t.rect(0,31,32,1,2)
        t.rect(0,0,1,31,5);t.rect(1,0,30,1,5)
        if s.kit=='space':
            t.rect(1,16,30,1,2);t.rect(1,17,30,1,5)
            t.rect(1,18,30,13,1)
        for i in range(24):
            x,y=r.randrange(2,29),r.randrange(2,29)
            t.rect(x,y,1+(i%4==0),1,1 if i%3 else 5)
        for x,y in ((6,7),(25,24)):
            t.dot(x,y,2);t.dot(x,y+1,1)
        return
    r=seed(s,'poured-face')
    # One form per source tile. A pour cold-joint is not a second slab seam.
    t.rect(31,0,1,32,3); t.rect(0,0,1,32,4)
    t.rect(0,31,32,1,2); t.rect(1,0,29,1,5)
    y=r.randrange(19,24)
    t.line([(1,y),(11,y),(12,y+1),(30,y+1)],1)
    for i in range(5):
        x,yy=r.randrange(2,25),r.randrange(3,28)
        island(t,x,yy,r.randrange(3,8),r.randrange(2,4),1 if i<3 else 5)
    for x,yy in ((7,8),(24,24)):
        t.rect(x,yy,2,1,3);t.dot(x+1,yy+1,2);t.rect(x,yy+2,2,1,4)
    if s.kit=='modern':
        # Form oil / cement whiskers, no futuristic fittings.
        t.line([(5,16),(9,16),(10,17),(17,17)],5)
        t.rect(18,3,6,1,1)
    elif s.kit=='scrap':
        # Water staining starts at the pour joint; broad shoulders, tapered runs.
        for x,h in ((3,8),(13,5),(20,10)):
            t.rect(x,1,4,2,1);t.rect(x+1,3,2,h,2)
            t.rect(x+1,h+3,1,3,1)
        t.poly([(1,23),(5,24),(7,28),(6,30),(1,30)],2)
        t.line([(2,23),(5,24),(6,26)],4)
        t.line([(25,12),(26,15),(25,18),(27,20)],3)


def panels(t, s):
    r=seed(s,'sheet-layout')
    if s.kind=='hab':
        # Full-height vertical cassettes; seams never stagger into running bond.
        seam={'panel_white':16,'panel_blue':20,'panel_lilac':12,'panel_steel':16}[s.name]
        for x,w in ((0,seam),(seam,32-seam)):
            plate(t,x,0,w,32,5 if s.name=='panel_white' and x else 0,1,2)
            if s.name=='panel_white':
                y=12 if x==0 else 22
                t.rect(x+1,y+1,w-2,30-y,5 if x==0 else 0)
                t.rect(x+1,y,w-2,1,2);t.rect(x+1,y+1,w-2,1,1)
            for dx,dy in ((2,3),(w-3,3),(2,28),(w-3,28)):
                t.dot(x+dx,dy,3);t.dot(x+dx,dy-1,4)
            if s.name!='panel_white':t.rect(x+3,25,w-6,1,5)
        if s.name=='panel_blue':
            plate(t,5,10,10,11,0,1,2); t.rect(12,14,1,3,3)
        elif s.name=='panel_steel':
            t.rect(20,16,7,7,2)
            for y in (16,18,20): t.rect(21,y,5,1,1)
        elif s.name=='panel_lilac':
            t.rect(15,8,7,1,2);t.rect(15,9,3,1,1)
    elif s.kind=='roof_panel':
        # Horizontal walkable roof plate: traction embossing, drain channel.
        plate(t,0,0,32,24,0,1,3);plate(t,0,24,32,8,5,4,2)
        for x in (4,14,24):
            for y in (7,13,19):
                t.line([(x,y),(x+2,y-2),(x+3,y-2)],1)
                t.line([(x+1,y+1),(x+3,y-1)],2)
        for x in range(3,29,4):
            t.rect(x,26,2,3,2);t.rect(x,26,2,1,3)
        for x,y in ((2,2),(28,2),(2,21),(28,21)):t.dot(x,y,3)
    else:
        # Cyber plates have offset welds, small conduit saddles and a single latch.
        seam=19 if s.name=='panel' else 12
        plate(t,0,0,seam,32,0,1,3);plate(t,seam,0,32-seam,32,5,4,2)
        for x,y in ((3,3),(seam-4,3),(3,27),(seam+3,23),(28,6)):
            t.dot(x,y,3);t.dot(x,y-1,1)
        t.rect(2,17,seam-4,1,2);t.rect(2,18,seam-4,1,1)
        if s.name=='panel':
            t.rect(23,0,2,16,2);t.rect(25,0,1,16,1)
            for y in (5,13):t.rect(22,y,5,1,3)
        else:
            t.rect(17,10,7,1,2);t.rect(17,11,5,1,1)
            t.rect(25,26,2,3,3)


def corrugated(t, s):
    r=seed(s,'thin-runoff-v3')
    rusty=s.name=='corrugated_rust'
    # Three face tones per fold. One-texel crown, continuous four-texel pitch.
    # Corrosion follows a trough; never a blob, shoulder or repair-plate stamp.
    for x in range(0,32,4):
        t.rect(x,0,1,32,1);t.rect(x+2,0,1,32,4)
    if rusty:
        for x,y,h in ((0,3,23),(8,19,17),(20,9,20),(28,25,11)):
            t.rect(x,y,1,h,2)
        for x,y,h in ((5,8,5),(25,23,3)):
            t.rect(x,y,1,h,3)
        for x,y in ((2,18),(10,4),(18,26),(26,12)):
            t.rect(x,y,1,2 if x==18 else 1,5)
    else:
        # Two narrow runs over the whole tile, at different heights and lengths.
        for x,y,h in ((4,r.randrange(32),9),(24,r.randrange(32),5)):
            t.rect(x,y,1,h,2)
            t.dot(x,y+h,5)
    # Structural sheet overlap is allowed to repeat; its marks stay one texel.
    y=18 if s.name=='corrugated' and s.kit=='scrap' else 31
    t.rect(0,y,32,1,1)
    for x in (2,18):t.dot(x,y,2 if rusty else 3)


def felt(t, s):
    r=seed(s,'mineral-rolls')
    # Three 8px rolls and the wrapping fourth; no transverse block joints.
    starts=(0,8,16,24) if s.kit=='modern' else (3,11,19,27)
    for i,x in enumerate(starts):
        t.rect(x,0,8,32,0 if i%3 else 5)
        t.rect(x,0,1,32,2);t.rect(x+1,0,1,32,4 if i==1 else 1)
    # ~5% restrained gravel; placement is aperiodic over the entire tile.
    for x,y in r.sample([(x,y) for x in range(32) for y in range(32) if all((x-v)%32>1 for v in starts)],52):
        t.dot(x,y,4 if r.randrange(5)==0 else 1)
    if s.kit=='cyber':
        t.line([(13,3),(13,7),(14,8),(14,13)],3)
        t.rect(23,17,2,4,2);t.dot(23,17,4)


def seam_path(r, base, vertical=False, amplitude=9):
    # Closed on the torus: identical end position/slope across the UV boundary.
    values=[base]+[base+r.randrange(-amplitude,amplitude+1) for _ in range(7)]+[base]
    pts=[(i*16,v) for i,v in enumerate(values)]
    return [(y,x) for x,y in pts] if vertical else pts


def asphalt(t, s):
    r=seed(s,'road-repairs')
    for i in range(4):
        x,y=r.randrange(128),r.randrange(128)
        w,h=r.randrange(14,32),r.randrange(9,21)
        island(t,x,y,w,h,1 if i%2 else 5)
        t.line([(x+3,y+h),(x+w//2,y+h),(x+w-2,y+h-1)],3)
    # Three percent light mineral chips, each an isolated grain or small pair.
    # Aggregate is material, not a dither used to invent intermediate tones.
    for pos in r.sample(range(128*128),492):
        t.dot(pos%128,pos//128,2 if r.randrange(3) else 4)
    for base,vertical in ((29,False),(96,False),(68,True)):
        pts=seam_path(r,base,vertical,6)
        t.line(pts,3)
    if s.kit=='modern' and s.name=='asphalt_light':
        # Two abraded lane dashes and an irregular resurfaced shoulder.
        for y in (16,83):
            t.rect(110,y,3,28,6)
            for k in range(14):
                t.dot(110+r.randrange(3),y+r.randrange(28),0 if k%2 else 7)
        t.line([(104,3),(102,19),(103,37),(100,51),(102,64)],5)
    # One access cover per complete 128px field, never per board cell.
    x,y=(44,60) if s.kit=='modern' else (91,48)
    if s.kit=='modern' and s.name=='asphalt':
        t.draw('ellipse',(x,y,x+12,y+12),3)
        t.draw('ellipse',(x+1,y+1,x+11,y+11),2)
        t.draw('ellipse',(x+2,y+2,x+10,y+10),1)
        for yy in (4,7): t.rect(x+3,y+yy,7,1,3)
        t.line([(x+3,y+1),(x+8,y+1),(x+10,y+3)],4)
    else:
        plate(t,x,y,12,8,2,4,3)
        for xx in range(x+2,x+10,2): t.rect(xx,y+2,1,4,3)
    if s.kind=='wet':
        # Two darker water values, broken bright rims and sparse neon reflections.
        for i,(x,y,w,h) in enumerate(((15,14,30,13),(67,91,36,14),(113,58,25,11))):
            island(t,x,y,w,h,3)
            island(t,x+3,y+3,w-7,h-5,5)
            t.line([(x+3,y),(x+w//2,y),(x+w//2+2,y+1)],4)
            t.line([(x+w-2,y+h-3),(x+w-5,y+h-1),(x+w-10,y+h-1)],2)
            if i==0:
                t.rect(x+8,y+4,3,1,6);t.dot(x+12,y+4,6)
                t.rect(x+10,y+6,2,1,6);t.rect(x+20,y+8,2,1,7)
            elif i==1:
                t.rect(x+12,y+4,2,1,7);t.rect(x+15,y+4,4,1,7)
                t.rect(x+14,y+6,3,1,7);t.dot(x+23,y+9,6)
            else:
                t.rect(x+5,y+5,4,1,6);t.dot(x+10,y+4,6)
                t.dot(x+8,y+7,7)


def partitions(r, total, target):
    count=round(total/target)
    edges=[0]+[round(i*total/count)+r.randrange(-3,4) for i in range(1,count)]+[total]
    return list(zip(edges[:-1],edges[1:]))


def slabs(t, s):
    r=seed(s,'laid-flags')
    # No identical dark tile recurs on a regular 32px subgrid.
    target=22 if s.kit=='eastern' and s.step==16 else s.step
    rows=partitions(r,128,target)
    for row,(y,y2) in enumerate(rows):
        offset=r.randrange(128)
        for col,(x,x2) in enumerate(partitions(r,128,target)):
            x+=offset; x2+=offset
            w,h=x2-x,y2-y
            face=r.choices([0,1,5],[6,2,2])[0]
            t.rect(x,y,w,h,2)
            if s.kit=='eastern':
                # Hand-dressed stone with unequal clips, rounded arrises, strata.
                cut=r.randrange(1,4)
                pts=[(x+cut,y+1),(x+w-3,y+1),(x+w-2,y+3),
                     (x+w-2,y+h-3),(x+w-4,y+h-2),(x+2,y+h-2),(x+1,y+h-4),(x+1,y+3)]
                t.poly(pts,face)
                t.line(pts[:3],4);t.line([pts[-1],pts[0]],4)
                t.line(pts[3:7],3)
                for mark in range(r.randrange(1,4)):
                    xx=x+r.randrange(3,max(4,w-8)); yy=y+r.randrange(3,max(4,h-4))
                    length=r.randrange(3,max(4,min(w-5,10)))
                    t.line([(xx,yy),(xx+length//2,yy),(xx+length//2+1,yy-1),(min(x+w-3,xx+length),yy-1)],1 if face!=1 else 0)
                    if mark==1:t.rect(xx+1,yy-2,2,1,5)
                if r.randrange(3)==0:
                    t.line([(x+w-3,y+3),(x+w-5,y+5),(x+w-5,y+8)],2)
            else:
                plate(t,x,y,w-1,h-1,face,4,2)
                if r.randrange(4)==0:
                    t.rect(x+w-4,y+h-3,3,1,3)
                if s.kit=='space':
                    # Cast lunar pavement: smooth recessed margins and sparse scuffs.
                    t.rect(x+3,y+3,w-7,1,0)
                    if (row+col)%5==0:t.rect(x+4,y+h-6,5,1,1)
                elif s.kit=='cyber':
                    if r.randrange(3)==0:
                        xx=x+r.randrange(3,max(4,w-6)); yy=y+r.randrange(3,max(4,h-4))
                        t.line([(xx,yy),(min(x+w-3,xx+4),yy)],1)
                    if r.randrange(4)==0:t.rect(x+3,y+3,3,2,5)
                else:
                    if r.randrange(2):island(t,x+3,y+r.randrange(3,max(4,h-5)),max(4,w-8),3,1 if face!=1 else 0)
                    if s.step==32:
                        for _ in range(2):
                            xx=x+r.randrange(4,w-6); yy=y+r.randrange(4,h-5)
                            t.rect(xx,yy,r.randrange(2,5),1,1)
            if s.kit=='eastern' or r.randrange(3)==0:
                t.rect(x+4,y+3,max(2,w//4),1,5)


def deck(t, s):
    r=seed(s,'deck-assemblies')
    light=s.name=='deck_light'
    for row in range(4):
        y=row*32; offset=(0,16,0,0)[row] if light else (0,0,16,0)[row]
        for col in range(4):
            x=col*32+offset
            face=r.choices([0,1,5],[6,2,1])[0]
            plate(t,x,y,32,32,face,4,2)
            for dx,dy in ((3,3),(28,3),(3,28),(28,28)):
                t.dot(x+dx,y+dy,3);t.dot(x+dx,y+dy-1,4)
            if light:
                # Walkway: a broad clear path, drainage grilles in selected plates.
                if (row,col) in ((0,1),(2,2),(3,0)):
                    plate(t,x+8,y+8,16,14,2,4,3)
                    for xx in range(10,23,3):t.rect(x+xx,y+10,1,10,5)
                else:
                    t.rect(x+6,y+23,20,1,1)
                    t.rect(x+8,y+22,16,1,5)
            else:
                # Cargo floor: short embossed chevrons, missing or worn at random.
                for yy in (10,18):
                    for xx in (7,20):
                        if r.randrange(5):
                            t.line([(x+xx,y+yy),(x+xx+2,y+yy-2),(x+xx+4,y+yy)],4)
                            t.line([(x+xx+1,y+yy+1),(x+xx+3,y+yy-1)],2)
            for _ in range(2):
                xx,yy=x+r.randrange(6,23),y+r.randrange(5,25)
                t.line([(xx,yy),(xx+r.randrange(2,5),yy),(xx+4,yy+1)],1)
            t.rect(x+r.randrange(7,22),y+r.randrange(6,24),2,1,5)
    if not light:
        plate(t,42,45,13,16,1,4,3);t.rect(50,51,2,5,3)
    else:
        # Inlaid guide stripe is worn and interrupted by the joints.
        for y in (7,43,78,111):t.rect(61,y,2,11,4)


def fractures(t, s, soil=False):
    r=seed(s,'whole-field-fractures-v2')
    for i in range(32 if soil else 25):
        x,y=r.randrange(128),r.randrange(128)
        island(t,x,y,r.randrange(5,16),r.randrange(2,6),1)
    bases={'scrap':(19,91,47),'space':(43,106,82),'cyber':(11,74,103)}[s.kit]
    if s.name=='broken_light':bases=(37,102,72)
    paths=[seam_path(r,bases[0],False,12),seam_path(r,bases[1],False,14),seam_path(r,bases[2],True,17)]
    if s.kit=='space':
        paths=[[(0,38),(11,34),(27,39),(48,31),(67,32),(74,45),(93,49),(109,36),(128,38)],
               [(0,107),(17,104),(30,115),(43,112),(63,100),(81,96),(92,99),(113,108),(128,107)],
               [(62,0),(67,19),(58,38),(71,54),(70,75),(79,91),(66,109),(62,128)]]
    if soil:
        if s.kind=='dry_grass': paths=paths[:1]
        for pts in paths:
            t.line(pts,2)
            for x,y in pts[2:6:2]:t.line([(x,y),(x+3,y-5),(x+2,y-9)],1)
        for i in range(48):
            x,y=r.randrange(128),r.randrange(128)
            chip(t,x,y,1,i);t.dot(x+1,y,4)
        count=42 if s.kind=='dry_grass' else 12
        centers=[(r.randrange(128),r.randrange(128)) for _ in range(10)]
        for i in range(count):
            cx,cy=centers[i%10]
            x,y=cx+r.randrange(-12,13),cy+r.randrange(-12,13)
            h=r.randrange(2,5)
            t.line([(x-2,y-2),(x,y)],7)
            t.line([(x,y),(x,y-h)],6)
            t.line([(x,y),(x+2,y-2)],6)
            t.dot(x-1,y,7)
            if i%3==0:t.dot(x-2,y-2,5)
        return
    # Large broken slab faces, each attached to a whole-tile fault. None is a
    # round floating rock; asymmetric quadrilaterals leave torn triangular gaps.
    for i,pts in enumerate(paths):
        if s.kit=='space':continue
        k=r.randrange(2,5); x,y=pts[k]
        w,h=r.randrange(23,39),r.randrange(19,31)
        if i==2:x-=w
        face=[(x+2,y+2),(x+w-4,y+3),(x+w,y+h-6),(x+w-9,y+h),
              (x-2,y+h-3),(x,y+8)]
        t.poly(face,5 if s.kit!='space' and i==1 else 0)
        t.line(face[:2],4);t.line(face[3:5],3);t.line([face[-1],face[0]],4)
        for _ in range(3):
            xx,yy=x+r.randrange(5,w-8),y+r.randrange(7,h-6)
            t.rect(xx,yy,r.randrange(2,6),1,1)
    for i,pts in enumerate(paths):
        # Bevel only selected lengths so the crack is not a continuous wire.
        for k in (0,3,5):t.line([(x-1,y-1) for x,y in pts[k:k+2]],4)
        t.line(pts,2)
        for k in r.sample(range(1,7),1 if s.kit=='space' else 3):
            xx,yy=pts[k]; x=xx+r.randrange(-4,5);y=yy+r.randrange(-2,3)
            w,h=r.randrange(3,8),r.randrange(2,6)
            t.poly([(xx,yy),(x+w,y-1),(x+w-1,y+h),(x,y+h+1)],3)
            for _ in range(r.randrange(2,5)):
                dx,dy=r.randrange(-6,8),r.randrange(-5,8)
                rw,rh=r.randrange(2,5),r.randrange(2,4)
                t.poly([(x+dx,y+dy),(x+dx+rw,y+dy-1),(x+dx+rw-1,y+dy+rh),(x+dx,y+dy+rh-1)],1)
                t.rect(x+dx,y+dy,max(1,rw-1),1,4)
    if s.kit=='scrap':
        x,y=paths[0][3]
        t.line([(x,y+8),(x+1,y+3),(x+4,y),(x+7,y),(x+8,y+2)],3)
        t.line([(x+1,y+8),(x+2,y+3),(x+4,y+1),(x+7,y+1)],6)
        for dx,dy in ((1,6),(2,3),(5,0)):t.dot(x+dx,y+dy,7)
        # A second torn concrete fragment partly covers the buried reinforcement.
        x,y=paths[1][6];t.line([(x-4,y+6),(x+6,y-2)],6)
        for dx in (-2,2,5):t.dot(x+dx,y+3-dx//2,7)
    elif s.kit=='space':
        # Short secondary fractures end naturally away from the through faults.
        t.line([(27,39),(30,48),(28,54)],1)
        t.line([(92,99),(99,89),(108,87)],2)
        t.rect(109,86,2,1,4)

    else:
        x,y=paths[1][2]
        t.line([(x,y),(x+2,y+6),(x+1,y+10),(x+6,y+14),(x+8,y+13)],6)
        t.line([(x+1,y),(x+3,y+5),(x+2,y+10)],7)
        plate(t,88,7,7,4,1,5,3)


def hydro(t, s):
    r=seed(s,'hydroponic-beds')
    # Exactly two uninterrupted troughs, 32px center pitch, across a 128px tile.
    for y in (24,56):
        t.rect(0,y,128,22,1)
        t.rect(0,y,128,1,4);t.rect(0,y+1,128,1,5)
        t.rect(0,y+20,128,1,5);t.rect(0,y+21,128,1,1)
        for row in (8,17):
            for x in range(2,128,6):
                if r.randrange(18)==0:continue
                xx=x+r.randrange(-1,2); yy=y+row+r.randrange(-1,2)
                height=r.randrange(5,8)
                t.line([(xx,yy+1),(xx,yy-height)],2)
                reach=r.randrange(2,4)
                t.line([(xx-reach,yy-3),(xx,yy-1),(xx+reach,yy-5)],2)
                t.rect(xx-reach,yy-4,2,2,2)
                t.rect(xx+reach-1,yy-6,2,2,3)
                if height==5:
                    t.rect(xx-2,yy-2,2,2,3)
                else:
                    t.line([(xx-1,yy-4),(xx-2,yy-height)],2)
                t.line([(xx,yy-2),(xx+1,yy-height)],3)
                if r.randrange(2):t.rect(xx-2,yy-6,2,2,3)
    # Return pipe between beds, walkway grating on the service side.
    t.rect(0,49,128,3,5);t.rect(0,49,128,1,4);t.rect(0,52,128,1,1)
    for x in (9,46,99):t.rect(x,48,2,6,1);t.dot(x,48,4)
    for x,w in ((3,28),(37,39),(83,42)):
        plate(t,x,91,w,25,5,4,1)
        for xx in range(x+3,x+w-2,3):t.rect(xx,94,1,19,1)
        t.rect(x+2,103,w-4,1,0)
    for x,y,w in ((25,13,7),(59,82,10),(108,120,5),(5,119,4)):
        t.rect(x,y,w,1,5);t.rect(x+1,y+1,w-3,1,5)
    t.rect(0,7,128,1,5)
    for x in (17,69,111):t.rect(x,3,2,7,1);t.dot(x,3,4)


def shoji(t, s):
    r=seed(s,'paper-fibres')
    for i in range(28):
        x,y=r.randrange(32),r.randrange(32)
        t.rect(x,y,1 if i%3 else 2,1 if i%3==0 else 2,2 if i%4 else 4)
    for k in range(0,32,8):
        t.rect(k,0,1,32,1);t.rect(0,k,32,1,1)
        for j in range(0,32,8):t.dot(k,j,5)
    t.rect(0,1,1,6,3)


def bricks(t, s):
    r=seed(s,'grey-brick')
    for row in range(8):
        for col in range(4):
            x=col*8+(row%2)*4;y=row*4
            face=1 if r.randrange(5)==0 else 0
            plate(t,x,y,8,4,face,4,2)
            if r.randrange(3)==0:t.rect(x+3,y+1,2,1,1)
            if r.randrange(6)==0:t.dot(x+6,y+2,3)


def tiles(t, s):
    r=seed(s,'kawara-columns-v3')
    brown=s.name=='tile_brown'
    body,side=(3,5) if brown else (0,1)
    t.rect(0,0,32,32,1)
    # Six-texel covers on an eight-texel pitch, never staggered. The two-texel
    # trough channels run down the slope through every horizontal course.
    for x in range(0,32,8):
        t.rect(x,0,1,32,2);t.rect(x+7,0,1,32,2)
        for y in range(0,32,8):
            t.rect(x+1,y,6,6,body)
            t.rect(x+1,y,1,6,side);t.rect(x+6,y,1,6,side)
            t.rect(x+3,y,1,7,4)
            # Only the bottom edge is rounded; no scallops on a tile's sides.
            t.rect(x+2,y+6,4,1,body);t.dot(x+3,y+6,4)
            t.dot(x+1,y+6,2);t.dot(x+6,y+6,2)
            t.rect(x+2,y+7,4,1,2)
            if r.randrange(5)==0:t.dot(x+5,y+2,0 if brown else 5)
            if brown and (x,y)==(16,8):t.rect(x+5,y+3,1,2,1)


def render(s, repeat=1, offset=(0,0)):
    t=Tile(s,repeat,offset)
    fn={'plaster':plaster,'lime':plaster,'siding':siding,'concrete':concrete,
        'hab':panels,'metal':panels,'roof_panel':panels,'corrugated':corrugated,
        'felt':felt,'asphalt':asphalt,'wet':asphalt,'slabs':slabs,'deck':deck,
        'hydro':hydro,'shoji':shoji,'bricks':bricks,'tile':tiles}.get(s.kind)
    if s.kind in ('dry','dry_grass','broken'):
        fractures(t,s,s.kind!='broken')
    else:
        fn(t,s)
    pad=t.padding
    return t.im.crop((pad,pad,pad+s.size*repeat,pad+s.size*repeat))


def png_bytes(im):
    stream=io.BytesIO(); im.save(stream,format='PNG',optimize=False)
    return stream.getvalue()


def label(d,xy,text,color='#e7e1d3'):
    # Bitmap labels keep the proof sheets grid-true as well.
    d.text(xy,text,font=ImageFont.load_default(),fill=color)


def tiled(im, count=2, scale=4):
    a=np.tile(np.asarray(im),(count,count,1))
    return Image.fromarray(a).resize((im.width*count*scale,im.height*count*scale),Image.Resampling.NEAREST)


def sheets(images):
    # Same actual 4x magnification for every material (no fitting into thumbnails).
    width=3168
    heights={kit: 64+320+((sum(s.size==128 for s in SPECS if s.kit==kit)+2)//3)*1080 for kit in KITS}
    sheet=Image.new('RGB',(width,64+sum(heights.values())),'#20272d')
    d=ImageDraw.Draw(sheet)
    label(d,(20,16),'EXTERIOR MATERIALS | every texture: 2 x 2 repeat at exactly 4x | nearest-neighbour')
    yy=64
    for kit in KITS:
        label(d,(20,yy+8),kit.upper())
        group=[s for s in SPECS if s.kit==kit]
        walls=[s for s in group if s.size==32]
        ground=[s for s in group if s.size==128]
        for i,s in enumerate(walls):
            x=20+i*280
            label(d,(x,yy+36),s.name+' | 32 x 32')
            sheet.paste(tiled(images[kit,s.name]),(x,yy+56))
        for i,s in enumerate(ground):
            x=20+(i%3)*1048; y=yy+384+(i//3)*1080
            label(d,(x,y),s.name+' | 128 x 128')
            sheet.paste(tiled(images[kit,s.name]),(x,y+20))
        yy+=heights[kit]
    sheet.save(REVIEW/'review.png')
    # All assets at 8x beside the two requested medieval references; ground crop
    # is explicitly labelled, with whole ground fields on the 3x3 proof sheets.
    for kit in KITS:
        group=[s for s in SPECS if s.kit==kit]
        rows=(len(group)+2+3)//4
        im=Image.new('RGB',(1136,rows*304+40),'#20272d'); d=ImageDraw.Draw(im)
        label(d,(16,12),kit.upper()+' | 8x native texels, unfiltered 32 x 32 crops')
        entries=[('REF plaster_cream',Image.open(REF/'plaster_cream.png').crop((0,0,32,32))),
                 ('REF cobble',Image.open(REF/'cobble.png').crop((0,0,32,32)))]
        entries += [(s.name+(' [crop]' if s.size==128 else ''),images[s.kit,s.name].crop((0,0,32,32))) for s in group]
        for i,(name,tile) in enumerate(entries):
            x=16+(i%4)*280; y=40+(i//4)*304
            label(d,(x,y),name)
            im.paste(tile.resize((256,256),Image.Resampling.NEAREST),(x,y+24))
        im.save(REVIEW/f'x8-{kit}.png')
        # Full-resolution ground review: every texel at 8x, not just the crop
        # above. The reference crops use the same eight-pixel enlargement.
        full_dir=REVIEW/'x8-ground'
        full_dir.mkdir(exist_ok=True)
        for s in (s for s in group if s.size==128):
            full=Image.new('RGB',(1344,1096),'#20272d'); fd=ImageDraw.Draw(full)
            label(fd,(16,12),kit+'/'+s.name+' | full 128 x 128 at 8x')
            full.paste(images[kit,s.name].resize((1024,1024),Image.Resampling.NEAREST),(16,44))
            for j,name in enumerate(('plaster_cream','cobble')):
                label(fd,(1064,44+j*304),'REF '+name+' | 32 x 32 at 8x')
                ref=Image.open(REF/(name+'.png')).crop((0,0,32,32))
                full.paste(ref.resize((256,256),Image.Resampling.NEAREST),(1064,68+j*304))
            full.save(full_dir/f'{kit}-{s.name}.png')
        # Whole, independent 3x3 geometry renders, two ground fields per page.
        ground=[s for s in group if s.size==128]
        for page in range((len(ground)+1)//2):
            proof=Image.new('RGB',(1584,826),'#20272d'); pd=ImageDraw.Draw(proof)
            for col,s in enumerate(ground[page*2:page*2+2]):
                label(pd,(16+col*792,12),kit+'/'+s.name+' | 3 x 3 at 2x')
                patch=render(s,3).resize((768,768),Image.Resampling.NEAREST)
                proof.paste(patch,(16+col*792,40))
            proof.save(REVIEW/f'tile-{kit}-{page+1}.png')
        walls=[s for s in group if s.size==32]
        proof=Image.new('RGB',(1600,((len(walls)+3)//4)*424+32),'#20272d'); pd=ImageDraw.Draw(proof)
        for i,s in enumerate(walls):
            x=12+(i%4)*400; y=12+(i//4)*424
            label(pd,(x,y),kit+'/'+s.name+' | 3 x 3 at 4x')
            proof.paste(render(s,3).resize((384,384),Image.Resampling.NEAREST),(x,y+24))
        proof.save(REVIEW/f'tile-{kit}-walls.png')

    repeat_dir=REVIEW/'x8-tiled'
    repeat_dir.mkdir(exist_ok=True)
    for spec in SPECS:
        patch=tiled(images[spec.kit,spec.name],3,8)
        proof=Image.new('RGB',(patch.width+32,patch.height+56),'#20272d')
        label(ImageDraw.Draw(proof),(16,12),spec.kit+'/'+spec.name+' | full 3 x 3 repeat at 8x')
        proof.paste(patch,(16,40))
        proof.save(repeat_dir/f'{spec.kit}-{spec.name}.png')


def polish_evidence(images, records):
    before=json.loads((REVIEW/'round3-before.json').read_text())
    first={r['file']:r['sha256'] for r in json.loads((REVIEW/'round3-first-pass.json').read_text())['textures']}
    changed=[r for r in records if r['sha256']!=before[r['file']]]
    polished=[r['file'] for r in changed if r['sha256']!=first[r['file']]]
    sheet=Image.new('RGB',(1136,64+((len(changed)+1)//2)*304),'#20272d')
    d=ImageDraw.Draw(sheet)
    label(d,(16,12),'ROUND 3 | reviewed round 2 left / final right | 32 x 32 at 8x; ground crops labelled')
    for i,r in enumerate(changed):
        x=16+(i%2)*560; y=64+(i//2)*304
        kit,filename=r['file'].split('/');name=Path(filename).stem
        crop=(24,32,56,64) if name=='broken' else (0,24,32,56) if name=='hydro' else (0,0,32,32)
        suffix=f' [crop {crop[0]},{crop[1]}]' if r['size'][0]==128 else ''
        label(d,(x,y),r['file']+suffix)
        old=Image.open(REVIEW/'round3-before'/r['file']).crop(crop)
        new=images[kit,name].crop(crop)
        sheet.paste(old.resize((256,256),Image.Resampling.NEAREST),(x,y+24))
        sheet.paste(new.resize((256,256),Image.Resampling.NEAREST),(x+272,y+24))
    sheet.save(REVIEW/'round3-polish.png')
    evidence={'round':3,'revised_count':len(changed),'preserved_count':50-len(changed),
              'polished_after_x8_count':len(polished),'polished_after_x8':polished,
              'changes':[{'file':r['file'],'before':before[r['file']],'after':r['sha256']} for r in changed],
              'preserved':[r['file'] for r in records if r['file'] not in REVISED]}
    (REVIEW/'round3-polish.json').write_text(json.dumps(evidence,indent=2)+'\n')


def validate(images, check_files=False):
    assert len(SPECS)==50 and len({(s.kit,s.name) for s in SPECS})==50
    source=SOURCE.read_text()
    before=json.loads((REVIEW/'round3-before.json').read_text())
    records=[]
    for s in SPECS:
        im=images[s.kit,s.name]
        a=np.asarray(im)
        colors=np.unique(a.reshape(-1,3),axis=0)
        assert im.mode=='RGB' and im.size==(s.size,s.size)
        filename=f'{s.kit}/{s.name}.png'
        assert 3<=len(colors)<=(6 if filename in REVISED else 8),(s.name,len(colors))
        digest=hashlib.sha256(png_bytes(im)).hexdigest()
        assert (digest!=before[filename])==(filename in REVISED),(filename,'round-three edit boundary')
        if s.kind in ('plaster','lime'):
            assert len(colors)==3,(filename,'decorative pigment on quiet plaster')
        if s.kind=='corrugated':
            rust=np.all(a==rgb(s.colors[2]),axis=2)
            assert not np.any(rust & np.roll(rust,1,1)),(filename,'wide rust blob')
        if s.kind=='tile':
            trough=np.all(a==rgb(s.colors[2]),axis=2)
            assert np.all(trough[:,[0,7,8,15,16,23,24,31]]),(filename,'interrupted kawara trough')
        if s.kind=='hydro':
            old=np.asarray(Image.open(REVIEW/'round3-before'/filename))
            # Count both old accent greens and source greens, not only exact tones.
            green=lambda pixels:(pixels[:,:,1].astype(int)>pixels[:,:,0].astype(int)+20)
            assert green(a).sum()>green(old).sum()*1.5,'Hydro foliage is not denser'
            outside=np.ones((128,128),dtype=bool)
            outside[24:46,:]=False;outside[56:78,:]=False
            assert np.array_equal(a[outside],old[outside]),'Hydro service geometry changed'
        assert all(tuple(c) in palette(s) for c in colors)
        assert all(rgb(c) in [tuple(v) for v in colors] for c in s.colors),(s.name,'missing source anchor')
        assert s.call in source,(s.kit,s.name,'source call drift')
        # Independent extended drawing detects any clip-before-repeat mistakes.
        assert np.array_equal(np.asarray(render(s,3)),np.tile(a,(3,3,1))),(s.name,'repeat')
        assert np.array_equal(np.asarray(render(s,1,(7,11))),np.roll(a,(-11,-7),(0,1))),(s.name,'UV origin')
        assert png_bytes(render(s))==png_bytes(im),(s.name,'determinism')
        luminance=a @ np.array([0.2126,0.7152,0.0722])
        blocks=len({a[y:y+32,x:x+32].tobytes() for y in range(0,s.size,32) for x in range(0,s.size,32)})
        if s.size==128:
            assert blocks==16,(s.name,'duplicate 32px ground stamp')
            for period in (8,16,32,64):
                assert not np.array_equal(a,np.roll(a,period,0)),(s.name,'short Y period')
                assert not np.array_equal(a,np.roll(a,period,1)),(s.name,'short X period')
        if s.kind in ('asphalt','wet'):
            neutral=np.array(palette(s)[:6]) @ np.array([0.2126,0.7152,0.0722])
            assert 40<=float(neutral.max()-neutral.min())<=65,(s.name,'road neutral range')
        if s.kind=='dry_grass':
            assert np.count_nonzero(np.all(a==rgb('#b0a060'),axis=2))>=80,'Invisible grass'
        path=OUT/s.kit/(s.name+'.png')
        if check_files:
            assert path.read_bytes()==png_bytes(im),(path,'stale PNG')
        records.append({'file':f'{s.kit}/{s.name}.png','size':list(im.size),'mode':im.mode,
                        'colors':['#'+bytes(c).hex() for c in colors.tolist()],
                        'sha256':digest,
                        'mean_rgb':np.round(a.mean(axis=(0,1)),2).tolist(),
                        'luminance_std':round(float(luminance.std()),2),
                        'luminance_range':round(float(luminance.max()-luminance.min()),2),
                        'unique_32px_blocks':blocks,
                        'source':s.call,'repeat_3x3':True,'offset_7_11':True,'deterministic':True})
    if check_files:
        actual={str(p.relative_to(OUT)) for p in OUT.glob('*/*.png')}
        assert actual=={r['file'] for r in records},'Missing or extra texture files'
        assert (OUT/'README.md').read_text()==readme(records),'Stale README inventory'
        assert json.loads((REVIEW/'validation.json').read_text())['textures']==records,'Stale validation manifest'
    return records


def readme(records):
    text='''# Exterior pixel materials

50 RGB PNG diffuse maps for the five non-medieval town kits. Walls and roofs are
32 x 32 at 32 texels per world unit (about eight texels per storey). Ground maps
are 128 x 128 across four board cells (32 texels per cell). Use nearest-neighbour
sampling, repeat in both axes and sRGB, matching the existing canvas materials.

Regenerate from the repository root:

```sh
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/ext_textures.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/ext_textures.py --check
```

The generator uses only numpy, Pillow and the Python standard library. It draws
integer motifs with per-kit/per-material seeds: no blur, antialiasing, image generation,
noise dithering or large lighting gradients. All 19 round-three revisions use 3–6
colors. The 31 preserved round-two files retain their existing palettes (up to
eight colors), honoring the instruction to leave the other textures unchanged.
Source palette anchors are preserved exactly; stronger cool shadows, warm bevels and
material accents are listed in `prototypes/overworld3d/codex/ext/validation.json`. Bevels are
one texel; scratches, joints, corrosion and repairs are material marks rather
than baked scene lighting. All files are opaque RGB, with no alpha channel.

The following is the complete asset inventory. `ground.*` and `mats.*` identify
the selected kit slot in the read-only `packages/client/src/lib/hd2d/extkits.js`.
Every filename is relative to this directory; the kit and name form its path.

| Kit | Name | Size | What it is | Selected slot and original call/colors |
| --- | --- | --- | --- | --- |
'''
    for s in SPECS:
        embedded=''
        if s.kind in ('hydro','shoji'):
            embedded='; embedded colors: '+', '.join('`'+c+'`' for c in s.colors)
        elif s.kind in ('dry','dry_grass'):
            embedded='; embedded stalk `#8a7a50`'
        text+=f'| {s.kit} | [{s.name}.png]({s.kit}/{s.name}.png) | {s.size} x {s.size} | {s.description} | `{s.slot}` — `{s.call}`{embedded} |\n'
    text+='''
`G.hydro()` embeds `#7a828c` deck, `#3a4048` trough recess, `#5aa84a`
and `#78c860` shoots, `#c0e8ff` rim and `#6a727c` deck wear. These are now
its complete six-color palette. `G.shoji()` embeds `#f2ead8` paper and `#4a2e1e` wood; its four
additional paper/wood shades are recorded in the validation manifest.
`G.dry()` also embeds `#8a7a50`, retained as an earth/stalk accent.
The visible dry-grass blades now use `#b0a060` with dark `#6a613b` stalks.

## Mapping decisions and integration limits

The requested filenames cover fewer variants than the source. These choices
are explicit so the integration thread does not silently recolor another slot:

- `space/panel_white` selects `mats.plaster_white`, not the slightly darker
  `mats.plaster_cream` (`#e4e8ec`, `#f0f2f4`, `#b8c0c8`). `panel_steel` selects
  `mats.ashlar`; the blue steel `brick`, `brick_old` and dark `ashlar_dark`
  palettes are distinct and have no requested equivalents.
- `cyber/broken` selects `ground.dirt`; `ground.field` uses the different
  `G.broken('#4a4a4e', '#424246', '#2e2e32')`. `cyber/slabs` selects the
  16-texel `pave`, not the 32-texel `path` with the same colors.
- `space/slabs` selects `ground.pave`; `ground.path` instead uses
  `G.slabs('#aab2bc', '#a0a8b2', '#7a828c', 32)`.
- `scrap/corrugated` selects the pitched `roof_terra` palette. The other pitched
  roof palettes and `roof_flat` (`#7a5e46`, `#6a5240`, `#5a3a24`) differ.
  `scrap/broken` selects `setts`, and `broken_light` selects `pave`; `cobble`
  instead uses `G.broken('#7a7064', '#6e6458', '#54493e')`.
- `eastern/brick_grey` keeps the exact `G.slabs(..., 8)` wall palette but draws
  staggered 8 x 4 brick courses at the requested 32 x 32 wall resolution;
  the old canvas is 128 x 128. The integration must retain 32 texels/unit.
- Extra parapet, stone, plaster, trim and alternate roof variants, including
  `PITCH` covers and eastern `roof_thatch`, are outside the 50-file request.
  No supplied image should be assumed to reproduce their different palettes.
- Round 2 deliberately extends the original palette range: road neutrals span
  about 44 luminance levels, wet puddles add restrained cyan/magenta glints,
  rust adds orange and bare steel, and brown clay uses a warm brown body while
  retaining the original grey-brown anchors as wear. These are diffuse marks;
  roughness, metalness, lighting and emission remain the integration's concern.
- Eastern small flags use varied courses averaging 22 texels rather than the
  original rigid 16-texel grid, as requested by the street-scale review.
- Every 32 x 32 wall/roof necessarily repeats after 32 texels. Vent/hatch details
  occur on selected panels, not every panel; each file has independent marks.
  Ground wear is placed across the entire 128 x 128 field, with 16 distinct
  32 x 32 blocks in every ground file. No extra alternate textures are supplied.

## Review and validation

`prototypes/overworld3d/codex/ext/review.png` groups every material by kit,
with an actual 2 x 2 repeat at 4x (no thumbnail rescaling). `x8-<kit>.png`
compares native texels with 32 x 32 crops of medieval `plaster_cream.png` and
`cobble.png`. Ground crops are labelled; `x8-ground/` shows every ground image
in full at 8x next to the same references. `tile-<kit>-*.png` shows every
complete material tiled 3 x 3, including whole 128 x 128 ground maps.
`x8-tiled/<kit>-<name>.png` additionally provides every complete texture tiled
3 x 3 at exactly 8x; open at 100% to inspect individual texels and joins.

`--check` rebuilds all 50 textures in memory, checks RGB/dimensions, 3–6 colors
for revised textures (up to eight for preserved ones), exact source anchors
and source-call agreement, compares independent
3 x 3 geometry renders and shifted UV origins with repeated pixels, and checks
byte-for-byte deterministic PNG output against every delivered file. It writes
nothing. It also rejects duplicate 32-texel ground blocks and shorter exact
periods, checks asphalt neutral range and visible grass pigment. Round-three
checks pin the other 31 PNG hashes, reject wide rust blobs and interrupted kawara
troughs, and verify denser hydro foliage with unchanged service geometry.
`validation.json` records per-file palettes, luminance statistics and hashes.
These numerical checks prove file contracts, not artistic quality.

Round 3 changes exactly 19 requested textures; the other 31 PNGs remain
byte-for-byte identical to the round-two input. This includes the explicitly
requested updates to the previously passing `eastern/tile_brown` and `space/hydro`.
The affected paint walls are quiet three-color bases with no brick losses,
cracks or bright white dashes. Cyber concrete has no conduit/label stamps;
modern felt has no dark glyph. Corrugation uses narrow vertical wear, and the
rust-brown sheet has no blob or repair-plate silhouettes. Space concrete has
actual form joints, white panels have face variation and subdivisions, hydro
plants are taller and denser, and space broken ground has irregular faults
without the paired knot/plate motif. Kawara uses continuous six-texel convex
covers, dark troughs and eight-texel courses with rounded bottom lips.

A second x8 polish pass improves seven of those 19 textures: all three kawara
roofs, space white panels, concrete, hydro and broken ground. `round3-before/`
and `round3-before.json` preserve the input PNGs and hashes; `round3-first-pass/`
and its manifest preserve the intermediate pass. `round3-polish.png` and
`round3-polish.json` record the final comparison and unchanged files.
`round3-judgement.md` records the visual re-judgement at x8 tiled 3 x 3;
its grades are subjective and separate from the automated contract checks.
The current self-review is 47 PASS, 3 WEAK, 0 FAIL. The remaining weak reads
are the unchanged `cyber/felt` repair glyph, `cyber/broken` bright fragment,
and `scrap/concrete` damage cluster. None was named for revision in this round;
their original bytes are preserved because the earlier per-file grades were
not supplied and previously passing files must stay unchanged.
`round3-kawara-study.png` compares the course profiles. Earlier round-one/two
checkpoints and `polish.*` remain historical evidence, not the current review.

A 32 x 32 repeat cannot place one unique decal per four tiles. These revised
walls therefore omit distinct decals; larger isolated damage needs a separate
placement/variation system in the integration. Structural seams, folds and
roof courses intentionally repeat. Ground still repeats at 128 texels.

Only assets, this README, the generator and review evidence are delivered.
The runtime has not been wired or visually tested in the live town; the separate
integration thread owns material assignment and final in-scene verification.
'''
    return text


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true',help='Validate delivered pixels without writing')
    args=parser.parse_args()
    images={(s.kit,s.name):render(s) for s in SPECS}
    records=validate(images,args.check)
    if args.check:
        print('PASS: 50 RGB PNGs; dimensions, source palettes/calls, 3x3 repeats, UV offsets, deterministic bytes; 19 revised at 3-6 tones, 31 byte-preserved; material regressions.')
        return
    OUT.mkdir(parents=True,exist_ok=True); REVIEW.mkdir(parents=True,exist_ok=True)
    for s in SPECS:
        folder=OUT/s.kit; folder.mkdir(exist_ok=True)
        (folder/(s.name+'.png')).write_bytes(png_bytes(images[s.kit,s.name]))
    (OUT/'README.md').write_text(readme(records))
    (REVIEW/'validation.json').write_text(json.dumps({'texture_count':len(records),'textures':records},indent=2)+'\n')
    sheets(images)
    polish_evidence(images,records)
    print('Wrote 50 RGB textures, palette/call inventory, review.png, x8 comparisons and complete 3x3 tiling proofs.')


if __name__=='__main__':
    main()
