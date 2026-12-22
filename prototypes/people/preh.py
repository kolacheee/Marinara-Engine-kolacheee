import cachewrap,heads,split,os,time
from multiprocessing import Pool
def w(j):
    t=time.time(); k,p=j
    if k=='f': heads.load_head_key(p,key=heads.is_key_strict)
    elif k=='h': heads.load_head_key(p,parts=os.path.basename(p)[:-4] in split.PARTS)
    else: heads.load_head_key(p,parts=True)
    return p,round(time.time()-t,1)
J=[('f','codex38/'+n+'.png') for n in ('fa','fb','fc','fg','fe','fh','kc','kb')]+[('h','codex38/'+n+'.png') for n in ['ha','hb','hc','hd','he','hf','hg','hh','hi','hj','hk','hl','hm','ba','bb','bc','bd','be','bf']]
J+=[('h','codex39/'+n+'.png') for n in ('hn','ho','hp','hq','hr','bg')]+[('o','codex39/'+n+'.png') for n in split.EARS+split.TUSKS+split.HORNS]
if __name__=='__main__':
    with Pool(4) as p:
        for r in p.imap_unordered(w,[j for j in J if os.path.exists(j[1])]): print(r,flush=True)
    print('DONE',flush=True)
