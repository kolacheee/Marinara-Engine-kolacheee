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
JOB = Path(os.environ.get('PARTY_SPRITE_JOB_DIR', (ROOT.parents[1] if ROOT.parent.name == 'wt' else ROOT.parent) / 'codex-jobs/party-sprites3'))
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


def person(kit, slot, facing, phase):
    p=figure(facing,phase,slot + list(KITS).index(kit))
    s=p.step
    sh=[-54,-50,-57,-52][slot]
    width=[10,8,9,10][slot]
    ramps={
        'high_fantasy':(STEEL,BLUE,JADE,LINEN),
        'wuxia_xianxia':(BLUE,LINEN,RED,JADE),
        'post_apocalyptic':(LEATHER,RUST,JADE,LINEN),
        'modern_day':(LEATHER,RED,JADE,BLUE),
        'cyberpunk':(STEEL,core.TECH,BLUE,LINEN),
        'space_opera':(BLUE,LEATHER,LINEN,JADE),
        'the_1920s':(LEATHER,BLUE,RED,LINEN),
    }
    r=ramps[kit][slot]
    robe=kit=='wuxia_xianxia' or (kit=='high_fantasy' and slot in (1,3))
    longcoat=(kit in ('the_1920s','post_apocalyptic') and slot in (0,2,3)) or (kit=='cyberpunk' and slot==1)
    hem=-12 if robe else -17 if longcoat else -28
    backpack=(kit=='wuxia_xianxia' and slot==3) or (kit in ('modern_day','post_apocalyptic','space_opera') and slot==2)
    if backpack and not p.back:pack(p,sh,basket=kit=='wuxia_xianxia')
    legs(p,STEEL if kit!='wuxia_xianxia' else BLUE,spread=4 if robe else 5,wraps=kit=='wuxia_xianxia')
    if robe or longcoat:
        p.poly([(-width+1,sh+10),(width-2,sh+10),(width+s,hem),
                (3,hem+1),(0,hem-4),(-4,hem+2),(-width-s,hem)],r)
        p.line([(-width+3,sh+12),(-width+3-s,hem-2)],r+2)
    torso(p,sh,width,r,hem,lapel=kit in ('the_1920s','modern_day') or robe)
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
    elif kit=='modern_day':
        if slot==1:hat(p,x,y,'cap',r)
        if slot in (0,1,3):bag(p,-13,-13,BLUE if slot==3 else LEATHER,slot==3)
        if slot==0 and not p.back:p.line([(0,sh+5),(1,sh+16)],STEEL,2)
        if slot==3 and not p.back:
            p.line([(-5,sh+4),(-5,sh+12),(0,sh+15),(4,sh+11),(4,sh+4)],STEEL,2)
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
    elif kit in ('cyberpunk','space_opera'):
        if kit=='space_opera' and slot==2:
            p.poly([(x-7,y+5),(x-7,y-3),(x-3,y-7),(x+4,y-6),(x+8,y-1),(x+8,y+10),(x+3,y+15),(x-5,y+12)],LINEN)
            p.line([(x-4,y-5),(x+3,y-4)],LINEN+4,2)
            if not p.back:
                p.plate(x-1,y+9,5,10,core.SIGNAL)
                p.line([(x-4,y+1),(x,y+1)],core.SIGNAL+4)
        elif not p.back:
            p.line([(x-4,y+5),(x+2,y+5)],core.SIGNAL+2,2)
        if not p.back:
            p.line([(-6,sh+10),(-3,sh+10)],core.SIGNAL+3)
            p.plate(4,sh+20,3,9,STEEL)
            p.line([(3,sh+14),(5,sh+14)],core.SIGNAL+2)
        if slot in (1,3):bag(p,-13,-13,STEEL,slot==3)
        if slot==0:
            p.plate(-width,sh+12,4,9,LINEN if kit=='space_opera' else BLUE)
        if slot==1 and not p.back:
            p.plate(-9,-25,5,12,STEEL)
            p.line([(-12,-34),(-7,-34),(-7,-30)],core.SIGNAL+3)
        if slot==2 and kit=='cyberpunk':
            p.line([(x-2,y-4),(x+1,y-7),(x+2,y)],core.TECH+2,3)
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
            lines.append(f'- `{slot}.png` ({name}) — generated by script (`scripts/art/build-party-sprite-defaults.py`); native indexed pixel art, creature generator anatomy and palettes.')
            rgba=im.convert('RGBA')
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
    credits.append('- `contact-sheet-x4.png` — generated by script; all 28 defaults at nearest-neighbour x4.')
    (JOB/'CREDITS.md').write_text('# Party default review images\n\n'+'\n'.join(credits)+'\n')


if __name__=='__main__':main()
