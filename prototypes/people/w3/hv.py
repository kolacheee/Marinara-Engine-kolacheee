import sys,os; import numpy as np; from PIL import Image,ImageDraw
D='/home/user/ow/spr/w3/hsee/'; N=sys.argv[2:] or sorted(os.listdir(D)); N=[n.replace('.png','') for n in N]; T=[]
for n in N: im=Image.open(D+n+'.png'); ImageDraw.Draw(im).text((2,2),n,fill=(0,0,0)); T.append(np.array(im))
while len(T)%3: T.append(np.zeros_like(T[0]))
A=np.concatenate([np.concatenate(T[i:i+3],1) for i in range(0,len(T),3)],0); Image.fromarray(A).save(sys.argv[1]); print(A.shape)
