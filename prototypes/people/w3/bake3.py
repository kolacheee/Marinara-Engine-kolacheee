"""bake looks made of old and new layers: bake3.py <out dir> <looks.json> [ids]
look: face|head, hair, beard, orn[], hat, wear[] (glasses...), outfit, back[] (tails, wings: "x-..." maps, "tfox:2" = main colour as family 2)"""
import sys,os; sys.path[:0]=['/home/user/ow/spr','/home/user/ow/spr/w3']
from bake import *; import pickle,glob; from coarse import *; import racefaces
W='/home/user/ow/spr/w3/'; xm=pickle.load(open(W+'xmeta.pkl','rb')); hm=pickle.load(open(W+'hmeta.pkl','rb')); VS=('front','side','back'); AY,AX=heads.AY,heads.AX
def fin(ct,s,i,n,b):
    v=VS[i] if s=='stand' else s[5:]; p=bodies.META[r34.meta_name(n if '-' in n else 'zz',s)][i]; x,y=p[0]-48,p[1]-56; kid=n.startswith('kid') or n.startswith('gnome'); c,t=ct; c=c.copy(); t=t.copy()
    # bare skin only where there is bare skin: a tan patch on a sleeve is cloth
    m=c==1; l,k=ndi.label(m,np.ones((3,3))); near=ndi.binary_dilation(b==1,np.ones((3,3)),iterations=2); ks=[q for q in np.unique(b) if q not in(0,1,9)]
    if k and ks:
        D=np.stack([ndi.distance_transform_edt(b!=q) for q in ks]); cl=np.array(ks)[D.argmin(0)]
        for j in range(1,k+1):
            q=l==j; q2=q&~near
            if (q&near).sum()<.35*q.sum(): c[q]=cl[q]
            elif q2.any(): c[q2]=cl[q2]
    if n.endswith('ruqun'): c[(c==1)&(np.arange(200)[:,None]>150)]=6
    t[(c==1)&(t==0)]=1
    if n.endswith('blouse'):   # a white fleck on the skirt
        l,k=ndi.label(c==8,np.ones((3,3)))
        for j in range(1,k+1):
            q=l==j; o=ndi.binary_dilation(q,np.ones((3,3)))&~q
            if q.sum()<=30 and (c[o]==4).mean()>.6: c[q]=4; t[q]=2
    for q0 in((5,6,7) if n.endswith('raincoat') else (5,7)):      # a badge or a glow that the plan did not have there
        if not (b==q0).any(): w=c==q0
        else: w=(c==q0)&~ndi.binary_dilation(b==q0,np.ones((3,3)),iterations=9)
        l,k=ndi.label(c==q0,np.ones((3,3)))
        for j in range(1,k+1):
            q=l==j
            if q.sum()>6 and (q&w).sum()>.7*q.sum() and ks:
                rest=[z for z in ks if z!=q0]; D2=np.stack([ndi.distance_transform_edt(b!=z) for z in rest]); c[q]=np.array(rest)[D2.argmin(0)][q]; t[q]=2
    k=.7 if kid else 1; return grain(*droop(c,t,v,x,y,2*k,9*k,int(52*k)))
def near_plan(ct,b,r=3):   # the legs of beasts: a colour stays where the plan has it, stray flecks and holes become what is round them
    c,t=ct[0].copy(),ct[1].copy(); ks=[q for q in np.unique(b) if q not in(0,9)]; D=np.stack([ndi.distance_transform_edt(b!=q) for q in ks]); cl=np.array(ks)[D.argmin(0)]; m=(c>0)&(c!=9)
    for k in np.unique(c[m]):
        bad=(c==k)&((D[ks.index(k)]>r) if k in ks else True); c[bad]=cl[bad]
    inn=(c==9)&~ndi.binary_dilation(c==0,np.ones((3,3)),iterations=2); l,n=ndi.label(inn,np.ones((3,3)))
    if n: sz=ndi.sum(inn,l,range(n+1)); q=inn&(sz[l]<=40); c[q]=cl[q]; t[q]=0
    T=np.stack([ndi.uniform_filter(((t==k)&(c>0)&(c!=9)).astype(np.float32),5) for k in range(4)]); t=np.where((c>0)&(c!=9),T.argmax(0),t); return c.astype(np.uint8),t.astype(np.uint8)
def new_maps(only=None):
    for f in glob.glob(W+'maps/*.pkl'):
        n=os.path.basename(f)[:-4]
        if only is not None and n not in only and n[2:].replace('-','_') not in only: continue
        if n.startswith('x-'):
            if not xm[n[2:]].get('body'): continue
            n=n[2:].replace('-','_')
        T=pickle.load(open(f,'rb'))[0]; g=os.path.basename(f); B0=pickle.load(open(W+('xbase/'+g[2:] if g.startswith('x-') else 'base/'+g),'rb'))
        for s,k in (('stand',3),('walk-front',4),('walk-side',4),('walk-back',4)): r34.B[(n,s)]=[fin(near_plan(T[s,i],B0[s,i][0]) if g[:2]=='x-' or (n=='peasant' and (s,i)==('stand',2)) else T[s,i],s,i,n,B0[s,i][0]) for i in range(k)]
def hp(n):   # a new head layer on the head canvas
    if n not in HP: T=pickle.load(open(W+f'hmaps/{n}.pkl','rb')); HP[n]={v:tuple(np.concatenate([x,np.zeros((160-x.shape[0],96),x.dtype)]) for x in grain(*T[v])) for v in T}; HP[n]=racefaces.setface(n,HP[n]); _bk(n)
    return HP[n]
HP={}
def _bk(n):   # no face on the back of a crystal
    if n=='crystal': c,t=HP[n]['back'][:2]; i=ndi.binary_erosion(c>0,iterations=3)&((c==9)|(c==10)|(c==11)|(c==12)); HP[n]['back']=(np.where(i,1,c).astype(np.uint8),np.where(i,1,t).astype(np.uint8))+tuple(HP[n]['back'][2:])
_ch=heads.colour_head
def colour_head(h,p,eye):
    im=_ch(h,p,eye); c,t=h
    for k in(3,4,6,7,8):
        for j in range(4): im[(c==k)&(t==j)]=(*p[k][j+1],255)
    im[(c==11)&(t>1)]=(*eye,255); return im
heads.colour_head=colour_head
_cb=bodies.colour_body
def colour_body(cell,p):
    im=_cb(cell,p); c,t=cell[:2]; y0=bodies.YTOP if hasattr(bodies,'YTOP') else 56
    for k in(2,13):
        for j in range(4): im[y0:y0+c.shape[0],48:144][(c==k)&(t==j)]=(*p[k][j+1],255)
    return im
bodies.colour_body=colour_body
_sw=bodies.sway_head
bodies.sway_head=lambda h,s: _sw(h,s) if s and (h[0]==2).any() and not (h[0]==13).any() else h      # only hair sways
def keepline(c,t,near=1):   # only the dark line that belongs to a coloured piece
    m=(c>0)&(c!=9); l,n=ndi.label(m,np.ones((3,3))); sz=ndi.sum(m,l,range(n+1)) if n else np.zeros(1); m&=np.asarray(sz)[l]>=8
    ok=m|((c==9)&ndi.binary_dilation(m,np.ones((3,3)),iterations=2*near)); return np.where(ok,c,0),np.where(ok,t,0)
def plug(c,t):   # pinholes in the hair
    h=ndi.binary_fill_holes(c>0)&(c==0); l,n=ndi.label(h); sz=ndi.sum(h,l,range(n+1)) if n else [0]; q=h&(np.asarray(sz)[l]<=16); return np.where(q,2,c).astype(np.uint8),np.where(q,1,t).astype(np.uint8)
def calm(c,t,k):   # a scribble of dark dots inside a mass of hair is a deep strand
    inn=(c==9)&~ndi.binary_dilation(c==0,np.ones((3,3)),iterations=2); l,n=ndi.label(inn,np.ones((3,3))); c=c.copy(); t=t.copy()
    if n: sz=ndi.sum(inn,l,range(n+1)); q=inn&(sz[l]<=60); c[q]=k; t[q]=0
    return c,t
def crown(c,t,brim=False):   # a hat is one piece: bits drawn over the face below it go
    if brim:
        w=((c>0)&(c!=9)).sum(1); r=int(np.nonzero(w>=w.max()-4)[0].max()); c=c.copy(); c[r+4:]=0
    m=(c>0)&(c!=9); l,n=ndi.label(m,np.ones((3,3)))
    if n<2: return c,t
    sz=ndi.sum(m,l,range(n+1)); b=int(np.argmax(sz)); low=np.nonzero(l==b)[0].max(); ok=np.zeros(c.shape,bool)
    for j in range(1,n+1):
        if np.nonzero(l==j)[0].mean()<=low-3: ok|=l==j
    return keepline(np.where(ok|(c==9),c,0),t)
def strands(n):
    k=hm[n]['kind']; o={v:keepline(*hp(n)[v]) for v in VS}
    if k=='hair': o={v:calm(*plug(*o[v]),2) for v in VS}
    if n in CROWNS: o={v:crown(*o[v],n in('fedora','straw','tophat','kettlehat','conical','wizardhat')) for v in VS}
    return {v:o[v]+(0,) for v in VS}
CROWNS=('fedora','cloche','flatcap','ballcap','beanie','conical','straw','cowboy','turban','tophat','peaked','hardhat','kettlehat','wizardhat')
n_full=lambda h: h in('spacehelm','trooperhelm','riothelm','knighthelm','hoodup','headscarf')
def mk3(L):
    key=json.dumps([L.get(k) for k in('face','head','hair','beard','orn','hat','wear')])
    if key in r34.H: return key
    orn=L.get('orn',[]); old=[o for o in orn if o in ORN]; fresh=[o for o in orn if o not in ORN]; hat=L.get('hat'); q=hm.get(hat,{})
    if L.get('head'): h={v:hp(L['head'])[v] for v in VS}; hair=None; h['_behind']=True
    else:
        hn=L.get('hair')
        if hn and hn not in Hh: Hh[hn]=strands(hn)
        blank={v:(np.zeros((160,96),np.uint8),np.zeros((160,96),np.uint8),0) for v in VS}; H_=Hh[hn] if hn else blank
        if hat:
            K=strands(hat); H_={v:tuple(x.copy() if hasattr(x,'copy') else x for x in H_[v]) for v in VS}
            for v in VS:
                hc=H_[v][0]; kc=(K[v][0]>0)&(K[v][0]!=9)
                if q.get('cover') or n_full(hat): hc[:]=0
                elif not q.get('over') and hat!='gasmask':
                    ys=np.where(kc.any(0),kc.shape[0]-1-kc[::-1].argmax(0),-1); lo=ys[ys>=0]
                    if len(lo):
                        a,b=np.nonzero(ys>=0)[0][[0,-1]]; edge=np.interp(np.arange(96),np.nonzero(ys>=0)[0],ys[ys>=0]); 
                        rim=int(np.percentile(lo,60)); edge=np.minimum(edge,rim+2)
                        for x in range(96): hc[:int(edge[x]) if a<=x<=b else max(0,rim-6),x]=0
        h=split.combine(F[L['face']],H_,Bd[L['beard']] if L.get('beard') else None,[(o,ORN[o]) for o in old]); key_fit.backfill(h)
        for v in ('front','side'):
            c,t=h[v][:2]; z=ndi.binary_opening((c==2)&(t==0),np.ones((6,6))); z[AY-4:]=False; h[v]=(c,np.where(z,1,t))+tuple(h[v][2:])
    for n in fresh+([hat] if hat else [])+L.get('wear',[]):
        if n in racefaces.WEAR: racefaces.wear(n,h); continue
        K=strands(n)
        for v in VS:
            c,t=h[v][:2]; kc,kt=K[v][:2]; m=kc>0
            if n in('ocat','ofox','obunny') and v=='front': pass
            h[v]=(np.where(m,kc,c).astype(np.uint8),np.where(m,kt,t).astype(np.uint8))+tuple(h[v][2:])
    r34.H[key]=h; return key
BK={}
def whole(c,t):   # slivers left at the edge of the picture are no part of a wing
    l,n=ndi.label(c>0,np.ones((3,3)))
    if n<2: return c,t
    sz=ndi.sum(c>0,l,range(n+1)); ok=np.asarray(sz)[l]>=.08*max(sz); return np.where(ok,c,0).astype(np.uint8),np.where(ok,t,0).astype(np.uint8)
def layer(spec):
    n,_,m=spec.partition(':'); mp=dict((int(a),int(b)) for a,b in (x.split('>') for x in m.split(','))) if m else {}
    if n not in BK: BK[n]={k:whole(*grain(*x,keep=n[0]=='w')) for k,x in pickle.load(open(W+f'maps/x-{n}.pkl','rb'))[0].items()}
    return {k:(np.vectorize(lambda c:mp.get(c,c),otypes=[np.uint8])(c),t) for k,(c,t) in BK[n].items()}
def paste(a,lay,front,dy=0):
    c,t=lay; z=np.where(c>0,c.astype(int)*5+t+1,0); z=np.where(c==9,71,z).astype(np.uint8); full=np.zeros_like(a); full[56:256,48:144]=z
    if dy: full=np.roll(full,dy,0)
    m=full>0; return np.where(m if front else m&(a==0),full,a)
def gear(n,v,i,a):   # a weapon or a pack, kept whole at the full frame
    k='g:'+n
    if k not in BK: BK[k]=pickle.load(open(W+f'gear/{n}.pkl','rb'))
    C,o,mp=BK[k]; c,t=grain(*[x[:,:] for x in C[v,i]]); z=np.where(c>0,np.vectorize(lambda q:mp[q]+12 if q in mp else q,otypes=[int])(c)*5+t+1,0); z=np.where(c==9,71,z).astype(np.uint8)
    front={'hand':v in('stand','walk-front','walk-side') and not(v=='stand' and i==2),'back':v=='walk-back' or (v=='stand' and i==2),'shield':v=='walk-front' or (v=='stand' and i==0)}[o]
    m=z>0
    if front and o=='hand': m&=~((a>=5)&(a<10)&ndi.binary_dilation((c==6)|(c==9),iterations=2)&~((c!=6)&(c!=9)&(c>0)))
    return np.where(m if front else m&(a==0),z,a)
def sheet3(L):
    miss={}; rm=dict((int(a),b) for a,b in L.get('remap',{}).items()); o=L['outfit']
    if rm:
        o2=o+'__'+json.dumps(rm).replace(' ','').replace('-','')
        for s in('stand','walk-front','walk-side','walk-back'):
            if (o2,s) not in r34.B: r34.B[(o2,s)]=[(np.vectorize(lambda c:rm.get(c,c),otypes=[np.uint8])(c[0]),)+tuple(c[1:]) for c in r34.B[(o,s)]]
        o=o2
    pr=look_props(L)
    for p in pr:
        for cells in p.values():
            if isinstance(cells,list):
                for c in cells: c['pal']={}
    r34.CH['_b']=dict(head=mk3(L),o=o,p=KEY,eye=KEYEYE,props=pr); out=np.zeros((CH_*3,CW*7),np.uint8); clip=0; backs=[layer(b) for b in L.get('back',[])]
    for r,(v,s) in enumerate([(0,'walk-front'),(1,'walk-side'),(2,'walk-back')]):
        spec=[('stand',v,0,False),('stand',v,1,False),('stand',v,0,True)]+[(s,i,0,False) for i in range(4)]; cs=[]
        for a,i,br,bl in spec:
            c=to_index(pins(r34.get('_b',a,i,br,bl)),miss)
            for b in backs: c=paste(c,b[a,i],r==2,2*(br>0 and 0))
            for g in L.get('gear',[]): c=gear(g,a,i,c)
            cs.append(c)
        bot=[np.nonzero(c.any(1))[0].max() for c in cs]; b0=bot[0]; bw=max(bot[3:])
        for k,a in enumerate(cs):
            sh=255-(b0 if k<3 else bw)
            if sh>0: a=np.concatenate([np.zeros((sh,192),np.uint8),a[:-sh]])
            clip+=int((a[:256-CH_]>0).sum()+(a[:,:32]>0).sum()+(a[:,160:]>0).sum()); out[r*CH_:(r+1)*CH_,k*CW:(k+1)*CW]=a[256-CH_:,32:160]
    return out,clip,miss
def job3(a):
    d,L=a
    try: o,clip,miss=sheet3(L); Image.fromarray(o,'L').save(f"{d}/{L['id']}.png"); return L['id'],clip,miss
    except Exception as e:
        import traceback; return L['id'],-1,' '.join(traceback.format_exc().strip().split('\n')[-4:])
if __name__=='__main__':
    d,lk=sys.argv[1:3]; os.makedirs(d,exist_ok=True); L=json.load(open(lk)); w=sys.argv[3].split(',') if len(sys.argv)>3 else None; L=[x for x in L if not w or any(x['id'].startswith(y) for y in w)]
    new_maps({x['outfit'] for x in L})
    with Pool(3) as p:
        for i,c,m in p.imap_unordered(job3,[(d,x) for x in L]):
            if c or m: print(i,'clip',c,m)
    print(len(L),'looks')
