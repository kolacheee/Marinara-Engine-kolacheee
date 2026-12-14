"""Drawing source. Integer coordinates relative to the spine and crown."""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
import json

ROOT=Path(__file__).resolve().parent
DIR=ROOT/'layers'
# The first entry in every group is the deepest shadow.
K,S,H,E,W,G,M,N,P,L=1,2,6,10,12,15,18,22,26,29
colors = {
'ink':{'fixed':'211325'},
'skin':{
'porcelain':'a95450 e99578 ffc49a ffe2be',
'peach':'914045 d97655 f39f70 ffca91',
'honey':'80373a ba593e e88c50 ffb96f',
'umber':'642b36 9b4230 c3693f f29a58',
'chestnut':'4f2130 803733 a44d38 da7850',
'ebony':'351b30 552333 783941 b85d4c'},
'hair':{
'ink':'2b1d38 443052 624970 936c96',
'walnut':'3b1b2a 6b3132 984939 cb7250',
'flax':'884037 bc6d38 eda448 ffda7c',
'cinnamon':'591f2e 9d3529 d5572c ff9349',
'mahogany':'40192a 752139 ac3547 ef6151',
'sable':'26182b 432333 643542 975150',
'juniper':'1f2234 263b4b 376066 73958b',
'pearl':'5c4056 886878 c0a29b f7dfbf',
'hazelwood':'4e3140 7c5250 af7660 e4ae79'},
'iris':{
'sea':'174059 52cadd','hazel':'633037 f69540','leaf':'194044 8fd461','lilac':'4c2958 e69ace','earth':'4d2130 ce6a45'},
'linen':{'fixed':'97665d e5bc8d fff1cf'},
'metal':{'fixed':'904428 f0a13c ffe387'},
'coat':{
'madder':'651934 9f2238 d63e39 ff7550',
'saffron':'8c382a c96125 f7a72b ffdb64',
'iris':'3b204c 653079 9951a0 d583c6',
'pond':'113348 175667 208986 65c6ac',
'moss':'303433 566331 8e9a3e d1cf61',
'cornflower':'252551 353e88 4b6dc6 85b4f1',
'cranberry':'631c3a 982353 d34469 fe8690',
'lake':'192b4d 245580 368caa 69d3d8',
'copper':'6b2330 ac3c27 e36829 ff9d51',
'plum':'3b203c 652747 913862 d9607a',
'lichen':'173738 285840 468756 94be64',
'oat':'71404a ac7060 dea46f ffd993',
'storm':'221e39 39314c 55516c 878499',
'parchment':'865051 c48869 efbf8c ffebbc'},
'trim':{},
'trousers':{
'charcoal':'291c32 403447 665366','slate':'1f2039 353857 525e82',
'sienna':'3d1e2c 703333 a7543a','sand':'693940 b06d4d ebac72','peat':'282333 494137 7a734b',
'berry':'351d39 5e2c4c 984268','sea':'162335 244050 3a6970'},
'leather':{
'cherry':'351829 652836 9e4034 dd6942','cacao':'2d1925 502433 844133 bd7044',
'tan':'4f2126 8a3c28 c57031 f4a450','black':'24192b 392435 573c48 926251'}
}
colors['trim']=colors['coat']
def palettes():
    slots={}
    for (name, choices), start in zip(colors.items(),(K,S,H,E,W,G,M,N,P,L)):
        slots[name]={'start':start,'ramps':{k:['#'+s for s in v.split()] for k,v in choices.items()}}
    (DIR/'ramps.json').write_text(json.dumps(slots,indent=2)+'\n')

def start(x=0,y=0):
    global img,d,ox,oy
    img=Image.new('L',(96,128))
    d=ImageDraw.Draw(img)
    ox,oy=x+48,y+base
def pts(t):
    if type(t)==str:t=list(map(int,t.split()))
    return [(x+ox,y+oy) for x,y in zip(t[::2],t[1::2])]
def a(c,*shapes):
    for t in shapes:d.polygon(pts(t),fill=c)
def l(c,*lines):
    for t in lines:d.line(pts(t),fill=c)
def b(c,x,y,u,v):
    d.rectangle((ox+min(x,u),oy+min(y,v),ox+max(x,u),oy+max(y,v)),fill=c)
def p(c,*t):
    d.point(pts(t),fill=c)
def edge(im):
    x=np.array(im)
    v=x>0
    x[~v & (np.roll(v,1,axis=0)|np.roll(v,-1,axis=0)|np.roll(v,1,axis=1)|np.roll(v,-1,axis=1))]=K
    return Image.fromarray(x)
def over(dest,layer):
    dest.paste(layer,(0,0),layer.point([0]+[255]*255))
    return dest
def flat(*ims):
    out=Image.new('L',(96,128))
    for im in ims: over(out,im)
    return out
def flip(im):
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).crop((-1,0,95,128))
def solid(mirror=False):
    return edge(flip(img) if mirror else img)

def head():
    start(hx,hy)
    if side:
        a(S+1,'-11 11 -8 6 -4 4 5 5 9 8 10 12 10 16 11 19 10 20 9 23 7 25 1 25 -4 22 -9 19')
        a(S+2,'-4 9 6 8 9 10 10 14 9 17 11 19 9 20 9 23 7 24 2 24 -3 20')
        a(S+3,'3 11 8 11 9 15 7 16 4 15','4 19 7 19 8 21 3 21')
        l(S,'9 20 10 20','6 22 8 22')
        p(S+1,5,22)
        p(S+3,10,18,8,18,6,23)
        b(S+1,1,19,3,20)
        a(S,'-8 16 -6 15 -3 16 -2 19 -4 22 -7 21')
        a(S+2,'-7 16 -4 16 -3 18 -4 20 -6 20 -7 19')
        l(S+3,'-7 17 -6 16 -4 16')
        l(S+1,'-6 19 -6 18 -5 18 -5 19')
        if child:p(S,3,20,5,21)
    else:
        a(S+1,'-10 10 -7 6 0 4 7 6 10 10 10 18 9 21 5 24 2 25 -2 25 -6 23 -9 21 -10 18')
        for s in [-1,1]:
            a(S,(9*s,16,11*s,15,12*s,16,12*s,19,10*s,21,9*s,20))
            b(S+1,10*s,16,11*s,19)
            l(S+2,(12*s,17,11*s,16,10*s,16))
            p(S,11*s,18)
        if back:
            b(S,-6,16,6,24)
            b(0,-7,23,7,26)
            return solid()
        a(S+2,'-9 12 -5 9 5 10 8 13 8 19 7 21 4 23 2 24 -3 24 -7 22 -9 19')
        a(S+3,'-8 12 -4 10 3 12 1 15 -2 17 -4 20 -8 20 -9 18')
        b(S+3,0,17,1,19)
        p(S+3,-2,23,-1,23,0,23,1,23,4,19)
        l(S+1,'-8 20 -6 20','5 20 7 20','1 20 2 20')
        p(S+1,1,20)
        if child:
            p(S,-7,20,-5,21,5,20,7,21)
            l(S,'-1 22 1 22 2 21')
        else:
            l(S,'-2 22 1 22 2 21')
            p(S+1,-3,21,2,22)
    return solid()

def eyes(kind):
    start(hx,hy)
    if back:return img
    # Draw a glint on the lit edge of both irises.
    for sign in ([1] if side else [-1,1]):
        def line(c,*q):
            l(c,[(x*sign) if j%2==0 else x for j,x in enumerate(q)])
        def dot(c,x,y):line(c,x,y,x,y)
        iswide=kind=='round'
        line(H,3,13,5,12,7,12)
        if iswide:line(H+1,4,12,6,11,7,12)
        else:line(H,4,13,7,12,8,12)
        if frame==2:
            line(K,3,17,4,18,6,18,8,17)
            if iswide:line(K,6,18,8,18)
            continue
        top=14 if iswide else 15
        line(S+1,3,top,7,top-1,8,top)
        line(K,3,top+1,4,top,7,top,8,top+1)
        if not iswide:line(K,6,15,8,14)
        else:line(K,7,15,8,15)
        line(W+2,3,17,3,18,7,18,7,16)
        line(W+2,4,16,4,18)
        if not side:
            dot(S+1,7,18)
            line(W+2,7,16,7,17)
            if child:dot(W+2,7,18)
        at=4
        if side:at=6
        for i in range(3):
            line(K,at+i,top+1,at+i,18)
        line(E,at,18,at+2,18)
        dot(E+1,at+(0 if sign==-1 else 2),18)
        dot(W+2,at+(0 if sign==1 else 2),top+1)
        if side:line(W+2,4,16,5,16)
        else:
            line(W+2,3,16,3,17)
            if iswide:dot(E,at+2,17)
        line(S,at,19,at+1,19)
        if not iswide:dot(K,8,16)
    return img

def wave():
    # A quiff held over clipped, stepped temples.
    if side:
        a(H,'-12 9 -10 6 -4 3 6 3 11 6 10 10 6 11 2 10 0 15 -2 17 -3 15 -6 15 -8 17 -7 21 -10 20 -12 17 -13 18 -13 12')
        a(H+1,'-13 12 -11 8 -5 5 6 7 3 10 0 10 -3 14 -5 12 -8 15 -10 17 -10 14 -13 15')
        a(H+2,'-13 9 -9 5 -4 4 2 7 -4 10 -4 9 -8 12 -7 10 -10 11 -12 13')
        a(H,'-12 8 -9 4 -5 2 3 1 11 3 13 1 13 5 11 7 12 10 10 13 10 11 4 9 -2 11 0 8 -8 9')
        a(H+1,'-11 7 -8 3 -4 2 -6 0 -2 0 0 1 5 1 10 3 13 2 11 5 9 6 11 8 11 10 7 8 3 7 -1 9 1 6 -4 7')
        a(H+2,'-10 6 -7 3 -2 2 4 2 9 4 5 5 2 4 -4 5 -7 6','-1 0 3 2 -2 2 -4 0','1 6 5 6 8 8 4 7 1 8')
        l(H+3,'-10 5 -7 3 -4 3 -5 4 -7 4','-2 2 1 2','-11 9 -9 8 -8 8')
        l(H+1,'-8 9 -4 7 0 7','-10 6 -9 5')
        p(H+3,-2,4,0,4)
        l(H+2,'-11 13 -10 12','-7 12 -5 11')
        l(K,'1 11 3 10 4 10','-11 19 -9 20')
    elif back:
        a(H,'-11 9 -7 4 7 4 11 9 10 16 8 22 5 21 5 24 1 23 -2 25 -4 23 -8 23 -8 20 -10 20')
        a(H+1,'-10 13 8 12 8 17 6 20 4 19 3 22 0 21 -4 23 -4 20 -7 21 -9 18')
        a(H+2,'-8 15 -6 16 -2 15 -4 18 -7 19','0 17 4 15 3 18 0 19 -2 19')
        a(H,'-12 13 -11 7 -7 3 -2 2 4 2 10 5 12 10 12 16 9 14 8 17 5 15 2 17 -2 16 -6 18 -6 16 -9 16 -10 14 -12 16')
        a(H+1,'-12 12 -11 7 -7 3 -2 2 4 2 10 5 12 13 8 11 9 14 6 13 3 15 4 12 1 14 -3 14 -5 16 -5 14 -10 15 -9 12')
        a(H+2,'-11 11 -11 7 -6 3 0 1 8 4 9 9 6 7 7 11 4 9 0 11 -3 10 -6 13 -5 10 -9 12 -8 9','-7 3 -9 0 -6 0 -2 2','1 2 5 0 4 3')
        a(H+3,'-10 7 -7 4 -2 3 -5 6 -7 6 -8 8','-2 5 2 4 5 5 1 5 -2 7')
        l(H+1,'-10 7 -8 5','-3 3 -1 2 2 2','-6 10 -4 8','1 11 3 8')
        l(H,'-1 22 0 20 3 19','-7 18 -5 17')
        p(H+3,4,7,-4,8,-3,8)
    else:
        a(H,'-11 8 -8 4 -2 2 7 3 11 7 12 13 10 12 10 16 9 18 8 15 9 12 5 9 0 10 -5 12 -8 12 -8 16 -9 18 -11 13 -12 15')
        a(H+1,'-12 10 -11 7 -7 4 -3 5 -5 9 -9 12 -9 15 -10 12 -12 13','5 7 8 4 11 8 11 11 9 9 9 12 7 10')
        a(H+2,'-12 10 -8 6 -6 7 -9 9 -11 12','7 5 10 7 10 9 7 8')
        a(H,'-12 9 -10 4 -6 3 -9 0 -5 1 -2 0 5 2 9 1 7 4 7 7 5 9 2 11 -1 12 0 10 -4 13 -8 13 -6 11 -10 11')
        a(H+1,'-12 8 -9 4 -4 3 -8 0 -4 1 -1 0 5 2 8 1 6 4 7 6 4 9 1 10 3 7 -2 10 -6 12 -4 9 -9 10 -8 7')
        a(H+2,'-11 7 -9 4 -4 3 -6 1 -3 2 0 1 6 3 4 6 2 7 3 4 -1 8 -5 9 -3 6 -7 8 -6 5','6 2 8 1 6 3')
        a(H+3,'-9 5 -5 3 -2 3 -3 4 -7 5 -9 7','-3 5 0 3 2 3 0 5 -2 6')
        l(H+1,'-7 6 -5 5 -3 5','-2 2 1 2','0 7 2 5')
        p(H+3,4,4,-10,10,-10,9)
        l(K,'-3 12 1 10','7 9 8 10','-8 11 -10 11')

def bob():
    if side:
        a(H,'-13 10 -10 5 -4 1 3 1 9 4 11 9 11 12 9 12 8 10 8 12 3 12 2 22 0 24 0 21 -2 25 -7 25 -6 24 -13 23 -15 21 -13 19')
        a(H+1,'-13 10 -10 5 -5 2 3 2 8 5 10 9 10 11 8 9 6 11 3 11 2 8 0 20 -2 23 -2 20 -5 24 -10 23 -9 21 -14 21 -12 18')
        a(H+2,'-12 10 -10 5 -5 2 2 2 6 4 9 8 7 7 7 9 4 8 2 6 1 8 -1 13 -1 10 -4 14 -8 12 -9 15 -9 11 -12 15','-11 15 -10 18 -12 21 -13 20','-5 16 -5 20 -7 22 -6 19')
        a(H+3,'-11 8 -8 5 -5 5 -7 8 -9 8 -10 10','-6 8 -4 5 -1 5 -3 8 -4 9','1 5 4 6 5 8 3 7 1 7')
        l(H,'2 8 2 15 1 19','-9 21 -8 17','-4 23 -3 20')
        l(H+1,'-7 7 -6 5','-2 9 -2 7','0 5 2 4 5 4')
        x=-4
    else:
        a(H,'-13 10 -11 5 -6 2 0 1 7 2 11 6 13 11 13 19 15 22 13 24 9 24 9 22 -9 22 -9 24 -13 23 -15 21 -13 20')
        a(H+1,'-13 10 -10 5 -6 2 3 1 9 4 12 8 12 20 13 22 10 23 10 19 -10 19 -11 23 -14 21 -12 19')
        if back:
            a(H,'-11 17 11 17 10 24 5 24 5 23 2 25 -7 25 -6 24 -10 24')
            a(H+1,'-12 15 11 14 10 20 8 22 7 19 6 23 3 23 2 20 1 24 -4 24 -4 22 -8 24 -8 19 -11 23')
            a(H+2,'-12 10 -10 5 -6 2 0 1 7 3 10 6 11 11 9 10 9 14 6 12 5 15 4 13 1 15 -1 13 -4 16 -4 13 -7 14 -8 11 -9 15 -11 13 -12 17','-8 19 -6 17 -7 21 -9 22','-1 21 1 18 0 22 -2 23','5 17 5 20 4 21')
            a(H+3,'-11 9 -8 5 -4 4 -5 7 -8 8 -10 11','-4 7 -2 4 2 4 3 6 0 6 -3 9','4 5 6 5 8 8 6 8')
            l(H+1,'-9 8 -8 6','-4 6 -4 8','2 7 1 5','6 9 5 7')
            l(H,'-11 21 -10 17','-5 23 -5 19','2 22 3 19','8 22 9 19')
            return
        a(0,'-8 11 8 11 9 21 7 24 -7 24 -9 21')
        a(H,'-10 10 -9 7 8 7 10 10 9 17 8 10 7 12 4 12 3 9 3 12 -2 12 -3 10 -4 12 -7 12 -8 10 -9 17')
        a(H+1,'-10 10 -8 4 7 4 9 8 8 10 6 11 5 11 3 8 2 11 -2 11 -3 8 -5 11 -7 11 -8 8')
        a(H+2,'-12 9 -9 4 -6 2 0 1 7 3 10 7 11 12 9 9 9 11 6 8 6 10 4 9 2 7 1 9 -2 8 -3 6 -5 9 -7 7 -8 9 -10 11 -11 16 -11 11 -12 13','-12 17 -12 20 -14 21 -13 21')
        a(H+3,'-11 8 -8 5 -5 4 -6 7 -8 7 -10 9','-5 7 -3 4 1 4 0 6 -3 5','3 5 6 5 8 8 6 7 4 7')
        l(H+1,'-9 7 -8 6','-1 5 0 7','2 4 4 4 6 3','8 7 7 5')
        l(H,'-10 20 -10 15','11 21 10 18')
        x=-12
    l(K,(x,11,x+3,12),(x,14,x+3,15))
    l(G+1,(x,10,x+3,11),(x,13,x+3,14))
    p(G+2,x+1,10,x+1,13)

def coils():
    # Rounded clusters, clipped temples.
    def tuft(x,y,r,shade):
        a(H,(x-r,y-1,x-1,y-r,x+1,y-r,x+r,y-1,x+r,y+1,x+1,y+r,x-1,y+r,x-r,y+1))
        if shade:
            a(H+1,(x-r,y,x-r+1,y-r+2,x-1,y-r,x+1,y-r,x+r-1,y-1,x+r-2,y+1,x,y+1,x-1,y+2))
        if shade>=2:
            l(H+2,(x-r,y,x-r+2,y-2,x,y-3,x+1,y-3,x+2,y-2),(x-r+1,y,x-1,y-1,x+1,y-1))
        if shade==3:
            l(H+3,(x-3,y-1,x-2,y-2,x,y-2))
            p(H+3,x-1,y-3)
    if side:
        a(H,'-12 9 -5 4 6 5 6 10 1 13 -1 17 -3 17 -4 15 -8 16 -7 22 -11 20')
        a(H+1,'-10 12 2 9 1 13 -2 15 -6 13 -9 16 -8 19 -11 16')
        for q in [(-11,14,3,1),(-12,10,4,2),(-9,6,4,3),(-4,4,5,3),(2,4,4,2),(7,6,4,2),(10,9,3,1),(-7,10,4,2),(-2,8,4,3),(4,9,4,2)]:
            tuft(*q)
        l(H+2,'-2 13 0 12','-11 17 -11 15 -10 15')
        l(H,'-8 20 -7 22 -6 22')
    else:
        a(H,'-11 10 -4 4 7 5 11 11 9 17 8 12 5 7 -4 8 -9 12 -9 17')
        if back:
            a(H,'-10 11 10 11 9 20 6 22 1 24 -4 23 -8 21 -10 17')
            a(H+1,'-8 12 7 12 6 19 4 21 1 22 -5 21 -8 18')
            l(H+2,'-5 20 -3 20 -2 21','1 20 3 19')
            for q in [(-10,14,4,1),(-5,15,4,2),(0,15,4,1),(6,15,4,1),(10,13,4,1)]:
                tuft(*q)
        for q in [(-11,11,4,1),(11,11,4,1),(-10,7,4,2),(-5,5,5,3),(1,3,4,3),(7,5,4,2),(11,7,3,1),(-7,9,4,3),(-2,7,4,2),(3,8,4,2),(8,9,3,1)]:
            tuft(*q)
        if back:
            tuft(-1,11,4,2)
            tuft(5,12,4,1)
        else:
            l(H+1,'-10 14 -10 12','9 14 10 12')

def knot():
    # bun and brass comb
    global ox,oy
    ox-=7 if side else 0
    oy+=int(child)
    a(H,'-7 3 -7 0 -4 -3 2 -3 6 -2 7 2 6 5 2 7 -4 6')
    a(H+1,'-7 2 -6 -1 -3 -3 2 -3 6 -1 6 2 4 4 3 1 -2 4 -5 4')
    a(H+2,'-7 1 -4 -2 -1 -3 3 -3 5 0 2 -1 0 1 -4 2 -5 3 -4 0')
    l(H+3,'-6 0 -3 -2 -2 -2','-3 1 -1 -1 1 -1')
    l(H,'-1 3 2 2 4 0')
    l(K,'-9 5 -3 3 4 3 9 5')
    l(G+1,'-9 4 -3 2 4 2 9 4','-6 4 0 3 6 4')
    l(G+2,'-6 3 -4 2 -2 2')
    ox+=7 if side else 0
    oy-=int(child)
    if side:
        a(H,'-13 10 -10 5 -5 3 5 3 9 5 11 9 13 12 13 14 12 11 9 11 5 10 1 8 2 13 0 16 -1 19 0 22 1 22 -1 23 -3 19 -2 15 -7 15 -8 20 -10 21 -10 19 -13 16')
        a(H+1,'-13 12 -12 8 -8 5 -5 5 0 3 6 4 9 6 11 10 6 9 1 7 0 12 -5 14 -9 14 -10 17 -12 15','-1 12 1 12 -2 19')
        a(H+2,'-12 11 -11 7 -8 6 -9 10 -6 8 -7 5 -2 4 -3 8 1 5 0 10 -4 12 -2 9 -8 12 -11 12','1 4 6 4 8 6 9 9 6 8 3 5')
        l(H+3,'-11 9 -10 7','-7 8 -5 6 -5 5','-3 7 -1 5 0 5','4 6 6 7')
        l(H,'-12 13 -7 13 -3 11','1 7 3 9 6 10')
        l(H+2,'0 13 -1 15','-1 20 0 21')
    elif back:
        a(H,'-11 11 -10 7 -7 5 0 4 7 5 11 9 10 17 7 21 3 24 -3 24 -8 21 -11 17')
        a(H+1,'-11 11 -9 6 -3 6 7 6 10 10 9 15 6 19 2 21 3 18 -1 21 -5 20 -9 16')
        a(H+2,'-10 12 -10 9 -7 6 -8 11 -4 7 -5 13 0 8 1 12 5 8 6 13 8 10 7 15 5 17 4 13 1 17 -1 15 -3 18 -5 14 -6 16')
        l(H+3,'-9 10 -9 12 -7 14','-5 12 -4 14 -3 14','-1 11 0 13 1 13','4 10 4 12')
        l(H,'-9 16 -7 19 -4 20','2 20 4 18','8 9 9 12 8 15')
    else:
        a(H,'-11 10 -8 6 -3 3 4 3 9 5 11 9 11 13 9 17 10 22 9 24 9 21 8 18 9 13 7 11 3 8 1 10 -5 12 -9 12 -8 17 -10 21 -9 24 -11 22 -11 19 -10 16 -12 13')
        a(H+1,'-12 12 -11 8 -7 5 -4 4 1 3 7 4 10 7 11 12 10 14 9 11 6 9 4 6 1 8 -4 10 -9 11 -10 14','-10 13 -9 16 -10 20 -10 16','9 16 9 19 10 20')
        a(H+2,'-11 10 -9 6 -5 4 -7 7 -3 5 0 4 3 4 1 7 -3 8 -7 9 -5 7','5 4 9 6 10 10 7 8')
        a(H+3,'-10 8 -8 6 -5 5 -7 7','-5 8 -3 6 1 5 -1 7')
        l(H,'-8 11 -4 10 -1 9','5 7 6 9 9 11','-11 15 -11 13')
        p(H+3,7,6,8,7,-9,16)
        l(H+2,'-10 19 -10 21','9 18 9 19')

def setpose(kid,v,f):
    global child,side,back,frame,base,hx,hy,bob_y,step,passing,walk,shift
    child=kid
    side=v==1
    back=v==2
    frame=f
    base=53 if child else 34
    walk=f>=3
    passing=f in (4,6)
    step=1 if f in (3,4) else -1
    if back:step=-step
    shift=step if passing and not side else 0
    bob_y=(1 if walk else 0)-2*passing-int(f==1)
    hx=shift+int(side and walk)-int(not walk and not side and not child)
    hy=bob_y
styles={'quiff':wave,'page':bob,'coils':coils,'knot':knot}

def bunches():
    # Short tied bunches behind shoulders. Ties are visible under the ears.
    global ox
    if side:
        a(H,'-12 9 -10 6 -4 3 4 2 9 5 11 8 11 11 7 11 5 8 5 11 2 10 0 15 -2 17 -4 15 -7 16 -9 21 -12 19 -13 14')
        a(H+1,'-12 10 -9 5 -4 3 3 2 8 5 10 8 10 10 6 8 4 6 4 9 1 7 -1 13 -4 14 -6 13 -10 17 -12 15')
        a(H+2,'-12 11 -9 5 -6 4 -8 8 -4 4 1 2 5 4 8 7 5 6 2 4 2 7 0 5 -4 11 -4 8 -8 13 -7 10 -10 13 -9 8')
        a(H+3,'-10 8 -8 5 -7 5 -10 10','-6 7 -3 4 -1 4 -3 7 -5 8')
        l(H+3,'1 4 3 5','-1 6 -2 8')
        l(H,'-12 17 -6 14','-9 6 -5 3 -2 3','2 7 2 9')
    elif back:
        a(H,'-13 12 -11 7 -8 4 0 2 8 4 11 7 13 12 12 19 8 22 2 25 -2 25 -10 22 -13 18')
        a(H+1,'-12 12 -10 6 -5 3 5 3 10 7 12 14 9 19 1 23 -6 20 -11 16')
        a(H+2,'-12 12 -9 6 -6 4 -8 10 -5 6 0 3 5 4 9 8 10 11 6 8 7 12 3 9 2 6 2 13 9 16 6 17 2 15 0 12 -3 15 -8 17 -4 13 -7 14 -4 9 -10 14 -8 10')
        l(H,'-1 4 0 8 -1 13 0 15 -1 20 0 23','-10 18 -5 17 -2 15','4 18 9 20')
        a(H+3,'-11 10 -9 7 -7 5 -8 9','-7 10 -4 6 -2 6 -4 9','2 6 4 6 7 9 4 8')
        p(H+3,-2,10,3,10)
    else:
        a(H,'-12 9 -9 5 -4 2 2 2 8 4 11 8 12 14 11 18 9 15 9 12 3 9 1 8 0 11 -3 10 -3 12 -8 10 -10 19 -12 16')
        a(H+1,'-12 10 -9 6 -3 2 2 2 8 5 11 8 11 14 10 11 5 9 2 6 0 10 -2 7 -4 10 -8 9 -9 7 -10 13 -11 16')
        a(H+2,'-12 10 -9 6 -7 5 -9 9 -10 8 -11 13','-8 7 -4 3 1 2 6 4 9 7 10 10 7 8 7 6 5 6 2 4 0 8 -2 5 -5 9 -5 6 -7 8')
        a(H+3,'-10 7 -8 5 -9 7 -11 9','-7 6 -5 4 -1 3 -3 5','0 4 3 4 5 6 2 5')
        l(H,'-11 11 -10 6 -7 4','3 5 5 8 7 9')
        p(H+3,-3,7,-6,7)
    if side:
        b(K,-14,17,-9,20)
        l(G+1,'-13 20 -12 18 -10 17')
        l(G+2,'-13 19 -12 18')
    else:
        for i in [-1,1]:
            a(K,(10*i,20,13*i,18,15*i,22,12*i,23))
            l(G+1,(11*i,20,13*i,19,14*i,21,12*i,22,11*i,20))
            p(G+2,i*12,20,i*13,20)
def mantle():
    if side:
        a(H,'-13 12 -10 5 -3 1 3 1 10 5 12 9 12 12 10 9 8 11 5 9 6 11 2 9 1 14 -2 19 -1 23 2 25 0 28 -3 29 -1 26 -6 24 -7 20 -8 23 -8 27 -12 29 -11 25 -14 23 -14 18 -16 19 -13 16')
        a(H+1,'-13 10 -9 4 -3 1 3 1 9 5 12 9 8 7 8 9 2 6 0 13 -4 18 -3 23 1 26 -3 25 -6 22 -6 17 -10 21 -9 25 -13 22 -13 17 -10 13 -14 16')
        a(H+2,'-13 12 -10 6 -4 2 1 2 8 5 8 7 5 6 1 4 -2 8 -1 10 -4 14 -7 16 -4 10 -8 14 -11 15 -9 10','-11 16 -8 14 -11 19 -11 22 -13 20','-5 18 -4 21 -3 23 -5 22 -6 20')
        a(H+3,'-12 10 -9 5 -6 4 -8 8 -10 8','-7 8 -4 4 0 3 -2 6 -4 6 -5 9','2 4 5 5 5 6')
        l(H,'-13 14 -10 11','-9 21 -8 17 -5 14','-6 22 -7 19','2 6 4 9')
        l(H+1,'-5 5 -3 3 2 2','-8 11 -5 8')
        p(H+3,-12,18,-11,17,-8,10,-3,8)
    elif back:
        a(H,'-13 10 -10 5 -5 2 3 1 9 4 12 9 14 18 11 16 13 23 12 27 9 32 -10 31 -13 23 -11 17 -14 19')
        a(H+1,'-13 10 -9 4 -4 2 3 1 9 5 11 10 12 15 10 13 11 21 9 27 6 25 5 30 1 30 -1 23 -4 26 -9 25 -8 21 -11 24 -12 21 -9 14 -13 17')
        a(H+2,'-12 11 -10 6 -5 2 2 2 7 4 10 10 6 8 9 15 6 13 4 8 4 13 0 17 0 11 -3 16 -6 18 -4 12 -8 15 -7 11 -11 15 -9 9','-10 21 -5 17 -7 21 -6 23 -9 22','-2 22 2 17 4 14 4 18 0 21 -2 26','5 21 8 18 8 22 6 24')
        a(H+3,'-11 10 -8 6 -6 5 -8 9','-7 9 -5 5 -1 4 2 4 1 7 -2 6 -5 10','3 5 5 5 7 8 5 7')
        l(H,'-9 13 -12 16','-8 18 -5 16 -4 13','8 14 9 19 7 23','-6 23 -4 26 -4 30')
        l(H+1,'-4 8 -2 5 0 5','2 9 3 12 2 14','-8 6 -6 4 -4 4')
        l(H+3,'-9 20 -8 19','-1 20 1 18')
    else:
        a(H,'-13 10 -11 6 -6 2 1 1 8 3 12 8 13 15 14 19 12 17 11 21 13 24 11 28 8 29 10 26 8 21 9 17 8 13 5 12 2 9 0 6 -2 9 -8 12 -9 16 -8 20 -10 24 -9 27 -7 28 -11 29 -13 26 -12 20 -12 17 -14 19')
        a(H+1,'-13 10 -10 5 -5 2 1 1 8 3 12 9 12 16 11 13 10 17 8 12 5 10 1 5 -4 9 -8 10 -11 14 -12 18','-11 17 -10 14 -9 20 -11 24 -10 27 -12 26 -12 23','10 20 12 24 11 27 11 24 9 22')
        a(H+2,'-13 12 -10 5 -5 2 0 2 2 3 -1 5 -6 9 -9 9 -7 6 -11 10 -11 8','3 3 8 4 11 8 11 12 8 9 8 11 5 8','-11 18 -10 20 -12 24 -12 22')
        a(H+3,'-11 9 -9 5 -6 4 -8 7','-7 8 -4 4 0 3 -2 5','4 4 7 5 9 8 6 7')
        l(H,'-12 17 -10 13 -10 10','2 4 4 8 7 10','11 14 10 18 11 21')
        p(H+3,-5,8,-4,7,-10,11,-11,21,10,9)

styles.update(ties=bunches,mane=mantle)
def hair(name):
    global ox,oy
    start(hx,hy)
    if name=='ties':
        for s in ([-1] if side else [-1,1]):
            ox=48+hx+(12*s if not side else -13)
            oy=base+hy+19
            sway=(int(walk)*step*s if not side else -int(walk)*2)
            def tail(c,points):
                verts=list(map(int,points.split()))
                a(c,[int(x*s+sway*verts[i+1]/16) if i%2==0 else x for i,x in enumerate(verts)])
            tail(H,'-2 2 3 0 6 2 8 6 7 12 9 13 6 15 2 14 3 12 0 10 -2 5')
            tail(H+1,'-1 3 4 1 7 6 6 9 5 7 5 12 7 13 4 13 2 10 0 9')
            tail(H+2,'-1 3 3 1 6 5 6 7 3 5 3 9 1 7')
            tail(H+3,'0 3 2 2 4 4 2 4 2 5')
    elif name=='mane':
        ox+=step if walk and not side else -int(side and walk)
        oy-=3*int(child)
        a(H,'-11 12 9 15 11 27 13 33 11 32 11 36 7 39 7 36 2 40 -1 38 -6 41 -5 38 -11 38 -13 35 -11 35 -13 30 -14 24')
        a(H+1,'-12 21 -9 20 -7 29 -9 34 -7 36 -11 35 -12 31 -10 28','5 26 10 25 10 32 8 35 6 33 4 38 3 34','-5 28 2 26 0 35 -4 37')
        a(H+2,'-12 28 -10 25 -10 30 -11 33 -12 31','-4 33 0 29 -2 34 -4 35','7 28 8 30 7 32')
        if side:
            # Trim the face side of the fall.
            b(0,0,10,25,42)
            b(0,-17,33,1,43)
            a(H,'-12 28 -3 26 -2 32 -4 35 -7 33 -6 38 -10 36 -11 34 -13 35')
            a(H+1,'-11 30 -9 29 -6 32 -8 32 -8 36 -11 33')
            l(H+2,'-12 29 -10 32 -10 33')
            l(H+1,'-12 29 -12 33 -10 35')
            img.paste(img.crop((3,0,96,128)),(0,0))
    rear=solid()
    start(hx,hy-int(not (back or side) and name in ('page','quiff','coils')))
    styles[name]()
    if name=='page':
        b(H+2,-3,1,3,1)
        l(H+1,'2 2 4 2')
    if name=='ties' and not back:
        l(H+2,'-4 2 4 2')
        l(H+1,'-5 3 -2 2')
    if name=='mane' and not side:
        b(H+1,-3,1,3,1)
        l(H+2,'-4 2 -1 1 1 1')
    if name=='mane' and side:
        a(H,'-14 20 -9 18 -9 26 -10 31 -14 34 -13 31 -16 33 -14 27 -16 28')
        a(H+1,'-13 22 -11 20 -10 25 -13 30 -12 26 -15 27')
        l(H+2,'-12 21 -11 24 -13 27')
    if name=='mane' and back:
        # Keep the full fall above the back of the coat.
        a(H,'-12 21 11 22 13 29 11 33 12 35 9 38 7 34 3 39 -1 38 -5 40 -4 37 -9 38 -12 34 -11 31 -14 33 -13 28')
        a(H+1,'-11 20 -7 18 -6 22 2 19 5 21 9 19 10 25 12 28 11 31 8 29 9 35 6 32 4 35 0 36 2 31 -3 35 -7 36 -6 33 -10 34 -11 30 -9 26 -13 30')
        a(H+2,'-10 21 -6 18 -8 22 -6 25 -11 30 -10 26 -12 27','-2 22 2 18 2 21 -2 27 1 26 -1 30 -6 33 -4 28 -6 27','6 20 8 22 7 26 9 29 5 27 5 31 2 33 3 28 3 24')
        l(H,'-9 22 -8 25 -11 28','-2 21 -4 25 -4 27','-7 32 -7 29 -6 26','7 22 6 25 8 28','1 33 3 31 3 27')
        l(H+3,'-10 22 -9 20','-3 24 0 21','-4 30 -2 29','4 25 5 23')
        if walk:
            cut=oy+29
            tips=img.crop((0,cut,96,128))
            img.paste(tips,(step,cut))
        rear=Image.new('L',img.size)
    return rear,solid()

# ----------------------- figure construction ------------------------
# Each bent limb is made from a profile sampled at the shoulder/hip,
# elbow/knee and wrist/ankle. The colour breaks run with the limb.
def tube(c,nodes):
    a(c,[q for x,y,r in nodes for q in (x-r,y)]+[q for x,y,r in reversed(nodes) for q in (x+r,y)])
def stripe(c,nodes):
    a(c,[q for x,y,z in nodes for q in (x,y)]+[q for x,y,z in reversed(nodes) for q in (z,y)])
def legpose(s):
    # s positive = right edge of screen or near leg
    end=123-base
    hip=(43 if child else 51)+bob_y
    knee=(55 if child else 68)+bob_y
    lift=0
    adv=step*s
    if side:
        root=-s
        if not walk:
            fx=(-5 if s>0 else 6) if child else (-6 if s>0 else 7)
            kx=round(fx*.45)+1
            if s<0:lift=3
        elif passing:
            if adv>0:
                fx=2 if s>0 else 3
                kx=2
            else:
                fx=-10 if child else -12
                kx=(4 if s>0 else 2)-2*int(child)
                knee-=2 if child else 4
                lift=(5 if child else 7)+int(s<0)
        else:
            fx=(8 if child else 11)*adv
            kx=round(.67*fx)+1
            if adv<0:knee+=1
    else:
        root=(3 if child else 4)*s+shift
        kx=(4 if child else 5)*s+shift
        fx=(5 if child else 6)*s
        if not walk:
            kx+=int(s>0)
            fx+=int(s>0 and not child)
        else:
            if passing:
                kx+=s if adv<0 else -s
                lift=(5 if child else 7) if adv<0 else 0
                knee-=lift
                fx+=s if adv<0 and not child else 0
            else:
                lift=4 if ((adv>0)==back) else 0
                knee-=lift//2
    fy=end-lift
    return root,hip,kx,knee,fx,fy

def foot(s,clothes,far):
    _,_,_,_,x,y=legpose(s)
    start(x,y)
    boot=clothes is not None
    h=L if boot else S
    mid=h+1
    light=h+2
    shine=h+3
    r=2 if child else 3
    if side:
        tip=5 if child else 6
        if passing and step*s<0:
            a(mid,(-r,-4,-1,-7,3,-6,tip,-3,tip,-1,tip-1,0,tip-3,0,-r,-2))
            a(light,(-r,-4,0,-6,2,-5,2,-3,tip-1,-3,tip,-1,tip-2,-1,-r,-3))
            l(shine,(-r,-4,0,-5,1,-5))
            l(h,(-r,-2,tip-2,0,tip-1,0))
        else:
            a(mid,(-r,-6,r-1,-6,r-1,-4,tip-1,-3,tip,-2,tip,0,2,0,1,-1,0,0,-r,0))
            a(light,(-r,-5,0,-5,0,-3,2,-4,tip-1,-3,tip,-1,2,-2,-r,-1))
            l(shine,(-r,-5,-r,-3),(2,-3,tip-2,-3))
            l(h,(-r,0,0,0,1,-1,2,0,tip,0))
            l(mid,(0,-4,2,-5))
        if walk and not passing:
            if step*s<0:
                # The trailing boot pushes off with a raised heel.
                b(0,-r,-2,tip,0)
                a(mid,(-r,-5,0,-6,tip,-2,tip,0,tip-3,0,-r,-2))
                a(light,(-r,-5,1,-5,tip,-2,tip-3,-1,-r,-3))
                l(h,(-r,-2,tip-3,0,tip,0))
                l(shine,(0,-4,3,-3))
            else:
                # Weight on the leading heel.
                b(0,1,0,tip,0)
                l(h,(1,0,2,-1,tip,-1))
                l(shine,(2,-4,tip-2,-4))
        if clothes=='petal':
            b(P+2,-2,-6,1,-4)
            l(K,'-2 -3 1 -3 2 -4')
            p(G+1,-1,-3)
    else:
        t=4 if child else 5
        a(mid,(-r,-6,r-1,-6,r,-4,t,-2,t,0,-r,0))
        a(light,(-r,-5,0,-5,1,-3,t-1,-2,t,-1,-2,-1))
        l(h,(-r,0,t,0))
        if back:
            b(mid,-1,-4,r,-1)
            l(light,(-r,-2,1,-2))
            b(h,r,-3,t,-1)
            p(shine,-r,-3,-r+1,-3)
        else:
            l(shine,(-r+1,-2,0,-3,2,-3))
            l(mid,(-r,-4,0,-4))
            if clothes=='petal':
                b(P+2,-2,-6,1,-4)
                l(K,'-2 -4 1 -3 2 -3')
                p(G+1,1,-3)
        if s<0:
            patch=img.crop((ox-8,oy-8,ox+9,oy+1)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            img.paste(patch,(ox-8,oy-8))
    if far:darken()
    return solid()

def darken():
    trans=list(range(256))
    for k,n in [(L,4),(M,4),(N,4),(P,3),(S,4),(W,3),(G,3)]:
        for i in range(1,n):trans[k+i]=k+i-1
    img.paste(img.point(trans))

def leg(s,clothes=None):
    x,h,u,k,v,f=legpose(s)
    far=side and s<0
    r=3+int(not child)
    start()
    z=P if clothes else S
    t=2 if child else 3
    # base calf or stocking
    tube(z,[(x,h,r-1),(x,h+5,r),(u,k,r-1),(u,k+3,r-1),(v,f-5,2),(v,f-2,2)])
    stripe(z+1,[(x-r+1,h,x+1),(u-r+1,k,u+r-2),(u-r+1,k+3,u+1),(v-2,f-5,v+1),(v-1,f-3,v)])
    stripe(z+2,[(x-r+2,h,x),(u-r+1,k,u),(u-r+2,k+4,u),(v-1,f-6,v-1)])
    if side and passing and s*step<0:
        # Draw through the compressed inside of the raised ankle.
        a(z,(u-2,k-1,u+2,k+1,v+2,f-3,v-2,f-6))
        a(z+1,(u-1,k-1,u+1,k,v,f-4,v-2,f-6))
        l(z+2,(u-2,k,v-1,f-6))
    if clothes:
        # loose breeches
        if clothes in ('duffle','post','patch'):
            bag=clothes!='duffle'
            depth=(3 if child else 5) if bag else 9
            hem=min(k+depth,f-9)
            w=r+int(bag)
            q=u+round((v-u)*(hem-k)/max(f-k-5,1))
            tube(P,[(x,h-2,r),(x,h+5,r),(u,k-3,w),(u,k,w-1),(q,hem-2,w),(q,hem,r-1)])
            stripe(P+1,[(x-r+1,h,x+1),(u-w+1,k-3,u+w-2),(u-w+2,k,u+1),(q-w+1,hem-2,q+w-2),(q-r+1,hem,q+1)])
            stripe(P+2,[(x-r+1,h+3,x),(u-w+1,k-4,u),(u-w+2,k,u-1),(q-2,hem-3,q)])
            l(P,(u+w-1,k-2,u,k+1,u+2,k+1),(q-w,hem-2,q,hem))
            l(P+2,(q-3,hem-2,q,hem-2))
            if clothes=='patch' and (side or s==1) and not back:
                b(N,u-2,k-3,u+1,k)
                b(N+2,u-2,k-3,u,k-1)
                p(W+1,u-2,k-2,u,k-3)
            if bag:
                b(K,q-r,hem,q+r,hem+1)
                b(P+1,q-r+1,hem,q+r-1,hem+1)
                b(P+2,q-r+1,hem,q,hem)
        if clothes in ('patch','petal'):
            if clothes=='patch' and side and passing and step*s<0:
                a(W,(q-3,hem,q+2,hem+1,v+2,f-3,v-2,f-6))
                a(W+1,(q-3,hem+1,q,hem+1,v+1,f-4,v-2,f-6))
                l(W+2,(q-2,hem+1,v-1,f-6))
                l(N+2,(q-3,hem+1,q,hem+3))
            elif clothes=='patch':
                stripe(W,[(q-2,hem+2,q+2),(v-2,f-4,v+2)])
                stripe(W+1,[(q-2,hem+2,q),(v-2,f-4,v)])
                b(N+1,v-2,f-8,v+2,f-7)
                b(N+3,v-2,f-8,v,f-8)
            else:
                l(P+2,(u-1,k,u-1,k+3,v-1,f-5))
        if clothes!='petal':
            # boot shaft & folded cuff
            st=f-{'patch':6,'duffle':13,'post':12,'vesper':12,'harvest':14}[clothes]
            top=round(v+(u-v)*min(1,(f-5-st)/max(1,f-5-k)))
            width=2 if child else 3
            tube(L,[(top,st,width),(v,f-6,width),(v,f-3,width-1)])
            stripe(L+1,[(top-width,st,top+1),(v-width,f-7,v+1),(v-width+1,f-4,v+1)])
            stripe(L+2,[(top-2,st,top-1),(v-2,f-7,v),(v-1,f-5,v-1)])
            l(L,(v-width,f-5,v,f-6,v+2,f-6))
            rim=N if clothes in ('post','vesper') else L
            b(K,top-width-1,st,top+width+1,st+3-int(child))
            b(rim+1,top-width-1,st+1,top+width,st+2-int(child))
            b(rim+2,top-width,st+1,top,st+2-int(child))
            if not child:
                p(rim+3,top-width,st+1)
                if clothes in ('vesper','harvest','duffle') and not back:
                    b(G,top,st+1,top+1,st+2)
                    p(G+2,top,st+1)
            if clothes=='post':
                l(W,(top-3,st+4,top+2,st+6),(v-3,f-6,v+2,f-8))
                p(W+1,top-2,st+4,v-1,f-7)
    if far:darken()
    upper=solid()
    shoe=foot(s,clothes,far)
    if not side and walk and not passing and (step*s>0)==back:
        for im in [upper,shoe]:
            img.paste(im)
            darken()
            im.paste(img)
    return flat(upper,shoe)

def trunk():
    start(shift,bob_y)
    if child:
        a(S,'-3 22 3 22 3 27 7 30 6 36 6 46 -6 46 -6 30 -3 27')
        a(S+1,'-3 25 2 25 2 29 5 31 4 41 5 45 -5 45 -5 31 -2 28')
        a(S+2,'-4 30 1 29 4 32 1 36 0 42 -3 43')
    else:
        r=6 if side else 8
        a(S,(-4,22,4,22,4,27,r,30,r,37,r-2,45,r,53,r-1,55,-r+1,55,-r,52,2-r,44,-r,34,-r,30,-4,27))
        a(S+1,(-3,24,3,24,3,28,r-1,31,r-1,36,r-3,44,r-1,51,r-3,54,1-r,54,1-r,50,3-r,44,1-r,35,1-r,30,-3,27))
        a(S+2,(-3,27,1,29,r-2,31,2,36,-1,39,0,47,-3,49,2-r,34,2-r,31,-3,29))
    return solid()
def armpos(s):
    size=1 if child else 0
    motion=step*s if walk and not passing else 0
    if side:
        motion*=-1
        x=-s
        el=-2+motion*(5-size)
        hand=(1 if s==1 else 3)+motion*(11-3*size)
        if passing:hand+=step*s
        reach=2*abs(motion)+int(motion>0)
    else:
        x=(7 if child else 9)*s+shift
        el=s*((11 if child else 13)+int(s<0))+shift
        hand=s*((11 if child else 14)+int(s<0)+int(motion<0))+shift
        toward=motion*(1 if back else -1)
        reach=int(toward>0)*(5 if not child else 3)+int(toward<0)
        if toward>0:
            hand-=s*(5 if not child else 4)
            el-=s
        elif toward<0:hand+=s
        elif not walk:
            hand-=s*int(s>0)
            el+=s*int(s>0 and not child)
            reach=int(s>0)
    y=(30 if child else 31)+bob_y
    elbow=(39 if child else 43)+bob_y-reach//2
    wrist=(46 if child else 54)+bob_y-reach
    return x,y,el,elbow,hand,wrist

def arm(s,cloth=None):
    x,y,u,k,v,f=armpos(s)
    start()
    t=2 if child else 3
    tube(S,[(x,y,t-1),(x,y+3,t),(u,k,t-1),(v,f,2)])
    stripe(S+1,[(x-t+1,y,x+1),(x-t,y+3,x+1),(u-t+1,k,u+1),(v-2,f,v+1)])
    stripe(S+2,[(x-t+1,y+1,x),(u-t+1,k,u),(v-2,f,v)])
    # Taper the thumb and define the curled fingers.
    a(S,(v-2,f-1,v+2,f-1,v+2,f+3,v+1,f+5-int(child),v-1,f+5-int(child),v-2,f+3))
    b(S+1,v-2,f,v+1,f+3)
    b(S+2,v-2,f,v,f+2)
    p(S+3,v-2,f,v-1,f)
    thumb=-s if not side else 1
    if back:thumb=s
    l(S,(v+thumb,f,v+3*thumb,f+1,v+3*thumb,f+3))
    l(S+2,(v+thumb,f,v+2*thumb,f+1,v+2*thumb,f+2))
    p(S,v,f+3,v+1,f+4)
    if not child:
        p(S+1,v-1,f+4,v-2,f+3,v+1,f+4)
        l(S,(v+thumb,f+1,v+2*thumb,f+2))
        p(S+2,v-1,f+3,v-2,f+2,v+2*thumb,f+1)
        p(S+3,v-2,f+1)
    if not side and walk and not passing and step*s*(1 if back else -1)<0:darken()
    if cloth in ('post','vesper'):
        b(L,v-2,f-2,v+2,f-1)
        b(L+2,v-2,f-2,v,f-1)
        p(G+1,v-1,f-2)
    if side and s<0:darken()
    return solid()

def sleeve(s,name):
    x,y,u,k,v,f=armpos(s)
    start()
    z={'harvest':W,'patch':N,'petal':M}.get(name,M)
    z3=z+3 if z!=W else W+2
    r=3 if child else 4
    if name in ('harvest','patch','post'):
        w=r+int(name=='harvest')
        h=k-2 if name=='harvest' else k
        mid=round((x+2*u)/3)
        if not side and name=='harvest':
            mid+=s
            a(W,(x-2,y-2,x+2,y-2,mid+4,y+1,mid+5,y+5,u+2,h-1,u-2,h-1,mid-5,y+5,mid-4,y+1))
        tube(z,[(x,y-2,2),(x,y,r),(mid,y+2,w),(u,h-4,w),(u,h-2,w-1),(u,h,r-1)])
        stripe(z+1,[(x-1,y-2,x+1),(x-r+1,y,x+2),(round((x+u)/2)-w,y+5,u+2),(u-w,h-3,u+1),(u-2,h,u+2)])
        stripe(z+2,[(x-1,y-1,x+1),(x-r+1,y+1,x+1),(u-w+1,h-4,u-1),(u-2,h-1,u-2)])
        l(z,(u+w-1,h-4,u+1,h-2,u+2,h-1),(u-w+1,h-2,u-2,h-1))
        l(z3,(x-1,y-1,x-3,y+1,x-3,y+2))
        if z==W:
            if not side:
                a(W+1,(mid-4,y+2,mid-2,y,mid+2,y,mid+4,y+2,mid+4,y+5,mid-4,y+5))
                a(W+2,(mid-4,y+4,mid-3,y+1,mid,y,mid+2,y+2,mid,y+6,mid-2,y+5))
                l(W,(mid+4,y+4,mid+3,y+6))
            l(W+1,(mid-w+1,y+2,mid-w+2,y,u-1,y),(mid+w-2,y+2,u+1,h-3))
            l(W,(u-w+1,h-2,u-2,h),(u+3,h-2,u+4,h-4))
            l(W+2,(mid-w+1,y+3,mid-w+2,y+2),(mid+2,y+2,mid+3,y+3))
            l(W,(u+1,h-1,u,h-4),(u-2,h-1,u-3,h-3))
            l(W+2,(u+1,h-4,u+2,h-6))
        if name=='post':
            a(z+1,(mid-w,y+3,mid-w+2,y,mid+1,y+3,mid-w+1,y+6))
            l(z+2,(mid-w+1,y+3,mid-w+2,y+1,mid-1,y+1))
            l(M+1,(u-w+1,h-4,u+1,h-5,u+2,h-6))
            l(M+3,(u-w+1,h-6,u-2,h-7))
        cuff=W if name!='harvest' else N
        b(K,u-r,h-2,u+r,h+1)
        b(cuff,u-r,h-1,u+r,h)
        b(cuff+1,u-r,h-1,u+1,h)
        b(cuff+2,u-r+1,h-1,u,h-1)
        if name=='harvest':
            p(G+2,u,h)
            b(N+1,v-2,f-2,v+2,f-1)
            p(G+2,v-1,f-2)
    else:
        bell=name=='vesper'
        w=5 if bell else r
        q=f-2
        tube(z,[(x,y-2,2),(x,y,r),(u,k-3,r),(u,k,r-1),(u,k+2,r),(v,q,w),(v,f-1,w-1)])
        stripe(z+1,[(x-2,y-2,x+1),(x-r,y,x+r-2),(u-r,k-3,u+r-2),(u-r+1,k,u+1),(u-r,k+2,u+r-2),(v-w,q,v+w-2),(v-w+1,f-1,v+2)])
        stripe(z+2,[(x-2,y-1,x+1),(x-r+1,y+1,x+1),(u-r+1,k-3,u),(u-r+1,k,u-1),(u-r+1,k+3,u+1),(v-w+1,q,v)])
        a(z+1,(u-r+1,k-2,u+1,k-4,u+2,k-3,u-1,k-2,u-1,k))
        l(z,(u+r-2,k-2,u,k+1,u+2,k+1),(u-r,k+1,u-2,k+2))
        l(z3,(x-1,y-1,x-r+1,y+1,x-r+1,y+3),(u-r+1,k+2,u-1,k+3))
        if name=='petal':
            l(N+2,(x-r,y+2,x+1,y+4,x+2,y+4))
            l(N+3,(x-r,y+1,x,y+3))
        cuff=N if name!='petal' else W
        drop=1 if bell else 0
        b(K,v-w,f-4,v+w,f-1+drop)
        b(cuff,v-w,f-3,v+w,f-1+drop)
        b(cuff+1,v-w,f-3,v+2,f-2+drop)
        b(cuff+2,v-w+1,f-3,v,f-2+drop)
        if bell:
            l(G+1,(v-w+1,f-1,v+3,f-1))
            p(G+2,v-2,f-1,v-3,f-1)
            b(N+1,v-1,f-6,v+1,f-4)
            p(G+2,v,f-5)
        else:
            p(G+2,v+1,f-2)
    if side and s<0:darken()
    return solid()

def stud(x,y):
    b(K,x-1,y-1,x+1,y+1)
    b(G+1,x-1,y-1,x,y)
    p(G+2,x-1,y-1)
    p(G,x+1,y)
def band(x,y,r,z,t=3):
    b(K,x-r,y,x+r,y+t+1)
    b(z,x-r,y+1,x+r,y+t)
    b(z+1,x-r+1,y+1,x+r-2,y+t)
    b(z+2,x-r+2,y+1,x+1,y+1)
    l(z,(x-r,y+t,x-r+1,y+t))
def belt(r):
    band(0,44,r,L)
    x=6 if side else -1
    if back:
        l(L,(3,46,5,46))
        b(L+2,-5,44,-4,48)
        b(L+2,4,44,5,48)
    else:
        b(K,x-2,44,x+3,48)
        b(G+1,x-2,44,x+2,48)
        b(L,x-1,45,x+1,47)
        l(G+2,(x-2,46,x-2,44,x,44))
        p(G+2,x+1,46)
def bow(x,y):
    a(K,(x-7,y-3,x-5,y-3,x,y-1,x+5,y-3,x+7,y-2,x+6,y+3,x+3,y+3,x+4,y+9,x+1,y+7,x,y+3,x-3,y+8,x-5,y+7,x-3,y+3,x-6,y+3))
    a(N+1,(x-6,y-2,x,y,x+6,y-2,x+5,y+2,x+2,y+1,x+3,y+7,x,y+2,x-4,y+6,x-2,y+1,x-5,y+2))
    l(N+3,(x-5,y+1,x-5,y-2,x-2,y),(x+1,y,x+4,y-1))
    b(N,x-1,y-1,x+1,y+1)
    p(N+2,x,y,x-1,y-1)
def coat_base(r,hem):
    a(M,(-r,30,-5,27,5,27,r,30,r+1,36,r-1,44,r+2,hem-2,r,hem,-r,hem,-r-2,hem-2,-r+1,44,-r-1,37))
    a(M+1,(-r,31,-5,28,5,28,r-1,31,r,36,r-2,44,r,hem-2,2,hem,-r,hem-1,-r-1,hem-3,-r+2,44,-r,36))
    a(M+2,(-r,31,-5,28,2,28,4,33,1,39,3,41,-2,43,-r+2,41,-r+1,37))
    a(M+2,(-r+3,45,-1,43,-2,hem-2,-r+1,hem-1,-r,hem-3))
    l(M+3,(-r+1,32,-r+2,35,-r+2,37),(-r+1,hem-3,-r+2,hem-6))
    l(M,(r,37,r-2,40,r-4,41),(r-1,42,r-4,43,r-1,43))
    l(M+1,(-r+2,39,-4,41,-1,41))

def duffle():
    r=7 if side else 9
    coat_base(r,59)
    a(M,'-2 56 1 57 2 59 -3 59')
    band(0,55,r+1,N,2)
    if side:
        l(K,'7 36 6 44 8 55')
        l(M+2,'6 37 5 44 7 55')
        l(N+2,'-7 52 -4 48 -3 48')
        l(K,'-6 53 -3 49')
        a(N,'-8 26 -6 25 4 25 8 28 8 31 5 34 1 32 -7 38 -11 35 -10 31')
        a(N+1,'-8 26 -4 26 6 27 7 30 4 32 0 30 -7 36 -10 34 -9 30')
        a(N+2,'-7 27 0 28 -4 31 -8 34 -9 32','2 28 7 28 6 30 3 30')
        l(N+3,'-8 30 -7 28 -5 28')
        l(N,'-8 35 -5 33 -4 32')
        stud(7,38)
    elif back:
        l(M,'0 35 0 56')
        l(M+3,'-8 51 -7 47')
        band(0,44,7,L,2)
        stud(-6,45)
        stud(6,45)
        a(K,'-10 29 -6 25 5 25 10 29 8 36 2 40 -1 41 -8 37')
        a(N,'-9 29 -6 26 5 26 9 29 7 36 0 40 -7 36')
        a(N+1,'-9 30 -5 26 5 26 8 30 5 35 0 38 -6 35')
        a(N+2,'-8 30 -6 27 4 27 6 29 1 31 -4 30 -3 33 -1 36 -6 34')
        l(N+3,'-8 31 -6 28 -3 28','-6 32 -4 34')
        l(N,'-1 35 3 32 6 32')
    else:
        l(K,'0 31 0 56 2 59')
        l(M+3,'-1 33 -1 54')
        for s in (-1,1):
            l(K,(9*s,46,5*s,50,5*s,51),(9*s,47,5*s,51))
            l(N+2,(9*s,45,5*s,49))
            p(G+2,7*s,47)
        for y in (37,43,49):
            b(L,-3,y-1,3,y+1)
            b(G+1,-2,y,2,y)
            p(G+2,-2,y-1,-1,y-1)
            p(L+2,3,y-1)
        a(K,'-11 30 -8 26 -5 25 5 25 9 27 10 31 6 34 0 36 -6 34')
        a(N,'-10 30 -8 26 -5 26 6 26 9 29 7 32 1 35 -5 33')
        a(N+1,'-10 29 -7 26 6 26 8 29 7 31 2 33 -4 32')
        a(N+2,'-9 29 -7 26 -2 26 4 28 -1 30 -4 30','-3 32 4 30 7 28 6 31 2 32')
        l(N+3,'-8 28 -6 27 -3 28','-5 30 -3 30')
        l(N,'-2 31 4 29 6 27')
        stud(3,32)

def skirt(kid=False):
    # bias the leading fold on each step
    y=40 if kid else 47
    h=(58-int(passing) if kid else 72)-bob_y//2
    u=(6 if kid else 8)-int(side)
    r=(11 if kid else 15)-int(side)
    t=(-2 if side else step) if walk else 0
    hi=(2 if walk else 0)
    a(M,(-u,y,u,y,u+3,y+5,r+t,h-3-hi,r-2+t,h-hi,1+t,h+1,-r+2+t,h,-r+t,h-3,-u-3,y+6))
    a(M+1,(-u,y,u-2,y,u+1,y+5,r-3+t,h-4-hi,r-5+t,h-1-hi,-r+2+t,h-1,-r+1+t,h-4,-u-2,y+6))
    a(M+2,(-u+1,y,-1,y,-2+t,h-6,-r+4+t,h-3,-r+1+t,h-6,-u-2,y+7))
    a(M+2,(2,y+3,5,y+5,7+t,h-6,5+t,h-2,2+t,h-3))
    a(M+1,(-4,y+4,-5+t,h-7,-9+t,h-3))
    a(M,(0,y+6,3+t,h-4,-1+t,h-2),(u,y+4,r-3+t,h-5,r-6+t,h-3))
    a(M+3,(-u,y+3,-u,y+8,-r+3+t,h-6,-r+2+t,h-6,-u-2,y+7))
    l(M+3,(-5,y+7,-7+t,h-8))
    # piped and lined scalloped hem
    for i in range(-r+1,r):
        j=h-round(2*(i/r)**4)-round(hi*max(0,i/r))
        if i in (-r+1,r-1):j-=1
        x=i+t
        cc=img.getpixel((x+ox,j+oy-5))
        lit=cc>=M+2
        p(W+int(i<r//2),x,j,x,j+1)
        p(M,x,j-1)
        b(N+int(i<r//2)+int(lit),x,j-4,x,j-2)
        p(N+2 if lit else N+1,x,j-4)
        if (i%6==0):
            p(G+2,x,j-3,x,j-5)
            p(G+1,x+1,j-4,x-1,j-4)
def harvest():
    skirt()
    r=7 if side else 9
    a(W,(-r,31,-6,28,5,28,r,31,r,39,-r,39))
    a(W+1,(-r,32,-4,28,4,28,r-1,32,r-1,38,-r,38))
    a(W+2,(-r,31,-5,28,1,30,4,34,0,37,-r+2,36))
    l(W,(-6,35,-4,37),(1,34,1,37),(4,36,6,34))
    a(N,(-r,34,0,37,r,34,r-1,45,0,48,-r+1,45))
    a(N+1,(-r,35,0,38,r-1,35,r-2,44,0,47,-r+2,44))
    a(N+2,(-r+1,36,-4,37,-5,43,-r+2,42))
    for i in [-1,1]:
        a(N,(i*6,28,i*r,29,i*(r-1),37,i*4,38))
        l(N+2,(i*6,29,i*5,36))
        stud(i*6,35)
    if back:
        band(0,43,8,N,3)
        bow(0,46)
    elif side:
        bow(-8,46)
    else:
        b(K,-3,38,3,45)
        b(L+1,-2,38,2,45)
        for y in (38,41):
            l(G+1,(-2,y,2,y+3),(2,y,-2,y+3))
            p(G+2,-2,y,2,y)
        stud(0,31)
        l(G+1,'-8 45 0 48 8 45')
        p(G+2,0,49,-2,47)

def bag():
    x=(-6 if side else -9 if back else 9)+int(walk and not side)*step
    y=49+int(passing)
    a(K,(x-5,y-3,x+4,y-4,x+6,y-2,x+6,y+7,x+4,y+9,x-4,y+9,x-5,y+7))
    b(L,x-4,y-2,x+5,y+7)
    b(L+1,x-3,y,x+4,y+7)
    b(L+2,x-3,y+1,x+1,y+6)
    b(L,x+3,y,x+3,y+7)
    a(K,(x-5,y-3,x+3,y-3,x+5,y-2,x+4,y+2,x-1,y+4,x-5,y+3))
    a(L+2,(x-4,y-2,x+3,y-2,x+4,y-1,x+3,y+1,x-1,y+3,x-4,y+2))
    b(L+3,x-4,y-2,x+1,y-1)
    b(L,x-2,y+2,x,y+5)
    stud(x-1,y+2)
def post():
    r=7 if side else 9
    coat_base(r,54)
    band(0,51,r+1,M,2)
    if side:
        a(K,'-3 29 1 30 -3 47 -8 50')
        a(L+2,'-3 30 0 30 -4 47 -7 49')
        a(N,'-8 26 6 26 8 29 6 34 -5 31 -8 33')
        a(N+2,'-7 27 7 28 6 31 -4 29 -6 31')
    else:
        if not back:
            a(K,'-4 30 5 30 0 40')
            a(W+1,'-3 30 4 30 0 38')
            l(W+2,'-2 33 0 36')
            l(M,'0 40 0 50')
            stud(0,41)
        else:
            l(M,'-7 33 -2 38 3 39')
            l(M+3,'-7 32 -4 35')
        s=-1 if back else 1
        a(K,(-10*s,30,-6*s,28,10*s,45,7*s,49))
        a(L+1,(-9*s,30,-6*s,29,9*s,45,7*s,48))
        l(L+3,(-9*s,30,7*s,47))
        l(L+2,(-8*s,30,8*s,46))
        for i in [0,1]:
            l(G+1,((-5+i)*s,35+i,(-2+i)*s,32+i))
        a(K,'-8 30 -7 26 -3 25 6 25 8 29 4 32 1 35 -3 33')
        a(N,'-8 29 -6 26 6 26 7 29 1 34 -3 32')
        a(N+1,'-8 29 -4 26 6 26 4 30 0 32 -4 31')
        a(N+2,'-7 28 -4 26 5 27 1 29 -3 30')
        l(N+3,'-6 28 -4 28 -2 29','0 31 4 29')
    belt(r)
def pennant():
    start(shift,bob_y)
    x=-7 if side else 7
    z=-(5 if walk else 1) if side else step*2*int(walk)
    a(N,(x-3,26,x+1,26,x,32,x-5+z,38,x-10+z,41,x-9+z,38,x-13+z,39,x-10+z,34,x-4,31))
    a(N+2,(x-3,27,x,27,x-4,34,x-8+z,37,x-11+z,37,x-9+z,35,x-5,33))
    l(N+3,(x-10+z,36,x-5,33))
    return solid()

def vesper():
    r=7 if side else 9
    t=(-2 if side else step) if walk else 0
    a(M,(-9,43,9,43,13+t,68,12+t,73,4,70,0,66,-10+t,75,-14+t,72))
    a(M+1,(-8,47,7,48,11+t,70,6+t,68,1,63,-10+t,73,-13+t,72))
    a(M+2,(-7,46,2,47,-2,61,-9+t,69,-11+t,69))
    a(M+3,(-6,52,-7,61,-11+t,68))
    a(M,(4,50,9+t,69,6+t,67),(-5,50,-6,63,-9+t,68))
    l(G+1,(-13+t,70,-10+t,72,-1,64),(5,69,11+t,71))
    coat_base(r,51)
    if back:
        l(M+1,'-10 48 -8 54 -4 52 3 52')
    if side:
        a(N,'-7 27 -3 26 6 26 8 32 6 37 8 49 5 57 4 43 2 32 -7 34')
        a(N+2,'-6 27 3 26 6 28 7 32 5 34 3 29 -7 31')
        l(G+1,'6 32 6 42 7 48 6 52')
        b(N+1,5,50,8,66)
        l(G+1,'7 51 7 67')
    else:
        a(N,'-10 31 -5 26 5 26 10 31 5 38 5 49 7 63 0 70 -7 63 -5 49 -5 38')
        a(N+1,'-9 31 -4 26 4 26 9 31 3 37 4 49 6 63 0 68 -6 63 -4 49 -4 37')
        a(N+2,'-8 30 -4 27 2 27 -2 35 -2 49 -4 62 -2 66 -6 63 -4 48 -4 36')
        a(M,'-5 28 5 28 0 36')
        a(M+2,'-3 29 3 29 0 33')
        l(G+1,'-9 31 -4 37 -4 48 -6 63 0 68 6 63 4 48 4 37 9 31')
        l(G+2,'-8 32 -6 34','-5 54 -6 61')
        l(G,'0 39 0 54')
        # wind rose
        a(G+1,'0 53 1 57 4 59 1 60 0 64 -1 60 -4 59 -1 57')
        l(G+2,'0 54 0 58 -3 59')
        p(W+2,0,59)
        p(G+2,-2,56,2,56,-2,62,2,62,0,51)
        if back:
            a(N,'-10 31 -7 26 7 26 10 31 0 42')
            l(G+1,'-9 31 0 40 9 31')
            l(N+2,'-9 30 -6 27 6 27 8 30 0 38 -8 31')
            stud(0,36)
        else:
            b(M,-5,25,5,28)
            l(G+2,'-5 26 -2 28 3 28 5 26')
            stud(0,36)
            stud(0,41)
    band(0,44,r,N,4)
    if not back and not side:
        b(K,-3,44,3,49)
        b(G+1,-2,44,2,49)
        b(G,-1,45,1,48)
        b(M+2,-1,46,1,47)
        p(W+2,-1,46)
def patch():
    r=6 if side else 7
    a(N,(-r,30,-4,27,4,27,r,30,r,42,-r,42))
    a(N+1,(-r,30,-4,28,4,28,r-1,31,r-1,41,-r+1,41))
    a(N+2,(-r,30,-2,28,4,30,2,34,-r,37))
    a(W,'-6 28 5 28 2 34 -1 32 -4 34')
    a(W+2,'-5 28 4 28 2 32 0 30 -3 32')
    if not side:
        for i in [-1,1]:
            x=i*6
            q=-x if back else i*4
            a(K,(x-2,28,x+1,28,q+2,39,q-1,39))
            l(M+1,(x,28,q+1,39))
            l(M+3,(x-1,29,q,39))
    else:
        l(M+3,'-2 28 3 39')
    b(M,-r,39,r,47)
    b(M+1,-r+1,39,r-1,45)
    a(M+2,(-r+1,39,2,39,0,45,-r+1,45))
    if not side and not back:
        l(W+1,'-5 30 -3 32 0 30 3 32 5 30')
        b(M+1,-1,30,1,33)
        stud(0,31)
        b(M,-5,35,5,42)
        b(M+2,-4,36,4,40)
        stud(-4,36)
        stud(4,36)
        b(M+1,-2,38,2,41)
        l(M+3,'-2 38 2 38')
        p(G+2,1,40)
    band(0,42,r,L,2)
    if not back:stud(r-2 if side else 0,43)
    l(M,'-1 48 0 45 2 48')
def petal():
    skirt(True)
    r=6 if side else 7
    a(M,(-r,30,-5,27,4,27,r,30,r-1,39,-r+1,39))
    a(M+1,(-r,31,-4,27,4,28,r-1,31,r-2,39,-r,39))
    a(M+2,(-r,30,0,28,4,33,1,37,-r+1,38))
    if back:
        a(W,'-7 28 7 28 6 34 0 36 -6 34')
        a(W+1,'-7 28 6 28 5 33 0 35 -5 33')
        l(W+2,'-6 29 -5 32 0 34 5 32')
    elif side:
        a(W,'-7 29 -3 27 6 27 6 33 2 34 -5 32')
        a(W+2,'-6 29 6 28 4 32 -1 32')
    else:
        a(W,'-7 29 -4 27 4 27 7 29 6 32 3 34 0 31 -3 34 -6 33')
        a(W+1,'-7 29 -4 27 4 27 6 29 5 32 3 33 0 30 -3 33 -6 32')
        a(W+2,'-6 29 -4 27 -1 29 -3 32 -5 32','1 29 4 27 6 29 3 32')
        stud(0,32)
        stud(0,36)
    band(0,38,r,N,2)
    if back:bow(0,40)
    elif side:bow(-6,40)
    else:
        a(W,'-5 43 5 43 6 50 4 52 -4 52 -6 50')
        a(W+1,'-5 43 5 43 5 50 3 51 -4 51 -6 49')
        a(W+2,'-4 43 2 43 0 49 -4 50')
        l(W,'-3 43 -3 46','3 43 3 46')
        p(N+2,2,49,3,48,4,49,3,50)
wardrobe={'adult':{'duffle':duffle,'harvest':harvest,'post':post,'vesper':vesper},
          'child':{'patch':patch,'petal':petal}}
def figure(name=None):
    limbs={}
    for s in (-1,1):
        limb=arm(s,name)
        limbs[s]=flat(limb,sleeve(s,name)) if name else limb
    parts=[]
    if side:parts.append(limbs[-1])
    if name=='post' and side:parts.append(pennant())
    order=(1,-1) if not side and walk and step<0 else (-1,1)
    parts.extend(leg(s,name) for s in order)
    parts.append(trunk())
    if not side:parts.extend(limbs.values())
    if name:
        start(shift,bob_y)
        wardrobe['child' if child else 'adult'][name]()
        parts.append(solid())
        if name=='post':
            if back:parts.append(pennant())
            start(shift,bob_y)
            bag()
            parts.append(solid())
    if side:parts.append(limbs[1])
    else:
        for s in (-1,1):
            limb=limbs[s].copy()
            limb.paste(0,(0,0,96,base+armpos(s)[3]-3))
            parts.append(limb)
    parts.append(head())
    return flat(*parts)

def export():
    DIR.mkdir(exist_ok=True)
    palettes()
    from PIL import ImageColor
    pal=[0,0,0]
    for group in colors.values():
        for v in next(iter(group.values())).split():
            pal.extend(ImageColor.getrgb('#'+v))
    for age,names in wardrobe.items():
        sheets={}
        def add(key,part):
            if key not in sheets:sheets[key]=Image.new('L',(672,384))
            sheets[key].paste(part,(96*f,128*v))
        for v in range(3):
            for f in range(7):
                setpose(age=='child',v,f)
                body=figure()
                add('body',body)
                body_px=np.asarray(body)
                for name in names:
                    dressed=np.array(figure(name))
                    keep=(dressed>=S)&(dressed<H)
                    assert not np.any((body_px!=0)&(dressed==0)),(name,v,f)
                    assert not np.any(keep&(body_px!=dressed)),(name,v,f)
                    # Preserve visible hands and face from the same bare base.
                    dyes=dressed>=W
                    adjacent=(np.roll(dyes,1,0)|np.roll(dyes,-1,0)|
                              np.roll(dyes,1,1)|np.roll(dyes,-1,1))
                    dressed[keep|((dressed==K)&(body_px==K)&~adjacent)]=0
                    add('outfit_'+name,Image.fromarray(dressed))
                for kind in ('keen','round'):add('eyes_'+kind,eyes(kind))
                for name in styles:
                    under,overhead=hair(name)
                    if name in ('ties','mane'):add('under_'+name,under)
                    add('hair_'+name,overhead)
        folder=DIR/age
        folder.mkdir(exist_ok=True)
        for k,im in sheets.items():
            im.putpalette(pal)
            im.save(folder/(k+'.png'),transparency=0)
if __name__=='__main__':export()
