"""Batch 10: fifteen highest-priority unblocked borrowed figures.
Native indexed pixels; run with art-tools Python. SPRITE_JOB_DIR sets review output.
Pickpocket remains blocked by the setting-blind exact-name lookup.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from batch7 import INK, STEEL, LEATHER, JADE, SKIN, BLUE, RED, RUST, LINEN, COLORS
from batch7 import figure, torso, arm, head, belt
from batch9 import blade, cape, hood
from inventory import ART, find, SETTINGS
from inventory9 import audit

JOB=Path(os.environ.get('SPRITE_JOB_DIR',core.JOB.parent/'sprites10'))
BATCH10={
 'shieldsworn':('Shieldsworn','shieldbearer','knight'),
 'hedgewarden':('Hedgewarden','thornling','shambling-mound'),
 'bloodwasp':('Bloodwasp','stinger','giant-wasp'),
 'mercy-abbess':('Mercy Abbess','field-medic','priest'),
 'gate-captain':('Gate Captain','shieldbearer','veteran'),
 'old-thornwood':('Old Thornwood','thornling','treant'),
 'ashmane-hound':('Ashmane Hound','hound','hell-hound'),
 'moor-hound':('Moor Hound','hound','wolf'),
 'rot-preacher':('Rot Preacher','cultist','cult-fanatic'),
 'stormwing':('Stormwing','raptor','giant-eagle'),
 'mire-python':('Mire Python','serpent','constrictor-snake'),
 'burrow-rat':('Burrow Rat','gnawer','rat'),
 'banner-bearer':('Banner Bearer','captain','bandit-captain'),
 'full-moon-brute':('Full-Moon Brute','stalker','werewolf'),
 'camp-healer':('Camp Healer','field-medic','acolyte'),
}
FLYERS={'bloodwasp','stormwing'}


def gait(p,r=LEATHER,spread=5,hip=-25,claws=False):
    """Contact / lifted passing foot / opposite contact, planted feet cancel bob."""
    for near,sign in [(False,1),(True,-1)]:
        st=p.step*sign
        x=sign*(2 if p.side else spread)
        fx=x+st*6 if p.side else x+st
        fy=-2-p.bob+(st*3 if not p.side else 0)-(4 if p.phase==1 and near else 0)
        knee=(x+st*3,-13)
        p.line([(x,hip),knee,(fx,fy-3)],INK,7)
        p.line([(x,hip),knee,(fx,fy-3)],r+(2 if near else 1),5)
        p.poly([(fx-3,fy-5),(fx+2,fy-5),(fx+3,fy),(fx-5,fy),(fx-6,fy-2)],STEEL)
        p.line([(fx-4,fy-2),(fx+1,fy-2)],STEEL+2)
        if claws:
            for dx in (-4,-1,2):p.line([(fx+dx,fy-2),(fx+dx-1,fy)],LINEN+3)


def shield(p,x,y,tall=False):
    w=7;h=24 if tall else 17
    p.poly([(x-w,y-h),(x+w,y-h),(x+w+1,y-7),(x,y),(x-w-1,y-7)],STEEL)
    p.poly([(x-w+2,y-h+2),(x+w-2,y-h+2),(x+w-1,y-8),(x,y-3),(x-w+1,y-8)],BLUE if tall else RED)
    if p.back:
        p.line([(x-3,y-h+6),(x+3,y-h+6),(x+3,y-7),(x-3,y-7)],LEATHER+2,2)
    else:
        p.line([(x,y-h+3),(x,y-5)],LINEN+3,2)
        p.line([(x-4,y-h+8),(x+4,y-h+8)],LINEN+2)
    p.line([(x-w+1,y-h+2),(x-w+2,y-8),(x,y-2)],STEEL+3)


def humans(facing,phase,cid):
    p=figure(facing,phase,list(BATCH10).index(cid)%6);s=p.step
    if cid in ('shieldsworn','gate-captain'):
        captain=cid=='gate-captain'; sh=-56 if captain else -52
        gait(p,STEEL,6)
        if captain:cape(p,sh,12,-17,RED)
        torso(p,sh,11 if captain else 9,STEEL,-24)
        p.poly([(-6,sh+5),(0,sh+9),(7,sh+5),(6,-33),(0,-29),(-6,-33)],STEEL+1,None)
        p.line([(-6,sh+6),(0,sh+10),(6,sh+6)],STEEL+3)
        p.line([(0,sh+12),(0,-33)],STEEL+2)
        for yy in (-33,-29):p.line([(-7,yy),(7,yy)],STEEL+2)
        for xx in (-7,0,7):p.line([(xx,-27),(xx,-19)],BLUE+2,3)
        arm(p,(-9,sh+5),(-13,-35),(-14,-31+s),STEEL,6)
        arm(p,(10,sh+5),(14,-39),(14,-35-s),STEEL,6)
        for xx in (-10,10):p.plate(xx,sh+13,4,10,STEEL)
        x,y=head(p,sh,STEEL)
        p.poly([(x-6,y+4),(x-6,y-3),(x,y-7),(x+5,y-3),(x+6,y+4)],STEEL)
        p.line([(x-4,y-2),(x,y-5),(x+3,y-2)],STEEL+3)
        if p.back:
            p.plate(x,y+12,6,19,STEEL)
            p.line([(x+2,y-3),(x+2,y+8)],STEEL+2)
        else:
            p.poly([(x-6,y+4),(x+5,y+4),(x+4,y+11),(x,y+14),(x-5,y+10)],STEEL)
            p.line([(x-5,y+5),(x+3,y+5)],INK,2)
            p.line([(x,y+7),(x,y+11)],STEEL+3)
            p.poly([(x-4,y-2),(x,y-5),(x+1,y+1),(x-4,y+2)],STEEL+2,None)
            p.line([(x-4,y+8),(x-2,y+9)],STEEL+1)
        if captain:
            p.poly([(x-1,y-7),(x,y-14),(x+4,y-16),(x+7,y-13),(x+6,y-7)],RED)
            p.line([(x+2,y-12),(x+4,y-13),(x+5,y-9)],RED+2,2)
            p.line([(14,-8-s),(14,-73-s)],LEATHER,3)
            p.poly([(11,-72-s),(14,-82-s),(17,-72-s)],STEEL+2)
            shield(p,-13,-20+s)
        else:
            blade(p,14,-35-s,25)
            shield(p,-13,-12+s,True)
        belt(p,-26)
    elif cid in ('mercy-abbess','camp-healer'):
        abbess=cid=='mercy-abbess';sh=-55 if abbess else -45
        gait(p,LEATHER,5)
        if abbess:cape(p,sh,13,-11,LINEN)
        torso(p,sh,10 if abbess else 8,LINEN if abbess else JADE,-25)
        arm(p,(-9,sh+5),(-12,-34),(-13,-29+s),LINEN if abbess else JADE,6)
        arm(p,(9,sh+5),(12,-34),(14,-25-s),LINEN if abbess else JADE,5)
        x,y=head(p,sh,LEATHER,'bun')
        if abbess:
            p.poly([(x-8,y+8),(x-8,y-3),(x-4,y-7),(x+4,y-6),(x+8,y-1),(x+9,y+18),(x+4,y+19),(x+4,y+4),(x-4,y+3),(x-4,y+13)],LINEN)
            p.line([(x-6,y),(x+4,y)],LINEN+4,2)
            if p.back:p.plate(x,y+17,6,20,LINEN)
            for xx in (-6,5):p.line([(xx,sh+7),(xx,-14)],JADE+2,3)
            p.line([(-14,-8+s),(-14,-66+s)],LEATHER,3)
            p.line([(-14,-65+s),(-18,-70+s),(-17,-76+s),(-12,-78+s),(-9,-75+s),(-11,-70+s)],LEATHER+3,2)
        else:
            p.line([(x-5,y+2),(x+5,y+2)],LINEN+3,3)
            p.line([(-6,sh+3),(6,-27)],LEATHER+2,3)
            p.poly([(-7,-33),(4,-33),(7,-24),(6,-13),(-6,-13)],LINEN)
            p.line([(-4,-28),(-4,-17)],LINEN+3,2)
            # Herb bunch and a rolled field dressing, rather than a battle weapon.
            for dx in (-2,1,3):p.line([(-13,-29+s),(-14+dx,-42+s)],JADE+2,2)
            p.line([(-16,-39+s),(-11,-37+s)],JADE+3,3)
            p.plate(5,-21,3,8,LINEN)
        if abbess:
            p.line([(-2,-35),(-3,-17)],LINEN+2)
            p.line([(2,-39),(3,-15)],LINEN+1,2)
            p.line([(-8,-15),(-4,-13)],LINEN+3)
        p.line([(11,-18-s),(11,-23-s),(17,-23-s),(17,-18-s)],LEATHER,2)
        p.plate(14,-8-s,6,12,LEATHER)
        p.line([(14,-18-s),(14,-12-s)],LINEN+3,2)
        p.line([(11,-15-s),(17,-15-s)],LINEN+3,2)
    elif cid=='rot-preacher':
        sh=-51;gait(p,STEEL,5)
        cape(p,sh,13,-12,JADE,True);torso(p,sh,9,JADE,-28)
        arm(p,(-10,sh+6),(-14,-35),(-15,-37+s),JADE,6)
        arm(p,(9,sh+6),(13,-35),(12,-27-s),JADE,6)
        x,y=hood(p,sh,JADE,True)
        if not p.back:
            p.poly([(x-4,y+5),(x+3,y+5),(x+3,y+11),(x,y+14),(x-4,y+11)],LINEN)
            p.line([(x-3,y+7),(x+2,y+7)],INK)
        # Spore shelf grows from the staff, not from the head.
        p.line([(-15,-8+s),(-15,-69+s)],LEATHER,3)
        for xx,yy in [(-15,-67),(-18,-60)]:
            p.poly([(xx-4,yy+s),(xx-3,yy-4+s),(xx+1,yy-5+s),(xx+5,yy+s)],RUST)
            p.line([(xx-3,yy-1+s),(xx+3,yy-1+s)],RUST+3)
        p.plate(12,-22-s,6,12,LEATHER)
        if not p.back:
            p.line([(9,-31-s),(9,-24-s)],LINEN+2,2)
            p.line([(12,-31-s),(16,-30-s)],LINEN+2)
        p.line([(-4,-43),(-3,-35),(-6,-30)],JADE+2)
        p.line([(3,-44),(4,-34)],JADE)
        p.line([(-7,-21),(-3,-17)],JADE+3)
        belt(p,-27)
    else:
        sh=-49;gait(p,LEATHER,6)
        torso(p,sh,10,BLUE,-25)
        arm(p,(-10,sh+6),(-14,-33),(-14,-25+s),BLUE,5)
        arm(p,(9,sh+5),(13,-34),(17,-43-s),BLUE,5)
        x,y=head(p,sh,LEATHER)
        p.poly([(x-7,y+2),(x-5,y-5),(x+3,y-6),(x+6,y+2)],STEEL)
        p.line([(x-7,y+2),(x+6,y+2)],STEEL+3,2)
        p.line([(-5,sh+3),(7,-26)],RED+2,4);belt(p,-25)
        p.line([(17,-3),(17,-81)],LEATHER,3)
        p.poly([(15,-81),(17,-86),(19,-81)],LEATHER+3)
        p.poly([(18,-78),(7,-78),(2,-74),(2+s,-53),(8,-57),(18,-56)],RED)
        p.line([(17,-76),(9,-76),(5,-73),(5+s,-59)],RED+3)
        p.poly([(11,-70),(14,-67),(11,-62),(8,-65)],LINEN+2)
        p.line([(6,-73),(6+s,-63)],RED+1,2)
        p.line([(1,-39),(5,-37),(5,-29)],BLUE+2)
        p.line([(17,-45-s),(17,-41-s)],SKIN+2,3)
    return p.finish()


def trees(facing,phase,elder=False):
    p=figure(facing,phase);p.sx=.82 if p.side else 1;s=p.step
    sh=-58 if elder else -43;w=12 if elder else 10
    # Separate root legs, with two toes each and clear air below the trunk.
    for sign in (-1,1):
        x=sign*(5 if not p.side else 3);st=s*sign
        fx=x+(st*5 if p.side else st*2);fy=-3-p.bob+(st*3 if not p.side else 0)
        if phase==1 and sign<0:fy-=4
        p.line([(x,-26),(x+sign*2,-15),(fx,fy-3)],INK,8)
        p.line([(x,-26),(x+sign*2,-15),(fx,fy-3)],LEATHER+1,6)
        for dx in (-4,3):p.line([(fx,fy-5),(fx+dx,fy)],LEATHER+2,3)
    p.poly([(-w,-19),(-w+2,sh+10),(-7,sh),(4,sh-2),(w,sh+6),(w-2,-29),(w+1,-18),(3,-21),(-3,-17)],LEATHER)
    p.poly([(-w+3,-23),(-7,sh+7),(-3,sh+3),(0,-25),(-4,-22)],LEATHER+2,None)
    for xx in (-4,5):p.line([(xx,sh+13),(xx-2,-35),(xx+1,-25)],LEATHER)
    for sign in (-1,1):
        x=sign*(w-1)
        pts=[(x,sh+12),(sign*16,sh+23),(sign*17,-22+sign*s*3)]
        p.line(pts,INK,7);p.line(pts,LEATHER+1,5)
        for dx in (-3,3):p.line([(sign*17,-25+sign*s*3),(sign*17+dx,-17+sign*s*3)],LEATHER+2,2)
        # Woody branch crown (elder) versus clipped leafy hedge shoulders.
        by=sh-9 if elder else sh+1
        p.line([(sign*6,sh+8),(sign*12,by),(sign*16,by-9)],INK,4)
        p.line([(sign*6,sh+8),(sign*12,by),(sign*16,by-9)],LEATHER+2,2)
        p.line([(sign*12,by),(sign*20,by-3)],LEATHER+1,3)
        for xx,yy in [(sign*17,by-5),(sign*10,sh+7),(sign*14,sh+17)]:
            p.poly([(xx-5,yy),(xx-3,yy-5),(xx+1,yy-7),(xx+5,yy-3),(xx+4,yy+2),(xx,yy+4)],JADE)
            p.line([(xx-3,yy-2),(xx,yy-4),(xx+2,yy-2)],JADE+2,2)
        for yy in (sh+19,-31):p.poly([(sign*w,yy),(sign*(w+5),yy-3),(sign*(w+1),yy+4)],LEATHER+3)
    if elder:
        p.poly([(-7,sh+6),(-7,sh-15),(-3,sh-18),(2,sh-16),(7,sh-12),(7,sh+8)],LEATHER)
        p.line([(-4,sh-13),(-3,sh+4)],LEATHER+3,2)
    else:
        p.plate(0,sh+9,8,17,JADE)
        p.poly([(-8,sh-2),(-6,sh-9),(0,sh-5),(5,sh-10),(8,sh-2)],JADE)
    if not p.back:
        yy=sh-1 if elder else sh+2
        for xx in ([-5] if p.side else [-5,3]):
            p.line([(xx,yy),(xx+2,yy)],INK,3);p.line([(xx,yy),(xx+1,yy)],core.GOLD)
        p.line([(-4,yy+6),(-1,yy+8),(4,yy+5)],INK,2)
    else:p.line([(2,sh+2),(0,sh+15),(3,-27)],LEATHER+2,2)
    return p.finish()


def paw(p,x,y,st,r):
    dx=st*4 if p.side else 0
    fy=y-p.bob+(st*3 if not p.side else 0)-(3 if p.phase==1 and x<0 else 0)
    p.line([(x,y-14),(x+dx//2,y-7),(x+dx,fy-2)],INK,5)
    p.line([(x,y-14),(x+dx//2,y-7),(x+dx,fy-2)],r+(2 if y==-2 else 1),3)
    p.line([(x+dx-2,fy),(x+dx+2,fy)],r+3,3)


def canine_head(p,x,y,r,rat=False):
    """Profile ears share the cheek contour immediately behind the eye."""
    if p.side:
        p.poly([(x-7,y-8),(x+3,y-9),(x+6,y-3),(x+4,y+5),(x-6,y+8),(x-14,y+5),(x-15,y+1),(x-8,y-2)],r)
        p.poly([(x-6,y-5),(x+1,y-6),(x+2,y),(x-5,y+4),(x-12,y+3)],r+2,None)
        if rat:p.plate(x+1,y-5,4,8,r)
        else:p.poly([(x-1,y-6),(x,y-16),(x+5,y-9),(x+5,y-3)],r)
        p.line([(x+1,y-10),(x+3,y-7)],r+3,2)
        p.line([(x-7,y-3),(x-5,y-3)],INK,2)
        p.line([(x-7,y-4),(x-6,y-4)],LINEN+4)
        p.line([(x-5,y-7),(x-1,y-6)],r+3)
        p.line([(x-11,y+3),(x-6,y+4)],r+3)
        p.line([(x-14,y+1),(x-13,y+3)],INK,2)
        p.line([(x-10,y+6),(x-4,y+6)],INK)
        if rat:
            for xx in (-9,-6):p.line([(x+xx,y+6),(x+xx,y+10)],LINEN+4,2)
    else:
        for sign in (-1,1):
            if rat:p.plate(x+sign*7,y-4,4,9,r)
            else:p.poly([(x+sign*4,y-6),(x+sign*9,y-17),(x+sign*11,y-5)],r)
        p.poly([(x-7,y-8),(x+6,y-8),(x+9,y-2),(x+6,y+6),(x+3,y+11),(x-3,y+11),(x-6,y+6),(x-9,y-2)],r)
        p.poly([(x-4,y-5),(x+3,y-5),(x+3,y+2),(x+5,y+6),(x,y+9),(x-5,y+6)],r+2,None)
        for xx in (-5,3):
            p.line([(x+xx,y),(x+xx+1,y)],INK,2)
            p.line([(x+xx,y-1),(x+xx,y-1)],LINEN+3)
        p.poly([(x-3,y+3),(x,y+1),(x+3,y+3),(x+3,y+6),(x-3,y+6)],r+3,None)
        p.line([(x-5,y-5),(x-1,y-6)],r+3)
        for sign in (-1,1):p.line([(x+sign*7,y-11),(x+sign*8,y-7)],r+2)
        p.line([(x-2,y+7),(x+2,y+7)],INK,2)
        if rat:
            for xx in (-2,1):p.line([(x+xx,y+10),(x+xx,y+14)],LINEN+4)


def dogs(facing,phase,ash=False):
    p=figure(facing,phase);p.sx=1;s=p.step;r=RUST if ash else LEATHER
    top=-38 if ash else -29
    if p.back:
        # Ears and rear skull above the back; no muzzle or eyes at all.
        for sign in (-1,1):p.poly([(sign*4,top+4),(sign*7,top-13),(sign*10,top+1)],r)
        p.plate(0,top+12,7,18,r)
    if not p.back:
        p.line([(12,-18),(19,-21),(20,-29+s)],INK,4)
        p.line([(12,-18),(19,-21),(20,-29+s)],r+2,2)
    for x,st in [(-8,-s),(10,s)]:paw(p,x,-6,st,r)
    p.poly([(-13,-18),(-12,top+6),(-6,top),(7,top),(14,top+6),(16,-19),(10,-12),(-7,-12)],r)
    p.poly([(-9,top+7),(-5,top+3),(6,top+3),(11,top+8),(7,-18),(-8,-19)],r+2,None)
    for x,st in [(-10,s),(10,-s)]:paw(p,x,-2,st,r)
    if ash:
        # Ragged charcoal mane widens neck, with ember tips, never detached ears.
        xx=-5 if p.side else 0;yy=top+7
        p.poly([(xx-11,yy+10),(xx-13,yy),(xx-9,yy-4),(xx-8,yy-9),(xx-3,yy-6),
                (xx+1,yy-11),(xx+6,yy-4),(xx+10,yy-5),(xx+12,yy+4),(xx+8,yy+13),(xx,yy+17)],STEEL)
        for dx in (-7,0,7):p.line([(xx+dx,yy),(xx+dx+2,yy+6)],RUST+3,2)
    if not p.back:canine_head(p,-6 if p.side else 0,top+7,r)
    else:
        p.line([(-4,top+6),(0,top+10),(4,top+6)],r+3,2)
        p.line([(0,-16),(2,-8),(6+s,-3)],r,5)
        p.line([(0,-16),(2,-8),(6+s,-3)],r+2,3)
    return p.finish()


def rat(facing,phase):
    p=figure(facing,phase);p.sx=1;s=p.step;r=LEATHER
    if p.back:
        for sign in (-1,1):p.plate(sign*5,-25,3,7,r)
        p.plate(0,-22,5,9,r)
    tail=[(7,-14),(16,-11),(18,-5+s),(13,-3),(10,-5)]
    if not p.back:p.line(tail,INK,3);p.line(tail,core.ASH2)
    for x,st in [(-7,-s),(8,s)]:paw(p,x,-5,st,r)
    p.poly([(-10,-13),(-10,-23),(-5,-30),(3,-32),(10,-27),(12,-17),(8,-10),(-6,-10)],r)
    p.poly([(-7,-22),(-3,-28),(3,-29),(8,-24),(6,-17),(-5,-17)],r+2,None)
    for x,st in [(-8,s),(8,-s)]:paw(p,x,-2,st,r)
    if not p.back:canine_head(p,-4 if p.side else 0,-20,r,True)
    else:
        p.line([(-4,-25),(2,-26),(7,-22)],r+3)
        p.line([(0,-13),(1,-7),(6+s,-3),(13,-4)],INK,3)
        p.line([(0,-13),(1,-7),(6+s,-3),(13,-4)],core.ASH2)
    return p.finish()


def brute(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    gait(p,r,8,-27,claws=True)
    p.poly([(-14,-30),(-17,-49),(-12,-61),(-6,-65),(7,-65),(15,-57),(17,-43),(11,-27),(3,-22),(-6,-24)],r)
    p.poly([(-11,-48),(-9,-58),(-4,-61),(0,-52),(-1,-33),(-7,-31)],r+2,None)
    for sign in (-1,1):
        p.poly([(sign*2,-57),(sign*9,-56),(sign*12,-48),(sign*6,-45),(sign*2,-48)],r+2,None)
        p.line([(sign*3,-54),(sign*8,-53)],r+3)
        for yy in (-41,-36):p.line([(sign*3,yy),(sign*7,yy-1)],r+1,2)
        p.line([(sign*13,-55),(sign*17,-39),(sign*16,-24+sign*s*3)],INK,9)
        p.line([(sign*13,-55),(sign*17,-39),(sign*16,-24+sign*s*3)],r+1,7)
        for dx in (-3,0,3):p.line([(sign*16+dx,-25+sign*s*3),(sign*16+dx-1,-18+sign*s*3)],LINEN+3,2)
        p.poly([(sign*8,-58),(sign*17,-64),(sign*15,-52),(sign*20,-49),(sign*13,-44)],r)
    if p.back:
        p.poly([(-8,-60),(-10,-74),(-6,-84),(-2,-77),(5,-78),(9,-85),(11,-69),(6,-59)],r)
        p.line([(-4,-71),(0,-67),(4,-71)],r+2,2)
        p.line([(0,-57),(0,-37)],r+3,2)
    else:
        canine_head(p,-3 if p.side else 0,-66,r)
        if not p.side:
            p.poly([(-4,-61),(0,-63),(4,-61),(5,-57),(2,-54),(-3,-55),(-5,-58)],r+3)
            p.line([(-2,-59),(2,-59)],INK,2)
            p.line([(-4,-55),(4,-55)],INK,2)
            for xx in (-3,2):p.line([(xx,-55),(xx,-52)],LINEN+4)
            p.line([(-5,-51),(0,-47),(5,-51)],r+1,3)
        if p.side:
            p.line([(-13,-60),(-12,-56)],LINEN+4,2)
    p.poly([(-10,-29),(10,-29),(11,-19),(6,-20),(3,-16),(-1,-20),(-6,-17),(-11,-21)],LEATHER)
    return p.finish()


def python(facing,phase):
    p=figure(facing,phase);p.sx=.94;s=p.step

    def tube(points,width=7):
        # Continuous belly edge and dorsal ridge separate each turn at native size.
        p.line(points,INK,width+2)
        p.line(points,JADE+1,width)
        p.line([(x,y+2) for x,y in points],LEATHER+3,2)
        p.line([(x,y-2) for x,y in points],JADE+2,2)

    if p.side:
        # Forward head, upright neck, then a long horizontal S to a tapered tail.
        tube([(-9,-25),(-1,-30),(10+s,-29),(17+s,-24),(16+s,-19),
              (9,-16),(-2-s,-16),(-7-s,-11),(-4-s,-6),(7,-5),(15+s,-8)])
        p.line([(15+s,-8),(19,-12),(20,-17)],INK,4)
        p.line([(15+s,-8),(19,-12),(20,-17)],JADE+2,2)
        tube([(-9,-25),(-7,-34),(-8,-42),(-12,-46)],8)
        # Broad, low python skull; a separate pale lower jaw, not a mammal muzzle.
        p.poly([(-19,-54),(-12,-55),(-6,-51),(-6,-45),(-12,-42),
                (-21,-44),(-22,-48)],JADE)
        p.poly([(-19,-52),(-12,-53),(-8,-50),(-10,-47),(-20,-47)],JADE+2,None)
        p.line([(-19,-52),(-14,-53),(-11,-51)],JADE+3)
        p.poly([(-21,-47),(-15,-46),(-8,-47),(-10,-43),(-18,-43),(-21,-44)],LEATHER+3)
        p.line([(-21,-47),(-15,-47),(-10,-48)],INK)
        p.line([(-16,-50),(-13,-50)],INK,3)
        p.poly([(-17,-51),(-14,-51),(-14,-49),(-17,-49)],core.GOLD,None)
        p.line([(-15,-51),(-15,-49)],INK)
        p.line([(-21,-49),(-20,-49)],INK)
        for x,y in [(7+s,-29),(13+s,-20),(-1-s,-8)]:
            p.line([(x-1,y-2),(x+1,y)],JADE,2)
    else:
        # Two broad open coils: their transparent centres survive at 1x.
        tube([(-9,-22),(-16+s,-26),(-17+s,-32),(-11,-36),(5,-36),
              (15-s,-32),(17-s,-26),(12,-22),(1,-21),(-9,-22)])
        tube([(9,-18),(16-s,-15),(18-s,-9),(12,-4),(-4,-3),
              (-16+s,-6),(-18+s,-12),(-13,-17),(-4,-18),(9,-18)])
        p.line([(12,-4),(18,-3),(21,-7)],INK,3)
        p.line([(12,-4),(18,-3),(21,-7)],JADE+2)
        # A narrow raised neck leaves the coil openings visible on both sides.
        neck=[(5,-18),(7,-27),(4,-35),(0,-42),(0,-49)]
        tube(neck,8)
        if p.back:
            p.poly([(-8,-54),(-7,-59),(-3,-62),(4,-62),(8,-58),
                    (8,-52),(4,-48),(-4,-48)],JADE)
            p.poly([(-6,-55),(-5,-58),(-2,-60),(3,-60),(5,-57),
                    (4,-52),(1,-50),(-3,-51)],JADE+2,None)
            p.line([(-4,-58),(0,-60),(3,-59)],JADE+3)
            p.line([(1,-49),(4,-37),(7,-28)],JADE,3)
        else:
            p.line([(1,-45),(1,-37),(5,-27),(3,-20)],LEATHER+3,4)
            for y,x in [(-42,0),(-38,1),(-33,3),(-28,4),(-23,3)]:
                p.line([(x-1,y),(x+2,y)],LEATHER+1)
            p.poly([(-9,-57),(-6,-61),(5,-61),(9,-57),(10,-51),
                    (6,-46),(-6,-46),(-10,-51)],JADE)
            p.poly([(-7,-57),(-4,-59),(3,-59),(7,-56),(5,-52),
                    (-5,-52)],JADE+2,None)
            p.line([(-4,-59),(2,-59),(5,-57)],JADE+3)
            p.poly([(-8,-51),(-4,-50),(4,-50),(8,-51),(6,-47),
                    (2,-45),(-3,-45),(-7,-48)],LEATHER+3)
            p.line([(-8,-51),(-4,-50),(4,-50),(8,-51)],INK)
            p.line([(-4,-47),(3,-47)],LEATHER+4)
            for x in (-7,5):
                p.line([(x,-55),(x+2,-55)],INK,3)
                p.poly([(x,-56),(x+2,-56),(x+2,-54),(x,-54)],core.GOLD,None)
                p.line([(x+1,-56),(x+1,-54)],INK)
            for x in (-3,3):p.line([(x,-52),(x,-52)],JADE)
        for x,y in [(-13+s,-30),(12-s,-30),(-12+s,-8),(12-s,-9)]:
            p.line([(x-1,y-2),(x+1,y)],JADE,2)
    return p.finish()


def wasp(facing,phase,flying=False):
    p=figure(facing,phase);p.sx=1;s=p.step;y=-45 if flying else -29
    # Narrow blood-red abdomen and a pinched waist distinguish the Queen-Guard.
    for sign in (-1,1):
        for i in range(3):
            st=s*sign*(1 if i%2==0 else -1)
            x=sign*4 if not p.side else -9+i*6
            if p.side:
                pts=[(x,y+i*3),(x+sign*6,y+9),(x+sign*8+st*3,y+15-p.bob-(3 if phase==1 and sign<0 else 0))]
            else:
                yy=y-3+i*7
                pts=[(x,yy),(sign*(13+i),yy+2),(sign*(16+i),yy+6+st*3-p.bob)]
            p.line(pts,INK,3);p.line(pts,RED+3)
    if p.side:
        p.poly([(-1,y),(5,y-9),(13,y-10),(18,y-4),(17,y+4),(9,y+8),(3,y+4)],RED)
        p.line([(8,y-7),(13,y-7),(15,y-3)],RED+3,2)
        p.line([(9,y-9),(8,y+6)],INK,2)
        p.line([(16,y+4),(20,y+10)],INK,2)
        p.plate(-5,y+4,5,12,RED)
        wy=[-25,-15,-31][phase] if flying else -20
        for dx in (0,5):
            p.poly([(-5,y-3),(2+dx,y+wy),(6+dx,y+wy-1),(8+dx,y+wy+3),(0,y-1)],STEEL)
            p.line([(-3,y-5),(5+dx,y+wy+2)],STEEL+3)
        p.plate(-13,y,5,11,RED)
        p.line([(-16,y-9),(-18,y-17),(-15,y-20)],INK)
        p.line([(-11,y-10),(-10,y-18)],INK)
        p.plate(-16,y-2,2,5,STEEL)
        p.line([(-17,y-6),(-16,y-5)],LINEN+4)
        p.line([(-17,y),(-20,y+4),(-16,y+5)],INK,2)
    else:
        for sign in (-1,1):
            spread=[20,13,17][phase] if flying else 10
            wy=[-27,-16,-32][phase] if flying else -18
            p.poly([(sign*3,y-6),(sign*spread,y+wy),(sign*(spread+1),y+wy+5),(sign*11,y),(sign*4,y+3)],STEEL)
            p.line([(sign*5,y-5),(sign*(spread-1),y+wy+4)],STEEL+3)
        p.poly([(-3,y+1),(-7,y+6),(-6,y+14),(0,y+20),(6,y+14),(7,y+6),(3,y+1)],RED)
        p.line([(-4,y+7),(0,y+16)],RED+3,2)
        p.line([(-6,y+11),(6,y+11)],INK,2)
        p.line([(0,y+19),(0,y+24)],INK,2)
        p.plate(0,y,5,12,RED)
        p.plate(0,y-10,6,10,RED)
        for sign in (-1,1):
            p.line([(sign*3,y-19),(sign*7,y-25),(sign*10,y-24)],INK)
            if not p.back:
                p.plate(sign*4,y-13,2,5,STEEL)
                p.line([(sign*4,y-17),(sign*4,y-16)],LINEN+4)
                p.line([(sign*3,y-10),(sign*4,y-6),(sign,y-7)],INK)
        if p.back:p.line([(-3,y-18),(2,y-18),(3,y-15)],RED+3)
    return p.finish()


def bird(facing,phase,flying=False):
    p=figure(facing,phase);p.sx=1;s=p.step;y=-43 if flying else -29
    if not flying:
        for sign in (-1,1):
            x=sign*(4 if not p.side else 2);st=s*sign
            dx=st*4 if p.side else 0;fy=-2-p.bob+(st*3 if not p.side else 0)-(4 if phase==1 and sign<0 else 0)
            p.line([(x,y+8),(x+dx,-10),(x+dx,fy)],LEATHER+2,2)
            p.line([(x+dx-3,fy),(x+dx+3,fy)],LEATHER+3,2)
    if p.side:
        p.poly([(2,y+3),(11,y+4),(21,y+15),(16,y+14),(18,y+19),(9,y+15),(4,y+11)],BLUE)
        p.line([(9,y+9),(17,y+15)],BLUE+2,2)
    else:p.poly([(-5,y+3),(6,y+3),(10+s,y+19),(3,y+16),(0,y+20),(-6,y+17),(-9+s,y+19)],BLUE)
    p.plate(0,y+12,9,27,BLUE)
    if not p.back:p.plate(-4 if p.side else -2,y+8,4,17,LINEN)
    if p.side:
        yy=[-17,-2,-27][phase] if flying else -4
        p.poly([(1,y-10),(10,y+yy-6),(16,y+yy-4),(17,y+yy+1),(10,y+6),(3,y+12)],BLUE)
        p.line([(4,y-9),(11,y+yy-3),(14,y+yy-1)],BLUE+3,2)
    for sign in (() if p.side else (-1,1)):
        if flying:
            yy=[-16,-3,-24][phase]
            pts=[(sign*5,y-9),(sign*14,y+yy),(sign*21,y+yy-4),(sign*21,y+yy+4),
                 (sign*18,y+yy+9),(sign*16,y+yy+5),(sign*13,y+yy+12),(sign*9,y+8)]
        else:pts=[(sign*5,y-9),(sign*11,y-5),(sign*13,y+6),(sign*9,y+14),(sign*6,y+11)]
        p.poly(pts,BLUE)
        p.line([pts[0],pts[1],pts[2]],STEEL+3,2)
        if not flying:p.line([(sign*9,y),(sign*10,y+8)],BLUE+2,2)
        else:
            for dx in (9,13,17):p.line([(sign*dx,y+yy+2),(sign*(dx-1),y+yy+7)],BLUE+2)
    if p.side:
        for dx in (6,9,12):p.line([(dx,y-2),(dx-3,y+8)],BLUE+2)
    if flying:
        for sign in (-1,1):p.line([(sign*3,y+10),(sign*5,y+14),(sign*7,y+12)],LEATHER+2,2)
    hx=-5 if p.side else 0
    p.plate(hx,y-9,6,13,STEEL)
    p.poly([(hx-5,y-20),(hx-2,y-28),(hx+1,y-22),(hx+4,y-27),(hx+5,y-19)],BLUE)
    p.line([(hx-2,y-24),(hx,y-21)],STEEL+3)
    if not p.back:
        if p.side:
            p.poly([(hx-5,y-15),(hx-12,y-12),(hx-10,y-8),(hx-8,y-11),(hx-4,y-10)],LEATHER+3)
            p.line([(hx-5,y-17),(hx-3,y-17)],INK,2)
        else:
            p.poly([(-2,y-14),(2,y-14),(3,y-10),(0,y-6),(-2,y-10)],LEATHER+3)
            for x in (-4,3):p.line([(x,y-16),(x+1,y-16)],INK,2)
    else:p.line([(hx-3,y-19),(hx+2,y-19),(hx+3,y-15)],STEEL+2)
    return p.finish()


def painter(cid,flying=False):
    if cid=='hedgewarden':return lambda f,p:trees(f,p)
    if cid=='old-thornwood':return lambda f,p:trees(f,p,True)
    if cid in ('ashmane-hound','moor-hound'):return lambda f,p:dogs(f,p,cid=='ashmane-hound')
    if cid=='burrow-rat':return rat
    if cid=='full-moon-brute':return brute
    if cid=='mire-python':return python
    if cid=='bloodwasp':return lambda f,p:wasp(f,p,flying)
    if cid=='stormwing':return lambda f,p:bird(f,p,flying)
    return lambda f,p:humans(f,p,cid)


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH10 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    creatures={c['id']:c for c in pack['creatures']};sheets={s['id']:s for s in pack['sheets']}
    for cid,(name,family,old) in BATCH10.items():
        if name in creatures[old]['match']:creatures[old]['match'].remove(name)
        c=dict(id=cid,match=[name],size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        if cid in FLYERS:c['fly']=[dict(sheet=cid+'-fly',x=0,y=0)]
        if cid in creatures:assert creatures[cid]==c
        else:pack['creatures'].append(c)
        for mode in (['walk','fly'] if cid in FLYERS else ['walk']):
            sid=f'{cid}-{mode}'
            sh=dict(id=sid,png=f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',width=144,height=384)
            if sid in sheets:assert sheets[sid]==sh
            else:pack['sheets'].append(sh)
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch10.py`); native indexed pixel art.\n'
        assert find(pack,name)==cid
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)
    return pack


def coverage(pack):
    rows=audit(pack);before=[dict(r) for r in rows]
    selected={v[0]:v[2] for v in BATCH10.values()}
    for r in before:
        if r['name'] in selected:r.update(status='borrowed',art=selected[r['name']])
    lines=['# Creature art coverage — batch 10','',
      'Priority continues batch 9: table + regional narrator + global menu appearances, equally weighted over 30 looks × 27 four-level bands, plus global levels 1–30. Reuses the source-derived `inventory9.audit`; this is exposure, not measured encounter frequency. Own / borrowed / unmatched are separate counts.','',
      'Pickpocket (rank 3) remains borrowed in the jazz-age setting: the shared name lookup has no setting input. Replacing its exact alias would also replace modern-day art. Skipped that blocked slot and selected rank 16, Camp Healer; no lookup code or modern hoodie was changed.','',
      '| Setting | Total | Own before → after | Borrowed before → after | Unmatched |','| --- | ---: | ---: | ---: | ---: |']
    counts={}
    for setting in SETTINGS:
        count=lambda rs,k:sum(r['setting']==setting and r['status']==k for r in rs)
        counts[setting]={k:count(rows,k) for k in ('own','borrowed','unmatched')}
        lines.append(f"| {setting} | {sum(r['setting']==setting for r in rows)} | {count(before,'own')} → {count(rows,'own')} | {count(before,'borrowed')} → {count(rows,'borrowed')} | {count(rows,'unmatched')} |")
    lines+=['','Total: 615 slots; own 120 → 135; borrowed 49 → 34; unmatched 446.','',
      '## Selected figures','', '| Name | Previous figure | Score |','| --- | --- | ---: |']
    for r in before:
        if r['name'] in selected:lines.append(f"| {r['name']} | {r['art']} | {r['score']} |")
    for status in ('borrowed','unmatched'):
        lines+=['',f'## Remaining {status} figures — weighted order','', '| Rank | Setting | Family | Name | Figure | Score |','| ---: | --- | --- | --- | --- | ---: |']
        for i,r in enumerate([r for r in rows if r['status']==status],1):lines.append(f"| {i} | {r['setting']} | {r['family']} | {r['name']} | {r['art'] or '—'} | {r['score']} |")
    (JOB/'MISSING.md').write_text('\n'.join(lines)+'\n')
    (JOB/'coverage.json').write_text(json.dumps(dict(total=615,own=135,borrowed=34,unmatched=446,settings=counts,rows=rows),indent=2)+'\n')


def reference(cid,row=0):
    pack=json.loads((ART/'pack.json').read_text());c=next(c for c in pack['creatures'] if c['id']==cid)
    block=c['variants'][0];im=Image.open(ART/(block['sheet']+'.png')).convert('RGBA')
    w,h=c['w']*48,c['h']*48;x=block['x']*48+w;y=block['y']*48+row*h
    frame=im.crop((x,y,x+w,y+h))
    # Reference-only nearest-neighbour fit for large legacy figures.
    if w>48 or h>96:frame.thumbnail((48,96),Image.Resampling.NEAREST)
    out=Image.new('RGBA',(48,96));out.alpha_composite(frame,((48-frame.width)//2,96-frame.height));return out


def review():
    credits=[]
    order=list(BATCH10)
    contact=Image.new('RGB',(6*56,3*106),'#45484a')
    for row in range(3):
        for col,cid in enumerate(order[row*5:row*5+5]+['gnoll']):
            frame=reference(cid);contact.paste(frame,(col*56+4,row*106),frame)
    # Labels stay readable at each scale without changing the sprite grid.
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST);d=ImageDraw.Draw(out)
        for row in range(3):
            for col,cid in enumerate(order[row*5:row*5+5]+['gnoll']):
                label=cid if scale==4 else str(row*5+col+1) if col<5 else 'gnoll'
                d.text((col*56*scale+2,row*106*scale+96*scale),label,fill='#eee8d2')
        name=f'contact-sheet-x{scale}.png';out.save(JOB/name);credits.append(f'- `{name}` — generated by script; nearest-neighbour contact sheet with gnoll reference.')
    for sid in sheet_ids():
        cid=sid.rsplit('-',1)[0];im=Image.open(ART/(sid+'.png')).convert('RGBA')
        plate=Image.new('RGBA',(240,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            plate.alpha_composite(reference('gnoll',row),(144,row*100+4))
            plate.alpha_composite(reference(BATCH10[cid][2],row),(192,row*100+4))
        for scale in (1,8):
            out=plate.resize((240*scale,400*scale),Image.Resampling.NEAREST).convert('RGB')
            if scale==8:
                d=ImageDraw.Draw(out)
                for row,label in enumerate(('down','left','right','up')):d.text((8,row*800+5),f'{sid} / {label} / contact - passing - contact | gnoll | previous figure',fill='#eee8d2')
            name=f'{sid}-all-frames-x{scale}.png';out.save(JOB/name)
            credits.append(f'- `{name}` — generated by script; all twelve frames, gnoll and previous figure references.')
    (JOB/'CREDITS.md').write_text('# Batch 10 review images\n\nReference art retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    coverage(register());review()
    print('Wrote 15 creatures, 17 indexed sheets, review plates and coverage:',JOB)

if __name__=='__main__':main()
