from nai import *;from PIL import Image,ImageDraw;import numpy as np
D='/home/user/ow/fig/art-drop/figures/r36-stand/codex38o/'
Q=6
def cells(f,n):   # 8px blocks -> 6px, crop 56 art px wide centred cells, rows 24..92
    im=Image.open(f).convert('RGB').resize((192,128),0,box=None)
    return [im.crop((i*48,20,i*48+48,92)) for i in range(n)]
def sheet(rows):
    S=Image.new('RGB',(192,144),(255,0,255))
    for r,cs in enumerate(rows):
        for i,c in enumerate(cs): S.paste(c,(i*48,r*72))
    T=Image.new('RGB',(1152,896),(255,0,255));T.paste(S.resize((192*Q,144*Q),0),(0,16));return T
a=sheet([cells(D+'o9-stand.png',3),cells(D+'o9-walk2-side.png',4)]);print(a.size);a.save('base1.png')
P="pixel art, sprite sheet, bald mannequin with blank skin face, magenta background, thick black outline, top row front view, side view, back view, bottom row four frame side walk cycle, wearing red hooded sweatshirt, hoodie, long sleeves, blue jeans, white sneakers, modern casual clothes, same outfit in every frame"
for s in (.65,.75): i2i(a,P,f'w{int(s*100)}.png',s,7)
print(anlas())
