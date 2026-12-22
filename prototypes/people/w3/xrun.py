"""draw tails, wings, arms and lower bodies: xrun.py [names] -> maps/x-<name>.pkl"""
import draw; from draw import *; import pickle,time
D='/home/user/ow/spr/w3/'; meta=pickle.load(open(D+'xmeta.pkl','rb')); want=sys.argv[1:]
meta['wbat']['desc']='a pair of large bat demon wings, dark red leathery skin stretched between long bony blue fingers, scalloped lower edge'
for n,q in meta.items():
    if want and n not in want or (not want and os.path.exists(D+f'maps/x-{n}.pkl')): continue
    C=pickle.load(open(D+f'xbase/{n}.pkl','rb')); body=q.get('body'); draw.FATRULE=True
    try:
        if body: T,Z=make('x-'+n,C,q['desc'],q.get('back'),seed=3+int(os.environ.get('SEED',0)),who='headless creature body',again=bool(want),hands='',neg="blurry, text, watermark, hair, face, head, weapon, gradient background, shadow on ground")
        else: T,Z=make('x-'+n,C,q['desc']+', isolated object on its own',None,seed=3+int(os.environ.get('SEED',0)),s1=.38,s2=.42,who='costume part, no person',again=bool(want),hands='',neg="blurry, text, watermark, person, body, face, head, legs, clothes, gradient background, shadow")
        pickle.dump((T,Z),open(D+f'maps/x-{n}.pkl','wb')); view(T,Z,D+f'see/x-{n}.png'); print(n,flush=True)
    except Exception as e: print(n,'FAILED',repr(e)[:200],flush=True)
print('done')
