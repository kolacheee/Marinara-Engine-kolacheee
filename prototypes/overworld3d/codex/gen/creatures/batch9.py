"""Batch 9: replace the fifteen highest-exposure borrowed figures.
Run with art-tools Python; SPRITE_JOB_DIR overrides review output. No git writes.
Native indexed drawing; shared anatomy helpers, separately authored silhouettes.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from batch7 import INK, STEEL, LEATHER, JADE, SKIN, BLUE, RED, RUST, LINEN
from batch7 import COLORS, figure, legs, torso, arm, head, belt
from inventory import ART, find
from inventory9 import report

JOB=Path(os.environ.get('SPRITE_JOB_DIR',core.JOB.parent/'sprites9'))
# Priority order; the third field is the old alias owner, not a new generic match.
BATCH9={
 'queen-guard-wasp': ('Queen-Guard Wasp','stinger','giant-wasp'),
 'red-debt-mercenary': ('Red-Debt Mercenary','sellsword','berserker'),
 'longbowman': ('Longbowman','shooter','scout'),
 'warband-chief': ('Warband Chief','sellsword','gladiator'),
 'crows-eye-archer': ("Crow's-Eye Archer",'shooter','scout'),
 'roadknife': ('Roadknife','cutpurse','assassin'),
 'ossuary-gnawer': ('Ossuary Gnawer','gnawer','giant-rat-diseased'),
 'hired-blade': ('Hired Blade','sellsword','thug'),
 'poacher': ('Poacher','shooter','scout'),
 'shadow-of-the-pass': ('Shadow of the Pass','cutpurse','assassin'),
 'tunnel-gnawer': ('Tunnel Gnawer','gnawer','giant-rat'),
 'war-drummer': ('War Drummer','captain','bandit-captain'),
 'footpad': ('Footpad','cutpurse','bandit'),
 'field-marshal-of-the-march': ('Field Marshal of the March','captain','bandit-captain'),
 'war-priest': ('War Priest','field-medic','priest'),
}


def blade(p,x,y,length=24,wide=2):
    p.line([(x,y+5),(x,y-1)],LEATHER,3)
    p.line([(x-4,y-2),(x+4,y-2)],LEATHER+3,2)
    p.poly([(x-wide,y-4),(x-wide,y-length+4),(x,y-length),
            (x+wide,y-length+4),(x+wide,y-4)],STEEL)
    p.line([(x,y-length+3),(x,y-5)],STEEL+4)


def bow(p,x,y,h,phase,ornate=False):
    bend=6 if ornate else 4
    p.line([(x,y-h),(x-bend,y-h//2),(x-bend-1,y),(x-bend,y+h//2),(x,y+h)],INK,3)
    p.line([(x,y-h),(x-bend,y-h//2),(x-bend-1,y),(x-bend,y+h//2),(x,y+h)],LEATHER+2,1)
    p.line([(x,y-h),(x+1,y),(x,y+h)],LINEN+1)
    p.line([(x-bend-1,y-3),(x-bend-1,y+3)],RED+2,2)
    if ornate:
        for sign in (-1,1):p.line([(x,y+sign*h),(x+3,y+sign*(h-4))],LINEN+3)


def hood(p,sh,ramp=JADE,point=False):
    x,y=head(p,sh,STEEL)
    p.poly([(x-7,y+10),(x-8,y+1),(x-4,y-6),(x+2,y-8 if point else y-5),
            (x+7,y-1),(x+8,y+12),(x+4,y+14),(x+3,y+3),(x-2,y+1),(x-5,y+7)],ramp)
    p.line([(x-6,y+1),(x-3,y-3),(x+1,y-4)],ramp+3)
    if p.back:
        p.poly([(x-5,y+1),(x+4,y),(x+5,y+11),(x,y+14),(x-5,y+9)],ramp+1,None)
        p.line([(x+2,y+3),(x+1,y+10)],ramp+2)
    return x,y


def cape(p,sh,w,hem,ramp,ragged=False):
    s=p.step
    bottom=[(w+s,hem),(w-4,hem-3),(3,hem+2),(0,hem-2),(-4,hem+1),(-w-s,hem-2)] if ragged else [(w+s,hem),(3,hem+2),(-w-s,hem)]
    p.poly([(-w+2,sh+4),(-4,sh-1),(5,sh),(w-2,sh+6)]+bottom,ramp)
    p.poly([(-w+4,sh+5),(-5,sh+2),(-3,hem-2),(-w+3-s,hem-1)],ramp+1,None)
    p.line([(4,sh+5),(w-4+s,hem-3)],ramp+2)


def quiver(p,x,y):
    p.plate(x,y,4,23,LEATHER)
    for off in (-2,1,4):
        p.line([(x+off,y-20),(x+off-2,y-34)],LEATHER+2)
        p.line([(x+off-3,y-34),(x+off-1,y-32)],LINEN+2,2)
    p.line([(x-3,y-19),(x+3,y-19)],LEATHER+3,2)


def people(facing,phase,cid):
    person=list(BATCH9).index(cid)%6
    p=figure(facing,phase,person);s=p.step
    if cid=='hired-blade':
        # Broad hired guard: quilted sleeveless jack, bare arms, low sword, round buckler.
        sh=-49
        legs(p,LEATHER,spread=6)
        torso(p,sh,10,JADE,-26)
        for yy in (-40,-35,-30):p.line([(-7,yy),(7,yy)],JADE+2)
        arm(p,(9,sh+6),(13,-32),(12,-23-s),SKIN,6,True)
        arm(p,(-10,sh+6),(-14,-34),(-14,-27+s),SKIN,6,True)
        head(p,sh,LEATHER,'bald')
        belt(p,-26)
        blade(p,-15,-28+s,21)
        p.poly([(10,-33-s),(16,-35-s),(21,-31-s),(21,-23-s),(16,-19-s),(10,-23-s),(8,-28-s)],LEATHER)
        p.poly([(11,-31-s),(16,-33-s),(19,-30-s),(19,-24-s),(15,-21-s),(11,-24-s)],LEATHER+2,None)
        p.plate(15,-25-s,2,5,STEEL)
    elif cid=='red-debt-mercenary':
        # Tall scarred veteran: asymmetric red mantle, one pauldron, long cleaver, shaved sides.
        sh=-57
        legs(p,STEEL,spread=6)
        cape(p,sh,11,-13,RED,True)
        torso(p,sh,10,LEATHER,-25)
        arm(p,(9,sh+6),(13,-38),(14,-28-s),STEEL,6)
        arm(p,(-11,sh+6),(-15,-39),(-15,-42+s),SKIN,6,True)
        p.plate(10,sh+13,6,14,STEEL)
        x,y=head(p,sh,STEEL,'bald')
        p.poly([(x-1,y-4),(x+2,y-6),(x+3,y+2),(x,y+3)],RED)
        if not p.back:p.line([(x+2,y+5),(x+1,y+10)],RUST+2)
        p.line([(-5,sh+3),(7,-25)],RED+2,5)
        belt(p,-25)
        blade(p,-15,-43+s,30,3)
        p.line([(-18,-69+s),(-18,-51+s)],RUST+2)
        p.line([(13,-29-s),(15,-14-s)],LEATHER+1,3)
        if p.back:cape(p,sh,10,-13,RED,True)
    elif cid=='warband-chief':
        # Stocky heavy leader: fur shoulders, crested helm, wide boots, two-handed poleaxe.
        sh=-54
        legs(p,STEEL,spread=8,crouch=True)
        torso(p,sh,12,STEEL,-25)
        p.poly([(-12,-28),(12,-28),(14,-16),(5,-14),(0,-20),(-6,-14),(-14,-18)],RED)
        for xx in (-8,0,7):p.line([(xx,-26),(xx+1,-18)],LEATHER+2)
        arm(p,(11,sh+6),(16,-37),(5,-45+s),STEEL,7)
        arm(p,(-12,sh+6),(-16,-34),(-4,-30+s),STEEL,7)
        p.poly([(-15,sh+10),(-17,sh+3),(-12,sh-2),(-8,sh),(-5,sh-3),
                (5,sh-2),(10,sh-4),(16,sh+2),(17,sh+10),(12,sh+8),(9,sh+12),
                (4,sh+7),(-1,sh+9),(-6,sh+7),(-10,sh+12)],LEATHER)
        p.line([(-13,sh+3),(-9,sh+4),(-6,sh+2)],LEATHER+3)
        x,y=head(p,sh,STEEL)
        p.poly([(x-6,y+2),(x-5,y-4),(x,y-7),(x+5,y-3),(x+6,y+3)],STEEL)
        p.line([(x,y-6),(x,y+2)],STEEL+3,2)
        p.poly([(x-1,y-6),(x-1,y-13),(x+4,y-15),(x+7,y-11),(x+6,y-6)],RED)
        if not p.back:p.line([(x-6,y+4),(x+5,y+4)],STEEL+2,2)
        p.line([(-16,-8+s),(14,-63+s)],INK,4)
        p.line([(-16,-8+s),(14,-63+s)],LEATHER+2,2)
        p.poly([(11,-64+s),(16,-67+s),(21,-62+s),(21,-50+s),(17,-48+s),(13,-54+s)],STEEL)
        p.line([(20,-61+s),(20,-52+s),(17,-50+s)],STEEL+4)
        for xx,yy in [(5,-45),(-4,-30)]:p.line([(xx-1,yy+s),(xx+1,yy+s)],SKIN+2,2)
    elif cid in ('poacher','longbowman','crows-eye-archer'):
        stage=['poacher','longbowman','crows-eye-archer'].index(cid)
        sh=[-44,-56,-59][stage]
        legs(p,[LEATHER,JADE,STEEL][stage],spread=[6,5,5][stage],crouch=stage==0)
        if stage==2:cape(p,sh,12,-8,STEEL,True)
        quiver(p,8,-25)
        torso(p,sh,[8,9,9][stage],[JADE,LEATHER,BLUE][stage],-25)
        arm(p,(8,sh+5),(13,-35),(13,-29-s),[JADE,LEATHER,BLUE][stage],5)
        arm(p,(-9,sh+6),(-13,-37),(-18 if stage==2 else -15,-40+s),[JADE,LEATHER,BLUE][stage],5)
        if stage==0:
            hood(p,sh,JADE)
            # Snares on belt; ragged short poncho and compact hunting bow.
            p.poly([(-9,sh+7),(-4,sh+4),(7,sh+7),(10,sh+18),(4,sh+16),(0,sh+20),(-10,sh+16)],JADE)
            p.line([(7,-27),(10,-21),(7,-18),(4,-21),(7,-27)],LEATHER+3)
            bow(p,-13,-39+s,17,s)
        elif stage==1:
            x,y=head(p,sh,LEATHER)
            p.poly([(x-7,y+2),(x-3,y-5),(x+5,y-5),(x+9,y),(x+6,y+3)],JADE)
            p.line([(x+5,y-3),(x+9,y-10)],LINEN+2,2)
            bow(p,-14,-40+s,31,s)
            p.line([(-6,sh+4),(6,-26)],LINEN+1,3)
            if not p.back:p.plate(0,-35,4,14,LEATHER)
        else:
            x,y=hood(p,sh,STEEL,True)
            # Crow beak visor, feather fan shoulders; tall recurved ivory bow.
            if not p.back:
                p.poly([(x-6,y+5),(x+4,y+5),(x+1,y+9),(x-7,y+10),(x-10,y+8)],STEEL)
                p.line([(x-6,y+5),(x-3,y+5)],LINEN+3)
            for sign in (-1,1):
                for i in range(3):
                    p.poly([(sign*(6+i*2),sh+3),(sign*(10+i*3),sh+6),
                            (sign*(12+i*2),sh+16-i),(sign*(7+i*2),sh+10)],STEEL)
                    p.line([(sign*(8+i*2),sh+6),(sign*(10+i*2),sh+11)],STEEL+2)
            bow(p,-14,-42+s,34,s,True)
            p.line([(6,sh+5),(-4,-25)],LEATHER+2,3)
        belt(p,-25)
        if p.back:quiver(p,2,-24)
    elif cid=='footpad':
        # Small stooping thief: soft cap, split tunic, belt purse and a single short knife.
        sh=-42
        legs(p,LEATHER,spread=5,crouch=True)
        torso(p,sh,8,JADE,-23)
        arm(p,(7,sh+6),(12,-27),(15,-28-s),JADE,4)
        arm(p,(-9,sh+6),(-12,-27),(-13,-20+s),JADE,4)
        x,y=head(p,sh,LEATHER)
        p.poly([(x-6,y+3),(x-7,y-3),(x-3,y-6),(x+4,y-4),(x+7,y+1)],LEATHER)
        p.line([(x-6,y+3),(x+5,y+3)],LEATHER+3,2)
        belt(p,-24)
        p.plate(7,-18,4,9,LEATHER)
        blade(p,-14,-22+s,12)
        p.line([(12,-29-s),(16,-30-s)],SKIN+2,2)
    elif cid=='roadknife':
        # Lean highway duelist: cropped scarf, open split coat, head wrap and two separated knives.
        sh=-52
        legs(p,STEEL,spread=7)
        cape(p,sh,10,-16,LEATHER,True)
        torso(p,sh,8,RED,-27)
        arm(p,(8,sh+6),(14,-37),(16,-41-s),LEATHER,5)
        arm(p,(-9,sh+6),(-13,-36),(-16,-27+s),LEATHER,5)
        x,y=head(p,sh,STEEL)
        p.line([(x-5,y+1),(x+5,y+1)],RED+2,3)
        p.poly([(3,sh+1),(9,sh+2),(15+s,sh+12),(11,sh+14),(6,sh+8)],RED)
        if not p.back:p.line([(x-4,y+10),(x+4,y+10)],RED+1,3)
        blade(p,-16,-29+s,19)
        blade(p,17,-42-s,16)
        belt(p,-27)
    elif cid=='shadow-of-the-pass':
        # Tall masked pass guardian: pointed hood and broad triangular torn cloak, long hooked blade.
        sh=-57
        legs(p,STEEL,spread=5)
        cape(p,sh,17,-8,BLUE,True)
        torso(p,sh,8,STEEL,-29)
        arm(p,(8,sh+7),(13,-38),(13,-29-s),BLUE,5)
        arm(p,(-9,sh+7),(-14,-39),(-16,-39+s),BLUE,5)
        x,y=hood(p,sh,BLUE,True)
        if not p.back:
            p.poly([(x-4,y+4),(x+3,y+4),(x+4,y+9),(x,y+13),(x-5,y+9)],LINEN+2)
            p.line([(x-4,y+6),(x-2,y+6)],INK)
            if not p.side:p.line([(x+1,y+6),(x+2,y+6)],INK)
        if p.back:cape(p,sh+5,16,-8,BLUE,True)
        p.line([(-16,-38+s),(-18,-27+s)],LEATHER+2,3)
        p.poly([(-17,-39+s),(-18,-62+s),(-15,-70+s),(-10,-71+s),(-14,-65+s),(-13,-42+s)],STEEL)
        p.line([(-16,-61+s),(-14,-67+s)],STEEL+4)
    elif cid=='war-drummer':
        # Compact drummer, two independently moving mallets, a large rope-tension side drum.
        sh=-48
        legs(p,LEATHER,spread=6)
        torso(p,sh,10,BLUE,-25)
        arm(p,(9,sh+6),(14,-34),(11,-33-s*3),BLUE,5)
        arm(p,(-10,sh+6),(-15,-35),(-12,-36+s*3),BLUE,5)
        x,y=head(p,sh,LEATHER)
        p.poly([(x-6,y+2),(x-5,y-4),(x+4,y-4),(x+6,y+2)],STEEL)
        p.line([(x-6,y+2),(x+5,y+2)],STEEL+3,2)
        p.poly([(x,y-5),(x+2,y-12),(x+5,y-13),(x+6,y-8),(x+4,y-4)],RED)
        p.line([(-6,sh+3),(7,-23)],LINEN+2,3)
        if not p.back:
            p.poly([(-12,-28),(10,-28),(12,-24),(12,-12),(8,-8),(-10,-9),(-14,-14),(-14,-24)],RED)
            p.poly([(-12,-25),(10,-25),(9,-21),(-10,-21),(-13,-23)],LINEN+2)
            p.line([(-12,-12),(9,-11)],LEATHER+3,2)
            for xx in (-10,-3,4,10):p.line([(xx,-21),(xx+2,-12),(xx+4,-21)],LINEN+1)
        else:
            p.line([(-9,-25),(-13,-13)],LEATHER+2,3)
            p.line([(10,-26),(13,-14)],LEATHER+2,3)
        for x,y,tip in ([] if p.back else [(-12,-36+s*3,-5),(11,-33-s*3,3)]):
            p.line([(x,y),(tip,y+8)],LEATHER+3,2)
            p.plate(tip,y+10,2,4,LINEN)
    elif cid=='field-marshal-of-the-march':
        # Upright commander: full split greatcloak, plumed morion, baton and broad gorget.
        sh=-59
        legs(p,STEEL,spread=6)
        cape(p,sh,14,-6,RED)
        torso(p,sh,10,STEEL,-27)
        arm(p,(9,sh+6),(14,-38),(14,-27-s),STEEL,6)
        arm(p,(-10,sh+6),(-14,-40),(-15,-47+s),STEEL,6)
        p.poly([(-11,sh+6),(-7,sh),(7,sh),(12,sh+7),(6,sh+12),(-6,sh+11)],LEATHER)
        p.line([(-8,sh+4),(0,sh+8),(8,sh+4)],LEATHER+3,2)
        x,y=head(p,sh,LINEN)
        p.poly([(x-8,y+3),(x-5,y-4),(x+2,y-8),(x+6,y-3),(x+9,y+2)],STEEL)
        p.line([(x-9,y+3),(x+8,y+3)],STEEL+3,2)
        p.poly([(x+1,y-7),(x+5,y-14),(x+11,y-15),(x+14,y-10),(x+13,y-4),
                (x+10,y-6),(x+9,y-10),(x+5,y-9)],LINEN)
        p.line([(x+6,y-12),(x+10,y-12)],LINEN+3)
        belt(p,-27,LEATHER)
        if p.back:cape(p,sh+4,13,-6,RED)
        p.line([(-17,-44+s),(-17,-63+s)],BLUE,4)
        for yy in (-63,-46):p.line([(-19,yy+s),(-15,yy+s)],LEATHER+3,2)
        blade(p,15,-29-s,23)
    elif cid=='war-priest':
        # Wide robed battlefield cleric: rounded tonsure, mail shoulders, hammer and hanging censer.
        sh=-53
        legs(p,STEEL,spread=6)
        cape(p,sh,13,-5,LINEN)
        torso(p,sh,11,STEEL,-27)
        arm(p,(10,sh+6),(15,-36),(15,-28-s),STEEL,6)
        arm(p,(-11,sh+6),(-15,-39),(-15,-43+s),STEEL,6)
        head(p,sh,LINEN,'bald')
        for xx in (-8,6):
            p.poly([(xx-2,sh+3),(xx+2,sh+3),(xx+3,-9),(xx-2,-7)],RED)
            p.line([(xx,sh+8),(xx,-13)],LEATHER+3)
        if not p.back:
            p.line([(-3,sh+4),(0,sh+14),(4,sh+4)],LEATHER+3)
            p.plate(0,sh+19,3,6,LEATHER)
        p.line([(-15,-25+s),(-15,-64+s)],LEATHER,4)
        p.line([(-15,-60+s),(-15,-27+s)],LEATHER+2)
        p.plate(-15,-56+s,7,10,STEEL)
        p.line([(-19,-64+s),(-19,-58+s)],STEEL+4)
        p.line([(16,-27-s),(18,-13-s)],LEATHER+3)
        p.poly([(14,-13-s),(20,-13-s),(21,-8-s),(18,-5-s),(14,-7-s),(13,-10-s)],LEATHER)
        p.line([(15,-10-s),(19,-10-s)],LEATHER+3)
    else:raise ValueError(cid)
    return p.finish()


def rat(facing,phase,ossuary=False):
    """Low rodent heads, true rear anatomy and contact/passing/contact feet."""
    p=figure(facing,phase);p.sx=1;p.sy=1.15 if ossuary else 1
    s=p.step;r=LINEN if ossuary else LEATHER
    top=-43 if ossuary else -35
    width=16 if ossuary else 14

    def paw(x,y,step):
        # Feet travel along the facing axis; the passing foot lifts clear.
        dx=step*4 if p.side else 0
        dy=0 if p.side else step*4
        lift=3 if phase==1 and x<0 else 0
        foot_y=y+dy-lift-p.bob/p.sy
        p.poly([(x-2,y-10),(x+2,y-9),(x+dx+2,foot_y-4),
                (x+dx+3,foot_y),(x+dx-3,foot_y),(x+dx-4,foot_y-2)],r)
        p.line([(x,y-8),(x+dx,foot_y-3)],r+2,2)
        p.line([(x+dx-2,foot_y-1),(x+dx+2,foot_y-1)],LINEN+2,2)
        for off in (-1,2):p.line([(x+off+dx,foot_y-1),(x+off+dx,foot_y)],INK)

    def profile_head(x,y):
        # Far ear and cheek, then near ear: large pink cupped interiors.
        p.plate(x-1,y-5,3,7,r)
        p.poly([(x-7,y-8),(x+3,y-9),(x+7,y-3),(x+5,y+4),
                (x-5,y+8),(x-14,y+7),(x-16,y+3),(x-10,y-1)],r)
        p.poly([(x-6,y-5),(x+2,y-6),(x+3,y+1),(x-5,y+5),
                (x-13,y+4),(x-8,y)],r+2,None)
        # Ear base overlaps the cheek directly behind the eye, below the back.
        p.plate(x-3,y-3,4,9,r)
        p.poly([(x-5,y-10),(x-2,y-11),(x-1,y-8),(x-2,y-5),(x-4,y-5)],core.ASH2,None)
        p.line([(x-4,y-9),(x-3,y-7)],core.ASH3)
        p.line([(x-8,y-3),(x-5,y-3)],INK,3)
        p.line([(x-7,y-4),(x-6,y-4)],LINEN+4)
        p.poly([(x-15,y+1),(x-12,y+2),(x-12,y+4),(x-15,y+4)],INK,None)
        p.line([(x-12,y+7),(x-4,y+7)],INK,3)
        for dx in (-11,-7):
            p.poly([(x+dx,y+6),(x+dx+2,y+6),(x+dx+2,y+11),(x+dx,y+10)],LINEN+4,None)
        p.line([(x-10,y+3),(x-15,y-1)],r+3)

    if p.back:
        # Only the backs of ears and skull rise beyond the shoulders.
        for sign in (-1,1):
            p.plate(sign*7,top+3,4,10,r)
        p.poly([(-6,top+3),(-6,top-5),(-3,top-8),(3,top-8),
                (6,top-5),(6,top+3)],r)
        p.line([(-3,top-5),(2,top-5)],r+2,2)
        for sign in (-1,1):paw(sign*(width-1),-9,-sign*s)
        p.poly([(-width,-17),(-width,-28),(-8,top),(0,top-2),
                (8,top),(width,-28),(width,-17),(9,-10),(-9,-10)],r)
        p.poly([(-width+3,-24),(-6,top+3),(0,top+1),(7,top+4),
                (width-3,-22),(7,-14),(-7,-14)],r+2,None)
        p.line([(-6,top+4),(0,top+2),(6,top+5)],r+3)
        if ossuary:
            for yy in (-34,-29,-24):
                p.line([(-10,yy+2),(-6,yy),(0,yy+2),(6,yy),(10,yy+2)],r,3)
                p.line([(-9,yy+1),(-6,yy-1),(0,yy+1),(6,yy-1),(9,yy+1)],LINEN+4)
            p.line([(0,top+3),(0,-21)],LINEN+3,3)
        for sign in (-1,1):paw(sign*10,-4,sign*s)
        tail=[(0,-15),(1,-9),(4+s,-4),(10+s,-2),(15+s,-5)]
        p.line(tail,INK,4);p.line(tail,core.ASH2,2)
        return p.finish()

    # A thicker muted tail exits the rump; it no longer supplies the silhouette.
    tail=([(10,-15),(19,-13),(20,-7+s),(15,-5),(12,-7)] if p.side else
          [(5,-15),(18,-12),(20,-6+s),(17,-3),(10,-4)])
    p.line(tail,INK,4);p.line(tail,core.ASH2,2)
    if p.side:
        for x,st in [(-7,-s),(10,s)]:paw(x,-7,st)
        p.poly([(-13,-19),(-10,-30),(-3,top),(7,top+1),
                (15,-29),(17,-19),(12,-11),(-6,-12)],r)
        p.poly([(-9,-25),(-3,top+3),(6,top+4),(11,-27),(10,-19),(-5,-19)],r+2,None)
        p.line([(-3,top+3),(5,top+4),(9,-29)],r+3)
        if ossuary:
            for x in (-1,4,9):
                p.line([(x,-34),(x+3,-29),(x+2,-23)],INK,3)
                p.line([(x-1,-34),(x+2,-29),(x+1,-23)],LINEN+4,2)
            p.line([(-3,-41),(5,-40),(10,-34)],LINEN+4,2)
        # Near haunch and foreleg overlay the belly, with visible ankle gaps.
        p.plate(10,-12,6,12,r)
        paw(10,-3,-s);paw(-9,-3,s)
        profile_head(-5,-22)
    else:
        # Four feet remain outside the torso and head footprint.
        for sign in (-1,1):paw(sign*(width+1),-9,sign*s)
        p.poly([(-width,-17),(-width,-29),(-8,top),(0,top-2),
                (8,top),(width,-29),(width,-17),(8,-11),(-8,-11)],r)
        p.poly([(-width+3,-25),(-7,top+3),(0,top+1),(7,top+4),
                (width-3,-23),(6,-17),(-6,-17)],r+2,None)
        p.line([(-7,top+4),(0,top+2),(6,top+5)],r+3)
        if ossuary:
            for yy in (-34,-29,-24):
                p.line([(-11,yy+2),(-6,yy),(0,yy+2),(6,yy),(11,yy+2)],INK,3)
                p.line([(-10,yy+1),(-6,yy-1),(0,yy+1),(6,yy-1),(10,yy+1)],LINEN+4)
            p.line([(0,top+2),(0,-21)],LINEN+3,3)
        for sign in (-1,1):paw(sign*11,-3,sign*s)
        y=-25 if ossuary else -23
        for sign in (-1,1):
            x=sign*10
            p.plate(x,y-2,5,12,r)
            p.poly([(x-3,y-11),(x,y-13),(x+3,y-10),(x+2,y-5),
                    (x,y-3),(x-3,y-6)],core.ASH2,None)
            p.line([(x-1,y-10),(x,y-6)],core.ASH3,2)
        # Broad cheekbones narrow into a projecting muzzle, dark jaw below.
        p.poly([(-7,y-8),(6,y-8),(11,y-2),(10,y+4),(6,y+9),
                (4,y+13),(-4,y+13),(-7,y+8),(-11,y+3),(-11,y-2)],r)
        p.poly([(-6,y-6),(0,y-7),(5,y-5),(4,y+2),(7,y+6),
                (3,y+10),(-4,y+10),(-7,y+6),(-4,y+2)],r+2,None)
        for x in (-7,5):
            p.line([(x,y),(x+2,y)],INK,3)
            p.line([(x,y-1),(x+1,y-1)],LINEN+4)
        p.poly([(-5,y+5),(0,y+2),(5,y+5),(3,y+9),(-3,y+9)],r+3,None)
        p.poly([(-3,y+7),(3,y+7),(2,y+10),(-2,y+10)],INK,None)
        p.line([(-4,y+12),(4,y+12)],INK,3)
        for x in (-3,1):
            p.poly([(x,y+11),(x+2,y+11),(x+2,y+16),(x,y+15)],LINEN+4,None)
        for sign in (-1,1):
            p.line([(sign*5,y+7),(sign*13,y+5)],r+3)
    return p.finish()


def wasp(facing,phase,flying=False):
    p=figure(facing,phase);s=p.step;p.sx=.85 if p.side else 1
    if p.side:
        p.sx=1
        lift=-7 if flying else 0
        def shift(pts):return [(x,y+lift) for x,y in pts]
        for i in range(3):
            st=s*(1 if i%2==0 else -1)
            pts=shift([(-6+i*6,-35),(-12+i*8,-23),( -14+i*10+st*2,-10)])
            p.line(pts,INK,3);p.line(pts,LEATHER+2)
        # Arched abdomen behind the narrow waist, pointed rear sting.
        p.poly(shift([(2,-37),(7,-45),(14,-43),(19,-36),(20,-26),(16,-20),
                      (10,-23),(7,-30),(1,-31)]),LEATHER)
        p.poly(shift([(8,-41),(13,-40),(16,-35),(16,-27),(12,-25),(10,-31)]),LEATHER+3,None)
        p.line(shift([(9,-41),(8,-35),(10,-29)]),INK,3)
        p.line(shift([(16,-38),(14,-32),(16,-23)]),INK,3)
        p.poly(shift([(17,-22),(21,-14),(20,-24)]),STEEL)
        # Far and near wings, folded on the ground and high on the upstroke.
        wing_y=[-72,-57,-67][phase] if flying else [-59,-60,-61][phase]
        p.poly(shift([(-5,-40),(3,wing_y),(9,wing_y-1),(10,wing_y+4),(2,-38)]),STEEL)
        p.poly(shift([(-2,-39),(10,wing_y-4),(15,wing_y-3),(15,wing_y+3),(5,-38)]),STEEL)
        p.poly(shift([(0,-41),(11,wing_y-1),(13,wing_y),(12,wing_y+4),(4,-40)]),STEEL+2,None)
        p.line(shift([(0,-41),(12,wing_y+1)]),STEEL+4)
        p.plate(-5,-34+lift,7,16,LEATHER)
        p.line(shift([(-8,-46),(-3,-46),(-1,-43)]),LEATHER+4)
        p.poly(shift([(-18,-47),(-15,-53),(-9,-52),(-7,-46),(-9,-40),
                      (-15,-37),(-20,-40)]),LEATHER)
        p.plate(-15,-42+lift,3,8,RUST)
        p.line(shift([(-17,-47),(-16,-45)]),RUST+4,2)
        p.line(shift([(-17,-51),(-20,-59),(-18,-63)]),INK,2)
        p.line(shift([(-12,-52),(-12,-61),(-16,-64)]),LEATHER+2)
        p.line(shift([(-18,-39),(-21,-35),(-17,-35)]),INK,2)
        return p.finish()
    # Narrow petiole, heavy shield abdomen, crown antennae and six jointed legs.
    y=-48 if flying else -42
    spread=[19,12,17][phase] if flying else [11,12,13][phase]
    for sign in (-1,1):
        for i in range(3):
            yy=y+2+i*7;st=s*(1 if i%2==0 else -1)*sign
            pts=[(sign*5,yy),(sign*(12+i),yy-4),(sign*(16+i),yy+8+st)]
            p.line(pts,INK,3);p.line(pts,LEATHER+2)
        p.poly([(sign*3,y-9),(sign*spread,y-27),(sign*(spread+2),y-25),
                (sign*(spread+1),y-12),(sign*8,y+3),(sign*3,y+1)],STEEL)
        p.poly([(sign*5,y-9),(sign*(spread-1),y-23),(sign*(spread-2),y-12),(sign*7,y-1)],STEEL+2,None)
        p.line([(sign*5,y-6),(sign*(spread-1),y-20)],STEEL+4)
        p.line([(sign*7,y-8),(sign*(spread-1),y-12)],STEEL+1)
    p.poly([(-4,y+6),(-8,y+12),(-10,y+21),(-7,y+28),(0,y+34),(7,y+28),(10,y+20),(7,y+11),(3,y+6)],LEATHER)
    p.poly([(-5,y+11),(-7,y+19),(-5,y+26),(0,y+30),(3,y+23),(2,y+12)],LEATHER+3,None)
    for yy in (y+16,y+24):p.line([(-7,yy),(6,yy)],INK,3)
    p.poly([(-2,y+30),(0,y+39),(3,y+30)],STEEL)
    p.line([(0,y+30),(0,y+35)],STEEL+3)
    p.plate(0,y+8,4,11,LEATHER)
    p.plate(0,y-1,7,16,LEATHER)
    p.line([(-3,y-12),(2,y-13),(4,y-9)],LEATHER+4)
    hy=y-17
    p.poly([(-7,hy-4),(-4,hy-9),(3,hy-9),(7,hy-4),(6,hy+4),(2,hy+7),(-4,hy+6),(-7,hy+2)],LEATHER)
    for sign in (-1,1):
        p.line([(sign*3,hy-7),(sign*6,hy-15),(sign*10,hy-17)],INK,2)
        p.line([(sign*6,hy-15),(sign*8,hy-15)],LEATHER+3)
        if not p.back:
            p.plate(sign*5,hy+1,2,7,RUST)
            p.line([(sign*5,hy-3),(sign*5,hy-1)],RUST+4)
            p.line([(sign*3,hy+5),(sign*4,hy+10),(sign,hy+9)],INK,2)
    if p.back:p.line([(-3,hy-5),(2,hy-6),(4,hy-3)],LEATHER+3,2)
    return p.finish()


def painter(cid,flying=False):
    if cid=='queen-guard-wasp':return lambda f,p:wasp(f,p,flying)
    if cid in ('tunnel-gnawer','ossuary-gnawer'):return lambda f,p:rat(f,p,cid=='ossuary-gnawer')
    return lambda f,p:people(f,p,cid)


def register():
    pack=json.loads((ART/'pack.json').read_text())
    creatures={c['id']:c for c in pack['creatures']};sheets={s['id']:s for s in pack['sheets']}
    credits=(ART/'CREDITS.md').read_text()
    for cid,(name,family,old) in BATCH9.items():
        owner=creatures[old]
        if name in owner['match']:owner['match'].remove(name)
        c={'id':cid,'match':[name],'size':'medium','w':1,'h':2,'frames':3,
           'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        modes=['walk','fly'] if cid=='queen-guard-wasp' else ['walk']
        if 'fly' in modes:c['fly']=[{'sheet':cid+'-fly','x':0,'y':0}]
        if cid in creatures:assert creatures[cid]==c,cid
        else:pack['creatures'].append(c)
        for mode in modes:
            sid=f'{cid}-{mode}'
            sheet={'id':sid,'png':f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png','width':144,'height':384}
            if sid in sheets:assert sheets[sid]==sheet,sid
            else:pack['sheets'].append(sheet)
            if f'`{sid}.png`' not in credits:
                credits+=f'- `{sid}.png` — generated by script (`batch9.py`); native grid drawing, indexed palette.\n'
        assert find(pack,name)==cid
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)
    report(pack,JOB,{v[0]:v[2] for v in BATCH9.values()})


def review():
    gnoll=Image.open(ART/'gnoll-walk.png').convert('RGBA').crop((48,0,96,96))
    contact=Image.new('RGB',(6*224,3*416),'#45484a');d=ImageDraw.Draw(contact)
    credits=[]
    # Group complete families together to judge silhouette progression.
    order=['hired-blade','red-debt-mercenary','warband-chief','tunnel-gnawer','ossuary-gnawer',
           'poacher','longbowman','crows-eye-archer','war-drummer','field-marshal-of-the-march',
           'footpad','roadknife','shadow-of-the-pass','war-priest','queen-guard-wasp']
    for row in range(3):
        for col,cid in enumerate(order[row*5:row*5+5]+['gnoll']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            stand=im.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(stand,(col*224+16,row*416),stand)
            d.text((col*224+4,row*416+391),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with gnoll reference.')
    for cid in BATCH9:
        for mode in (['walk','fly'] if cid=='queen-guard-wasp' else ['walk']):
            im=Image.open(ART/f'{cid}-{mode}.png').convert('RGBA')
            old=Image.open(ART/f'{BATCH9[cid][2]}-walk.png').convert('RGBA')
            old_h=old.height//4
            reference=Image.new('RGBA',(48,96))
            reference.alpha_composite(old.crop((48,0,96,old_h)),(0,96-old_h))
            old=reference
            plate=Image.new('RGBA',(240,400),'#45484a')
            for row in range(4):
                plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
                plate.alpha_composite(gnoll,(144,row*100+4))
                plate.alpha_composite(old,(192,row*100+4))
            plate=plate.resize((1920,3200),Image.Resampling.NEAREST).convert('RGB');d=ImageDraw.Draw(plate)
            for row,label in enumerate(['down','left','right','up']):
                d.text((8,row*800+6),f'{cid} / {mode} / {label} / step - stand - step / x8 | gnoll | previous figure',fill='#eee8d2')
            filename=f'{cid}-{mode}-all-frames-x8.png';plate.save(JOB/filename)
            credits.append(f'- `{filename}` — generated by script; twelve frames at nearest-neighbour x8, with gnoll and previous figure references.')
    (JOB/'CREDITS.md').write_text('# Batch 9 review images\n\nReference figures retain their existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in BATCH9:core.sheet(cid+'-walk',painter(cid))
    core.sheet('queen-guard-wasp-fly',painter('queen-guard-wasp',True))
    register();review()
    print('Wrote fifteen figures / sixteen sheets; x4 contact, x8 review plates, coverage and credits:',JOB)


if __name__=='__main__':main()
