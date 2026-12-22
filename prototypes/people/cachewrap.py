"""import before r34: disk cache for the slow sheet loaders"""
import hashlib,pickle,os,bodies,heads
C='/home/user/ow/spr/cache/'
def wrap(mod,name):
    f=getattr(mod,name)
    def g(p,*a,**k):
        s=os.path.abspath(p); key=hashlib.md5((name+s+str(os.path.getsize(s))+repr(a)+repr({q:(v if not callable(v) else v.__name__) for q,v in k.items()})).encode()).hexdigest()
        q=C+key
        if os.path.exists(q): return pickle.load(open(q,'rb'))
        r=f(p,*a,**k); pickle.dump(r,open(q+str(os.getpid()),'wb')); os.rename(q+str(os.getpid()),q); return r
    setattr(mod,name,g)
wrap(bodies,'load_sheet');wrap(bodies,'load_prop')
wrap(heads,'load_head_key');wrap(heads,'load_head')
