from wear import *; from draw import *; import pickle
C=cells(W['hoodie']); pickle.dump(C,open('/tmp/hc.pkl','wb'))
I={q:paint(C[q]) for q in C}; a,at=lay(I,ORDER,5,2,(960,960),52,146)
P="pixel art sprite sheet, headless mannequin, magenta background, black outline, 5 columns 3 rows, front view row, side view row, back view row, walk cycle, wearing red hooded sweatshirt with kangaroo pocket and white drawstrings, blue jeans, white sneakers, flat cel shading, crisp fabric folds"
i2i(a,P,'/tmp/p1.png',.5,3); J=small_=cut(Image.open('/tmp/p1.png'),at,2,52,146)
K=ORDER[5:10]; J={q:small(J[q],2) for q in J}
for s in (35,50):
    b,bt=lay(J,ORDER[5:9],4,3,(1152,896),56,140) if 0 else lay(J,ORDER[5:8],3,5,(1472,704),58,140)
    i2i(b,P.replace('5 columns 3 rows, front view row, side view row, back view row,','side view,'),f'/tmp/p2-{s}.png',s/100,3)
b.save('/tmp/p2-0.png')
