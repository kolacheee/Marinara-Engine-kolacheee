"""Batch 15: fauna profiles and nonhuman elemental shapes, drawn on the native grid.
Run with art-tools Python. SPRITE_JOB_DIR chooses the review directory. No git writes.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from inventory import ART
from batch6 import PALETTE, CERAMIC, OCHRE
from batch10 import reference
from batch13 import figure, paw

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites15'))
INK, GREEN, WATER, GOLD, STEEL = 1, 22, 34, 28, 40
BATCH15 = {
    'ashback': ['Ashback', 'Cinder Hulk'],
    'red-kite': ['Red Kite'],
    'territorial-swan': ['Territorial Swan'],
    'vane-glider': ['Vane Glider', 'Skimmer', 'Stormskimmer'],
    'dune-swallower': ['Dune Swallower'],
    'glow-hopper': ['Glow Hopper', 'Glow Matriarch'],
    'toxic-bloom': ['Toxic Bloom'],
    'reclaimer-bloom': ['Reclaimer Bloom', 'Overgrown City', 'Ivy Haunt', 'Greenwood Matron', 'Spring-Emperor Grove'],
    'live-wire': ['Live Wire', 'Blackout Storm'],
    'window-frost': ['Window Frost', "Winter's Widow"],
    'rooftop-gale': ['Rooftop Gale', 'Draught Haunt', 'Hurricane Widow', 'Heaven-Sweeping Wind', 'Vent Mote', 'Solar Wind Colossus'],
    'wishing-well-sprite': ['Wishing-Well Sprite', 'Wishing-Well Warden', 'Wishing-Well Sovereign'],
}
FLYERS = {'red-kite', 'territorial-swan', 'vane-glider'}
REFERENCES = dict(zip(BATCH15, ['brown-bear','stormwing','angry-goose','ash-vulture',
    'paddy-leech','hive-lancer','mire-gel','gallows-vine','thunder-spirit',
    'hoarfrost-spirit','galeborn-spirit','undertow-spirit']))


def bear(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.ASH0
    if p.side:
        for x,st in [(-6,-s),(14,s)]:paw(p,[(x,-22),(x-1,-12),(x+st*2,-5-p.bob)],r,4)
        # High shoulders, long barrel, low head, short rounded ears, plantigrade feet.
        p.poly([(-14,-27),(-10,-36),(-5,-39),(1,-37),(8,-34),(15,-32),(18,-26),
                (17,-14),(12,-9),(7,-10),(2,-12),(-4,-11),(-10,-16)],r+1)
        p.poly([(-9,-31),(-5,-35),(1,-33),(11,-30),(14,-24),(11,-18),(-5,-18),(-9,-24)],r+2,None)
        p.line([(-7,-34),(-3,-35),(1,-33)],r+3,2)
        for x,st in [(-9,s),(12,-s)]:
            paw(p,[(x,-23),(x-1,-14),(x+st*2,-4-p.bob)],r+2,6)
            for claw in (-2,0,2):p.line([(x+st*2+claw,-4-p.bob),(x+st*2+claw,-3-p.bob)],CERAMIC+3)
        p.poly([(-11,-30),(-15,-33),(-19,-31),(-20,-27),(-23,-25),(-23,-21),
                (-18,-19),(-12,-21),(-8,-26)],r+1)
        p.poly([(-14,-31),(-16,-34),(-15,-36),(-13,-36),(-11,-34)],r+2)
        p.poly([(-23,-25),(-19,-26),(-16,-24),(-17,-21),(-21,-21)],OCHRE+2)
        p.line([(-23,-24),(-22,-24)],INK,2)
        p.line([(-18,-29),(-17,-29)],core.GOLD)
        p.line([(-7,-27),(-5,-28),(-4,-25)],r+3)
        p.line([(1,-21),(3,-19),(5,-21)],r+1)
        p.poly([(2,-34),(7,-33),(9,-29),(6,-25),(2,-28)],core.COAL,None)
        p.line([(3,-31),(5,-29),(7,-30)],core.EMBER)
        p.poly([(11,-25),(16,-24),(15,-19),(11,-20)],core.COAL,None)
    else:
        for x in (-10,10):paw(p,[(x,-27),(x,-15),(x+s*(1 if x<0 else -1),-7-p.bob)],r,3)
        p.poly([(-6,-40),(5,-40),(12,-34),(14,-25),(12,-15),(6,-11),(-7,-11),(-13,-18),(-14,-28)],r+1)
        p.poly([(-7,-34),(4,-36),(9,-30),(8,-20),(1,-17),(-8,-21)],r+2,None)
        for x in (-6,6):paw(p,[(x,-22),(x,-13),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,6)
        for x in (-6,6):p.poly([(x-3,-31),(x-3,-37),(x,-39),(x+3,-37),(x+3,-31)],r+2)
        p.poly([(-7,-33),(7,-33),(10,-27),(8,-21),(3,-18),(-4,-18),(-9,-22),(-10,-27)],r+1)
        if p.back:
            p.line([(-5,-30),(0,-27),(5,-30)],r+3)
            p.plate(0,-13,2,4,r)
        else:
            p.poly([(-4,-25),(4,-25),(5,-21),(2,-18),(-3,-18),(-5,-21)],OCHRE+2)
            p.line([(-2,-23),(2,-23),(0,-21),(-2,-23)],INK)
            for x in (-6,5):p.line([(x,-28),(x+1,-28)],core.GOLD)
        p.line([(-10,-20),(-8,-23),(-9,-26)],core.EMBER)
    return p.finish()


def kite(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=OCHRE
    if p.side:
        # Forked tail and long pointed wings distinguish a kite from a vulture.
        p.poly([(4,-19),(18,-11),(21,-12),(17,-19),(20,-24),(13,-22),(5,-26)],r)
        for x,st in [(-3,s),(3,-s)]:
            p.line([(x,-14),(x+st,-7 if not flying else -12),(x+st-3,-5-p.bob if not flying else -10)],GOLD+2,2)
        p.poly([(-10,-28),(-3,-31),(6,-27),(10,-19),(5,-13),(-3,-13),(-9,-18)],r+1)
        y=[-48,-34,-17][phase] if flying else -28
        p.poly([(-5,-26),(1,y),(17,y-5),(20,y-2),(14,y+4),(9,-20),(3,-15)],r)
        p.poly([(-2,-26),(3,y+2),(14,y-2),(9,y+4),(5,-22)],r+2,None)
        p.line([(2,-23),(10,y+3),(17,y-1)],CERAMIC+2)
        p.poly([(-11,-25),(-14,-29),(-13,-35),(-9,-38),(-4,-36),(-3,-31),(-6,-27)],r+2)
        p.poly([(-13,-34),(-19,-32),(-19,-29),(-17,-31),(-12,-31)],GOLD+2)
        p.line([(-11,-34),(-10,-34)],INK)
    else:
        p.poly([(-5,-18),(-8,-5),(0,-9),(8,-5),(5,-18)],r+1)
        p.line([(-4,-15),(-5,-8)],r+3);p.line([(4,-15),(5,-8)],r+3)
        p.poly([(-4,-35),(4,-35),(8,-27),(6,-17),(0,-14),(-6,-17),(-8,-27)],r+1)
        for sign in (-1,1):
            if flying:
                y=[-45,-29,-14][phase]
                pts=[(sign*4,-30),(sign*12,y-4),(sign*21,y-2),(sign*20,y+3),(sign*15,y+8),(sign*5,-20)]
            else:pts=[(sign*5,-31),(sign*10,-27),(sign*10,-20),(sign*7,-10),(sign*4,-18)]
            p.poly(pts,r)
            p.line([pts[1],pts[2],pts[3]],r+3)
            p.line([(sign*3,-17),(sign*(4+s*sign),-7-p.bob if not flying else -13)],GOLD+2,2)
        p.poly([(-4,-37),(0,-40),(4,-37),(5,-31),(2,-28),(-3,-28),(-5,-31)],r+2)
        if not p.back:
            for x in (-3,3):p.line([(x,-34),(x,-33)],INK)
            p.poly([(-1,-32),(2,-32),(1,-27),(-1,-28)],GOLD+3)
        else:p.line([(-2,-36),(0,-37),(2,-36)],r+3)
    return p.finish()


def swan(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=CERAMIC
    if p.side:
        for x,st in [(-2,-s),(7,s)]:
            p.line([(x,-15),(x+st*2,-7 if not flying else -12)],STEEL,2)
            p.poly([(x+st*2,-8 if not flying else -13),(x+st*2-4,-4-p.bob if not flying else -10),(x+st*2+2,-4-p.bob if not flying else -10)],STEEL)
        p.poly([(-13,-23),(-7,-28),(7,-27),(19,-31),(16,-21),(11,-14),(2,-11),(-8,-14)],r+2)
        # An S neck, with clear negative space between throat and breast.
        neck=[(-10,-20),(-17,-29),(-16,-37),(-11,-43),(-12,-48),(-17,-50)]
        p.line(neck,INK,7);p.line(neck,r+3,5);p.line([(x-1,y) for x,y in neck[1:]],r+4)
        p.poly([(-20,-52),(-15,-53),(-12,-50),(-14,-46),(-19,-47),(-21,-49)],r+3)
        p.poly([(-20,-50),(-23,-48),(-23,-46),(-19,-47)],core.FIRE)
        p.line([(-20,-50),(-20,-48)],INK);p.line([(-18,-50),(-18,-50)],INK)
        y=[-50,-32,-16][phase] if flying else -32
        p.poly([(-5,-23),(1,y),(9,y-3),(16,y-2),(12,y+4),(9,-17),(1,-15)],r+1)
        p.poly([(-3,-23),(2,y+2),(10,y),(11,y+3),(6,-19)],r+3,None)
        p.line([(0,-22),(5,y+4),(9,y+2)],r+4)
    else:
        for sign in (-1,1):
            x=sign*5+s*sign
            p.line([(sign*5,-16),(x,-5-p.bob if not flying else -12)],STEEL,2)
            p.line([(x-2,-4-p.bob if not flying else -11),(x+2,-4-p.bob if not flying else -11)],STEEL,2)
        p.poly([(-6,-32),(6,-32),(12,-24),(13,-17),(7,-11),(-7,-11),(-13,-17),(-12,-24)],r+2)
        for sign in (-1,1):
            y=[-43,-28,-14][phase] if flying else -33
            w=21 if flying else 14
            p.poly([(sign*5,-27),(sign*(w-3),y-3),(sign*w,y),(sign*(w-1),y+6),(sign*8,-15)],r+3)
            p.line([(sign*9,-23),(sign*(w-2),y+3)],r+1)
        path=[(0,-24),(-3,-32),(-3,-39),(2,-44),(2,-50),(0,-52)]
        p.line(path,INK,6);p.line(path,r+3,4)
        p.poly([(-3,-55),(2,-56),(5,-53),(4,-48),(-2,-47),(-4,-50)],r+3)
        if not p.back:
            p.poly([(-1,-51),(2,-51),(2,-47),(0,-45),(-2,-48)],core.FIRE)
            for x in (-3,3):p.line([(x,-52),(x,-52)],INK)
        else:p.line([(-2,-53),(1,-54),(3,-52)],r+4)
    return p.finish()


def glider(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:
        # Long spear bill and membrane supported by one elongated wing finger.
        p.line([(10,-19),(18,-21),(21,-26)],GOLD+2,2)
        for x,st in [(-3,s),(7,-s)]:paw(p,[(x,-18),(x+3,-10),(x+st*2,-4-p.bob if not flying else -11)],r,1)
        p.poly([(-10,-26),(-3,-29),(7,-24),(12,-18),(6,-13),(-4,-16)],r+1)
        y=[-49,-35,-16][phase] if flying else -37
        p.poly([(-5,-24),(1,y),(20,y-5),(14,y+5),(11,-13),(4,-18)],r+1)
        p.poly([(-3,-24),(3,y+2),(17,y-2),(10,-19),(5,-21)],r+3,None)
        p.line([(-5,-24),(1,y),(20,y-5)],GOLD+2,2)
        p.line([(1,y),(10,-18)],r)
        p.poly([(-10,-23),(-13,-31),(-10,-37),(-4,-35),(0,-29),(-5,-26)],r+2)
        p.poly([(-11,-35),(-22,-32),(-13,-29),(-8,-30)],GOLD+2)
        p.poly([(-6,-35),(2,-43),(0,-35),(-3,-32)],r+3)
        p.line([(-10,-33),(-9,-33)],INK)
    else:
        p.line([(0,-20),(s*2,-8),(s*2+3,-4)],GOLD+2,2)
        for sign in (-1,1):
            y=[-45,-30,-14][phase] if flying else -38;w=21 if flying else 17
            p.poly([(sign*3,-29),(sign*10,y-5),(sign*w,y-2),(sign*(w-3),y+5),(sign*11,-16),(sign*4,-21)],r+1)
            p.line([(sign*3,-29),(sign*10,y-5),(sign*w,y-2)],GOLD+2,2)
            p.line([(sign*10,y-3),(sign*11,-18)],r+3)
            paw(p,[(sign*4,-20),(sign*6,-13),(sign*(6+s*sign),-7-p.bob if not flying else -12)],r+2,1)
        p.poly([(-3,-33),(3,-33),(5,-24),(3,-15),(0,-11),(-4,-18)],r+2)
        p.poly([(-3,-37),(0,-46),(3,-37),(5,-33),(2,-27),(-3,-27),(-5,-32)],r+2)
        if not p.back:
            p.poly([(-2,-32),(2,-32),(0,-21)],GOLD+2)
            for x in (-3,3):p.line([(x,-34),(x,-33)],INK)
        else:p.line([(0,-42),(0,-30)],r+4)
    return p.finish()


def worm(facing,phase):
    p=figure(facing,phase);s=p.step;r=OCHRE
    if p.side:
        # Thick annelid body, not a snake: blunt circular mouth and annular ridges.
        pts=[(-14,-22),(-7,-21),(0,-14+s),(8,-11),(12,-11-s),(16,-13)]
        p.line(pts,INK,14);p.line(pts,r+1,12)
        p.poly([(14,-19),(18,-18),(21,-15),(21,-12),(18,-8),(14,-8)],r+1)
        p.line([(x,y-3) for x,y in pts],r+3,3)
        for x,y in pts[1:-1]:p.line([(x-2,y-5),(x-3,y),(x,y+5)],r)
        p.poly([(-19,-31),(-13,-32),(-9,-27),(-9,-17),(-13,-13),(-19,-15),(-22,-21),(-22,-27)],r+2)
        p.poly([(-19,-28),(-16,-29),(-13,-25),(-13,-19),(-17,-17),(-20,-21)],core.COAL)
        for x,y in [(-18,-28),(-14,-24),(-15,-19),(-20,-23)]:p.line([(x,y),(x+1,y+2)],CERAMIC+3)
    else:
        path=[(0,-39),(5+s,-32),(-2+s,-25),(0,-16)]
        p.line(path,INK,16);p.line(path,r+1,14);p.line([(x-3,y) for x,y in path],r+3,3)
        for y in (-35,-29,-23):p.line([(-5,y),(-1,y+2),(6,y)],r)
        if p.back:
            p.poly([(-6,-21),(6,-21),(10,-14),(7,-7),(2+s*2,-3),(-4,-6),(-8,-12)],r+1)
            for y in (-17,-12,-8):p.line([(-5,y),(0,y+2),(5,y)],r+3)
        else:
            p.poly([(-6,-26),(6,-26),(11,-21),(12,-13),(8,-7),(0,-4),(-8,-7),(-12,-13),(-11,-21)],r+2)
            p.poly([(-5,-22),(5,-22),(8,-17),(7,-12),(2,-9),(-4,-10),(-8,-15)],core.COAL)
            for x,y in [(-5,-21),(3,-21),(7,-16),(3,-10),(-5,-12),(-8,-17)]:
                p.poly([(x,y),(x+2,y+1),(x+1,y+3)],CERAMIC+3,None)
            p.line([(-3,-16+s),(3,-15-s)],core.RUST,2)
    return p.finish()


def hopper(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:
        for near in (False,True):
            if near:
                p.poly([(-12,-23),(-6,-28),(4,-26),(17,-20),(20,-17),(11,-15),(-5,-17)],r+1)
                p.poly([(-3,-25),(6,-23),(17,-18),(4,-19)],GOLD+2)
                p.line([(0,-23),(8,-21),(13,-19)],GOLD+4)
            for x,st in [(-9,s),(-2,-s)]:paw(p,[(x,-19),(x-2,-10),(x+st*2,-4-p.bob if near else -7-p.bob)],r+int(near),1)
            # Long jumping femur and narrow folded tibia, with open triangular space.
            dx=0 if near else 3;st=s if near else -s
            p.line([(4+dx,-19),(13+dx,-30),(17+dx,-25)],INK,5)
            p.line([(4+dx,-19),(13+dx,-30),(17+dx,-25)],r+2,3)
            p.line([(17+dx,-25),(8+st*2,-7),(14+st*2,-4-p.bob)],r+3,2)
        p.poly([(-14,-30),(-9,-30),(-6,-24),(-8,-18),(-14,-19),(-17,-24)],r+2)
        p.line([(-14,-27),(-13,-26)],GOLD+4,2)
        p.line([(-14,-30),(-19,-36),(-21,-41)],r+3)
        p.line([(-10,-30),(-12,-38),(-16,-43)],r+3)
    else:
        for sign in (-1,1):
            for y,st in [(-18,s),(-12,-s)]:p.line([(sign*4,y),(sign*10,y+4),(sign*(12+st*sign),-4-p.bob)],r+2)
            p.line([(sign*4,-19),(sign*13,-33),(sign*17,-29)],INK,5)
            p.line([(sign*4,-19),(sign*13,-33),(sign*17,-29)],r+2,3)
            p.line([(sign*17,-29),(sign*(10+s*sign),-6),(sign*(15+s*sign),-3-p.bob)],r+3,2)
        p.poly([(-4,-31),(4,-31),(6,-21),(4,-11),(0,-5),(-4,-11),(-6,-21)],r+1)
        p.line([(-2,-26),(-1,-12)],GOLD+3,2);p.line([(2,-26),(1,-12)],GOLD+2)
        p.poly([(-4,-35),(4,-35),(6,-30),(4,-25),(-4,-25),(-6,-30)],r+2)
        for sign in (-1,1):
            p.line([(sign*3,-35),(sign*5,-42),(sign*10,-46)],r+3)
            if not p.back:p.line([(sign*4,-32),(sign*4,-30)],GOLD+4,2)
        if p.back:p.line([(-3,-32),(3,-32)],r+4)
    return p.finish()


def toxic(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:p.sx=.87
    # Coalescing liquid lobes around an acidic foam core. No flower stem or leaves.
    p.poly([(-20,-7),(-20,-11),(-16,-14+s),(-13,-13),(-13,-22),(-9,-28),(-4,-28),
            (-2,-36),(3,-39),(8,-36),(10,-27),(15,-23),(16,-14),(21,-11-s),
            (20,-5),(13,-3),(7,-6),(0,-3),(-8,-5),(-13,-3)],r+1)
    p.poly([(-12,-13),(-10,-22),(-6,-24),(-3,-22),(1,-31),(5,-33),(7,-24),
            (12,-21),(13,-13),(9,-8),(0,-9),(-8,-7)],r+2,None)
    p.line([(-10,-21),(-8,-24),(-6,-24)],r+4,2)
    p.line([(0,-32),(3,-35),(5,-34)],r+4,2)
    p.line([(-17,-9+s),(-12,-8+s)],r+3,2)
    p.line([(11,-8-s),(16,-9-s)],r+4,2)
    for x,y in [(-5,-17),(5,-24),(7,-13)]:
        p.poly([(x-2,y-2),(x+1,y-3),(x+3,y),(x+1,y+3),(x-2,y+2)],WATER+1)
        p.line([(x-1,y-1),(x+1,y-1)],WATER+3)
    # The back has bubbles rather than the forward acidic opening.
    if not p.back:
        p.poly([(-4,-13),(0,-15),(4,-12),(2,-8),(-3,-9)],GREEN)
    else:p.line([(-2,-29),(2,-27),(4,-29)],r+3)
    return p.finish()


def plant(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:p.sx=.78
    for x,st in [(-13,s),(-4,-s),(5,s),(13,-s)]:
        p.line([(x//2,-22),(x,-12),(x+st*3,-5-p.bob),(x+st*3+3,-3-p.bob)],INK,4)
        p.line([(x//2,-22),(x,-12),(x+st*3,-5-p.bob),(x+st*3+3,-3-p.bob)],core.BARK2,2)
    p.poly([(-7,-30),(0,-35),(7,-29),(9,-19),(4,-12),(-5,-14),(-9,-22)],core.BARK1)
    p.line([(-3,-29),(-5,-21),(-2,-15)],core.BARK3,2)
    for x,y,sign in [(-3,-29,-1),(3,-33,1),(0,-41,-1),(1,-43,1)]:
        p.line([(x,-20),(x,y)],r,3)
        p.poly([(x,y),(x+sign*15,y-10),(x+sign*18,y-7),(x+sign*12,y),(x+sign*6,y+3)],r+1)
        p.line([(x+sign*2,y),(x+sign*14,y-7)],r+3)
    # Asymmetric open flower with a seed head, distinct from a mouth-shaped snap pod.
    for dx,dy in [(-8,-48),(8,-47),(-6,-57),(6,-57),(0,-61)]:
        p.poly([(0,-47),(dx-4,dy+2),(dx-3,dy-4),(dx+2,dy-5),(dx+5,dy),(3,-45)],OCHRE+1)
        p.line([(dx-2,dy-2),(dx+1,dy-3)],OCHRE+3)
    p.plate(0,-44,6,10,GOLD if not p.back else GREEN)
    if not p.back:
        for x,y in [(-2,-50),(2,-48),(-1,-46)]:p.line([(x,y),(x+1,y)],GOLD+4)
    return p.finish()


def wire(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    if p.side:p.sx=.72
    # A floating knot of severed cables and ceramic insulators, without a human torso.
    for sign in (-1,1):
        pts=[(sign*4,-23),(sign*14,-18),(sign*(17+s*sign),-9),(sign*10,-5),(sign*7,-9)]
        p.line(pts,INK,4);p.line(pts,r+1,2)
        pts=[(sign*5,-30),(sign*14,-38),(sign*16,-49),(sign*11,-53)]
        p.line(pts,INK,4);p.line(pts,r+2,2)
        p.line([(sign*10,-53),(sign*11,-57)],GOLD+3,2)
        p.line([(sign*12,-40),(sign*15,-41)],CERAMIC+3,3)
    p.poly([(-6,-34),(2,-38),(8,-33),(10,-25),(6,-18),(-4,-16),(-9,-23)],r)
    p.line([(-5,-31),(1,-34),(6,-30),(5,-23),(-1,-20),(-5,-25),(-2,-29),(2,-27)],r+3,2)
    if p.back:p.line([(-4,-32),(5,-23)],r+1,3)
    else:
        p.line([(-3,-29),(0,-31),(3,-28),(1,-24),(-2,-25)],WATER+4,2)
    arc=[(-11,-52),(-5+s,-47),(-8+s,-42),(3+s,-45),(0+s,-39),(11,-53)]
    p.line(arc,WATER+2,3);p.line(arc,GOLD+4)
    p.line([(-9,-9),(-3+s,-6),(2-s,-10),(9,-7)],WATER+3)
    return p.finish()


def frost(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.62
    # Six dendritic ice branches; the translucent material uses solid palette bands.
    for dx,dy in [(0,-27),(18,-14),(18,12),(0,24),(-18,12),(-18,-14)]:
        x,y=dx,-34+dy
        p.line([(0,-34),(x,y)],INK,5);p.line([(0,-34),(x,y)],r+2,3)
        p.line([(-1,-34),(x-1,y)],r+4)
        ax,ay=round(dx*.65),-34+round(dy*.65)
        if dx:
            sign=1 if dx>0 else -1
            p.line([(ax-sign*6,ay-7),(ax,ay),(ax+sign*1,ay+8)],r+3,2)
        else:
            sign=1 if dy>0 else -1
            p.line([(-6,ay-sign*4),(0,ay),(6,ay-sign*4)],r+3,2)
    p.poly([(0,-44),(7,-38),(7,-30),(0,-24),(-7,-30),(-7,-38)],r+1)
    p.poly([(0,-42),(5,-37),(5,-31),(0,-27)],r+3,None)
    p.line([(0,-42),(0,-27)],r+4)
    if p.back:p.line([(-4,-36),(3,-31)],r+2)
    else:p.line([(-4,-34),(0,-37),(3,-34),(0,-31),(-4,-34)],r+4)
    for x,y in [(-12,-10+s),(8,-5-s)]:
        p.poly([(x,y-4),(x+2,y),(x,y+3),(x-2,y)],r+3)
    return p.finish()


def gale(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    p.sx=.83 if p.side else .92
    # Conical funnel built as overlapping continuous curls, with open air between.
    for i,(y,w) in enumerate([(-47,20),(-36,16),(-25,12),(-15,8),(-7,4)]):
        x=s*(1 if i%2 else -1)+(2 if p.back else -2)
        p.poly([(x-w,y),(x-w+3,y-4),(x+w-3,y-4),(x+w,y),(x+w-1,y+4),
                (x+3,y+8),(x-w+4,y+6),(x-w+2,y+3),(x+3,y+4),(x+w-3,y+1),(x+w-5,y-1),(x-w+5,y-1)],r+1)
        p.line([(x-w+3,y),(x-w+6,y-2),(x+w-5,y-2)],r+3)
        p.line([(x-w+5,y+5),(x+2,y+6),(x+w-2,y+2)],r+2)
    # A few carried leaves follow the curl instead of a face.
    for x,y in [(-12+s,-33),(13-s,-22),(-4+s,-6)]:
        p.poly([(x-2,y),(x+2,y-2),(x+3,y+1),(x,y+2)],OCHRE+2)
    return p.finish()


def well(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.8
    p.poly([(-17,-7),(-13,-12),(-5,-14),(7,-13),(17,-8),(17,-4),(8,-2),(-10,-3)],r+1)
    p.line([(-13,-6),(-5,-4),(6,-4),(12,-6)],r+3)
    # Water curls around a hoard of coins; no humanoid face or anatomy.
    path=[(-9,-7),(-7+s,-17),(4,-23),(10,-31),(9,-39),(4,-44),(-2,-43),(-5,-38),(-3,-34)]
    p.line(path,INK,9);p.line(path,r+1,7);p.line([(x-1,y-1) for x,y in path],r+3,2)
    path=[(8,-7),(10-s,-15),(2,-20),(-9,-25),(-13,-32),(-10,-39)]
    p.line(path,INK,6);p.line(path,r+2,4);p.line([(x-1,y) for x,y in path],r+4)
    for x,y in [(-7,-7),(0,-6),(7,-7),(-1+s,-27)]:
        p.poly([(x-3,y-3),(x,y-5),(x+3,y-3),(x+3,y),(x,y+2),(x-3,y)],GOLD+2)
        p.line([(x-1,y-3),(x+1,y-3),(x+1,y)],GOLD+4)
        if not p.back:p.line([(x,y-2),(x,y)],GOLD)
    p.line([(-8,-39-s),(-8,-43-s)],r+4,2)
    return p.finish()


def painter(cid,flying=False):
    if cid in FLYERS:return lambda f,p:{'red-kite':kite,'territorial-swan':swan,'vane-glider':glider}[cid](f,p,flying)
    return dict(zip(BATCH15,[bear,kite,swan,glider,worm,hopper,toxic,plant,wire,frost,gale,well]))[cid]


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH15 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH15.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        records=[('creatures',c)]
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            records.append(('sheets',dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)))
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch15.py`); native indexed pixel art.\n'
        for key,value in records:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    contact=Image.new('RGB',(6*112,2*112),'#45484a')
    for i,cid in enumerate(BATCH15):
        for j,row in enumerate((0,1)):
            fr=reference(cid,row);contact.paste(fr,((i%6)*112+4+j*52,(i//6)*112),fr)
    labels=ImageDraw.Draw(contact)
    for i,cid in enumerate(BATCH15):labels.text(((i%6)*112+2,(i//6)*112+97),cid,fill='#eee8d2')
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST)
        name=f'contact-sheet-x{scale}.png';out.save(JOB/name);credits.append(name)
    atlas=Image.new('RGB',(4*240,4*404),'#45484a')
    for i,sid in enumerate(sheet_ids()):
        im=Image.open(ART/f'{sid}.png').convert('RGBA');plate=Image.new('RGBA',(240,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            for col,ref in enumerate(('gnoll',REFERENCES[sid.rsplit('-',1)[0]])):
                plate.alpha_composite(reference(ref,row),(144+col*48,row*100+4))
        atlas.paste(plate.convert('RGB'),((i%4)*240,(i//4)*404+4))
        for scale in (1,8):
            name=f'{sid}-all-frames-x{scale}.png';plate.resize((240*scale,400*scale),Image.Resampling.NEAREST).save(JOB/name);credits.append(name)
    name='native-review.png';atlas.save(JOB/name);credits.append(name)
    (JOB/'CREDITS.md').write_text('# Batch 15 review images\n\nExisting references retain their original provenance.\n\n'+''.join(f'- `{n}` — generated by script (`batch15.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    register();review()
    print('Wrote 15 sheets and review images:',JOB)

if __name__=='__main__':main()
