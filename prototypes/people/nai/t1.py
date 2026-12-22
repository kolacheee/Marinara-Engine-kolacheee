from nai import *;from PIL import Image
D='/home/user/ow/fig/art-drop/figures/r36-stand/codex38o/'
print(anlas())
im=Image.open(D+'o9-stand.png').convert('RGB').resize((1152,768),0)
P="pixel art, sprite sheet, character turnaround, three views, front view, side view, back view, bald mannequin with blank skin face, magenta background, thick black outline, "
for s in (.5,.7): i2i(im,P+"wearing red hooded sweatshirt, hoodie, blue jeans, white sneakers, modern casual clothes",f'a{int(s*100)}.png',s,7)
print(anlas())
