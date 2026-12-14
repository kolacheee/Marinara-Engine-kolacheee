"""Run from any directory with Pillow, NumPy and SciPy installed."""
import json
from itertools import product
import numpy as np
from PIL import Image, ImageSequence
from scipy import ndimage
import compose as c
import draw as d

def same(a,b):
    return a.size==b.size and a.mode==b.mode and a.tobytes()==b.tobytes()

def layers():
    for path in c.DIR.glob('*/*.png'):
        with Image.open(path) as im:
            assert im.mode=='P' and im.info.get('transparency')==0, path
            assert im.size==(672,384) and 0<=im.getextrema()[0]<=im.getextrema()[1]<=32,path
    n=0
    for age,outfits in [('adult',c.ADULT),('child',c.CHILD)]:
        heights=[]
        for v,f in product(range(3),range(7)):
            def indices(key):
                return np.asarray(c.layer(age,key))[128*v:128*(v+1),96*f:96*(f+1)]
            d.setpose(age=='child',v,f)
            body=indices('body')
            assert np.array_equal(body,np.asarray(d.figure()))
            # Compare the source poses with the saved, independently stacked parts.
            for dress in outfits:
                cloth=indices('outfit_'+dress)
                assert not np.any((cloth>=d.S)&(cloth<d.H))
                dressed=np.where(cloth,cloth,body)
                assert np.array_equal(dressed,np.asarray(d.figure(dress)))
                for style,eyes in product(c.STYLES,c.EYES):
                    stack=dressed
                    if style in ('mane','ties'):
                        stack=np.where(stack,stack,indices('under_'+style))
                    for layer in ['eyes_'+eyes,'hair_'+style]:
                        part=indices(layer)
                        stack=np.where(part,part,stack)
                    desc=age,dress,style,eyes,v,f
                    alpha=stack>0
                    _,count=ndimage.label(alpha,structure=np.ones((3,3)))
                    assert count==1,desc
                    assert not alpha[:,[0,-1]].any() and not alpha[0].any(),desc
                    rows=np.flatnonzero(alpha.any(axis=1))
                    assert rows[-1]==124,desc
                    h=int(125-rows[0])
                    heights.append(h)
                    assert 70<=h<=76 if age=='child' else 88<=h<=96,desc
                    # The jaw, neck, collar and spine form a continuous core.
                    y=d.base+d.bob_y
                    assert alpha[y+10:y+35,46:51].all(),desc
                    # At both levels just above the raised sole there must be air
                    # separating its silhouette from the grounded leg.
                    y=d.base+min(d.legpose(s)[-1] for s in (-1,1))
                    for row in alpha[y-2:y]:
                        assert np.sum(np.diff(np.r_[0,row,0].astype(int))==1)==2,desc
                    n+=1
        print(age,'height range',min(heights),max(heights))
    print(n,'layer combinations and poses checked')

def exports():
    looks=json.loads((c.ROOT/'looks.json').read_text())
    assert [i['age'] for i in looks]==['adult']*15+['child']*5
    assert {i['skin'] for i in looks}==set(c.options('skin'))
    assert 'pearl' not in [i['hair'] for i in looks[15:]]
    sheets=[c.compose(**look) for look in looks]
    atlas=Image.open(c.ROOT/'folk.png')
    assert atlas.mode=='RGBA' and atlas.size==(6720,3072)
    counts=[]
    roster=Image.open(c.ROOT/'roster.png')
    expected=Image.new('RGB',(1200,222),c.GRAY)
    for i,im in enumerate(sheets):
        counts.append(len(im.getcolors(34))-1)
        assert counts[-1]<=32
        assert set(np.unique(np.asarray(im)[:,:,3]))=={0,255}
        x,y=i%5*1344,i//5*768
        assert same(c.scaled(im,2),atlas.crop((x,y,x+1344,y+768))),i
        for v in c.VIEWS:
            poses=[c.cell(im,v,f).tobytes() for f in c.FRAMES]
            assert len(set(poses))==7-int(v=='back')
            assert (poses[0]==poses[2])==(v=='back')
        front=c.cell(im,'front','idle')
        expected.paste(front,(i*60-18,2),front)
    for i,k in enumerate([c.SHOW[0],c.SHOW[-1]]):
        for v,view in enumerate(c.VIEWS):
            for f,frame in enumerate(c.FRAMES[3:]):
                pose=c.cell(sheets[k],view,frame)
                expected.paste(pose,(i*600+v*200+f*48-20,112),pose)
    assert same(c.scaled(expected,3),roster)
    gif=Image.open(c.ROOT/'walk.gif')
    assert gif.n_frames==4 and gif.info['loop']==0
    for j,f in enumerate(ImageSequence.Iterator(gif)):
        frame=f.convert('RGB')
        for i,k in enumerate(c.SHOW):
            for r,name in enumerate(c.VIEWS):
                pose=c.cell(sheets[k],name,c.FRAMES[3+j])
                cut=Image.new('RGB',(62,104),c.GRAY)
                cut.paste(pose,(-17,-23),pose)
                assert same(frame.crop((186*i,312*r,186*i+186,312*r+312)),c.scaled(cut,3))
    print('420 atlas cells, 44 roster poses and 72 GIF poses match. Opaque colours per look:',min(counts),max(counts))

if __name__=='__main__':
    layers()
    exports()
