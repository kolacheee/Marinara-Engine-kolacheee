"""Batch 16: nonhuman silhouettes, native indexed pixels, no resampling.
Run with art-tools Python. SPRITE_JOB_DIR selects the review directory.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from inventory import ART
from batch6 import PALETTE, CERAMIC
from batch10 import reference
from batch13 import figure, paw

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites16'))
INK, STEEL, GREEN, WATER, GOLD = 1, 40, 22, 34, 28
BATCH16 = {
    'black-eyed-stray': ['Black-Eyed Stray'],
    'moonsick-stray': ['Moonsick Stray', 'Half-Turned', 'Night Alpha'],
    'ridge-hulk': ['Ridge Hulk', 'Mountain-Back'],
    'brood-apex': ['Brood Apex'],
    'tunnel-lurker': ['Tunnel Lurker', 'Pale Stalker', 'Deep Hunter'],
    'crater-wyrm': ['Crater Wyrm'],
    'tunnel-brood': ['Tunnel Brood', "Swarmmother's Brood"],
    'prism-seraph': ['Prism Seraph'],
    'remembering-light': ['Remembering Light'],
    'derelict-choir': ['Derelict Choir'],
    'cold-spot': ['Cold Spot'],
    'bargain-fiend': ['Bargain Fiend', 'Crossroads Duke'],
}
FLYERS = {'prism-seraph', 'bargain-fiend'}
REFERENCES = dict(zip(BATCH16, ['scorchfang','wolf','bramble-ox','vent-larva','giant-lizard',
    'flood-jiao','tunnel-gnawer','qi-pearl-hopper','lore-moth','static-ghost','weeping-shade','imp']))


def canine(facing,phase,moon=False):
    p=figure(facing,phase);s=p.step;r=STEEL if moon else core.BARK0
    if p.side:
        # Four distinct legs: straight front pasterns, bent rear hocks, tucked abdomen.
        for x,st in [(-7,-s),(11,s)]:
            paw(p,[(x,-22),(x-2,-12),(x+st*2,-5-p.bob)],r,2)
        tail=[(12,-27),(18,-25),(20,-18),(18,-13)] if moon else [(12,-24),(19,-20),(21,-12),(19,-10)]
        p.line(tail,INK,5 if moon else 3);p.line(tail,r+1,3 if moon else 1)
        p.poly([(-13,-31),(-7,-35 if moon else -31),(0,-29),(11,-29),(15,-24),(12,-19),
                (5,-20),(0,-17),(-7,-16),(-12,-21)],r+1)
        p.poly([(-10,-28),(-5,-30),(1,-27),(11,-26),(9,-23),(0,-23),(-4,-19),(-9,-20)],r+2,None)
        if moon:
            p.poly([(-12,-33),(-9,-38),(-7,-33),(-4,-36),(-3,-30),(0,-31),(-2,-25),(-7,-23)],r+3)
        for x,st in [(-9,s),(10,-s)]:
            points=[(x,-22),(x,-12),(x+st*2,-3-p.bob)] if x<0 else [(x,-23),(x-4,-16),(x+1,-10),(x+st*2,-3-p.bob)]
            paw(p,points,r+2,2)
        # Long muzzle and ear anchored to skull; no round feline face.
        p.poly([(-12,-26),(-15,-29),(-21,-30),(-22,-34),(-17,-36),(-13,-39),(-8,-37),(-7,-32)],r+1)
        p.poly([(-19,-33),(-14,-33),(-11,-35),(-10,-31),(-15,-30),(-20,-31)],r+3,None)
        p.poly([(-13,-37),(-13,-44 if moon else -39),(-8,-39),(-8,-34)],r+2)
        if not moon:p.poly([(-9,-36),(-6,-35),(-7,-29),(-10,-31)],r)
        p.line([(-22,-33),(-21,-32)],INK,2);p.line([(-21,-30),(-15,-30)],INK)
        p.line([(-14,-35),(-12,-35)],core.GOLD if moon else INK,2)
        if moon:p.line([(-17,-30),(-17,-28)],CERAMIC+4)
    else:
        for x in (-7,7):paw(p,[(x,-29),(x,-15),(x-s*(1 if x<0 else -1),-7-p.bob)],r,2)
        p.poly([(-5,-39),(5,-39),(10,-29),(8,-19),(4,-14),(-4,-14),(-9,-22),(-10,-30)],r+1)
        p.poly([(-4,-35),(4,-35),(6,-27),(3,-20),(-4,-20),(-6,-28)],r+2,None)
        for x in (-5,5):paw(p,[(x,-23),(x,-12),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,2)
        p.poly([(-7,-30),(-8,-42 if moon else -38),(-3,-37),(3,-37),(8,-42 if moon else -38),(7,-30),(4,-26),(-4,-26)],r+1)
        if p.back:
            p.line([(-4,-35),(0,-32),(4,-35)],r+3)
            p.line([(0,-23),(3,-15),(s*2,-6)],INK,5 if moon else 3)
            p.line([(0,-23),(3,-15),(s*2,-6)],r+2,3 if moon else 1)
        else:
            p.poly([(-4,-32),(4,-32),(5,-26),(2,-22),(-2,-22),(-5,-26)],r+3)
            for x in (-6,4):p.line([(x,-32),(x+2,-32)],core.GOLD if moon else INK,2)
            p.line([(-2,-26),(2,-26)],INK,2)
            if moon:
                for x in (-4,4):p.line([(x,-27),(x,-24)],CERAMIC+4)
    return p.finish()


def grazer(facing,phase):
    p=figure(facing,phase);s=p.step;r=GREEN
    if p.side:
        for x,st in [(-7,-s),(12,s)]:paw(p,[(x,-22),(x,-12),(x+st,-5-p.bob)],r,4)
        p.line([(15,-24),(19,-19),(19,-11)],r,2)
        # Rhino profile: barrel torso, high shoulder, low heavy muzzle, four short columns.
        p.poly([(-13,-29),(-9,-37),(-3,-39),(8,-36),(15,-30),(17,-22),(13,-14),(-5,-13),(-12,-20)],r+1)
        p.poly([(-9,-29),(-6,-34),(2,-35),(11,-31),(13,-24),(10,-19),(-5,-19)],r+2,None)
        for x in (-5,2,9):
            p.poly([(x-4,-32),(x-1,-38),(x+4,-34),(x+3,-25),(x-2,-23)],STEEL+1)
            p.line([(x-2,-31),(x,-35),(x+2,-33)],STEEL+3)
        for x,st in [(-9,s),(11,-s)]:paw(p,[(x,-23),(x,-13),(x+st,-3-p.bob)],r+2,5)
        p.poly([(-11,-31),(-16,-29),(-19,-24),(-22,-22),(-22,-17),(-15,-15),(-10,-20),(-7,-25)],r+1)
        p.poly([(-21,-22),(-20,-33),(-17,-23)],CERAMIC+2)
        p.poly([(-15,-28),(-16,-34),(-12,-31),(-12,-28)],r+3)
        p.line([(-14,-26),(-13,-26)],INK);p.line([(-21,-18),(-18,-18)],r)
    else:
        for x in (-10,10):paw(p,[(x,-26),(x,-14),(x-s*(1 if x<0 else -1),-6-p.bob)],r,4)
        p.poly([(-6,-40),(6,-40),(13,-34),(15,-25),(11,-15),(-11,-15),(-15,-25),(-13,-34)],r+1)
        for x in (-7,0,7):
            p.poly([(x-4,-32),(x,-41),(x+4,-32),(x+3,-21),(x-3,-21)],STEEL+1)
            p.line([(x,-38),(x-1,-26)],STEEL+3)
        for x in (-7,7):paw(p,[(x,-21),(x,-12),(x+s*(1 if x<0 else -1),-3-p.bob)],r+2,5)
        if p.back:p.line([(0,-20),(s,-8)],r,2)
        else:
            p.poly([(-7,-29),(7,-29),(9,-19),(6,-13),(-6,-13),(-9,-19)],r+2)
            p.poly([(-3,-20),(0,-34),(3,-20),(0,-17)],CERAMIC+2)
            for x in (-7,6):p.line([(x,-25),(x+1,-25)],INK)
    return p.finish()


def predator(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    if p.side:
        tail=[(10,-17),(17,-15),(20,-9),(18,-4),(14,-5)]
        p.line(tail,INK,5);p.line(tail,r+1,3)
        for x,st in [(-6,-s),(8,s)]:paw(p,[(x,-18),(x+4,-11),(x+st*2,-5-p.bob)],r,2)
        p.poly([(-12,-22),(-6,-28),(3,-26),(11,-22),(13,-17),(7,-12),(-4,-13),(-10,-16)],r+1)
        p.poly([(-9,-21),(-4,-24),(4,-22),(9,-19),(6,-16),(-5,-16)],r+3,None)
        for x in (-3,2,7):p.line([(x,-24),(x+2,-20),(x,-15)],r)
        for x,st in [(-8,s),(7,-s)]:
            paw(p,[(x,-18),(x+3,-10),(x-2+st*2,-3-p.bob)],r+2,2)
        # Extended carapace, separate mandibles and jointed crawling limbs.
        p.poly([(-20,-25),(-14,-32),(-5,-32),(0,-28),(-4,-22),(-13,-19),(-20,-20)],r+1)
        p.line([(-17,-25),(-12,-29),(-6,-29)],r+3,2)
        for y in (-21,-17):p.line([(-18,y),(-22,y+2),(-20,y+4)],CERAMIC+3,2)
        p.line([(-17,-23),(-14,-23)],core.FIRE)
    else:
        for sign in (-1,1):
            for y,st in [(-25,-s),(-14,s)]:
                paw(p,[(sign*5,y),(sign*12,y+5),(sign*(11+st*2),y+10-p.bob)],r,2)
        p.line([(0,-17),(s*3,-8),(5+s,-3)],INK,5);p.line([(0,-17),(s*3,-8),(5+s,-3)],r+2,3)
        p.poly([(-5,-36),(5,-36),(9,-28),(7,-18),(3,-12),(-3,-12),(-7,-18),(-9,-28)],r+1)
        p.poly([(-3,-32),(3,-32),(5,-24),(2,-17),(-2,-17),(-5,-24)],r+3,None)
        for y in (-28,-23,-18):p.line([(-5,y),(0,y+2),(5,y)],r)
        p.poly([(-8,-36),(0,-40),(8,-36),(11,-30),(8,-25),(-8,-25),(-11,-30)],r+2)
        if not p.back:
            for x in (-7,6):p.line([(x,-32),(x+1,-32)],core.FIRE)
            for sign in (-1,1):p.line([(sign*7,-27),(sign*9,-23),(sign*5,-21)],CERAMIC+3,2)
        else:p.line([(-6,-34),(0,-36),(6,-34)],r+4)
    return p.finish()


def salamander(facing,phase):
    p=figure(facing,phase);s=p.step;r=CERAMIC
    if p.side:
        # Low cylindrical trunk, four short splayed limbs and a tapering tail.
        p.poly([(9,-16),(16,-13),(20,-8),(22,-2),(18,-5),(12,-8),(6,-9)],r+1)
        p.line([(12,-13),(17,-10),(20,-5)],r+3)
        for x,st in [(-8,-s),(8,s)]:paw(p,[(x,-13),(x+4,-8),(x+st*2,-4-p.bob)],r,1)
        p.poly([(-12,-15),(-8,-20),(3,-20),(11,-17),(13,-13),(9,-9),(-6,-9),(-12,-11)],r+1)
        p.poly([(-9,-15),(-6,-18),(4,-18),(10,-15),(7,-12),(-7,-12)],r+3,None)
        for x,st in [(-9,s),(8,-s)]:
            paw(p,[(x,-13),(x+4,-8),(x-2+st*2,-3-p.bob)],r+2,1)
            for toe in (-1,1):p.line([(x-2+st*2,-3-p.bob),(x-3+st*2+toe,-2-p.bob)],r+3)
        p.poly([(-21,-18),(-15,-20),(-9,-17),(-10,-12),(-17,-10),(-22,-12),(-23,-15)],r+2)
        p.line([(-21,-14),(-17,-13),(-12,-14)],r)
        p.line([(-19,-17),(-18,-17)],WATER+1)
    else:
        for sign in (-1,1):
            for y,st in [(-24,-s),(-13,s)]:
                paw(p,[(sign*4,y),(sign*10,y+3),(sign*(11+st),y+6-p.bob)],r+1,1)
        p.poly([(-3,-15),(3,-15),(4,-10),(3+s,-5),(s,-2),(-1,-7)],r+1)
        p.poly([(-4,-30),(4,-30),(6,-23),(5,-13),(2,-9),(-2,-9),(-5,-13),(-6,-23)],r+2)
        p.line([(0,-27),(1,-13)],r+3,3)
        p.poly([(-8,-34),(0,-36),(8,-34),(10,-30),(7,-26),(-7,-26),(-10,-30)],r+2)
        if not p.back:
            for x in (-6,5):p.line([(x,-32),(x+1,-32)],WATER+1)
            p.line([(-6,-28),(0,-27),(6,-28)],r)
        else:p.line([(-5,-32),(0,-33),(5,-32)],r+4)
    return p.finish()


def wyrm(facing,phase):
    p=figure(facing,phase);s=p.step;r=core.RUST;p.sx=.9
    path=[(18,-4),(20,-10),(15,-15),(2+s,-13),(-7,-10),(-14,-14),(-12,-22),(-4,-26),(4,-31),(3,-39),(-5,-42)]
    if p.side:path=[(20,-4),(18,-10),(9,-12),(0,-10),(-7,-13),(-5,-20),(3+s,-24),(4,-31),(-4,-37),(-13,-35)]
    p.line(path,INK,9);p.line(path,r,7);p.line([(x-1,y-1) for x,y in path],r+2,3)
    for x,y in path[2:7]:p.line([(x-2,y-2),(x,y+2)],r+3)
    hx,hy=path[-1]
    for x in (-3,3):p.poly([(hx+x,hy),(hx+x-2,hy-9),(hx+x+2,hy-6),(hx+x+3,hy)],CERAMIC+2)
    p.poly([(hx-6,hy-4),(hx+5,hy-4),(hx+7,hy+1),(hx+3,hy+7),(hx-5,hy+7),(hx-8,hy+2)],r+1)
    if not p.back:
        p.line([(hx-6,hy+4),(hx+3,hy+5)],INK)
        for x in (-4,3):p.line([(hx+x,hy),(hx+x+1,hy)],GOLD+4)
        p.line([(hx-5,hy+5),(hx-5,hy+8)],CERAMIC+4)
    else:p.line([(hx-3,hy-2),(hx,hy+1),(hx+3,hy-2)],r+3)
    return p.finish()


def brood(facing,phase):
    p=figure(facing,phase);s=p.step
    # Five separate rats with long bare tails, rounded ears and pointed snouts.
    for i,(cx,cy) in enumerate([(-7,-26),(9,-24),(-13,-11),(2,-9),(14,-5)]):
        st=s*(1 if i%2 else -1);r=core.ASH0 if i%2 else core.BARK0
        if p.side:
            p.line([(cx+3,cy-3),(cx+8,cy-1),(cx+7+st,cy+2)],core.RUST)
            for x in (-3,3):p.line([(cx+x,cy),(cx+x+st,cy+3-p.bob)],r+2,2)
            p.poly([(cx-5,cy-3),(cx-2,cy-7),(cx+3,cy-6),(cx+5,cy-2),(cx+2,cy+1),(cx-4,cy+1),(cx-8,cy-1)],r+1)
            p.line([(cx-1,cy-5),(cx+2,cy-4)],r+3)
            p.poly([(cx-5,cy-4),(cx-5,cy-7),(cx-2,cy-7),(cx-2,cy-4)],r+2)
            p.line([(cx-6,cy-2),(cx-6,cy-2)],INK)
        else:
            p.line([(cx+2,cy),(cx+6,cy+3),(cx+6+st,cy+5)],core.RUST)
            for x in (-3,3):p.line([(cx+x,cy-2),(cx+x+st,cy+2-p.bob)],r+2)
            p.poly([(cx-3,cy-7),(cx+3,cy-7),(cx+4,cy-2),(cx,cy+2),(cx-4,cy-2)],r+1)
            for x in (-3,2):p.poly([(cx+x-1,cy-6),(cx+x-1,cy-9),(cx+x+1,cy-9),(cx+x+2,cy-6)],r+2)
            p.line([(cx,cy-6),(cx,cy-2)],r+3)
            if not p.back:
                for x in (-2,2):p.line([(cx+x,cy-4),(cx+x,cy-4)],INK)
    return p.finish()


def seraph(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=WATER
    # Six faceted crystal wings around a central gem; no humanoid body.
    w=20 if flying else 15
    if p.side:w-=5
    for sign in (-1,1):
        for i in range(3):
            y=-36+i*11;tip=y+([-7,0,6][phase] if flying else s*(i-1))
            p.poly([(sign*3,y),(sign*(w-3),tip-10),(sign*w,tip-8),(sign*(w-2),tip+2),(sign*4,y+7)],r+1)
            p.poly([(sign*4,y),(sign*(w-3),tip-7),(sign*(w-5),tip+1)],r+3,None)
            p.line([(sign*4,y),(sign*(w-3),tip-7)],r+5)
    p.poly([(0,-46),(6,-35),(5,-19),(0,-8),(-5,-19),(-6,-35)],GOLD+1)
    p.poly([(0,-43),(3,-34),(0,-12),(-3,-25)],GOLD+3,None)
    if not p.back:p.poly([(0,-35),(3,-29),(0,-23),(-3,-29)],CERAMIC+4)
    else:p.line([(0,-40),(0,-15)],GOLD)
    for x in (-6,6):p.poly([(x,-10+s),(x+2,-7+s),(x,-4+s),(x-2,-7+s)],r+3)
    return p.finish()


def light(facing,phase):
    p=figure(facing,phase);s=p.step;r=GOLD
    if p.side:p.sx=.8
    p.poly([(-8,-34),(-3,-40),(5,-39),(11,-32),(10,-23),(4,-17),(-4,-18),(-10,-25)],r+1)
    p.poly([(-6,-32),(-2,-37),(4,-36),(7,-31),(5,-24),(-1,-22),(-6,-26)],r+3,None)
    p.poly([(-3,-32),(0,-35),(3,-32),(2,-28),(-2,-27)],r+5,None)
    # Closed orbit, with three deliberate satellites rather than sparkle noise.
    p.line([(-14,-33),(-18,-26),(-14,-17),(-3,-12),(12,-15),(17,-23),(14,-31)],WATER+2,2)
    for x,y in [(-15,-25+s*3),(14,-19-s*3),(s*5,-10)]:
        p.poly([(x,y-3),(x+3,y),(x,y+3),(x-3,y)],WATER+3)
        if not p.back:p.line([(x,y-1),(x,y)],WATER+5)
    if p.back:p.line([(-6,-31),(0,-33),(6,-30)],r)
    return p.finish()


def choir(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.7
    for i,(x,y) in enumerate([(-11,-25),(10,-30),(0,-39)]):
        st=s*(1 if i%2 else -1)
        p.poly([(x-6,y-5),(x-2,y-10),(x+4,y-9),(x+7,y-3),(x+5,y+5),
                (x+6+st,y+18),(x+st,y+13),(x-5,y+16),(x-3,y+6),(x-7,y+1)],r+1)
        p.line([(x-4,y-3),(x-2,y-6),(x+2,y-6)],r+4,2)
        if not p.back:
            for xx in (-3,3):p.line([(x+xx,y-2),(x+xx,y)],INK)
            p.poly([(x-2,y+2),(x+2,y+2),(x+3,y+6),(x,y+9),(x-3,y+6)],INK)
        else:p.line([(x-3,y+1),(x,y+5),(x+3,y+1)],r+2)
    for x in (-8,7):p.line([(x,-15),(x+s*3,-8),(x-2,-4)],r+3,2)
    return p.finish()


def cold(facing,phase):
    p=figure(facing,phase);s=p.step;r=WATER
    if p.side:p.sx=.55
    # A hollow cold-air aperture, with an uninterrupted transparent center.
    path=[(-12,-12),(-17,-22),(-16,-35),(-10,-44),(0,-48),(10,-44),(16,-35),(17,-23),(12,-15),(6,-12)]
    p.line(path,INK,5);p.line(path,r+1,3);p.line([(x-1,y-1) for x,y in path],r+4)
    for sign in (-1,1):
        x=sign*(9+s)
        p.line([(x,-20),(sign*15,-13),(sign*11,-7),(sign*3,-5)],r+2,2)
        p.line([(sign*15,-34),(sign*20,-37),(sign*18,-42)],r+3)
    if p.back:p.line([(-9,-17),(0,-14),(9,-17)],r)
    else:p.line([(-9,-40),(0,-43),(9,-40)],r+5)
    return p.finish()


def fiend(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;r=core.RUST
    # Squat horned, bat-winged familiar: no clothing, weapons, or human limbs.
    spread=20 if flying else 16
    if p.side:spread-=4
    for sign in (-1,1):
        y=[-48,-36,-23][phase] if flying else -38
        p.poly([(sign*5,-27),(sign*10,y-5),(sign*spread,y),(sign*(spread+1),y+13),(sign*12,y+8),(sign*7,-19)],r)
        p.line([(sign*5,-27),(sign*10,y-5),(sign*spread,y)],r+3,2)
        p.line([(sign*10,y-5),(sign*12,y+8)],r+2)
    p.line([(7,-19),(14,-12),(13+s,-6),(7+s,-4)],INK,3);p.line([(7,-19),(14,-12),(13+s,-6),(7+s,-4)],r+2)
    p.poly([(-7,-30),(5,-31),(9,-23),(7,-14),(-5,-13),(-10,-21)],r+1)
    p.poly([(-4,-27),(3,-27),(5,-21),(2,-16),(-4,-18)],r+2,None)
    for x in (-6,6):paw(p,[(x,-18),(x*2,-12),(x*2+s*(1 if x<0 else -1),-6-p.bob if not flying else -10)],r+2,2)
    for sign in (-1,1):p.poly([(sign*4,-34),(sign*9,-44),(sign*9,-37),(sign*6,-30)],CERAMIC+2)
    p.poly([(-8,-34),(0,-38),(8,-34),(7,-27),(2,-22),(-4,-23),(-9,-29)],r+1)
    if p.side:
        p.poly([(-8,-31),(-14,-29),(-12,-25),(-6,-24),(-3,-28)],r+2)
        p.line([(-7,-32),(-5,-32)],GOLD+4)
        p.line([(-11,-26),(-11,-23)],CERAMIC+4)
    elif not p.back:
        for x in (-5,3):p.line([(x,-31),(x+2,-31)],GOLD+4)
        p.line([(-5,-27),(4,-27)],INK)
        for x in (-4,3):p.line([(x,-27),(x,-24)],CERAMIC+4)
    else:p.line([(-4,-33),(0,-29),(4,-33)],r+3)
    return p.finish()


def painter(cid,flying=False):
    return {'black-eyed-stray':lambda f,p:canine(f,p), 'moonsick-stray':lambda f,p:canine(f,p,True),
        'ridge-hulk':grazer,'brood-apex':predator,'tunnel-lurker':salamander,
        'crater-wyrm':wyrm,'tunnel-brood':brood,'prism-seraph':lambda f,p:seraph(f,p,flying),
        'remembering-light':light,'derelict-choir':choir,'cold-spot':cold,
        'bargain-fiend':lambda f,p:fiend(f,p,flying)}[cid]


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH16 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH16.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        records=[('creatures',c)]
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            records.append(('sheets',dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)))
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch16.py`); native indexed pixel art.\n'
        for key,value in records:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    contact=Image.new('RGB',(6*112,2*112),'#45484a')
    for i,cid in enumerate(BATCH16):
        for j,row in enumerate((0,1)):
            fr=reference(cid,row);contact.paste(fr,((i%6)*112+4+j*52,(i//6)*112),fr)
    labels=ImageDraw.Draw(contact)
    for i,cid in enumerate(BATCH16):labels.text(((i%6)*112+2,(i//6)*112+97),cid,fill='#eee8d2')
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
    (JOB/'CREDITS.md').write_text('# Batch 16 review images\n\nExisting references retain their original provenance.\n\n'+''.join(f'- `{n}` — generated by script (`batch16.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    register();review()
    print('Wrote 14 sheets and review images:',JOB)

if __name__=='__main__':main()
