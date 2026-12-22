import json
L=[]
def a(id,face,hair,outfit,beard=None,orn=(),race='human',sex=None,**k):
    L.append(dict(id=id,face=face,hair=hair,outfit=outfit,race=race,sex=sex or ('f' if face in('fa','fb','fc') else 'm'),**({'beard':beard} if beard else {}),**({'orn':list(orn)} if orn else {}),**k))
# townswomen
for i,(f,h,o) in enumerate([('fa','hb','o3'),('fb','hc','o1'),('fa','hi','o5'),('fc','hf','o7'),('fb','ha','o6'),('fa','hj','o7'),('fb','hh','o3'),('fc','hi','heavy-o3'),('fa','hg','curvy-o6'),('fb','t5','curvy-o3'),('fa','hm','short-o7'),('fb','n3','slim-o5'),('fc','ha','o5')]): a(f'w{i+1:02}',f,h,o)
for i,(f,h,o,b) in enumerate([('fg','hd','o4',None),('fe','he','o2','bd'),('fg','n7','o1',None),('fh','hl','o9','ba'),('fe','hd','o8','bc'),('fg','c4','o10',None),('fe','n6','muscular-o8','bb'),('fh','he','o10','bf'),('fg','hl','slim-o1',None),('fe','hd','heavy-o9','ba'),('fg','hm','tall-o2',None),('fe','c4','muscular-o4','be'),('fg','he','short-o4','bd'),('fh','n6','o2','bb')]): a(f'm{i+1:02}',f,h,o,b)
a('w14','fc','hi','cane-o7',props=['cane']); a('m15','fh','he','cane-o2','bc',props=['cane']); a('w15','fb','hb','seat-o3',props=['chair']); a('m16','fg','hd','seat-o4',props=['chair']); a('m17','fe','he','o4','bf',props=['peg']); a('w16','fa','ha','o6',props=['arm'])
for i,(f,h,o) in enumerate([('kc','c4','k1'),('kb','hk','k2'),('kc','hd','k1'),('kb','hh','k2'),('kc','hl','k1'),('kb','ha','k1'),('kb','hi','k2'),('kc','hg','k1')]): a(f'k{i+1:02}',f,h,o,sex='m' if f=='kc' else 'f',kid=True)
# peoples
a('elf-f1','fa','hn','curvy-e2',orn=['ea'],race='elf');a('elf-f2','fb','hg','slim-o5',orn=['eb'],race='elf');a('elf-m1','fg','hn','slim-e1',orn=['ea'],race='elf');a('elf-m2','fg','hm','slim-o1',orn=['ec'],race='elf')
a('orc-f1','fa','ho','muscular-r1',orn=['tb'],race='orc');a('orc-m1','fe','ho','muscular-r1',orn=['ta'],race='orc');a('orc-m2','fg','hd','muscular-o8',orn=['tb'],race='orc')
a('tiefling-f1','fb','hr','o5',orn=['ra'],race='tiefling');a('tiefling-f2','fa','hc','tall-o6',orn=['rd'],race='tiefling');a('tiefling-m1','fg','hr','tall-t1',orn=['rb'],race='tiefling');a('tiefling-m2','fe','he','o10','bc',orn=['rc'],race='tiefling')
a('goblin-f1','fb','hh','short-o7',orn=['ed'],race='goblin');a('goblin-m1','fg','hd','short-o4',orn=['ed'],race='goblin')
a('fae-f1','fa','hc','slim-o5',orn=['ec','re'],race='fae');a('fae-m1','fg','hn','slim-e1',orn=['re'],race='fae')
a('dwarf-f1','fb','hp','dwarf-d2',race='dwarf');a('dwarf-f2','fc','hk','dwarf-d2',race='dwarf');a('dwarf-m1','fe','hp','dwarf-d1','bg',race='dwarf');a('dwarf-m2','fh','he','dwarf-d1','bb',race='dwarf')
a('gnome-f1','fa','hh','gnome-g2',race='gnome');a('gnome-m1','fh','hq','gnome-g1','bd',race='gnome')
json.dump(L,open('/home/user/ow/spr/fantasy.json','w'),indent=0);print(len(L))
