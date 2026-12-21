"""Batch 6: six human face repairs and twelve space-opera sheets.
Run with art-tools Python. SPRITE_JOB_DIR overrides review output; no git writes.
All production pixels are integer-authored; review enlargement uses NEAREST only.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from draw import BLUE, SIGNAL, FIRE, VELVET
from inventory import ART, families, find, write_report

JOB=Path(os.environ.get('SPRITE_JOB_DIR',core.JOB.parent/'sprites6'))
FIXES=list(core.BATCH5)[6:12]
BATCH6={
    'patrol-trooper':('Patrol Trooper','medium',1,2),
    'line-marine':('Line Marine','medium',1,2),
    'bulwark-sergeant':('Bulwark Sergeant','medium',1,2),
    'blaster-trooper':('Blaster Trooper','medium',1,2),
    'rail-gunner':('Rail Gunner','medium',1,2),
    'ghost-sniper':('Ghost Sniper','medium',1,2),
    'service-frame':('Service Frame','medium',1,2),
    'war-frame':('War Frame','large',1,2),
    'siege-walker':('Siege Walker','huge',2,3),
    'picket-mote':('Picket Mote','tiny',1,2),
    'cutter-drone':('Cutter Drone','small',1,2),
    'lattice-node':('Lattice Node','medium',1,2),
}
# Ceramic and ochre suit ramps share the quiet gamut of the accepted figures.
COLORS=core.BATCH5_COLORS+['#303543','#59626b','#8c9797','#c2c7b7','#ede5cb',
                         '#382d3d','#68504b','#9f7154','#c89b69','#e9c88f']
CERAMIC=len(core.BATCH5_COLORS)
OCHRE=CERAMIC+5
PALETTE=[v for c in COLORS for v in bytes.fromhex(c[1:])]
PALETTE += [0]*(768-len(PALETTE))


def figure(facing,phase,large=False):
    p=core.batch4_figure(facing,phase,large)
    p.im.putpalette(PALETTE)
    if p.side:p.sx*=.73
    return p


def helmet(p,x,y,r,stage):
    """Sealed rounded helmet, offset visor, small respirator below the eye line."""
    p.poly([(x-6,y+4),(x-6,y),(x-3,y-4),(x+3,y-5),(x+7,y-1),
            (x+7,y+6),(x+3,y+10),(x-3,y+9)],r)
    p.poly([(x-4,y),(x-2,y-3),(x+3,y-3),(x+5,y),(x+4,y+3),(x-4,y+3)],r+2,None)
    p.line([(x-2,y-3),(x+2,y-3),(x+4,y-1)],r+4)
    if p.back:
        p.poly([(x-3,y+2),(x+4,y+1),(x+5,y+6),(x,y+8),(x-4,y+6)],r+1,None)
        p.line([(x-2,y+6),(x+2,y+6)],40,2)
        p.line([(x+2,y+6),(x+3,y+6)],FIRE)
    else:
        p.poly([(x-5,y+2),(x+2,y+2),(x+3,y+4),(x+1,y+6),(x-5,y+5)],40)
        p.line([(x-4,y+3),(x,y+3)],SIGNAL+3)
        p.line([(x-4,y+4),(x-1,y+4)],SIGNAL+1)
        p.line([(x-3,y+7),(x,y+8)],r+3)
        p.line([(x+4,y+4),(x+4,y+6)],r+3)
    if stage==2:
        p.line([(x+6,y+2),(x+9,y),(x+9,y-7)],40)
        p.line([(x+9,y-7),(x+9,y-7)],FIRE)


def trooper(facing,phase,stage,shooter=False):
    p=figure(facing,phase)
    s=p.step
    sh=-55-stage*2
    r=OCHRE if shooter and stage<2 else BLUE if shooter else CERAMIC
    # Shoulder air bottle, squared life support pack and rear hose.
    p.plate(6,sh+25,7,27,40)
    p.line([(9,sh+3),(11,sh+6),(11,sh+20)],42,2)
    if stage:
        p.plate(12,sh+21,3,23,r)
        p.line([(11,sh+1),(13,sh+1)],r+3)
    if shooter and stage==2:
        # Short asymmetric thermal mantle, with trousers visibly separate below.
        p.poly([(-10,sh+3),(6,sh+1),(10,-30),(14+s,-18),(5+s,-20),
                (2,-27),(-6,-20),(-13-s,-24)],BLUE)
        p.line([(-9,sh+6),(-8,-31),(-11-s,-25)],BLUE+2)
    for near,x,st in [(False,5,-s),(True,-5,s)]:
        if p.side:x=3 if not near else -2
        p.poly([(x-4,-29),(x+3,-29),(x+4+st,-18),(x+2+2*st,-7),
                (x+3+2*st,-3),(x-6+2*st,-3),(x-7+2*st,-5),(x-3+st,-16)],40)
        p.plate(x,-19,3,10,r,near)
        p.plate(x+st,-10,3,7,r,near)
        p.line([(x-5+st*2,-4),(x+2+st*2,-4)],r+2)
    p.poly([(-10,sh+5),(-5,sh),(5,sh+1),(10,sh+6),(8,-30),
            (3,-26),(-6,-27),(-10,-32)],40)
    # Segmented cuirass follows the three-quarter torso instead of a flat square.
    p.poly([(-9,sh+5),(-4,sh+2),(3,sh+3),(7,sh+7),(6,sh+19),
            (0,sh+23),(-7,sh+19)],r)
    p.poly([(-7,sh+5),(-4,sh+3),(0,sh+5),(0,sh+18),(-5,sh+17)],r+2,None)
    p.line([(-6,sh+5),(-3,sh+4),(1,sh+5)],r+4)
    p.line([(2,sh+7),(4,sh+8),(4,sh+16)],r+1)
    p.line([(-5,-29),(5,-29)],41,3)
    for x in (-4,1,6):p.plate(x,-27,2,5,r,False)
    if shooter:
        p.plate(9,-20,4,10,40)
        p.line([(7,-28),(11,-28)],r+2)
        p.line([(10,-24),(11,-24)],SIGNAL+2)
    for near in (False,True):
        x=-10 if near else 10
        if p.side:x=-5 if near else 6
        ex=-9 if near else 9
        ey=-36+s if near else -32-s
        if shooter and not near and not p.back:ex,ey=5,-35+s
        p.line([(x,sh+9),(x+1,sh+20),(ex,ey)],40,6)
        p.plate(x,sh+13,4,10,r,near)
        p.line([(x,sh+16),(ex,ey-3)],r+2 if near else r+1,3)
        p.plate(ex,ey+3,3,5,40)
    p.line([(-6,sh+1),(4,sh+2)],40,4)
    helmet(p,-3 if not p.side else -5,sh-9,r,stage)
    if p.back:
        p.plate(1,sh+27,7,24,40)
        p.plate(0,sh+16,5,11,r)
        for y in (sh+19,sh+22):p.line([(-3,y),(4,y)],42)
        p.line([(6,sh+5),(8,sh+13),(7,-30)],SIGNAL+1)
    else:
        # A small unit stripe; no heraldic or fantasy decorations.
        p.line([(4,sh+10),(6,sh+10)],VELVET+3 if not shooter else SIGNAL+3,2)
    if not shooter and stage==2:
        # Deep curved boarding shield with a clipped viewing slot and bevel.
        x=-10 if not p.side else -8
        w=7 if not p.side else 5
        p.poly([(x-w,-44),(x+3,-46),(x+w,-41),(x+w,-18),(x+1,-12),
                (x-w,-16)],40)
        p.poly([(x-w+1,-42),(x+2,-44),(x+w-1,-40),(x+w-1,-20),
                (x+1,-15),(x-w+2,-18)],r+1,None)
        p.line([(x-w+2,-41),(x+1,-42),(x+w-2,-39)],r+3)
        p.line([(x-w+3,-36),(x+2,-36)],40,3)
        if not p.back:p.line([(x-w+3,-36),(x+1,-36)],SIGNAL+3)
        p.line([(x+1,-32),(x+1,-20)],r)
        p.line([(x-3,-22),(x-1,-20),(x+2,-23)],VELVET+3)
        if p.back:
            p.poly([(x-w+2,-41),(x+2,-43),(x+w-2,-39),(x+w-2,-20),
                    (x+1,-16),(x-w+3,-19)],41,None)
            p.line([(x-3,-34),(x+2,-33)],40,3)
            p.line([(x-3,-25),(x+2,-24)],40,3)
            p.line([(x-2,-34),(x-2,-25)],43,2)
    else:
        # Distinct silhouettes: compact blaster, twin-rail gun, long suppressed rifle.
        y=-35+s
        end=-20 if shooter and stage>0 else -18 if shooter else -16
        if p.back:
            p.line([(-10,y-2),(end,y-3)],40,4)
            p.line([(-11,y-3),(end,y-4)],43)
        else:
            p.poly([(9,y-6),(9,y),(4,y-2),(-6,y-2),(-7,y+4),(-10,y+4),
                    (-10,y-1),(-14,y-2),(-14,y-7),(3,y-7)],40)
            p.line([(-13,y-6),(3,y-6)],r+2)
            p.line([(-14,y-4),(end,y-4)],42,3)
            p.line([(end,y-5),(end,y-3)],40)
            p.line([(-10,y),(-8,y+1)],43,2)
            p.line([(3,y-1),(5,y)],43,2)
            if shooter and stage==1:
                p.line([(-18,y-7),(-6,y-7)],SIGNAL+2)
                p.line([(-18,y-2),(-12,y-2)],SIGNAL+2)
                p.plate(3,y-7,3,6,40)
                p.line([(1,y-11),(3,y-11)],SIGNAL+3)
            elif shooter and stage==2:
                p.line([(-6,y-10),(2,y-10)],40,3)
                p.line([(-6,y-11),(-3,y-11)],SIGNAL+3)
                p.line([(end,y-5),(end+3,y-5)],43,2)
            else:p.line([(-13,y-5),(-9,y-5)],SIGNAL+2)
    return p.finish()


def machine(facing,phase,stage):
    p=figure(facing,phase,stage==2)
    s=p.step
    r=[OCHRE,BLUE,CERAMIC][stage]
    sh=[-48,-63,-60][stage]
    # Robot limbs have piston gaps, articulated ankles and broad grounded feet.
    legs=[(-7,s),(6,-s)] if stage<2 else [(-13,-s),(11,s),(-7,s),(7,-s)]
    for i,(x,st) in enumerate(legs):
        if p.side:x=round(x*.6)+(2 if i%2 else -2)
        knee=x+(-3 if x<0 else 3)
        foot=knee+st*2
        p.line([(x,-30),(knee,-18),(foot,-7)],40,6)
        p.line([(x-1,-28),(knee-1,-19)],r+2,2)
        p.plate(knee,-15,4,8,r)
        p.line([(knee,-13),(foot,-7)],43,2)
        p.poly([(foot-4,-7),(foot+3,-7),(foot+5,-3),(foot+4,-1),
                (foot-6,-1),(foot-7,-3)],40)
        p.line([(foot-5,-3),(foot+2,-3)],r+2)
    p.plate(0,-27,8 if stage==0 else 11,12,40)
    if stage==0:
        # Utility frame: narrow barrel, exposed spine, one clamp and one tool wand.
        p.plate(-1,-34,8,20,r)
        p.line([(-5,-51),(0,-53),(4,-50)],r+3)
        p.line([(-3,-46),(2,-46)],40,2)
        p.line([(-3,-46),(-1,-46)],SIGNAL+3)
        for x in (-11,10):
            p.line([(x//2,-46),(x,-42),(x,-27-s)],40,3)
            p.line([(x,-40),(x,-30-s)],43)
        p.line([(-11,-27-s),(-15,-24-s),(-14,-19-s)],r+1,2)
        p.line([(-11,-27-s),(-8,-23-s),(-10,-19-s)],r+2,2)
        p.line([(10,-27+s),(13,-22+s),(13,-17+s)],40,3)
        p.line([(13,-18+s),(13,-15+s)],SIGNAL+3)
        p.line([(0,sh-3),(0,sh-8)],43,3)
        p.plate(-2,sh-6,7,10,r)
        if not p.back:
            p.line([(-7,sh-12),(0,sh-12)],40,3)
            p.line([(-6,sh-12),(-3,sh-12)],SIGNAL+3)
        p.line([(5,sh-12),(8,sh-16),(8,sh-21)],40)
    else:
        # Broad angled chassis with a narrow sensor head inset above the breast.
        p.poly([(-13,sh+6),(-8,sh),(7,sh+1),(13,sh+7),(11,-34),
                (4,-29),(-8,-31),(-13,-38)],40)
        p.poly([(-11,sh+6),(-7,sh+2),(3,sh+3),(8,sh+9),(6,sh+22),
                (-4,sh+25),(-10,sh+20)],r)
        p.poly([(-9,sh+7),(-6,sh+4),(0,sh+5),(1,sh+16),(-7,sh+18)],r+2,None)
        p.line([(-7,sh+5),(-4,sh+4),(0,sh+5)],r+4)
        p.line([(-6,sh+22),(3,sh+21)],r+1)
        p.poly([(-6,-39),(4,-40),(7,-36),(3,-33),(-5,-34)],r+1,None)
        p.line([(-4,-36),(3,-36)],40)
        if p.side:
            p.plate(4,sh+26,7,24,40)
            p.line([(3,sh+6),(7,sh+7),(8,sh+22)],r+2,2)
        if stage==1:
            for x in ((-8,7) if p.side else (-14,13)):
                p.plate(x,sh+15,6,15,r)
                p.line([(x,sh+15),(x,-31)],40,6)
                p.line([(x-1,sh+17),(x-1,-34)],43,2)
            # Integrated cannon arm and visible free pincer.
            arm=-8 if p.side else -14
            p.plate(arm,-24+s,5,16,40)
            p.line([(arm-3,-35+s),(arm-4,-19+s)],43,2)
            p.line([(arm-4,-20+s),(arm,-20+s)],SIGNAL+2)
            p.line([(13,-31),(10,-26),(11,-22)],r+2,2)
            p.line([(13,-31),(16,-26),(15,-22)],r+1,2)
        else:
            # Siege platform: two low outrigger cannons, no giant human arms.
            for x in (-15,14):
                p.plate(x,sh+18,5,16,r)
                p.line([(x,sh+18),(x-10,sh+25)],40,5)
                p.line([(x-1,sh+18),(x-10,sh+24)],43,2)
                p.line([(x-11,sh+23),(x-10,sh+26)],40,2)
            p.plate(8,sh+3,5,13,40)
            for yy in (sh-7,sh-3):p.line([(6,yy),(10,yy)],VELVET+3)
        p.line([(-3,sh+1),(-3,sh-4)],40,4)
        p.plate(-3,sh-2,5,9,r)
        if not p.back:
            p.line([(-7,sh-7),(-1,sh-7)],40,3)
            p.line([(-6,sh-7),(-4,sh-7)],SIGNAL+3)
        if p.back:
            p.plate(1,sh+26,8,22,40)
            for yy in (sh+9,sh+13,sh+17):p.line([(-4,yy),(6,yy)],42,2)
            p.line([(8,sh+5),(10,sh+10),(10,sh+21)],r+2)
        else:
            p.line([(4,sh+12),(7,sh+12)],VELVET+3,2)
    if p.back and stage==0:
        p.plate(0,-34,6,17,40)
        for y in (-46,-42,-38):p.line([(-3,y),(3,y)],42)
    return p.finish()


def drone(facing,phase,stage):
    p=figure(facing,phase)
    p.bob=[0,-1,1][phase]
    p.base=78
    r=CERAMIC
    if stage==0:
        # Tiny orbital picket: ball sensor, two radial thruster pods, no rotors.
        p.poly([(-6,-20),(-2,-24),(5,-23),(9,-18),(8,-11),(3,-7),
                (-4,-9),(-8,-14)],40)
        p.poly([(-5,-19),(-1,-22),(4,-21),(6,-17),(3,-13),(-4,-14)],r+2,None)
        p.line([(-3,-20),(0,-22),(3,-21)],r+4)
        for x in (-12,12):
            p.line([(x//2,-14),(x,-11)],40,2)
            p.plate(x,-8,3,9,BLUE)
            p.line([(x-1,-7),(x,-5 if phase==1 else -4)],SIGNAL+2,2)
        if not p.back:
            p.plate(-3,-10,4,7,40)
            p.line([(-6,-14),(-2,-14)],SIGNAL+3,2)
        else:p.line([(-2,-13),(4,-13)],41,2)
        p.line([(3,-23),(5,-29),(7,-30)],40)
    elif stage==1:
        # Swept cutting drone: two armored crescent vanes and twin ion nozzles.
        for side in (-1,1):
            x=side*12
            p.poly([(side*4,-23),(x,-29),(side*19,-25),(side*20,-13),
                    (side*16,-5),(side*12,-3),(side*14,-13),(side*10,-20),
                    (side*5,-17)],40)
            p.line([(side*6,-23),(x,-27),(side*17,-24),(side*18,-15)],r+2,2)
            p.line([(side*15,-11),(side*13,-6)],SIGNAL+3)
            p.line([(side*6,-20),(side*8,-11)],BLUE+2,3)
            p.line([(side*8,-10),(side*8,-7 if phase==1 else -6)],SIGNAL+2,2)
        p.poly([(-4,-27),(2,-29),(6,-22),(4,-10),(0,-5),(-5,-10),(-7,-21)],BLUE)
        p.line([(-3,-25),(0,-27),(3,-22)],BLUE+3)
        if not p.back:p.line([(-4,-19),(1,-20)],SIGNAL+3,2)
        else:p.line([(-3,-18),(2,-18)],40,3)
        p.line([(-2,-10),(-5,-3)],40,3)
        p.line([(-5,-4),(-4,-3)],r+3)
    else:
        # Open truss tetrahedron; transparent gaps are real, with a suspended core.
        vertices=[(0,-41),(-19,-18),(16,-24),(3,-3)]
        for a,b in [(0,1),(0,2),(1,2),(1,3),(2,3),(0,3)]:
            p.line([vertices[a],vertices[b]],40,3)
            p.line([(vertices[a][0],vertices[a][1]-1),(vertices[b][0],vertices[b][1]-1)],r+2)
        for x,y in vertices:
            p.plate(x,y+3,3,7,BLUE)
            p.line([(x-1,y-1),(x,y-1)],SIGNAL+3)
        p.poly([(-4,-28),(2,-31),(8,-26),(7,-18),(1,-14),(-5,-18)],40)
        p.poly([(-3,-26),(1,-29),(5,-26),(2,-21),(-3,-20)],r+2,None)
        p.line([(-2,-26),(1,-28),(3,-26)],r+4)
        if not p.back:p.line([(-3,-21),(2,-22)],SIGNAL+3,2)
        else:p.line([(-2,-21),(3,-21)],41,2)
        p.line([(3,-1),(3,1 if phase==1 else 3)],SIGNAL+2,2)
    if p.side:
        p.line([(-7,-17),(-11,-15)],40,3)
        if not p.back:p.line([(-11,-16),(-11,-14)],SIGNAL+3)
    return p.finish()


def painter(cid):
    family,stage=divmod(list(BATCH6).index(cid),3)
    if family<2:return lambda f,p:trooper(f,p,stage,family==1)
    return lambda f,p:(machine if family==2 else drone)(f,p,stage)


def register():
    pack=json.loads((ART/'pack.json').read_text())
    creatures={c['id']:c for c in pack['creatures']}
    sheets={s['id']:s for s in pack['sheets']}
    for cid,(name,size,w,h) in BATCH6.items():
        c={'id':cid,'match':[name],'size':size,'w':w,'h':h,'frames':3,
           'variants':[{'sheet':cid+'-walk','x':0,'y':0}]}
        if cid in list(BATCH6)[9:]:c['fly']=c['variants'].copy()
        entry={'id':cid+'-walk','png':f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',
               'width':w*144,'height':h*192}
        if cid in creatures:assert creatures[cid]==c,cid
        else:
            assert find(pack,name) is None,name
            pack['creatures'].append(c)
        if entry['id'] in sheets:assert sheets[entry['id']]==entry,cid
        else:pack['sheets'].append(entry)
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    text=(ART/'CREDITS.md').read_text()
    for cid in BATCH6:
        if f'`{cid}-walk.png`' not in text:text+=f'- `{cid}-walk.png` — generated by script; native grid drawing, indexed palette.\n'
    (ART/'CREDITS.md').write_text(text)
    baseline=json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack,baseline,JOB)
    path=JOB/'MISSING.md'
    text=path.read_text().replace('this job’s starting coverage','batch 1’s starting coverage')
    text+='\n## Batch 6 selection and remaining work\n\n'
    text+='Space opera started with 83 unmatched names, not explicit fantasy aliases. '
    text+='The source has no encounter-frequency weights: ordinary combat roles available from level 1 drove selection. '
    text+='Shieldbearer, shooter, warder and drone now have all three forms (12 new sheets); 71 names remain missing. '
    text+='Modern day is the next setting candidate. Space-opera follow-ups: sellsword, cutpurse, field-medic, adept. '
    text+='Cyberpunk keeps its 12 matches and 45 missing names; six unhelmeted people now have small shaded noses, visible eyes and varied skin/hair.\n\n'
    text+='| Family | Name | Art |\n| --- | --- | --- |\n'
    for family in families():
        for name in family['names'].get('space_opera',[]):text+=f"| {family['id']} | {name} | {find(pack,name) or 'Missing'} |\n"
    path.write_text(text)


def review():
    ids=FIXES+list(BATCH6)
    credits=[]
    # Same pixel scale for all figures, including the 96x144 siege walker.
    contact=Image.new('RGB',(4*400,5*416+608),'#45484a')
    d=ImageDraw.Draw(contact)
    for row in range(6):
        row_y=row*416+(192 if row>4 else 0)
        row_h=144 if row==4 else 96
        for col,cid in enumerate(ids[row*3:row*3+3]+['gnoll']):
            im=Image.open(ART/(cid+'-walk.png')).convert('RGBA');w,h=im.width//3,im.height//4
            stand=im.crop((w,0,w*2,h)).resize((w*4,h*4),Image.Resampling.NEAREST)
            contact.paste(stand,(col*400+(400-w*4)//2,row_y+(row_h-h)*4),stand)
            d.text((col*400+8,row_y+row_h*4+10),cid,fill='#eee8d2')
    contact.save(JOB/'contact-sheet-x4.png')
    credits.append('- `contact-sheet-x4.png` — generated by script; nearest-neighbour x4, with gnoll reference.')
    gnoll=Image.open(ART/'gnoll-walk.png').convert('RGBA').crop((48,0,96,96))
    for cid in ids:
        im=Image.open(ART/(cid+'-walk.png')).convert('RGBA');w,h=im.width//3,im.height//4
        plate=Image.new('RGBA',(w*3+48,4*(h+4)),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*h,w*3,(row+1)*h)),(0,row*(h+4)+4))
            plate.alpha_composite(gnoll,(w*3,row*(h+4)+h-96+4))
        plate=plate.resize((plate.width*8,plate.height*8),Image.Resampling.NEAREST).convert('RGB')
        d=ImageDraw.Draw(plate)
        for row,label in enumerate(['down','left','right','up']):
            d.text((8,row*(h+4)*8+6),f'{cid} / {label} / step - stand - step / x8 | gnoll',fill='#eee8d2')
        name=f'{cid}-all-frames-x8.png';plate.save(JOB/name)
        credits.append(f'- `{name}` — generated by script; twelve frames at nearest-neighbour x8, with gnoll reference.')
    (JOB/'CREDITS.md').write_text('# Batch 6 review images\n\nGnoll reference retains its existing provenance.\n\n'+'\n'.join(credits)+'\n')


def main():
    JOB.mkdir(parents=True,exist_ok=True)
    for cid in FIXES:core.sheet(cid+'-walk',core.batch5_painter(cid))
    for cid,(_,_,w,h) in BATCH6.items():core.sheet(cid+'-walk',painter(cid),(w*48,h*48))
    register();review()
    print('Wrote six face repairs, twelve space-opera sheets and review plates:',JOB)


if __name__=='__main__':main()
