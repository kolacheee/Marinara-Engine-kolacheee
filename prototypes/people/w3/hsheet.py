from draw import *; import pickle; from PIL import ImageDraw
D='/home/user/ow/spr/w3/'+sys.argv[1]; N=sys.argv[3:] or sorted(f[:-4] for f in os.listdir(D)); T=[]
for n in N:
    B=pickle.load(open(f'{D}/{n}.pkl','rb')); im=Image.fromarray(np.concatenate([paint(B[v][:2])[:110] for v in('front','side','back')],1)); ImageDraw.Draw(im).text((2,2),n,fill=(0,0,0)); T.append(np.array(im))
while len(T)%6: T.append(np.zeros_like(T[0]))
A=np.concatenate([np.concatenate(T[i:i+6],1) for i in range(0,len(T),6)],0); Image.fromarray(A).save(sys.argv[2])
