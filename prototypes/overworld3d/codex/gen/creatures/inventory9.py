"""Batch 9: static source-exposure audit, including borrowed figures, not just misses.
No telemetry is available. Equal weight per ground look and four-level band.
"""
import json
import re
from collections import Counter
from inventory import ROOT, ART, SETTINGS, find, plain


def source():
    text = (ROOT/'packages/shared/src/features/marinara-bestiary.ts').read_text()
    body = text.split('export const MARINARA_BESTIARY:')[1].split('\n];')[0]
    rows = []
    for fid, b in re.findall(r'\n    id: "([^"]+)",(.*?)(?=\n  },)', body, re.S):
        names = {}
        for setting in SETTINGS:
            match = re.search(r'\b'+setting+r': n\((.*?)\)', b, re.S)
            if match:
                names[setting] = [(v.split('@')[0], int(v.split('@')[1]) if '@' in v else 1)
                                  for v in re.findall(r'"([^"]*)"', match[1])]
        rows.append(dict(id=fid, names=names, levels=list(map(int,re.search(r'levels: \[(\d+), (\d+)\]',b).groups())),
                         habitats=re.findall(r'"([^"]+)"',(re.search(r'habitats: \[(.*?)\]',b,re.S) or ['', ''])[1]),
                         rare='role: "treasure"' in b))
    spawns = (ROOT/'packages/shared/src/features/world/spawns.ts').read_text()
    habitat_block = spawns.split('const LOOK_HABITATS:')[1].split('\n};')[0]
    looks = {k:re.findall(r'"([^"]+)"',v) for k,v in re.findall(r'\n  (\w+): \[(.*?)\]',habitat_block)}
    assert len(rows)==40 and len(looks)==30,(len(rows),len(looks))
    return rows, looks


def name_at(f,s,level):
    if not f['levels'][0] <= level <= f['levels'][1]:return None
    eligible=[name for name,start in f['names'].get(s,[]) if start<=level]
    return (eligible[-1] or None) if eligible else None


def audit(pack):
    fs, looks = source()
    tables, narrator, menu = Counter(),Counter(),Counter()
    for s in SETTINGS:
        for level in range(1,31):
            for f in fs:
                n=name_at(f,s,level)
                if n and not f['rare']:menu[s,f['id'],n]+=1
        for low in range(1,28):
            high=low+3; middle=low+2  # JS Math.round on positive .5
            pool=[f for f in fs if not f['rare'] and any(name_at(f,s,l) for l in range(low,high+1))]
            for habitats in looks.values():
                chosen=[f for f in pool if set(f['habitats'])&set(habitats)]
                if len(chosen)<3:
                    chosen += [f for f in pool if f not in chosen and set(f['habitats'])&{'grassland','urban'}]
                if len(chosen)<3:chosen=[f for f in pool if f['habitats']]
                for f in chosen:
                    n=name_at(f,s,min(max(middle,f['levels'][0]),f['levels'][1])) or name_at(f,s,low)
                    if n:tables[s,f['id'],n]+=1
                    n=name_at(f,s,middle)
                    if n:narrator[s,f['id'],n]+=1
    result=[]
    for s in SETTINGS:
        for f in fs:
            for n,start in f['names'].get(s,[]):
                if not n:continue
                cid=find(pack,n); key=(s,f['id'],n)
                status='unmatched' if cid is None else 'own' if plain(cid)==plain(n) else 'borrowed'
                # Exact-name collision: modern hoodie is deliberately shared by the jazz-age slot.
                if n=='Pickpocket' and s=='the_1920s':status='borrowed'
                result.append(dict(setting=s,family=f['id'],name=n,art=cid,status=status,
                    tables=tables[key],narrator=narrator[key],menu=menu[key],
                    score=tables[key]+narrator[key]+menu[key],rare=f['rare']))
    return sorted(result,key=lambda r:(-r['score'],r['setting'],r['family'],r['name']))


def report(pack,job,selection):
    rows=audit(pack)
    fs,looks=source()
    (job/'inventory-input.json').write_text(json.dumps(dict(families=fs,looks=looks,rows=rows),indent=2)+'\n')
    before=[dict(r) for r in rows]
    for r in before:
        if r['name'] in selection:r.update(status='borrowed',art=selection[r['name']])
    count=lambda rs,s,k:sum(r['setting']==s and r['status']==k for r in rs)
    lines=['# Creature art coverage — batch 9','','## Reproducible priority','','This audit separates **borrowed figures** (a name resolves to another creature’s art), **own figures**, and **unmatched names** (circle/initial fallback, not a borrowed image). Earlier reports counted only unmatched names; “high fantasy: 0 missing” did not mean every stage had its own silhouette. The jazz-age Pickpocket shares the modern hoodie and is counted as borrowed.', '',
    'Sources: `marinara-bestiary.ts` name bands, family level limits and habitats; `world/spawns.ts` `LOOK_HABITATS` and `worldRegionSpawnTable`; `region-spawns.service.ts` `regionFightMenu` (band-middle names); `encounter.routes.ts` fallback `marinaraBestiaryMenu`.', '',
    'Score = table-name appearances + regional narrator-menu appearances + global menu level appearances. Enumerate all 30 ground looks and 27 four-level bands (1–4 through 27–30) equally for each setting; use the real minimum-three-family fallback and band-middle naming. Global menu enumerates levels 1–30. Treasure names score zero because ordinary tables/menus exclude them. This is a static exposure proxy, not observed encounter odds or narrator-output frequency: no player telemetry, map prevalence, shore-neighbour expansion, difficulty/party weights, boss-promotion frequency, or rare-roll frequency is assumed. Ties sort by setting, family, name. Batch 9 takes the top fifteen **borrowed** slots; unmatched slots are ranked separately.', '',
    '## Coverage (setting/name slots)','','| Setting | Total | Own before → after | Borrowed before → after | Unmatched |','| --- | ---: | ---: | ---: | ---: |']
    for s in SETTINGS:
        lines.append(f"| {s} | {sum(r['setting']==s for r in rows)} | {count(before,s,'own')} → {count(rows,s,'own')} | {count(before,s,'borrowed')} → {count(rows,s,'borrowed')} | {count(rows,s,'unmatched')} |")
    lines+=['',f"Total: {len(rows)} slots; own {sum(r['status']=='own' for r in before)} → {sum(r['status']=='own' for r in rows)}; borrowed {sum(r['status']=='borrowed' for r in before)} → {sum(r['status']=='borrowed' for r in rows)}; unmatched {sum(r['status']=='unmatched' for r in rows)}.",'','## Selected borrowed figures (pre-batch rank)','','| Rank | Name | Setting | Previous figure | Tables | Narrator | Menu | Score |','| ---: | --- | --- | --- | ---: | ---: | ---: | ---: |']
    for i,r in enumerate([r for r in before if r['status']=='borrowed'][:15],1):
        lines.append(f"| {i} | {r['name']} | {r['setting']} | {r['art']} | {r['tables']} | {r['narrator']} | {r['menu']} | {r['score']} |")
    for status in ['borrowed','unmatched']:
        lines+=['',f'## Remaining {status} figures — weighted order','','| Rank | Setting | Family | Name | Current figure | Tables | Narrator | Menu | Score |','| ---: | --- | --- | --- | --- | ---: | ---: | ---: | ---: |']
        for i,r in enumerate([r for r in rows if r['status']==status],1):
            lines.append(f"| {i} | {r['setting']} | {r['family']} | {r['name']} | {r['art'] or '—'} | {r['tables']} | {r['narrator']} | {r['menu']} | {r['score']} |")
    lines+=['','Scope: built-in Classic bestiary. Existing Ember Roads and SRD mappings are preserved. Downloaded/custom packs are outside this audit.','']
    (job/'MISSING.md').write_text('\n'.join(lines))
    return rows


if __name__=='__main__':
    for i,r in enumerate([r for r in audit(json.loads((ART/'pack.json').read_text())) if r['status']=='borrowed'],1):
        print(i,r['name'],r['art'],r['score'],r['tables'],r['narrator'],r['menu'])
