"""Add generated sheets and exact Classic name aliases without rebuilding SRD art.

The original packer deletes its output and needs an external source collection.
Run this additive, idempotent step AFTER that packer (or directly on the checked-in
pack). Never substitute it for drawing or approve a sprite merely to fill a name.
"""
import json
from pathlib import Path
from PIL import Image
from inventory import ART, JOB, families, find, write_report

# One representative per level name, in the bestiary's source order. Existing
# art is intentionally reused: this is coverage, not unique designs for 113 names.
# A later bespoke design can replace an alias here without touching board code.
CLASSIC = {
    'gnawer': ['rat', 'giant-rat', 'giant-rat-diseased'],
    'hound': ['mastiff', 'wolf', 'hell-hound', 'winter-wolf'],
    'tusker': ['boar', 'giant-boar', 'giant-boar', 'giant-boar'],
    'great-beast': ['black-bear', 'brown-bear', 'polar-bear'],
    'raptor': ['hawk', 'giant-eagle', 'giant-eagle'],
    'stinger': ['mire-tick', 'giant-wasp', 'giant-wasp'],
    'serpent': ['poisonous-snake', 'constrictor-snake', 'giant-constrictor-snake'],
    'stalker': ['werewolf', 'werewolf', 'werewolf'],
    'gel': ['mire-gel', 'bile-gel', 'quickglass-gel'],
    'thornling': ['awakened-shrub', 'shambling-mound', 'treant'],
    'bones': ['skeleton', 'skeleton', 'wight'],
    'gorger': ['ghoul', 'ghast', 'ghast'],
    'shade': ['will-o-wisp', 'specter', 'wraith'],
    'grave-duelist': ['skeleton', 'wight', 'wight'],
    'cinder-spirit': ['magmin', 'fire-elemental', 'fire-elemental'],
    'rime-spirit': ['ice-mephit', 'ice-mephit', 'ice-mephit'],
    'storm-spirit': ['air-elemental', 'air-elemental', 'air-elemental'],
    'grove-spirit': ['awakened-shrub', 'awakened-tree', 'treant'],
    'clay-spirit': ['earth-elemental', 'earth-elemental', 'earth-elemental'],
    'tide-spirit': ['water-elemental', 'water-elemental', 'water-elemental'],
    'edge-spirit': ['flying-sword', 'animated-armor', 'iron-golem'],
    'gale-spirit': ['air-elemental', 'air-elemental', 'air-elemental'],
    'fiend': ['imp', 'bearded-devil', 'pit-fiend'],
    'drake': ['red-dragon-wyrmling', 'young-red-dragon', 'adult-red-dragon'],
    'lout': ['ogre', 'hill-giant', 'stone-giant'],
    'night-courtier': ['vampire-spawn', 'vampire', 'vampire'],
    'cutpurse': ['bandit', 'assassin', 'assassin'],
    'sellsword': ['thug', 'berserker', 'gladiator'],
    'shieldbearer': ['guard', 'knight', 'veteran'],
    'shooter': ['scout', 'scout', 'scout'],
    'adept': ['mage', 'mage', 'archmage'],
    'cultist': ['cultist', 'cult-fanatic', 'cult-fanatic'],
    'field-medic': ['acolyte', 'priest', 'priest'],
    'captain': ['bandit-captain', 'bandit-captain', 'bandit-captain'],
    'warder': ['clay-golem', 'shield-guardian', 'iron-golem'],
    'glimmerling': ['quicksilver-gel', 'quicksilver-gel', 'quicksilver-gel'],
    'hoardling': ['gilt-gloop', 'gilt-gloop', 'gilt-gloop'],
}
NEW = {
    'cinder-moth': {'size': 'tiny', 'match': ['ember-roads/road_trouble/cinder-moth', 'Cinder Moth'], 'fly': True},
    'mire-tick': {'size': 'tiny', 'match': ['Mire Tick']},
    'mire-gel': {'size': 'small', 'match': ['Mire Gel']},
    'bile-gel': {'size': 'small', 'match': ['Bile Gel']},
    'quickglass-gel': {'size': 'small', 'match': ['Quickglass Gel']},
    'quicksilver-gel': {'size': 'small', 'match': ['Quicksilver Bead', 'Quicksilver Puddle', 'Quicksilver Pool']},
    'gilt-gloop': {'size': 'small', 'match': ['Gilt Gloop', 'Gilded Ooze', 'Crown-Gold Ooze']},
}


def main():
    path = ART / 'pack.json'
    pack = json.loads(path.read_text())
    creatures = {c['id']: c for c in pack['creatures']}
    sheets = {s['id']: s for s in pack['sheets']}
    for cid, spec in NEW.items():
        creature = {'id': cid, 'match': spec['match'].copy(), 'size': spec['size'],
                    'w': 1, 'h': 2, 'frames': 3,
                    'variants': [{'sheet': cid + '-walk', 'x': 0, 'y': 0}]}
        if spec.get('fly'):
            creature['fly'] = [{'sheet': cid + '-fly', 'x': 0, 'y': 0}]
        for mode in ['walk', 'fly'] if spec.get('fly') else ['walk']:
            sid = cid + '-' + mode
            with Image.open(ART / f'{sid}.png') as image:
                assert image.size == (144,384) and image.mode == 'P', sid
            sheet = {'id': sid, 'png': f'/api/game-tile-packs/creatures/builtin/sheet/{sid}.png',
                     'width': 144, 'height': 384}
            if sid in sheets:
                assert sheets[sid] == sheet, f'Unexpected sheet collision: {sid}'
            else:
                pack['sheets'].append(sheet)
                sheets[sid] = sheet
        if cid not in creatures:
            pack['creatures'].append(creature)
            creatures[cid] = creature
        else:
            assert creatures[cid] == creature, f'Unexpected creature collision: {cid}'
    aliases = []
    for family in families():
        names = family['names'].get('high_fantasy', [])
        if not names:
            continue
        targets = CLASSIC[family['id']]
        assert len(names) == len(targets), family['id']
        for name, target in zip(names, targets):
            old = find(pack, name)
            assert old is None or old == target, f'Conflicting art for {name}: {old}'
            if name not in creatures[target]['match']:
                creatures[target]['match'].append(name)
            assert len(creatures[target]['match']) <= 16, target
            aliases.append({'family': family['id'], 'name': name, 'art': target,
                            'source': 'new' if target in NEW else 'existing'})
    # Preserve the pack's single-line format and all original fields/order.
    path.write_text(json.dumps(pack, separators=(',', ':'), ensure_ascii=False) + '\n')
    baseline = json.loads(Path(__file__).with_name('coverage-before.json').read_text())
    write_report(pack, baseline, JOB)
    with (JOB / 'MISSING.md').open('a') as report:
        report.write('\n## Classic art assignments\n\n'
                     'These are representative family figures. Reused art is not a bespoke depiction '
                     'of every named stage: in particular the frost, storm, captain and treasure families '
                     'share figures, and captain art has no banner or drum. A later art pass may give '
                     'those names individual designs. No rules, levels or board footprints change.\n\n'
                     '| Family | Display name | Pack art | Source |\n| --- | --- | --- | --- |\n')
        for a in aliases:
            report.write(f"| {a['family']} | {a['name']} | {a['art']} | {a['source']} |\n")
    files = [f"{cid}-{mode}.png" for cid,spec in NEW.items()
             for mode in (['walk','fly'] if spec.get('fly') else ['walk'])]
    credits = ['# Sprite additions', '',
               'Native pixel drawings generated by script; source: '
               '`prototypes/overworld3d/codex/gen/creatures/draw.py`. '
               'No image-model output, antialiasing or dithering is used in these additions. '
               'Existing SRD art retains the provenance in `../README.md`.', '']
    credits += [f'- `{file}` — generated by script; native grid drawing, indexed palette.' for file in files]
    (ART / 'CREDITS.md').write_text('\n'.join(credits) + '\n')
    print(f'Registered {len(files)} new sheets, {len(NEW)} new creatures; {len(aliases)} Classic name assignments.')


if __name__ == '__main__':
    main()
