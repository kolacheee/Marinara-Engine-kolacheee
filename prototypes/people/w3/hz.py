"""race heads at game grain: hz.py out.png cols names..."""
from bake3 import *
SKN={'cat':'#c98a4a','fox':'#d0702c','wolf':'#8a8a90','rabbit':'#b59a80','bear':'#7a5236','bull':'#6b4630','goat':'#b0a088','dragon':'#b03a30','lizard':'#5f9a4a','kobold':'#b0683a','bird':'#d8b040','owl':'#8a6a4a','mouse':'#9a9290','frog':'#5fa04a','shark':'#6a86a0','fishman':'#4a90a0','robot':'#9aa4b0','android':'#d8dce4','golem':'#8a8478','treant':'#7a5a3a','slime':'#5ac07a','myconid':'#c84a3a','grey':'#a0a8a0','mantis':'#6aa03a','squid':'#a05a9a','crystal':'#8a7ad0','cyclops':'#c08a6a'}
def big(n,k=3):
    p=pal(SKN.get(n,'#d09a6a'),'#4a3a5a','#7a4a3a','#3f5f7a','#4f8a4a',lea='#6b4630',met='#d9a93f',wht='#e9e2d0'); p[13]=ramp('#d8cbb0'); im=[]
    for v in VS: im.append(on(heads.colour_head(hp(n)[v],p,(230,180,40)))[20:112])
    return np.kron(np.concatenate(im,1),np.ones((k,k,1),np.uint8))
if __name__=='__main__':
    N=sys.argv[3:] or [n for n,q in hm.items() if q['kind']=='head']; c=int(sys.argv[2]); T=[big(n,2) for n in N]
    while len(T)%c: T.append(np.zeros_like(T[0]))
    Image.fromarray(np.concatenate([np.concatenate(T[i:i+c],1) for i in range(0,len(T),c)],0)).save(sys.argv[1])
