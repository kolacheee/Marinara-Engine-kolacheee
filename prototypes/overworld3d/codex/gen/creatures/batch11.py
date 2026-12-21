"""Batch 11: the remaining 33 unblocked fantasy stand-ins. Integer-authored art.
Run with art-tools Python; SPRITE_JOB_DIR overrides review output. No git writes.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from batch7 import figure, torso, arm, head, belt, INK, STEEL, LEATHER, JADE, SKIN, BLUE, RED, RUST, LINEN, COLORS
from batch9 import cape, hood, blade
from batch10 import gait, shield, paw, canine_head, reference
from inventory import ART, SETTINGS, find
from inventory9 import audit
JOB = Path(os.environ.get('SPRITE_JOB_DIR',core.JOB.parent/'sprites11'))
# Explicit ownership: only these aliases move; all catalog matches stay intact.
BATCH11 = {
 'town-watch':('Town Watch','shieldbearer','guard'),
 'brambleling':('Brambleling','thornling','awakened-shrub'),
 'choir-hierarch':('Choir Hierarch','cultist','cult-fanatic'),
 'thundercrest':('Thundercrest','raptor','giant-eagle'),
 'old-coil-of-the-marsh':('Old Coil of the Marsh','serpent','giant-constrictor-snake'),
 'pack-sire-of-the-long-night':('Pack Sire of the Long Night','stalker','werewolf'),
 'hooded-acolyte':('Hooded Acolyte','cultist','cultist'),
 'crag-kite':('Crag Kite','raptor','hawk'),
 'fen-adder':('Fen Adder','serpent','poisonous-snake'),
 'ironbristle':('Ironbristle','tusker','giant-boar'),
 'thornhide-boar':('Thornhide Boar','tusker','giant-boar'),
 'ditch-cur':('Ditch Cur','hound','mastiff'),
 'storm-adept':('Storm Adept','adept','mage'),
 'cragback':('Cragback','great-beast','brown-bear'),
 'moonsick-woodsman':('Moonsick Woodsman','stalker','werewolf'),
 'tower-magister':('Tower Magister','adept','archmage'),
 'stonepelt-elder':('Stonepelt Elder','great-beast','polar-bear'),
 'hearthless-sire':('Hearthless Sire','hound','winter-wolf'),
 'brimstone-fiend':('Brimstone Fiend','fiend','bearded-devil'),
 'bronze-warder':('Bronze Warder','warder','shield-guardian'),
 'bristleback':('Bristleback','tusker','boar'),
 'hedge-mage':('Hedge Mage','adept','mage'),
 'barrow-bear':('Barrow Bear','great-beast','black-bear'),
 'sulfur-duke':('Sulfur Duke','fiend','pit-fiend'),
 'runeforged-colossus':('Runeforged Colossus','warder','iron-golem'),
 'oldtusk-the-unfelled':('Oldtusk the Unfelled','tusker','giant-boar'),
 'ash-imp':('Ash Imp','fiend','imp'),
 'clay-warder':('Clay Warder','warder','clay-golem'),
 'quicksilver-bead':('Quicksilver Bead','glimmerling','quicksilver-gel'),
 'quicksilver-pool':('Quicksilver Pool','glimmerling','quicksilver-gel'),
 'quicksilver-puddle':('Quicksilver Puddle','glimmerling','quicksilver-gel'),
 'crown-gold-ooze':('Crown-Gold Ooze','hoardling','gilt-gloop'),
 'gilded-ooze':('Gilded Ooze','hoardling','gilt-gloop'),
}
FLYERS={'thundercrest','crag-kite','ash-imp','sulfur-duke'}
GOLD_METAL=46  # Existing six-tone amber/gold ramp in draw.py.


def humans(facing,phase,cid):
    p=figure(facing,phase,list(BATCH11).index(cid)%6);s=p.step
    watch=cid=='town-watch';hier=cid=='choir-hierarch';acolyte=cid=='hooded-acolyte'
    tower=cid=='tower-magister';storm=cid=='storm-adept';hedge=cid=='hedge-mage'
    sh=-53 if hier or tower else -47 if storm or watch else -42
    r=RED if hier or acolyte else BLUE if storm or tower else JADE
    gait(p,LEATHER,5)
    if not watch:cape(p,sh,12 if tower or hier else 9,-19,r,hedge)
    torso(p,sh,10 if watch or hier else 8,STEEL if watch else r,-28)
    arm(p,(-9,sh+5),(-13,-34),(-14,-28+s),STEEL if watch else r,6)
    arm(p,(9,sh+6),(12,-34),(13,-27-s),STEEL if watch else r,5)
    if watch:
        x,y=head(p,sh,LEATHER)
        p.poly([(x-7,y+3),(x-6,y-4),(x-2,y-7),(x+4,y-5),(x+6,y+3)],STEEL)
        p.line([(x-9,y+3),(x+8,y+3)],STEEL+3,2)
        p.line([(x-2,y-6),(x-2,y+2)],STEEL+2)
        if p.back:p.plate(x,y+12,6,11,STEEL)
        p.line([(-6,-42),(6,-42)],JADE+2,4)
        p.line([(-5,-33),(5,-33)],STEEL+2)
        p.line([(15,-4),(15,-69)],LEATHER,3)
        p.poly([(12,-68),(15,-78),(18,-68)],STEEL+2)
        shield(p,-13,-18+s)
    elif hier or acolyte:
        x,y=hood(p,sh,r,True)
        if hier:
            # Tall split mitre and ivory stole; back remains cloth, no mask.
            p.poly([(x-7,y+1),(x-6,y-10),(x-2,y-17),(x,y-9),(x+4,y-16),(x+7,y+1)],RED)
            p.line([(x-5,y-8),(x-2,y-13),(x,y-4),(x+4,y-12)],LEATHER+3)
            for xx in (-6,5):p.line([(xx,sh+3),(xx,-22)],LINEN+2,3)
            if not p.back:
                p.plate(x,y+12,4,11,LINEN)
                p.line([(x-3,y+5),(x+2,y+5)],INK)
                p.line([(x,y+8),(x,y+11)],INK)
            p.line([(-15,-7+s),(-15,-64+s)],LEATHER,3)
            p.poly([(-15,-76+s),(-9,-68+s),(-15,-60+s),(-21,-68+s)],LEATHER+3)
            p.poly([(-15,-73+s),(-12,-68+s),(-15,-63+s),(-18,-68+s)],RED)
        else:
            blade(p,13,-28-s,13)
            p.line([(-14,-28+s),(-14,-39+s)],LINEN+2,3)
            p.poly([(-16,-39+s),(-15,-46+s),(-12,-41+s),(-14,-38+s)],core.GOLD)
            p.line([(-7,sh+8),(0,-29),(6,sh+8)],LEATHER+3)
    else:
        x,y=head(p,sh,STEEL if tower else LEATHER)
        if hedge or tower:
            # Bent felt cap versus tall, stiff star cap.
            top=-19 if tower else -10
            p.poly([(x-8,y+1),(x-3,y+top),(x+4,y+top-2),(x+7,y+top+4),(x+3,y-3),(x+6,y+1)],r)
            p.line([(x-10,y+1),(x+9,y+1)],r+3,2)
            if tower:
                p.line([(x-2,y-14),(x+1,y-14)],LINEN+3)
                p.line([(x,y-16),(x,y-12)],LINEN+3)
        else:
            p.line([(x-5,y+1),(x+5,y+1)],STEEL+3,2)
            p.poly([(x-1,y),(x+1,y-5),(x+3,y)],core.GOLD)
        if not p.back:
            p.poly([(x-4,y+10),(x+3,y+10),(x+2,y+18),(x-1,y+22),(x-4,y+16)],LINEN if tower else LEATHER)
            p.line([(x-2,y+12),(x-1,y+17)],LINEN+3 if tower else LEATHER+3)
        p.line([(-15,-6+s),(-15,-65+s)],LEATHER,3)
        if hedge:
            p.line([(-15,-65+s),(-12,-70+s),(-8,-69+s)],LEATHER+2,3)
            for xx,yy in [(-12,-64),(-17,-58)]:p.poly([(xx,yy+s),(xx-4,yy-5+s),(xx,yy-7+s),(xx+3,yy-4+s)],JADE+2)
            p.plate(11,-22-s,5,10,LEATHER)
        elif storm:
            p.poly([(-16,-76+s),(-10,-76+s),(-15,-69+s),(-10,-69+s),(-18,-59+s),(-15,-68+s),(-20,-68+s)],LINEN+3)
            p.poly([(11,-33-s),(16,-40-s),(14,-32-s),(19,-32-s),(13,-24-s)],core.GOLD)
        else:
            p.poly([(-15,-79+s),(-10,-72+s),(-15,-64+s),(-20,-72+s)],BLUE)
            p.line([(-15,-76+s),(-13,-72+s),(-15,-68+s)],LINEN+3,2)
            p.plate(13,-23-s,6,14,LEATHER)
            if not p.back:p.line([(10,-34-s),(16,-34-s),(16,-27-s),(10,-27-s)],LINEN+2)
        if tower:
            for xx in (-6,5):p.line([(xx,sh+4),(xx,-23)],LEATHER+3,2)
    belt(p,-28)
    return p.finish()


BEASTS={
 'bristleback':('boar',LEATHER,-29,0), 'ironbristle':('boar',STEEL,-38,1),
 'thornhide-boar':('boar',JADE,-36,2), 'oldtusk-the-unfelled':('boar',LEATHER,-43,3),
 'barrow-bear':('bear',STEEL,-35,0), 'cragback':('bear',LEATHER,-43,1),
 'stonepelt-elder':('bear',LINEN,-48,2), 'ditch-cur':('dog',LEATHER,-29,0),
 'hearthless-sire':('dog',LINEN,-40,1)}


def beast_head(p,x,y,r,kind,level):
    if kind=='dog':
        canine_head(p,x,y,r)
        if level:
            p.line([(x-3,y+8),(x-3,y+12)],LINEN+4,2)
        else:
            # Drooping hound ear fixed to the rear cheek, not the spine.
            p.poly([(x+3,y-7),(x+8,y-7),(x+9,y+5),(x+5,y+9),(x+3,y+2)],r)
        return
    if p.side:
        # Head projects forward of the shoulder; ear shares its upper contour.
        p.poly([(x-7,y-9),(x+3,y-10),(x+7,y-3),(x+4,y+7),(x-7,y+8),(x-16,y+4),(x-16,y-1),(x-9,y-3)],r)
        p.poly([(x-6,y-6),(x+2,y-7),(x+3,y),(x-6,y+5),(x-13,y+2)],r+2,None)
        if kind=='bear':p.plate(x+2,y-6,4,9,r)
        else:p.poly([(x,y-6),(x,y-15),(x+7,y-10),(x+5,y-3)],r)
        p.line([(x+1,y-10),(x+3,y-8)],r+3,2)
        p.line([(x-7,y-3),(x-5,y-3)],INK,2)
        p.line([(x-7,y-4),(x-6,y-4)],LINEN+3)
        p.plate(x-13,y+4,4,6,LEATHER if kind=='bear' else r)
        p.line([(x-16,y),(x-14,y)],INK,2)
        p.line([(x-12,y+5),(x-5,y+5)],INK)
        if kind=='boar':
            p.line([(x-9,y+6),(x-11,y+3),(x-12,y-3-level)],INK,4)
            p.line([(x-9,y+5),(x-11,y+2),(x-12,y-3-level)],LINEN+3,2)
    else:
        for sign in (-1,1):
            if kind=='bear':p.plate(x+sign*7,y-5,4,9,r)
            else:p.poly([(x+sign*4,y-7),(x+sign*10,y-16),(x+sign*11,y-6)],r)
        p.poly([(x-7,y-9),(x+7,y-9),(x+10,y-2),(x+7,y+8),(x+3,y+11),(x-4,y+11),(x-8,y+7),(x-10,y-2)],r)
        p.poly([(x-5,y-6),(x+4,y-6),(x+6,y+3),(x+3,y+8),(x-4,y+8),(x-6,y+2)],r+2,None)
        for xx in (-6,4):
            p.line([(x+xx,y-1),(x+xx+1,y-1)],INK,2)
            p.line([(x+xx,y-2),(x+xx,y-2)],LINEN+3)
        p.plate(x,y+10,5,8,LEATHER if kind=='bear' else r)
        p.line([(x-3,y+5),(x+2,y+5)],INK,2)
        if kind=='boar':
            for sign in (-1,1):
                pts=[(x+sign*5,y+9),(x+sign*9,y+6),(x+sign*10,y-level)]
                p.line(pts,INK,4);p.line(pts,LINEN+3,2)
            p.line([(x,y+5),(x,y+5)],r+3)


def beast_paw(p,x,y,st,r,kind):
    if kind=='dog':return paw(p,x,y,st,r)
    dx=st*4 if p.side else 0
    fy=y-p.bob+(st*3 if not p.side else 0)-(3 if p.phase==1 and x<0 else 0)
    width=7 if kind=='bear' else 5
    p.line([(x,y-17),(x+dx//2,y-8),(x+dx,fy-2)],INK,width+2)
    p.line([(x,y-17),(x+dx//2,y-8),(x+dx,fy-2)],r+(2 if y==-2 else 1),width)
    p.line([(x+dx-3,fy),(x+dx+3,fy)],r+2 if kind=='bear' else STEEL,3)
    if kind=='bear':
        for off in (-2,0,2):p.line([(x+dx+off,fy),(x+dx+off,fy+1)],LINEN+2)
    else:p.line([(x+dx,fy-1),(x+dx,fy+1)],INK)


def beasts(facing,phase,cid):
    kind,r,top,level=BEASTS[cid];p=figure(facing,phase);p.sx=1;s=p.step
    # Away view: small nape and ear backs before the back/rump silhouette.
    if p.back:
        for sign in (-1,1):
            if kind=='bear':p.plate(sign*6,top+1,4,9,r)
            else:p.poly([(sign*3,top+5),(sign*7,top-10),(sign*10,top+2)],r)
        p.plate(0,top+10,7,15,r)
    if not p.back and kind!='bear':
        pts=[(12,-18),(19,-20),(20,-27+s),(17,-30+s)]
        p.line(pts,INK,3);p.line(pts,r+2)
    for x,st in [(-8,-s),(10,s)]:beast_paw(p,x,-6,st,r,kind)
    p.poly([(-14,-18),(-14,top+10),(-8,top),(5,top-2),(13,top+4),(17,top+14),(16,-18),(10,-12),(-8,-12)],r)
    p.poly([(-11,top+11),(-6,top+3),(4,top+1),(10,top+6),(12,-20),(-8,-20)],r+2,None)
    if kind=='boar':
        for xx in (-8,-3,2,7,12):p.poly([(xx,top+6),(xx+1,top-5-level),(xx+5,top+4)],STEEL if level==1 else r)
        if level==2:
            for xx,yy in [(-7,top+10),(5,top+7),(12,top+15)]:p.poly([(xx,yy),(xx+3,yy-7),(xx+5,yy+3)],LEATHER+3)
        if level==3:
            p.line([(4,top+5),(8,top+10),(6,top+14)],LINEN+2,2)
    elif kind=='bear' and level:
        # Crag ridge / pale elder shoulder mantle.
        for xx in (-9,-2,6):p.poly([(xx,top+7),(xx+3,top-5),(xx+8,top+5)],STEEL if level==1 else r)
        p.line([(-8,top+10),(-2,top+6),(4,top+9)],r+3,2)
    elif kind=='dog' and level:
        for sign in (-1,1):p.poly([(sign*5,top+5),(sign*14,top+3),(sign*11,top+12),(sign*16,top+14),(sign*10,top+21)],STEEL)
    for x,st in [(-10,s),(10,-s)]:beast_paw(p,x,-2,st,r,kind)
    if p.back:
        if kind=='bear':p.plate(0,-12,3,6,r)
        else:
            pts=[(1,-17),(3,-8),(7+s,-4),(9+s,-8)]
            p.line(pts,INK,4);p.line(pts,r+2,2)
        p.line([(-5,top+8),(0,top+5),(5,top+8)],r+3)
    else:
        beast_head(p,-5 if p.side else 0,top+10,r,kind,level)
        if cid=='barrow-bear':p.line([(-7,top+17),(0,top+21),(6,top+17)],LINEN+2,3)
        if cid=='oldtusk-the-unfelled' and not p.side:
            p.line([(-8,top+19),(-12,top+14),(-13,top+6)],LINEN+4,2)
    return p.finish()


def stalker(facing,phase,elder):
    p=figure(facing,phase);s=p.step;r=LEATHER if not elder else STEEL
    sh=-58 if elder else -46;gait(p,r,7,-26,True)
    torso(p,sh,14 if elder else 10,r,-26)
    for sign in (-1,1):
        arm(p,(sign*12,sh+7),(sign*16,-34),(sign*17,-23+sign*s*3),r,7)
        for dx in (-2,1,3):p.line([(sign*17+dx,-23+sign*s*3),(sign*17+dx-1,-17+sign*s*3)],LINEN+3)
    if elder:
        for sign in (-1,1):p.poly([(sign*3,sh+3),(sign*10,sh-8),(sign*12,sh-1),(sign*18,sh-3),(sign*16,sh+11),(sign*19,sh+17),(sign*10,sh+13)],LINEN)
        if p.back:
            p.line([(0,sh+6),(0,-29)],LINEN+2,3)
        else:p.line([(-8,sh+13),(0,sh+24),(8,sh+13)],LINEN+2,3)
    else:
        # Torn logger's green shirt exposes forearms and wolf head.
        torso(p,sh,9,JADE,-28)
        p.poly([(-10,-30),(10,-30),(9,-20),(4,-23),(1,-19),(-4,-24),(-9,-21)],JADE)
        if not p.back:p.line([(-3,sh+5),(-3,-29)],LEATHER+2,2)
        belt(p,-28)
    y=sh-7
    if p.back:
        p.poly([(-9,y+8),(-9,y-9),(-6,y-18),(-2,y-10),(4,y-10),(8,y-18),(10,y+4),(5,y+10)],r)
        p.line([(-4,y-6),(0,y-2),(4,y-6)],r+3,2)
    else:canine_head(p,-3 if p.side else 0,y,r)
    if elder:
        p.poly([(-8,-29),(8,-29),(9,-19),(3,-22),(-2,-18),(-9,-21)],LEATHER)
    return p.finish()


def shrub(facing,phase):
    p=figure(facing,phase);s=p.step;p.sx=.95
    for sign in (-1,1):
        st=s*sign;x=sign*5;fx=x+(st*5 if p.side else st)
        fy=-3-p.bob+(st*3 if not p.side else 0)-(3 if phase==1 and sign<0 else 0)
        p.line([(x,-21),(x+sign*3,-12),(fx,fy)],INK,5)
        p.line([(x,-21),(x+sign*3,-12),(fx,fy)],LEATHER+2,3)
        p.line([(fx-3,fy),(fx+3,fy)],LEATHER+3,2)
        p.line([(sign*7,-33),(sign*15,-29),(sign*18,-18+st*3)],LEATHER,4)
        p.line([(sign*15,-29),(sign*20,-32)],LEATHER+3,2)
    p.plate(0,-17,8,26,LEATHER)
    for x,y,w in [(-10,-31,8),(9,-32,8),(-5,-42,9),(6,-44,8),(0,-30,9)]:
        p.poly([(x-w,y),(x-w+1,y-8),(x-3,y-12),(x,y-9),(x+5,y-11),(x+w,y-5),(x+w-2,y+4),(x+1,y+6)],JADE)
        p.line([(x-w+3,y-5),(x-3,y-9),(x,y-6)],JADE+3,2)
        p.line([(x+4,y),(x+7,y-3)],JADE+2,2)
    for sign in (-1,1):p.poly([(sign*10,-35),(sign*19,-43),(sign*15,-32)],LEATHER+2)
    if not p.back:
        for x in ([-5] if p.side else [-5,3]):p.line([(x,-31),(x+1,-31)],core.GOLD,2)
        p.line([(-3,-25),(0,-23),(3,-25)],INK)
    return p.finish()


def warder(facing,phase,cid):
    clay=cid=='clay-warder';large=cid=='runeforged-colossus';r=RUST if clay else STEEL if large else LEATHER
    p=figure(facing,phase);s=p.step;sh=-62 if large else -51
    gait(p,r,8,-28)
    p.plate(0,-26,13,abs(sh+26),r)
    for sign in (-1,1):
        x=sign*14;yy=-24+sign*s*3
        p.line([(x,sh+10),(sign*17,-36),(sign*17,yy)],INK,10)
        p.line([(x,sh+10),(sign*17,-36),(sign*17,yy)],r+1,8)
        p.plate(sign*17,yy+5,5,11,r)
        p.plate(sign*13,sh+17,7,17 if large else 12,r)
        if not clay:p.line([(sign*13,sh+6),(sign*13,sh+13)],r+3,2)
    p.plate(-2 if p.side else 0,sh+3,7,18,r)
    if not p.back:
        p.eyes(sh-7,JADE+3 if clay else core.GOLD)
        p.line([(-3,sh-1),(3,sh-1)],INK,2)
        if not clay:
            p.poly([(-5,sh+10),(0,sh+7),(5,sh+10),(3,sh+18),(-3,sh+18)],JADE)
            p.line([(0,sh+10),(0,sh+15)],JADE+3,2)
    else:
        p.line([(0,sh+10),(0,-30)],r+3,2)
        p.line([(-4,sh-8),(3,sh-8)],r+2)
    if clay:
        p.line([(-8,sh+8),(-3,sh+14),(-5,sh+20),(0,sh+23)],r,2)
        p.line([(8,-33),(3,-36),(6,-41)],r)
    elif large:
        for x,y in [(-8,-39),(6,-44),(-16,-30),(14,-32)]:
            p.line([(x-1,y-4),(x+2,y-2),(x-1,y+1),(x+2,y+3)],JADE+3)
        p.poly([(-8,sh-13),(-8,sh-20),(8,sh-20),(8,sh-13)],STEEL)
        p.line([(-6,sh-18),(5,sh-18)],STEEL+3)
    else:
        p.plate(-13,-19+s,7,22,LEATHER)
        if not p.back:p.line([(-13,-37+s),(-13,-23+s)],JADE+2,2)
    return p.finish()


def fiend(facing,phase,cid,flying=False):
    imp=cid=='ash-imp';duke=cid=='sulfur-duke'
    p=figure(facing,phase);p.sx=.8 if p.side else 1;s=p.step;r=STEEL if imp else RUST
    sh=-34 if imp else -55 if duke else -48
    if flying:p.base-=6 if duke else 13
    # Tail and membrane wings behind the torso, with moving wingtip silhouettes.
    p.line([(5,-23),(15,-15),(20,-19+s),(19,-28+s)],INK,3)
    p.line([(5,-23),(15,-15),(20,-19+s),(19,-28+s)],r+2)
    p.poly([(19,-31+s),(22,-25+s),(16,-25+s)],r+2)
    if imp or duke:
        for sign in (-1,1):
            dy=[-2,5,-7][phase] if flying else 0
            p.poly([(sign*7,sh+10),(sign*13,sh-5),(sign*21,sh-10+dy),(sign*21,sh+12+dy),(sign*17,sh+8+dy),(sign*14,sh+17),(sign*9,sh+17)],RED if duke else STEEL)
            p.line([(sign*7,sh+10),(sign*13,sh-5),(sign*21,sh-10+dy)],r+3)
            p.line([(sign*13,sh-5),(sign*17,sh+8+dy)],r+2)
    gait(p,r,5 if imp else 7,-19 if imp else -26,True)
    torso(p,sh,7 if imp else 11,r,-20 if imp else -27)
    for sign in (-1,1):
        arm(p,(sign*8,sh+6),(sign*12,sh+17),(sign*13,-18+sign*s*2),r,4 if imp else 6)
    x=-3 if p.side else 0;y=sh-8
    p.plate(x,y+9,6 if imp else 8,17,r)
    for sign in (-1,1):
        hx=x+sign*5
        p.line([(hx,y-4),(hx+sign*3,y-12),(hx+sign*1,y-17)],INK,4)
        p.line([(hx,y-4),(hx+sign*3,y-12),(hx+sign*1,y-17)],LEATHER+3,2)
    if not p.back:
        for xx in ([-4] if p.side else [-4,3]):p.line([(x+xx,y),(x+xx+1,y)],core.GOLD,2)
        p.line([(x-3,y+6),(x+3,y+6)],INK,2)
        for xx in (-2,2):p.line([(x+xx,y+6),(x+xx,y+9)],LINEN+3)
        if not imp:
            p.poly([(x-5,y+10),(x+5,y+10),(x+4,y+16),(x,y+22),(x-4,y+17)],STEEL)
            p.line([(x-2,y+12),(x,y+18)],STEEL+2)
    else:p.line([(x-3,y-4),(x,y-1),(x+3,y-4)],r+3)
    if duke:
        p.poly([(-11,-28),(11,-28),(10,-20),(4,-22),(0,-18),(-5,-22),(-11,-21)],LEATHER)
        if not p.back:p.line([(-7,sh+9),(0,sh+14),(7,sh+9)],LEATHER+3,2)
    if not imp and not duke:
        p.line([(-16,-5+s),(-16,-63+s)],STEEL+2,2)
        p.line([(-20,-69+s),(-20,-63+s),(-12,-63+s),(-12,-69+s)],STEEL+2,2)
        p.line([(-16,-63+s),(-16,-73+s)],STEEL+3,2)
    return p.finish()


def ooze(facing,phase,cid):
    p=figure(facing,phase);p.sx=1;s=p.step
    gold='ooze' in cid;r=GOLD_METAL if gold else STEEL
    stage=0 if cid=='quicksilver-bead' else 1 if cid in ('quicksilver-puddle','gilded-ooze') else 2
    w=[9,15,20][stage];top=[-21,-28,-39][stage]
    if cid=='gilded-ooze':w=17;top=-25
    # Asymmetric contact lobes exchange their reach; passing contracts the skirt.
    p.poly([(-w,-8),(-w+2,top+12),(-w+6,top+3),(-2,top),(6,top+2),(w-3,top+9),
            (w, -10),(w+s,-4),(w-4,-2),(7-s*3,-4),(2,-2),(-5+s*3,-3),(-w+2,-2)],r)
    p.poly([(-w+4,-10),(-w+5,top+12),(-w+8,top+5),(-2,top+2),(4,top+4),(6,top+10),
            (2,-9),(-6,-6)],r+2,None)
    p.line([(-w+7,top+8),(-w+9,top+5),(-2,top+4)],r+4,2)
    p.line([(w-5,top+14),(w-3,-10),(w-5,-6)],r+1,2)
    p.line([(-w+3,-5),(-7+s*3,-6),(-3,-4)],r+3)
    if not p.back:
        hx=-4 if p.side else 0
        for xx in ([-3] if p.side else [-4,3]):p.line([(hx+xx,top+13),(hx+xx,top+15)],INK,2)
        p.line([(hx-1,top+19),(hx+2,top+19)],r)
    else:p.line([(2,top+9),(4,top+12),(3,top+16)],r+3)
    if stage==2 and not gold:
        # Satellite beads are visibly connected by narrow liquid bridges.
        for x in (-13,12):
            p.line([(x,top+13),(x+s*2,top+2)],r+2,3)
            p.plate(x+s*2,top+3,4,7,r)
    if gold:
        for x,y in [(-8,-10),(6,-8),(1,top+8)]:
            p.plate(x,y,3,5,r);p.line([(x-1,y-3),(x+1,y-3)],r+4)
        if stage==2:
            p.poly([(-10,top+5),(-12,top-7),(-5,top-2),(0,top-12),(5,top-2),(11,top-7),(9,top+5)],r+2)
            p.line([(-9,top+2),(8,top+2)],r+4,2)
            if not p.back:p.line([(0,top-2),(0,top+1)],RED+2,2)
    return p.finish()


def snake(facing,phase,small):
    p=figure(facing,phase);p.sx=.82 if small else .96;p.sy=.7 if small else 1.1;s=p.step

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
    if not p.back:
        # Adder's sharp fangs versus the ancient python's scarred brow.
        if small:
            for x,y in ([(-18,-44),(-13,-44)] if p.side else [(-5,-47),(4,-47)]):
                p.line([(x,y),(x,y+5)],LINEN+4,2)
        else:
            p.line([(-18,-52),(-16,-50),(-14,-52)] if p.side else [(-5,-59),(-2,-56),(1,-59)],LEATHER+3)
    # Broken ochre saddle bands, no all-over texture noise.
    for x,y in ([(7,-27),(-1,-8)] if p.side else [(-12,-29),(11,-9)]):
        p.line([(x-2,y-2),(x,y),(x+2,y-2)],LEATHER+3,2)
    return p.finish()


def bird(facing,phase,small,flying=False):
    p=figure(facing,phase);p.sx=.85 if small else 1;p.sy=.8 if small else 1.05;s=p.step;y=-43 if flying else -29
    r=LEATHER if small else STEEL
    if not flying:
        for sign in (-1,1):
            x=sign*(4 if not p.side else 2);st=s*sign
            dx=st*4 if p.side else 0;fy=-2-p.bob+(st*3 if not p.side else 0)-(4 if phase==1 and sign<0 else 0)
            p.line([(x,y+8),(x+dx,-10),(x+dx,fy)],LEATHER+2,2)
            p.line([(x+dx-3,fy),(x+dx+3,fy)],LEATHER+3,2)
    if p.side:
        p.poly([(2,y+3),(11,y+4),(21,y+15),(16,y+14),(18,y+19),(9,y+15),(4,y+11)],r)
        p.line([(9,y+9),(17,y+15)],r+2,2)
    else:p.poly([(-5,y+3),(6,y+3),(10+s,y+19),(3,y+16),(0,y+20),(-6,y+17),(-9+s,y+19)],r)
    p.plate(0,y+12,9,27,r)
    if not p.back:p.plate(-4 if p.side else -2,y+8,4,17,LINEN)
    if p.side:
        yy=[-17,-2,-27][phase] if flying else -4
        p.poly([(1,y-10),(10,y+yy-6),(16,y+yy-4),(17,y+yy+1),(10,y+6),(3,y+12)],r)
        p.line([(4,y-9),(11,y+yy-3),(14,y+yy-1)],r+3,2)
    for sign in (() if p.side else (-1,1)):
        if flying:
            yy=[-16,-3,-24][phase]
            pts=[(sign*5,y-9),(sign*14,y+yy),(sign*21,y+yy-4),(sign*21,y+yy+4),
                 (sign*18,y+yy+9),(sign*16,y+yy+5),(sign*13,y+yy+12),(sign*9,y+8)]
        else:pts=[(sign*5,y-9),(sign*11,y-5),(sign*13,y+6),(sign*9,y+14),(sign*6,y+11)]
        p.poly(pts,r)
        p.line([pts[0],pts[1],pts[2]],LINEN+3,2)
        if not flying:p.line([(sign*9,y),(sign*10,y+8)],r+2,2)
        else:
            for dx in (9,13,17):p.line([(sign*dx,y+yy+2),(sign*(dx-1),y+yy+7)],r+2)
    if p.side:
        for dx in (6,9,12):p.line([(dx,y-2),(dx-3,y+8)],r+2)
    if flying:
        for sign in (-1,1):p.line([(sign*3,y+10),(sign*5,y+14),(sign*7,y+12)],LEATHER+2,2)
    hx=-5 if p.side else 0
    p.plate(hx,y-9,6,13,STEEL)
    if not small:
        p.poly([(hx-5,y-20),(hx-4,y-33),(hx,y-26),(hx+4,y-34),(hx+6,y-19)],LEATHER)
        p.line([(hx-3,y-28),(hx-1,y-24)],LEATHER+4,2)
    else:
        p.line([(hx-4,y-20),(hx+3,y-20)],LEATHER+2,2)
    if not small:p.line([(hx-2,y-24),(hx,y-21)],LINEN+3)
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
    family=BATCH11[cid][1]
    if cid in BEASTS:return lambda f,p:beasts(f,p,cid)
    if family in ('adept','cultist','shieldbearer'):return lambda f,p:humans(f,p,cid)
    if family=='thornling':return shrub
    if family=='stalker':return lambda f,p:stalker(f,p,cid.startswith('pack-'))
    if family=='warder':return lambda f,p:warder(f,p,cid)
    if family=='fiend':return lambda f,p:fiend(f,p,cid,flying)
    if family=='serpent':return lambda f,p:snake(f,p,cid=='fen-adder')
    if family=='raptor':return lambda f,p:bird(f,p,cid=='crag-kite',flying)
    return lambda f,p:ooze(f,p,cid)


def sheet_ids():
    return [f'{cid}-{mode}' for cid in BATCH11 for mode in (['walk','fly'] if cid in FLYERS else ['walk'])]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    creatures={c['id']:c for c in pack['creatures']};sheets={s['id']:s for s in pack['sheets']}
    for cid,(name,family,old) in BATCH11.items():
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
            if f'`{sid}.png`' not in credits:credits+=f'- `{sid}.png` — generated by script (`batch11.py`); native indexed pixel art.\n'
        assert find(pack,name)==cid
    for legacy in pack['creatures']:
        if not legacy['match']:legacy['match']=[legacy['id'].replace('-', ' ').title()]
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)
    return pack


def coverage(pack):
    rows=audit(pack);counts={}
    lines=['# Creature art coverage — batch 11','','All 33 unblocked borrowed fantasy figures replaced. Jazz Age Pickpocket remains blocked by the setting-blind name lookup; the modern hoodie is preserved. Exposure ranking is the same source-derived inventory9 audit as batch 10, not measured encounter frequency.','',
      '| Setting | Slots | Own | Borrowed | Unmatched |','| --- | ---: | ---: | ---: | ---: |']
    for setting in SETTINGS:
        counts[setting]={k:sum(r['setting']==setting and r['status']==k for r in rows) for k in ('own','borrowed','unmatched')}
        c=counts[setting];lines.append(f"| {setting} | {sum(c.values())} | {c['own']} | {c['borrowed']} | {c['unmatched']} |")
    totals={k:sum(r['status']==k for r in rows) for k in ('own','borrowed','unmatched')}
    lines+=['','Own 135 → 168; borrowed 34 → 1; unmatched 446 → 446; total 615. High fantasy: 113/113 own.','',
            '## Remaining borrowed and unmatched figures','', '| Status | Setting | Family | Name | Figure | Score |','| --- | --- | --- | --- | --- | ---: |']
    for r in rows:
        if r['status']!='own':lines.append(f"| {r['status']} | {r['setting']} | {r['family']} | {r['name']} | {r['art'] or '—'} | {r['score']} |")
    (JOB/'MISSING.md').write_text('\n'.join(lines)+'\n')
    (JOB/'coverage.json').write_text(json.dumps(dict(total=len(rows),**totals,settings=counts,rows=rows),indent=2)+'\n')


def review():
    credits=[];order=list(BATCH11)
    contact=Image.new('RGB',(7*56,6*106),'#45484a')
    for row in range(6):
        for col,cid in enumerate(order[row*6:row*6+6]+['gnoll']):
            frame=reference(cid);contact.paste(frame,(col*56+4,row*106),frame)
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST);d=ImageDraw.Draw(out)
        for row in range(6):
            for col,cid in enumerate(order[row*6:row*6+6]+['gnoll']):
                label=cid if scale==4 else str(row*6+col+1) if cid!='gnoll' else 'gnoll'
                d.text((col*56*scale+2,row*106*scale+96*scale),label,fill='#eee8d2')
        name=f'contact-sheet-x{scale}.png';out.save(JOB/name);credits.append(f'- `{name}` — generated by script; nearest-neighbour contact sheet, gnoll reference.')
    native=[]
    for sid in sheet_ids():
        cid=sid.rsplit('-',1)[0];im=Image.open(ART/(sid+'.png')).convert('RGBA')
        plate=Image.new('RGBA',(240,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            plate.alpha_composite(reference('gnoll',row),(144,row*100+4))
            plate.alpha_composite(reference(BATCH11[cid][2],row),(192,row*100+4))
        for scale in (1,8):
            out=plate.resize((240*scale,400*scale),Image.Resampling.NEAREST).convert('RGB')
            if scale==8:
                d=ImageDraw.Draw(out)
                for row,label in enumerate(('down','left','right','up')):d.text((8,row*800+5),f'{sid} / {label} / contact - passing - contact | gnoll | previous figure',fill='#eee8d2')
            name=f'{sid}-all-frames-x{scale}.png';out.save(JOB/name)
            credits.append(f'- `{name}` — generated by script; all twelve frames beside gnoll and previous figure.')
        native.append((sid,plate.convert('RGB')))
    for start in range(0,len(native),12):
        page=Image.new('RGB',(960,3*416),'#45484a');d=ImageDraw.Draw(page)
        for i,(sid,plate) in enumerate(native[start:start+12]):
            x=(i%4)*240;y=(i//4)*416
            d.text((x+2,y+1),sid,fill='#eee8d2');page.paste(plate,(x,y+16))
        name=f'native-review-{start//12+1}.png';page.save(JOB/name)
        credits.append(f'- `{name}` — generated by script; unscaled all-frame review atlas with reference columns.')
    (JOB/'CREDITS.md').write_text('# Batch 11 review images\n\nReference art retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for sid in sheet_ids():
        cid,mode=sid.rsplit('-',1);core.sheet(sid,painter(cid,mode=='fly'))
    coverage(register());review()
    print('Wrote',len(BATCH11),'creatures,',len(sheet_ids()),'sheets:',JOB)

if __name__=='__main__':main()
