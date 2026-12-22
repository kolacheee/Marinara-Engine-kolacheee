"""who lives in each setting: writes looks/<set>.json"""
import json,os
OUT={}
def S(name): OUT[name]=[]; return OUT[name]
FEM={'fa','fb','fc','kb'}
def a(L,id,face,hair,outfit,race='human',**k):
    x=dict(id=id,outfit=outfit,race=race); 
    if face in('fa','fb','fc','fe','fg','fh','kb','kc'): x.update(face=face,sex='f' if face in FEM else 'm')
    else: x.update(head=face,sex=k.pop('sex','x'))
    if hair: x['hair']=hair
    if face in('kb','kc'): x['kid']=True
    x.update(k); L.append(x)
def people(L,rows,p):
    for i,r in enumerate(rows): f,h,o=r[:3]; a(L,f'{p}{i+1:02}',f,h,o,**(r[3] if len(r)>3 else {}))
# ---- modern
M=S('modern')
people(M,[('fa','ub','blouse'),('fb','uc','puffer'),('fc','hi','sundress'),('fa','ue','hoodie'),('fb','us','denim'),('fa','ug','curvy-puffer'),('fb','up','curvy-sundress',dict(wear=['shades'])),('fc','ub','blouse',dict(wear=['glasses'])),('fa','n3','sundress',dict(hat='straw')),('fb','un','slim-denim'),('fa','uo','hoodie',dict(hat='headphones')),('fb','hh','tee'),('fa','uc','puffer',dict(hat='beanie')),('fb','headscarf' and None,'blouse',dict(hat='headscarf'))],'w')
people(M,[('fg','ua','suit'),('fe','uh','hoodie',dict(beard='ba')),('fh','he','suit',dict(wear=['glasses'])),('fg','ud','tee'),('fe','uf','puffer',dict(hat='beanie',beard='bc')),('fg','hd','denim',dict(hat='ballcap')),('fe','uh','heavy-suit'),('fg','us','heavy-hoodie'),('fe','uf','muscular-tee',dict(beard='be')),('fg','up','hoodie',dict(hat='headphones')),('fh','hl','puffer',dict(hat='flatcap')),('fg','ua','slim-denim',dict(wear=['shades'])),('fe','hd','hivis',dict(hat='hardhat')),('fg',None,'suit',dict(hat='turban',beard='bc'))],'m')
people(M,[('kc','c4','kid-tee'),('kb','hh','kid-dun'),('kc','uh','kid-tee',dict(hat='ballcap')),('kb','ub','kid-dun'),('kc','us','kid-tee'),('kb','uo','kid-tee')],'k')
people(M,[('fg','uf','police',dict(hat='peaked')),('fa','ue','police',dict(hat='peaked')),('fe','uh','police',dict(beard='ba'))],'g')
# ---- the twenties
T=S('twenties')
people(T,[('fa','ub','flapper',dict(hat='cloche')),('fb','uj','flapper'),('fa','uj','daydress'),('fb','ub','furcoat',dict(hat='cloche')),('fc','hi','daydress',dict(hat='straw')),('fb','us','curvy-daydress'),('fa','ub','curvy-daydress',dict(hat='cloche')),('fc','uj','furcoat'),('fb','hb','daydress'),('fa','uj','overcoat',dict(hat='fedora')),('fb','ub','flapper',dict(wear=[],orn=['ofeather']))],'w')
people(T,[('fg','ua','threepiece',dict(hat='fedora')),('fe','ua','overcoat',dict(hat='fedora',beard='ba')),('fh','he','threepiece',dict(hat='tophat',wear=['glasses'])),('fg','uf','waistcoat',dict(hat='flatcap')),('fe','ua','heavy-threepiece'),('fg','ua','threepiece'),('fe','uh','muscular-waistcoat',dict(beard='be')),('fg','uf','slim-overcoat',dict(hat='fedora')),('fh','hl','waistcoat',dict(hat='flatcap',beard='bc')),('fe','uf','waistcoat',dict(hat='straw')),('fg','ua','dwarf-waistcoat',dict(hat='flatcap'))],'m')
T[-1]['race']='dwarf'
people(T,[('kc','uh','kid-knick',dict(hat='flatcap')),('kb','ub','kid-sailor'),('kc','c4','kid-knick'),('kb','hh','kid-sailor'),('kb','hk','kid-sailor'),('kc','ua','kid-knick')],'k')
people(T,[('fg','uf','bobby',dict(hat='peaked')),('fe','uf','bobby',dict(hat='peaked',beard='ba')),('fh','uf','bobby',dict(hat='peaked'))],'g')
# ---- cyberpunk
C=S('cyber')
people(C,[('fa','un','crop'),('fb','ub','raincoat'),('fa','ug','slim-neoncoat',dict(wear=['shades'])),('fb','uo','techwear'),('fa','ue','corpo'),('fc','ub','corpo',dict(wear=['glasses'])),('fb','un','curvy-crop',dict(orn=['oimplant'])),('fa','ub','raincoat',dict(hat='cybervisor')),('fb','us','crop',dict(hat='headphones')),('fa','up','neoncoat'),('fc','un','techwear')],'w')
people(C,[('fg','ho','neoncoat'),('fe','uf','techwear',dict(hat='gasmask')),('fg','ua','corpo'),('fe','uh','heavy-techwear',dict(beard='ba')),('fg','ug','slim-neoncoat',dict(hat='cybervisor')),('fe','ho','techwear',dict(orn=['oimplant'])),('fh','he','corpo'),('fg','ud','neoncoat',dict(wear=['shades'])),('fe','uf','techwear',dict(hat='beanie',beard='bc')),('fg',None,'neoncoat',dict(hat='hoodup')),('fh','hl','raincoat',dict(hat='conical'))],'m')
people(C,[('kc','un','kid-bomber'),('kb','uo','kid-bomber'),('kc','ho','kid-bomber'),('kb','ub','kid-bomber',dict(hat='headphones')),('kc','us','kid-bomber',dict(hat='beanie'))],'k')
people(C,[('fg','uf','merc',dict(hat='riothelm')),('fe','uf','muscular-merc',dict(hat='riothelm')),('fb','ue','merc',dict(hat='cybervisor'))],'g')
for x in [('and1','android','corpo','android'),('and2','android','raincoat','android'),('rob1','robot','techwear','robot'),('rob2','robot','neoncoat','robot')]: a(C,x[0],x[1],None,x[2],x[3])
a(C,'cat1','fa','ub','crop','catfolk',orn=['ocat'],back=['tcat:4>2']); a(C,'cat2','fg','uh','techwear','catfolk',orn=['ocat'],back=['tcat:4>2']); a(C,'orc1','fe','ho','muscular-merc','orc',orn=['ta']); a(C,'elf1','fb','ue','slim-neoncoat','elf',orn=['ea']); a(C,'elf2','fg','ug','corpo','elf',orn=['ec']); a(C,'gno1','fg','ho','gnome-techwear','gnome',hat='goggles'); a(C,'fox1','fox',None,'neoncoat','beastfolk',back=['tfox:4>1'])
# ---- space
P=S('space')
people(P,[('fa','ue','jumpsuit'),('fb','ub','officer'),('fc','ui','spacerobe'),('fa','ur','curvy-officer'),('fb','us','jumpsuit'),('fa','uc','spacerobe'),('fb','uk','dockhand'),('fc','ub','officer'),('fa','un','jumpsuit',dict(hat='headphones')),('fb','uo','dockhand',dict(hat='goggles'))],'w')
people(P,[('fg','ua','officer'),('fe','uf','dockhand',dict(beard='ba')),('fg','uf','jumpsuit'),('fh','he','spacerobe'),('fe','uh','heavy-jumpsuit',dict(beard='bc')),('fg','us','jumpsuit',dict(hat='ballcap')),('fe','uf','muscular-dockhand'),('fg','ud','dockhand',dict(hat='goggles')),('fh','ua','officer'),('fg',None,'eva',dict(hat='spacehelm'))],'m')
people(P,[('kc','uh','kid-jump'),('kb','uo','kid-jump'),('kc','us','kid-jump'),('kb','ur','kid-jump')],'k')
people(P,[('fg',None,'trooper',dict(hat='trooperhelm')),('fb','ue','trooper'),('fe',None,'trooper',dict(hat='trooperhelm'))],'g')
for x in [('gry1','grey','spacerobe','grey'),('gry2','grey','jumpsuit','grey'),('mnt1','mantis','officer','insectoid'),('mnt2','mantis','jumpsuit','insectoid'),('sqd1','squid','spacerobe','cephalopod'),('sqd2','squid','officer','cephalopod'),('cry1','crystal','jumpsuit','crystalline'),('cyc1','cyclops','muscular-dockhand','cyclopean'),('fsh1','fishman','jumpsuit','aquatic'),('liz1','lizard','dockhand','reptilian'),('liz2','dragon','officer','reptilian'),('rob1','robot','jumpsuit','robot'),('and1','android','officer','android'),('bir1','bird','officer','avian'),('frg1','frog','dockhand','amphibian'),('slm1','slime','jumpsuit','ooze')]:
    k={}; 
    if x[0].startswith('liz'): k=dict(back=['tlizard:3>1'])
    if x[0]=='mnt1': k=dict(back=['xarms:3>4'])
    if x[0]=='bir1': k=dict(back=['tbird:4>2'])
    a(P,x[0],x[1],None,x[2],x[3],**k)
a(P,'ant1','fa','ub','officer','antennaed',orn=['oantenna']);a(P,'ant2','fg','uf','jumpsuit','antennaed',orn=['oantenna']);a(P,'rdg1','fe','he','officer','ridged',orn=['oridge']);a(P,'rdg2','fb','uc','jumpsuit','ridged',orn=['oridge']);a(P,'tls1','fa',None,'spacerobe','headtailed',orn=['otails']);a(P,'tls2','fg',None,'jumpsuit','headtailed',orn=['otails']);a(P,'psi1','fb','ue','spacerobe','threeeyed',wear=['othird']);a(P,'psi2','fg',None,'officer','threeeyed',wear=['othird']);a(P,'cat1','cat',None,'officer','beastfolk',back=['tcat:4>1'])
a(P,'fin1','fa','ub','jumpsuit','aquatic',orn=['ofin']); a(P,'dw1','fe','he','dwarf-jumpsuit','dwarf',beard='bg'); a(P,'gn1','fh','hl','gnome-dockhand','gnome',hat='goggles')
# ---- wasteland
W=S('scrap')
people(W,[('fa','ug','scavver'),('fb','up','ragdress'),('fc','hi','poncho'),('fa','n3','duster',dict(hat='cowboy')),('fb','us','raider'),('fa','ur','curvy-ragdress'),('fb','ue','scavver',dict(hat='goggles')),('fc','hg','ragdress',dict(hat='straw')),('fa','un','raider',dict(wear=['eyepatch'])),('fb',None,'poncho',dict(hat='headscarf')),('fa','hj','duster')],'w')
people(W,[('fg','ug','duster',dict(hat='cowboy')),('fe','ho','raider',dict(beard='bc')),('fh','he','poncho',dict(beard='bd')),('fg','uf','scavver',dict(hat='gasmask')),('fe','hd','muscular-raider',dict(beard='ba')),('fg','up','slim-duster'),('fh','hl','duster',dict(hat='straw',beard='bb')),('fe','uf','heavy-poncho',dict(hat='cowboy')),('fg','ho','raider',dict(hat='goggles')),('fg','ug','scavver',dict(hat='bandana')),('fe','he','duster',dict(wear=['eyepatch'],beard='be'))],'m')
people(W,[('kc','c4','kid-rag'),('kb','ug','kid-rag'),('kc','ug','kid-rag',dict(hat='goggles')),('kb','up','kid-rag'),('kc','us','kid-rag')],'k')
people(W,[('fe','uf','scrapguard',dict(hat='kettlehat')),('fb','ug','scrapguard',dict(hat='goggles')),('fg','ho','scrapguard',dict(hat='gasmask'))],'g')
a(W,'gob1','fg','ho','scavver','goblin',orn=['ed']); a(W,'orc1','fe','ho','muscular-raider','orc',orn=['ta']); a(W,'dwf1','fe','he','dwarf-raider','dwarf',beard='bg',hat='goggles'); a(W,'ghl1','skeleton',None,'duster','undead',hat='cowboy' and None); a(W,'rat1','mouse',None,'scavver','beastfolk',back=['tcat:4>1']); a(W,'liz1','lizard',None,'poncho','reptilian',back=['tlizard:3>1']); a(W,'rob1','robot',None,'duster','robot'); a(W,'mut1','cyclops',None,'raider','cyclopean'); a(W,'mut2','fg','ug','scavver','mutant',back=['xarms:3>1']); a(W,'bul1','bull',None,'muscular-raider','minotaur')
# ---- eastern
E=S('eastern')
people(E,[('fa','ul','ruqun'),('fb','uk','beizi'),('fc','hf','beizi'),('fa','uk','curvy-ruqun'),('fb','uo','ruqun'),('fa','ur','peasant'),('fc','hi','peasant',dict(hat='conical')),('fb','ul','beizi'),('fa','uk','swordsman'),('fb','hk','peasant'),('fa','uc','ruqun')],'w')
people(E,[('fg','uk','scholar'),('fh','ud','scholar',dict(beard='bf')),('fe','ud','peasant',dict(hat='conical')),('fg','uk','slim-swordsman'),('fe','ud','heavy-scholar',dict(beard='bc')),('fg',None,'monk'),('fh',None,'monk',dict(beard='bd')),('fe','ud','muscular-peasant',dict(beard='ba')),('fg','uk','swordsman',dict(hat='conical')),('fh','ud','peasant',dict(beard='bd')),('fg','ue','scholar')],'m')
people(E,[('kb','uo','kid-tang'),('kc','ud','kid-tang'),('kb','ur','kid-tang'),('kc',None,'kid-tang'),('kb','uk','kid-tang')],'k')
people(E,[('fg','uk','lamellar',dict(hat='lamellarhelm')),('fe','uk','lamellar',dict(hat='lamellarhelm',beard='ba')),('fg','ud','lamellar',dict(hat='lamellarhelm'))],'g')
a(E,'fox1','fa','uk','ruqun','foxfolk',orn=['ofox'],back=['tfox:4>2']); a(E,'fox2','fg','uk','swordsman','foxfolk',orn=['ofox'],back=['tfox:4>2']); a(E,'cat1','fb','uo','beizi','catfolk',orn=['ocat'],back=['tcat:4>2']); a(E,'oni1','fe','he','muscular-peasant','oni',orn=['ooni']); a(E,'oni2','fb','hc','swordsman','oni',orn=['ooni']); a(E,'rab1','fa','ur','ruqun','rabbitfolk',orn=['obunny'],back=['tbunny']); a(E,'drg1','dragon',None,'scholar','dragonborn',back=['tlizard:3>1']); a(E,'nag1','fb','ul','naga_vest','naga',remap={'3':1}); a(E,'crn1','bird',None,'scholar','birdfolk',back=['wraven:4>8']); a(E,'elf1','fg','uk','scholar','elf',orn=['ec'])
# ---- fantasy, on top of the 62 there already
F=S('medieval')
people(F,[('fg','uf','watch',dict(hat='kettlehat')),('fe','uf','watch',dict(hat='kettlehat',beard='ba')),('fb','ue','watch',dict(hat='kettlehat')),('fg','uf','muscular-watch',dict(hat='knighthelm'))],'g')
a(F,'dwf-g','fe','hp','dwarf-watch','dwarf',beard='bg',hat='kettlehat',role='guard')
for id,f,h,o,k in [('kni1','fg','uh','plate',{}),('kni2','fa','ue','plate',{}),('wiz1','fh','he','wizard',dict(hat='wizardhat',beard='bd')),('wiz2','fb','hc','wizard',dict(hat='wizardhat')),('ran1','fg','ug','ranger',{}),('ran2','fa','ur','ranger',{}),('pri1','fa','uc','priest',{}),('pri2','fe','hl','priest',dict(beard='bc'))]: a(F,id,f,h,o,role='hero',**k)
R=[('cat','cat','o1','beastfolk',['tcat:4>1']),('fox','fox','o2','beastfolk',['tfox:4>1']),('wolf','wolf','o10','beastfolk',['twolf:4>1']),('rabbit','rabbit','o7','beastfolk',['tbunny']),('bear','bear','muscular-o8','beastfolk',[]),('mouse','mouse','short-o4','beastfolk',['tcat:4>1']),('owl','owl','o10','birdfolk',['wraven:4>1']),('bird','bird','o4','birdfolk',['tbird:4>2']),('dragon','dragon','o2','dragonborn',['tlizard:3>1']),('dragon2','dragon','plate','dragonborn',['tlizard:3>1']),('lizard','lizard','o8','lizardfolk',['tlizard:3>1']),('lizard2','lizard','o1','lizardfolk',['tlizard:3>1']),('kobold','kobold','short-o4','kobold',['tlizard:3>1']),('frog','frog','short-o7','frogfolk',[]),('bull','bull','muscular-o8','minotaur',['tcow:3>1,4>2']),('bull2','bull','muscular-watch','minotaur',['tcow:3>1,4>2']),('goat','goat','satyr','satyr',[]),('skeleton','skeleton','o10','undead',[]),('golem','golem','muscular-o4','construct',[]),('treant','treant','o10','treefolk',[]),('mush','myconid','short-o4','fungal',[]),('slime','slime','o5','ooze',[]),('shark','shark','muscular-o4','sharkfolk',['tshark:3>1,4>2']),('fish','fishman','o1','merfolk',['tshark:3>1,4>2']),('cyclops','cyclops','muscular-r1','giantkin',[])]
for id,h,o,race,b in R:
    k={}
    if o in('beastkin','scalekin'): k['remap']={'4':1}
    a(F,'b-'+id,h,None,o,race,**({'back':b} if b else {}),**k)
for id,f,h,o,race,k in [('ang1','fa','uc','priest','celestial',dict(orn=['ohalo'],back=['wfeather'])),('ang2','fg','ug','priest','celestial',dict(orn=['ohalo'],back=['wfeather'])),('dem1','fb','un','o5','demon',dict(orn=['ra'],back=['wbat:4>1,3>1','tdemon:3>1'])),('dem2','fe','he','o2','demon',dict(orn=['rb'],back=['wbat:4>1,3>1','tdemon:3>1'])),('vam1','fg','ua','o2','vampire',dict(orn=['tb'])),('vam2','fa','uc','o5','vampire',dict(orn=['tb'])),('fai1','fa','uo','slim-o5','fairy',dict(orn=['ea'],back=['wfairy'])),('fai2','fg','ug','slim-e1','fairy',dict(orn=['ea','omoth'],back=['wfairy'])),('cen1','fg','ug','centaur','centaur',dict(remap={'4':2,'8':2})),('cen2','fa','ue','centaur','centaur',dict(remap={'4':2,'8':2})),('nag1','fb','uc','naga_vest','naga',dict(remap={'3':1})),('nag2','fg',None,'naga_vest','naga',dict(remap={'3':1},orn=['ofin'])),('mer1','fa','uc','mermaid_gown','merfolk',dict(orn=['ofin'])),('mer2','fg','ug','o1','merfolk',dict(orn=['ofin','ogills'])),('sat1','fg','us','satyr','satyr',dict(orn=['rc'],remap={'4':2})),('hal1','fa','us','short-o7','halfling',{}),('hal2','fe','us','short-o4','halfling',{}),('trl1','fe','ho','muscular-r1','troll',dict(orn=['ta','ed'])),('kit1','fb','ub','o3','catfolk',dict(orn=['ocat'],back=['tcat:4>2'])),('kit2','fg','uh','o4','foxfolk',dict(orn=['ofox'],back=['tfox:4>2'])),('kit3','fa','n3','o7','rabbitfolk',dict(orn=['obunny'],back=['tbunny'])),('cow1','fb','hc','curvy-o3','cowfolk',dict(orn=['ocow'],back=['tcow:3>1,4>2'])),('uni1','fa','uc','o6','unicornfolk',dict(orn=['ounicorn'])),('dry1','fb','ug','slim-e1','dryad',dict(orn=['oleaf'])),('sha1','fg','ug','o2','shadowfolk',dict(orn=['obat'])),('elm1','fe',None,'o10','elemental',dict(orn=['ocrystal']))]: a(F,id,f,h,o,race,**k)
SOBER=['#3a3a42','#2e3a52','#5a5a62','#5f5042','#4a3a3e','#d0c8ba']; NAVY=['#2a3450','#34405e','#2e3a4a']
COL={'suit':dict(main=SOBER),'police':dict(second=NAVY,main=NAVY,metal=['#e0b040']),'bobby':dict(second=['#23283c','#2a3048'],main=['#23283c'],metal=['#d8c890','#d9a93f']),'hivis':dict(accent=['#d0e040','#f08a30'],metal=['#e8b030','#e0e4e8']),'corpo':dict(main=['#33364a','#c8c8d4','#4a3a68','#5a2f3e'],metal=['#40d0f0','#f0c040']),
'merc':dict(main=['#3a3e4c','#4e2e36','#33484a'],second=['#22242c']),'trooper':dict(white=['#dfe3ea','#6a7280','#b8bcb0'],main=['#c83a3a','#3a6ad0','#d0a030']),'eva':dict(main=['#d0602e','#3a6ad0']),'scrapguard':dict(metal=['#8f8a84','#9a6a4a','#7a8288']),
'sailor':dict(white=['#ece4d4','#8fa8c8','#d8a8a8','#8aa898'],second=['#2e3a5a','#5a2f3a']),
'watch':dict(main=['#7a2f3a','#34507a','#3f5a3a'],white=['#a8b0b8'],metal=['#b8bec8','#c0a860']),'plate':dict(metal=['#b8c0cc','#9aa4b4','#c8b070'],second=['#6a7280']),'lamellar':dict(main=['#8a2f2e','#2e4a5a','#3a3a42'],metal=['#c9a24a','#b0b8c0']),'priest':dict(white=['#ece4d4']),'monk':dict(main=['#c8702e','#a83a2e','#8a5a2e'],white=['#d8b060','#b8a88c','#a8583a']),'spacerobe':dict(white=['#e4e6ea','#b8c4d8','#3f4460','#d8c8b0'])}
os.makedirs('/home/user/ow/spr/w3/looks',exist_ok=True)
for n,L in OUT.items():
    for x in L:
        if x['id'][0]=='g' and x['id'][1:].isdigit(): x['role']='guard'
        if x.get('hat')=='bandana': x['hat']=None; x['wear']=['bandana']
        q=x['outfit'].split('-')[-1]
        if q in COL: x['colours']={**COL[q],**x.get('colours',{})}
        if x.get('hat') in('knighthelm','kettlehat'): x.setdefault('colours',{}).setdefault('metal',['#b8c0cc'])
        for k in [k for k,v in x.items() if v in(None,[],{})]: del x[k]
    assert len({x['id'] for x in L})==len(L),n; json.dump(L,open(f'/home/user/ow/spr/w3/looks/{n}.json','w'),indent=0); print(n,len(L))
