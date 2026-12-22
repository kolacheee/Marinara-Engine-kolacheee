import sys,os,time; sys.path.insert(0,'/home/user/ow/spr'); import cachewrap,bodies
from multiprocessing import Pool
import guide_body_types as g
J=[]
for o in ('o1','o2','o3','o4'):
    for s in ('stand','idle','walk-side','walk-front','walk-back'):
        p=f'codex34/{o}-{s}.png' if s!='stand' else f'codex36/{o}-stand.png'; p2=p.replace('walk-','walk2-'); p=p2 if os.path.exists(p2) else p
        if os.path.exists(p): J.append((p,s,{}))
for o in ('o5','o6','o7','o8','o9','o10'):
    for s in ('stand','walk-side','walk-front','walk-back'): J.append((f'codex38o/{o}-{s.replace("walk-","walk2-")}.png',s,{}))
for o in ('k1','k2'):
    for s in ('stand','idle','walk-side','walk-front','walk-back'):
        p=f'codex35/{o}-{s}.png' if s!='stand' else f'codex36/{o}-stand.png'
        if os.path.exists(p): J.append((p,'kid-'+s,{}))
for f in sorted(os.listdir('codex39b')):
    if not f.endswith('.png'): continue
    bt,oid,sh=f[:-4].split('-',2); s=sh.replace('walk2-','walk-')
    if bt in g.TYPES and s in ('stand','walk-side','walk-front','walk-back'): J.append(('codex39b/'+f,f'{bt}-{s}',{}))
for f in sorted(os.listdir('codex40')):
    if not f.endswith('.png') or f.count('-')<2 or f.split('-')[0] not in ('cane','seat'): continue
    pose,oid,sh=f[:-4].split('-',2)
    if oid in ('walk2','push','stand'): continue
    J.append(('codex40/'+f,f'{pose}-{sh.replace("walk2-","walk-")}',dict(strip_prop=(pose=='cane'))))
J=[j for j in J if os.path.exists(j[0])]
def w(j):
    t=time.time()
    try: bodies.load_sheet(j[0],j[1],**j[2])
    except Exception as e: return j[0],repr(e)
    return j[0],round(time.time()-t,1)
if __name__=='__main__':
    print(len(J),flush=True)
    with Pool(4) as p:
        for r in p.imap_unordered(w,J): print(r,flush=True)
    print('DONE',flush=True)
