import sys,pickle,time; t=time.time(); import cachewrap; sys.argv=['town9.py','/tmp/t9']
import town9 as T9; T=T9.T; r34=T9.r34
pickle.dump(dict(B=r34.B,H=r34.H,PROPS={k:r34.prop(k) for k in ('cane','chair','peg','arm')},F=T.F,Hh=T.Hh,Bd=T.Bd,ORN=T9.ORN,META=r34.bodies.META),open('/home/user/ow/spr/layers.pkl','wb'))
print('loaded',time.time()-t, sorted({o for o,s in r34.B}), sorted(T.Hh), sorted(T.F), sorted(T.Bd), sorted(T9.ORN))
