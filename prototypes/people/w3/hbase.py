from heads3d import *; import pickle
import model
LOh=np.array([-.32,-.34,.6]); HIh=np.array([.32,.38,1.2])
def hrender(parts,res=.0055):
    """parts in head space -> {view: (class,tone)} on the head grid 96 x 128, neck at (48,88)"""
    xs,ys,zs=[np.arange(LOh[i],HIh[i],res,dtype=np.float32) for i in range(3)]
    ps=[(p[0],p[1],inhead(p[2])) for p in parts]; old=(model._G,model.RES,model.LO); model._G=np.meshgrid(xs,ys,zs,indexing='ij'); model.RES=res; model.LO=LOh
    try: v,f,fm,vp,fp=mesh_layer(ps)
    finally: model._G,model.RES,model.LO=old
    out={}
    for d in('front','side','back'):
        cam=render.camera(d); code=fm.astype(np.uint16)|((fp%63).astype(np.uint16)<<6); pm,pd,pn=down(*raster(v,f,code,cam)); tone,line=render.shade(pm,pd,pn,d); c=(pm&15).astype(np.uint8)
        om=ndi.binary_dilation(c>0,np.ones((3,3)))&(c==0); tone=np.where(line,0,tone); c=np.where(om,9,c); tone=np.where(om,0,tone)
        px,py,_=[z for z in render.project(np.array(PIVOT['head'],float),cam)]; nx,ny=int(round(px))*2,int(round(py))*2      # the neck joint on the guides' grid
        pad=np.zeros((128+400,96+400),np.uint8); C=pad.copy(); Tn=pad.copy(); C[200:200+128+0,200:296]=0
        y0,x0=ny-88,nx-48; big=np.zeros((256+400,192+400),np.uint8); bt=big.copy(); big[200:456,200:392]=c; bt[200:456,200:392]=tone
        out[d]=(big[200+y0:200+y0+128,200+x0:200+x0+96],bt[200+y0:200+y0+128,200+x0:200+x0+96])
    return out
if __name__=='__main__':
    from multiprocessing import Pool
    D='/home/user/ow/spr/w3/hbase'; os.makedirs(D,exist_ok=True); want=sys.argv[1:]
    N=[n for n in HD if (n in want) or (not want and not os.path.exists(f'{D}/{n}.pkl'))]
    def go(n): 
        try: pickle.dump(hrender(HD[n]['parts']),open(f'{D}/{n}.pkl','wb')); return ''
        except Exception as e: return n+repr(e)
    with Pool(3) as p: print([x for x in p.map(go,N) if x],len(N))
