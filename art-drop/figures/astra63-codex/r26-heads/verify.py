"""Audit the written layers, guide registration, recoloured stacks and sheet."""
from itertools import product
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

import draw_heads as art

ROOT = Path(__file__).resolve().parent
ALL = np.ones((3,3),bool)
SLOTS = {
    "face": {0,1,2,3,4,5},
    "eyes": set(range(12)) | {14},
    "eyes_blink": set(range(10)),
    "hair_front": {0,1,6,7,8,9,15,16,17},
    "hair_rear": {0,1,6,7,8,9,15,16,17},
}

def check(mask, tag):
    """Require one 4-connected foreground and a flood-fillable exterior."""
    assert ndi.label(mask)[1]==1, (tag,"split or missing")
    holes=ndi.binary_fill_holes(mask)&~mask
    assert not holes.any(), (tag,"hole at y,x",np.argwhere(holes)[0])
    assert not mask[:,[0,-1]].any() and not mask[0].any(), (tag,"clipped")

def read(path, raw, pal):
    key=path.stem
    with Image.open(path) as im:
        assert im.size==(96,128) and im.mode=="P" and im.format=="PNG",path
        assert path.read_bytes()[24:26]==bytes((8,3)),(path,"expected indexed, 8 bit")
        assert im.info.get("transparency")==0 and im.getpalette()==pal.flatten().tolist(),path
        a=np.array(im)
        rgba=np.array(im.convert("RGBA"))
        assert a.dtype==np.uint8 and set(np.unique(a))<=SLOTS[key],path
        assert np.array_equal(rgba[:,:,3],(a!=0)*255),path
        assert np.array_equal(rgba[:,:,:3],pal[a]),path
    # Compute the exterior independently of the drawing routine. Each raw
    # interior (including any deliberate ink marks) must be left untouched.
    source=np.asarray(raw)
    inside=source!=0
    m=a!=0
    if not m.any():
        assert not inside.any() and (key=="hair_rear" or
            (path.parent.name=="back" and key in ("eyes","eyes_blink"))),path
        return a
    check(inside,(path,"before ink"))
    check(m,path)
    assert not m[-1].any(),path
    rim=~inside & ndi.maximum_filter(inside,footprint=ndi.generate_binary_structure(2,1))
    assert np.array_equal(m,inside|rim) and (a[rim]==1).all(),(path,"incorrect contour")
    assert np.array_equal(a[inside],source[inside]),(path,"paint changed")
    outer=m & ~ndi.binary_erosion(m)
    assert np.all(a[outer]==1) and ndi.label(outer,ALL)[1]==1,(path,"broken outer line")
    assert ndi.label(rim,ALL)[1]==1,(path,"split ink")
    assert not (inside & ~ndi.binary_fill_holes(rim)).any(),path
    return a

def body_and_head(v):
    ref=np.array(Image.open(ROOT.parent/"ref"/f"guide-{v}.png"))
    mask=ref[:,:,3]==255
    assert mask.shape==(128,96) and set(np.unique(ref[:,:,3]))=={0,255}
    # Select the centre run at each height. The shoulder islands at rows
    # 88..91 are independent of the head even where the gap is narrow.
    skull=np.zeros_like(mask)
    for y in range(54,92):
        lab,_=ndi.label(mask[y])
        assert lab[48]
        skull[y]=lab==lab[48]
    body=np.zeros(mask.shape,np.uint8)
    keys=[(33,19,20),(103,51,51),(161,99,83),(223,171,125),(236,198,159)]
    for slot,col in enumerate(keys,1):
        body[mask & ~skull & (ref[:,:,:3]==col).all(axis=2)]=slot
    assert np.array_equal(body!=0,mask&~skull)
    assert np.array_equal(body,np.asarray(art.shoulders(v))),v
    return body,skull

def pin(face,guide,tag):
    a=face>0
    assert np.flatnonzero(a.any(axis=1))[[0,-1]].tolist()==[54,100],tag
    assert a[85:101,40:57].all() and (face[86:100,42:54]>=2).all(),(tag,"neck")
    assert np.flatnonzero(a[100]).tolist()==list(range(40,57)),tag
    delta=0
    for y in range(54,92):
        x=np.flatnonzero(a[y])
        g=np.flatnonzero(guide[y])
        assert len(x)==x[-1]-x[0]+1,(tag,"skull gap",y)
        delta=max(delta,int(max(abs(x[0]-g[0]),abs(x[-1]-g[-1]))))
        assert delta<=1,(tag,"off pin",y)
    return delta

def features(parts,v,who):
    tag=who,v
    face,op,sh,hair=(parts[k] for k in ("face","eyes","eyes_blink","hair_front"))
    if v=="back":
        assert not op.any() and not sh.any(),tag
        return
    assert np.array_equal(op>0,sh>0) and not ((op!=0)&(face==0)).any(),tag
    brows=(op>=6)&(op<=9)
    assert brows.any() and np.array_equal(op[brows],sh[brows]),tag
    assert not hair[brows | (op>=10)].any(),(tag,"fringe covers eyes")
    assert not np.isin(sh,[10,11,14]).any(),tag
    change=op!=sh
    assert change.any() and not hair[change].any(),(tag,"obscured blink")
    assert not change[:69].any() and not change[78:].any(),tag
    for cols in ([slice(53,65)] if v=="side" else [slice(35,47),slice(49,61)]):
        patch=op[70:77,cols]
        assert {1,10,11,14}<=set(np.unique(patch)),tag
        assert (patch==14).sum()>=3,(tag,"whites")
        assert (sh[72:76,cols]==1).sum()>=5,(tag,"lid")
        y=np.where(patch==11)[0][0]
        x=int(np.median(np.where(np.isin(patch[y],[10,11]))[0]))
        assert patch[y-1,x]==1,(tag,"pupil")
        assert patch[(3 if who in ('bram','silas') else 2),x]==14,(tag,"catchlight")
    if v=="front":
        for frame in (op,sh):
            marks=np.where((frame==1)|(frame>=6),frame,0)
            assert np.array_equal(marks[66:77,37:46], np.fliplr(marks[66:77,50:59])),tag

def composite(parts,body,blink):
    # Rebuild from the disk indices, using array selections instead of paste.
    a=parts["hair_rear"]
    b=np.where(body,body,a)
    for key in ("face", "eyes_blink" if blink else "eyes", "hair_front"):
        part=parts[key]
        a=np.where(part,part,a)
        b=np.where(part,part,b)
        if key=="face":
            b[92:]=np.where(body[92:],body[92:],b[92:])
    return a,b

def verify():
    table=json.loads((ROOT/"ramps.json").read_text())
    assert table==art.ramps()
    for name,start,length,n in (("ink",1,1,1),("skin",2,4,6),("hair",6,4,8),("iris",10,2,5),
                              ("linen",12,3,1),("metal",15,3,1),("coat",18,4,1),
                              ("trim",22,4,1),("trousers",26,3,1),("leather",29,4,1)):
        entries=table[name]["ramps"]
        assert table[name]["start"]==start and len(set(map(tuple,entries.values())))>=n,name
        for ramp in entries.values():
            assert len(ramp)==length,name
            rgb=np.array([list(bytes.fromhex(c.removeprefix("#"))) for c in ramp])
            assert (np.diff(rgb@[0.2126,0.7152,0.0722])>0).all(),(name,ramp)
    assert len(table["iris"]["ramps"])==5
    assert len(art.CAST)==9 and len(art.CHILDREN)==3
    assert all(art.CAST[w][1]!="pewter" for w in art.CHILDREN)
    paths={ROOT/"heads"/w/v/(k+".png") for w,v,k in product(art.CAST,art.VIEWS,SLOTS)}
    assert paths==set((ROOT/"heads").rglob("*.png"))
    refs={v:body_and_head(v) for v in art.VIEWS}
    n=delta=0
    views={}
    for w,v in product(art.CAST,art.VIEWS):
        body,skull=refs[v]
        look=art.CAST[w]
        pal=art.palette(table,look)
        raw=art.drawings(w,v)
        parts={key:read(ROOT/"heads"/w/v/(key+".png"),raw[key],pal) for key in SLOTS}
        delta=max(delta,pin(parts["face"],skull,(w,v)))
        features(parts,v,w)
        disk={k:Image.fromarray(a) for k,a in parts.items()}
        for blink in (False,True):
            head,combo=composite(parts,body,blink)
            assert np.array_equal(combo,art.stack(disk,v,blink)),(w,v,blink,"paste order")
            check(head!=0,(w,v,blink,"head"))
            assert (combo[85:101,40:57]!=0).all(),(w,v,blink)
            assert not ((body!=0)&(combo==0)).any()
            if not blink: views[w,v]=Image.fromarray(combo)
            for tone in table["skin"]["ramps"]:
                swap=art.palette(table,(tone,*look[1:]))
                im=art.indexed(Image.fromarray(combo),swap)
                raster=np.asarray(im.convert("RGBA"))
                check(raster[:,:,3]>0,(w,v,blink,tone))
                assert np.array_equal(raster[:,:,3],(combo!=0)*255)
                assert np.array_equal(raster[:,:,:3],swap[combo])
                assert (combo==4).any()
                n+=1
    with Image.open(ROOT/"heads-sheet.png") as sheet:
        assert sheet.mode=="RGB" and sheet.size==(3024,1448)
        assert sheet.tobytes()==art.sheet(views,table).tobytes(),"preview mismatch"
        for i,(w,look) in enumerate(art.CAST.items()):
            for j,v in enumerate(art.VIEWS):
                small=np.asarray(views[w,v])
                expected=art.palette(table,look)[small]
                expected[small==0]=art.GRAY
                x=216+(3*i+j)*96
                assert np.array_equal(sheet.crop((x,1320,x+96,1448)),expected)
                x,y=1008*(i%3)+j*336,440*(i//3)+40
                enlarged=expected[22:122,6:90].repeat(4,0).repeat(4,1)
                assert np.array_equal(np.asarray(sheet.crop((x,y,x+336,y+400))),enlarged)
                assert not small[:22].any()
    print(f"PASS  {len(paths)} 8-bit layers, closed ink and silhouettes, 27 skulls, max deviation {delta} px")
    print(f"PASS  {n} shoulder stacks (open and blink), 27 previews at 4x and 1x")

if __name__=="__main__":
    verify()
