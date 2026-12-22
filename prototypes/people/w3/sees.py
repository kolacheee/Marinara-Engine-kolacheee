import sys,os
from PIL import Image
N=[n for n in sys.argv[2:] if os.path.exists(f'/home/user/ow/spr/w3/see/{n}.png')]; I=[Image.open(f'/home/user/ow/spr/w3/see/{n}.png') for n in N]
h=max(i.size[1] for i in I); S=Image.new('RGB',(1920,h*((len(I)+1)//2)))
for k,i in enumerate(I): S.paste(i,(k%2*960,k//2*h))
S.save(sys.argv[1]); print(N)
