"""what people carry: solids that follow the hand or the back, rendered straight onto our grid"""
from extra3d import *; import extra3d
H=np.array([-.2,-.022,.415]); G={}
P_=lambda dx,dy,dz: tuple(H+np.array([dx,dy,dz]))
flat=lambda f,n,t: (lambda P: f(P))
def blade(a,b,w,t=.006):   # flat blade seen broad from the front and the side alike
    return lambda P: rcone(P,a,b,w,w*.45)
def hand(n,parts,**k): G[n]=dict(parts=[(p,c,f,'farm.R') for p,c,f in parts],order='hand',**k)
hand('sword',[('b',7,blade(P_(0,-.03,-.03),P_(-.105,-.2,-.24),.024)),('g',5,lambda P: np.minimum(rcone(P,P_(-.045,-.015,-.022),P_(.045,-.025,-.028),.011,.011),rcone(P,P_(0,-.05,-.0),P_(0,.02,-.04),.011,.011))),('h',6,lambda P: rcone(P,P_(0,-.01,0),P_(.005,.03,.055),.012,.014))])
hand('greatsword',[('b',7,blade(P_(0,-.03,-.03),P_(-.12,-.24,-.3),.034)),('g',5,lambda P: np.minimum(rcone(P,P_(-.06,-.015,-.022),P_(.06,-.025,-.028),.012,.012),rcone(P,P_(0,-.07,.0),P_(0,.035,-.045),.012,.012))),('h',6,lambda P: rcone(P,P_(0,-.01,0),P_(.01,.05,.09),.013,.016))])
hand('jian',[('b',7,blade(P_(0,-.03,-.03),P_(-.11,-.21,-.27),.018)),('g',5,lambda P: rcone(P,P_(-.03,-.015,-.022),P_(.03,-.025,-.028),.012,.012)),('h',6,lambda P: rcone(P,P_(0,-.01,0),P_(.005,.03,.05),.011,.012)),('t',5,lambda P: rcone(P,P_(.006,.035,.05),P_(.004,.05,-.03),.008,.014))])
hand('staff',[('s',6,lambda P: rcone(P,(-.235,-.045,.0),(-.225,-.03,.94),.015,.017)),('c',7,lambda P: ell(P,(-.225,-.03,.94),(.03,.03,.02))),('o',5,lambda P: ell(P,(-.225,-.03,.985),(.034,.034,.036)))])
hand('stick',[('s',6,lambda P: rcone(P,(-.235,-.045,.0),(-.225,-.03,1.0),.015,.015))])
hand('spear',[('s',6,lambda P: rcone(P,(-.235,-.045,.0),(-.225,-.03,1.02),.015,.015)),('t',7,lambda P: rcone(P,(-.225,-.03,1.03),(-.225,-.03,1.13),.032,.004)),('r',5,lambda P: ell(P,(-.225,-.03,1.01),(.022,.022,.016)))])
hand('pistol',[('b',7,lambda P: rcone(P,P_(0,-.02,-.01),P_(-.04,-.115,-.06),.024,.018)),('g',6,lambda P: rcone(P,P_(0,-.015,-.01),P_(0,.02,-.05),.018,.016))])
hand('rifle',[('s',6,lambda P: rcone(P,P_(.02,.09,.08),P_(0,0,0),.032,.024)),('b',7,lambda P: rcone(P,P_(0,0,0),P_(-.085,-.19,-.12),.02,.015)),('m',6,lambda P: rcone(P,P_(-.02,-.06,-.05),P_(-.01,-.04,-.11),.018,.016))])
hand('tommy',[('s',6,lambda P: rcone(P,P_(.02,.09,.08),P_(0,0,0),.032,.024)),('b',7,lambda P: rcone(P,P_(0,0,0),P_(-.085,-.19,-.12),.02,.015)),('m',7,lambda P: ell(P,P_(-.02,-.06,-.085),(.036,.042,.042)))])
hand('club',[('s',6,lambda P: rcone(P,P_(0,.02,.03),P_(-.1,-.15,-.2),.016,.036))])
hand('spikebat',[('s',6,lambda P: rcone(P,P_(0,.02,.03),P_(-.1,-.15,-.2),.016,.036)),('n',7,un_(*[lambda P,q=q: rcone(P,P_(-.04*q,-.06*q,-.08*q),P_(-.04*q+.055*(1 if int(q*10)%2 else -1),-.06*q-.03,-.08*q+.03),.012,.006) for q in(1.2,1.5,1.8,2.1,2.4)]))])
hand('wrench',[('s',7,lambda P: rcone(P,P_(0,.01,.03),P_(-.07,-.09,-.13),.016,.018)),('j',7,lambda P: np.maximum(ell(P,P_(-.08,-.1,-.15),(.042,.044,.044)),-ell(P,P_(-.1,-.125,-.185),(.024,.026,.028))))])
hand('neonblade',[('b',5,blade(P_(0,-.03,-.03),P_(-.11,-.2,-.25),.021)),('h',6,lambda P: rcone(P,P_(0,-.02,-.02),P_(.005,.04,.06),.014,.014))])
hand('book',[('c',3,lambda P: np.max([np.abs(P[0]-H[0]+.0)-.03,np.abs(P[1]-H[1]+.02)-.055,np.abs(P[2]-H[2]+.02)-.065],0)),('p',8,lambda P: np.max([np.abs(P[0]-H[0])-.018,np.abs(P[1]-H[1]+.02)-.06,np.abs(P[2]-H[2]+.02)-.056],0))])
hand('case',[('c',6,lambda P: np.max([np.abs(P[0]-H[0])-.035,np.abs(P[1]-H[1])-.105,np.abs(P[2]-H[2]+.1)-.065],0)),('l',7,lambda P: np.max([np.abs(P[0]-H[0])-.038,np.abs(np.abs(P[1]-H[1])-.05)-.012,np.abs(P[2]-H[2]+.055)-.01],0))])
hand('medkit',[('c',8,lambda P: np.max([np.abs(P[0]-H[0])-.05,np.abs(P[1]-H[1])-.075,np.abs(P[2]-H[2]+.095)-.055],0)),('x',5,lambda P: np.minimum(np.max([np.abs(P[0]-H[0])-.055,np.abs(P[1]-H[1])-.08,np.abs(P[2]-H[2]+.095)-.012],0),np.max([np.maximum(np.abs(P[0]-H[0])-.055,0)*9+np.minimum(np.abs(P[0]-H[0])-.012,np.abs(P[1]-H[1])-.012),np.abs(P[1]-H[1])-.08,np.abs(P[2]-H[2]+.095)-.036],0)))])
def back(n,parts): G[n]=dict(parts=[(p,c,f,'spine') for p,c,f in parts],order='back')
back('pack',[('b',6,lambda P: np.max([np.abs(P[0])-.1,np.abs(P[1]-.165)-.055,np.abs(P[2]-.63)-.1],0)-.012),('f',3,lambda P: np.max([np.abs(P[0])-.07,np.abs(P[1]-.215)-.03,np.abs(P[2]-.59)-.045],0)-.01),('r',5,lambda P: rcone(P,(-.12,.15,.775),(.12,.15,.775),.036,.036))])
back('bow',[('w',6,lambda P: chain(P,[(-.15,.12,.97),(-.2,.135,.8),(-.15,.13,.66),(-.02,.13,.52),(.14,.12,.42)],[.01,.015,.017,.015,.01],.01)),('q',3,lambda P: rcone(P,(.09,.13,.5),(.14,.12,.8),.035,.038)),('a',8,un_(*[lambda P,d=d: rcone(P,(.14+d,.12,.8),(.15+d,.12,.89),.008,.012) for d in(-.022,0.0,.022)]))])
back('tank',[('a',7,lambda P: rcone(P,(-.055,.14,.55),(-.055,.14,.72),.048,.048)),('b',7,lambda P: rcone(P,(.055,.14,.55),(.055,.14,.72),.048,.048)),('s',5,lambda P: np.max([np.abs(P[0])-.11,np.abs(P[1]-.14)-.055,np.abs(P[2]-.62)-.012],0))])
G['shield']=dict(parts=[('f',3,lambda P: np.maximum(ell(P,(.215,-.055,.53),(.105,.05,.135)),P[1]+.03),'farm.L'),('r',7,lambda P: np.maximum(np.abs(ell(P,(.215,-.055,.53),(.105,.05,.135)))-.011,np.abs(P[1]+.045)-.022),'farm.L'),('b',7,lambda P: ell(P,(.215,-.1,.53),(.03,.025,.03)),'farm.L')],order='shield')
ST,GU,WO,GO,RE,BL=14,15,16,17,18,19      # steel, gun, wood, gold, red, glow: colours of their own (index 5*class+tone+1 plus 60)
MAP=dict(sword={7:ST,5:GO,6:WO},greatsword={7:ST,5:GO,6:WO},jian={7:ST,5:GO,6:WO},staff={6:WO,7:GO},stick={6:WO},spear={6:WO,7:ST,5:RE},pistol={7:GU,6:WO},rifle={7:GU,6:WO},tommy={7:GU,6:WO},club={6:WO},spikebat={6:WO,7:ST},wrench={7:ST},neonblade={6:GU},case={6:WO,7:GO},medkit={5:RE},bow={6:WO},tank={7:ST},shield={7:ST})
def gframe(M,p,d,o):      # held things keep their own angle and only travel with the hand
    if o=='back': return frame(M,p,d)
    b=BI['farm.L' if o=='shield' else 'farm.R']; g=m.fk(p)[b]; r=m.fk(m.neutral())[b]; h=np.array([*(H*[-1 if o=='shield' else 1,1,1]),1.]); q=((g-r)@h)[:3]; q[2]=q[2]*.6; N=dict(M,v=M['v']+q); return frame(N,m.neutral(),d)
if __name__=='__main__':
    from multiprocessing import Pool; D='/home/user/ow/spr/w3/gear'; os.makedirs(D,exist_ok=True); w=sys.argv[1:]
    def go(n):
        try:
            M=mesh(G[n]['parts']); C={(v,i):tuple(gframe(M,p,d,G[n]['order'])) for v,i,p,d in CELLS}; pickle.dump((C,G[n]['order'],MAP.get(n,{})),open(f'{D}/{n}.pkl','wb')); return ''
        except Exception as e: import traceback; return n+traceback.format_exc()
    with Pool(3) as p: print([x for x in p.map(go,[n for n in G if not w or n in w],chunksize=1) if x])
