"""Batch 8: jazz-age street figures and modern-supernatural initiates.
Run with art-tools Python. SPRITE_JOB_DIR overrides review output. No git writes.
Native integer drawing, fixed material ramps, twelve frames per indexed sheet.
Reuses the accepted batch-7 anatomy strokes; each role owns its costume/pose.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from batch7 import INK, STEEL, LEATHER, JADE, SKIN, BLUE, RED, RUST, LINEN
from batch7 import COLORS, figure, legs, torso, arm, head, belt
from inventory import ART, families, find, write_report

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent / 'sprites8'))
BATCH8 = {
    'bruiser': ('Bruiser', 'the_1920s', 'sellsword'),
    'enforcer': ('Enforcer', 'the_1920s', 'sellsword'),
    'made-man': ('Made Man', 'the_1920s', 'sellsword'),
    'beat-cop': ('Beat Cop', 'the_1920s', 'shieldbearer'),
    'dry-agent': ('Dry Agent', 'the_1920s', 'shieldbearer'),
    'gunsel': ('Gunsel', 'the_1920s', 'shooter'),
    'drum-gun-man': ('Drum-Gun Man', 'the_1920s', 'shooter'),
    'stick-up-man': ('Stick-up Man', 'the_1920s', 'cutpurse'),
    'bagman': ('Bagman', 'the_1920s', 'hoardling'),
    'mob-lieutenant': ('Mob Lieutenant', 'the_1920s', 'captain'),
    'back-alley-doc': ('Back-Alley Doc', 'the_1920s', 'field-medic'),
    'tip-off-kid': ('Tip-Off Kid', 'the_1920s', 'glimmerling'),
    'cult-initiate': ('Cult Initiate', 'modern_supernatural', 'cultist'),
    'coven-initiate': ('Coven Initiate', 'modern_supernatural', 'adept'),
    'hunter-initiate': ('Hunter Initiate', 'modern_supernatural', 'shooter'),
}


def hat(p, xy, ramp=LEATHER, style='fedora'):
    x, y = xy
    if style == 'cap':
        p.poly([(x-7,y),(x-5,y-5),(x+2,y-6),(x+7,y-2),(x+6,y+2),(x-7,y+2)],ramp)
        p.line([(x-6,y+3),(x+5,y+3)] if p.back else [(x-9,y+3),(x+1,y+3)],ramp+2,2)
        p.line([(x-4,y-4),(x+2,y-4),(x+5,y-2)],ramp+3)
    elif style == 'cloche':
        p.poly([(x-7,y+3),(x-6,y-5),(x-3,y-8),(x+3,y-7),(x+7,y-3),
                (x+7,y+4),(x+10,y+6),(x-8,y+6)],ramp)
        p.line([(x-5,y-5),(x-2,y-6),(x+2,y-5)],ramp+3)
        p.line([(x-7,y+2),(x+6,y+2)],RED+2,2)
        p.plate(x+5,y+3,2,4,LEATHER)
    else:
        p.poly([(x-8,y+2),(x-6,y-5),(x-3,y-7),(x+4,y-7),
                (x+7,y-5),(x+8,y+2)],ramp)
        p.poly([(x-5,y-4),(x-3,y-5),(x+4,y-5),(x+5,y-2),(x-5,y-2)],ramp+1,None)
        p.line([(x-2,y-5),(x+2,y-5)],ramp)
        p.line([(x-7,y),(x+7,y)],STEEL,2)
        p.poly([(x-12,y+3),(x-6,y+1),(x+8,y+1),(x+12,y+3),(x+7,y+5),(x-9,y+5)],ramp)
        p.line([(x-10,y+3),(x+8,y+3)],ramp+3)


def bob_head(p, sh, hair=STEEL):
    x, y = head(p,sh,hair)
    p.poly([(x+3,y-2),(x+6,y+1),(x+7,y+12),(x+3,y+13),(x+3,y+6)],hair)
    p.line([(x+5,y+3),(x+5,y+10)],hair+2)
    if not p.side:
        p.poly([(x-5,y+2),(x-3,y+3),(x-3,y+11),(x-6,y+11)],hair)
    return x, y


def shirt(p, sh, width, ramp, hem=-25, tie=RED, stripes=False, vest=False):
    torso(p,sh,width,ramp,hem)
    if stripes:
        for x in range(-width+3,width-1,4):
            p.line([(x,sh+8),(x,hem-3)],ramp+2)
    if p.back:
        p.line([(-width+3,sh+8),(width-3,sh+8)],ramp+1)
        p.line([(0,hem-7),(0,hem)],INK)
    else:
        p.poly([(-4,sh+2),(4,sh+2),(2,sh+17),(0,sh+20),(-3,sh+14)],LINEN+2,None)
        p.line([(0,sh+5),(1,sh+16)],tie+2,2)
        p.poly([(-5,sh+2),(-2,sh+9),(-5,sh+11),(0,sh+21),(-7,sh+15)],ramp+1,None)
        p.poly([(5,sh+2),(3,sh+10),(5,sh+11),(0,sh+21),(7,sh+15)],ramp+2,None)
        p.line([(-5,sh+3),(-2,sh+9),(-4,sh+11)],ramp+3)
        p.line([(0,sh+22),(0,hem-4)],ramp+3)
        if vest:
            for yy in range(sh+19,hem-3,4):p.line([(0,yy),(1,yy)],LEATHER+3)
        p.line([(width-6,sh+14),(width-2,sh+14)],LINEN+2)


def coat(p, sh, width, ramp, hem=-12, stripes=False):
    s=p.step
    p.poly([(-width,sh+6),(width,sh+6),(width-2,-29),(width+2+s,hem),
            (3,hem+1),(0,hem-7),(-3,hem+1),(-width-2-s,hem),(-width+1,-29)],ramp)
    p.poly([(-width+2,sh+8),(-3,sh+8),(-4,-28),(-6-s,hem-2),(-width-s,hem-1)],ramp+1,None)
    p.line([(width-3,-28),(width+s,hem-2)],ramp+2)
    shirt(p,sh,width,ramp,-27,stripes=stripes)
    if p.back:
        p.line([(-width+2,sh+12),(width-2,sh+12)],ramp+2)
        p.line([(-width+3,-29),(width-3,-29)],ramp+3,2)
        p.line([(0,-27),(0,hem-5)],ramp+1)
    else:
        for xx in (-6,5):p.line([(xx,-29),(xx,-25)],ramp+3)


def pistol(p,x,y,long=False):
    # Silhouette only: dark barrel, small wood grip, no muzzle flash.
    end=x-(10 if long else 7)
    p.poly([(x-3,y-2),(x+2,y-2),(x+2,y+2),(x+4,y+6),(x,y+7),(x-2,y+2),
            (end,y+2),(end,y-1)],STEEL)
    p.line([(end+1,y),(x,y)],STEEL+3)
    p.line([(x+1,y+3),(x+2,y+5)],LEATHER+2,2)


def tommy(p, y):
    p.poly([(9,y-2),(14,y+2),(13,y+6),(5,y+3),(2,y+1),(-9,y+1),(-10,y-3),(5,y-3)],LEATHER)
    p.line([(-21,y-3),(5,y-3)],STEEL,4)
    p.line([(-20,y-4),(4,y-4)],STEEL+3)
    p.line([(-20,y-6),(-20,y-3)],STEEL+1)
    p.poly([(-7,y+1),(-3,y-1),(2,y+1),(4,y+5),(2,y+9),(-3,y+10),(-7,y+6)],STEEL)
    p.poly([(-5,y+2),(-2,y+1),(1,y+3),(2,y+6),(-2,y+8),(-5,y+6)],STEEL+1,None)
    p.line([(-4,y+2),(-2,y+1),(1,y+3)],STEEL+3)
    p.line([(-13,y),(-13,y+5)],LEATHER+2,3)


def shinwear(p, spread, ramp, top, bottom, width, highlight=False):
    """Socks/spats/boot shafts follow the same knee and ankle as the trousers."""
    for near,x,st in [(False,spread,-p.step),(True,-spread,p.step)]:
        if p.side:x=-2 if near else 2
        knee=x+st
        ankle=x+st*2
        p.line([(knee,top),(ankle,bottom)],ramp,width)
        if highlight:p.line([(knee-1,top+1),(ankle-1,bottom-1)],ramp+2)


def jazz(facing,phase,kind):
    p=figure(facing,phase,[1,2,3,0,4,5,2,0,3,1,5,4][kind])
    s=p.step
    if kind==0:
        # Speakeasy door bruiser: broad shoulders, rolled sleeves, waistcoat,
        # watch-chain and folded arms. No hat or gun; much wider than the enforcer.
        sh=-54
        legs(p,STEEL,hip=-28,spread=7)
        shirt(p,sh,13,LEATHER,-27,vest=True)
        head(p,sh,STEEL,'bald',-2)
        arm(p,(12,sh+8),(15,-34),(-3,-38+s),LINEN,7)
        arm(p,(-13,sh+8),(-16,-35),(7,-35-s),LINEN,7)
        if not p.back:
            p.line([(-7,-29),(-4,-27),(1,-28),(4,-31)],LEATHER+4)
            p.line([(-4,sh+6),(0,sh+8),(4,sh+6)],RED+2,3)
        else:
            torso(p,sh,11,LEATHER,-28)
            p.line([(-7,-32),(7,-32)],LEATHER+3,2)
    elif kind==1:
        # Flapper's bodyguard: slim tuxedo, bobbed hair, high-waisted wide trousers,
        # one sharply bent pistol arm and one low open hand.
        sh=-50
        legs(p,STEEL,hip=-28,spread=5)
        shirt(p,sh,8,STEEL,-24,tie=RED)
        arm(p,(7,sh+7),(11,-35),(11,-25-s),STEEL,4)
        arm(p,(-8,sh+7),(-14,-37),(-15,-47+s),STEEL,4)
        bob_head(p,sh)
        pistol(p,-14,-49+s)
        if not p.back:
            p.line([(-3,sh+4),(2,sh+7),(4,sh+4)],RED+3,2)
            p.line([(5,sh+12),(6,sh+12)],RED+3,2)
        p.line([(-6,-25),(6,-25)],LINEN+2)
    elif kind==2:
        # Made man: compact double-breasted pinstripe suit, fedora, white spats,
        # low revolver and carnation; distinct from the taller long-coated boss.
        sh=-50
        legs(p,BLUE,spread=5)
        shirt(p,sh,10,BLUE,-24,stripes=True)
        arm(p,(9,sh+8),(12,-36),(11,-27-s),BLUE,5)
        arm(p,(-10,sh+8),(-13,-34),(-12,-24+s),BLUE,5)
        hat(p,head(p,sh,STEEL),BLUE)
        shinwear(p,5,LINEN+2,-9,-7,4)
        pistol(p,-12,-23+s)
        if not p.back:
            for x in (-2,3):
                for yy in (-32,-27):p.line([(x,yy),(x,yy)],LEATHER+4)
            p.line([(5,sh+11),(6,sh+12)],RED+3,3)
    elif kind==3:
        # Beat cop: tall traditional tunic, domed service cap, brass buttons,
        # whistle chain, leather duty belt and hanging nightstick.
        sh=-55
        legs(p,BLUE,spread=5)
        torso(p,sh,10,BLUE,-24)
        arm(p,(9,sh+7),(12,-37),(11,-26-s),BLUE,5)
        arm(p,(-10,sh+7),(-12,-36),(-13,-27+s),BLUE,5)
        x,y=head(p,sh,STEEL)
        p.poly([(x-7,y),(x-6,y-6),(x-2,y-9),(x+4,y-7),(x+7,y-3),(x+6,y+2),(x-6,y+2)],BLUE)
        p.line([(x-7,y+1),(x+6,y+1)],LEATHER+2,2)
        p.line([(x-6,y+3),(x+5,y+3)] if p.back else [(x-9,y+3),(x+2,y+3)],STEEL,2)
        if not p.back:
            p.plate(x,y,2,5,LEATHER)
            p.line([(0,sh+5),(0,-28)],BLUE+2)
            for yy in range(sh+10,-28,5):p.line([(1,yy),(1,yy)],LEATHER+4)
            p.plate(-5,sh+14,2,5,LEATHER)
            p.line([(-5,sh+16),(-4,sh+21),(-1,sh+22)],STEEL+3)
        belt(p,-26,LEATHER)
        if p.back:p.line([(-3,-26),(2,-26)],LEATHER,3)
        p.plate(8,-23,3,9,LEATHER)
        p.line([(-13,-28+s),(-16,-9+s)],LEATHER,4)
        p.line([(-12,-28+s),(-15,-9+s)],LEATHER+2)
    elif kind==4:
        # Dry agent / G-man: long belted tan trench, high fedora, raised badge
        # wallet. The back is a rain yoke and split coat, never a second badge.
        sh=-55
        legs(p,STEEL,spread=5)
        coat(p,sh,10,LEATHER,-12)
        arm(p,(9,sh+7),(13,-39),(12,-28-s),LEATHER,6)
        arm(p,(-10,sh+7),(-15,-43),(-15,-51+s),LEATHER,6)
        hat(p,head(p,sh,STEEL),LEATHER)
        belt(p,-30,LEATHER)
        if p.back:p.line([(-3,-30),(2,-30)],LEATHER,3)
        p.plate(-15,-47+s,4,12,STEEL,False)
        if not p.back:
            p.plate(-15,-50+s,2,6,LEATHER)
            p.line([(-15,-54+s),(-15,-51+s)],LEATHER+4)
        else:p.line([(-17,-55+s),(-13,-55+s)],STEEL+2)
        pistol(p,12,-27-s)
    elif kind==5:
        # Gunsel: narrow young gunman in short plaid jacket, soft flat cap,
        # bent knees and an outstretched pistol, no long coat or body armour.
        sh=-46
        legs(p,LEATHER,hip=-25,spread=6,crouch=True)
        torso(p,sh,8,JADE,-24)
        for xx in (-5,1,5):p.line([(xx,sh+6),(xx,-27)],JADE+2)
        for yy in (sh+11,sh+18):p.line([(-7,yy),(7,yy)],JADE+1)
        arm(p,(7,sh+7),(11,-32),(5,-29-s),JADE,4)
        arm(p,(-9,sh+7),(-14,-38),(-12,-40+s),JADE,4)
        hat(p,head(p,sh,RUST),LEATHER,'cap')
        pistol(p,-11,-42+s,True)
        if not p.back:p.line([(-3,sh+3),(0,sh+12),(3,sh+3)],LINEN+2)
    elif kind==6:
        # Tommy-gun heavy: largest human, heavy overcoat with huge lapels, wide
        # stance and a clearly round drum under the horizontal submachine gun.
        sh=-59
        legs(p,STEEL,hip=-29,spread=7)
        coat(p,sh,12,STEEL,-18)
        arm(p,(11,sh+8),(16,-39),(7,-36+s),STEEL,7)
        arm(p,(-12,sh+8),(-16,-40),(-13,-36+s),STEEL,7)
        hat(p,head(p,sh,STEEL,'crop',-1),STEEL)
        if not p.back:
            p.poly([(-6,sh+3),(-2,sh+8),(-4,-34),(-8,-35)],LINEN+2)
            p.poly([(5,sh+3),(2,sh+8),(3,-34),(7,-36)],LINEN+1)
        tommy(p,-37+s)
        if p.back:
            # The drum and receiver are in front of the body; just the barrel
            # and stock remain visible beyond the silhouette from behind.
            coat(p,sh,11,STEEL,-18)
        else:
            p.line([(-14,-36+s),(-12,-35+s)],SKIN+2,2)
            p.line([(6,-35+s),(8,-34+s)],SKIN+2,2)
    elif kind==7:
        # Stick-up man: stooped worker, suspenders, bandanna over the mouth,
        # forward revolver and a dangling sack, unlike a suited mobster.
        sh=-45
        legs(p,STEEL,hip=-25,spread=7,crouch=True)
        torso(p,sh,9,LINEN,-25)
        for xx in (-6,5):p.line([(xx,sh+3),(xx,-26)],LEATHER,3)
        arm(p,(8,sh+7),(12,-32),(13,-23-s),LINEN,5)
        arm(p,(-9,sh+7),(-14,-36),(-15,-38+s),LINEN,5)
        x,y=head(p,sh,STEEL)
        hat(p,(x,y),STEEL,'cap')
        if not p.back:
            p.poly([(x-5,y+8),(x+5,y+7),(x+4,y+12),(x,y+14),(x-4,y+12)],RED)
            p.line([(x-4,y+9),(x+1,y+10)],RED+2)
        else:p.line([(x-4,y+9),(x+5,y+9)],RED+1,2)
        pistol(p,-14,-40+s)
        p.poly([(11,-20-s),(15,-20-s),(18,-11-s),(17,-5-s),(10,-4-s),(7,-9-s)],LEATHER)
        p.line([(11,-18-s),(10,-10-s),(12,-7-s)],LEATHER+2,2)
        p.line([(10,-21-s),(15,-21-s)],LINEN+2,2)
    elif kind==8:
        # Bagman / bootlegger: flat cap, rolled shirtsleeves, broad green vest,
        # bottle satchel slung against the hip and a handled cash case.
        sh=-48
        legs(p,LEATHER,spread=6)
        shirt(p,sh,11,JADE,-26,vest=True)
        arm(p,(10,sh+7),(14,-34),(14,-24-s),LINEN,6)
        arm(p,(-11,sh+7),(-14,-33),(-13,-22+s),LINEN,6)
        hat(p,head(p,sh,LEATHER),LEATHER,'cap')
        p.line([(-7,sh+3),(9,-28)],LEATHER,3)
        # Necked green bottles are grouped, not checkerboard texture.
        for xx,yy in [(8,-33),(14,-36)]:
            p.line([(xx,yy),(xx,yy-7)],JADE,3)
            p.line([(xx,yy-7),(xx+1,yy-7)],LEATHER+3)
            p.poly([(xx-3,yy),(xx-2,yy-3),(xx+2,yy-3),(xx+3,yy),(xx+3,yy+8),(xx-3,yy+8)],JADE)
            p.line([(xx-1,yy-1),(xx-1,yy+5)],JADE+3)
        p.plate(12,-13,7,16,LEATHER)
        p.line([(7,-25),(17,-25)],LEATHER+3)
        p.line([(-17,-16+s),(-17,-20+s),(-11,-20+s),(-11,-16+s)],STEEL,2)
        p.plate(-14,-6+s,7,11,STEEL)
        p.line([(-18,-14+s),(-10,-14+s)],LEATHER+2)
    elif kind==9:
        # Mob lieutenant: tall, open wine overcoat, immaculate pale suit,
        # slicked hair and a grounded cane. No fedora or drawn gun.
        sh=-57
        legs(p,LINEN,spread=4)
        coat(p,sh,10,RED,-13)
        if not p.back:
            p.poly([(-3,sh+8),(4,sh+7),(5,-26),(2,-24),(-5,-25)],LINEN+1,None)
            p.line([(0,sh+7),(1,sh+17)],BLUE+2,2)
            p.line([(-6,sh+3),(-4,sh+11),(-6,sh+15),(-3,-27)],RED+3)
        arm(p,(9,sh+7),(12,-38),(8,-32-s),RED,5)
        arm(p,(-10,sh+7),(-15,-37),(-16,-28+s),RED,5)
        x,y=head(p,sh,STEEL)
        p.line([(x-4,y),(x+2,y-2),(x+4,y)],STEEL+2)
        p.line([(-17,-27+s),(-18,-3)],LEATHER,3)
        p.line([(-16,-26+s),(-17,-4)],LEATHER+2)
        p.line([(-19,-28+s),(-15,-28+s)],LEATHER+4,3)
        if not p.back:p.line([(5,sh+13),(7,sh+13)],LINEN+3,2)
    elif kind==10:
        # Back-alley doctor: short older woman, waved grey hair, half-moon
        # spectacles, long work apron, black medical bag, rolled sleeves.
        sh=-47
        legs(p,STEEL,spread=4)
        coat(p,sh,9,LINEN,-15)
        arm(p,(8,sh+7),(11,-34),(10,-25-s),LINEN,5)
        arm(p,(-9,sh+7),(-12,-34),(-12,-23+s),LINEN,5)
        x,y=bob_head(p,sh,LINEN)
        if not p.back:
            for xx in (x-3,x+2):p.line([(xx-1,y+6),(xx+1,y+6)],STEEL+2,2)
            p.line([(x-1,y+6),(x+1,y+6)],STEEL)
            p.line([(-5,sh+6),(-5,sh+16),(-2,sh+19),(2,sh+17),(3,sh+7)],STEEL,2)
            p.plate(3,sh+20,2,4,STEEL)
            p.line([(-4,-31),(4,-31)],LINEN+3)
        p.line([(-15,-17+s),(-15,-21+s),(-10,-21+s),(-9,-17+s)],STEEL,2)
        p.plate(-12,-7+s,8,12,STEEL)
        p.line([(-17,-16+s),(-7,-16+s)],LEATHER+2)
        p.line([(10,-27-s),(11,-36-s)],LEATHER,2)
        p.line([(10,-36-s),(12,-36-s)],LINEN+3,2)
    else:
        # Tip-off kid: visibly shorter messenger, newsboy cap, scarf,
        # knee breeches, high socks and a newspaper tucked under one arm.
        sh=-39
        legs(p,LEATHER,hip=-20,spread=4)
        shinwear(p,4,LINEN+2,-13,-7,4)
        torso(p,sh,7,BLUE,-21)
        arm(p,(6,sh+6),(10,-26),(5,-24-s),BLUE,4)
        arm(p,(-8,sh+6),(-11,-27),(-12,-21+s),BLUE,4)
        hat(p,head(p,sh,RUST),LEATHER,'cap')
        p.line([(-5,sh+3),(4,sh+3)],RED+2,3)
        p.poly([(3,sh+4),(6,sh+4),(8,-23-s),(5,-21-s)],RED)
        p.poly([(5,-32),(13,-34),(16,-21),(7,-19)],LINEN)
        p.poly([(6,-31),(12,-32),(14,-23),(8,-21)],LINEN+2,None)
        for yy in (-29,-26,-23):p.line([(8,yy),(12,yy-1)],STEEL+1)
        p.line([(5,-24-s),(8,-23-s)],SKIN+2,2)
    return p.finish()


def supernatural(facing,phase,kind):
    p=figure(facing,phase,[3,0,2][kind])
    s=p.step
    if kind==0:
        # Period lodge initiate: dress trousers, pointed shoulder cape over a
        # waistcoat, oval ritual mask, hanging medallion and one closed folio.
        sh=-52
        legs(p,STEEL,spread=5)
        shirt(p,sh,9,STEEL,-26,vest=True)
        arm(p,(8,sh+7),(13,-36),(12,-25-s),RED,6)
        arm(p,(-9,sh+7),(-14,-36),(-13,-29+s),RED,6)
        p.poly([(-5,sh-1),(-14,sh+5),(-12,-33),(-8,-38),(-3,sh+6),
                (4,sh+6),(9,-36),(14,-32),(13,sh+5),(5,sh-1)],RED)
        p.line([(-5,sh+2),(-11,sh+7),(-10,-38)],RED+2)
        p.line([(5,sh+2),(10,sh+7),(12,-36)],RED+1)
        x,y=head(p,sh,STEEL)
        if not p.back:
            p.poly([(x-5,y+3),(x-2,y+1),(x+3,y+2),(x+5,y+6),(x+3,y+12),
                    (x,y+14),(x-4,y+10)],LINEN)
            p.poly([(x-3,y+3),(x,y+2),(x+2,y+4),(x,y+11),(x-2,y+9)],LINEN+2,None)
            p.line([(x-4,y+6),(x-2,y+6)],INK)
            if not p.side:p.line([(x+1,y+6),(x+3,y+6)],INK)
            p.line([(-4,sh+7),(0,sh+16),(5,sh+7)],LEATHER+3)
            p.plate(0,sh+20,2,5,LEATHER)
        else:
            p.line([(x-5,y+5),(x+5,y+5)],LEATHER+1,2)
            p.poly([(-10,sh+7),(11,sh+7),(12,-32),(5,-25),(0,-29),(-5,-26),(-12,-33)],RED)
            p.line([(-7,sh+9),(-8,-33),(-4,-29)],RED+2)
        p.plate(-13,-23+s,6,14,JADE)
        p.line([(-17,-35+s),(-9,-35+s)],LEATHER+3)
        p.line([(-9,-34+s),(-9,-25+s)],LINEN+2,2)
    elif kind==1:
        # Jazz-age coven novice: bell-shaped cloche, bob, dropped waist dress,
        # low heels, beaded pendant, raised candle and a small occult book.
        sh=-48
        legs(p,SKIN,hip=-23,spread=4)
        p.poly([(-8,-34),(8,-34),(8,-27),(12+s,-14),(7,-11),(-9,-12),(-12-s,-15)],JADE)
        p.poly([(-6,-32),(-1,-32),(-3,-15),(-8,-14)],JADE+1,None)
        p.line([(5,-28),(9+s,-15)],JADE+2)
        torso(p,sh,8,JADE,-30)
        arm(p,(7,sh+6),(12,-33),(9,-29-s),JADE,5)
        arm(p,(-8,sh+6),(-13,-36),(-15,-44+s),JADE,5)
        hat(p,bob_head(p,sh),LEATHER,'cloche')
        p.line([(-7,-30),(7,-30)],RED+2,3)
        if not p.back:
            p.line([(-4,sh+4),(-3,sh+13),(0,sh+18),(4,sh+6)],LINEN+3)
            p.line([(0,sh+18),(0,sh+20)],LEATHER+3,2)
        p.plate(10,-25-s,5,12,RED)
        p.line([(7,-34-s),(13,-34-s)],LINEN+2,2)
        p.line([(-16,-44+s),(-16,-58+s)],LINEN,4)
        p.line([(-16,-56+s),(-16,-45+s)],LINEN+3,2)
        p.poly([(-18,-60+s),(-16,-66+s),(-14,-62+s),(-14,-59+s),(-16,-58+s)],RUST)
        p.line([(-16,-63+s),(-16,-60+s)],LEATHER+4)
        p.line([(-20,-44+s),(-12,-44+s)],LEATHER+3,2)
    else:
        # Modern hunter: swept ponytail, cropped leather jacket, messenger
        # quiver, battered jeans, tall boots, wood stake and a low flashlight.
        sh=-53
        legs(p,BLUE,spread=6)
        shinwear(p,6,STEEL,-14,-6,5,True)
        def quiver(x):
            p.plate(x,-25,5,22,LEATHER)
            p.line([(x-4,-45),(x+3,-45)],LEATHER+3,2)
            for xx in (x-3,x+1,x+4):
                p.line([(xx,-45),(xx-2,-60)],LEATHER,3)
                p.line([(xx-2,-61),(xx-1,-57)],LEATHER+3)
        if not p.back:quiver(8)
        torso(p,sh,9,STEEL,-26,True)
        arm(p,(8,sh+7),(12,-37),(12,-27-s),STEEL,5)
        arm(p,(-10,sh+7),(-14,-37),(-15,-46+s),STEEL,5)
        head(p,sh,RUST,'tail')
        p.line([(6,sh+3),(-7,-27)],LEATHER+2,3)
        p.poly([(-18,-49+s),(-18,-60+s),(-16,-65+s),(-14,-58+s),(-14,-49+s)],LEATHER)
        p.line([(-16,-59+s),(-16,-50+s)],LEATHER+3)
        p.line([(-17,-47+s),(-17,-42+s)],LEATHER,3)
        p.line([(11,-29-s),(17,-24-s)],STEEL,5)
        p.line([(17,-26-s),(17,-23-s)],LINEN+3,2)
        p.line([(-7,-20),(-3,-19)],LINEN+1)
        if p.back:quiver(3)
    return p.finish()


def painter(cid):
    index=list(BATCH8).index(cid)
    return lambda facing,phase: jazz(facing,phase,index) if index<12 else supernatural(facing,phase,index-12)


def register():
    pack=json.loads((ART/'pack.json').read_text())
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    source={f['id']:f['names'] for f in families()}
    for cid,(name,setting,family) in BATCH8.items():
        assert name in source[family][setting],name
        creature={'id':cid,'match':[name],'size':'medium','w':1,'h':2,'frames':3,
                  'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        sheet={'id':cid+'-walk','png':f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',
               'width':144,'height':384}
        if cid in creatures:assert creatures[cid]==creature,cid
        else:
            assert find(pack,name) is None,name
            pack['creatures'].append(creature)
        if sheet['id'] in sheets:assert sheets[sheet['id']]==sheet,cid
        else:pack['sheets'].append(sheet)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    credits=(ART/'CREDITS.md').read_text()
    for cid in BATCH8:
        if f'`{cid}-walk.png`' not in credits:
            credits+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    (ART/'CREDITS.md').write_text(credits)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    report=(JOB/'MISSING.md').read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    report+='\n## Batch 8 selection\n\nTwelve jazz-age names, then three modern-supernatural initiates. '
    report+='The 1920s catalog has no cultist family: Cult Initiate and Coven Initiate use period lodge/dress costumes '
    report+='under their actual modern-supernatural names. No invented bestiary entries or cross-family aliases. '
    report+='Bruiser is a speakeasy bouncer, Enforcer a bob-haired bodyguard, Bagman a bootlegger, '
    report+='Dry Agent a G-man, and Drum-Gun Man a Tommy-gun heavy. '
    report+='The complete Bruiser / Enforcer / Made Man progression has different builds, poses and gear. '
    report+='Modern Pickpocket still shares its exact name with the 1920s form; it is unchanged.\n\n'
    report+='| Setting | Family | Added form |\n| --- | --- | --- |\n'
    for name,setting,family in BATCH8.values():report+=f'| {setting} | {family} | {name} |\n'
    report+='\nNext: remaining jazz-age forms and era-specific animals; modern-supernatural higher forms and fauna; '
    report+='wuxia spirit beasts, corpses and guardian constructs. Higher stages need distinct silhouettes.\n'
    (JOB/'MISSING.md').write_text(report)


def review():
    gnoll=Image.open(ART/'gnoll-walk.png').convert('RGBA').crop((48,0,96,96))
    contact=Image.new('RGB',(6*224,3*416),'#45484a')
    d=ImageDraw.Draw(contact)
    credits=[]
    for row in range(3):
        for col,cid in enumerate(list(BATCH8)[row*5:row*5+5]+['gnoll']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            stand=im.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(stand,(col*224+16,row*416),stand)
            d.text((col*224+8,row*416+391),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with gnoll reference.')
    for cid in BATCH8:
        im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
        plate=Image.new('RGBA',(192,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            plate.alpha_composite(gnoll,(144,row*100+4))
        plate=plate.resize((1536,3200),Image.Resampling.NEAREST).convert('RGB')
        d=ImageDraw.Draw(plate)
        for row,label in enumerate(['down','left','right','up']):
            d.text((8,row*800+6),f'{cid} / {label} / step - stand - step / x8 | gnoll',fill='#eee8d2')
        filename=cid+'-all-frames-x8.png'
        plate.save(JOB/filename)
        credits.append(f'- `{filename}` — generated by script; twelve frames at nearest-neighbour x8, with gnoll reference.')
    (JOB/'CREDITS.md').write_text('# Batch 8 review images\n\nGnoll reference retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in BATCH8:core.sheet(cid+'-walk',painter(cid))
    register()
    review()
    print('Wrote 15 sheets, x4 contact, x8 plates, credits and coverage:',JOB)


if __name__=='__main__':main()
