"""Default party sheets: seven kits, four slots, native 48x96 cells / 3x4 sheets.
Run with art-tools Python. PARTY_SPRITE_JOB_DIR sets the review output directory.
Reuses creature draw.Figure and palettes; anatomy helpers below are retained from
creatures/batch7.py so this older worktree can reproduce the art independently.
No creature registrations or existing sheets are rewritten.
"""
import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw
ROOT = Path(__file__).resolve().parents[2]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / 'prototypes/overworld3d/codex/gen/creatures'))
import draw as core
OUT = ROOT / 'packages/client/public/party-sprites'
JOB = Path(os.environ.get('PARTY_SPRITE_JOB_DIR', (ROOT.parents[1] if ROOT.parent.name == 'wt' else ROOT.parent) / 'codex-jobs/party-sprites3b'))
INK, STEEL, LEATHER, JADE = 1, 40, 12, 17
SKIN, BLUE, RED, RUST = core.HUMAN, core.BLUE, core.VELVET, 6
LINEN = len(core.BATCH5_COLORS)
COLORS = core.BATCH5_COLORS + ['#343948','#636668','#999c8a','#c7c6a6','#eee3bd']
PALETTE = [v for c in COLORS for v in bytes.fromhex(c[1:])]
PALETTE += [0] * (768 - len(PALETTE))
# Additional five-tone materials used only by the revised outfits. Keeping the
# original palette untouched makes the four accepted sets byte-reproducible.
WHITE, ORANGE, NAVY, HIVIS = [len(COLORS) + i*5 for i in range(4)]
OUTFIT_COLORS = [
    '#586a80','#8296a8','#b7c6cd','#dce0d8','#f6f0dc',
    '#593444','#965047','#c76d3d','#eb9e55','#f8d591',
    '#202c46','#344660','#536983','#8395a6','#bbc7c5',
    '#59613e','#8a9447','#bfcb58','#e4e979','#faf2b5',
]


def outfit_figure(kit, slot, facing, phase):
    p = figure(facing, phase, slot + list(KITS).index(kit))
    pal = p.im.getpalette()
    start = len(COLORS)*3
    pal[start:start+len(OUTFIT_COLORS)*3] = [v for c in OUTFIT_COLORS for v in bytes.fromhex(c[1:])]
    p.im.putpalette(pal)
    return p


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


# Outfit names are generator/review labels, not user-facing character identities.
KITS = {
    'high_fantasy': ('knight', 'mage', 'ranger', 'healer'),
    'wuxia_xianxia': ('swordsman', 'scholar', 'traveller', 'herbalist'),
    'post_apocalyptic': ('scout', 'mechanic', 'wanderer', 'medic'),
    'modern_day': ('investigator', 'courier', 'hiker', 'first-aider'),
    'cyberpunk': ('runner', 'netrunner', 'street-tech', 'street-medic'),
    'space_opera': ('pilot', 'engineer', 'explorer', 'ship-medic'),
    'the_1920s': ('detective', 'reporter', 'traveller', 'doctor'),
}


def bag(p, x, y, ramp=LEATHER, medical=False):
    p.line([(x-3,y-11),(x-3,y-14),(x+3,y-14),(x+3,y-11)],ramp,2)
    p.plate(x,y,5,12,ramp)
    if medical:
        # Simple pale clasp, avoiding a real-world protected medical emblem.
        p.line([(x-2,y-6),(x+2,y-6)],LINEN+3,2)
    else:p.line([(x-3,y-8),(x+3,y-8)],ramp+3)


def pack(p, sh, ramp=LEATHER, basket=False):
    p.plate(5,sh+31,8,29,ramp)
    p.line([(-1,sh+9),(10,sh+9)],ramp+3)
    for y in (sh+17,sh+24):p.line([(-1,y),(10,y)],ramp+1)
    if basket:
        for x in (0,4,8):p.line([(x,sh+6),(x,sh-3),(x-3,sh-7)],JADE+2,2)
        p.line([(3,sh+5),(6,sh-6),(9,sh-8)],JADE+3,2)


def hat(p, x, y, kind, ramp):
    if kind=='fedora':
        p.poly([(x-7,y+1),(x-5,y-7),(x-1,y-8),(x+1,y-6),(x+5,y-7),(x+7,y+1)],ramp)
        p.line([(x-5,y-5),(x-2,y-6),(x,y-4)],ramp+3)
        p.line([(x-6,y),(x+6,y)],STEEL,2)
        p.line([(x-10,y+2),(x+10,y+2)],ramp+2,2)
    elif kind=='cloche':
        p.poly([(x-7,y+7),(x-7,y-2),(x-4,y-6),(x+2,y-6),(x+6,y-2),(x+8,y+7)],ramp)
        p.line([(x-4,y-4),(x+1,y-4)],ramp+3)
        p.line([(x-7,y+5),(x+7,y+5)],ramp+2,2)
    elif kind=='cap':
        p.poly([(x-7,y+1),(x-5,y-4),(x+3,y-5),(x+6,y),(x+6,y+3),(x-7,y+3)],ramp)
        p.line([(x-10,y+3),(x+3,y+3)],ramp+2,2)
        p.line([(x-4,y-3),(x+2,y-3)],ramp+3)
    elif kind=='mage':
        p.poly([(x-9,y+1),(x-4,y-4),(x-3,y-20),(x+2,y-16),(x+5,y-5),(x+10,y+2)],ramp)
        p.line([(x-2,y-16),(x+1,y-11),(x+2,y-5)],ramp+2)
        p.line([(x-9,y+2),(x+10,y+2)],ramp+3,2)


def coat_tails(p, sh, width, ramp, hem=-12):
    for side in (-1, 1):
        p.poly([(side*3,sh+14),(side*(width-1),sh+10),
                (side*(width+p.step),hem),(side*4,hem-1),(side*2,-26)],ramp)
        p.line([(side*(width-3),-27),(side*(width-2+p.step),hem-2)],ramp+2)


def sleeves(p, sh, width, ramp, bent=False, gloves=False):
    hands=[]
    for near in (False, True):
        x=(-5 if near else 6) if p.side else (-width if near else width)
        hand=(x+(-2 if near else 2),-25+(p.step if near else -p.step))
        elbow=(x+(-2 if near else 2),-37)
        if bent and near:hand=(-10,-35+p.step)
        arm(p,(x,sh+7),elbow,hand,ramp)
        if gloves:
            hx,hy=hand
            p.poly([(hx-2,hy-2),(hx+2,hy-2),(hx+3,hy+1),(hx+1,hy+4),(hx-2,hy+3)],NAVY)
            p.line([(hx-1,hy),(hx,hy+2)],NAVY+2,2)
        hands.append(hand)
    return hands


def hiking_pack(p, sh):
    # Tall frame and a rolled sleeping mat remain visible above both shoulders.
    cx=9 if p.side else 3
    p.poly([(cx-9,sh-5),(cx+9,sh-5),(cx+11,sh+27),(cx+8,sh+34),
            (cx-9,sh+34),(cx-11,sh+22)],LEATHER)
    p.plate(cx,sh+30,9,31,ORANGE)
    for side in (-1,1):
        p.plate(cx+side*11,sh+25,4,18,ORANGE)
        p.line([(cx+side*11,sh+10),(cx+side*11,sh+21)],ORANGE+3)
    p.plate(cx,sh+29,6,10,LEATHER)
    p.poly([(cx-11,sh-6),(cx+9,sh-6),(cx+11,sh-3),(cx+10,sh+1),
            (cx-11,sh+1),(cx-13,sh-2)],JADE)
    p.line([(cx-10,sh-4),(cx+7,sh-4)],JADE+2,2)
    for x in (cx-6,cx+6):p.line([(x,sh-5),(x,sh+27)],LEATHER,2)


def modern_person(slot, facing, phase):
    p=outfit_figure('modern_day',slot,facing,phase)
    sh=(-54,-50,-57,-52)[slot]
    width=(10,8,9,10)[slot]
    r=(LEATHER,RED,JADE,NAVY)[slot]
    if slot==2 and not p.back:hiking_pack(p,sh)
    legs(p,STEEL,spread=5)
    if slot==0:coat_tails(p,sh,width,r,-11)
    torso(p,sh,width,r,-27 if slot==0 else -30,lapel=slot==0)
    if slot==0:
        # Open trench: two long panels, turned collar, waist tie and back vent.
        if p.back:
            p.line([(-8,sh+10),(7,sh+10)],LEATHER+2)
            p.line([(0,-24),(0,-13)],LEATHER)
        else:
            p.line([(-5,sh+4),(-2,-26)],LINEN+2,2)
            p.line([(3,sh+4),(1,-26)],LEATHER+3,2)
        belt(p,-29,LEATHER)
        p.line([(4,-29),(6,-20)],LEATHER+2,2)
    else:belt(p,-28,STEEL)
    hands=sleeves(p,sh,width,r,bent=slot in (0,3))
    x,y=head(p,sh,LEATHER if slot in (1,3) else STEEL)
    hx,hy=hands[1]
    if slot==0:
        # Small open notebook in the bent hand; the other hand is empty.
        p.poly([(hx-4,hy-5),(hx+1,hy-4),(hx+5,hy-6),(hx+5,hy+2),
                (hx+1,hy+4),(hx-4,hy+2)],LINEN+2)
        p.line([(hx+1,hy-3),(hx+1,hy+2)],LEATHER)
        p.line([(hx-2,hy-2),(hx,hy-2)],STEEL+1)
        p.line([(hx+3,hy-4),(hx+3,hy+2)],LEATHER+3)
    elif slot==1:
        hat(p,x,y,'cap',RED)
        # Broad courier satchel hangs from a diagonal strap, never from a fist.
        p.line([(-6,sh+4),(8,-29)],LEATHER,3)
        p.line([(-6,sh+4),(8,-29)],LEATHER+2)
        bx=9 if not p.side else 10
        p.poly([(bx-6,-31),(bx+6,-31),(bx+7,-19),(bx-6,-18)],LEATHER)
        p.poly([(bx-5,-30),(bx+5,-30),(bx+4,-24),(bx-4,-23)],LEATHER+2)
        p.line([(bx,-26),(bx,-22)],LINEN+3,2)
    elif slot==2:
        for sx in (-6,6):p.line([(sx,sh+4),(sx,-28)],LEATHER,3)
        p.line([(-6,sh+14),(6,sh+14)],LEATHER+2)
        # Trekking pole and wrist loop move with the hand.
        p.line([(hx-2,hy-5),(hx-4,hy+22)],STEEL+2,2)
        p.line([(hx-2,hy-5),(hx-2,hy+2)],STEEL,3)
        p.line([(hx-4,hy+22),(hx-4,hy+25)],INK)
        if p.back:hiking_pack(p,sh)
    else:
        # Sleeveless hi-vis over navy workwear; broad reflector bands at 1x.
        for side in (-1,1):
            p.poly([(side*4,sh+2),(side*8,sh+5),(side*8,-30),
                    (side*2,-30),(side*2,sh+9)],HIVIS+2)
            p.line([(side*6,sh+6),(side*6,-31)],LINEN+3,2)
        p.line([(-8,-34),(8,-34)],LINEN+3,2)
        if p.back:p.line([(-7,sh+10),(7,sh+10)],LINEN+3,2)
        else:
            p.plate(5,sh+17,2,7,STEEL)
            p.line([(5,sh+9),(5,sh+6)],STEEL)
        # Rolled dressing, with two cool folds, held against the torso.
        p.poly([(hx-2,hy-4),(hx+2,hy-4),(hx+3,hy-1),(hx+2,hy+2),(hx-2,hy+2)],LINEN+3)
        p.line([(hx-1,hy-2),(hx+1,hy-2)],LINEN+1)
        p.line([(hx-1,hy+1),(hx+1,hy+1)],LINEN+1)
    return p.finish()


def cyber_person(slot, facing, phase):
    p=outfit_figure('cyberpunk',slot,facing,phase)
    sh=(-54,-50,-57,-52)[slot]
    width=(10,8,9,10)[slot]
    r=(NAVY,core.TECH,RED,core.TECH)[slot]
    legs(p,STEEL,spread=6 if slot==2 else 5)
    if slot==0:coat_tails(p,sh,12,r,-11)
    torso(p,sh,width,r,-31 if slot==2 else -27)
    belt(p,-27,STEEL)
    if slot==0:
        # Open long coat over a dark shirt, cyan lapels and separate coat tails.
        if not p.back:p.poly([(-3,sh+4),(4,sh+4),(4,-26),(-3,-26)],STEEL,None)
        for side in (-1,1):
            p.line([(side*6,sh+4),(side*(7 if p.back else 3),sh+13),(side*5,-26),
                    (side*(10+p.step),-12)],core.SIGNAL+3)
        if p.back:p.line([(-6,sh+9),(6,sh+9)],core.SIGNAL+3)
    elif slot==2:
        p.line([(-7,-32),(7,-32)],core.SIGNAL+3,2)
        if not p.back:p.line([(-5,sh+5),(-1,sh+10),(3,sh+5)],core.TECH+3,2)
    elif slot==3:
        # Asymmetric short rain cape, a very different outline from a uniform.
        p.poly([(-5,sh+1),(9,sh+5),(14,-33),(5,-36),(-3,sh+14)],NAVY)
        p.line([(8,sh+7),(12,-35),(5,-38)],core.SIGNAL+3)
    hands=sleeves(p,sh,width,r,bent=slot in (1,3))
    hx,hy=hands[1]
    if slot==0:
        # Exposed cyberarm: hard elbow/palm, separated metal segments, cyan seam.
        ax=-5 if p.side else -width
        p.line([(ax,sh+7),(ax-2,-37),(hx,hy)],INK,7)
        p.line([(ax,sh+7),(ax-2,-37),(hx,hy)],STEEL+1,5)
        p.line([(ax-1,sh+9),(ax-3,-38)],STEEL+3,2)
        p.line([(ax-3,-35),(hx-1,hy-2)],STEEL+2,2)
        p.line([(ax-4,-37),(ax,-37)],NAVY,2)
        p.line([(ax,-34),(hx+1,hy-3)],core.SIGNAL+3)
        p.plate(hx,hy+3,3,6,STEEL)
    x,y=head(p,sh,STEEL,'bald' if slot in (0,2) else 'crop')
    if slot==0:
        # Shaved temple and swept violet crest, with the eye left uncovered.
        p.poly([(x-5,y+1),(x-3,y-4),(x+3,y-5),(x+6,y-2),
                (x+4,y+2),(x,y+1)],core.TECH)
        p.line([(x-2,y-3),(x+3,y-3)],core.TECH+2,2)
        p.line([(x+3,y+5),(x+5,y+4)],STEEL+2)
    elif slot==1:
        # Angular cloth hood with a face opening; side data jack feeds the deck.
        p.poly([(x-8,y+9),(x-7,y-3),(x,y-8),(x+7,y-2),(x+9,y+10),
                (x+4,y+15),(x-5,y+14)],r)
        p.line([(x-6,y-2),(x,y-6),(x+4,y-3)],r+2)
        if not p.back:
            p.poly([(x-4,y+2),(x+2,y+1),(x+5,y+6),(x+2,y+12),(x-3,y+10)],SKIN)
            p.poly([(x-3,y+5),(x+1,y+4),(x+2,y+8),(x,y+10),(x-3,y+9)],SKIN+2,None)
            p.line([(x-3,y+5),(x,y+5)],SKIN+3)
            p.line([(x-3,y+6),(x,y+6)],INK)
        else:p.line([(x,y-3),(x+3,y+8)],r+1)
        p.line([(x+7,y+7),(x+9,y+7)],STEEL+3,2)
        p.line([(x+9,y+8),(12,sh+11),(11,-30),(hx+2,hy+2)],core.SIGNAL+2)
        p.poly([(hx-5,hy-6),(hx+5,hy-5),(hx+6,hy+2),(hx-5,hy+3)],NAVY)
        if not p.back:
            p.poly([(hx-3,hy-4),(hx+2,hy-3),(hx+2,hy)],core.SIGNAL+2,None)
            p.line([(hx-3,hy+1),(hx+3,hy+1)],STEEL+2)
    elif slot==2:
        p.poly([(x-3,y+1),(x-3,y-7),(x,y-11),(x+2,y-8),
                (x+4,y-9),(x+4,y+1)],core.SIGNAL)
        p.line([(x-1,y-6),(x,y-9),(x+2,y-5),(x+2,y)],core.SIGNAL+3,2)
        p.line([(x+4,y+5),(x+5,y+7)],STEEL+3)
        # Loop of repair cable on belt, narrow driver in the hand.
        p.line([(5,-28),(10,-26),(12,-19),(9,-15),(5,-17),(5,-25)],INK,3)
        p.line([(5,-28),(10,-26),(12,-19),(9,-15),(5,-17),(5,-25)],core.SIGNAL+2)
        p.line([(hx,hy-7),(hx,hy+10)],STEEL+3)
        p.line([(hx,hy-3),(hx,hy+2)],core.TECH+2,3)
    else:
        # Street medic: tied hair, hip supplies and a slim applicator, no visor.
        p.plate(x+6,y+4,3,8,STEEL,False)
        p.line([(x+4,y+1),(x+7,y+1)],core.TECH+3,2)
        p.line([(7,sh+5),(-6,-26)],NAVY,3)
        p.plate(8,-21,4,10,RED)
        p.line([(6,-27),(9,-27)],LINEN+3)
        p.line([(hx,hy-7),(hx,hy+1)],STEEL+3,3)
        p.line([(hx,hy-5),(hx,hy-3)],ORANGE+3,2)
        p.line([(hx,hy-10),(hx,hy-7)],STEEL+2)
    return p.finish()


def space_helmet(p, x, y, eva=False):
    # Full pale shell: unlike street eyewear, the silhouette encloses the head.
    p.poly([(x-8,y+7),(x-8,y-2),(x-4,y-6),(x+4,y-6),(x+8,y-2),
            (x+9,y+8),(x+5,y+14),(x-4,y+14)],WHITE)
    p.poly([(x-6,y-1),(x-3,y-4),(x+3,y-4),(x+6,y),
            (x+6,y+10),(x+3,y+12),(x-4,y+11)],WHITE+2,None)
    p.line([(x-3,y-4),(x+2,y-4)],WHITE+4)
    if not p.back:
        p.poly([(x-5,y+1),(x+3,y+1),(x+5,y+4),(x+3,y+10),(x-4,y+9),(x-6,y+6)],NAVY)
        if eva:
            p.poly([(x-4,y+2),(x+2,y+2),(x+2,y+5),(x-2,y+8),(x-4,y+7)],BLUE+1,None)
            p.line([(x-3,y+2),(x+1,y+2)],BLUE+3)
        else:
            p.poly([(x-4,y+4),(x+2,y+4),(x+2,y+8),(x-1,y+10),(x-4,y+8)],SKIN+2,None)
            p.line([(x-3,y+5),(x-1,y+5)],INK)
            p.line([(x+3,y+7),(x-1,y+8)],NAVY,2)
    else:p.line([(x,y-3),(x,y+10)],ORANGE+2,3)
    p.plate(x+6,y+9,2,6,WHITE)


def eva_pack(p, sh):
    cx=9 if p.side else 2
    p.poly([(cx-11,sh+1),(cx+10,sh+1),(cx+12,sh+27),(cx-11,sh+27)],NAVY)
    p.plate(cx,sh+26,9,24,WHITE)
    p.line([(cx-7,sh+9),(cx+7,sh+9)],ORANGE+2,3)
    for x in (cx-7,cx+7):p.line([(x,sh+14),(x,sh+23)],NAVY+1,2)


def space_person(slot, facing, phase):
    p=outfit_figure('space_opera',slot,facing,phase)
    sh=(-54,-50,-57,-52)[slot]
    width=(9,10,11,8)[slot]
    r=(ORANGE,NAVY,WHITE,WHITE)[slot]
    if slot==2 and not p.back:eva_pack(p,sh)
    legs(p,r if slot!=3 else NAVY,spread=5)
    torso(p,sh,width,r,-25)
    if slot in (2,3):
        p.poly([(-6,sh+5),(3,sh+5),(5,-26),(-6,-26)],WHITE+2,None)
        p.line([(-6,sh+7),(-6,-29)],WHITE+3)
    if slot==2:
        for near,px,step in ((False,5,-p.step),(True,-5,p.step)):
            if p.side:px=-2 if near else 2
            p.poly([(px-2,-24),(px+1,-24),(px+1+step,-15),
                    (px-1+step*2,-8),(px-3+step*2,-8),(px-2+step,-15)],WHITE+2,None)
    # Matching trouser fabric and continuous torso seams read as jumpsuits.
    if slot in (0,1,2):
        for side in (-1,1):
            px=side*5 if not p.side else side*2
            p.line([(px-2,-20),(px+2,-20)],NAVY+1 if slot!=1 else ORANGE+2,3)
    belt(p,-27,NAVY)
    if slot==0:
        for x in (-5,5):
            p.line([(x,sh+3),(x,-27),(x*2,-22)],NAVY,3)
            p.line([(x,sh+5),(x,-30)],NAVY+2)
        p.line([(-5,sh+18),(5,sh+18)],NAVY,3)
    elif slot==1:
        # Coverall bib, offset zipper, shoulder reinforcements and tool loops.
        p.poly([(-6,sh+6),(6,sh+6),(6,-29),(-6,-29)],NAVY+1,None)
        p.line([(0,sh+7),(0,-28)],WHITE+1)
        for x in (-6,6):p.line([(x,sh+3),(x,sh+12)],ORANGE+2,3)
        for x in (-4,2,6):
            p.line([(x,-29),(x,-20)],STEEL+2,2)
            p.line([(x-1,-28),(x+1,-28)],ORANGE+2,3)
    elif slot==2:
        p.line([(-8,sh+4),(7,sh+4)],NAVY,4)
        if not p.back:
            p.plate(-1,sh+23,5,12,NAVY)
            p.line([(-3,sh+14),(2,sh+14)],WHITE+2,2)
            p.line([(-3,sh+18),(-1,sh+18)],ORANGE+3)
    elif not p.back:
        p.line([(-3,sh+4),(2,sh+9),(2,-25)],NAVY,2)
        p.line([(-5,sh+12),(-2,sh+12)],ORANGE+2,2)
    hands=sleeves(p,sh,width,r,bent=slot==3,gloves=slot==2)
    hx,hy=hands[1]
    x,y=head(p,sh,STEEL if slot in (0,2) else LEATHER)
    if slot in (0,2):space_helmet(p,x,y,eva=slot==2)
    elif slot==1:
        # Welding shield is flipped UP above the forehead; face stays visible.
        p.line([(x-5,y+4),(x+5,y+4)],NAVY+2,2)
        p.poly([(x-7,y),(x-6,y-8),(x+5,y-8),(x+7,y),(x+3,y+2),(x-4,y+2)],ORANGE)
        if not p.back:
            p.poly([(x-4,y-6),(x+3,y-6),(x+4,y-1),(x-4,y-1)],NAVY)
            p.line([(x-3,y-5),(x+2,y-5)],NAVY+2)
        else:p.line([(x-4,y-4),(x+3,y-4)],ORANGE+2)
        p.line([(x-6,y-7),(x+4,y-7)],ORANGE+3)
        # Long spanner held at a natural hanging wrist, not a repeated case.
        p.line([(hx,hy-4),(hx,hy+13)],STEEL+2,3)
        p.line([(hx-3,hy-8),(hx-3,hy-4),(hx,hy-2),(hx+3,hy-4),(hx+3,hy-8)],STEEL+3,2)
    else:
        # Shoulder-worn med pack: rectangular orange equipment with pale flap.
        p.line([(-5,sh+4),(10,-27)],NAVY,2)
        p.poly([(7,-32),(15,-32),(16,-20),(7,-19)],ORANGE)
        p.poly([(8,-31),(14,-31),(14,-27),(8,-27)],WHITE+2,None)
        p.line([(11,-27),(11,-24)],NAVY,2)
        # Thin clinical slate in the bent hand.
        p.poly([(hx-3,hy-7),(hx+3,hy-7),(hx+4,hy+3),(hx-3,hy+3)],WHITE)
        if not p.back:
            p.line([(hx-1,hy-4),(hx+1,hy-4)],NAVY+1)
            p.line([(hx-1,hy-1),(hx+1,hy-1)],NAVY+2)
    # Mission patches and cuff bands, never floating chest gadgets or eye strips.
    ax=6 if p.side else width
    p.line([(ax-1,sh+8),(ax+2,sh+8)],WHITE+3 if slot==0 else ORANGE+3,2)
    if not p.back and slot!=2:
        p.line([(2,sh+10),(4,sh+10)],WHITE+3 if slot<2 else NAVY+1,2)
    if slot==2 and p.back:eva_pack(p,sh)
    return p.finish()


def person(kit, slot, facing, phase):
    if kit=='modern_day':return modern_person(slot,facing,phase)
    if kit=='cyberpunk':return cyber_person(slot,facing,phase)
    if kit=='space_opera':return space_person(slot,facing,phase)
    p=figure(facing,phase,slot + list(KITS).index(kit))
    s=p.step
    sh=[-54,-50,-57,-52][slot]
    width=[10,8,9,10][slot]
    ramps={
        'high_fantasy':(STEEL,BLUE,JADE,LINEN),
        'wuxia_xianxia':(BLUE,LINEN,RED,JADE),
        'post_apocalyptic':(LEATHER,RUST,JADE,LINEN),
        'the_1920s':(LEATHER,BLUE,RED,LINEN),
    }
    r=ramps[kit][slot]
    robe=kit=='wuxia_xianxia' or (kit=='high_fantasy' and slot in (1,3))
    longcoat=kit in ('the_1920s','post_apocalyptic') and slot in (0,2,3)
    hem=-12 if robe else -17 if longcoat else -28
    backpack=(kit=='wuxia_xianxia' and slot==3) or (kit=='post_apocalyptic' and slot==2)
    if backpack and not p.back:pack(p,sh,basket=kit=='wuxia_xianxia')
    legs(p,STEEL if kit!='wuxia_xianxia' else BLUE,spread=4 if robe else 5,wraps=kit=='wuxia_xianxia')
    if robe or longcoat:
        p.poly([(-width+1,sh+10),(width-2,sh+10),(width+s,hem),
                (3,hem+1),(0,hem-4),(-4,hem+2),(-width-s,hem)],r)
        p.line([(-width+3,sh+12),(-width+3-s,hem-2)],r+2)
    torso(p,sh,width,r,hem,lapel=kit=='the_1920s' or robe)
    if robe:
        if not p.back:p.line([(-6,sh+3),(6,sh+16),(0,-28)],r+3,2)
        belt(p,-28,RED if r!=RED else LEATHER)
    else:belt(p,-28,LEATHER)
    for near in (False,True):
        x=-width if near else width
        if p.side:x=-5 if near else 6
        hand=(x+(-2 if near else 2),-25+(s if near else -s))
        arm(p,(x,sh+7),(x+(-2 if near else 2),-37),hand,r,width=6 if robe else 5)
    x,y=head(p,sh,LEATHER if slot in (1,3) else STEEL,'bun' if robe else 'crop')
    if kit=='high_fantasy':
        if slot==0:
            p.plate(-1,sh+22,8,20,STEEL)
            if not p.back:p.line([(-4,sh+6),(0,sh+7)],STEEL+4)
            p.plate(-12,-17,7,23,BLUE)
            p.line([(-12,-36),(-12,-21)],BLUE+3,2)
            p.line([(13,-15),(13,-46)],STEEL+3,2)
            p.line([(9,-22),(17,-22)],LEATHER+3,2)
            p.poly([(x-6,y+4),(x-6,y-3),(x-2,y-6),(x+4,y-4),(x+6,y+3)],STEEL)
            p.line([(x-4,y-3),(x,y-4),(x+3,y-2)],STEEL+3)
        elif slot==1:
            hat(p,x,y,'mage',r)
            p.line([(-16,-4),(-16,sh-12)],LEATHER+1,3)
            p.plate(-16,sh-10,3,7,core.SIGNAL)
        elif slot==2:
            p.line([(7,sh+4),(-8,-26)],LEATHER+2,3)
            p.line([(12,-35),(17,-25),(17,-9),(12,-1)],LEATHER+2,2)
            p.line([(12,-35),(12,-1)],LINEN+1)
            bag(p,-10,-18)
        else:bag(p,-13,-12,LEATHER,True)
    elif kit=='wuxia_xianxia':
        if slot==0:
            p.line([(14,-8),(14,sh-4)],STEEL+2,3)
            p.line([(10,sh+7),(18,sh+7)],LEATHER+3,2)
        elif slot==1:
            bag(p,-13,-14,BLUE)
            if not p.back:
                p.plate(-8,-27,4,13,LINEN)
                p.line([(-9,-37),(-9,-29)],RED+2)
        elif slot==2:
            p.line([(-17,-4),(-17,sh-15)],LEATHER+2,2)
            hat(p,x,y,'cap',LEATHER)
    elif kit=='the_1920s':
        if slot==0:hat(p,x,y,'fedora',r)
        elif slot==1:hat(p,x,y,'cap',r)
        elif slot==2:hat(p,x,y,'cloche',r)
        if not p.back:
            p.line([(0,sh+7),(1,sh+15)],RED+2,2)
            p.line([(-6,sh+8),(-3,-26)],r+3)
        bag(p,-13,-12,STEEL if slot==3 else LEATHER,slot==3)
        if slot==1 and not p.back:
            p.line([(7,sh+4),(-7,-29)],LEATHER,2)
            p.plate(-7,-23,5,9,STEEL)
            p.plate(-8,-25,2,4,LINEN)
    elif kit=='post_apocalyptic':
        # Patched cloth, goggles, scarf and a tool belt, never fantasy heraldry.
        p.plate(5,-23,3,8,LEATHER)
        p.line([(-5,sh+4),(6,sh+5)],RED+1,4)
        p.line([(5,sh+5),(8,sh+17)],RED+2,3)
        if slot in (0,1):
            p.line([(x-5,y+3),(x+3,y+3)],STEEL,3)
            if not p.back:p.line([(x-4,y+3),(x-2,y+3)],core.SIGNAL+2)
        p.plate(-4,-21,3,6,LEATHER)
        if slot==1:
            p.line([(-14,-13),(-14,-34)],STEEL+2,3)
            p.line([(-17,-38),(-17,-34),(-14,-32),(-11,-34),(-11,-38)],STEEL+3,2)
        if slot==3:bag(p,-13,-12,LEATHER,True)
    if backpack and p.back:pack(p,sh,basket=kit=='wuxia_xianxia')
    return p.finish()


def sheet(kit,slot):
    first=person(kit,slot,0,0)
    out=Image.new('P',(144,384));out.putpalette(first.getpalette())
    for row in range(4):
        for col in range(3):out.paste(person(kit,slot,row,col),(col*48,row*96))
    out.info['transparency']=0
    return out


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    contact=Image.new('RGB',(4*240,7*412),'#45484a')
    native=Image.new('RGB',(304,3*96),'#45484a')
    credits=[]
    reference_art=Path(os.environ.get('PARTY_REFERENCE_ART',core.ART))
    setting_refs={'high_fantasy':'war-priest','wuxia_xianxia':'herbalist-disciple',
                  'post_apocalyptic':'scavenger','modern_day':'first-aider',
                  'cyberpunk':'script-kid','space_opera':'patrol-trooper','the_1920s':'back-alley-doc'}
    # This branch predates batches 7-10; optional reference directory reads accepted art only.
    refs={'high_fantasy':'knight','wuxia_xianxia':'commoner','post_apocalyptic':'commoner',
          'modern_day':'commoner','cyberpunk':'script-kid','space_opera':'patrol-trooper','the_1920s':'spy'}
    for row,(kit,names) in enumerate(KITS.items()):
        refname=setting_refs[kit]
        refpath=reference_art/f'{refname}-walk.png'
        if not refpath.exists():
            refname=refs[kit];refpath=core.ART/f'{refname}-walk.png'
        ref=Image.open(refpath).convert('RGBA')
        lineup=Image.new('RGBA',(240,384),'#45484a')
        for face in range(4):lineup.alpha_composite(ref.crop((48,face*96,96,(face+1)*96)),(192,face*96))
        folder=OUT/kit;folder.mkdir(parents=True,exist_ok=True)
        lines=[]
        for slot,name in enumerate(names):
            im=sheet(kit,slot);im.save(folder/f'{slot}.png',optimize=True,transparency=0)
            revised=kit in ('modern_day','cyberpunk','space_opera')
            materials='creature generator anatomy with five-tone outfit ramps' if revised else 'creature generator anatomy and palettes'
            lines.append(f'- `{slot}.png` ({name}) — generated by script (`scripts/art/build-party-sprite-defaults.py`); native indexed pixel art, {materials}.')
            rgba=im.convert('RGBA')
            if revised:
                ny=('modern_day','cyberpunk','space_opera').index(kit)*96
                pose=rgba.crop((48,0,96,96))
                native.paste(pose,(112+slot*48,ny),pose)
                if slot==0:ImageDraw.Draw(native).text((4,ny+45),kit,fill='#eee8d2')
            stand=rgba.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(stand,(slot*240+24,row*412),stand)
            ImageDraw.Draw(contact).text((slot*240+8,row*412+386),f'{kit} / {slot}: {name}',fill='#eee8d2')
            for face in range(4):lineup.alpha_composite(rgba.crop((48,face*96,96,(face+1)*96)),(slot*48,face*96))
            review=Image.new('RGBA',(192,384),'#45484a')
            review.alpha_composite(rgba,(0,0))
            for face in range(4):review.alpha_composite(ref.crop((48,face*96,96,(face+1)*96)),(144,face*96))
            filename=f'{kit}-{slot}-all-frames-x8.png'
            review.resize((1536,3072),Image.Resampling.NEAREST).convert('RGB').save(JOB/filename)
            credits.append(f'- `{filename}` — generated by script; x8 nearest-neighbour comparison with existing {refname} art (original credit retained in creature-art CREDITS.md).')
        filename=f'{kit}-lineup-x8.png'
        lineup.resize((1920,3072),Image.Resampling.NEAREST).convert('RGB').save(JOB/filename)
        credits.append(f'- `{filename}` — generated by script; four default slots/all facings at x8 beside {refname}.')
        (folder/'CREDITS.md').write_text('\n'.join(lines)+'\n')
    contact.save(JOB/'contact-sheet-x4.png')
    native.save(JOB/'revised-native-1x.png')
    credits.append('- `revised-native-1x.png` — generated by script; revised outfits at native 1x, in unchanged slot order.')
    credits.append('- `contact-sheet-x4.png` — generated by script; all 28 defaults at nearest-neighbour x4.')
    (JOB/'CREDITS.md').write_text('# Party default review images\n\n'+'\n'.join(credits)+'\n')


if __name__=='__main__':main()
