"""Rebuild palette-locked creator bases from the shipped human walk sheets (Pillow only).
No resampling: each source pixel stays in its cell; alpha is made binary.
Run: /home/kolache/art-tools/venv/bin/python scripts/art/build-party-sprite-bases.py
"""
from pathlib import Path
from PIL import Image
import colorsys
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'packages/client/public/party-sprites'
# Four-tone ramps, shared with party-sprite-image.ts. Dark cool shadows, warmer highlights.
RAMPS = {
 'skin': ['#5c362c', '#966044', '#d79a74', '#f6cdb0'],
 'hair': ['#241621', '#4f342c', '#7a5236', '#b08050'],
 'cloth': ['#252c50', '#3f4c7a', '#5f73a8', '#a4b5dc'],
 'leather': ['#221c24', '#46342d', '#745034', '#ad8050'],
 'neutral': ['#171820', '#42434b', '#797976', '#bab6a2'],
}
def rgb(h): return tuple(bytes.fromhex(h[1:]))
OUT.mkdir(exist_ok=True)
for name in ['commoner', 'mage']:
 im = Image.open(ROOT / f'packages/server/src/assets/creature-art/srd-monsters/{name}-walk.png').convert('RGBA')
 pixels = im.load()
 for y in range(im.height):
  for x in range(im.width):
   r,g,b,a = pixels[x,y]
   if a < 128: pixels[x,y] = (0,0,0,0); continue
   h,s,v = colorsys.rgb_to_hsv(r/255,g/255,b/255)
   fy=y%96
   # Semantic regions in these two fixed bases: hair above shoulders; exposed skin orange,
   # clothing blue on the mage and cream/olive on the commoner. Equipment keeps leather/neutral.
   if s > .25 and .035 < h < .105 and r > 195 and g > 115 and b > 75 and 24 <= fy < 66: group='skin'; low,high=.67,.98
   elif (name=='commoner' and fy<34 and s>.2 and r>g>b) or (name=='mage' and 29<=fy<43 and s<.18 and v>.32): group='hair'; low,high=(.13,.55) if name=='commoner' else (.24,.8)
   elif (name=='mage' and .53<h<.76 and s>.25) or (name=='commoner' and .11<h<.23 and s>.15): group='cloth'; low,high=(.14,.55) if name=='mage' else (.17,.85)
   elif s>.25 and h<.15: group='leather'; low,high=.12,.65
   else: group='neutral'; low,high=.08,.75
   shade=max(0,min(3,round((v-low)/(high-low)*3)))
   pixels[x,y]=(*rgb(RAMPS[group][shade]),255)
 im.save(OUT/f'{name}.png',optimize=True)
 # Review artifact only, outside repo.
 im.resize((im.width*8,im.height*8),Image.Resampling.NEAREST).save(f'/tmp/party-{name}-8x.png')
