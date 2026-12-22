"""draw heads / features that have a base: hrun.py [names]   -> hmaps/<n>.pkl {view:(class,tone)} in the game's families"""
from draw import *; import pickle,draw; draw.FATRULE=False
D='/home/user/ow/spr/w3/'; [os.makedirs(D+x,exist_ok=True) for x in('hmaps','hout','hsee')]; meta=pickle.load(open(D+'hmeta.pkl','rb')); want=sys.argv[1:]
NEGH="blurry, text, watermark, body, shoulders, neck, clothes, gradient background, extra head, human hair"
KM={'head':{3:1,4:2,5:11,7:13,8:8,9:9,1:1},'hair':{3:3,4:2,5:5,7:7,8:8,9:9,1:0,6:6},'hat':{3:3,4:4,5:5,7:7,8:8,9:9,1:0,6:6},'orn':{3:1,4:2,5:5,7:13,8:8,9:9,1:0,6:6}}
def make_head(n,q,again,seed,s=.5):
    B=pickle.load(open(D+f'hbase/{n}.pkl','rb')); vs=['front','side','back']; pad=lambda c:np.concatenate([c,np.zeros((72,96),c.dtype)],0)      # on the 200-row canvas the readers use
    C={(v,0):(pad(B[v][0]),pad(B[v][1])) for v in vs}; keys=list(C); kinds=sorted({int(k) for c,_ in C.values() for k in np.unique(c)}-{0,9})
    rows=np.nonzero(np.max([(c>0).any(1) for c,_ in C.values()],0))[0]; y1=min(128,rows.max()+6); h=112; y0=max(0,y1-h); y1=y0+h
    a,at=lay({k:paint(C[k]) for k in keys},keys,3,5,(1472,576),y0,h); f=D+f'hout/{n}.png'
    who={'head':'fantasy character head, ','hair':'mannequin head with hairstyle, ','hat':'mannequin head, ','orn':'mannequin head, '}[q['kind']]
    if again or not os.path.exists(f): i2i(a,"pixel art, "+who+"turnaround, front view, side profile view, back view, "+q['desc']+", plain magenta background, black outline, flat cel shading, detailed, 16-bit rpg sprite",f,q.get('s',s),seed,neg=NEGH if q['kind']=='head' else "blurry, text, watermark, body, shoulders, clothes, gradient background, extra head, face details, mouth, eyes")
    Zb=cut(Image.open(f),at,5,y0,h); Z={k:small(Zb[k],5) for k in keys}; r=read_group(Z,{k:C[k][0] for k in keys},kinds); T={}
    for k in keys:
        c,t=rim(*r[k]); m=KM[q['kind']]; o=np.zeros_like(c)
        for a_,b_ in m.items(): o[c==a_]=b_
        T[k[0]]=(o[:128],t[:128])
    return T,Z,{k[0]:rim(*r[k]) for k in keys}
if __name__=='__main__':
    for n,q in meta.items():
        if (want and n not in want) or (not want and os.path.exists(D+f'hmaps/{n}.pkl')) or not os.path.exists(D+f'hbase/{n}.pkl'): continue
        try:
            T,Z,R=make_head(n,q,bool(want),5+int(os.environ.get('SEED',0)),float(os.environ.get('ST',.5))); pickle.dump(T,open(D+f'hmaps/{n}.pkl','wb'))
            Image.fromarray(np.concatenate([np.concatenate([Z[v,0][:112],paint(R[v])[:112]],1) for v in('front','side','back')],1)).save(D+f'hsee/{n}.png'); print(n,flush=True)
        except Exception as e: print(n,'FAILED',repr(e)[:200],flush=True)
