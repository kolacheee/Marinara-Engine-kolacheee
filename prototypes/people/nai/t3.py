from nsheet import *; from concurrent.futures import ThreadPoolExecutor as T
import os; os.chdir("/home/user/ow/spr/nai")
B=base('o9',{8:3,6:3,5:4,3:8,7:3}); print(rows_of(B)); K=list(B)
a,_=grid(B,K,5,3,2,(960,960)); a.save('g5.png'); b,_=grid(B,K[:3]+[('stand',0)]+K[7:11],4,2,3,(1152,896)); b.save('g8.png')
P="pixel art, sprite sheet, {}, headless mannequin, magenta background, thick black outline, wearing red hooded sweatshirt with kangaroo pocket and white drawstrings, long sleeves, blue jeans, white sneakers, modern casual clothes, same outfit in every frame, simple flat cel shading, full body"
J=[(a,P.format("3 rows of 5, turnaround and walk cycle"),f'h5-{s}.png',s/100,3) for s in (50,60)]+[(b,P.format("top row turnaround front side back, bottom row side view walk cycle"),f'h8-{s}.png',s/100,3) for s in (50,60)]
for j in J: i2i(*j)
