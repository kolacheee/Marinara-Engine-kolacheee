"""Batch 7: five distinct base forms per setting, 15 indexed walk sheets.
Run with art-tools Python. SPRITE_JOB_DIR overrides review outputs. No git writes.
Integer-authored pixels; fixed material ramps; NEAREST used only for review.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from inventory import ART, families, find, write_report

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent / 'sprites7'))
# One representative form per family keeps this batch within fifteen sheets.
BATCH7 = {
    'pickpocket': ('Pickpocket', 'modern_day', 'cutpurse'),
    'brawler': ('Brawler', 'modern_day', 'sellsword'),
    'security-guard': ('Security Guard', 'modern_day', 'shieldbearer'),
    'first-aider': ('First Aider', 'modern_day', 'field-medic'),
    'dojo-rival': ('Dojo Rival', 'modern_day', 'brawler'),
    'scavenger': ('Scavenger', 'post_apocalyptic', 'cutpurse'),
    'hold-guard': ('Hold Guard', 'post_apocalyptic', 'shieldbearer'),
    'junk-shooter': ('Junk Shooter', 'post_apocalyptic', 'shooter'),
    'spark-tinker': ('Spark Tinker', 'post_apocalyptic', 'adept'),
    'scrap-golem': ('Scrap Golem', 'post_apocalyptic', 'warder'),
    'wandering-swordsman': ('Wandering Swordsman', 'wuxia_xianxia', 'sellsword'),
    'crossbow-bandit': ('Crossbow Bandit', 'wuxia_xianxia', 'shooter'),
    'talisman-adept': ('Talisman Adept', 'wuxia_xianxia', 'adept'),
    'herbalist-disciple': ('Herbalist Disciple', 'wuxia_xianxia', 'field-medic'),
    'outer-disciple': ('Outer Disciple', 'wuxia_xianxia', 'brawler'),
}
INK, STEEL, LEATHER, JADE = 1, 40, 12, 17
SKIN, BLUE, RED, RUST = core.HUMAN, core.BLUE, core.VELVET, 6
LINEN = len(core.BATCH5_COLORS)
COLORS = core.BATCH5_COLORS + ['#343948','#636668','#999c8a','#c7c6a6','#eee3bd']
PALETTE = [v for c in COLORS for v in bytes.fromhex(c[1:])]
PALETTE += [0] * (768 - len(PALETTE))


def figure(facing, phase, person=0):
    p = core.batch4_figure(facing, phase)
    pal = PALETTE.copy()
    ramp = core.CYBER_SKIN_RAMPS[person % 6]
    pal[SKIN*3:(SKIN+5)*3] = [v for c in ramp for v in bytes.fromhex(c[1:])]
    p.im.putpalette(pal)
    if p.side: p.sx = .78
    return p


def legs(p, ramp=BLUE, hip=-26, spread=5, crouch=False, wraps=False, shoes=True):
    """Different widths/stances; knee and heel move, body does not simply slide."""
    for near, x, st in [(False, spread, -p.step), (True, -spread, p.step)]:
        if p.side: x = 2 if not near else -2
        knee = x + (3 if x > 0 else -3) if crouch else x
        foot = knee + st*2
        p.poly([(x-3,hip),(x+3,hip),(knee+4+st,-15),(foot+3,-6),
                (foot+2,-3),(foot-5,-3),(foot-4,-8),(knee-3+st,-15)], ramp)
        p.poly([(x-2,hip+2),(x+1,hip+2),(knee+1+st,-15),
                (foot-1,-8),(foot-3,-7),(knee-1+st,-16)], ramp+2 if near else ramp+1, None)
        if wraps:
            for y in (-13,-10,-7): p.line([(foot-3,y),(foot+2,y-1)],LINEN+2)
        if shoes:
            p.poly([(foot-3,-7),(foot+2,-7),(foot+4,-3),(foot+3,-1),
                    (foot-6,-1),(foot-7,-3)], STEEL)
            p.line([(foot-5,-3),(foot+1,-3)],STEEL+2)
        else:
            p.poly([(foot-3,-5),(foot+2,-5),(foot+4,-2),(foot+2,-1),(foot-6,-1),(foot-6,-3)],SKIN)
            p.line([(foot-4,-2),(foot,-2)],SKIN+2)


def torso(p, sh, width, ramp, hem=-26, lapel=False):
    p.poly([(-width,sh+5),(-4,sh),(4,sh+1),(width,sh+6),
            (width-2,hem-5),(width,hem),(-width+1,hem+1),(-width,hem-5)],ramp)
    p.poly([(-width+2,sh+6),(-4,sh+2),(0,sh+4),(-1,hem-2),
            (-width+3,hem-1)],ramp+1,None)
    p.line([(-width+3,sh+6),(-5,sh+3)],ramp+3)
    p.line([(4,sh+8),(width-3,hem-3)],ramp)
    if lapel and not p.back:
        p.poly([(-4,sh+2),(3,sh+9),(6,sh+3),(4,sh+1),(0,sh+7)],LINEN+2,None)
        p.line([(-4,sh+2),(3,sh+9),(0,hem-2)],ramp+3)
    elif p.back:p.line([(-3,sh+8),(4,sh+9)],ramp+2)


def arm(p, start, elbow, hand, ramp, width=5, bare=False):
    # Clustered tapered limb, with a separate hand and cuff.
    r = SKIN if bare else ramp
    p.line([start,elbow,hand],INK,width+2)
    p.line([start,elbow,hand],r+1,width)
    p.line([(start[0]-1,start[1]),(elbow[0]-1,elbow[1]),(hand[0]-1,hand[1]-2)],r+2,2)
    if not bare:p.line([(hand[0]-2,hand[1]-3),(hand[0]+2,hand[1]-3)],r+3)
    x,y=hand
    p.poly([(x-2,y-2),(x+1,y-2),(x+3,y),(x+2,y+4),(x-1,y+4),(x-3,y+1)],SKIN)
    p.line([(x-1,y),(x,y+2)],SKIN+3,2)


def head(p, sh, hair=STEEL, style='crop', x=-3):
    """Eyes and shaded nose remain inside the face, including the side view."""
    x = x-2 if p.side else x
    y=sh-12
    p.poly([(x-1,y+11),(x+4,y+10),(x+4,sh+4),(x,sh+6),(x-2,sh+3)],SKIN)
    p.line([(x+1,y+12),(x+1,sh+3)],SKIN+2,2)
    p.poly([(x-5,y+2),(x-2,y-1),(x+3,y),(x+6,y+4),(x+5,y+10),
            (x+1,y+14),(x-4,y+11),(x-5,y+7)],SKIN)
    p.poly([(x-3,y+3),(x,y+1),(x+3,y+4),(x+1,y+11),(x-3,y+10)],SKIN+2,None)
    p.line([(x-3,y+3),(x,y+2)],SKIN+3)
    p.poly([(x+3,y+4),(x+5,y+5),(x+3,y+10),(x+1,y+12),(x,y+10)],SKIN+1,None)
    if not p.back:
        p.line([(x-4,y+6),(x-1,y+6)],INK)
        p.line([(x-2,y+6),(x-2,y+6)],SKIN+4)
        if not p.side:p.line([(x+2,y+6),(x+2,y+6)],INK)
        p.line([(x-3,y+8),(x-3,y+9)],SKIN+1)
        p.line([(x-1,y+11),(x+1,y+11)],SKIN)
        p.line([(x+4,y+7),(x+4,y+8)],SKIN+3)
    if style != 'bald':
        p.poly([(x-5,y+4),(x-6,y),(x-3,y-3),(x+2,y-3),(x+5,y),
                (x+5,y+4),(x+2,y+2),(x-1,y+1),(x-4,y+4)],hair)
        p.line([(x-3,y-1),(x,y-2),(x+3,y)],hair+1)
    if p.back:
        p.poly([(x-4,y+2),(x+3,y+1),(x+5,y+6),(x+2,y+11),(x-3,y+10)],
               SKIN+1 if style=='bald' else hair,None)
        p.line([(x-2,y+2),(x+2,y+3)],SKIN+2 if style=='bald' else hair+1)
    if style in ('bun','tail'):
        p.plate(x+4,y-1,3,5,hair,False)
        if style=='tail':
            p.poly([(x+4,y-1),(x+7,y),(x+8,y+12),(x+5,y+18),(x+4,y+12)],hair)
            p.line([(x+6,y+3),(x+6,y+11)],hair+1)
        p.line([(x+3,y-2),(x+5,y-2)],RED+2)
    return x,y


def belt(p, y, r=STEEL):
    p.line([(-7,y),(7,y)],r,3)
    p.line([(-2,y),(0,y)],r+3,2)


def modern(facing,phase,kind):
    p=figure(facing,phase,kind)
    s=p.step
    if kind==0:
        # Small hunched pickpocket: roomy hoodie, narrow jeans, slung tote, reaching hand.
        sh=-46
        legs(p,BLUE,spread=4)
        torso(p,sh,8,RED,-25)
        arm(p,(7,sh+7),(11,-34),(10,-24-s),RED)
        arm(p,(-8,sh+7),(-12,-35),(-15,-30+s),RED,4)
        x,y=head(p,sh,LEATHER)
        p.poly([(x-7,y+8),(x-7,y),(x-3,y-5),(x+4,y-4),(x+8,y+2),
                (x+7,y+13),(x+3,y+14),(x+4,y+3),(x-2,y+1),(x-5,y+7)],RED)
        p.line([(x-5,y),(x-2,y-3),(x+3,y-2)],RED+3)
        if p.back:p.poly([(x-4,y+1),(x+4,y),(x+5,y+10),(x,y+12),(x-5,y+8)],RED+1,None)
        p.line([(5,sh+4),(-7,-28)],LEATHER,3)
        p.plate(-8,-19,5,12,LEATHER)
        p.line([(-11,-27),(-6,-27)],LEATHER+3)
        if not p.back:
            p.line([(-4,sh+8),(-4,sh+14)],LINEN+2)
            p.line([(1,sh+9),(1,sh+15)],LINEN+2)
    elif kind==1:
        # Broad bare-armed boxer, bent guard, short hair, shorts and high trainers.
        sh=-52
        legs(p,SKIN,hip=-27,spread=7,crouch=True)
        torso(p,sh,11,STEEL,-28)
        p.poly([(-10,-30),(9,-30),(10,-20),(2,-20),(0,-25),(-2,-19),(-11,-20)],BLUE)
        p.line([(-8,-29),(7,-29)],LINEN+2,2)
        arm(p,(10,sh+7),(14,-38),(8,-41-s),SKIN,6,True)
        arm(p,(-11,sh+7),(-15,-37),(-13,-47+s),SKIN,7,True)
        for x,y in [(-13,-47+s),(8,-41-s)]:
            p.line([(x-2,y+2),(x+2,y+2)],LINEN+2,3)
            p.line([(x-2,y),(x+2,y)],LINEN+3)
        head(p,sh,STEEL,'crop',-2)
        if not p.back:p.line([(-4,sh+3),(0,sh+11),(5,sh+4)],SKIN+1,2)
    elif kind==2:
        # Upright ordinary guard: cap, shirt, belt radio and low flashlight.
        sh=-54
        legs(p,STEEL,spread=5)
        torso(p,sh,9,BLUE,-27)
        arm(p,(8,sh+7),(11,-39),(10,-29-s),BLUE)
        arm(p,(-9,sh+7),(-11,-39),(-12,-31+s),BLUE)
        x,y=head(p,sh,STEEL)
        p.poly([(x-6,y+1),(x-5,y-4),(x+3,y-5),(x+6,y-1),(x+5,y+3),(x-6,y+3)],BLUE)
        p.line([(x-8,y+3),(x+1,y+3)],STEEL,2)
        p.line([(x-4,y-3),(x+2,y-3)],BLUE+3)
        belt(p,-27)
        p.plate(8,-25,3,8,STEEL)
        p.line([(9,-32),(10,-38)],STEEL,2)
        if not p.back:
            p.line([(1,sh+5),(1,-30)],BLUE+3)
            p.plate(-5,sh+16,2,5,LEATHER)
            p.line([(-5,sh+12),(-5,sh+14)],LEATHER+4)
            p.line([(4,sh+14),(7,sh+14)],BLUE+3)
        p.line([(-12,-32+s),(-17,-28+s)],STEEL,4)
        p.line([(-18,-29+s),(-18,-27+s)],LINEN+3,2)
    elif kind==3:
        # Short first aider: practical vest, tied hair, prominent handled kit.
        sh=-48
        legs(p,BLUE,spread=4)
        torso(p,sh,8,LINEN,-27)
        if p.back:
            p.poly([(-8,sh+5),(-4,sh+2),(6,sh+3),(8,-28),(-8,-28)],JADE)
            p.line([(-6,sh+11),(6,sh+11)],LINEN+2,2)
        else:
            p.poly([(-8,sh+5),(-4,sh+2),(-2,sh+5),(-3,-28),(-8,-28)],JADE)
            p.poly([(3,sh+3),(7,sh+5),(8,-28),(2,-28)],JADE)
        arm(p,(7,sh+8),(9,-36),(11,-28-s),LINEN,4)
        arm(p,(-8,sh+7),(-10,-34),(-11,-22+s),LINEN,4)
        head(p,sh,RUST,'bun')
        p.line([(-14,-16+s),(-14,-20+s),(-9,-20+s),(-8,-16+s)],STEEL,2)
        p.plate(-11,-7+s,8,11,JADE)
        p.line([(-16,-15+s),(-6,-15+s)],JADE+3)
        if not p.back:
            # Neutral medical plus, pale on green.
            p.line([(-12,-13+s),(-12,-9+s)],LINEN+4,2)
            p.line([(-14,-11+s),(-10,-11+s)],LINEN+4,2)
        p.line([(-7,-31),(7,-31)],LINEN+3,2)
        p.plate(7,-22,3,6,JADE)
    else:
        # Gi silhouette: wide sleeves, wrap jacket, belt ends, broad barefoot stance.
        sh=-50
        legs(p,LINEN,spread=7,crouch=True,shoes=False)
        torso(p,sh,10,LINEN,-23,True)
        arm(p,(9,sh+8),(13,-36),(11,-42-s),LINEN,7)
        arm(p,(-10,sh+7),(-15,-37),(-15,-46+s),LINEN,7)
        head(p,sh,STEEL,'tail')
        belt(p,-29,BLUE)
        p.line([(-1,-28),(-3-s,-18)],BLUE,3)
        p.line([(2,-28),(5+s,-22)],BLUE,3)
        p.line([(-7,-25),(-6,-23)],LINEN+3)
    return p.finish()


def scrap(facing,phase,kind):
    p=figure(facing,phase,kind+2)
    s=p.step
    if kind==0:
        # Stooped scavenger: bedroll, overfilled frame pack, crowbar, patched knees.
        sh=-45
        legs(p,LEATHER,hip=-25,spread=5)
        if not p.back:
            p.plate(8,-29,8,29,JADE)
            p.plate(8,sh-1,9,7,LINEN)
            for x in (4,12):p.line([(x,sh-6),(x,-29)],LEATHER,2)
        torso(p,sh,8,LEATHER,-26)
        arm(p,(7,sh+8),(10,-33),(11,-26-s),LEATHER)
        arm(p,(-9,sh+7),(-12,-32),(-13,-25+s),LEATHER)
        x,y=head(p,sh,STEEL)
        p.poly([(x-6,y+3),(x-5,y-3),(x+3,y-5),(x+6,y-1),(x+6,y+4)],JADE)
        p.line([(x-5,y+2),(x+4,y+2)],JADE+2,2)
        p.line([(-6,sh+5),(4,-26)],LINEN,3)
        p.plate(-6,-16,3,6,BLUE)
        p.line([(7,-18),(9,-14)],LINEN+2)
        # Crowbar curves above the low hand; working end stays inside the cell.
        p.line([(-13,-37+s),(-17,-34+s),(-16,-30+s),(-13,-10+s)],STEEL,3)
        p.line([(-16,-34+s),(-15,-30+s),(-12,-10+s)],STEEL+2)
        p.line([(-14,-10+s),(-11,-10+s)],STEEL+3)
        if p.back:
            p.plate(2,-28,9,27,JADE)
            p.plate(2,sh-1,10,8,LINEN)
            for x in (-3,7):p.line([(x,sh-6),(x,-29)],LEATHER,2)
            p.plate(3,-28,5,10,LEATHER)
    elif kind==1:
        # Heavy hold guard: one road-sign shield, tire pauldron, battered hardhat.
        sh=-54
        legs(p,LEATHER,spread=6)
        torso(p,sh,11,JADE,-27)
        arm(p,(10,sh+7),(13,-36),(12,-26-s),JADE,6)
        arm(p,(-10,sh+8),(-12,-34),(-12,-28+s),JADE,6)
        x,y=head(p,sh,STEEL)
        p.poly([(x-7,y+1),(x-6,y-5),(x-3,y-8),(x+3,y-7),(x+7,y-2),(x+7,y+2)],LEATHER)
        p.line([(x-8,y+2),(x+8,y+2)],LEATHER+3,2)
        p.line([(x-2,y-6),(x-1,y-1)],LEATHER+4,2)
        p.plate(10,sh+13,6,12,STEEL)
        for yy in (sh+4,sh+7,sh+10):p.line([(7,yy),(13,yy+1)],STEEL+1)
        if p.back:
            p.line([(-6,sh+3),(6,-28)],LEATHER,3)
            p.line([(6,sh+3),(-6,-28)],LEATHER+2,2)
        else:
            p.plate(0,-30,7,17,RUST)
            p.line([(-5,-43),(5,-41)],STEEL+2)
            p.line([(4,-38),(3,-33)],RUST+3)
        belt(p,-27)
        # Stop-sign shield has clipped corners and a visibly bolted handle on rear.
        x=-12 if not p.side else -10
        p.poly([(x-7,-43),(x+3,-45),(x+8,-39),(x+7,-18),(x+2,-13),
                (x-7,-16),(x-9,-23),(x-9,-36)],STEEL)
        p.poly([(x-6,-41),(x+2,-43),(x+6,-38),(x+5,-20),(x+1,-16),
                (x-5,-18),(x-7,-24),(x-7,-35)],RUST+1,None)
        p.line([(x-6,-39),(x+1,-41),(x+4,-37)],RUST+3)
        if p.back:
            p.line([(x-4,-34),(x+2,-33)],STEEL,3)
            p.line([(x-4,-24),(x+2,-23)],STEEL,3)
            p.line([(x-1,-34),(x-1,-24)],STEEL+3,2)
        else:
            p.line([(x-5,-31),(x+3,-32)],LINEN+2,3)
            p.line([(x-4,-22),(x-1,-25)],STEEL+2)
        p.line([(12,-29-s),(14,-12-s)],STEEL,4)
        p.line([(13,-28-s),(15,-13-s)],LEATHER+2,2)
    elif kind==2:
        # Lanky junk shooter: asymmetric poncho, long wood-stock rifle, no armour.
        sh=-56
        legs(p,BLUE,spread=5)
        torso(p,sh,8,LEATHER,-27)
        p.poly([(-10,sh+4),(7,sh+1),(12,-30),(7,-28),(3,-33),(-3,-27),(-12,-31)],JADE)
        p.line([(-7,sh+7),(-8,-33),(-4,-31)],JADE+2)
        p.line([(2,sh+8),(7,-34)],JADE+1,2)
        arm(p,(7,sh+9),(11,-39),(5,-35+s),LEATHER,4)
        arm(p,(-8,sh+9),(-12,-38),(-10,-34+s),LEATHER,4)
        x,y=head(p,sh,STEEL)
        p.poly([(x-6,y+1),(x-4,y-5),(x+3,y-5),(x+6,y),(x+7,y+4),
                (x-8,y+4)],LEATHER)
        p.line([(x-10,y+4),(x+9,y+4)],LEATHER+2,2)
        yy=-36+s
        p.poly([(8,yy-2),(10,yy+3),(5,yy+4),(1,yy),(-12,yy),(-12,yy-4),(3,yy-4)],LEATHER)
        p.line([(-12,yy-3),(-22,yy-3)],STEEL,3)
        p.line([(-21,yy-4),(-10,yy-4),(2,yy-4)],STEEL+3)
        p.line([(-7,yy),(-6,yy+4)],STEEL,2)
        p.line([(-8,yy-3),(-5,yy-3)],LINEN+2,2)
        if not p.back:
            p.line([(-10,yy+1),(-8,yy+1)],SKIN+2,2)
            p.line([(4,yy+1),(6,yy+1)],SKIN+2,2)
        else:
            p.poly([(-7,sh+5),(6,sh+4),(8,-31),(-6,-29)],JADE,None)
            p.line([(-4,sh+8),(-5,-32)],JADE+2)
    elif kind==3:
        # Compact tinkerer with raised welding hood, apron, tank and hose-fed tool.
        sh=-48
        legs(p,LEATHER,spread=6)
        if not p.back:
            p.plate(10,-30,5,31,STEEL)
            p.line([(8,-57),(12,-57)],RUST+3,2)
            p.line([(11,-61),(11,-66)],STEEL+2,2)
        torso(p,sh,10,BLUE,-26)
        if not p.back:
            p.poly([(-5,sh+7),(5,sh+7),(6,-30),(8,-14),(-8,-14),(-5,-30)],RUST)
            p.poly([(-3,sh+10),(2,sh+10),(3,-27),(5,-17),(-5,-17)],RUST+1,None)
            p.line([(-4,-32),(4,-32)],LEATHER+3)
            p.plate(0,-25,4,7,LEATHER)
        else:
            p.poly([(-8,-27),(-6,-14),(-3,-15),(-4,-27)],RUST)
            p.poly([(5,-27),(5,-14),(8,-14),(9,-27)],RUST)
        arm(p,(9,sh+9),(13,-35),(12,-24-s),BLUE,6)
        arm(p,(-10,sh+8),(-14,-34),(-12,-31+s),BLUE,6)
        x,y=head(p,sh,RUST,'crop')
        p.poly([(x-6,y-2),(x-5,y-12),(x+5,y-11),(x+7,y-3),(x+4,y+1)],STEEL)
        p.line([(x-4,y-10),(x+3,y-9),(x+5,y-4)],STEEL+2)
        p.line([(x-3,y-7),(x+2,y-6)],core.SIGNAL+1,3)
        p.line([(x-3,y-8),(x+1,y-7)],core.SIGNAL+3)
        p.line([(10,-35),(17,-25),(17,-13),(11,-11),(2,-15),(-9,-28+s)],STEEL,2)
        p.line([(-11,-30+s),(-17,-36+s)],STEEL,4)
        p.line([(-17,-36+s),(-20,-37+s)],STEEL+3,2)
        p.line([(-13,-32+s),(-14,-32+s)],RUST+3,2)
        if p.back:
            p.line([(-5,sh+4),(5,-26)],LEATHER+2,2)
            p.line([(5,sh+4),(-5,-26)],LEATHER+2,2)
            p.plate(7,-30,6,30,STEEL)
            p.line([(7,-60),(7,-66)],STEEL+2,2)
            for yy in (-51,-35):p.line([(2,yy),(11,yy)],LEATHER+2,2)
    else:
        # Scrap golem: squat boiler, fork-claw and giant mismatched hammer arm.
        # Human helper is deliberately not used for any of the machine's anatomy.
        for x,st in [(8,-s),(-8,s)]:
            p.line([(x,-29),(x+2,-17),(x+st*2,-6)],STEEL,7)
            p.line([(x-1,-26),(x+1,-18),(x-1+st*2,-8)],STEEL+3,2)
            p.plate(x+1,-14,5,8,RUST)
            p.poly([(x-5+st*2,-7),(x+5+st*2,-7),(x+7+st*2,-2),
                    (x+6+st*2,0),(x-7+st*2,0),(x-8+st*2,-3)],STEEL)
            p.line([(x-6+st*2,-3),(x+4+st*2,-3)],STEEL+2)
        p.plate(0,-25,11,11,STEEL)
        p.poly([(-13,-62),(-8,-68),(9,-67),(14,-59),(13,-34),(6,-28),(-10,-30),(-14,-40)],RUST)
        p.poly([(-11,-59),(-7,-65),(3,-64),(5,-34),(-8,-33),(-12,-42)],RUST+1,None)
        p.line([(-9,-61),(-6,-64),(2,-63)],RUST+3)
        for yy in (-57,-37):p.line([(-12,yy),(12,yy+1)],STEEL+2,2)
        p.plate(-2,-41,8,15,STEEL)
        for xx in (-7,-3,1,5):p.line([(xx,-53),(xx,-44)],INK,2)
        p.line([(9,-64),(12,-72),(12,-81),(16,-81)],STEEL,5)
        p.line([(11,-72),(11,-80),(15,-80)],STEEL+2)
        p.plate(-3,-66,7,11,JADE)
        if not p.back:
            p.line([(-8,-73),(0,-73)],STEEL,3)
            p.line([(-7,-73),(-4,-73)],LEATHER+4)
        if p.side:
            p.plate(3,-39,6,20,RUST)
            p.line([(2,-54),(2,-43)],STEEL+2,2)
            p.line([(6,-53),(6,-45)],STEEL+1)
        p.line([(12,-56),(17,-45),(17,-31-s)],STEEL,7)
        p.line([(12,-55),(16,-46),(16,-34-s)],STEEL+2,2)
        p.plate(15,-43,4,8,JADE)
        p.plate(17,-22-s,5,13,LEATHER)
        p.line([(14,-33-s),(19,-32-s)],STEEL+2,2)
        p.line([(-13,-56),(-18,-45),(-17,-32+s)],STEEL,5)
        p.line([(-14,-54),(-19,-45),(-18,-34+s)],STEEL+2)
        p.plate(-17,-42,3,6,STEEL)
        p.line([(-17,-32+s),(-21,-27+s),(-20,-19+s)],STEEL+2,3)
        p.line([(-17,-32+s),(-13,-27+s),(-14,-20+s)],STEEL+3,2)
        if p.back:
            p.plate(1,-37,10,23,STEEL)
            p.line([(-6,-55),(8,-55)],STEEL+2,2)
            p.line([(8,-49),(5,-43),(-5,-43)],RUST+2,3)
    return p.finish()


def robe(p, sh, ramp, long=False, width=9):
    hem=-10 if long else -20
    p.poly([(-width,sh+5),(width-1,sh+5),(width-2,-32),
            (width+3+p.step,hem),(3,hem+1),(0,hem-6),(-4,hem+1),
            (-width-3-p.step,hem-1),(-width+1,-31)],ramp)
    p.poly([(-width+2,sh+7),(-3,sh+8),(-3,-30),(-7-p.step,hem-1),
            (-width-1-p.step,hem-2)],ramp+1,None)
    p.line([(width-3,-31),(width+p.step,hem-3)],ramp+2)
    torso(p,sh,width,ramp,-28,True)
    belt(p,-29,RED)
    p.line([(0,-29),(-2-p.step,-17)],RED+2,2)


def wuxia(facing,phase,kind):
    p=figure(facing,phase,kind+3)
    s=p.step
    if kind==0:
        # Traveling swordsman: broad bamboo hat, split robe, trailing sword scabbard.
        sh=-52
        legs(p,BLUE,spread=5,wraps=True)
        p.line([(8,sh+1),(18,-13)],STEEL,4)
        p.line([(9,sh+1),(19,-13)],LEATHER+2)
        p.line([(17,-15),(19,-14)],LEATHER+4,2)
        robe(p,sh,BLUE,True)
        arm(p,(8,sh+8),(11,-34),(9,-29-s),BLUE,6)
        arm(p,(-9,sh+7),(-13,-33),(-12,-25+s),BLUE,6)
        x,y=head(p,sh,STEEL,'tail')
        p.poly([(x-15,y+3),(x-3,y-9),(x+2,y-11),(x+15,y+2),(x+10,y+5),(x-8,y+6)],LEATHER)
        p.poly([(x-12,y+2),(x+1,y-8),(x+8,y+1),(x-5,y+3)],LEATHER+2,None)
        p.line([(x-14,y+3),(x-6,y+4),(x+11,y+3)],LEATHER+3)
        p.line([(x+1,y-7),(x+4,y+1)],LEATHER+1)
        # Sword hand and slender straight blade angled out past the hem.
        p.line([(-12,-27+s),(-15,-32+s)],LEATHER,3)
        p.line([(-18,-31+s),(-12,-34+s)],LEATHER+3,2)
        p.poly([(-17,-34+s),(-19,-53+s),(-16,-49+s),(-14,-34+s)],STEEL)
        p.line([(-18,-50+s),(-16,-35+s)],STEEL+4)
        if p.back:p.line([(8,sh+7),(-5,-28)],LEATHER+2,2)
    elif kind==1:
        # Crossbow bandit: cropped sleeveless jacket, headwrap, forward crouch.
        sh=-45
        legs(p,LEATHER,hip=-25,spread=7,crouch=True,wraps=True)
        torso(p,sh,10,JADE,-25,True)
        belt(p,-27,LEATHER)
        arm(p,(9,sh+7),(12,-32),(5,-32+s),SKIN,5,True)
        arm(p,(-10,sh+7),(-13,-32),(-10,-31+s),SKIN,5,True)
        x,y=head(p,sh,STEEL,'crop')
        p.poly([(x-5,y-1),(x-3,y-4),(x+3,y-3),(x+5,y),(x+5,y+4),(x-5,y+3)],RED)
        p.line([(x-5,y+2),(x+5,y+2)],RED+3,2)
        p.poly([(x+5,y+2),(x+10,y+6),(x+11,y+16),(x+8,y+12)],RED)
        yy=-33+s
        p.poly([(6,yy+4),(8,yy+2),(-10,yy-5),(-12,yy-2)],LEATHER)
        p.line([(-10,yy-8),(-15,yy-6),(-18,yy),(-17,yy+6)],LEATHER,3)
        p.line([(-10,yy-9),(-16,yy-5),(-19,yy+2),(-17,yy+6)],LEATHER+3)
        p.line([(-10,yy-8),(-9,yy),(-17,yy+6)],LINEN+2)
        p.line([(-18,yy-4),(4,yy+3)],STEEL+3)
        p.line([(-18,yy-4),(-15,yy-5)],STEEL+4)
        if p.back:
            p.poly([(-8,sh+9),(7,sh+8),(7,-27),(-7,-26)],JADE,None)
            p.line([(-6,sh+10),(-5,-29)],JADE+2)
            p.plate(5,-28,4,19,LEATHER)
            for xx in (3,6,8):p.line([(xx,-44),(xx-2,-56)],LEATHER+3)
    elif kind==2:
        # Tall ritual hat, generous sleeves, straight ivory robe, raised paper seal.
        sh=-53
        legs(p,BLUE,spread=4)
        robe(p,sh,LINEN,True,width=10)
        arm(p,(9,sh+7),(14,-35),(12,-26-s),LINEN,8)
        arm(p,(-10,sh+7),(-15,-43),(-15,-54+s),LINEN,8)
        x,y=head(p,sh,STEEL,'bun')
        p.poly([(x-5,y+1),(x-5,y-9),(x-2,y-13),(x+3,y-12),(x+6,y-8),(x+5,y+2)],BLUE)
        p.line([(x-3,y-9),(x-1,y-11),(x+2,y-10)],BLUE+3)
        p.line([(x-1,y-8),(x,y-2)],LEATHER+3,2)
        # Long stole is cloth, with just three broad woven glyph-like marks.
        if not p.back:
            for xx in (-6,5):
                p.line([(xx,sh+4),(xx,-15)],BLUE,3)
                for yy in (-42,-33,-24):p.line([(xx-1,yy),(xx+1,yy)],LEATHER+3)
        p.poly([(-19,-68+s),(-12,-69+s),(-11,-56+s),(-17,-54+s)],LINEN+2)
        if not p.back:p.line([(-17,-66+s),(-14,-66+s),(-15,-62+s),(-13,-60+s),(-16,-58+s)],RUST+2)
        p.line([(12,-27-s),(10,-19-s),(13,-15-s)],LEATHER+2,2)
        if p.back:
            p.line([(-6,sh+4),(-6,-17)],BLUE,3)
            p.line([(6,sh+4),(6,-17)],BLUE,3)
    elif kind==3:
        # Herbalist: large wicker basket, plant leaves, short green robe and staff.
        sh=-47
        legs(p,LEATHER,spread=5,wraps=True)
        def basket():
            p.poly([(1,sh-5),(15,sh-7),(17,sh+1),(14,-24),(2,-24),(-1,sh+2)],LEATHER)
            p.poly([(2,sh-2),(12,sh-3),(11,-27),(4,-27)],LEATHER+2,None)
            for yy in range(sh+1,-25,5):p.line([(2,yy),(14,yy-1)],LEATHER+1)
            for xx in (3,8,13):p.line([(xx,sh),(xx-1,-26)],LEATHER+3)
            p.line([(0,sh-4),(15,sh-6)],LEATHER+4,2)
            for xx,yy in [(3,sh-9),(8,sh-12),(12,sh-8)]:
                p.line([(xx,sh-5),(xx,yy-6)],JADE+1)
                p.poly([(xx,yy),(xx-5,yy-5),(xx-5,yy-7),(xx-1,yy-6),(xx+1,yy-2)],JADE)
                p.line([(xx-4,yy-6),(xx,yy-2)],JADE+3)
                p.poly([(xx,yy-3),(xx+4,yy-8),(xx+6,yy-7),(xx+4,yy-3)],JADE+2)
        basket()
        robe(p,sh,JADE,False,width=8)
        arm(p,(7,sh+8),(10,-34),(10,-25-s),JADE,5)
        arm(p,(-9,sh+7),(-13,-33),(-15,-26+s),JADE,5)
        head(p,sh,STEEL,'bun')
        p.line([(5,sh+3),(-7,-28)],LEATHER+3,2)
        p.plate(-6,-21,4,9,LINEN)
        p.line([(-8,-27),(-3,-27)],LEATHER+2)
        p.line([(-16,-50+s),(-17,-6+s)],LEATHER,3)
        p.line([(-16,-48+s),(-16,-7+s)],LEATHER+3)
        if p.back:basket()
    else:
        # Outer disciple: shaved head, one bare shoulder, low martial guard, cloth shoes.
        sh=-47
        legs(p,LEATHER,hip=-24,spread=8,crouch=True,wraps=True)
        torso(p,sh,11,SKIN,-26)
        p.poly([(3,sh+1),(10,sh+6),(9,-23),(-9,-22),(-10,-32),(-2,sh+15)],RUST)
        p.poly([(4,sh+4),(8,sh+8),(6,-26),(-7,-25),(-7,-31),(0,sh+16)],RUST+2,None)
        p.line([(3,sh+5),(-7,-31)],RUST+3,2)
        arm(p,(10,sh+8),(14,-32),(9,-36-s),SKIN,6,True)
        arm(p,(-10,sh+7),(-15,-34),(-16,-45+s),SKIN,6,True)
        head(p,sh,STEEL,'bald')
        for x,y in [(-16,-45+s),(9,-36-s)]:
            p.line([(x-2,y+1),(x+2,y+1)],LINEN+2,3)
            p.line([(x-2,y-1),(x+2,y-1)],LINEN+3)
        belt(p,-25,BLUE)
        p.line([(-2,-24),(-5-s,-15)],BLUE+2,3)
        p.line([(-1,-24),(4+s,-18)],BLUE,3)
        if p.back:p.line([(4,sh+5),(-7,-31)],RUST+3,2)
    return p.finish()


def painter(cid):
    group,kind=divmod(list(BATCH7).index(cid),5)
    return lambda facing,phase: (modern,scrap,wuxia)[group](facing,phase,kind)


def register():
    pack=json.loads((ART/'pack.json').read_text())
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    source={f['id']:f['names'] for f in families()}
    for cid,(name,setting,family) in BATCH7.items():
        assert name in source[family][setting],name
        creature={'id':cid,'match':[name],'size':'large' if cid=='scrap-golem' else 'medium',
                  'w':1,'h':2,'frames':3,'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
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
    for cid in BATCH7:
        if f'`{cid}-walk.png`' not in credits:
            credits+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    (ART/'CREDITS.md').write_text(credits)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    report=(JOB/'MISSING.md').read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    report+='\n## Batch 7 selection\n\nFive base forms from five families per requested setting (15 sheets total). '
    report+='Higher stages remain unmatched deliberately; no recolour aliases or family-wide substitutions. '
    report+='Next: remaining forms of these families, with new body/gear/posture silhouettes. '
    report+='Modern Pickpocket also matches the identical 1920s display name; catalog-specific differentiation remains a future task.\n\n'
    report+='| Setting | Family | Added form |\n| --- | --- | --- |\n'
    for name,setting,family in BATCH7.values():report+=f'| {setting} | {family} | {name} |\n'
    (JOB/'MISSING.md').write_text(report)


def review():
    gnoll=Image.open(ART/'gnoll-walk.png').convert('RGBA').crop((48,0,96,96))
    contact=Image.new('RGB',(6*224,3*416),'#45484a')
    d=ImageDraw.Draw(contact)
    credits=[]
    for row in range(3):
        for col,cid in enumerate(list(BATCH7)[row*5:row*5+5]+['gnoll']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            stand=im.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(stand,(col*224+16,row*416),stand)
            d.text((col*224+8,row*416+391),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with gnoll reference.')
    for cid in BATCH7:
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
    (JOB/'CREDITS.md').write_text('# Batch 7 review images\n\nGnoll reference retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in BATCH7:core.sheet(cid+'-walk',painter(cid))
    register()
    review()
    print('Wrote 15 sheets, contact sheet, x8 plates, credits and coverage:',JOB)


if __name__=='__main__':main()
