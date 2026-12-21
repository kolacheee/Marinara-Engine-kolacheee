"""Asset contract checks and review artifacts. Run after draw.py and register.py."""
import json
import subprocess
from tempfile import TemporaryDirectory
from pathlib import Path
from PIL import Image
from draw import COLORS
from inventory import ROOT, ART, families, find, inventory
from register import NEW, CLASSIC, JOB
from draw import SPIRITS, SPIRIT_IDS, spirits_review
import draw


def main():
    pack = json.loads((ART / 'pack.json').read_text())
    before = json.loads(subprocess.check_output(
        ['git','show','HEAD:packages/server/src/assets/creature-art/srd-monsters/pack.json'],cwd=ROOT))
    by_id = {c['id']:c for c in pack['creatures']}
    sheets = {s['id']:s for s in pack['sheets']}
    assert len(by_id) == len(pack['creatures'])
    assert len(sheets) == len(pack['sheets'])
    moved = {name for names in SPIRITS.values() for name in names}
    bespoke = {cid for ids in SPIRIT_IDS.values() for cid in ids}
    for original in before['creatures']:
        current = by_id[original['id']]
        assert all(current[k] == v for k,v in original.items() if k != 'match'), original['id']
        expected_matches = (original['match'] if original['id'] in bespoke else
                            [name for name in original['match'] if name not in moved])
        assert expected_matches == current['match'], original['id']
    for original in before['sheets']:
        assert sheets[original['id']] == original
    for key in ('id','name','author','version','tileSize','creaturePackVersion'):
        assert pack[key] == before[key]
    # Check every registered block against the real file, not only new registrations.
    for sheet in pack['sheets']:
        with Image.open(ART / (sheet['id']+'.png')) as im:
            assert im.size == (sheet['width'],sheet['height']), sheet['id']
    for c in pack['creatures']:
        for mode in ('variants','fly'):
            for block in c.get(mode,[]):
                s = sheets[block['sheet']]
                assert (block['x']+3*c['w'])*48 <= s['width']
                assert (block['y']+4*c['h'])*48 <= s['height']
    names = []
    stats = []
    allowed = {tuple(bytes.fromhex(col[1:]))+(255,) for col in COLORS[1:]}
    for cid,spec in NEW.items():
        for mode in ['walk','fly'] if spec.get('fly') else ['walk']:
            name = cid+'-'+mode
            names.append(name)
            im = Image.open(ART / (name+'.png'))
            w, h = spec.get('w', 1)*48, spec.get('h', 2)*48
            assert im.mode == 'P' and im.size == (w*3,h*4), name
            assert im.info['transparency'] == 0
            rgba = im.convert('RGBA')
            colors = set(rgba.get_flattened_data() if hasattr(rgba, "get_flattened_data") else rgba.getdata())
            assert all(c[3] in (0,255) for c in colors), name
            assert {c for c in colors if c[3]} <= allowed, name
            bounds = []
            for row in range(4):
                unique = set()
                for col in range(3):
                    frame = rgba.crop((col*w,row*h,(col+1)*w,(row+1)*h))
                    box = frame.getbbox()
                    assert box and 0 < box[0] < box[2] < w and 0 < box[1] < box[3] < h, (name,row,col,box)
                    bounds.append(box)
                    unique.add(frame.tobytes())
                assert len(unique) >= 2, (name,row,'no animation')
                if mode == 'fly':
                    assert len(unique) == 3, (name,row,'missing flight phase')
            for col in range(3):
                left = rgba.crop((col*w,h,(col+1)*w,h*2))
                right = rgba.crop((col*w,h*2,(col+1)*w,h*3))
                assert left.transpose(Image.Transpose.FLIP_LEFT_RIGHT).tobytes() == right.tobytes(), name
            stats.append({'sheet':name,'size':list(im.size),'mode':im.mode,
                          'opaque_colors':len(colors)-1,'partial_alpha':0,'frames':12,'frame_bounds':bounds})
    count = 0
    for family in families():
        for name,target in zip(family['names'].get('high_fantasy',[]),CLASSIC.get(family['id'],[])):
            assert find(pack,name) == target
            assert find(pack,name+' #2') == target
            count += 1
    assert count == 113
    assert find(pack,'A moth with a custom name','road_trouble','cinder-moth','ember-roads') == 'cinder-moth'
    assert find(pack,'Goblin 2') == 'goblin'
    assert find(pack,'Not a goblin') is None
    assert find(pack,'Cinder Moth King') is None
    assert sum(len(r['missing']) for r in inventory(pack)['high_fantasy']) == 0

    # Byte-identical regeneration, including batch 1's original indexed palette.
    painters = {'cinder-moth-walk': lambda d,p: draw.moth(d,p,False),
                'cinder-moth-fly': lambda d,p: draw.moth(d,p,True),
                'mire-tick-walk': draw.tick}
    for kind in draw.GEL_RAMPS:
        painters[kind+'-walk'] = lambda d,p,k=kind: draw.gel(d,p,k)
    for family, ids in SPIRIT_IDS.items():
        for stage, cid in enumerate(ids):
            painters[cid+'-walk'] = lambda d,p,f=family,s=stage: draw.spirit(d,p,f,s)
    with TemporaryDirectory(prefix='spirit-repro-') as temporary:
        draw.ART = Path(temporary)
        try:
            for name, painter in painters.items():
                expected = Image.open(ART/(name+'.png'))
                draw.sheet(name, painter, (expected.width//3,expected.height//4))
                assert (draw.ART/(name+'.png')).read_bytes() == (ART/(name+'.png')).read_bytes(), name
        finally:
            draw.ART = ART
    # Regenerate review plates with each sheet's actual dimensions.
    draw.JOB = JOB
    spirits_review()
    spirit_stats = [row for row in stats if row['sheet'] in {
        cid+'-walk' for ids in SPIRIT_IDS.values() for cid in ids}]
    assert len(spirit_stats) == 24
    silhouettes = set()
    for family, ids in SPIRIT_IDS.items():
        for stage, cid in enumerate(ids):
            c = by_id[cid]
            name = SPIRITS[family][stage]
            assert [creature['id'] for creature in pack['creatures'] if name in creature['match']] == [cid]
            image = Image.open(ART/(cid+'-walk.png')).convert('RGBA')
            w, h = c['w']*48, c['h']*48
            front = image.crop((w,0,w*2,h))
            back = image.crop((w,h*3,w*2,h*4))
            assert front.tobytes() != back.tobytes(), (cid,'missing back view')
            mask = (front.size,front.getchannel('A').tobytes())
            assert mask not in silhouettes, (cid,'recolored silhouette')
            silhouettes.add(mask)
    # Previously shipped PNGs are unchanged, including all eight batch-1 sheets.
    changed = subprocess.check_output(['git','diff','--name-only','HEAD','--',str(ART)],cwd=ROOT,text=True)
    assert not any(path.endswith('.png') for path in changed.splitlines()), changed
    result = {'sheets':spirit_stats,'new_sheets':24,'new_frames':288,
              'all_script_sheets_checked':len(names),
              'classic_names_matched':count,'all_registered_sheets_checked':len(sheets),
              'original_creature_shapes_preserved':len(before['creatures']),
              'aliases_moved':24,'distinct_front_silhouettes':len(silhouettes),
              'byte_identical_regeneration':True,
              'browser_verified':False}
    (JOB / 'asset-checks.json').write_text(json.dumps(result,indent=2)+'\n')
    print(f"PASS: {len(names)} indexed sheets / {len(names)*12} frames; {count} Classic names; {len(sheets)} pack sheet files.")


if __name__ == '__main__':
    main()
