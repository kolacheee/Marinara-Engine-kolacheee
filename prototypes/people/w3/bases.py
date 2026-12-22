from wardrobe import *; import pickle; from multiprocessing import Pool
D='/home/user/ow/spr/w3/base'; os.makedirs(D,exist_ok=True)
def go(j):
    n,o,bt,kid=j; f=f'{D}/{n}.pkl'
    try: pickle.dump(cells(O[o]['parts'],bt,kid),open(f,'wb')); return n
    except Exception as e: return n+' FAILED '+repr(e)
if __name__=='__main__':
    want=sys.argv[1:]; J=[j for j in jobs() if (not want and not os.path.exists(f'{D}/{j[0]}.pkl')) or j[0] in want]
    with Pool(4) as p:
        for r in p.imap_unordered(go,J):
            if 'FAILED' in r: print(r)
    print(len(J))
