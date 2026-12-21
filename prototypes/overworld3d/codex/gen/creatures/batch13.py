"""Batch 13: invented fauna, haunted growth and summons. Integer-authored pixels.
Run with art-tools Python; SPRITE_JOB_DIR overrides review output. No git writes.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from inventory import ART
from batch6 import PALETTE, CERAMIC, OCHRE
from batch10 import reference

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites13b'))
INK, STEEL, GREEN, WATER = 1, 40, 22, 34
BATCH13 = {
    'scorchfang': ['Scorchfang', 'Pack-Mother', 'Mutant Hound'],
    'scrap-boar': ['Scrap Boar', 'Gutter Tusk', 'Furnace Hog', 'Iron-Hide Patriarch'],
    'ash-vulture': ['Ash Vulture', 'Firestorm Vulture'],
    'glass-roach': ['Glass Roach', 'Ash Scuttler'],
    'spore-shambler': ['Spore Shambler', 'Rot Cap', 'Bloom Mother'],
    'gallows-vine': ['Gallows Vine', 'Graveyard Briar', 'Vine Demon'],
    'ritual-tentacle': ['Ritual Tentacle', 'Summoned Tentacle'],
    'bladefeather-crane': ['Bladefeather Crane', 'Sunfall Crane'],
    'ninefold-fox': ['Ninefold Fox'],
    'jade-guardian-lion': ['Jade Guardian Lion'],
    'copper-cash-toad': ['Copper-Cash Toad', 'Silver-Ingot Toad', 'Golden Toad of Fortune'],
    'paddy-leech': ['Paddy Leech', 'Blood Leech', 'Corpse Leech'],
}
FLYERS = {'ash-vulture', 'bladefeather-crane'}
REFERENCES = ['ashmane-hound', 'thornhide-boar', 'stormwing', 'mire-python']


def figure(facing, phase):
    p = core.Figure(0, facing, phase)
    p.im.putpalette(PALETTE)
    return p


def paw(p, points, r, width=3):
    p.line(points, INK, width+2)
    p.line(points, r, width)
    x,y=points[-1]
    p.line([(x-2,y),(x+1,y)],r+1,2)


def dog(facing,phase):
    p=figure(facing,phase);s=p.step;r=OCHRE
    if p.side:
        # Hound anatomy: long ribcage, tucked waist, vertical front pastern,
        # forward stifle and rearward hock. Far diagonal pair is behind the trunk.
        paw(p,[(-6,-20),(-7,-12),(-5-s*2,-5-p.bob)],r,2)
        paw(p,[(12,-21),(8,-14),(13,-10),(12+s*2,-5-p.bob)],r,2)
        p.line([(13,-25),(19,-23),(21,-15),(20,-10)],INK,3)
        p.line([(14,-25),(19,-22),(20,-15)],r+2)
        p.poly([(-12,-29),(-6,-33),(1,-30),(10,-29),(15,-25),(14,-20),(8,-19),
                (2,-20),(-2,-15),(-8,-16),(-12,-22)],r+1)
        p.poly([(-8,-29),(-3,-30),(2,-27),(11,-27),(12,-23),(5,-23),(-1,-21),(-6,-20)],r+2,None)
        p.line([(-6,-29),(0,-27),(7,-27)],r+3)
        paw(p,[(-8,-21),(-9,-12),(-9+s*2,-3-p.bob)],r+2,2)
        paw(p,[(11,-23),(6,-16),(11,-11),(10-s*2,-3-p.bob)],r+2,2)
        # Low elongated skull and muzzle. One half-folded ear, no feline round head.
        p.poly([(-12,-25),(-15,-29),(-20,-30),(-22,-33),(-21,-36),(-15,-36),
                (-13,-40),(-9,-39),(-6,-35),(-8,-29)],r+1)
        p.poly([(-19,-34),(-14,-34),(-11,-36),(-9,-34),(-11,-30),(-17,-31)],r+3,None)
        p.poly([(-12,-37),(-13,-43),(-8,-40),(-7,-36)],core.COAL)
        p.line([(-21,-35),(-20,-34)],INK,2)
        p.line([(-20,-31),(-15,-31)],INK)
        p.line([(-17,-31),(-17,-29)],CERAMIC+4)
        p.line([(-13,-35),(-12,-35)],core.GOLD)
        # Three broad, charcoal burn patches, with muted warm raw edges.
        p.poly([(-6,-31),(-2,-29),(-3,-25),(-7,-24),(-9,-27)],core.COAL,None)
        p.poly([(7,-28),(13,-26),(12,-22),(8,-22),(6,-24)],core.COAL,None)
        p.line([(7,-22),(10,-21),(12,-23)],core.EMBER)
        p.line([(-5,-19),(-5,-22)],core.EMBER)
    else:
        for x in (-7,7):paw(p,[(x,-29),(x,-18),(x+s*(1 if x<0 else -1),-8-p.bob)],r,2)
        p.poly([(-5,-39),(5,-39),(9,-31),(8,-22),(5,-15),(-5,-15),(-9,-23),(-9,-31)],r+1)
        p.poly([(-4,-36),(3,-36),(5,-28),(3,-21),(-4,-20),(-6,-27)],r+2,None)
        p.poly([(-4,-35),(1,-34),(1,-29),(-3,-27),(-6,-30)],core.COAL,None)
        for x in (-5,5):paw(p,[(x,-22),(x,-12),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,2)
        if p.back:
            p.line([(0,-22),(3,-15),(3,-6),(0,-3)],INK,3)
            p.line([(0,-22),(3,-15),(3,-6)],r+2)
            p.poly([(-7,-33),(-8,-42),(-3,-38),(3,-38),(8,-42),(7,-33),(3,-29),(-3,-29)],r+1)
            p.line([(-4,-35),(0,-32),(4,-35)],r+3)
        else:
            p.poly([(-8,-25),(-9,-36),(-6,-40),(-3,-34),(3,-34),(7,-40),(9,-35),(8,-25),(4,-20),(-4,-20)],r+1)
            p.poly([(-6,-32),(-2,-33),(0,-29),(3,-33),(6,-32),(4,-26),(-4,-26)],r+3,None)
            p.line([(-7,-29),(-4,-29)],core.COAL,2);p.line([(4,-29),(7,-29)],core.COAL,2)
            p.line([(-6,-29),(-5,-29)],core.GOLD);p.line([(5,-29),(6,-29)],core.GOLD)
            p.poly([(-3,-28),(3,-28),(4,-23),(2,-20),(-2,-20),(-4,-23)],r+2)
            p.line([(-2,-24),(2,-24)],INK,2)
            p.line([(-3,-21),(3,-21)],INK)
            p.line([(-3,-21),(-3,-19)],CERAMIC+4);p.line([(3,-21),(3,-19)],CERAMIC+4)
    return p.finish()


def boar(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.BARK0
    if p.side:
        for x,st in [(-4,-s),(12,s)]:paw(p,[(x,-17),(x+st,-9),(x+st*2,-5-p.bob)],r,3)
        p.line([(16,-21),(21,-23),(21,-18),(19,-18)],r+2,2)
        p.poly([(-15,-21),(-11,-31),(-5,-34),(8,-32),(16,-28),(18,-21),(15,-13),
                (6,-11),(-5,-13),(-10,-14),(-17,-15),(-21,-18),(-21,-22)],r+1)
        p.poly([(-8,-27),(-2,-29),(10,-28),(14,-23),(12,-17),(1,-16),(-6,-19)],r+2,None)
        for x,st in [(-6,s),(12,-s)]:paw(p,[(x,-16),(x+st,-9),(x+st*2,-3-p.bob)],r+2,3)
        # Wedge head descends to a blunt snout, with a crescent tusk under cheek.
        p.poly([(-10,-29),(-14,-27),(-18,-23),(-22,-22),(-22,-17),(-18,-15),(-12,-17),(-7,-22)],r+1)
        p.line([(-20,-21),(-20,-18)],INK,2)
        p.poly([(-11,-28),(-14,-34),(-8,-32),(-6,-27)],r+2)
        p.line([(-14,-24),(-13,-24)],core.GOLD)
        p.line([(-18,-17),(-14,-17),(-12,-21),(-13,-24)],INK,4)
        p.line([(-18,-17),(-15,-18),(-13,-21),(-13,-24)],CERAMIC+4,2)
        p.line([(-10,-20),(-9,-23)],CERAMIC+3)
        # Separate overlapping plates follow the horizontal spine.
        for x,y in [(-5,-33),(2,-33),(9,-31)]:
            p.poly([(x-3,y),(x+3,y-1),(x+5,y+5),(x+2,y+9),(x-4,y+7)],STEEL+1)
            p.line([(x-2,y+1),(x+2,y+1),(x+3,y+4)],STEEL+3)
            p.line([(x-2,y+6),(x+1,y+7)],core.RUST)
            p.line([(x,y+3),(x,y+3)],STEEL+4)
    else:
        for x in (-9,9):paw(p,[(x,-21),(x,-11),(x+s*(1 if x<0 else -1),-7-p.bob)],r,3)
        p.poly([(-7,-35),(7,-35),(12,-29),(13,-18),(9,-11),(-8,-11),(-13,-18),(-12,-29)],r+1)
        p.poly([(-7,-30),(5,-32),(9,-26),(8,-16),(-7,-16),(-10,-23)],r+2,None)
        for y in (-34,-28,-22):
            p.poly([(-7,y),(5,y-1),(8,y+4),(5,y+7),(-7,y+6),(-9,y+2)],STEEL+1)
            p.line([(-6,y+1),(3,y+1)],STEEL+3)
            p.line([(4,y+3),(4,y+3)],STEEL+4)
        for x in (-7,7):paw(p,[(x,-16),(x,-9),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,3)
        if p.back:
            p.line([(0,-17),(3,-12),(2,-8),(-1,-9),(0,-11)],r+3,2)
        else:
            p.poly([(-9,-22),(-11,-31),(-6,-28),(-3,-26),(4,-26),(8,-31),(11,-30),(9,-22),(6,-14),(-5,-14)],r+1)
            p.poly([(-5,-24),(5,-24),(7,-18),(4,-15),(-4,-15),(-7,-18)],r+2,None)
            p.line([(-7,-23),(-5,-23)],core.GOLD);p.line([(5,-23),(7,-23)],core.GOLD)
            p.poly([(-5,-18),(5,-18),(6,-12),(3,-10),(-4,-10),(-6,-13)],r+3)
            p.line([(-3,-15),(-3,-13)],INK);p.line([(3,-15),(3,-13)],INK)
            for sign in (-1,1):
                p.line([(sign*5,-13),(sign*9,-16),(sign*10,-22)],INK,4)
                p.line([(sign*5,-13),(sign*8,-16),(sign*9,-22)],CERAMIC+4,2)
    return p.finish()


def fox_tails(p):
    # Nine broad curved brushes with rounded pale tips and visible air between
    # their outer halves. Each path grows from the rump, never from the head.
    if p.side:
        tips=[(-20,-41),(-20,-51),(-16,-61),(-9,-69),(0,-72),(9,-69),(16,-61),(20,-51),(20,-41)]
        root=(8,-24)
    else:
        tips=[(-20,-34),(-20,-44),(-16,-54),(-9,-62),(0,-65),(9,-62),(16,-54),(20,-44),(20,-34)]
        root=(0,-27)
    for i,(x,y) in enumerate(tips):
        x=round(x*.88)
        rx,ry=root
        # Quadratic paths bend outward; a broad middle narrows at both ends.
        # Every disc is rasterized directly on the indexed grid, without scaling.
        cx=x*1.06+p.step*.5;cy=(ry+y)/2-4
        samples=[]
        for j in range(25):
            t=j/24
            xx=round((1-t)**2*rx+2*(1-t)*t*cx+t*t*x)
            yy=round((1-t)**2*ry+2*(1-t)*t*cy+t*t*y)
            radius=1 if t<.2 or t>.94 else 2 if t<.42 or t>.72 else 3
            samples.append((xx,yy,radius,t))
        for xx,yy,rad,t in samples:
            px,py=p.pts([(xx,yy)])[0]
            p.d.ellipse((px-rad-1,py-rad-1,px+rad+1,py+rad+1),fill=INK)
        for xx,yy,rad,t in samples:
            px,py=p.pts([(xx,yy)])[0]
            p.d.ellipse((px-rad,py-rad,px+rad,py+rad),fill=CERAMIC+3 if t>.88 else core.EMBER)
        for xx,yy,rad,t in samples:
            if t<.42:continue
            p.line([(xx-1,yy),(xx,yy)],CERAMIC+4 if t>.88 else core.FIRE,2)


def fox(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.EMBER
    fox_tails(p)
    if p.side:
        for x,st in [(-6,-s),(9,s)]:paw(p,[(x,-16),(x+st,-9),(x+st*2,-5-p.bob)],core.COAL,2)
        p.poly([(-12,-26),(-7,-30),(-2,-26),(8,-25),(13,-21),(11,-15),(3,-14),(-2,-16),(-7,-13),(-11,-18)],r)
        p.poly([(-6,-24),(1,-23),(9,-22),(8,-18),(-2,-18),(-5,-16)],r+1,None)
        p.line([(-5,-25),(2,-24),(8,-23)],r+2)
        paw(p,[(-8,-19),(-9,-10),(-9+s*2,-3-p.bob)],core.COAL,2)
        paw(p,[(9,-20),(5,-14),(10,-10),(9-s*2,-3-p.bob)],core.COAL,2)
        p.poly([(-13,-24),(-17,-25),(-22,-29),(-16,-31),(-16,-39),(-10,-35),(-6,-36),(-7,-29)],r+1)
        p.poly([(-14,-34),(-14,-37),(-11,-34)],core.COAL,None)
        p.poly([(-20,-29),(-14,-29),(-9,-25),(-7,-21),(-12,-23)],CERAMIC+4,None)
        p.line([(-21,-29),(-20,-29)],INK)
        p.line([(-14,-31),(-12,-31)],INK)
        p.line([(-13,-31),(-13,-31)],core.GOLD)
    else:
        for x in (-7,7):paw(p,[(x,-23),(x,-13),(x+s*(1 if x<0 else -1),-7-p.bob)],core.COAL,2)
        p.poly([(-6,-34),(6,-34),(9,-25),(7,-15),(0,-12),(-7,-16),(-9,-25)],r)
        p.poly([(-4,-31),(3,-31),(5,-23),(0,-18),(-5,-23)],r+1,None)
        for x in (-5,5):paw(p,[(x,-19),(x,-10),(x+s*(1 if x<0 else -1),-3-p.bob)],core.COAL,2)
        if p.back:
            p.poly([(-8,-26),(-8,-38),(-3,-32),(3,-32),(8,-38),(8,-26),(4,-22),(-4,-22)],r+1)
            p.line([(-5,-29),(0,-25),(5,-29)],r+2)
            p.line([(0,-22),(0,-16)],r+2,2)
        else:
            p.poly([(-9,-26),(-9,-38),(-3,-32),(3,-32),(9,-38),(9,-26),(4,-21),(0,-18),(-5,-22)],r+1)
            for sign in (-1,1):
                p.line([(sign*7,-34),(sign*7,-31)],core.COAL,2)
                p.poly([(sign*8,-26),(sign*3,-25),(0,-19),(sign*6,-22)],CERAMIC+4,None)
                p.line([(sign*6,-28),(sign*4,-27)],INK)
            p.line([(-1,-21),(1,-21)],INK,2)
            p.poly([(-4,-19),(0,-17),(4,-19),(2,-14),(0,-12),(-2,-14)],CERAMIC+3,None)
    return p.finish()


def curl(p,x,y,r):
    p.poly([(x-2,y-3),(x+2,y-3),(x+3,y-1),(x+3,y+2),(x,y+4),(x-3,y+2),(x-3,y-1)],r+1,r)
    p.line([(x-1,y-2),(x+1,y-2),(x+2,y),(x,y+2),(x-1,y+1),(x,y)],r+3)


def lion(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:
        for x,st in [(-5,-s),(12,s)]:paw(p,[(x,-20),(x+st,-11),(x+st,-5-p.bob)],r+1,4)
        p.line([(14,-26),(20,-30),(20,-39),(17,-41)],r,5)
        p.line([(14,-26),(20,-30),(20,-39),(17,-41)],r+3,2)
        curl(p,16,-41,r)
        p.poly([(-10,-28),(-5,-34),(5,-32),(13,-32),(17,-26),(15,-15),(10,-12),(-4,-15),(-10,-21)],r+1,r)
        p.poly([(-5,-29),(4,-29),(11,-28),(13,-22),(10,-18),(0,-19),(-5,-22)],r+2,None)
        p.line([(2,-26),(7,-27),(10,-24),(9,-21),(6,-22),(7,-24)],r)
        for x,st in [(-8,s),(11,-s)]:
            paw(p,[(x,-22),(x+st,-11),(x+st,-3-p.bob)],r+2,4)
            p.line([(x+st-3,-3-p.bob),(x+st+2,-3-p.bob)],r+3,3)
            p.line([(x+st-1,-4-p.bob),(x+st-1,-2-p.bob)],r)
        # Mane curls surround a squared muzzle, not a smooth green amphibian face.
        p.poly([(-18,-41),(-10,-46),(-3,-42),(0,-34),(-2,-23),(-8,-20),(-15,-23),(-19,-31)],r+1,r)
        for x,y in [(-15,-42),(-8,-44),(-3,-39),(-2,-32),(-5,-25),(-12,-24)]:curl(p,x,y,r)
        p.poly([(-18,-38),(-11,-39),(-8,-35),(-10,-29),(-14,-26),(-21,-27),(-22,-32),(-19,-33)],r+2,r)
        p.line([(-18,-37),(-13,-37),(-11,-35)],r+4,2)
        p.line([(-18,-34),(-15,-34)],r,2)
        p.line([(-17,-34),(-16,-34)],r+4)
        p.poly([(-22,-33),(-16,-33),(-14,-30),(-15,-27),(-21,-27)],r+3,r)
        p.line([(-22,-32),(-20,-32)],r,2)
        p.line([(-20,-29),(-16,-29)],r)
        p.line([(-19,-28),(-19,-27)],r+4)
    else:
        for x in (-10,10):paw(p,[(x,-23),(x,-13),(x+s*(1 if x<0 else -1),-6-p.bob)],r+1,4)
        p.poly([(-8,-35),(8,-35),(12,-27),(11,-15),(7,-11),(-7,-11),(-12,-19),(-12,-28)],r+1,r)
        p.poly([(-7,-30),(6,-30),(8,-22),(4,-15),(-5,-15),(-8,-23)],r+2,None)
        for x in (-6,6):
            paw(p,[(x,-21),(x,-11),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,4)
            p.line([(x-1+s*(1 if x<0 else -1),-4-p.bob),(x-1+s*(1 if x<0 else -1),-2-p.bob)],r)
        p.poly([(-10,-46),(9,-46),(14,-40),(14,-28),(9,-21),(-8,-21),(-14,-28),(-14,-39)],r+1,r)
        for x,y in [(-8,-44),(0,-46),(8,-44),(-12,-37),(12,-37),(-12,-29),(12,-29),(-7,-23),(0,-23),(7,-23)]:curl(p,x,y,r)
        if p.back:
            for x,y in [(-5,-37),(3,-38),(-3,-30),(5,-30)]:curl(p,x,y,r)
            p.line([(2,-20),(4,-14),(2,-10),(-2,-11),(-3,-14),(0,-15)],r,4)
            p.line([(2,-20),(4,-14),(2,-10),(-2,-11)],r+3)
        else:
            p.poly([(-8,-40),(8,-40),(9,-35),(8,-27),(-8,-27),(-9,-35)],r+2,r)
            for sign in (-1,1):
                p.line([(sign*2,-37),(sign*5,-39),(sign*8,-37)],r+4,2)
                p.line([(sign*3,-35),(sign*6,-35)],r,2)
                p.line([(sign*4,-35),(sign*5,-35)],r+4)
            p.poly([(-3,-35),(3,-35),(4,-31),(2,-29),(-2,-29),(-4,-31)],r+3,r)
            p.line([(-2,-32),(2,-32)],r,2)
            p.poly([(-6,-29),(-2,-30),(0,-28),(2,-30),(6,-29),(6,-25),(-6,-25)],r+3,r)
            p.line([(-4,-27),(4,-27)],r,2)
            p.line([(-3,-27),(-3,-26)],r+4);p.line([(3,-27),(3,-26)],r+4)
    return p.finish()


def beast(facing,phase,kind):
    return {'dog':dog,'boar':boar,'fox':fox,'lion':lion}[kind](facing,phase)


def vulture(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=STEEL
    if flying:p.base-=10
    if p.side:
        for x,st in [(1,-s),(6,s)]:
            paw(p,[(x,-15),(x-1,-8),(x+st*2,-3-p.bob if not flying else -10)],core.BARK1,1)
        p.poly([(-8,-29),(-1,-36),(7,-33),(12,-26),(17,-11),(12,-9),(3,-15),(-4,-15),(-9,-22)],r+1)
        p.poly([(-4,-28),(0,-32),(5,-29),(8,-22),(3,-18),(-4,-19)],r+2,None)
        if flying:
            # Profile flight still shows two distinct wings, with elbow and fingers.
            tip=[-53,-35,-16][phase]
            for dx,shade in [(7,r),(0,r+1)]:
                p.poly([(-3+dx,-28),(1+dx,-39),(7+dx,tip-7),(12+dx,tip-5),(13+dx,tip),
                        (9+dx,tip-1),(12+dx,tip+5),(7+dx,tip+2),(9+dx,tip+9),(5+dx,tip+7),(3+dx,-23)],shade)
                p.line([(dx,-29),(4+dx,-36),(8+dx,tip-3)],r+3)
        else:
            p.poly([(-1,-33),(6,-32),(11,-26),(15,-13),(10,-13),(4,-17),(-1,-25)],r)
            p.poly([(0,-30),(5,-30),(8,-26),(10,-20),(6,-20),(2,-24)],r+2,None)
            for x in (5,8,11):p.line([(x,-23),(x+3,-15)],r+1)
            p.line([(1,-29),(4,-28),(7,-24)],r+3)
        # The neck projects forward from hunched shoulders; empty space below bill.
        p.line([(-5,-29),(-11,-32),(-10,-39),(-14,-42)],INK,6)
        p.line([(-5,-29),(-11,-32),(-10,-39),(-14,-42)],core.RUST,4)
        p.line([(-11,-34),(-12,-38),(-15,-40)],OCHRE+3)
        p.poly([(-17,-46),(-11,-46),(-8,-43),(-10,-39),(-16,-39),(-19,-42)],core.RUST)
        p.line([(-16,-44),(-12,-44)],OCHRE+3)
        p.poly([(-18,-43),(-22,-42),(-22,-37),(-20,-36),(-20,-40),(-17,-40)],OCHRE+3)
        p.line([(-16,-42),(-15,-42)],INK)
        p.line([(-16,-43),(-16,-43)],core.GOLD)
        p.line([(-7,-31),(-4,-33),(0,-32)],CERAMIC+3,2)
    else:
        for x in (-4,4):
            st=s*(1 if x<0 else -1)
            paw(p,[(x,-17),(x,-9),(x+st,-3-p.bob if not flying else -10)],core.BARK1,1)
        p.poly([(-5,-33),(0,-36),(5,-33),(7,-24),(5,-15),(3,-10),(-3,-10),(-6,-17),(-7,-25)] if flying else [(-7,-33),(0,-36),(7,-33),(11,-24),(8,-15),(4,-10),(-4,-10),(-9,-17),(-11,-25)],r+1)
        p.poly([(-5,-30),(3,-31),(6,-24),(4,-17),(-3,-16),(-7,-23)],r+2,None)
        if flying:
            tip=[-49,-33,-16][phase]
            for sign in (-1,1):
                pts=[(5,-30),(10,-39),(19,tip-4),(21,tip-3),(21,tip),(18,tip+1),
                     (21,tip+4),(20,tip+6),(16,tip+4),(18,tip+9),(16,tip+11),(13,tip+7),
                     (13,tip+13),(10,tip+11),(6,-20)]
                p.poly([(sign*x,y) for x,y in pts],r)
                p.line([(sign*7,-31),(sign*11,-36),(sign*18,tip-1)],r+3,2)
                p.line([(sign*10,-28),(sign*15,tip+4)],r+1,2)
        else:
            for sign in (-1,1):
                p.poly([(sign*5,-33),(sign*10,-28),(sign*11,-18),(sign*6,-10),(sign*5,-23)],r)
                p.line([(sign*7,-30),(sign*9,-25),(sign*8,-19)],r+2,2)
                p.line([(sign*7,-21),(sign*6,-14)],r+1)
        p.line([(-7,-32),(-3,-29),(3,-29),(7,-32)],CERAMIC+3,2)
        p.line([(0,-31),(2,-37),(0,-42)],INK,6)
        p.line([(0,-31),(2,-37),(0,-42)],core.RUST,4)
        p.poly([(-4,-47),(3,-47),(5,-43),(3,-39),(-3,-39),(-5,-43)],core.RUST)
        p.line([(-3,-45),(1,-45)],OCHRE+3,2)
        if not p.back:
            p.line([(-3,-43),(-2,-43)],INK);p.line([(2,-43),(3,-43)],INK)
            p.poly([(-1,-42),(2,-42),(3,-38),(1,-35),(-1,-36),(0,-38),(-2,-39)],OCHRE+3)
        else:p.line([(-2,-42),(1,-41),(2,-43)],core.COAL)
    return p.finish()


def bird(facing,phase,crane=False,flying=False):
    if not crane:return vulture(facing,phase,flying)
    p=figure(facing,phase);r=CERAMIC if crane else STEEL;s=p.step
    if flying:p.base-=8
    if not crane:p.sy=.83
    if p.side:p.sx=.78
    # Walking feet alternate; airborne feet fold against the tail.
    for i,x in enumerate((-5,5)):
        st=s*(1 if i else -1);fy=-5-p.bob-st*2 if not flying else -14+st
        p.line([(x,-25),(x+st,-15),(x+st*2,fy)],core.BARK1,2)
        p.line([(x+st*2-3,fy),(x+st*2+3,fy)],core.GOLD)
    p.poly([(-10,-27),(-6,-36),(7,-35),(12,-26),(10,-15),(0,-10),(-10,-17)],r)
    p.poly([(-5,-26),(-2,-31),(5,-30),(8,-24),(3,-18),(-4,-20)],r+2,None)
    if flying:
        # Distinct raised, level and lowered wing shapes, with solid feather clusters.
        tip=[-54,-37,-21][phase]
        for sign in (-1,1):
            p.poly([(sign*3,-30),(sign*10,-42),(sign*20,tip-3),(sign*21,tip+5),
                    (sign*17,tip+3),(sign*17,tip+9),(sign*13,tip+6),(sign*12,tip+13),(sign*7,-20)],r)
            p.line([(sign*6,-31),(sign*11,-37),(sign*18,tip+1)],r+3,2)
            p.line([(sign*9,-27),(sign*13,tip+4)],r+1,2)
    elif p.side:
        p.poly([(2,-29),(14,-22),(19,-12),(10,-13),(3,-18)],r)
        p.line([(7,-24),(14,-17)],r+2,2)
        p.poly([(-3,-33),(5,-31),(12,-23),(10,-13),(3,-15),(-2,-22)],r)
        p.line([(1,-30),(7,-23),(7,-17)],r+3,2)
        p.line([(4,-26),(9,-21)],r+1)
    else:
        for sign in (-1,1):
            x=sign*7
            p.poly([(x,-31),(x+sign*4,-24),(x+sign*3,-13),(x-sign*3,-18),(x-sign*3,-28)],r)
            p.line([(x,-28),(x+sign,-21),(x,-17)],r+3)
    hx=-6 if p.side else 0
    if crane:
        p.line([(hx+3,-27),(hx+5,-43),(hx-2,-50),(hx,-60)],INK,7)
        p.line([(hx+3,-28),(hx+5,-43),(hx-2,-50),(hx,-60)],r+2,5)
        p.line([(hx+2,-31),(hx+3,-42),(hx-4,-50)],r+4)
        hy=-60
    else:
        p.poly([(hx-8,-32),(hx-11,-39),(hx-3,-43),(hx+7,-40),(hx+9,-33)],OCHRE)
        p.line([(hx-6,-37),(hx+4,-37)],OCHRE+3,2)
        p.line([(hx,-37),(hx+1,-43),(hx-3,-47)],core.RUST,6)
        hy=-47
    p.poly([(hx-5,hy-4),(hx,hy-7),(hx+5,hy-4),(hx+5,hy+2),(hx-3,hy+4),(hx-6,hy)],r if crane else core.RUST)
    p.line([(hx-3,hy-4),(hx+1,hy-5)],core.FIRE if crane else core.EMBER,2)
    if not p.back:
        bx=hx-4 if p.side else hx
        p.poly([(bx-2,hy),(bx-10 if p.side else bx-2,hy+3),(bx-11 if p.side else bx,hy+8),(bx+2,hy+3)],core.BARK2)
        p.line([(hx-4,hy-2),(hx-3,hy-2)],core.GLOW)
        if not p.side:p.line([(hx+3,hy-2),(hx+4,hy-2)],core.GLOW)
    else:p.line([(hx-2,hy),(hx+2,hy)],r+1)
    return p.finish()


def roach(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:
        for near in (False,True):
            for i,x in enumerate((-7,2,11)):
                st=s*(1 if (i+near)%2 else -1)
                y=-6 if near else -11
                p.line([(x,-19),(x+5,-13),(x+st*3+4,y)],INK,3)
                p.line([(x,-19),(x+5,-13),(x+st*3+4,y)],r+(2 if near else 1))
        p.poly([(-11,-24),(-4,-33),(6,-35),(15,-30),(19,-23),(16,-16),(6,-13),(-8,-16)],r)
        p.poly([(-7,-24),(-2,-30),(6,-32),(13,-28),(15,-22),(6,-18),(-5,-19)],r+2,None)
        p.line([(-3,-29),(4,-31),(10,-28)],r+4,2)
        p.line([(-5,-22),(6,-21),(15,-24)],r)
        p.plate(-12,-17,6,11,core.COAL)
        p.line([(-16,-23),(-14,-23)],core.GOLD)
        p.line([(-15,-25),(-19,-31),(-21,-34+s)],r+3)
        p.line([(-12,-27),(-13,-35),(-17,-39-s)],r+2)
        return p.finish()
    for sign in (-1,1):
        for i,y in enumerate((-30,-22,-13)):
            st=s*sign*(1 if i%2 else -1)
            p.line([(sign*7,y),(sign*15,y-3),(sign*(19+st),y+6)],INK,3)
            p.line([(sign*8,y),(sign*15,y-2),(sign*(19+st),y+5)],r+2)
    p.poly([(-6,-39),(4,-40),(11,-33),(12,-18),(7,-8),(0,-4),(-8,-11),(-12,-24),(-10,-34)],r)
    p.poly([(-5,-36),(3,-37),(8,-31),(8,-20),(3,-10),(-5,-14),(-8,-25)],r+2,None)
    p.line([(-5,-33),(-6,-24),(-3,-15)],r+4,2)
    p.line([(0,-36),(1,-22),(0,-8)],r)
    p.line([(3,-33),(6,-29),(5,-20)],r+3)
    hx,hy=(-8,-28) if p.side else (0,-10 if not p.back else -37)
    p.plate(hx,hy+3,6,10,core.COAL)
    for sign in (-1,1):
        p.line([(hx+sign*4,hy),(hx+sign*9,hy-6),(hx+sign*12,hy-9+s)],r+3)
        if not p.back:p.line([(hx+sign*3,hy+1),(hx+sign*4,hy+1)],core.GOLD)
    return p.finish()


def growth(facing,phase,mushroom):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:p.sx=.78
    for i,x in enumerate((-13,-4,6,14)):
        st=s*(1 if i%2 else -1)
        p.line([(x//2,-21),(x+st,-10),(x+st*2,-3-p.bob)],INK,5)
        p.line([(x//2,-21),(x+st,-10),(x+st*2,-3-p.bob)],r+2,3)
    if mushroom:
        p.poly([(-9,-19),(-7,-45),(6,-46),(10,-19),(7,-11),(-5,-12)],OCHRE)
        p.poly([(-5,-20),(-4,-42),(1,-42),(3,-21)],OCHRE+3,None)
        # Broad shelf cap and visible gills; no humanoid arms or head.
        p.poly([(-20,-44),(-17,-53),(-9,-61),(3,-64),(14,-56),(20,-44),(12,-39),(-11,-39)],core.COAL)
        p.poly([(-18,-46),(-14,-53),(-7,-59),(3,-61),(12,-54),(17,-46),(6,-47),(-6,-45)],core.RUST,None)
        p.poly([(-12,-51),(-5,-57),(3,-59),(9,-55),(1,-53),(-6,-49)],core.EMBER,None)
        p.line([(-9,-52),(-3,-56),(2,-56)],core.GOLD)
        for x in (-12,-5,3,11):p.line([(x,-43),(0,-40)],OCHRE+1)
        for x,y in [(-12,-29),(12,-20)]:
            p.poly([(x-7,y),(x-4,y-7),(x+2,y-9),(x+7,y),(x+1,y+3)],core.RUST)
            p.line([(x-3,y-5),(x+1,y-6)],core.EMBER,2)
        if not p.back:
            xx=-4 if p.side else 0
            p.line([(xx-4,-32),(xx-2,-32)],INK,2)
            if not p.side:p.line([(3,-32),(5,-32)],INK,2)
    else:
        p.line([(0,-12),(-3,-32),(3,-52),(0,-64)],INK,9)
        p.line([(0,-13),(-3,-32),(3,-52),(0,-63)],core.BARK1,7)
        p.line([(-2,-16),(-5,-33),(1,-52)],core.BARK3,2)
        for sign in (-1,1):
            p.line([(0,-39),(sign*11,-46),(sign*17,-62),(sign*14,-70)],INK,4)
            p.line([(0,-39),(sign*11,-46),(sign*17,-62),(sign*14,-70)],r+2,2)
            p.poly([(sign*8,-43),(sign*18,-49),(sign*18,-39),(sign*12,-36)],r)
            p.line([(sign*11,-40),(sign*16,-45)],r+3)
            p.line([(sign*15,-55),(sign*(19+s),-47),(sign*(18+s),-25),(sign*15,-20)],r+1,2)
            for x,y in [(sign*(19+s),-47),(sign*(18+s),-30)]:p.poly([(x,y),(x+sign*2,y-3),(x,y+4)],core.BARK3)
        if not p.back:
            xx=-2 if p.side else 1
            p.poly([(xx-4,-37),(xx+3,-37),(xx+2,-28),(xx-3,-30)],INK,None)
        else:p.line([(0,-44),(2,-37),(0,-29)],core.BARK0)
    return p.finish()


def tentacle(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.VELVET
    if p.side:p.sx=.75
    # A single heavy hook with a loop of empty space; roots curl separately below.
    for sign in (-1,1):
        p.line([(0,-10),(sign*10,-4),(sign*(18+s),-7),(sign*(19+s),-13)],INK,6)
        p.line([(0,-10),(sign*10,-4),(sign*(18+s),-7),(sign*(19+s),-13)],r+2,4)
    p.poly([(-9,-7),(-10,-23),(-7,-35),(-11,-47),(-9,-60),(0,-68),(10,-67),(16,-60),
            (15,-49),(8,-44),(3,-48),(9,-52),(9,-58),(4,-61),(-1,-59),(-2,-52),(3,-41),
            (7,-28),(9,-12),(5,-5)],r)
    p.poly([(-6,-12),(-6,-25),(-3,-36),(-7,-48),(-5,-59),(1,-64),(9,-63),(12,-59),
            (11,-51),(7,-48),(11,-56),(7,-61),(1,-60),(-3,-54),(0,-42),(4,-27),(5,-13)],r+2,None)
    p.line([(-4,-17),(-3,-27),(-1,-34),(-5,-47),(-4,-56),(1,-61)],r+4,2)
    if not p.back:
        for x,y in [(4,-14),(3,-22),(1,-30),(-2,-39),(-5,-48)]:
            p.poly([(x-2,y-2),(x+2,y-2),(x+2,y+1),(x,y+3),(x-2,y+1)],OCHRE)
            p.line([(x-1,y),(x+1,y)],OCHRE+3)
    else:p.line([(3,-18),(0,-32),(-5,-44)],r+1,2)
    if p.side:p.line([(-7,-14),(-8,-26),(-5,-35)],r+3)
    return p.finish()


def toad(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:
        for x,st in [(-8,s),(10,-s)]:
            p.line([(x,-17),(x+st*3,-4),(x+st*3-4,-2)],r+1,3)
        p.poly([(-16,-17),(-12,-29),(-4,-34),(6,-31),(14,-25),(17,-13),(11,-5),(-6,-8)],r)
        p.poly([(-11,-20),(-9,-27),(-3,-30),(6,-27),(9,-19),(4,-13),(-8,-14)],r+2,None)
        p.line([(-7,-27),(-2,-29),(4,-27)],r+4)
        p.poly([(6,-21),(13,-23),(19,-17),(17,-8),(11,-5),(5,-10)],r)
        p.line([(10,-19),(15,-17),(14,-10),(11,-8)],r+3,2)
        p.line([(11,-8),(15-s*2,-4),(20-s*2,-3)],r+2,2)
        p.plate(-10,-24,4,10,r)
        p.line([(-12,-30),(-10,-30)],core.GOLD,2)
        p.line([(-15,-21),(-8,-19),(-3,-20)],r)
        p.poly([(-17,-20),(-12,-21),(-9,-18),(-10,-13),(-15,-11),(-19,-15)],OCHRE)
        p.line([(-16,-18),(-13,-19),(-11,-17)],core.GOLD)
        p.line([(-15,-16),(-13,-16)],INK,2)
        p.line([(-7,-13),(-8+s*2,-4),(-13+s*2,-2)],r+2,3)
        return p.finish()
    for sign in (-1,1):
        st=s*sign
        p.poly([(sign*7,-21),(sign*16,-24),(sign*20,-15),(sign*17,-5),(sign*8,-7)],r)
        p.line([(sign*12,-20),(sign*17,-14),(sign*(14+st),-6)],r+2,3)
        p.line([(sign*(14+st),-6),(sign*(20+st),-4)],r+3,2)
        p.line([(sign*6,-18),(sign*(7-st),-3),(sign*(12-st),-2)],r+1,3)
    p.poly([(-13,-15),(-12,-26),(-7,-33),(6,-34),(13,-26),(14,-14),(7,-8),(-6,-8)],r)
    p.poly([(-10,-22),(-6,-30),(5,-30),(9,-22),(7,-14),(-5,-14)],r+2,None)
    p.line([(-5,-29),(3,-29)],r+4,2)
    hx=-3 if p.side else 0
    for sign in (-1,1):
        x=hx+sign*7
        p.plate(x,-25,4,9,r)
        if not p.back:p.line([(x-1,-31),(x+1,-31)],core.GOLD,2)
    if not p.back:
        p.line([(hx-8,-22),(hx,-20),(hx+8,-22)],r)
        # Square-holed cash coin held in the mouth, not a face on the back row.
        p.poly([(hx-3,-22),(hx+2,-23),(hx+5,-20),(hx+5,-16),(hx+1,-13),(hx-3,-15),(hx-5,-18)],OCHRE)
        p.line([(hx-2,-20),(hx+2,-21),(hx+3,-18)],core.GOLD)
        p.poly([(hx-1,-19),(hx+1,-19),(hx+1,-17),(hx-1,-17)],INK,None)
    else:
        p.line([(-5,-24),(0,-20),(5,-24)],r+1,2)
        p.line([(-4,-16),(4,-16)],r+3)
    return p.finish()


def leech(facing,phase):
    p=figure(facing,phase);r=GREEN
    # Suckers alternately anchor while the thick trunk contracts into a low arch.
    # Ground contacts stay on the same plane; no upright worm or dangling tail.
    if p.side:
        left=[-18,-16,-19][phase];right=[19,14,17][phase]
        top=[-16,-21,-17][phase];bottom=-4-p.bob
        p.poly([(left,bottom-2),(left-2,bottom-6),(left+2,top+3),(left+8,top),
                (right-8,top),(right-1,top+4),(right+2,bottom-4),(right,bottom),
                (right-5,bottom+1),(right-9,bottom-1),(left+7,bottom-1),(left+3,bottom+1)],r,r)
        p.poly([(left+2,top+5),(left+8,top+2),(right-9,top+2),(right-3,top+5),
                (right-3,bottom-3),(left+5,bottom-3)],r+1,None)
        p.line([(left+3,top+5),(left+8,top+3),(right-9,top+3),(right-4,top+5)],r+3,2)
        p.line([(left+4,bottom-3),(right-5,bottom-3)],r+2)
        for i in range(1,8):
            x=left+3+round(i*(right-left-7)/8)
            yy=top+2+(2 if i in (1,7) else 0)
            p.line([(x,yy),(x-1,yy+4),(x,bottom-2)],r)
            p.line([(x+1,yy+1),(x,yy+4)],r+2)
        # Low rear sucker and open anterior sucker face in the travel direction.
        p.poly([(right-2,bottom-6),(right+3,bottom-5),(right+3,bottom-1),(right,bottom+1),(right-4,bottom)],r+1,r)
        p.poly([(left-3,bottom-9),(left+1,bottom-10),(left+4,bottom-7),(left+4,bottom-3),
                (left+1,bottom),(left-3,bottom),(left-4,bottom-3),(left-4,bottom-6)],core.RUST)
        p.line([(left-2,bottom-8),(left,bottom-8),(left+2,bottom-5),(left,bottom-2)],core.FIRE,2)
        p.poly([(left-2,bottom-6),(left,bottom-7),(left+1,bottom-4),(left-1,bottom-2),(left-2,bottom-3)],INK,None)
    else:
        length=[28,23,27][phase];top=-length;bottom=-3-p.bob
        p.poly([(-3,top),(3,top),(7,top+4),(9,top+10),(8,bottom-5),(5,bottom),
                (-5,bottom),(-9,bottom-5),(-9,top+11),(-7,top+4)],r,r)
        p.poly([(-3,top+2),(3,top+2),(6,top+7),(6,bottom-5),(3,bottom-2),(-5,bottom-4),(-6,top+7)],r+1,None)
        p.line([(-3,top+4),(-5,top+10),(-4,bottom-6)],r+3,2)
        p.line([(3,top+4),(5,top+10),(4,bottom-6)],r+2)
        for i in range(1,7):
            y=top+3+round(i*(length-9)/7)
            w=6 if i==1 else 7
            p.line([(-w,y),(-3,y+2),(3,y+2),(w,y)],r)
            p.line([(-w+1,y+1),(-3,y+3),(3,y+3)],r+2)
        if p.back:
            p.poly([(-5,bottom-6),(5,bottom-6),(7,bottom-3),(4,bottom),(-4,bottom),(-7,bottom-3)],r+1,r)
            p.line([(-4,bottom-4),(0,bottom-2),(4,bottom-4)],r+3)
        else:
            p.poly([(-5,bottom-8),(4,bottom-8),(7,bottom-5),(7,bottom-2),(4,bottom+1),
                    (-4,bottom+1),(-7,bottom-2),(-7,bottom-5)],core.RUST)
            p.line([(-4,bottom-7),(3,bottom-7),(5,bottom-4)],core.FIRE,2)
            p.poly([(-3,bottom-5),(3,bottom-5),(4,bottom-3),(2,bottom-1),(-3,bottom-2),(-4,bottom-3)],INK,None)
    return p.finish()


def painter(cid,flying=False):
    beasts={'scorchfang':'dog','scrap-boar':'boar','ninefold-fox':'fox','jade-guardian-lion':'lion'}
    if cid in beasts:return lambda f,p:beast(f,p,beasts[cid])
    if cid in FLYERS:return lambda f,p:bird(f,p,cid=='bladefeather-crane',flying)
    if cid in ('spore-shambler','gallows-vine'):return lambda f,p:growth(f,p,cid=='spore-shambler')
    return {'glass-roach':roach,'ritual-tentacle':tentacle,'copper-cash-toad':toad,'paddy-leech':leech}[cid]


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH13 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH13.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        records=[('creatures',c)]
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            records.append(('sheets',dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)))
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch13.py`); native indexed pixel art.\n'
        for key,value in records:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    order=list(BATCH13)
    # Show both front and profile so the contact sheet cannot hide upright anatomy.
    contact=Image.new('RGB',(6*112,2*112),'#45484a')
    for i,cid in enumerate(order):
        for j,row in enumerate((0,1)):
            frame=reference(cid,row)
            contact.paste(frame,((i%6)*112+4+j*52,(i//6)*112),frame)
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST);d=ImageDraw.Draw(out)
        for i,cid in enumerate(order):d.text(((i%6)*112*scale+2,(i//6)*112*scale+97*scale),cid,fill='#eee8d2')
        name=f'contact-sheet-x{scale}.png';out.save(JOB/name);credits.append(name)
    atlas=Image.new('RGB',(4*240,4*404),'#45484a')
    for i,sid in enumerate(sheet_ids()):
        im=Image.open(ART/f'{sid}.png').convert('RGBA');plate=Image.new('RGBA',(240,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            for col,ref in enumerate(('gnoll',REFERENCES[i%4])):plate.alpha_composite(reference(ref,row),(144+col*48,row*100+4))
        atlas.paste(plate.convert('RGB'),((i%4)*240,(i//4)*404+4))
        for scale in (1,8):
            name=f'{sid}-all-frames-x{scale}.png';plate.resize((240*scale,400*scale),Image.Resampling.NEAREST).save(JOB/name);credits.append(name)
    name='native-review.png';atlas.save(JOB/name);credits.append(name)
    compact=Image.new('RGB',(7*52,3*84),'#45484a')
    redos=['scorchfang-walk','scrap-boar-walk','ash-vulture-walk','ash-vulture-fly',
           'ninefold-fox-walk','jade-guardian-lion-walk','paddy-leech-walk']
    for i,sid in enumerate(redos):
        sh=Image.open(ART/(sid+'.png')).convert('RGBA')
        for j,row in enumerate((0,1,3)):
            fr=sh.crop((48,row*96+12,96,(row+1)*96))
            compact.paste(fr,(i*52,j*84),fr)
    for scale in (1,4,8):
        name=f'redraw-review-x{scale}.png'
        compact.resize((compact.width*scale,compact.height*scale),Image.Resampling.NEAREST).save(JOB/name)
        credits.append(name)
    (JOB/'CREDITS.md').write_text('# Batch 13 redraw review images\n\nExisting references retain their original provenance.\n\n- `batch13-reviewed.png` — supplied reviewer image of the script-generated batch 13 sprites.\n'+''.join(f'- `{n}` — generated by script (`batch13.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    import sys
    redo={'scorchfang','scrap-boar','ash-vulture','ninefold-fox','jade-guardian-lion','paddy-leech'}
    for sid in sheet_ids():
        if '--redo-six' in sys.argv and sid.rsplit('-',1)[0] not in redo:continue
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    register();review()
    print('Wrote corrected sheets and all-12 review images:',JOB)

if __name__=='__main__':main()
