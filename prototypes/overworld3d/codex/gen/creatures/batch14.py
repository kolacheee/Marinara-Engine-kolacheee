"""Batch 14: twelve remaining fauna/summon silhouettes. Native indexed PIL pixels.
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

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites14'))
INK, JADE, WATER, GOLD = 1, 22, 34, 28
BATCH14 = {
    'hull-mite': ['Hull Mite', 'Data Mite', 'Prism Mite', 'Prism Skitter'],
    'ore-tick': ['Ore Tick', 'Platinum Tick', 'Iridium Tick'],
    'lore-moth': ['Lore Moth', 'Moth of Old Secrets'],
    'angry-goose': ['Angry Goose'],
    'sterling-squirrel': ['Sterling Squirrel'],
    'sterling-hare': ['Sterling Hare'],
    'sterling-stag': ['Sterling Stag'],
    'bramble-ox': ['Bramble Ox', 'Dust Grazer', 'Herd Sovereign'],
    'hive-lancer': ['Hive Lancer', 'Chitin Picker', 'Hive Matron', 'Hive Warden'],
    'ginseng-sprite': ['Thousand-Year Ginseng', 'Spirit Herb Sprite'],
    'qi-pearl-hopper': ['Qi-Pearl Hopper', 'Qi-Pearl Leaper', 'Thousand-Year Qi Pearl'],
    'flood-jiao': ['Flood Jiao', 'Storm Dragon of the Nine Rivers'],
}
FLYERS = {'lore-moth', 'angry-goose', 'flood-jiao'}
REFERENCES = {
    'hull-mite':'mire-tick', 'ore-tick':'mire-tick', 'lore-moth':'cinder-moth',
    'angry-goose':'bladefeather-crane', 'sterling-squirrel':'burrow-rat',
    'sterling-hare':'scorchfang', 'sterling-stag':'deer', 'bramble-ox':'scrap-boar',
    'hive-lancer':'glass-roach', 'ginseng-sprite':'gallows-vine',
    'qi-pearl-hopper':'copper-cash-toad', 'flood-jiao':'mire-python',
}


def mammal(facing, phase, kind):
    p=figure(facing,phase);s=p.step;r=CERAMIC if kind!='ox' else OCHRE
    small=kind in ('hare','squirrel')
    if p.side:
        # Far diagonal limbs; near limbs are drawn after the rib cage.
        hip=-13 if small else -23
        for x,st in [(-7,-s),(10,s)]:
            paw(p,[(x,hip),(x+st,-9),(x+2*st,-5-p.bob)],r,2)
        if kind=='squirrel':
            # A broad S-curved brush rising from the rump, with a rounded curled tip.
            p.poly([(10,-13),(17,-18),(19,-26),(15,-31),(9,-33),(8,-38),(11,-43),
                    (17,-44),(21,-40),(22,-32),(21,-22),(18,-13),(12,-9)],r+1)
            p.poly([(13,-13),(18,-23),(18,-32),(13,-36),(12,-40),(16,-41),(19,-37),
                    (20,-29),(18,-19)],r+2,None)
            p.line([(15,-40),(17,-37),(17,-34)],r+4)
        elif kind=='hare':
            p.poly([(12,-18),(16,-20),(18,-17),(16,-13),(12,-14)],r+3)
        else:
            p.line([(14,-29),(18,-25),(19,-13),(18,-9)],INK,3)
            p.line([(14,-29),(18,-25),(19,-13)],r+2)
            p.line([(18,-12),(17,-8)],r,3)
        if small:
            p.poly([(-13,-18),(-9,-23),(-3,-23),(3,-27),(10,-27),(14,-22),(14,-15),
                    (9,-10),(-4,-11),(-9,-13)],r+1)
            p.poly([(-6,-21),(0,-20),(5,-24),(10,-24),(12,-20),(9,-15),(-4,-14)],r+2,None)
            p.line([(-4,-21),(1,-22),(7,-25)],r+3)
            # Long bent hind thigh and forward-reaching hock; upright foreleg.
            paw(p,[(9,-19),(5,-12),(11,-8),(10-2*s,-3-p.bob)],r+2,3)
            paw(p,[(-8,-16),(-8,-9),(-11+2*s,-3-p.bob)],r+2,2)
            p.poly([(-13,-15),(-18,-17),(-20,-20),(-18,-25),(-13,-28),(-8,-26),(-7,-20)],r+2)
            p.poly([(-17,-20),(-14,-22),(-10,-20),(-11,-17),(-16,-17)],r+3,None)
            if kind=='hare':
                for x,y in [(-13,-39),(-8,-42)]:
                    p.poly([(x-3,-26),(x-4,y+2),(x-2,y),(x,y+2),(x+1,-27)],r+2)
                    p.line([(x-2,-28),(x-2,y+3)],r)
            else:
                p.poly([(-15,-26),(-16,-30),(-14,-32),(-11,-31),(-10,-28)],r+2)
                p.line([(-14,-29),(-13,-30)],r)
            p.line([(-17,-23),(-16,-23)],INK,2);p.line([(-19,-20),(-20,-20)],INK)
        else:
            ox=kind=='ox'
            p.poly([(-12,-27),(-10,-35),(-3,-37 if ox else -32),(10,-33),(15,-28),
                    (15,-20),(10,-15),(-6,-17),(-11,-21)],r+1)
            p.poly([(-7,-31),(-2,-33),(10,-30),(12,-24),(9,-20),(-5,-21)],r+2,None)
            p.line([(-5,-32),(2,-32),(9,-30)],r+3)
            for x,st in [(-8,s),(10,-s)]:
                paw(p,[(x,-22),(x-1,-12),(x+2*st,-3-p.bob)],r+2,3 if ox else 2)
                p.line([(x+2*st-2,-3-p.bob),(x+2*st+1,-3-p.bob)],INK,2)
            if ox:
                # Low square bovine muzzle, heavy shoulder and sweeping lateral horns.
                p.poly([(-11,-32),(-17,-32),(-20,-26),(-21,-18),(-18,-15),(-12,-16),(-8,-24)],r+1)
                p.poly([(-20,-21),(-14,-21),(-13,-17),(-18,-16),(-21,-18)],r+3)
                p.line([(-19,-19),(-18,-19)],INK)
                p.line([(-14,-30),(-18,-34),(-18,-39),(-16,-41)],INK,3)
                p.line([(-14,-30),(-18,-34),(-18,-38),(-16,-41)],CERAMIC+3)
                p.poly([(-10,-31),(-7,-36),(-4,-34),(-7,-29)],r+2)
                p.line([(-16,-26),(-15,-26)],INK,2)
                # Thorny growth follows the spine; anatomy stays bovine.
                for x in (-3,4,11):
                    p.line([(x,-31),(x+1,-38),(x-2,-41)],JADE+1,2)
                    p.line([(x+1,-36),(x+4,-39)],JADE+3)
            else:
                p.poly([(-11,-23),(-13,-31),(-13,-39),(-17,-42),(-19,-47),
                        (-16,-49),(-10,-46),(-8,-39),(-5,-32),(-5,-26)],r+2)
                p.poly([(-17,-47),(-21,-43),(-21,-40),(-16,-40),(-11,-43)],r+2)
                p.line([(-21,-41),(-20,-41)],INK,2)
                p.line([(-17,-44),(-16,-44)],INK)
                p.poly([(-11,-45),(-5,-49),(-4,-46),(-8,-42)],r+3)
                # Branched antlers rise from the skull, with open space between tines.
                for x,off in [(-15,0),(-10,3)]:
                    p.line([(x,-47),(x+1,-54),(x-1,-61-off),(x-4,-64-off)],r+1,2)
                    p.line([(x,-55),(x+5,-60-off),(x+5,-64-off)],r+3)
                    p.line([(x-1,-61-off),(x-5,-60-off),(x-7,-63-off)],r+3)
    else:
        # Foreshortened trunk, four separated feet, with tail overlay only on back.
        top=-28 if small else -38;hip=-13 if small else -23
        for sign in (-1,1):paw(p,[(sign*8,hip),(sign*9,-9),(sign*9-s*sign,-6-p.bob)],r,2)
        p.poly([(-5,top),(5,top),(10,top+6),(10,hip),(6,hip+4),(-6,hip+4),(-10,hip),(-10,top+6)],r+1)
        p.poly([(-4,top+3),(4,top+3),(6,hip-1),(3,hip+2),(-6,hip)],r+2,None)
        for sign in (-1,1):paw(p,[(sign*5,hip),(sign*5,-9),(sign*5+s*sign,-3-p.bob)],r+2,2 if small or kind=='stag' else 3)
        hy=-24 if small else (-39 if kind=='stag' else -28)
        if kind=='squirrel' and p.back:
            p.poly([(-3,-10),(-9,-17),(-10,-32),(-6,-43),(0,-47),(6,-45),(10,-39),
                    (8,-33),(3,-32),(0,-36),(-3,-31),(-2,-20),(3,-13)],r+2)
            p.line([(-5,-17),(-7,-29),(-4,-39),(1,-42),(5,-39)],r+4,2)
        if kind=='hare':
            for x in (-5,4):
                p.poly([(x-2,hy-3),(x-3,hy-20),(x-1,hy-23),(x+1,hy-21),(x+2,hy-3)],r+2)
                p.line([(x,hy-7),(x-1,hy-19)],r)
        elif kind=='squirrel':
            for x in (-5,5):
                p.poly([(x-3,hy-3),(x-3,hy-8),(x-1,hy-10),(x+2,hy-9),(x+3,hy-5)],r+2)
                p.line([(x,hy-5),(x,hy-8)],r)
        elif kind=='stag':
            for sign in (-1,1):
                p.poly([(sign*5,hy-4),(sign*11,hy-7),(sign*12,hy-4),(sign*7,hy)],r+3)
                pts=[(sign*4,hy-7),(sign*8,hy-15),(sign*10,hy-23),(sign*8,hy-28)]
                p.line(pts,r+2,2)
                p.line([(sign*8,hy-15),(sign*15,hy-19),(sign*17,hy-25)],r+3)
                p.line([(sign*10,hy-23),(sign*14,hy-27)],r+3)
        else:
            for sign in (-1,1):
                p.line([(sign*6,hy-4),(sign*14,hy-7),(sign*18,hy-14),(sign*16,hy-18)],INK,4)
                p.line([(sign*6,hy-4),(sign*14,hy-7),(sign*18,hy-14),(sign*16,hy-18)],CERAMIC+3,2)
                p.poly([(sign*6,hy-1),(sign*13,hy-3),(sign*12,hy+1),(sign*8,hy+3)],r+2)
            for x in (-5,0,5):p.line([(x,-35),(x-1,-41),(x+2,-44)],JADE+2,2)
        if not (kind=='squirrel' and p.back):
            if kind=='hare':
                p.poly([(-4,hy-7),(4,hy-7),(7,hy-1),(6,hy+3),(3,hy+7),(-3,hy+7),(-6,hy+3),(-7,hy-1)],r+2)
                p.poly([(-2,hy-5),(2,hy-5),(3,hy+1),(0,hy+5),(-3,hy+1)],r+3,None)
            elif kind=='squirrel':
                p.poly([(-3,hy-6),(3,hy-6),(7,hy-2),(8,hy+2),(5,hy+6),(0,hy+8),(-5,hy+6),(-8,hy+2),(-7,hy-2)],r+2)
                p.poly([(-5,hy+2),(0,hy+4),(5,hy+2),(4,hy+5),(0,hy+7),(-4,hy+5)],r+3,None)
            elif kind=='stag':
                p.poly([(-4,hy-7),(4,hy-7),(7,hy-3),(5,hy+3),(3,hy+11),(-3,hy+11),(-5,hy+3),(-7,hy-3)],r+2)
                p.poly([(-2,hy-4),(2,hy-4),(2,hy+7),(0,hy+9),(-2,hy+7)],r+3,None)
            else:
                p.poly([(-6,hy-7),(5,hy-7),(8,hy-3),(7,hy+4),(5,hy+10),(-5,hy+10),(-7,hy+4),(-8,hy-3)],r+2)
                p.poly([(-3,hy-5),(2,hy-5),(3,hy+3),(-2,hy+5),(-4,hy)],r+3,None)
            if not p.back:
                ey=hy-1 if kind=='stag' else hy
                for x in (-5,4):p.line([(x,ey),(x+1,ey)],INK)
                if kind=='ox':
                    p.poly([(-5,hy+5),(5,hy+5),(6,hy+9),(3,hy+11),(-4,hy+11),(-6,hy+9)],r+3)
                    for x in (-3,2):p.line([(x,hy+8),(x+1,hy+8)],INK)
                else:
                    ny=hy+9 if kind=='stag' else hy+5
                    p.line([(-1,ny),(1,ny)],INK)
                    if small:p.line([(0,ny),(0,ny+2)],r)
            else:p.line([(-3,hy-3),(0,hy+3),(3,hy-3)],r+3)
        if p.back and kind!='squirrel':
            if kind=='hare':p.plate(0,-13,3,5,r+1)
            else:p.line([(0,-22),(2,-13),(1,-8)],r,3)
    return p.finish()


def arthropod(facing,phase,tick=False):
    p=figure(facing,phase);s=p.step;r=GOLD if tick else WATER
    if not tick:p.sy=.8
    if p.side:
        # Eight legs: four far, four near. Mites are low and compact; ticks engorged.
        for near in (False,True):
            if near:
                p.poly([(-12,-18),(-10,-27 if tick else -24),(0,-32 if tick else -27),
                        (10,-30 if tick else -25),(16,-23),(16,-15),(10,-10),(-4,-11)],r+1)
                p.poly([(-6,-24),(1,-28 if tick else -25),(10,-25),(13,-20),(10,-15),(0,-14),(-7,-18)],r+2,None)
                p.line([(-5,-24),(2,-27 if tick else -24),(7,-25 if tick else -23)],r+4)
                if tick:
                    for x,y in [(1,-23),(9,-20),(4,-15)]:p.poly([(x-2,y),(x,y-3),(x+3,y-1),(x+1,y+2)],r+4,r+1)
                else:
                    for x in (-3,3,9):p.line([(x,-24),(x+2,-19),(x+1,-15)],r)
            for i in range(4):
                x=-9+i*6;st=s*(1 if i%2 else -1)*(1 if near else -1)
                p.line([(x,-16),(x+3,-10),(x+st*2,-3-p.bob if near else -6-p.bob)],INK,3)
                p.line([(x,-16),(x+3,-10),(x+st*2,-4-p.bob if near else -7-p.bob)],r+int(near),1)
        p.poly([(-15,-22),(-9,-22),(-8,-15),(-13,-12),(-18,-16)],r)
        p.line([(-16,-17),(-20,-15),(-20,-12)],r+3,2)
        p.line([(-16,-18),(-21,-19)],r+2)
        p.line([(-15,-20),(-14,-20)],core.GLOW)
    else:
        for sign in (-1,1):
            for i in range(4):
                y=-28+i*6;st=s*sign*(1 if i%2 else -1)
                p.line([(sign*7,y),(sign*(13+i%2*2),y+2),(sign*18,y+5+st*2)],INK,3)
                p.line([(sign*7,y),(sign*(13+i%2*2),y+2),(sign*18,y+5+st*2)],r+1)
        p.poly([(-5,-36),(5,-36),(11,-31),(12,-18),(8,-10),(0,-7),(-8,-10),(-12,-18),(-11,-31)],r+1)
        p.poly([(-5,-33),(4,-33),(8,-29),(9,-20),(4,-13),(-4,-14),(-8,-20),(-8,-28)],r+2,None)
        p.line([(-5,-31),(-2,-33),(3,-33)],r+4)
        if tick:
            for x,y in [(-4,-26),(5,-23),(0,-17)]:p.poly([(x-2,y),(x,y-4),(x+3,y-1),(x+1,y+2)],r+4,r)
        else:
            for y in (-28,-23,-18):p.line([(-8,y),(-3,y+2),(4,y+2),(9,y-1)],r)
        if p.back:
            p.poly([(-5,-34),(5,-34),(6,-30),(0,-28),(-6,-30)],r)
        else:
            p.poly([(-6,-13),(6,-13),(7,-7),(3,-4),(-3,-4),(-7,-7)],r)
            for sign in (-1,1):
                p.line([(sign*3,-5),(sign*5,-2),(sign*2,-1)],r+3)
                p.line([(sign*4,-10),(sign*4,-9)],core.GLOW)
    return p.finish()


def moth(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:
        top=([-37,-31,-18][phase] if flying else -31)
        for x,st in [(-6,s),(0,-s),(7,s)]:paw(p,[(x,-16),(x+st,-9),(x+st*2,-5-p.bob)],GOLD,1)
        p.poly([(-9,-18),(-3,-23),(10,-20),(15,-15),(9,-11),(-6,-12)],GOLD+1)
        p.poly([(-5,-19),(0,top-2),(11,top-7),(17,top-4),(14,-19),(9,-12)],r)
        p.poly([(-5,-17),(1,top),(12,top-4),(18,top),(15,-16),(9,-9),(2,-9)],r+2)
        p.line([(0,-19),(5,top+2),(12,top)],r+4)
        p.poly([(5,-19),(8,-23),(12,-21),(13,-17),(10,-14),(7,-15)],GOLD+2)
        p.poly([(8,-19),(9,-21),(11,-19),(10,-17)],INK,None)
        p.plate(-9,-15,4,8,GOLD)
        p.line([(-12,-22),(-16,-29),(-20,-31)],GOLD+3)
        p.line([(-8,-23),(-10,-30),(-14,-33)],GOLD+3)
        p.line([(-12,-20),(-11,-20)],INK)
    else:
        width=([20,15,7][phase] if flying else [15,16,14][phase])
        for sign in (-1,1):
            def wing(pts,col,edge=INK):p.poly([(sign*x,y) for x,y in pts],col,edge)
            wing([(2,-22),(width,-38),(width+1,-29),(width-3,-18),(10,-14),(3,-15)],r+1)
            wing([(3,-17),(width-3,-20),(width-1,-10),(width-5,-6),(7,-9),(3,-12)],r+1)
            wing([(4,-23),(width-2,-33),(width-2,-27),(9,-20)],r+3,None)
            wing([(5,-15),(width-4,-17),(width-4,-11),(8,-11)],r+2,None)
            if width>10:
                x=sign*(width-6)
                p.poly([(x-3,-25),(x,-29),(x+3,-26),(x+3,-22),(x,-20),(x-3,-22)],GOLD+2)
                p.line([(x,-26),(x,-23)],INK,2)
            p.line([(sign*3,-17),(sign*6,-9),(sign*(7+s*sign),-6-p.bob)],GOLD+2)
        p.poly([(-3,-25),(3,-25),(4,-15),(2,-8),(0,-6),(-3,-10),(-4,-17)],GOLD+1)
        for y in (-18,-14,-10):p.line([(-2,y),(2,y)],GOLD+3)
        p.plate(0,-22,4,9,GOLD)
        for sign in (-1,1):
            p.line([(sign*2,-30),(sign*5,-37),(sign*9,-39)],GOLD+3)
            if not p.back:p.line([(sign*3,-27),(sign*3,-26)],INK)
        if p.back:p.line([(-2,-27),(2,-27)],GOLD+4)
    return p.finish()


def goose(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=CERAMIC
    if p.side:
        for x,st in [(-1,-s),(8,s)]:
            if flying:
                p.line([(x,-15),(x+5,-11),(x+8,-12)],core.FIRE,2)
            else:
                p.line([(x,-15),(x+st*2,-7),(x+st*3,-4-p.bob)],core.FIRE,2)
                p.poly([(x+st*3,-6-p.bob),(x+st*3-5,-3-p.bob),(x+st*3+2,-3-p.bob)],core.FIRE)
        p.poly([(-11,-23),(-4,-27),(10,-26),(18,-29),(17,-23),(12,-16),(4,-12),(-5,-14),(-11,-18)],r+2)
        p.poly([(-7,-23),(0,-25),(11,-24),(12,-20),(6,-16),(-3,-17)],r+3,None)
        p.line([(-3,-22),(5,-19),(11,-22)],r+1)
        # Goose neck is long and almost vertical, with a flat broad bill.
        p.poly([(-11,-18),(-15,-24),(-15,-37),(-19,-38),(-20,-42),(-17,-46),(-12,-46),
                (-9,-42),(-10,-37),(-11,-27),(-6,-21)],r+3)
        p.line([(-14,-38),(-13,-31),(-12,-25)],r+4,2)
        p.poly([(-19,-43),(-23,-42),(-23,-39),(-18,-39),(-16,-41)],core.FIRE)
        p.line([(-17,-43),(-16,-43)],INK)
        if flying:
            y=[-47,-34,-17][phase]
            p.poly([(-4,-22),(1,y-3),(10,y-5),(18,y),(14,y+4),(9,y+3),(5,-19)],r+1)
            p.line([(0,-23),(5,y),(12,y)],r+4,2)
    else:
        for sign in (-1,1):
            x=sign*5;st=s*sign
            if flying:p.line([(x,-14),(x+sign*2,-9),(x+sign*4,-10)],core.FIRE,2)
            else:
                p.line([(x,-14),(x+st,-5-p.bob)],core.FIRE,2)
                p.poly([(x+st,-6-p.bob),(x+st-3,-2-p.bob),(x+st+3,-2-p.bob)],core.FIRE)
        p.poly([(-5,-31),(5,-31),(11,-24),(12,-16),(7,-10),(-7,-10),(-12,-16),(-11,-24)],r+2)
        for sign in (-1,1):
            p.line([(sign*8,-25),(sign*10,-19),(sign*8,-14)],r+4,2)
            if flying:
                y=[-40,-26,-13][phase]
                p.poly([(sign*7,-26),(sign*20,y-5),(sign*22,y),(sign*20,y+5),(sign*12,y+4),(sign*7,-17)],r+3)
                p.line([(sign*11,-25),(sign*19,y)],r+1)
        p.poly([(-3,-38),(-6,-42),(-5,-47),(0,-49),(5,-47),(6,-42),(3,-38),(4,-24),
                (2,-19),(-2,-19),(-4,-24)],r+3)
        p.line([(-2,-37),(-2,-24)],r+4)
        if not p.back:
            for x in (-4,4):p.line([(x,-44),(x,-43)],INK)
            p.poly([(-3,-42),(3,-42),(3,-38),(0,-36),(-3,-38)],core.FIRE)
        else:p.line([(-3,-45),(0,-47),(3,-45)],r+4)
    if flying:p.im=p.im.transform(p.im.size,Image.Transform.AFFINE,(1,0,0,0,1,6),resample=Image.Resampling.NEAREST)
    return p.finish()


def mantis(facing,phase):
    p=figure(facing,phase);s=p.step;r=JADE
    if p.side:
        for near in (False,True):
            for x,st in [(3,s),(12,-s)]:
                p.line([(x,-22),(x+4,-12),(x+st*3,-3-p.bob if near else -6-p.bob)],INK,3)
                p.line([(x,-22),(x+4,-12),(x+st*3,-4-p.bob if near else -7-p.bob)],r+int(near)+1)
            if not near:
                p.poly([(-2,-28),(6,-29),(17,-23),(20,-17),(14,-14),(6,-18)],r+1)
                p.poly([(2,-27),(8,-26),(16,-21),(16,-18),(7,-21)],r+3,None)
                p.poly([(-4,-22),(-8,-37),(-5,-40),(1,-29),(3,-22)],r+2)
        # Raptorial forelegs fold back against long forearms; triangular head.
        for x,offset in [(-7,-3),(-3,2)]:
            st=s*(1 if offset>0 else -1)
            p.line([(x,-32),(x-8,-23+st),(x-10,-32+st),(x-13,-29+st)],INK,4)
            p.line([(x,-32),(x-8,-23+st),(x-10,-32+st),(x-13,-29+st)],r+2,2)
            for y in (-28,-25):p.line([(x-8,y+st),(x-6,y-1+st)],r+4)
        p.poly([(-14,-44),(-3,-43),(-8,-35),(-12,-37)],r+2)
        p.line([(-13,-42),(-12,-41)],GOLD+4,2)
        p.line([(-11,-44),(-14,-51),(-20,-53)],r+2)
        p.line([(-5,-43),(-5,-51),(0,-55)],r+2)
    else:
        for sign in (-1,1):
            for i in range(2):
                y=-25+i*8;st=s*sign*(1 if i else -1)
                p.line([(sign*5,y),(sign*(13+i*3),y+5),(sign*(12+i*6)+st,-3-p.bob-i*2)],INK,3)
                p.line([(sign*5,y),(sign*(13+i*3),y+5),(sign*(12+i*6)+st,-4-p.bob-i*2)],r+2)
        p.poly([(-3,-30),(3,-30),(7,-20),(7,-11),(0,-5),(-7,-11),(-7,-20)],r+1)
        p.line([(0,-27),(0,-10)],r+3,2)
        for y in (-21,-16,-11):p.line([(-5,y),(0,y+3),(5,y)],r)
        p.poly([(-3,-41),(3,-41),(4,-28),(1,-23),(-3,-26)],r+2)
        for sign in (-1,1):
            st=s*sign
            p.line([(sign*3,-34),(sign*13,-25+st),(sign*15,-36+st),(sign*10,-32+st)],INK,4)
            p.line([(sign*3,-34),(sign*13,-25+st),(sign*15,-36+st),(sign*10,-32+st)],r+2,2)
            p.line([(sign*4,-44),(sign*8,-52),(sign*13,-55)],r+2)
        p.poly([(-9,-47),(9,-47),(7,-42),(0,-37),(-7,-42)],r+2)
        if not p.back:
            for sign in (-1,1):p.line([(sign*7,-45),(sign*6,-43)],GOLD+4,2)
        else:p.line([(-5,-45),(0,-43),(5,-45)],r+3)
    return p.finish()


def root_sprite(facing,phase):
    p=figure(facing,phase);s=p.step;r=OCHRE
    if p.side:p.sx=.68
    # Branching taproot and fine rootlets; no humanoid arms or dressed torso.
    for x,st in [(-8,s),(0,-s),(8,s)]:
        p.line([(x//2,-21),(x,-11),(x+st*3,-4-p.bob),(x+st*3+3,-3-p.bob)],INK,4)
        p.line([(x//2,-21),(x,-11),(x+st*3,-4-p.bob),(x+st*3+3,-3-p.bob)],r+2,2)
        p.line([(x,-11),(x-4,-8),(x-5,-5)],r+1)
    p.poly([(-4,-37),(3,-37),(8,-31),(7,-23),(3,-16),(-3,-17),(-8,-25),(-7,-32)],r+1)
    p.poly([(-3,-34),(2,-34),(4,-29),(3,-22),(-1,-20),(-5,-27)],r+2,None)
    for y in (-31,-26,-22):p.line([(-4,y),(0,y+1),(4,y)],r)
    p.line([(-2,-33),(-3,-29)],r+4)
    p.line([(0,-36),(1,-48),(0,-57)],JADE+1,2)
    for sign in (-1,1):
        for y,w in [(-42,15),(-49,11)]:
            p.poly([(0,y),(sign*(w-5),y-7),(sign*w,y-8),(sign*(w-2),y-2),(sign*6,y+1)],JADE+1)
            p.line([(sign*2,y-1),(sign*(w-2),y-6)],JADE+3)
    for x,y in [(-3,-58),(1,-61),(4,-57)]:p.plate(x,y,2,3,core.COAL)
    if not p.back:
        if p.side:p.line([(-6,-30),(-5,-30)],INK,2)
        else:
            for x in (-4,3):p.line([(x,-30),(x+1,-30)],INK)
    if p.side:
        # Foreshorten the crown/root without resampling its pixels.
        p.line([(4,-34),(6,-29),(4,-23)],r)
    return p.finish()


def pearl(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    # Living nacre orb, borne by two curling vapor feet; no people silhouette.
    for sign in (-1,1):
        st=s*sign
        p.line([(sign*5,-14),(sign*(10+st),-7),(sign*(14+st),-4),(sign*17,-7)],r,4)
        p.line([(sign*5,-14),(sign*(10+st),-7),(sign*(14+st),-4),(sign*17,-7)],r+3,2)
    pts=[(-6,-36),(4,-37),(11,-33),(15,-26),(14,-18),(8,-12),(-2,-11),(-10,-16),(-13,-24),(-11,-31)]
    p.poly(pts,r+1)
    p.poly([(-6,-34),(3,-35),(9,-31),(11,-24),(8,-17),(1,-14),(-6,-17),(-10,-24)],r+2,None)
    p.poly([(-5,-32),(2,-33),(7,-29),(7,-23),(1,-20),(-6,-23),(-8,-28)],r+3,None)
    p.line([(-5,-30),(-2,-32),(2,-31)],r+5,2)
    p.line([(-7,-18),(0,-15),(7,-18)],CERAMIC+3)
    if p.back:p.line([(4,-31),(9,-26),(8,-20)],r+4)
    elif p.side:p.line([(-10,-25),(-8,-25)],INK,2)
    else:
        for x in (-6,5):p.line([(x,-25),(x+1,-25)],INK,2)
    return p.finish()


def jiao(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.9
    if p.side:
        # Long serpentine spine with a curled tail and four short clawed limbs.
        path=[(-11,-29),(-7,-23),(0,-25),(7,-23),(12,-19),(17,-20)]
        for x,st in [(-6,-s),(10,s)]:paw(p,[(x,-21),(x-3,-12),(x+st*2,-6-p.bob)],r,2)
        p.line(path,INK,9);p.line(path,r+1,7)
        p.line([(x,y-2) for x,y in path],r+3,2)
        p.line([(x,y+2) for x,y in path[:-1]],GOLD+3,2)
        p.line([(14,-19),(19,-22),(21,-29),(19,-34)],INK,4)
        p.line([(14,-19),(19,-22),(21,-29),(19,-34)],r+2,2)
        for x,st in [(-8,s),(8,-s)]:paw(p,[(x,-20),(x-2,-10),(x+st*2,-3-p.bob)],r+2,2)
        p.poly([(-13,-24),(-16,-32),(-14,-40),(-10,-42),(-6,-36),(-6,-28)],r+2)
        p.poly([(-13,-40),(-18,-40),(-21,-36),(-21,-32),(-15,-31),(-9,-35)],r+2)
        p.line([(-20,-33),(-15,-33)],INK)
        p.line([(-17,-37),(-16,-37)],GOLD+4,2)
        p.line([(-11,-40),(-9,-47),(-11,-50)],GOLD+3,2)
        p.line([(-10,-45),(-6,-47)],GOLD+3)
        p.line([(-17,-33),(-21,-29),(-20,-25)],GOLD+4)
        for x,y in [(-6,-27),(2,-29),(10,-25)]:p.poly([(x-2,y),(x,y-5),(x+2,y+1)],JADE+2)
    else:
        path=[(0,-40),(-7,-32),(-7,-23),(4,-19),(8,-12),(4,-8),(-3,-10)]
        for sign in (-1,1):
            for y,st in [(-30,-s),(-16,s)]:paw(p,[(sign*4,y),(sign*12,y+6),(sign*(14+st),y+10)],r+1,2)
        p.line(path,INK,11);p.line(path,r+1,9)
        p.line([(x-2,y) for x,y in path],r+3,2)
        p.line([(x+2,y) for x,y in path],GOLD+3,2)
        for sign in (-1,1):
            p.line([(sign*5,-43),(sign*8,-52),(sign*6,-56)],GOLD+3,2)
            p.line([(sign*8,-51),(sign*12,-53)],GOLD+3)
        p.poly([(-5,-47),(5,-47),(9,-43),(8,-35),(4,-31),(-4,-31),(-8,-35),(-9,-43)],r+2)
        if not p.back:
            for sign in (-1,1):
                p.line([(sign*6,-41),(sign*4,-40)],GOLD+4,2)
                p.line([(sign*5,-34),(sign*13,-30),(sign*14,-25)],GOLD+4)
            p.poly([(-4,-37),(4,-37),(5,-32),(0,-29),(-5,-32)],r+3)
            p.line([(-3,-32),(3,-32)],INK)
        else:
            p.line([(0,-45),(0,-35)],JADE+3,3)
            for y in (-42,-37):p.line([(-3,y),(3,y)],r)
    if flying:
        # Flight is a suspended sinuous body, with a visible gap under the claws.
        p.im=p.im.transform(p.im.size,Image.Transform.AFFINE,(1,0,0,0,1,9+phase*2),resample=Image.Resampling.NEAREST)
    return p.finish()


def painter(cid,flying=False):
    mammals={'sterling-squirrel':'squirrel','sterling-hare':'hare','sterling-stag':'stag','bramble-ox':'ox'}
    if cid in mammals:return lambda f,p:mammal(f,p,mammals[cid])
    if cid in ('hull-mite','ore-tick'):return lambda f,p:arthropod(f,p,cid=='ore-tick')
    if cid in FLYERS:return lambda f,p:{'lore-moth':moth,'angry-goose':goose,'flood-jiao':jiao}[cid](f,p,flying)
    return {'hive-lancer':mantis,'ginseng-sprite':root_sprite,'qi-pearl-hopper':pearl}[cid]


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH14 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH14.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        records=[('creatures',c)]
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            records.append(('sheets',dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)))
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch14.py`); native indexed pixel art.\n'
        for key,value in records:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    contact=Image.new('RGB',(6*112,2*112),'#45484a')
    for i,cid in enumerate(BATCH14):
        for j,row in enumerate((0,1)):
            fr=reference(cid,row);contact.paste(fr,((i%6)*112+4+j*52,(i//6)*112),fr)
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST);d=ImageDraw.Draw(out)
        for i,cid in enumerate(BATCH14):d.text(((i%6)*112*scale+2,(i//6)*112*scale+97*scale),cid,fill='#eee8d2')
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
    (JOB/'CREDITS.md').write_text('# Batch 14 review images\n\nExisting references retain their original provenance.\n\n'+''.join(f'- `{n}` — generated by script (`batch14.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    register();review()
    print('Wrote 15 sheets and review images:',JOB)

if __name__=='__main__':main()
