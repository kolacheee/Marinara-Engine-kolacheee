from hz import *; from PIL import ImageDraw
def cellimg(n,v,s=12):
    p=pal(SKN.get(n,'#d09a6a'),'#4a3a5a','#7a4a3a','#3f5f7a','#4f8a4a',lea='#6b4630',met='#d9a93f',wht='#e9e2d0'); p[13]=ramp('#d8cbb0')
    a=on(heads.colour_head(hp(n)[v],p,(230,180,40)))[::2,::2][14:50,6:46]; im=Image.fromarray(np.kron(a,np.ones((s,s,1),np.uint8))); d=ImageDraw.Draw(im)
    for x in range(10,46,5): d.line([((x-6)*s,0),((x-6)*s,36*s)],fill=(255,255,255) if x%10==0 else (150,150,160)); d.text(((x-6)*s+1,0),str(x),fill=(255,255,0))
    for y in range(15,50,5): d.line([(0,(y-14)*s),(40*s,(y-14)*s)],fill=(255,255,255) if y%10==0 else (150,150,160)); d.text((0,(y-14)*s),str(y),fill=(255,255,0))
    d.text((40,20),n,fill=(255,255,0)); return np.array(im)
if __name__=='__main__':
    N=sys.argv[2:]; T=[np.concatenate([cellimg(n,'front'),cellimg(n,'side')],1) for n in N]
    if len(T)%2: T.append(np.zeros_like(T[0]))
    Image.fromarray(np.concatenate([np.concatenate(T[i:i+2],1) for i in range(0,len(T),2)],0)).save(sys.argv[1])
