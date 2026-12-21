"""Asset contract checks and review artifacts. Run after draw.py and register.py."""
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw
from draw import COLORS
from inventory import ROOT, ART, JOB, families, find, inventory
from register import NEW, CLASSIC


def main():
    pack = json.loads((ART / 'pack.json').read_text())
    before = json.loads(subprocess.check_output(
        ['git','show','HEAD:packages/server/src/assets/creature-art/srd-monsters/pack.json'],cwd=ROOT))
    by_id = {c['id']:c for c in pack['creatures']}
    sheets = {s['id']:s for s in pack['sheets']}
    assert len(by_id) == len(pack['creatures'])
    assert len(sheets) == len(pack['sheets'])
    for original in before['creatures']:
        current = by_id[original['id']]
        assert all(current[k] == v for k,v in original.items() if k != 'match'), original['id']
        assert set(original['match']) <= set(current['match']), original['id']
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
            assert im.mode == 'P' and im.size == (144,384), name
            assert im.info['transparency'] == 0
            rgba = im.convert('RGBA')
            colors = set(rgba.get_flattened_data() if hasattr(rgba, "get_flattened_data") else rgba.getdata())
            assert all(c[3] in (0,255) for c in colors), name
            assert {c for c in colors if c[3]} <= allowed, name
            bounds = []
            for row in range(4):
                unique = set()
                for col in range(3):
                    frame = rgba.crop((col*48,row*96,(col+1)*48,(row+1)*96))
                    box = frame.getbbox()
                    assert box and 0 < box[0] < box[2] < 48 and 0 < box[1] < box[3] < 96, (name,row,col,box)
                    bounds.append(box)
                    unique.add(frame.tobytes())
                assert len(unique) >= 2, (name,row,'no animation')
                if mode == 'fly':
                    assert len(unique) == 3, (name,row,'missing flight phase')
            for col in range(3):
                left = rgba.crop((col*48,96,(col+1)*48,192))
                right = rgba.crop((col*48,192,(col+1)*48,288))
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

    # Two clean x4 strips show the stand frame in front and profile with both references.
    lineup = ['gnoll-walk','goblin-walk']+names
    contact = Image.new('RGB',(len(lineup)*48*4,2*(96*4+32)),'#45484a')
    d = ImageDraw.Draw(contact)
    for row in range(2):
        for i,name in enumerate(lineup):
            im = Image.open(ART / (name+'.png')).convert('RGBA')
            col = 0 if name.endswith('-fly') else 1
            fr = im.crop((col*48,row*96,(col+1)*48,(row+1)*96)).resize((192,384),Image.Resampling.NEAREST)
            contact.paste(fr,(i*192,row*416),fr)
            label = name.replace('-walk','').replace('-fly',' (fly)')
            d.text((i*192+8,row*416+386),label,fill='#e4dac4')
            d.text((i*192+8,row*416+400),'down / x4' if row==0 else 'left / x4',fill='#bdbaa9')
    contact.save(JOB / 'contact-sheet-x4.png')
    credits = ['# Review images', '',
               'Generated by script from the new native pixel drawings and the existing gnoll/goblin references. '
               'Existing reference art retains its provenance in the creature-art README. '
               'Sprite enlargement uses nearest-neighbour only.', '',
               '- `contact-sheet-x4.png` — generated by script; draw.py/verify.py; new sprites beside existing gnoll and goblin.']
    credits += [f'- `{n}-all-frames-x8.png` — generated by script; draw.py; all twelve frames beside the existing gnoll.' for n in names]
    (JOB / 'CREDITS.md').write_text('\n'.join(credits)+'\n')
    result = {'sheets':stats,'new_sheets':len(names),'new_frames':len(names)*12,
              'classic_names_matched':count,'all_registered_sheets_checked':len(sheets),
              'original_creatures_preserved':len(before['creatures']),
              'browser_verified':False}
    (JOB / 'asset-checks.json').write_text(json.dumps(result,indent=2)+'\n')
    print(f"PASS: {len(names)} indexed sheets / {len(names)*12} frames; {count} Classic names; {len(sheets)} pack sheet files.")


if __name__ == '__main__':
    main()
