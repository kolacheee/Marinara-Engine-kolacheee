"""every new outfit: solids + words. classes 3 main (drawn red), 4 second (blue), 5 accent (green), 6 leather (teal), 7 metal (yellow), 8 white"""
from wear import *
def mn(*f): return lambda P: np.min([g(P) for g in f],0)
def cutb(f,z): return lambda P: np.maximum(f(P),z-P[2])
def cutt(f,z): return lambda P: np.maximum(f(P),P[2]-z)
def boots_(top=.2,infl=.015,cuff=0): 
    def f(P):
        d=np.minimum(*[np.maximum(smin(shin(P,s),foot(P,s),.02)-infl,P[2]-top) for s in(1,-1)])
        if cuff: d=np.minimum(d,np.minimum(*[np.maximum(shin(P,s)-infl-cuff,np.abs(P[2]-top+.014)-.014) for s in(1,-1)]))
        return np.maximum(d,-.012-P[2])
    return f
def sleeve(infl=.013,z0=.475,flare=0,z1=.9):
    def f(P):
        ds=[]
        for s in(1,-1):
            a=smin(uarm(P,s),farm(P,s),.015)-infl-flare*np.clip((.6-P[2])/.13,0,1); a=np.maximum(np.maximum(a,z0-P[2]),P[2]-z1); ds.append(smax(a,(P[2]-(.768-.256*np.maximum(np.abs(P[0])-.06,0)))*.9,.02))
        return np.minimum(*ds)
    return f
def cuffs(z=.482,h=.012,infl=.02): return lambda P: wrist(P,z,h,infl)
def longcoat(z1=.2,r1=.15,infl=.022,gap=.018,arms=.018,wide=.0):
    a=top_(infl,.5,arms,.47)
    def f(P):
        d=smin(a(P),skirt(P,.57,z1,.104,r1+.008,.9,.004),.02); w=gap+np.clip(.56-P[2],0,1)*wide
        return np.maximum(d,-np.maximum(np.abs(P[0])-w,P[1]+.02))
    return f
def lapels(infl=.03,z0=.6): return lambda P: np.maximum(np.maximum(torso(P)-infl,np.maximum(np.abs(np.abs(P[0])-(.016+(P[2]-z0)*.3))-.013,z0-P[2])),np.maximum(P[2]-.75,P[1]+.01))
def buttons(xs,zs,y=.0,infl=.026,r=.008):
    def f(P):
        ds=[]
        for x in xs:
            for z in zs:
                yy=-np.sqrt(max(0,1-(x/.12)**2))*(.066+infl)*(1 if z>.6 else 1.03); ds.append(sph(P,(x,yy,z),r))
        return np.min(ds,0)
    return f
def tie(): return lambda P: np.minimum(rcone(P,(0,-.08,.735),(0,-.092,.6),.009,.014),ell(P,(0,-.076,.742),(.014,.012,.012)))
def shirtfront(infl=.02,w=.035,z0=.56): return lambda P: np.maximum(np.maximum(torso(P)-infl,np.abs(P[0])-w*np.clip((P[2]-z0)/.18,0,1)),P[1]+.01)
def scarf(): return lambda P: smin(ell(P,(0,.004,.752),(.08,.074,.028)),ell(P,(.03,-.075,.69),(.022,.018,.06)),.012)
def dress(z1=.27,r1=.14,infl=.014,z0=.755,waist=.555,r0=.084,folds=.005): 
    b=vest(infl,.5,z0); return lambda P: smin(b(P),skirt(P,waist,z1,r0,r1,.82,folds),.02)
def pads(r=(.048,.05,.03),x=.128,z=.73): return lambda P: np.minimum(ell(P,(x,0,z),r),ell(P,(-x,0,z),r))
def knees(r=.03): return lambda P: np.minimum(*[ell(P,(.07*s,-.03,.265),(r,.026,r*1.2)) for s in(1,-1)])
def bracer(z=.51,h=.035,infl=.017): return lambda P: wrist(P,z,h,infl)
def pouches(z=.52): return lambda P: np.min([ell(P,(x,y,z),(.022,.022,.026)) for x,y in((-.095,-.03),(.095,-.02),(-.05,.085))],0)
def strap(infl=.027,w=.011): return lambda P: np.maximum(torso(P)-infl,np.maximum(np.abs((P[0]*.8+(P[2]-.645))*.78)-w,.56-P[2]))
def poncho(z1=.44,r1=.2): return lambda P: smax(rcone(scaled(P,.62,.004),(0,0,.765),(0,0,z1),.045,r1),z1-P[2]+.012*np.cos(P[0]*70),.02)
def cape(z1=.2,w=.15): 
    def f(P):
        y0=.088+(.74-P[2])*.1+.01*np.cos(P[0]*60)*np.clip((.68-P[2])/.3,0,1); return smax(rcone((P[0],(P[1]-y0)/.22,P[2]),(0,0,.725),(0,0,z1),.1,w),z1-P[2],.02)
    return f
def capeW(v): t=np.clip((.71-v[:,2])/.1,0,1)[:,None]; return one(v,'spine')*(1-t)+one(v,'cape')*t
def wrap(infl=.02): # a crossed collar, left over right
    return lambda P: np.maximum(np.maximum(torso(P)-infl-.006,np.abs(P[0]*.85-(P[2]-.665)*.62)-.011),np.maximum(P[1]+.005,.57-P[2]))
def wrap2(infl=.02): return lambda P: np.maximum(np.maximum(torso(P)-infl-.004,np.abs(P[0]*.85+(P[2]-.69)*.62)-.01),np.maximum(P[1]+.005,.68-P[2]))
def panel(f,w,z0,z1,infl=.005): return front(f,w,z0,z1,infl)
def stripes(f,zs,h=.008,infl=.004): return lambda P: np.maximum(f(P)-infl,np.min([np.abs(P[2]-z)-h for z in zs],0))
def hem(f,z,h=.014,infl=.004): return lambda P: np.maximum(f(P)-infl,P[2]-(z+h))
def outseam(f,x0=.03,infl=.004): return f
T=trous=legs(.013); BOOT=('boots',6,boots_(.17,.015)); SHOE=('shoes',6,shoes(.012,.07)); SNEAK=('shoes',8,shoes(.013)); TROUS=('trousers',4,T)
J_=top_(.022,.455,.017,.475); SH=top_(.016,.47,.013,.475); TEE=top_(.016,.46,.015,short=True)
O={}
def add(n,parts,desc,back=None,set_='',sex='mf',**k): O[n]=dict(parts=[skin]+parts,desc=desc,back=back,set=set_,sex=sex,**k)
# ---------------- today
add('hoodie',[('jeans',4,T),SNEAK,('top',3,hoodie),('hood',3,hood_down(),'spine'),('string',8,lambda P: np.minimum(rcone(P,(.022,-.088,.73),(.024,-.104,.655),.006,.006),rcone(P,(-.022,-.088,.73),(-.024,-.104,.655),.006,.006)),'spine'),('pocket',3,front(hoodie,.05,.5,.57,.007),'hips')],
 'a red hooded sweatshirt with kangaroo pocket and white drawstrings, blue jeans, white sneakers','a plain red hooded sweatshirt with the hood hanging down the back, blue jeans, white sneakers','modern')
add('suit',[('trousers',3,T),SHOE,('jacket',3,top_(.024,.44,.017,.478)),('shirt',8,shirtfront(.026,.04,.56)),('tie',5,tie(),'spine'),('lapel',3,lapels(.031,.58)),('cuff',8,cuffs(.474,.007,.018))],
 'a red business suit, red suit jacket with lapels, red trousers, white dress shirt, green necktie, teal leather shoes','a red business suit jacket with a back vent, red trousers, teal leather shoes','modern','m')
add('blouse',[SHOE,('blouse',8,top_(.016,.52,.016,.478)),('skirt',3,skirt_(.57,.27,.1,.114,.92,0)),('belt',6,belt(.565,.01,.026))],
 'a white blouse with collar tucked into a red knee length pencil skirt, thin teal belt, bare tan legs, teal high heel shoes','a white blouse tucked into a red knee length pencil skirt, thin teal belt, bare tan legs, teal high heel shoes','modern','f')
add('sundress',[SNEAK,('dress',3,dress(.27,.155)),('cardigan',5,lambda P: np.maximum(top_(.022,.53,.016,.478)(P),-np.maximum(np.abs(P[0])-.036,P[1]+.02)))],
 'a red knee length summer dress with small white dots, open green cardigan with long sleeves, bare tan legs, white sneakers','a green cardigan over a red knee length summer dress, bare tan legs, white sneakers','modern','f')
puff=top_(.034,.44,.027,.478)
add('puffer',[TROUS,BOOT,('jacket',3,puff),('rings',3,stripes(puff,(.49,.54,.59,.64,.69),.019,.004)),('collar',3,collar(.056,.765,.02),'spine'),('zip',7,front(puff,.005,.45,.75,.008))],
 'a puffy red quilted down jacket with high collar and yellow zipper, blue trousers, teal winter boots','a puffy red quilted down jacket with high collar, blue trousers, teal winter boots','modern')
add('denim',[('leggings',3,legs(.006)),BOOT,('tee',8,top_(.014,.46,None)),('jacket',4,lambda P: np.maximum(top_(.024,.51,.018,.478)(P),-np.maximum(np.abs(P[0])-.034,P[1]+.02))),('collar',4,collar(.054,.758,.014),'spine')],
 'an open blue denim jacket over a white t-shirt, tight red leggings, teal ankle boots','a blue denim jacket with stitched seams, tight red leggings, teal ankle boots','modern','f') if False else None
def body_shirt(infl=.014,z0=.46): return vest(infl,z0,.757)
add('denim',[('leggings',3,legs(.006)),BOOT,('tee',8,body_shirt()),('jacket',4,lambda P: np.maximum(top_(.024,.51,.018,.478)(P),-np.maximum(np.abs(P[0])-.034,P[1]+.02))),('collar',4,collar(.054,.758,.014),'spine')],
 'an open blue denim jacket over a white t-shirt, tight red leggings, teal ankle boots','a blue denim jacket with stitched seams, tight red leggings, teal ankle boots','modern','f')
add('tee',[('shorts',4,legs(.018,.56,.27)),SNEAK,('tee',3,TEE),('print',8,front(TEE,.028,.62,.68,.005),'spine'),('socks',8,lambda P: np.maximum(boots_(.12,.006)(P),-1))],
 'a red short sleeve t-shirt with a white print, bare tan arms, blue knee length shorts, bare tan shins, white sneakers','a plain red short sleeve t-shirt, bare tan arms, blue knee length shorts, bare tan shins, white sneakers','modern')
add('police',[TROUS,BOOT,('shirt',4,SH),('belt',6,belt(.545,.016,.028)),('badge',7,lambda P: sph(P,(.045,-.082,.68),.013),'spine'),('buckle',7,lambda P: ell(P,(0,-.096,.545),(.016,.012,.014)),'hips'),('gear',6,pouches(.53),'hips'),('tie',6,tie(),'spine')],
 'a blue police uniform, blue long sleeve shirt with a yellow badge, teal necktie, teal duty belt with pouches, blue trousers, teal boots','a blue police uniform, blue long sleeve shirt, teal duty belt with pouches, blue trousers, teal boots','modern',role='guard')
hv=vest(.03,.48,.752)
add('hivis',[('jeans',4,T),BOOT,('shirt',3,SH),('vest',5,hv),('tape',8,stripes(hv,(.55,.62),.009,.004)),('tape2',8,lambda P: np.maximum(np.maximum(hv(P)-.004,np.abs(np.abs(P[0])-.055)-.009),.62-P[2]))],
 'a green high visibility safety vest with white reflective tape over a red work shirt, blue jeans, teal work boots','a green high visibility safety vest with white reflective tape over a red work shirt, blue jeans, teal work boots','modern','m')
add('kid-tee',[('shorts',4,legs(.02,.56,.27)),SNEAK,('tee',3,top_(.02,.44,.017,.475)),('stripe',8,stripes(top_(.02,.44,.017,.475),(.6,.66),.012,.004))],
 'a red long sleeve shirt with two white stripes, blue shorts, bare tan shins, white sneakers',None,'modern',kid=True)
add('kid-dun',[SNEAK,('tee',8,SH),('dress',3,dress(.3,.15,.02,.7)),('leg',4,legs(.007,.4,.05))],
 'a red pinafore dress over a white long sleeve shirt, blue leggings, white shoes',None,'modern','f',kid=True)
# ---------------- the twenties
add('threepiece',[('trousers',3,T),SHOE,('jacket',3,lambda P: np.maximum(top_(.026,.44,.018,.478)(P),-np.maximum(np.abs(P[0])-.03,P[1]+.02))),('waistcoat',4,vest(.018,.52,.7)),('shirt',8,shirtfront(.022,.03,.66)),('bow',5,lambda P: ell(P,(0,-.08,.742),(.03,.014,.012)),'spine'),('lapel',3,lapels(.032,.58)),('chain',7,lambda P: rcone(P,(.0,-.09,.6),(.04,-.085,.585),.005,.005),'spine')],
 'a 1920s three piece suit, open red jacket with wide lapels, blue waistcoat with yellow watch chain, white shirt, green bow tie, red trousers, teal two tone shoes','a 1920s red suit jacket, red trousers, teal shoes','twenties','m')
fl=dress(.3,.112,.013,.72,.47,.1,.003)
add('flapper',[SHOE,('dress',3,fl),('beads',7,stripes(fl,(.48,.4,.33),.007,.006)),('necklace',8,lambda P: np.maximum(np.abs(np.hypot(P[0]/.045,(P[2]-.7)/.08)-1)*.045-.006,np.abs(P[1]+.085)-.012),'spine')],
 'a 1920s sleeveless red flapper dress with yellow beaded fringe rows, dropped waist, long white pearl necklace, bare tan arms and legs, teal strap heels','a 1920s sleeveless red flapper dress with yellow beaded fringe rows, low back, bare tan arms and legs, teal strap heels','twenties','f')
oc=longcoat(.21,.135,.03,.004,.024)
add('overcoat',[TROUS,SHOE,('coat',3,oc),('belt',3,belt(.555,.014,.042)),('buckle',7,lambda P: ell(P,(0,-.112,.555),(.016,.01,.016)),'hips'),('scarf',8,scarf(),'spine'),('buttons',7,buttons((-.035,.035),(.61,.66),0,.036)),('lapel',3,lapels(.038,.62))],
 'a long belted red wool overcoat, double breasted with yellow buttons, white scarf, blue trousers, teal shoes','a long belted red wool overcoat, white scarf at the neck, blue trousers, teal shoes','twenties')
dd=dress(.24,.13,.014,.752,.5,.096)
add('daydress',[SHOE,('dress',3,dd),('arms',3,sleeve(.013,.56)),('collar',8,lambda P: smin(ell(P,(0,.004,.745),(.088,.076,.02)),ell(P,(0,-.07,.71),(.03,.02,.04)),.012),'spine'),('sash',5,belt(.5,.014,.03)),('stock',8,legs(.004,.4,.05))],
 'a 1920s red day dress with dropped waist, white sailor collar, green hip sash, elbow sleeves, white stockings, teal shoes','a 1920s red day dress with a broad white sailor collar hanging at the back, green hip sash, white stockings, teal shoes','twenties','f')
add('waistcoat',[('trousers',3,T),BOOT,('shirt',8,top_(.016,.48,.018,.56)),('vest',4,vest(.022,.5,.735)),('buttons',7,buttons((0,),(.56,.6,.64),0,.024,.007)),('tie',5,tie(),'spine')],
 'a white shirt with rolled up sleeves, bare tan forearms, buttoned blue waistcoat, loose green necktie, red trousers, teal work boots','a blue waistcoat over a white shirt with rolled up sleeves, bare tan forearms, red trousers, teal work boots','twenties','m')
fc=longcoat(.24,.13,.03,.002,.024)
add('furcoat',[SHOE,('coat',3,fc),('fur',8,lambda P: smin(ell(P,(0,.004,.745),(.1,.09,.034)),ell(P,(0,-.08,.69),(.035,.026,.06)),.015),'spine'),('cuff',8,cuffs(.487,.018,.034)),('hem',8,hem(fc,.24,.022,.012)),('stock',8,legs(.004,.4,.05))],
 'a 1920s red wrap coat with a big fluffy white fur collar, white fur cuffs and hem, white stockings, teal heels','a 1920s red wrap coat with a big fluffy white fur collar, white fur cuffs and hem, white stockings, teal heels','twenties','f')
cp=lambda P: smin(top_(.024,.5,.018,.475)(P),skirt(P,.57,.38,.09,.115,.84,0),.02)
add('bobby',[TROUS,BOOT,('tunic',4,cp),('belt',6,belt(.555,.014,.036)),('buttons',7,buttons((-.03,.03),(.6,.64,.68),0,.028,.008)),('buckle',7,lambda P: ell(P,(0,-.104,.555),(.014,.01,.014)),'hips'),('badge',7,lambda P: sph(P,(.06,-.075,.7),.012),'spine'),('collar',4,collar(.052,.76,.014),'spine')],
 'a 1920s police officer uniform, long blue double breasted tunic with two rows of yellow buttons, yellow star badge, teal belt, blue trousers, teal boots','a 1920s police officer uniform, long blue tunic, teal belt, blue trousers, teal boots','twenties',role='guard')
add('kid-knick',[('knick',4,legs(.024,.56,.24)),('socks',5,legs(.006,.3,.05)),SHOE,('shirt',8,SH),('vest',3,vest(.022,.47,.72))],
 'a red knitted sleeveless vest over a white shirt, blue knickerbockers, green knee socks, teal shoes',None,'twenties','m',kid=True)
add('kid-sailor',[SHOE,('dress',8,dress(.3,.15,.016)),('arms',8,sleeve(.014,.5)),('collar',4,lambda P: ell(P,(0,.01,.735),(.1,.085,.022)),'spine'),('sash',3,belt(.54,.012,.03)),('socks',8,legs(.005,.3,.05))],
 'a white sailor dress with a blue sailor collar, red waist sash and red bow, white stockings, teal shoes',None,'twenties','f',kid=True)
# ---------------- neon
cc=longcoat(.17,.17,.024,.03,.018,.12)
add('neoncoat',[TROUS,BOOT,('top',4,body_shirt(.012)),('coat',3,cc),('collar',3,collar(.062,.772,.03),'spine'),('trim',5,hem(cc,.17,.014,.005)),('trim2',5,lambda P: np.maximum(np.maximum(cc(P)-.005,np.abs(np.abs(P[0])-.04-np.clip(.56-P[2],0,1)*.12)-.007),P[1]+.02)),('cuff',5,cuffs(.487,.007,.024))],
 'a cyberpunk long red coat worn open, high collar, glowing green trim along the edges, blue bodysuit and trousers, teal combat boots','a cyberpunk long red coat with high collar and glowing green trim along the hem, teal combat boots','cyber')
add('crop',[('leggings',4,legs(.005,.535)),('boots',6,boots_(.24,.02,.008)),('top',4,vest(.006,.66,.74)),('jacket',3,lambda P: np.maximum(top_(.03,.63,.026,.478)(P),-np.maximum(np.abs(P[0])-.03,P[1]+.02))),('trim',5,lambda P: stripes(sleeve(.027,.47),(.6,.54),.007,.004)(P)),('collar',5,collar(.056,.765,.014),'spine')],
 'a cyberpunk oversized cropped red bomber jacket with glowing green stripes on the sleeves, blue crop top, bare tan midriff, tight blue leggings, chunky teal platform boots','a cyberpunk oversized cropped red bomber jacket with glowing green stripes on the sleeves, bare tan lower back, tight blue leggings, chunky teal platform boots','cyber','f')
tw=top_(.026,.44,.021,.475)
add('techwear',[('cargo',4,legs(.024,.56,.1)),BOOT,('jacket',3,tw),('hood',3,hood_down(),'spine'),('strap',6,strap(.034)),('straps',6,lambda P: np.minimum(*[np.maximum(thigh(P,s)-.03,np.abs(P[2]-.36)-.008) for s in(1,-1)])),('pocket',4,lambda P: np.minimum(*[ell(P,(.12*s,0,.35),(.018,.03,.045)) for s in(1,-1)])),('light',5,front(tw,.006,.46,.75,.006))],
 'cyberpunk techwear, red waterproof jacket with teal chest strap and glowing green zipper, baggy blue cargo pants with teal leg straps and pockets, teal boots','cyberpunk techwear, red waterproof jacket with hood down and teal strap across the back, baggy blue cargo pants with teal leg straps, teal boots','cyber')
av=vest(.034,.5,.75)
add('merc',[('suit',4,legs(.013)),('suit2',4,SH),BOOT,('vest',3,av),('pads',3,pads()),('knees',6,knees()),('light',5,front(av,.02,.66,.675,.006)),('light2',5,lambda P: np.minimum(*[np.maximum(ell(P,(.128*s,0,.73),(.051,.053,.033)),np.abs(P[2]-.715)-.005) for s in(1,-1)])),('belt',6,belt(.535,.016,.034)),('gear',6,pouches(.52),'hips'),('brace',6,bracer())],
 'a cyberpunk armored guard, heavy red ballistic chest plate and red shoulder plates with glowing green light strips, blue bodysuit, teal belt with pouches, teal knee pads and bracers, teal boots','a cyberpunk armored guard seen from behind, red ballistic back plate and red shoulder plates with a glowing green light strip, blue bodysuit, teal belt with pouches, teal boots','cyber',role='guard')
rc=lambda P: smin(top_(.034,.5,.028,.475)(P),skirt(P,.57,.34,.1,.15,.86,.004),.02)
add('raincoat',[('leg',3,legs(.004,.56,.05)),('boots',5,boots_(.2,.02)),('coat',8,rc),('hood',8,hood_down(),'spine'),('zip',5,front(rc,.006,.35,.75,.006)),('body',3,shirtfront(.04,.03,.62))],
 'a cyberpunk shiny white plastic raincoat with glowing green zipper, red bodysuit and red tights, tall green rubber boots','a cyberpunk shiny white plastic raincoat with hood down, red tights, tall green rubber boots','cyber','f')
cs=lambda P: smin(top_(.022,.5,.016,.475)(P),skirt(P,.57,.41,.088,.105,.84,0),.02)
add('corpo',[('trousers',4,T),SHOE,('jacket',3,cs),('collar',3,collar(.052,.77,.024),'spine'),('line',7,lambda P: np.maximum(np.maximum(cs(P)-.005,np.abs(P[0]*.9+(P[2]-.6)*.25)-.006),P[1]+.01)),('belt',6,belt(.555,.01,.03))],
 'a futuristic corporate suit, sleek red asymmetric jacket with standing collar and a thin yellow line down the front, blue trousers, teal shoes','a futuristic corporate suit, sleek red jacket with standing collar, blue trousers, teal shoes','cyber')
bj=top_(.034,.42,.028,.478)
add('kid-bomber',[('shorts',4,legs(.02,.56,.27)),SNEAK,('jacket',3,bj),('stripe',5,stripes(bj,(.44,.62),.01,.004)),('collar',5,collar(.056,.76,.014),'spine')],
 'an oversized red bomber jacket with glowing green stripes, blue shorts, bare tan shins, white sneakers',None,'cyber',kid=True)
# ---------------- space
js=mn(legs(.016),top_(.018,.5,.016,.475))
add('jumpsuit',[('suit',3,js),BOOT,('yoke',8,lambda P: np.maximum(js(P)-.005,.69-P[2]-.0)),('belt',6,belt(.55,.013,.03)),('zip',7,front(js,.005,.5,.69,.005)),('patch',5,lambda P: sph(P,(.05,-.085,.655),.012),'spine')],
 'a science fiction spaceship crew jumpsuit, red with white shoulder panels, yellow zipper, green round patch on the chest, teal belt, teal boots','a science fiction spaceship crew jumpsuit, red with white shoulder panels, teal belt, teal boots','space')
un=lambda P: smin(top_(.02,.5,.015,.475)(P),skirt(P,.57,.42,.086,.102,.84,0),.02)
add('officer',[('trousers',3,T),('boots',6,boots_(.24,.014)),('tunic',4,un),('collar',7,collar(.05,.765,.012),'spine'),('trim',7,lambda P: np.maximum(np.maximum(un(P)-.005,np.abs(P[0]*.8+(P[2]-.62)*.35)-.007),P[1]+.01)),('cuff',7,cuffs(.485,.008,.022)),('belt',6,belt(.555,.013,.031)),('pip',7,lambda P: np.minimum(sph(P,(.05,-.08,.7),.007),sph(P,(.066,-.074,.7),.007)),'spine')],
 'a science fiction starship officer uniform, blue tunic with yellow collar, yellow diagonal piping and yellow cuff bands, teal belt, red trousers, tall teal boots','a science fiction starship officer uniform, blue tunic with yellow collar and cuff bands, teal belt, red trousers, tall teal boots','space')
add('dockhand',[('overall',3,mn(legs(.022,.58),lambda P: np.maximum(vest(.02,.5,.68)(P),np.abs(P[0])-.075))),('tee',8,TEE),BOOT,('harness',6,lambda P: np.maximum(torso(P)-.03,np.abs(np.abs(P[0])-.055)-.01)),('belt',6,belt(.55,.015,.034)),('tools',7,pouches(.52),'hips'),('glove',6,bracer(.475,.025,.014))],
 'a science fiction mechanic, red bib overalls with teal shoulder straps over a white short sleeve t-shirt, bare tan upper arms, teal gloves, teal tool belt with yellow tools, teal boots','a science fiction mechanic, red bib overalls with crossed teal shoulder straps over a white t-shirt, teal gloves, teal tool belt with yellow tools, teal boots','space')
rb=dress(.08,.15,.018,.755,.56,.088,.004)
add('spacerobe',[SHOE,('robe',8,rb),('arms',8,sleeve(.018,.485,.02)),('panel',4,lambda P: np.maximum(np.maximum(rb(P)-.006,np.abs(P[0])-.03-np.clip(.56-P[2],0,1)*.05),P[1]+.01)),('collar',4,collar(.06,.772,.03),'spine'),('gem',5,lambda P: ell(P,(0,-.09,.69),(.014,.01,.018)),'spine'),('belt',7,belt(.565,.009,.03))],
 'an elegant science fiction long white robe with wide sleeves, tall blue collar, blue front panel down to the hem, green gem on the chest, thin yellow belt','an elegant science fiction long white robe with wide sleeves, tall blue collar, thin yellow belt','space')
pl=vest(.032,.54,.752)
add('trooper',[('suit',4,legs(.012)),('suit2',4,top_(.014,.47,.012,.475)),('plate',8,pl),('pads',8,pads((.05,.054,.034))),('thigh',8,lambda P: np.minimum(*[np.maximum(thigh(P,s)-.022,np.abs(P[2]-.39)-.05) for s in(1,-1)])),('shin',8,boots_(.24,.022)),('arm',8,bracer(.52,.04,.02)),('belt',6,belt(.535,.015,.03)),('mark',3,stripes(pl,(.62,),.01,.005)),('light',5,lambda P: ell(P,(.04,-.095,.69),(.014,.01,.008)),'spine')],
 'a science fiction space marine, white armor plates on chest, shoulders, forearms, thighs and shins with a red stripe, blue undersuit, teal belt, small green light on the chest','a science fiction space marine seen from behind, white armor back plate, shoulder plates, forearm, thigh and shin plates with a red stripe, blue undersuit, teal belt','space',role='guard')
ev=mn(legs(.034),top_(.036,.48,.032,.47))
add('eva',[('suit',8,ev),('boots',6,boots_(.16,.03)),('glove',6,lambda P: np.minimum(hand(P,1),hand(P,-1))-.006),('stripe',3,lambda P: np.minimum(stripes(sleeve(.032,.46),(.6,),.012,.005)(P),np.minimum(*[np.maximum(thigh(P,s)-.036,np.abs(P[2]-.36)-.012) for s in(1,-1)]))),('ring',7,collar(.066,.765,.014),'spine'),('chest',4,slab((0,-.105,.65),(.045,.012,.035)),'spine'),('light',5,slab((.02,-.122,.655),(.01,.004,.008),.002),'spine'),('pack',4,slab((0,.115,.66),(.07,.03,.09),.012),'spine')],
 'a bulky white astronaut spacesuit with red stripes on arms and legs, yellow neck ring, blue chest control box with green button, teal gloves and boots','a bulky white astronaut spacesuit with red stripes on arms and legs, big blue life support backpack, teal gloves and boots','space',neg_ok=True)
add('kid-jump',[('suit',3,mn(legs(.02),top_(.02,.5,.018,.475))),BOOT,('belt',6,belt(.55,.013,.034)),('patch',5,lambda P: sph(P,(.045,-.09,.67),.015),'spine'),('yoke',8,lambda P: np.maximum(top_(.02,.5,.018,.475)(P)-.004,.7-P[2]))],
 'a small red spaceship crew jumpsuit with white shoulders, green round patch, teal belt, teal boots',None,'space',kid=True)
# ---------------- after the end
du=longcoat(.15,.16,.024,.026,.018,.1)
add('duster',[TROUS,('boots',6,boots_(.2,.016,.008)),('shirt',8,body_shirt(.013)),('coat',3,du),('scarf',5,scarf(),'spine'),('belt',6,belt(.545,.014,.022)),('patch',4,lambda P: np.minimum(np.maximum(du(P)-.004,np.maximum(np.abs(P[0]-.1)-.025,np.abs(P[2]-.33)-.03)),np.maximum(du(P)-.004,np.maximum(np.abs(P[0]+.05)-.025,np.maximum(np.abs(P[2]-.5)-.025,-P[1])))))],
 'a post apocalyptic wanderer, long worn red duster coat with blue patches and a torn hem, green scarf, dirty white shirt, blue trousers, teal boots','a post apocalyptic wanderer, long worn red duster coat with blue patches and a torn hem, green scarf, teal boots','scrap')
lj=lambda P: np.maximum(top_(.024,.5,.018,.475)(P),-np.maximum(np.abs(P[0])-.034,P[1]+.02))
add('raider',[('trousers',3,T),('boots',6,boots_(.2,.018,.006)),('tank',8,body_shirt(.012)),('jacket',6,lj),('pad',4,lambda P: ell(P,(.13,0,.735),(.06,.062,.042))),('studs',7,lambda P: np.min([sph(P,(.13+.045*np.cos(a),-.045*np.sin(a)-.01,.76),.009) for a in(.4,1.2,2.0)]+[sph(P,(-.12,-.03+.03*k,.75),.008) for k in range(2)],0)),('belt',7,belt(.54,.01,.026)),('knee',6,knees())],
 'a post apocalyptic wasteland raider, open teal leather jacket with yellow metal studs, one big blue rubber tire shoulder pad, dirty white tank top, torn red trousers, teal boots with straps','a post apocalyptic wasteland raider, teal leather jacket with yellow metal studs, one big blue rubber tire shoulder pad, torn red trousers, teal boots','scrap')
po=poncho(.42,.19)
add('poncho',[TROUS,('boots',6,boots_(.16,.014)),('shirt',8,SH),('poncho',3,po),('band',5,hem(po,.455,.016,.005)),('hood',3,hood_down(),'spine')],
 'a frayed red poncho with a green stripe near the hem, white long sleeves, blue trousers with patches, teal boots','a frayed red poncho with a green stripe near the hem and a hood hanging down the back, blue trousers, teal boots','scrap')
add('scavver',[('cargo',3,legs(.022,.56,.12)),('boots',6,boots_(.18,.018,.008)),('tank',8,vest(.012,.47,.72)),('wrap',8,bracer(.52,.05,.01)),('belt',6,belt(.54,.015,.03)),('gear',6,pouches(.52),'hips'),('strap',6,strap(.022)),('bandana',5,lambda P: ell(P,(0,-.01,.752),(.07,.07,.02)),'spine')],
 'a post apocalyptic scavenger, dirty white tank top, bare tan shoulders, white bandage wraps on the forearms, green neck bandana, teal strap across the chest, teal belt with pouches, baggy red cargo trousers, teal boots','a post apocalyptic scavenger, dirty white tank top, bare tan shoulders, white bandage wraps on the forearms, teal strap across the back, teal belt with pouches, baggy red cargo trousers, teal boots','scrap')
rd=dress(.24,.145,.016,.74)
add('ragdress',[('leg',4,legs(.006,.5,.05)),('boots',6,boots_(.18,.016,.006)),('dress',3,rd),('over',5,lambda P: np.maximum(skirt(P,.57,.38,.095,.135,.84,.006),-np.maximum(P[0]-.02,-1))),('arms',8,sleeve(.01,.56)),('belt',6,belt(.555,.014,.034)),('gear',6,pouches(.53),'hips')],
 'a post apocalyptic ragged layered red dress with a green cloth overskirt, torn hem, white short sleeves, teal belt with pouches, blue leggings, teal boots','a post apocalyptic ragged layered red dress with a green cloth overskirt, torn hem, white short sleeves, teal belt, blue leggings, teal boots','scrap','f')
sc=vest(.032,.5,.752)
add('scrapguard',[('trousers',4,T),('boots',6,boots_(.2,.018,.006)),('shirt',3,SH),('plate',7,sc),('pad',7,pads((.055,.056,.036))),('shin',7,lambda P: np.minimum(*[np.maximum(shin(P,s)-.024,np.abs(P[2]-.2)-.045) for s in(1,-1)])),('strap',6,lambda P: np.maximum(torso(P)-.037,np.abs(np.abs(P[0])-.05)-.009)),('belt',6,belt(.535,.015,.034)),('brace',6,bracer())],
 'a post apocalyptic settlement guard in scrap metal armor, riveted yellow metal chest plate and yellow shoulder plates held by teal straps, red shirt sleeves, yellow shin guards, blue trousers, teal boots','a post apocalyptic settlement guard in scrap metal armor, riveted yellow metal back plate and yellow shoulder plates held by teal straps, red shirt sleeves, blue trousers, teal boots','scrap',role='guard')
kp=poncho(.4,.19)
add('kid-rag',[('shorts',4,legs(.018,.56,.2)),('boots',6,boots_(.14,.014)),('tunic',3,lambda P: smin(top_(.022,.5,.016,.5)(P),skirt(P,.57,.38,.09,.125,.84,.005),.02)),('scarf',5,scarf(),'spine'),('belt',6,belt(.545,.012,.034))],
 'a ragged patched red tunic too big for a child, green scarf, teal rope belt, blue shorts, bare tan shins, teal boots',None,'scrap',kid=True)
# ---------------- the east
def wide(f0=.03,z0=.475): return sleeve(.016,z0,f0)
ru=lambda P: skirt(P,.64,.03,.088,.17,.84,.005,11)
add('ruqun',[('top',3,top_(.016,.56,None) if False else body_shirt(.015,.55)),('arms',3,wide(.034,.47)),('skirt',4,ru,'long'),('collar',8,mn(wrap(),wrap2())),('sash',5,belt(.63,.016,.028)),('ribbon',5,lambda P: np.minimum(rcone(P,(.02,-.1,.62),(.028,-.135,.36),.008,.01),rcone(P,(-.004,-.1,.62),(-.002,-.135,.4),.008,.01)),'hips')],
 'chinese hanfu ruqun, red cross collar top with wide flowing sleeves and white collar edge, long pleated blue skirt from the chest to the ground, green sash with hanging ribbons','chinese hanfu ruqun, red top with wide flowing sleeves, long pleated blue skirt from the chest to the ground, green sash','eastern','f')
lr=dress(.07,.14,.018,.755,.56,.088,.003)
add('scholar',[('boots',6,shoes(.012,.09)),('robe',3,lr,'long'),('arms',3,wide(.03,.47)),('collar',8,mn(wrap(),wrap2())),('belt',4,belt(.56,.02,.034)),('jade',5,lambda P: rcone(P,(.05,-.105,.53),(.052,-.12,.4),.007,.009),'hips')],
 'a chinese scholar robe, long red cross collar robe with wide sleeves and white collar edge, broad blue belt, green jade pendant hanging from the belt, teal cloth shoes','a chinese scholar robe, long red robe with wide sleeves, broad blue belt, teal cloth shoes','eastern')
wj=lambda P: smin(top_(.02,.5,.018,.52)(P),skirt(P,.57,.4,.088,.115,.84,0),.02)
add('peasant',[('trousers',4,legs(.02,.56,.14)),('sandal',6,shoes(.006,.05)),('jacket',3,wj),('collar',8,mn(wrap(.024),wrap2(.024))),('belt',8,belt(.555,.014,.034))],
 'an asian farm worker, short red cross collar jacket with rolled sleeves, white cloth belt, loose blue trousers rolled at the calf, bare tan ankles, teal straw sandals','an asian farm worker, short red jacket with rolled sleeves, white cloth belt, loose blue trousers rolled at the calf, bare tan ankles, teal straw sandals','eastern')
wr=dress(.12,.15,.016,.755,.56,.088,.004)
wv=lambda P: np.maximum(dress(.2,.16,.026,.755,.56,.095,.004)(P),-np.maximum(np.abs(P[0])-.036-np.clip(.56-P[2],0,1)*.08,P[1]+.02))
add('swordsman',[('boots',6,boots_(.2,.014)),('robe',8,wr,'long'),('arms',8,sleeve(.016,.5,.022)),('vest',4,wv,'long'),('collar',3,mn(wrap(.022),wrap2(.022))),('belt',3,belt(.56,.018,.038)),('tassel',5,lambda P: rcone(P,(-.05,-.11,.53),(-.055,-.13,.38),.008,.011),'hips'),('brace',6,bracer(.5,.028,.02))],
 'a wuxia swordsman, flowing white robe with a sleeveless long blue outer robe worn open, red collar edge and broad red belt, green tassel, teal forearm bracers, teal boots','a wuxia swordsman, sleeveless long blue outer robe over a flowing white robe, broad red belt, teal forearm bracers, teal boots','eastern')
bz=lambda P: np.maximum(dress(.12,.16,.026,.755,.56,.095,.004)(P),-np.maximum(np.abs(P[0])-.03-np.clip(.56-P[2],0,1)*.06,P[1]+.02))
add('beizi',[SHOE,('dress',8,dress(.06,.14,.014),'long'),('coat',3,bz,'long'),('arms',3,wide(.022,.47)),('edge',5,lambda P: np.maximum(np.maximum(bz(P)-.005,np.abs(np.abs(P[0])-.038-np.clip(.56-P[2],0,1)*.06)-.009),P[1]+.02),'long'),('belt',4,belt(.6,.012,.02))],
 'a song dynasty chinese lady, long open red overcoat with green embroidered edges and narrow long sleeves over a white dress, thin blue belt, teal shoes','a song dynasty chinese lady, long red overcoat with long sleeves, white dress hem below, teal shoes','eastern','f')
la=lambda P: smin(vest(.03,.5,.75)(P),skirt(P,.56,.33,.1,.14,.86,0),.015)
add('lamellar',[('trousers',4,T),('boots',6,boots_(.22,.016)),('arms',4,sleeve(.014,.475)),('armor',3,la),('rows',3,stripes(la,(.37,.42,.47,.52,.61,.66,.71),.018,.004)),('pads',3,pads((.055,.056,.04))),('mirror',7,lambda P: np.maximum(np.minimum(*[np.hypot(P[0]-.038*s,P[2]-.665)-.024 for s in(1,-1)]),np.abs(P[1]+.09)-.016),'spine'),('belt',6,belt(.55,.016,.036)),('sash',5,scarf(),'spine'),('brace',6,bracer())],
 'an ancient chinese soldier in red lamellar armor made of rows of small plates, two round yellow metal chest mirrors, red shoulder guards, green neck scarf, teal belt, blue sleeves and trousers, teal boots','an ancient chinese soldier in red lamellar armor made of rows of small plates, red shoulder guards, green neck scarf, teal belt, blue sleeves and trousers, teal boots','eastern',role='guard')
mk_=lambda P: np.maximum(torso(P)-.028,-(P[0]*.8+(P[2]-.70)*.9))
add('monk',[('sandal',6,shoes(.006,.05)),('robe',8,dress(.16,.14,.016,.755),'long'),('arms',8,wide(.022,.48)),('kasaya',3,lambda P: smin(mk_(P),skirt(P,.57,.24,.095,.145,.84,.004),.02)),('edge',7,lambda P: np.maximum(torso(P)-.034,np.abs(P[0]*.8-(P[2]-.70)*.9*-1)-.009)),('beads',5,lambda P: np.maximum(np.abs(np.hypot(P[0]/.055,(P[2]-.69)/.075)-1)*.055-.007,np.abs(P[1]+.095)-.014),'spine')],
 'a buddhist monk, red kasaya robe draped over one shoulder with a yellow edge over a white long robe, green prayer bead necklace, teal sandals','a buddhist monk, red kasaya robe draped over one shoulder over a white long robe, teal sandals','eastern')
add('kid-tang',[('trousers',4,legs(.02,.56,.09)),('shoes',6,shoes(.012,.06)),('jacket',3,wj),('collar',8,mn(wrap(.024),wrap2(.024))),('belt',5,belt(.555,.012,.034))],
 'a short red cross collar chinese jacket with white collar, green cloth belt, loose blue trousers, teal cloth shoes',None,'eastern',kid=True)
# ---------------- old world: arms and callings
pt=vest(.03,.53,.752)
add('plate',[('mail',4,top_(.014,.46,.012,.475)),('hose',4,legs(.012)),('plate',7,pt),('pads',7,pads((.058,.06,.042))),('arm',7,bracer(.52,.04,.02)),('fauld',7,lambda P: skirt(P,.56,.44,.095,.12,.86,0)),('leg',7,mn(lambda P: np.minimum(*[np.maximum(thigh(P,s)-.02,np.abs(P[2]-.37)-.05) for s in(1,-1)]),boots_(.26,.02))),('tabard',3,lambda P: np.maximum(np.maximum(dress(.33,.125,.036,.7)(P),np.abs(P[0])-.05),-1)),('belt',6,belt(.555,.013,.044))],
 'a medieval knight in full yellow plate armor, big shoulder plates, armored arms and legs, red tabard down the front with a teal belt, blue chainmail','a medieval knight in full yellow plate armor, big shoulder plates, armored arms and legs, red tabard hanging down the back, teal belt','medieval',role='hero')
gb_=lambda P: smin(top_(.024,.5,.016,.56)(P),skirt(P,.57,.34,.092,.13,.85,.002),.02)
add('watch',[('hose',4,T),('boots',6,boots_(.2,.015,.007)),('mail',8,top_(.018,.45,.014,.475)),('gambeson',3,gb_),('belt',6,belt(.555,.015,.038)),('buckle',7,lambda P: ell(P,(0,-.108,.555),(.015,.01,.015)),'hips'),('pads',7,pads((.046,.048,.03))),('emblem',7,lambda P: ell(P,(0,-.094,.665),(.02,.01,.026)),'spine'),('glove',6,bracer(.485,.025,.018))],
 'a medieval town guard, red quilted tabard with a yellow emblem on the chest over white chainmail sleeves, yellow metal shoulder caps, teal belt and gloves, blue hose, teal boots','a medieval town guard, red quilted tabard over white chainmail sleeves, yellow metal shoulder caps, teal belt and gloves, blue hose, teal boots','medieval',role='guard')
mg=dress(.05,.15,.02,.755,.56,.09,.004)
add('wizard',[SHOE,('robe',3,mg,'long'),('arms',3,sleeve(.018,.475,.035)),('trim',7,mn(hem(mg,.05,.016,.005),),'long'),('stole',4,lambda P: np.maximum(np.maximum(mg(P)-.007,np.abs(np.abs(P[0])-.035)-.016),np.maximum(P[1]+.01,.2-P[2])),'long'),('sash',5,belt(.565,.016,.034)),('cowl',4,lambda P: ell(P,(0,.008,.742),(.105,.092,.026)),'spine')],
 'a fantasy wizard robe, long red robe with wide sleeves and yellow trim at the hem, blue shoulder cowl and blue stole, green sash, teal shoes','a fantasy wizard robe, long red robe with wide sleeves and yellow trim at the hem, blue shoulder cowl, green sash','medieval',role='hero')
add('ranger',[TROUS,('boots',6,boots_(.25,.016,.007)),('shirt',3,SH),('cuirass',6,lambda P: smin(vest(.024,.52,.73)(P),skirt(P,.56,.42,.092,.112,.85,0),.015)),('cloak',5,cape(.16,.14),capeW),('cowl',5,lambda P: ell(P,(0,.01,.745),(.098,.088,.03)),'spine'),('strap',7,strap(.031,.008)),('brace',6,bracer()),('clasp',7,lambda P: sph(P,(0,-.088,.735),.013),'spine')],
 'a fantasy ranger, teal leather cuirass over a red shirt, green hooded cloak with a yellow clasp, yellow strap across the chest, teal bracers, blue trousers, tall teal boots','a fantasy ranger from behind, long green hooded cloak covering the back, blue trousers, tall teal boots','medieval',role='hero')
pr=dress(.06,.145,.018,.755,.56,.088,.004)
add('priest',[SHOE,('robe',8,pr,'long'),('arms',8,sleeve(.017,.475,.03)),('stole',4,lambda P: np.maximum(np.maximum(pr(P)-.007,np.abs(np.abs(P[0])-.03)-.017),np.maximum(P[1]+.01,.16-P[2])),'long'),('trim',7,hem(pr,.06,.014,.005),'long'),('belt',7,belt(.56,.009,.03)),('amulet',7,lambda P: ell(P,(0,-.094,.665),(.016,.009,.02)),'spine'),('cuff',3,cuffs(.49,.012,.052))],
 'a fantasy cleric, long white robe with yellow trim, blue stole hanging down the front, yellow sun amulet, red cuffs on wide sleeves','a fantasy cleric, long white robe with yellow trim, red cuffs on wide sleeves, thin yellow belt','medieval',role='hero')
VAR=[('hoodie','heavy'),('suit','heavy'),('tee','muscular'),('sundress','curvy'),('denim','slim'),('puffer','curvy'),('threepiece','heavy'),('daydress','curvy'),('waistcoat','muscular'),('overcoat','slim'),('neoncoat','slim'),('crop','curvy'),('techwear','heavy'),('merc','muscular'),('jumpsuit','heavy'),('officer','curvy'),('dockhand','muscular'),('duster','slim'),('raider','muscular'),('ragdress','curvy'),('poncho','heavy'),('scholar','heavy'),('ruqun','curvy'),('peasant','muscular'),('swordsman','slim'),('watch','muscular'),('hoodie','dwarf'),('watch','dwarf'),('jumpsuit','dwarf'),('techwear','gnome'),('raider','dwarf'),('peasant','dwarf'),('dockhand','gnome'),('waistcoat','dwarf'),('hoodie','gnome')]
def jobs():
    J=[(n,n,None,o.get('kid',False)) for n,o in O.items()]; return J+[(f'{b}-{n}',n,b,False) for n,b in VAR]
