"""Generate 28 foe sheets and nearest-neighbour reviews beside the party defaults.
Run with art-tools Python; FOE_SPRITE_JOB_DIR overrides the review directory.
"""
import importlib.util
import os
import sys
from pathlib import Path
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('party', Path(__file__).with_name('build-party-sprite-defaults.py'))
a = importlib.util.module_from_spec(spec)
spec.loader.exec_module(a)
OUT = a.ROOT / 'packages/client/public/foe-sprites'
JOB = Path(os.environ.get('FOE_SPRITE_JOB_DIR', (a.ROOT.parents[1] if a.ROOT.parent.name == 'wt' else a.ROOT.parent) / 'codex-jobs/foe-figures'))
KITS = {
 'high_fantasy': ('brigand','cutthroat','mercenary','dark acolyte'),
 'wuxia_xianxia': ('bandit','sect enforcer','assassin','rogue monk'),
 'post_apocalyptic': ('raider','scavenger','cultist','slaver'),
 'modern_day': ('thug','armed guard','biker','suited heavy'),
 'cyberpunk': ('ganger','corp security','street samurai','netrunner'),
 'space_opera': ('pirate','mercenary','security trooper','smuggler'),
 'the_1920s': ('pinstripe gangster','flat-cap hood','crooked cop','bootlegger'),
}


def hood(p,x,y,r):
 p.poly([(x-8,y+11),(x-8,y-3),(x,y-9),(x+7,y-3),(x+9,y+12),(x+4,y+15),(x-5,y+14)],r)
 p.line([(x-6,y-2),(x,y-6),(x+5,y-2)],r+2)
 if not p.back:
  p.poly([(x-4,y+2),(x+3,y+2),(x+4,y+10),(x-3,y+10)],a.SKIN+1)
  p.line([(x-3,y+5),(x+2,y+5)],a.INK)
  p.line([(x-4,y+9),(x+3,y+9)],r+2,3)


def weapon(p,hand,kind):
 x,y=hand
 if kind=='gun':
  p.poly([(x-3,y-3),(x-3,y-8),(x+3,y-8),(x+3,y-5),(x+6,y-5),(x+6,y-2)],a.STEEL)
  p.line([(x-2,y-7),(x+2,y-7)],a.STEEL+3)
 elif kind=='blade':
  p.poly([(x-1,y-4),(x-2,y-20),(x+1,y-25),(x+2,y-4)],a.STEEL+2)
  p.line([(x,y-20),(x,y-6)],a.STEEL+4)
  p.line([(x-4,y-4),(x+4,y-4)],a.LEATHER+2,2)
 elif kind=='club':
  p.line([(x,y+2),(x-3,y-22)],a.INK,5)
  p.line([(x,y+2),(x-3,y-22)],a.LEATHER+1,3)
  p.line([(x-3,y-21),(x-2,y-10)],a.LEATHER+3)
 elif kind=='staff':
  p.line([(x,-3),(x,-68)],a.LEATHER,3)
  p.line([(x,-5),(x,-66)],a.LEATHER+2)


def person(kit,slot,face,phase):
 p=a.outfit_figure(kit,slot,face,phase)
 sh=(-55,-51,-57,-53)[slot]; width=(11,9,12,10)[slot]
 r={
 'high_fantasy':(a.LEATHER,a.NAVY,a.STEEL,a.RED),
 'wuxia_xianxia':(a.RUST,a.RED,a.NAVY,a.ORANGE),
 'post_apocalyptic':(a.RED,a.LEATHER,a.NAVY,a.RUST),
 'modern_day':(a.RED,a.NAVY,a.STEEL,a.NAVY),
 'cyberpunk':(a.RED,a.NAVY,a.core.TECH,a.STEEL),
 'space_opera':(a.RED,a.JADE,a.NAVY,a.LEATHER),
 'the_1920s':(a.NAVY,a.LEATHER,a.NAVY,a.RUST),
 }[kit][slot]
 medieval=kit in ('high_fantasy','wuxia_xianxia')
 robe=(kit=='wuxia_xianxia' and slot in (1,3)) or (kit=='high_fantasy' and slot==3) or (kit=='post_apocalyptic' and slot==2)
 a.legs(p,a.NAVY,spread=6,wraps=kit=='wuxia_xianxia')
 if robe:a.coat_tails(p,sh,width,r,-10)
 a.torso(p,sh,width,r,-25,lapel=kit in ('the_1920s','modern_day') and slot in (0,3))
 if kit=='the_1920s' and slot==0:
  for x in (-7,-3,2,6):p.line([(x,sh+8),(x,-28)],a.NAVY+2)
 if robe:
  p.line([(-7,sh+3),(5,sh+17),(0,-25)],r+3,2)
 a.belt(p,-27,a.RED if medieval else a.LEATHER)
 hands=a.sleeves(p,sh,width,r,bent=slot in (1,3))
 x,y=a.head(p,sh,a.STEEL,'bald' if (slot==0 and kit=='modern_day') or (slot==3 and medieval) else 'crop')
 masked=(kit=='high_fantasy' and slot in (1,3)) or (kit=='wuxia_xianxia' and slot==2) or (kit=='post_apocalyptic' and slot==2) or (kit=='cyberpunk' and slot==3)
 if masked:hood(p,x,y,r)
 if kit=='the_1920s':
  if slot==0:a.hat(p,x,y,'fedora',r)
  if slot in (1,2):a.hat(p,x,y,'cap',r)
  if slot==2:
   p.line([(x-4,y),(x+3,y)],a.LINEN+3,2)
   if not p.back:p.plate(5,sh+14,2,5,a.LINEN)
  if slot==3:
   # Waistcoat, rolled pale sleeves, bottle crate at the far hip.
   a.arm(p,(width,sh+7),(width+2,-37),hands[0],a.LINEN)
   p.poly([(7,-32),(19,-32),(19,-17),(7,-17)],a.LEATHER)
   for bx in (10,15):
    p.line([(bx,-33),(bx,-40)],a.JADE+2,3)
   p.line([(8,-25),(18,-25)],a.LEATHER+3,2)
 elif kit=='modern_day':
  if slot==1:
   a.hat(p,x,y,'cap',r)
   p.plate(0,sh+24,8,19,a.STEEL)
  if slot==2:
   p.line([(x-6,y+1),(x+5,y+1)],a.RED+2,3)
   if not p.back:
    p.line([(-5,sh+4),(0,sh+13),(5,sh+4)],a.STEEL+3,2)
    p.line([(5,-26),(9,-21),(6,-17)],a.STEEL+3)
  if slot==3 and not p.back:p.line([(0,sh+5),(1,sh+17)],a.RED+2,2)
 elif kit in ('cyberpunk','space_opera'):
  if slot in (1,2):
   p.plate(0,sh+24,8,19,a.STEEL if kit=='cyberpunk' else a.NAVY)
   for sx in (-width,width):p.plate(sx,sh+13,4,9,r)
  if kit=='space_opera' and slot==2:a.space_helmet(p,x,y)
  elif kit=='cyberpunk' and slot==0:
   p.poly([(x-2,y+1),(x-2,y-10),(x+2,y-13),(x+3,y+1)],a.core.TECH+2)
  if not p.back:
   p.line([(x-4,y+5),(x+3,y+5)],a.core.SIGNAL+3 if kit=='cyberpunk' else a.RED+2,2)
  if slot==3:a.bag(p,12,-17,a.NAVY)
 elif kit=='post_apocalyptic':
  if slot==0:
   for sx in (-width,width):
    p.plate(sx,sh+13,4,9,a.STEEL)
    p.line([(sx,sh+4),(sx,sh)],a.STEEL+3,2)
  if slot==1:
   a.hat(p,x,y,'cap',r)
   if not p.back:p.line([(x-5,y+6),(x+4,y+6)],a.STEEL+2,3)
   a.bag(p,12,-16)
  if slot==3:
   p.line([(-6,sh+5),(7,-27)],a.STEEL+2,3)
   for yy in range(-42,-28,4):p.line([(1,yy),(5,yy)],a.LINEN+2)
 elif medieval:
  if slot==0 and not p.back:p.line([(x-5,y+10),(x+4,y+10)],a.RED+1,3)
  if slot==2 and kit=='high_fantasy':
   p.plate(0,sh+25,8,21,a.STEEL)
   for sx in (-width,width):p.plate(sx,sh+12,4,8,a.STEEL)
  if slot==1 and kit=='wuxia_xianxia':a.hat(p,x,y,'cap',a.STEEL)
  if slot==3 and kit=='wuxia_xianxia':
   p.line([(-6,sh+6),(-5,sh+15),(0,sh+18),(6,sh+12)],a.LEATHER+3,3)
 kind='blade' if medieval or (kit=='cyberpunk' and slot==2) else 'gun'
 if slot==0 and kit in ('modern_day','post_apocalyptic'):kind='club'
 if slot==3 and medieval:kind='staff'
 weapon(p,hands[1],kind)
 return p.finish()


def main():
 JOB.mkdir(parents=True,exist_ok=True)
 contact=Image.new('RGB',(8*192,7*412),'#45484a')
 credits=[]
 for row,(kit,names) in enumerate(KITS.items()):
  folder=OUT/kit;folder.mkdir(parents=True,exist_ok=True)
  lines=[]
  review=Image.new('RGBA',(8*48,4*96),'#45484a')
  for slot,name in enumerate(names):
   first=person(kit,slot,0,0)
   sheet=Image.new('P',(144,384));sheet.putpalette(first.getpalette())
   for face in range(4):
    for phase in range(3):sheet.paste(person(kit,slot,face,phase),(phase*48,face*96))
   sheet.info['transparency']=0
   sheet.save(folder/f'{slot}.png',transparency=0,optimize=True)
   lines.append(f'- `{slot}.png` ({name}): generated by script `scripts/art/build-foe-sprite-defaults.py`, using party anatomy and palettes.')
   party=Image.open(a.OUT/kit/f'{slot}.png').convert('RGBA')
   foe=sheet.convert('RGBA')
   for col,im in ((slot*2,foe),(slot*2+1,party)):
    pose=im.crop((48,0,96,96)).resize((192,384),Image.Resampling.NEAREST)
    contact.paste(pose,(col*192,row*412),pose)
    ImageDraw.Draw(contact).text((col*192+4,row*412+384),f'{kit}\n{name if col%2==0 else "party "+str(slot)}',fill='#eee8d2')
    for face in range(4):review.alpha_composite(im.crop((48,face*96,96,(face+1)*96)),(col*48,face*96))
   # Every frame at x8, adjacent to its party sheet.
   frames=Image.new('RGBA',(288,384),'#45484a');frames.alpha_composite(foe);frames.alpha_composite(party,(144,0))
   filename=f'{kit}-{slot}-frames-x8.png'
   frames.resize((2304,3072),Image.Resampling.NEAREST).convert('RGB').save(JOB/filename)
   credits.append(f'- `{filename}`: generated by script; foe and party frames at x8.')
  (folder/'CREDITS.md').write_text('\n'.join(lines)+'\n')
  filename=f'{kit}-facings-x8.png'
  review.resize((3072,3072),Image.Resampling.NEAREST).convert('RGB').save(JOB/filename)
  credits.append(f'- `{filename}`: generated by script; foe/party pairs, all facings at x8.')
 contact.save(JOB/'contact-sheet-x4.png')
 credits.append('- `contact-sheet-x4.png`: generated by script; all 28 foes beside party defaults at x4.')
 (JOB/'CREDITS.md').write_text('\n'.join(credits)+'\n')

if __name__=='__main__':main()
