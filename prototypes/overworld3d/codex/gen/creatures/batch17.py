"""Batch 17: reusable nonhuman silhouettes; integer-authored indexed pixels.
Run with art-tools Python. SPRITE_JOB_DIR selects the review output directory.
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

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites17'))
INK, STEEL, GREEN, WATER, GOLD = 1, 40, 22, 34, 28
BATCH17 = {
    'carrion-crawler': ['Carrion Crawler', 'Carrion Thing'],
    'veiled-haunt': ['Veiled Haunt', 'Vengeful Bride', 'Drowned Bride'],
    'bonfire-heart': ['Bonfire Heart', 'Bonfire Saint'],
    'faultline-core': ['Faultline Core', 'Fault-Line Saint'],
    'sparring-dummy': ['Sparring Dummy', 'Wooden Sparring Man'],
    'bronze-idol': ['Bronze Idol', 'Bronze Arhat'],
    'leashless-hunter': ['Leashless Hunter'],
    'thorn-beast': ['Thorn Beast'],
    'cloud-ram': ['Cloud Ram', 'Cloud Beast'],
    'jade-phoenix': ['Jade Phoenix'],
    'rubble-giant': ['Rubble Giant', 'Hill Sleeper', 'Ruin Colossus'],
    'mountain-yaksha': ['Mountain Yaksha', 'Heaven-Shaking Yaksha', 'Bronze-Skin Brute'],
}
FLYERS = {'jade-phoenix'}
REFERENCES = dict(zip(BATCH17, ['vent-larva','weeping-shade','blaze-spirit','bedrock-spirit',
    'clay-warder','bronze-warder','chromejaw','bramble-ox','goat','bladefeather-crane','ridge-hulk','ogre']))


def crawler(facing, phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:
        # Low segmented larva, eight short legs and a ring of feeding feelers.
        for x in (-10,-3,4,11):paw(p,[(x,-13),(x+2,-8),(x-s*2,-5-p.bob)],r,1)
        p.poly([(-16,-16),(-10,-23),(1,-24),(12,-21),(18,-15),(19,-10),(12,-7),(-2,-8),(-12,-10)],r+1)
        p.poly([(-10,-18),(-6,-21),(4,-21),(12,-18),(15,-14),(8,-12),(-6,-13)],r+2,None)
        for x in (-7,0,7,13):p.line([(x,-20),(x+2,-16),(x+1,-10)],r)
        for i,x in enumerate((-11,-4,3,10)):
            st=s*(1 if i%2 else -1);paw(p,[(x,-13),(x+3,-8),(x+st*2,-3-p.bob)],r+3,1)
        p.poly([(-18,-22),(-12,-22),(-9,-18),(-11,-11),(-18,-10),(-21,-15)],r+2)
        p.poly([(-20,-18),(-17,-19),(-14,-16),(-16,-12),(-20,-13)],core.COAL)
        for y,dy in [(-19,-6),(-16,0),(-12,6)]:
            p.line([(-18,y),(-22,y+dy//2),(-21+s,y+dy)],core.RUST,2)
        p.line([(-16,-21),(-14,-21)],GOLD+4)
    else:
        for i,y in enumerate((-31,-24,-17,-10)):
            st=s*(1 if i%2 else -1)
            for sign in (-1,1):paw(p,[(sign*6,y),(sign*12,y+3),(sign*(13+st),y+6-p.bob)],r+1,1)
        p.poly([(-4,-40),(4,-40),(8,-33),(9,-18),(7,-9),(0,-6),(-7,-9),(-9,-18),(-8,-33)],r+1)
        p.poly([(-3,-36),(2,-36),(5,-29),(5,-14),(0,-10),(-4,-15)],r+3,None)
        for y in (-31,-24,-17):p.line([(-7,y),(0,y+2),(7,y)],r)
        if not p.back:
            p.poly([(-7,-17),(7,-17),(9,-10),(6,-5),(-6,-5),(-9,-10)],r+2)
            p.poly([(-4,-13),(4,-13),(5,-9),(0,-6),(-5,-9)],core.COAL)
            for sign in (-1,1):
                p.line([(sign*4,-13),(sign*10,-17),(sign*(13+s),-14)],core.RUST,2)
                p.line([(sign*5,-8),(sign*10,-5),(sign*(11-s),-2)],core.RUST,2)
                p.line([(sign*5,-16),(sign*5,-16)],GOLD+4)
        else:p.line([(-4,-36),(0,-38),(4,-36)],r+4)
    return p.finish()


def veil(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.65
    # Empty floating funeral veil: a hollow opening, no human body or limbs.
    p.poly([(-3,-51),(5,-50),(11,-44),(13,-30),(16+s,-14),(20,-5),(10,-8),
            (6,-3),(1+s,-8),(-6,-4),(-10,-9),(-18,-6),(-14+s,-19),(-12,-37),(-9,-47)],r+1)
    p.poly([(-7,-43),(-3,-47),(3,-46),(8,-39),(7,-29),(3,-25),(-4,-27),(-8,-34)],INK)
    p.line([(-9,-40),(-6,-47),(0,-49),(6,-46),(10,-38)],r+4,2)
    for x in (-9,-3,5,11):p.line([(x,-28),(x+s,-16),(x+2,-9)],r+3,2)
    if p.back:
        p.poly([(-6,-44),(2,-46),(8,-40),(7,-28),(0,-24),(-6,-29)],r+2)
        p.line([(-3,-42),(-1,-30),(1,-24)],r+4)
    else:
        # The empty veil reads as an apparition without a face on any view.
        p.line([(-6,-33),(-4,-29)],r+2)
    p.line([(-16,-5),(s*2,-2),(16,-5)],r)
    return p.finish()


def fireheart(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.RUST
    if p.side:p.sx=.7
    for x,h,st in [(-11,25,-s),(0,43,s),(11,31,-s)]:
        core.flame(p,x,-15,6,h,st*3)
    # Coal cradle and exposed ember core; separate tongues leave a flame silhouette.
    p.poly([(-14,-17),(-7,-23),(7,-22),(15,-16),(12,-7),(4,-3),(-7,-4),(-14,-10)],core.COAL)
    p.poly([(-8,-18),(-3,-22),(5,-20),(9,-14),(5,-8),(-3,-6),(-9,-12)],r+1)
    p.poly([(-3,-18),(2,-20),(6,-14),(2,-9),(-4,-11)],core.GOLD,None)
    if not p.back:p.poly([(0,-17),(3,-14),(0,-11),(-2,-14)],core.GLOW,None)
    else:p.line([(-8,-15),(-2,-11),(5,-13)],core.COAL,2)
    for sign in (-1,1):p.poly([(sign*10,-10),(sign*18,-8+s),(sign*20,-4),(sign*12,-3)],core.COAL)
    return p.finish()


def faultcore(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    if p.side:p.sx=.75
    # Floating fractured stone, deliberately not a person made of rocks.
    for x,y,st in [(-13,-32,s),(12,-30,-s),(-11,-12,-s),(11,-10,s)]:
        p.poly([(x-5,y+st),(x-2,y-8+st),(x+4,y-6+st),(x+5,y+st),(x,y+4+st)],r+1)
        p.line([(x-3,y-4+st),(x,y-6+st),(x+3,y-4+st)],r+3)
    p.poly([(0,-48),(8,-39),(7,-24),(1,-17),(-7,-24),(-9,-38)],GOLD+1)
    p.poly([(0,-44),(4,-37),(2,-24),(-2,-23),(-4,-36)],GOLD+4,None)
    if p.back:p.line([(0,-44),(0,-23)],r+1,3)
    for sign in (-1,1):
        p.line([(sign*5,-29),(sign*9,-23-s),(sign*7,-17)],GOLD+3)
        p.poly([(sign*4,-10),(sign*(8+s),-6),(sign*5,-2),(sign*2,-6)],r+2)
    return p.finish()


def dummy(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.BARK0
    # A wooden training post, pegs and a sled base. No human head or clothing.
    if p.side:
        p.poly([(-11,-5),(10,-5),(13,-2),(-14,-2)],r+1)
        p.poly([(-4,-48),(4,-48),(5,-8),(-4,-8)],r+1)
        p.line([(-2,-45),(-1,-12)],r+3,2)
        for y,st in [(-37,s),(-25,-s)]:
            p.line([(0,y),(-13,y+st*3),(-16,y+4+st*3)],INK,5)
            p.line([(0,y),(-13,y+st*3),(-16,y+4+st*3)],r+2,3)
        p.line([(0,-16),(-11,-9),(-12+s,-3)],r+2,3)
        p.line([(0,-46),(5,-42)],r)
    else:
        for sign in (-1,1):p.poly([(0,-8),(sign*14,-6+s),(sign*16,-2),(sign*3,-2)],r+1)
        p.poly([(-5,-49),(4,-49),(6,-43),(5,-9),(-5,-9),(-6,-43)],r+1)
        p.line([(-3,-44),(-3,-12)],r+3,2)
        for sign in (-1,1):
            st=s*sign;p.line([(0,-35),(sign*12,-35+st*3),(sign*16,-30+st*3)],INK,5)
            p.line([(0,-35),(sign*12,-35+st*3),(sign*16,-30+st*3)],r+2,3)
        if not p.back:
            p.poly([(-4,-29),(4,-29),(4,-21),(-4,-21)],core.RUST)
            p.line([(0,-27),(0,-23)],core.GOLD)
        else:p.line([(2,-42),(2,-12)],r)
        p.line([(0,-16),(s*3,-9),(s*3,-4)],r+2,3)
    return p.finish()


def idol(facing,phase):
    p=figure(facing,phase);s=p.step;r=GOLD
    if p.side:
        # Bell housing in profile: projecting sensor hood and one near pincer.
        paw(p,[(5,-14),(10,-9),(11-s,-5-p.bob)],r,3)
        p.poly([(-6,-41),(4,-43),(9,-35),(10,-18),(13,-13),(10,-10),(-10,-10),(-12,-14),(-8,-20),(-9,-34)],r+1)
        p.poly([(-6,-36),(3,-38),(6,-32),(6,-18),(-7,-18)],r+2,None)
        p.line([(-8,-16),(10,-16)],r+4)
        p.poly([(-8,-35),(-14,-33),(-14,-26),(-6,-25),(-4,-30)],r+2)
        p.line([(-13,-31),(-13,-28)],GREEN+4)
        p.poly([(-2,-43),(0,-48),(3,-44),(3,-40)],r+3)
        p.line([(2,-29),(-5,-23),(-10-s,-17)],INK,5)
        p.line([(2,-29),(-5,-23),(-10-s,-17)],r+2,3)
        p.line([(-10-s,-17),(-15,-17),(-14,-21)],r+4,2)
        paw(p,[(2,-14),(3,-9),(3+s,-3-p.bob)],r+2,3)
        return p.finish()
    # Bronze bell-like guardian with articulated pincers and a riveted dome.
    for sign in (-1,1):
        paw(p,[(sign*5,-12),(sign*12,-9),(sign*(13+s*sign),-3-p.bob)],r+1,3)
        p.line([(sign*8,-29),(sign*16,-25),(sign*(18+s),-17)],INK,5)
        p.line([(sign*8,-29),(sign*16,-25),(sign*(18+s),-17)],r+2,3)
        p.line([(sign*(18+s),-17),(sign*14,-14),(sign*12,-18)],r+4,2)
    p.poly([(-5,-43),(5,-43),(10,-37),(12,-19),(15,-14),(13,-10),(-13,-10),(-15,-14),(-12,-19),(-10,-37)],r+1)
    p.poly([(-6,-36),(4,-38),(8,-32),(8,-17),(-8,-17)],r+2,None)
    p.line([(-8,-35),(-7,-25)],r+4,2)
    p.line([(-12,-16),(12,-16)],r+4)
    p.poly([(-3,-45),(0,-49),(3,-45),(3,-41),(-3,-41)],r+2)
    for x in (-8,8):p.line([(x,-20),(x,-20)],r+5)
    if p.back:
        p.line([(0,-38),(0,-20)],r)
        for y in (-33,-27):p.line([(-3,y),(3,y)],r)
    else:
        p.poly([(-5,-32),(5,-32),(5,-26),(-5,-26)],INK)
        p.line([(-3,-29),(3,-29)],GREEN+4,2)
    return p.finish()


def quadruped(facing,phase,kind):
    p=figure(facing,phase);s=p.step
    ram=kind=='cloud';thorn=kind=='thorn';r=WATER if ram else GREEN if thorn else STEEL
    if p.side:
        for x,st in [(-7,-s),(11,s)]:paw(p,[(x,-24),(x,-13),(x+st*2,-5-p.bob)],r,3 if ram else 2)
        if ram:p.line([(14,-27),(18,-23),(17,-19)],r+3,3)
        else:
            p.line([(12,-27),(19,-21),(20,-12),(18,-6)],INK,4)
            p.line([(12,-27),(19,-21),(20,-12),(18,-6)],r+2,2)
        p.poly([(-12,-30),(-6,-35),(4,-33),(12,-31),(16,-25),(13,-17),(5,-18),(-2,-16),(-10,-20)],r+1)
        p.poly([(-9,-28),(-5,-31),(4,-30),(11,-28),(12,-23),(5,-22),(-2,-20),(-8,-23)],r+3,None)
        for x,st in [(-9,s),(10,-s)]:
            pts=[(x,-24),(x,-13),(x+st*2,-3-p.bob)] if ram or x<0 else [(x,-23),(x-4,-16),(x+1,-10),(x+st*2,-3-p.bob)]
            paw(p,pts,r+2,3 if ram else 2)
        # Skull and projecting muzzle, with the ears rooted on top of the head.
        p.poly([(-12,-27),(-17,-30),(-22,-32),(-22,-36),(-17,-38),(-11,-39),(-7,-35),(-8,-30)],r+1)
        p.poly([(-20,-35),(-15,-35),(-11,-33),(-13,-30),(-19,-32)],r+3,None)
        p.poly([(-12,-38),(-12,-43),(-8,-40),(-8,-35)],r+2)
        p.line([(-22,-35),(-21,-34)],INK,2);p.line([(-20,-31),(-16,-31)],INK)
        p.line([(-14,-36),(-13,-36)],GOLD+4 if not ram else INK)
        if ram:
            p.line([(-11,-37),(-7,-41),(-3,-39),(-3,-33),(-7,-31),(-10,-34),(-8,-36)],INK,5)
            p.line([(-11,-37),(-7,-41),(-3,-39),(-3,-33),(-7,-31),(-10,-34),(-8,-36)],GOLD+2,3)
            for x in (-4,3,10):p.line([(x,-31),(x+2,-28),(x,-26)],r+4,2)
            p.poly([(-5,-22),(0,-20),(6,-21),(12,-20),(11,-17),(3,-15),(-5,-17)],r+2,None)
        elif thorn:
            for x in (-6,2,10):
                p.poly([(x-3,-30),(x-2,-41),(x+2,-34),(x+4,-30)],core.BARK1)
                p.line([(x-1,-36),(x,-32)],core.BARK3)
            p.line([(-5,-24),(0,-27),(7,-24)],core.BARK1,2)
        else:
            for x in (-6,8):p.plate(x,-22,4,9,STEEL)
            p.line([(-4,-28),(4,-27),(8,-23)],GREEN+4)
            for x,y in [(-9,-13),(10,-10)]:p.poly([(x-2,y-2),(x+2,y-2),(x+2,y+2),(x-2,y+2)],GOLD+2)
    else:
        for x in (-8,8):paw(p,[(x,-29),(x,-16),(x-s*(1 if x<0 else -1),-7-p.bob)],r,3 if ram else 2)
        p.poly([(-5,-39),(5,-39),(10,-31),(10,-22),(6,-15),(-6,-15),(-10,-22),(-10,-31)],r+1)
        p.poly([(-3,-35),(3,-35),(6,-28),(4,-21),(-4,-21),(-6,-28)],r+3,None)
        for x in (-5,5):paw(p,[(x,-23),(x,-12),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,3 if ram else 2)
        if thorn:
            for sign in (-1,1):
                for y in (-36,-27):p.poly([(sign*7,y+3),(sign*14,y-6),(sign*11,y+5)],core.BARK1)
        p.poly([(-7,-31),(-8,-41),(-3,-37),(3,-37),(8,-41),(7,-31),(4,-25),(-4,-25)],r+1)
        if ram:
            for sign in (-1,1):
                pts=[(sign*5,-36),(sign*10,-42),(sign*14,-40),(sign*15,-34),(sign*11,-30),(sign*8,-32)]
                p.line(pts,INK,5);p.line(pts,GOLD+2,3)
        if p.back:
            p.line([(-4,-35),(0,-32),(4,-35)],r+3)
            p.line([(0,-21),(3,-13),(s*2,-5)],r+2,3)
        else:
            p.poly([(-4,-31),(4,-31),(5,-26),(2,-22),(-2,-22),(-5,-26)],r+3)
            for x in (-6,4):p.line([(x,-33),(x+2,-33)],INK if ram else GOLD+4)
            p.line([(-2,-26),(2,-26)],INK,2)
            if not thorn and not ram:p.line([(-3,-30),(3,-30)],GREEN+4)
    return p.finish()


def phoenix(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=GREEN
    # Bird first: sloping back, upright neck, beak, folded wing and two thin legs.
    if p.side:
        p.poly([(4,-23),(17,-16),(21,-2),(16,-4),(13,-11),(11,-4),(7,-9),(6,-17),(0,-20)],r+1)
        p.line([(7,-20),(15,-13),(18,-6)],GOLD+2,2)
        for x,st in [(-2,-s),(4,s)]:paw(p,[(x,-19),(x,-10),(x+st*2,-4-p.bob if not flying else -11)],GOLD+1,1)
        p.poly([(-8,-33),(-2,-34),(7,-29),(10,-23),(5,-18),(-4,-18),(-9,-23)],r+1)
        if flying:
            y=[-51,-38,-27][phase]
            p.poly([(-3,-28),(8,y),(16,y-2),(13,y+10),(7,y+16),(3,-21)],r+2)
            p.line([(1,-30),(10,y+3),(13,y+1)],r+4,2)
        else:
            p.poly([(-3,-31),(4,-29),(9,-23),(6,-21),(-2,-23),(-6,-28)],r+2)
            p.line([(-2,-28),(5,-24)],r+4,2)
        p.poly([(-9,-23),(-12,-31),(-11,-41),(-7,-46),(-2,-44),(0,-40),(-5,-37),(-4,-31)],r+1)
        p.poly([(-11,-42),(-17,-40),(-12,-38)],GOLD+3)
        p.line([(-7,-43),(-6,-43)],INK)
        for x,y in [(-8,-46),(-4,-45)]:p.line([(x,y),(x+2,-52),(x+4,-49)],GOLD+2,2)
    else:
        for sign in (-1,1):
            p.poly([(sign*2,-23),(sign*(10+s),-12),(sign*12,-3),(sign*5,-6),(sign*1,-17)],r+1)
            p.line([(sign*4,-19),(sign*8,-9),(sign*9,-5)],GOLD+2)
            paw(p,[(sign*3,-20),(sign*5,-12),(sign*(5+s*sign),-4-p.bob if not flying else -11)],GOLD+1,1)
        p.poly([(-6,-37),(6,-37),(9,-28),(6,-19),(-6,-19),(-9,-28)],r+1)
        for sign in (-1,1):
            y=[-51,-37,-23][phase] if flying else -33
            w=21 if flying else 11
            p.poly([(sign*5,-33),(sign*(w-3),y-3),(sign*w,y),(sign*(w-1),y+9),(sign*11,-22),(sign*5,-20)],r+2)
            p.line([(sign*7,-31),(sign*(w-2),y+1)],r+4,2)
            p.line([(sign*11,-25),(sign*(w-2),y+7)],GOLD+2)
        p.poly([(-5,-45),(0,-49),(5,-45),(6,-37),(3,-32),(-3,-32),(-6,-37)],r+2)
        for x in (-3,3):p.line([(x,-47),(x,-53),(x*2,-50)],GOLD+2,2)
        if not p.back:
            for x in (-4,3):p.line([(x,-41),(x+1,-41)],INK)
            p.poly([(-2,-38),(2,-38),(0,-33)],GOLD+3)
        else:p.line([(-3,-43),(0,-39),(3,-43)],r+4)
    return p.finish()


def giant(facing,phase,yaksha=False):
    p=figure(facing,phase);s=p.step;r=GREEN if yaksha else STEEL
    if p.side:
        paw(p,[(9,-21),(12,-12),(10-s*2,-5-p.bob)],r,5)
        paw(p,[(-8,-29),(-13,-17),(-14+s,-6-p.bob)],r,4)
        p.poly([(-12,-34),(-4,-45),(5,-43),(12,-34),(15,-23),(10,-14),(-4,-15),(-12,-24)],r+1)
        p.poly([(-5,-38),(2,-40),(9,-33),(10,-25),(5,-21),(-4,-25)],r+2,None)
        paw(p,[(8,-22),(7,-12),(10+s*2,-3-p.bob)],r+2,5)
        paw(p,[(-8,-29),(-15,-19),(-17-s,-3-p.bob)],r+2,5)
        p.line([(-10,-29),(-14,-19),(-15,-9)],r+3,2)
        p.poly([(-14,-43),(-6,-44),(0,-39),(-2,-31),(-8,-26),(-17,-29),(-20,-34)],r+1)
        if yaksha:
            p.poly([(-10,-42),(-7,-52),(-3,-48),(-3,-39)],CERAMIC+2)
            p.poly([(-19,-35),(-12,-36),(-8,-32),(-10,-27),(-18,-28)],core.COAL)
            p.poly([(-17,-28),(-19,-36),(-15,-33),(-14,-28)],CERAMIC+3)
            p.line([(-15,-39),(-12,-39)],GOLD+4,2)
        else:
            p.line([(-17,-38),(-11,-38)],GOLD+4,2)
            for x,y in [(1,-35),(7,-27)]:
                p.poly([(x-4,y-4),(x+3,y-6),(x+5,y),(x,y+5),(x-4,y+2)],r+1)
                p.line([(x-2,y-3),(x+2,y-4)],r+3)
            p.line([(0,-36),(2,-30),(-1,-26)],GOLD+2)
        return p.finish()
    # Knuckle-walking monster/stone construct. Long forelimbs, short hindlimbs,
    # hunched trunk and oversized jaw separate it from an upright human figure.
    for x,st in [(-10,-s),(10,s)]:paw(p,[(x,-20),(x+2,-12),(x+st*2,-5-p.bob)],r,5)
    p.poly([(-12,-37),(-5,-46),(5,-46),(13,-39),(15,-27),(11,-15),(-10,-15),(-16,-27)],r+1)
    p.poly([(-7,-39),(1,-42),(9,-37),(10,-25),(5,-20),(-6,-23),(-11,-30)],r+2,None)
    for sign in (-1,1):
        st=s*sign;paw(p,[(sign*11,-31),(sign*16,-21),(sign*(17+st),-5-p.bob)],r+2,5)
        p.line([(sign*15,-17),(sign*(17+st),-8)],r+3,2)
    if yaksha:
        for sign in (-1,1):p.poly([(sign*5,-41),(sign*11,-52),(sign*12,-45),(sign*9,-36)],CERAMIC+2)
        p.poly([(-8,-43),(0,-46),(8,-43),(11,-35),(8,-27),(-8,-27),(-11,-35)],r+1)
        if not p.back:
            for x in (-6,3):p.line([(x,-38),(x+3,-38)],GOLD+4,2)
            p.poly([(-7,-33),(7,-33),(6,-27),(-6,-27)],core.COAL)
            for x in (-6,6):p.poly([(x,-28),(x-1,-36),(x+2,-32),(x+2,-28)],CERAMIC+3)
        else:p.line([(-5,-39),(0,-35),(5,-39)],r+3,2)
    else:
        # Flat angular plates, joined by ochre seams.
        for x,y in [(-7,-35),(4,-35),(-4,-23),(7,-22)]:
            p.poly([(x-4,y-5),(x+3,y-6),(x+5,y),(x+1,y+5),(x-4,y+2)],r+1)
            p.line([(x-2,y-3),(x+2,y-4)],r+3)
        p.poly([(-6,-46),(5,-47),(9,-40),(6,-33),(-7,-34),(-9,-41)],r+1)
        if not p.back:p.line([(-6,-40),(5,-40)],GOLD+4,2)
        else:p.line([(-5,-43),(3,-44)],r+3)
        p.line([(-2,-31),(1,-27),(-1,-23),(3,-19)],GOLD+2)
    return p.finish()


def painter(cid,flying=False):
    return {'carrion-crawler':crawler,'veiled-haunt':veil,'bonfire-heart':fireheart,
        'faultline-core':faultcore,'sparring-dummy':dummy,'bronze-idol':idol,
        'leashless-hunter':lambda f,p:quadruped(f,p,'cyber'),
        'thorn-beast':lambda f,p:quadruped(f,p,'thorn'),'cloud-ram':lambda f,p:quadruped(f,p,'cloud'),
        'jade-phoenix':lambda f,p:phoenix(f,p,flying),'rubble-giant':giant,
        'mountain-yaksha':lambda f,p:giant(f,p,True)}[cid]


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH17 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH17.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        records=[('creatures',c)]
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            records.append(('sheets',dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)))
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch17.py`); native indexed pixel art.\n'
        for key,value in records:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    contact=Image.new('RGB',(6*112,2*112),'#45484a')
    for i,cid in enumerate(BATCH17):
        for j,row in enumerate((0,1)):
            fr=reference(cid,row);contact.paste(fr,((i%6)*112+4+j*52,(i//6)*112),fr)
    labels=ImageDraw.Draw(contact)
    for i,cid in enumerate(BATCH17):labels.text(((i%6)*112+2,(i//6)*112+97),cid,fill='#eee8d2')
    for scale in (1,4):
        name=f'contact-sheet-x{scale}.png';contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST).save(JOB/name);credits.append(name)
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
    (JOB/'CREDITS.md').write_text('# Batch 17 review images\n\nExisting references retain their original provenance.\n\n'+''.join(f'- `{n}` — generated by script (`batch17.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    register();review()
    print('Wrote 13 sheets and review images:',JOB)

if __name__=='__main__':main()
