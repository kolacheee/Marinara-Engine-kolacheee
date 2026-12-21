"""Batch 12: missing invented-foe shapes. Integer pixels, no image resampling.
Run with art-tools Python. SPRITE_JOB_DIR changes only review output. No git writes.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw
import draw as core
from inventory import ART
from batch6 import PALETTE, CERAMIC, OCHRE
from batch10 import gait, reference

JOB = Path(os.environ.get('SPRITE_JOB_DIR', core.JOB.parent/'sprites12'))
STEEL, BLUE, SIGNAL, GREEN, INK = 40, core.BLUE, core.SIGNAL, 22, 1
BATCH12 = {
    'hull-popgun': ['Hull Popgun', 'Doorframe Gun'],
    'rail-picket': ['Rail Picket'],
    'lance-battery': ['Lance Battery', 'Citadel Gunwall'],
    'tollgate-turret': ['Tollgate Turret'],
    'glitch-swarm': ['Glitch Swarm', 'Nanite Swarm', 'Microbot Swarm'],
    'bulkhead-swarm': ['Bulkhead Swarm'],
    'chromejaw': ['Chromejaw', 'Cyber Hound'],
    'vent-larva': ['Vent Larva'],
    'snap-pod': ['Snap Pod'],
    'static-ghost': ['Static Ghost', 'Hull Echo', 'Grid Ghost'],
    'nanite-sludge': ['Nanite Sludge', 'Grey Bloom'],
    'lobby-bulkbot': ['Lobby Bulkbot', 'Security Robot'],
}
REFERENCES = ['service-frame', 'cutter-drone', 'mire-gel', 'gnoll']


def figure(facing, phase):
    p = core.Figure(0, facing, phase)
    p.im.putpalette(PALETTE)
    return p


def strut(p, x, y, st, ramp=STEEL):
    """A short articulated outrigger with an alternating planted foot."""
    foot = x + st*3
    fy = -3-p.bob-(3 if p.phase == 1 and x < 0 else 0)
    p.line([(x//2,y),(x,y+7),(foot,fy-2)],INK,5)
    p.line([(x//2,y),(x,y+7),(foot,fy-2)],ramp+1,3)
    p.line([(x,y+7),(foot,fy-2)],ramp+3)
    p.poly([(foot-4,fy-3),(foot+3,fy-3),(foot+4,fy),(foot-4,fy)],ramp)
    p.line([(foot-2,fy-1),(foot+2,fy-1)],ramp+2)


def gun(p, x, y, length, ramp):
    if p.side:
        p.poly([(x,y-4),(x-length,y-4),(x-length-2,y-2),(x-length-2,y+2),(x,y+2)],STEEL)
        p.line([(x-1,y-3),(x-length,y-3)],ramp+3)
        p.line([(x-length-1,y-1),(x-length-1,y+1)],INK,2)
    elif p.back:
        p.plate(x,y-7,3,length,ramp)
        p.line([(x-1,y-length-6),(x+1,y-length-6)],ramp+3)
    else:
        p.plate(x,y+length//2,4,length//2+5,ramp)
        p.poly([(x-3,y+length//2-4),(x+3,y+length//2-4),(x+3,y+length//2),(x-3,y+length//2)],INK,None)
        p.line([(x-1,y+length//2-3),(x+1,y+length//2-3)],STEEL+2)


def turret(facing, phase, kind):
    p=figure(facing,phase);s=p.step
    # Four shapes: low pop-up dome, tall rail fork, twin missile pod, tracked sentry.
    if kind == 3:
        for x in (-12,12):
            p.plate(x,-2,7,16,STEEL)
            for yy in (-13,-9,-5):p.line([(x-5,yy),(x+4,yy)],STEEL+1)
            for xx in (-3,2):p.line([(x+xx+s,-12),(x+xx+s,-4)],STEEL+3)
        p.plate(0,-16,11,11,OCHRE)
    else:
        for x in (-13,13):strut(p,x,-19,s*(1 if x<0 else -1))
        p.plate(0,-13,7,14,STEEL)
    r=[CERAMIC,BLUE,OCHRE,STEEL][kind]
    y=[-23,-38,-39,-30][kind]
    if kind==0:
        p.poly([(-14,y+2),(-13,y-8),(-7,y-14),(6,y-14),(13,y-8),(14,y+2),(9,y+7),(-9,y+7)],r)
        p.poly([(-11,y-8),(-6,y-12),(5,y-12),(9,y-7),(-9,y-5)],r+2,None)
        p.line([(-9,y-8),(-5,y-11),(3,y-11)],r+4)
        if p.back:
            for yy in (y-5,y-1,y+3):p.line([(-7,yy),(6,yy)],STEEL+1)
        else:gun(p,-4 if p.side else 0,y,12,r)
    elif kind==1:
        p.line([(-4,-16),(-4,y),(5,y),(5,-16)],STEEL+2,3)
        p.plate(1,y+5,8,13,r)
        if p.side:
            for yy in (y-7,y+3):gun(p,2,yy,19,r)
            p.line([(-15,y-5),(-15,y+3)],SIGNAL+2)
        else:
            for xx in (-6,6):gun(p,xx,y,21,r)
        p.line([(8,y-8),(8,y-17)],STEEL+3)
        if not p.back:p.line([(7,y-15),(9,y-15)],SIGNAL+3)
    elif kind==2:
        p.plate(0,-20,10,20,STEEL)
        if p.side:
            p.plate(4,y+5,13,23,STEEL)
            p.plate(-2,y+10,14,23,r)
            p.line([(-12,y-8),(8,y-8)],r+3)
            for yy in (y-4,y+4):
                p.line([(-18,yy),(4,yy)],STEEL,5)
                p.line([(-16,yy-1),(2,yy-1)],r+3)
                p.line([(-18,yy-1),(-18,yy+1)],INK,2)
            p.line([(8,y-3),(8,y+7)],r+1,2)
            p.line([(-8,y-18),(-3,y-18)],SIGNAL+3,2)
            return p.finish()
        for x in (-12,12):
            p.plate(x,y+8,8,22,r)
            if not p.back:
                for yy in (y-7,y+1):
                    for xx in (-3,3):
                        p.poly([(x+xx-2,yy-2),(x+xx+1,yy-2),(x+xx+2,yy),(x+xx,yy+2),(x+xx-2,yy+1)],INK,None)
                        p.line([(x+xx-1,yy-1),(x+xx,yy-1)],core.FIRE)
            else:
                for yy in (y-8,y-4,y):p.line([(x-4,yy),(x+4,yy)],STEEL+1,2)
        p.plate(0,y-12,4,9,BLUE)
        if not p.back:p.line([(-2,y-17),(2,y-17)],SIGNAL+3,2)
    else:
        p.plate(0,y+4,12,20,r)
        p.plate(9,y+1,5,15,OCHRE)
        gun(p,-5 if p.side else -4,y,16,r)
        if p.back:
            for yy in (y-9,y-5):p.line([(-6,yy),(5,yy)],STEEL+1)
        else:p.line([(3,y-10),(7,y-10)],SIGNAL+3,2)
    return p.finish()


def swarm(facing,phase,metal):
    p=figure(facing,phase);s=p.step
    # Five separate, outlined bodies and clear negative space, never noise pixels.
    centers=[(-12,-27),(10,-30),(0,-16),(-13,-4),(13,-6)]
    for i,(x,y) in enumerate(centers):
        st=s*(1 if i%2 else -1);x+=st
        r=STEEL if metal else OCHRE
        for sign in (-1,1):
            p.line([(x+sign*3,y-1),(x+sign*6,y-3+st),(x+sign*7,y+1+st)],r+2)
            p.line([(x+sign*3,y+2),(x+sign*5,y+5-st),(x+sign*7,y+5-st)],r+1)
        p.poly([(x-4,y-4),(x,y-6),(x+4,y-3),(x+4,y+2),(x,y+5),(x-4,y+2)],r)
        p.line([(x-2,y-3),(x,y-4),(x+2,y-2)],r+3)
        if metal:
            p.line([(x,y-2),(x,y+2)],r+2)
            if not p.back:p.line([(x-2 if not p.side else x-4,y+1),(x if not p.side else x-3,y+1)],SIGNAL+3)
        else:
            p.line([(x,y-3),(x,y+2)],r+1)
            if not p.back:
                hx=x-3 if p.side else x;hy=y+2
                p.poly([(hx-3,hy),(hx+2,hy),(hx+2,hy+3),(hx-2,hy+4)],core.COAL)
                p.line([(hx-2,hy+3),(hx-3,hy+5)],CERAMIC+3)
                p.line([(hx+1,hy+3),(hx+2,hy+5)],CERAMIC+3)
    return p.finish()


def hound(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    if p.side:
        p.line([(12,-28),(18,-36),(19,-43)],r+2,2)
        for i,(x,near) in enumerate([(-8,False),(10,False),(-10,True),(8,True)]):
            st=s*(1 if i in (0,3) else -1);fx=x+st*4;fy=-3-p.bob-(4 if phase==1 and near else 0)
            p.line([(x,-26),(x+st*2,-15),(fx,fy)],r,5)
            p.line([(x,-24),(x+st*2,-15),(fx,fy-2)],r+(3 if near else 1),2)
            p.line([(fx-4,fy),(fx+2,fy)],r+2,3)
        p.poly([(-13,-35),(-6,-41),(10,-38),(15,-29),(10,-19),(-9,-22)],BLUE)
        p.poly([(-9,-34),(-5,-38),(8,-35),(9,-25),(-7,-27)],BLUE+2,None)
        p.line([(-7,-36),(7,-34)],CERAMIC+2)
        hx,hy=-12,-34
    else:
        for i,(x,y) in enumerate([(-10,-6),(9,-8),(-7,-2),(6,-2)]):
            st=s*(1 if i%2 else -1);fx=x+st;fy=y-p.bob+st*2
            p.line([(x,-29),(fx,-14),(fx,fy)],r,5)
            p.line([(x-1,-25),(fx-1,fy-2)],r+2,2)
            p.line([(fx-3,fy),(fx+2,fy)],r+3,2)
        p.poly([(-10,-43),(-6,-46),(7,-45),(11,-39),(12,-28),(7,-18),(-6,-18),(-11,-28)],BLUE)
        p.poly([(-8,-39),(-4,-42),(5,-41),(7,-34),(4,-25),(-4,-25),(-8,-32)],BLUE+2,None)
        p.line([(-6,-39),(4,-39)],CERAMIC+2,2)
        p.line([(-7,-31),(5,-31)],STEEL+1)
        for xx in (-8,7):p.plate(xx,-15,3,10,STEEL)
        hx,hy=0,-43
        if p.back:p.line([(0,-22),(4,-14),(3,-6)],r+2,3)
    # Ears are seated on the head; jaw projects forward in profile.
    p.poly([(hx-6,hy+3),(hx-7,hy-5),(hx-3,hy-9),(hx+4,hy-8),(hx+7,hy-3),(hx+5,hy+5)],CERAMIC)
    for xx in (-4,4):p.poly([(hx+xx-2,hy-6),(hx+xx-2,hy-14),(hx+xx+2,hy-8)],STEEL)
    p.line([(hx-3,hy-7),(hx+2,hy-7)],CERAMIC+3)
    if not p.back:
        x=hx-2 if p.side else hx
        p.poly([(x-6,hy+1),(x+5,hy+1),(x+4,hy+8),(x-5,hy+8),(x-8,hy+5)],STEEL)
        p.line([(x-5,hy+5),(x+3,hy+5)],CERAMIC+3,2)
        p.line([(x-6,hy+2),(x-3,hy+2)],INK,2)
        p.line([(hx-5,hy-2),(hx-2,hy-2)],SIGNAL+3,2)
        if not p.side:p.line([(hx+2,hy-2),(hx+4,hy-2)],SIGNAL+3,2)
    else:p.line([(hx-4,hy),(hx+4,hy)],STEEL+1)
    return p.finish()


def larva(facing,phase):
    p=figure(facing,phase);s=p.step
    if p.side:p.sx=.84
    centers=[(12,-10),(7,-15),(0,-20),(-7,-25)] if p.side else [(0,-31),(0,-24),(0,-16),(0,-9)]
    if p.back:centers=list(reversed(centers))
    for i,(x,y) in enumerate(centers):
        st=s*(1 if i%2 else -1)
        for sign in (-1,1):
            p.line([(x+sign*5,y),(x+sign*10+st,y+5),(x+sign*12+st,y+3)],core.BARK2,2)
        p.plate(x,y+4,7,14,OCHRE)
        p.line([(x-4,y-6),(x+3,y-6)],OCHRE+3)
        p.line([(x-4,y+1),(x+4,y+1)],OCHRE+1)
    x,y=centers[-1]
    if p.back:
        p.plate(x,y,6,11,OCHRE)
    else:
        if p.side:x-=5;y-=2
        p.poly([(x-6,y-6),(x+4,y-6),(x+7,y),(x+4,y+5),(x-5,y+5),(x-8,y)],core.COAL)
        for sign in (-1,1):
            p.poly([(x+sign*4,y+2),(x+sign*8,y+5),(x+sign*4,y+10),(x+sign*5,y+5)],CERAMIC+2)
            p.line([(x+sign*3,y-2),(x+sign*4,y-2)],core.GOLD)
    return p.finish()


def plant(facing,phase):
    p=figure(facing,phase);s=p.step
    for sign in (-1,1):
        p.line([(0,-22),(sign*(9+s),-9),(sign*(17+s),-3)],GREEN+1,4)
        p.poly([(sign*3,-17),(sign*18,-29),(sign*16,-15),(sign*7,-11)],GREEN)
        p.line([(sign*6,-15),(sign*14,-23)],GREEN+3)
    p.line([(0,-6),(-2,-28),(2,-39)],GREEN,7)
    p.line([(-1,-9),(-3,-26),(0,-38)],GREEN+3,2)
    if p.side:
        p.poly([(-19,-48),(-11,-56),(1,-60),(10,-55),(14,-45),(9,-34),(-5,-31),(-17,-35)],core.RUST)
        p.poly([(-16,-48),(-9,-54),(0,-57),(7,-52),(9,-45),(3,-40),(-12,-40)],core.EMBER,None)
        p.poly([(-18,-46),(3,-48),(-1,-41),(0,-34),(-16,-36)],INK,None)
        for x,y in [(-14,-46),(-8,-47),(-2,-47)]:p.poly([(x,y),(x+2,y),(x+1,y+5)],CERAMIC+3,None)
        for x in (-12,-5):p.poly([(x,-36),(x+2,-36),(x+1,-40)],CERAMIC+2,None)
        p.poly([(5,-56),(11,-51),(13,-43),(8,-35),(5,-38),(9,-45)],GREEN)
        p.line([(8,-53),(11,-45),(7,-37)],GREEN+2)
        return p.finish()
    p.poly([(-14,-43),(-10,-55),(0,-61),(11,-56),(16,-46),(10,-33),(-6,-31)],core.RUST)
    p.poly([(-12,-44),(-9,-53),(0,-58),(9,-54),(12,-46),(7,-37),(-6,-35)],core.EMBER,None)
    if p.back:
        for x in (-7,0,7):p.line([(0,-57),(x,-45),(0,-34)],GREEN+1,3)
        p.line([(-3,-55),(-6,-47)],GREEN+3)
    else:
        p.poly([(-12,-43),(-6,-47),(6,-46),(13,-42),(8,-36),(-5,-35)],INK,None)
        for x in (-8,-2,5,10):p.poly([(x,-44),(x+2,-44),(x+1,-39)],CERAMIC+3,None)
        for x in (-5,2,7):p.poly([(x,-36),(x+2,-37),(x+1,-41)],CERAMIC+2,None)
    return p.finish()


def ghost(facing,phase):
    p=figure(facing,phase);s=p.step;r=34
    p.poly([(-6,-53),(-12,-42),(-10,-25),(-16+s,-17),(-7,-16),(-9-s,-6),
            (0,-11),(4+s,-3),(10,-14),(8,-28),(14,-37),(8,-49)],r)
    p.poly([(-4,-51),(-8,-39),(-5,-26),(-9+s,-19),(-2,-20),(0,-10),(4,-19),(3,-37),(6,-47)],r+2,None)
    p.line([(-3,-48),(-5,-38),(-3,-30)],r+4,2)
    for sign in (-1,1):
        x=sign*10
        p.line([(sign*7,-42),(x,-32),(sign*(17+s),-30)],r+1,4)
        p.line([(x,-32),(sign*(17+s),-30)],r+3,2)
        p.line([(sign*(17+s),-30),(sign*18,-25)],r+3)
    p.poly([(-6,-63),(2,-66),(8,-59),(7,-49),(2,-44),(-6,-48),(-9,-56)],r)
    p.poly([(-4,-61),(1,-63),(5,-59),(4,-50),(-3,-48),(-6,-54)],r+3,None)
    if not p.back:
        x=-3 if p.side else 0
        p.line([(x-4,-56),(x-1,-56)],r,2)
        if not p.side:p.line([(2,-56),(5,-56)],r,2)
        p.line([(x,-52),(x,-49)],r)
    else:p.line([(-4,-58),(-2,-51),(2,-49)],r+2,2)
    return p.finish()


def sludge(facing,phase):
    p=figure(facing,phase);s=p.step;r=STEEL
    p.poly([(-19-s,-4),(-20,-8),(-13,-13),(-12,-24),(-6,-31),(2,-34),(10,-29),
            (12,-17),(18+s,-12),(20+s,-6),(14,-2),(7,-4),(0,-1),(-8,-4)],r)
    p.poly([(-16,-7),(-11,-15),(-10,-24),(-5,-29),(2,-31),(8,-27),(8,-17),(14,-10),(8,-6),(0,-5),(-6,-7)],r+1,None)
    p.poly([(-10,-20),(-8,-25),(-3,-28),(1,-28),(2,-23),(-2,-19)],r+3,None)
    p.line([(-8,-24),(-4,-27),(0,-27)],r+4)
    p.line([(-17-s,-6),(-12,-5),(-8,-7)],r+3)
    p.line([(7,-5),(13,-4),(17+s,-7)],r+2)
    # Embedded angular chips and a circuit-like seam distinguish this from gray ooze.
    for x,y in [(-6,-13),(5,-20),(10,-9)]:
        p.plate(x,y,2,5,BLUE)
        if not p.back:p.line([(x-1,y-3),(x+1,y-3)],SIGNAL+2)
    if p.back:p.line([(-2,-23),(3,-20),(2,-11)],r+2)
    return p.finish()


def bulkbot(facing,phase):
    p=figure(facing,phase);r=OCHRE
    if p.side:p.sx=.78
    gait(p,STEEL,8,hip=-24)
    for sign in (-1,1):
        st=p.step*sign
        p.line([(sign*13,-46),(sign*17,-30),(sign*17,-18+st)],STEEL,7)
        p.plate(sign*16,-27+st,5,14,r)
        p.plate(sign*17,-16+st,4,9,STEEL)
    p.poly([(-13,-55),(-7,-60),(7,-60),(14,-53),(15,-31),(9,-23),(-9,-23),(-15,-31)],r)
    p.poly([(-11,-52),(-7,-56),(4,-56),(8,-51),(7,-36),(-8,-34)],r+2,None)
    p.line([(-8,-54),(3,-54)],r+4)
    p.plate(-4 if p.side else 0,-54,7,14,STEEL)
    if p.side:
        p.line([(-9,-62),(-5,-62)],SIGNAL+3,2)
        p.plate(8,-31,5,21,STEEL)
        p.line([(6,-48),(10,-48)],STEEL+3)
        p.line([(5,-43),(10,-43)],STEEL+1,2)
        p.line([(-6,-49),(-8,-33),(-5,-28)],r+1,2)
        return p.finish()
    if p.back:
        for y in (-49,-44,-39):p.line([(-7,y),(7,y)],STEEL+1,2)
        p.line([(0,-61),(0,-57)],STEEL+2)
    else:
        p.line([(-5,-62),(4,-62)],SIGNAL+3,2)
        p.plate(0,-34,8,13,STEEL)
        p.line([(-6,-42),(5,-42)],r+3)
        p.line([(-6,-38),(0,-38)],r+3)
    return p.finish()


def painter(cid):
    if cid in list(BATCH12)[:4]:return lambda f,p:turret(f,p,list(BATCH12).index(cid))
    if cid in ('glitch-swarm','bulkhead-swarm'):return lambda f,p:swarm(f,p,cid=='glitch-swarm')
    return {'chromejaw':hound,'vent-larva':larva,'snap-pod':plant,'static-ghost':ghost,
            'nanite-sludge':sludge,'lobby-bulkbot':bulkbot}[cid]


def register():
    pack=json.loads((ART/'pack.json').read_text());credits=(ART/'CREDITS.md').read_text()
    for cid,names in BATCH12.items():
        c=dict(id=cid,match=names,size='medium',w=1,h=2,frames=3,variants=[dict(sheet=cid+'-walk',x=0,y=0)])
        sh=dict(id=cid+'-walk',png=f'/api/game-tile-packs/creatures/builtin/sheet/{cid}-walk.png',width=144,height=384)
        for key,value in [('creatures',c),('sheets',sh)]:
            existing=next((v for v in pack[key] if v['id']==value['id']),None)
            if existing:assert existing==value
            else:pack[key].append(value)
        if f'`{cid}-walk.png`' not in credits:
            credits+=f'- `{cid}-walk.png` — generated by script (`batch12.py`); native indexed pixel art.\n'
    (ART/'pack.json').write_text(json.dumps(pack,separators=(',',':'),ensure_ascii=False)+'\n')
    (ART/'CREDITS.md').write_text(credits)


def review():
    JOB.mkdir(parents=True,exist_ok=True);credits=[]
    contact=Image.new('RGB',(8*56,2*110),'#45484a')
    for i,cid in enumerate(list(BATCH12)+REFERENCES):
        frame=reference(cid);contact.paste(frame,((i%8)*56+4,(i//8)*110),frame)
    for scale in (1,4):
        out=contact.resize((contact.width*scale,contact.height*scale),Image.Resampling.NEAREST)
        d=ImageDraw.Draw(out)
        for i,cid in enumerate(list(BATCH12)+REFERENCES):d.text(((i%8)*56*scale+2,(i//8)*110*scale+96*scale),cid if scale==4 else str(i+1),fill='#eee8d2')
        name=f'contact-sheet-x{scale}.png';out.save(JOB/name);credits.append(name)
    atlas=Image.new('RGB',(4*240,3*404),'#45484a')
    for i,cid in enumerate(BATCH12):
        im=Image.open(ART/f'{cid}-walk.png').convert('RGBA');plate=Image.new('RGBA',(240,400),'#45484a')
        for row in range(4):
            plate.alpha_composite(im.crop((0,row*96,144,(row+1)*96)),(0,row*100+4))
            for col,ref in enumerate(('gnoll',REFERENCES[i%3])):plate.alpha_composite(reference(ref,row),(144+col*48,row*100+4))
        atlas.paste(plate.convert('RGB'),((i%4)*240,(i//4)*404+4))
        for scale in (1,8):
            name=f'{cid}-all-frames-x{scale}.png'
            plate.resize((240*scale,400*scale),Image.Resampling.NEAREST).save(JOB/name);credits.append(name)
    name='native-review.png';atlas.save(JOB/name);credits.append(name)
    (JOB/'CREDITS.md').write_text('# Batch 12 review images\n\nExisting reference art keeps its original provenance.\n\n'+''.join(f'- `{n}` — generated by script (`batch12.py`); nearest-neighbour review image.\n' for n in credits))


def main():
    for cid in BATCH12:core.sheet(cid+'-walk',painter(cid))
    register();review()
    print('Wrote 12 creatures / 12 sheets / 144 frames and review images:',JOB)

if __name__=='__main__':main()
