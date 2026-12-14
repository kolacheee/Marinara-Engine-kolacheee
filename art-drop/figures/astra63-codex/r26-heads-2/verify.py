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
    "eyes_blink": set(range(10)) | {14},  # teeth survive the blink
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

def jaw(layer,tag):
    """Measure the exported silhouette, including ink, before hair covers it."""
    who,v,_=tag
    rows=layer[78:87]!=0
    assert rows.any(axis=1).all(),(tag,"missing jaw row")
    if v=="side":
        # A profile also contains the back of the skull. Measure the chin's
        # projection past the last neck skin column, keeping the nape pinned.
        right=95-rows[:,::-1].argmax(axis=1)
        assert (np.diff(right)<=0).all(),(tag,"profile jaw",right)
        depth=right[-1]-51
        if who in art.SQUARE:
            assert depth>10,(tag,"square profile",depth)
        elif who in art.CHILDREN:
            assert 0<depth<=8,(tag,"round profile",depth)
        else:
            assert 8<=depth<=10,(tag,"tapered profile",depth)
        return
    widths=rows.sum(axis=1)
    assert (np.diff(widths)<=0).all(),(tag,"jaw widens",widths)
    cheek,chin=widths[0],widths[-1]
    if who in art.SQUARE:
        assert cheek>28 and chin>=18,(tag,"square jaw",cheek,chin)
    elif who in art.CHILDREN:
        assert cheek>28 and 10<chin<18,(tag,"round jaw",cheek,chin)
    else:
        assert cheek<=28,(tag,"tapered width at 78",cheek)
        assert 8<=chin<=10,(tag,"tapered width at 86",chin)

def pin(face,guide,tag):
    _,v=tag
    a=face>0
    assert np.flatnonzero(a.any(axis=1))[[0,-1]].tolist()==[54,101],tag
    outside=a[:92]&~guide[:92]
    assert not outside.any(),(tag,"outside skull guide at y,x",np.argwhere(outside)[0])

    # The jaw's last ink is at 87. Check every exposed and hidden stub row,
    # including the pivot and the last skin row beneath the collar.
    inner=(face>=2)&(face<=5)
    assert inner[87].sum()==8,(tag,"neck under chin")
    for y in range(88,101):
        assert inner[y,44:52].all(),(tag,"neck skin",y)
        assert (face[y,[43,52]]==1).all() and a[y].sum()==10,(tag,"neck outline",y)
    assert (face[101,44:52]==1).all() and a[101].sum()==8,(tag,"bottom ink")
    check(inner,(tag,"continuous skin"))
    assert np.array_equal(a,ndi.binary_dilation(inner)),tag
    assert inner[75:101,44:52].all(),(tag,"chin/neck seam")
    for y in range(55,101):
        xs=np.flatnonzero(inner[y])
        assert len(xs) and len(xs)==xs[-1]-xs[0]+1,(tag,"internal ink",y)

    # The crown, temples and upper ears may move inward by just one pixel.
    # In profile keep checking the back of the skull past the jaw break.
    delta=0
    for y in range(54,88):
        x=np.flatnonzero(a[y])
        assert len(x)==x[-1]-x[0]+1,(tag,"skull gap",y)
        g=np.flatnonzero(guide[y])
        if y<77 or (v=="side" and y<=86):
            delta=max(delta,x[0]-g[0])
        if y<(79 if v=="side" else 77):
            delta=max(delta,g[-1]-x[-1])
        assert delta<=1,(tag,"off pin",y,delta)
    jaw(face,(*tag,"face"))
    return delta

def features(parts,v,who):
    tag=who,v
    face,op,sh,hair=(parts[k] for k in ("face","eyes","eyes_blink","hair_front"))
    # Compare both hair layers with the full guide envelope, including ears.
    y,x=np.nonzero(hair | parts["hair_rear"])
    left,right=(30,69) if v=="side" else (28,67)
    reach=max(54-y.min(),left-x.min(),x.max()-right)
    assert 8<=reach<=16 and y.max()<=120,(tag,"hair volume",reach)
    assert {6,7,8,9}<=set(np.unique(hair)),(tag,"hair shading")
    if v=="back":
        assert not op.any() and not sh.any(),tag
        return
    assert np.array_equal(op>0,sh>0) and not ((op!=0)&(face==0)).any(),tag
    assert np.array_equal(op[:86]>0,face[:86]>0) and not op[88:].any(),tag
    for key in ("eyes","eyes_blink"):
        jaw(parts[key],(*tag,key))
    brows=(op>=6)&(op<=9)
    assert brows.any() and np.array_equal(op[brows],sh[brows]),tag
    assert not hair[brows | (op>=10)].any(),(tag,"fringe covers eyes")
    assert not np.isin(sh,[10,11]).any() and not (sh[:78]==14).any(),tag
    change=op!=sh
    assert change.any() and not hair[change].any(),(tag,"obscured blink")
    assert not change[:69].any() and not change[78:].any(),tag
    for cols in ([slice(53,65)] if v=="side" else [slice(35,47),slice(49,61)]):
        assert brows[64:70,cols].sum()>=6,(tag,"brow")
        patch=op[69:77,cols]
        assert {1,10,11,14}<=set(np.unique(patch)),tag
        assert (patch==14).sum()>=4,(tag,"whites")
        lid=sh[71:77,cols]==1
        assert lid.sum()>=5 and ndi.label(lid,ALL)[1]==1,(tag,"lid")
        # A catchlight sits INSIDE an iris, beneath the lash. Require
        # dark iris or pupil to either side, with the lighter iris below.
        ys,xs=np.where(patch==14)
        glints=[(y,x) for y,x in zip(ys,xs) if y>0 and 0<x<patch.shape[1]-1
                and patch[y-1,x]==1 and patch[y,x-1] in (1,10)
                and patch[y,x+1] in (1,10) and 11 in patch[y+1:,x]]
        assert len(glints)==1,(tag,"glint",glints)
        y,x=glints[0]
        assert (patch[y-1]==1).sum()>=5 and 1 in patch[y,x-1:x+2],(tag,"lash/pupil")
        if who in art.CHILDREN:
            assert np.isin(patch,[10,11,14]).sum()>=24,(tag,"child eye size")
    if v=="front":
        # Brows are deliberately asymmetric, and catchlights stay towards
        # the same light source. Compare the iris/white envelope instead.
        eye=(op[69:77,:]>=10) | (change[69:77,:] & (op[69:77,:]==1))
        for half in (eye[:,:48],eye[:,48:]):
            for row in half:
                xs=np.flatnonzero(row)
                if len(xs): row[xs[0]:xs[-1]+1]=True
        assert np.array_equal(eye[:,:48],np.fliplr(eye[:,48:])),tag
        tip=np.flatnonzero(op.any(axis=1))[-1]
        assert tip==87 and (op[tip]>0).sum()<=(20 if who in art.SQUARE else 12),(tag,"chin")
        if who=="pip":
            assert (sh[80]==14).sum()>=5,(tag,"missing teeth")

def composite(parts,body,blink):
    # Rebuild from the disk indices, using array selections instead of paste.
    a=parts["hair_rear"]
    b=np.where(body,body,a)
    for key in ("face", "eyes_blink" if blink else "eyes", "hair_front"):
        part=parts[key]
        a=np.where(part,part,a)
        b=np.where(part,part,b)
        if key.startswith("eyes"):
            b[92:]=np.where(body[92:],body[92:],b[92:])
    return a,b

def verify():
    table=json.loads((ROOT/"ramps.json").read_text())
    assert table==art.ramps()
    layout=json.loads((ROOT.parent/"method"/"ramps.json").read_text())
    assert table.keys()==layout.keys()
    for k in layout:
        assert table[k]["ramps"].keys()==layout[k]["ramps"].keys(),k
        if layout[k]["start"]>=18: assert table[k]==layout[k]
    assert len(table["skin"]["ramps"])==6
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
    assert 1<=len(art.SQUARE)<=2 and "orin" in art.SQUARE
    assert set(art.SQUARE)<=set(art.CAST)-set(art.CHILDREN)
    assert all(art.CAST[w][1]!="pewter" for w in art.CHILDREN)
    paths={ROOT/"heads"/w/v/(k+".png") for w,v,k in product(art.CAST,art.VIEWS,SLOTS)}
    assert paths==set((ROOT/"heads").rglob("*.png"))
    refs={v:body_and_head(v) for v in art.VIEWS}
    assert {look[0] for look in art.CAST.values()}==set(table["skin"]["ramps"])
    for contours in (art.JAWS,art.PROFILES):
        assert set(contours)==set(art.CAST) and len(set(map(tuple,contours.values())))==9
    n=delta=0
    views={}
    for w,v in product(art.CAST,art.VIEWS):
        body,skull=refs[v]
        look=art.CAST[w]
        pal=art.palette(table,look)
        raw=art.drawings(w,v)
        parts={key:read(ROOT/"heads"/w/v/(key+".png"),raw[key],pal) for key in SLOTS}
        delta=max(delta,pin(parts["face"],skull,(w,v)))
        assert not ((parts["face"][92:]!=0)&(body[92:]==0)).any(),(w,v,"stub outside body")
        features(parts,v,w)
        disk={k:Image.fromarray(a) for k,a in parts.items()}
        for blink in (False,True):
            head,combo=composite(parts,body,blink)
            assert np.array_equal(combo,art.stack(disk,v,blink)),(w,v,blink,"paste order")
            check(head!=0,(w,v,blink,"head"))
            assert (combo[85:101,43:53]!=0).all(),(w,v,blink)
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
    with Image.open(ROOT/"faces-zoom.png") as z:
        assert z.size==(1728,1584) and z.mode=="RGB"
        assert z.tobytes()==art.zoom(views,table).tobytes(),"faces proof mismatch"
        for i,(w,look) in enumerate(art.CAST.items()):
            small=np.asarray(views[w,"front"])
            expected=art.palette(table,look)[small]
            expected[small==0]=art.GRAY
            x,y=i%3*576,i//3*528
            assert np.array_equal(z.crop((x,y,x+576,y+528)),expected[24:112].repeat(6,0).repeat(6,1))
    with Image.open(ROOT/"heads-sheet.png") as sheet:
        assert sheet.mode=="RGB" and sheet.size==(3456,1664)
        assert sheet.tobytes()==art.sheet(views,table).tobytes(),"preview mismatch"
        for i,(w,look) in enumerate(art.CAST.items()):
            for j,v in enumerate(art.VIEWS):
                small=np.asarray(views[w,v])
                expected=art.palette(table,look)[small]
                expected[small==0]=art.GRAY
                x=432+(3*i+j)*96
                assert np.array_equal(sheet.crop((x,1536,x+96,1664)),expected)
                x,y=1152*(i%3)+j*384,512*(i//3)
                enlarged=expected.repeat(4,0).repeat(4,1)
                assert np.array_equal(np.asarray(sheet.crop((x,y,x+384,y+512))),enlarged)
                assert not small[:22].any()
    print(f"PASS  {len(paths)} 8-bit layers, closed ink and silhouettes, 27 skulls inside guides, max pinned inset {delta} px")
    print("PASS  27 necks (8 skin + 2 ink through row 100), jaw widths at 78 and 86, profile chins")
    print(f"PASS  {n} shoulder stacks (open and blink), 27 previews at 4x and 1x, 9 front portraits at 6x")

if __name__=="__main__":
    verify()
