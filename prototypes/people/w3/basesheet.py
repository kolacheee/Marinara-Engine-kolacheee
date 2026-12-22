import pickle,glob,sys,os; sys.path.insert(0,'/home/user/ow/spr/w3'); from draw import *; from PIL import ImageDraw
fs=[f for f in sorted(glob.glob('/home/user/ow/spr/w3/'+(sys.argv[3] if len(sys.argv)>3 else 'base')+'/*.pkl'),key=os.path.getmtime)]; fs=fs[int(sys.argv[1]):int(sys.argv[2])]; T=[]
for f in fs:
    C=pickle.load(open(f,"rb")); C=C[0] if isinstance(C,tuple) else C; im=Image.fromarray(np.concatenate([paint(C[q])[24:200,:] for q in (('stand',0),('stand',1),('stand',2),('walk-side',0),('walk-front',1))],1)); ImageDraw.Draw(im).text((2,2),os.path.basename(f)[:-4],fill=(0,0,0)); T.append(np.array(im))
while len(T)%4: T.append(np.zeros_like(T[0]))
A=np.concatenate([np.concatenate(T[i:i+4],1) for i in range(0,len(T),4)],0); Image.fromarray(A).save('/tmp/b.png'); print(A.shape,len(fs))
