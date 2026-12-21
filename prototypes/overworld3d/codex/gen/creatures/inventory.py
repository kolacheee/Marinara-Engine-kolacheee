"""Reproduce bestiary art coverage without a server or installed JS dependencies."""
import argparse
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[5]
ART = ROOT / 'packages/server/src/assets/creature-art/srd-monsters'
JOB = Path(os.environ.get('SPRITE_JOB_DIR', (ROOT.parents[1] if ROOT.parent.name == 'wt' else ROOT.parent) / 'codex-jobs/sprites'))
SETTINGS = ['high_fantasy', 'wuxia_xianxia', 'modern_day', 'modern_supernatural',
            'the_1920s', 'cyberpunk', 'space_opera', 'post_apocalyptic']


def families():
    text = (ROOT / 'packages/shared/src/features/marinara-bestiary.ts').read_text()
    text = text.split('export const MARINARA_BESTIARY:')[1].split('\n];')[0]
    result = []
    for fid, body in re.findall(r'\n    id: "([^"]+)",(.*?)(?=\n  },)', text, re.S):
        names = {}
        for setting in SETTINGS:
            match = re.search(r'\b' + setting + r': n\((.*?)\)', body, re.S)
            if match:
                names[setting] = [name.split('@')[0] for name in re.findall(r'"([^"]+)"', match[1])
                                  if not name.startswith('@')]
        result.append({'id': fid, 'names': names})
    assert len(result) == 40, 'Bestiary structure changed; check the inventory parser'
    return result


def plain(text):
    return re.sub('[^a-z0-9]', '', text.lower())


def find(pack, name, catalog=None, entry=None, ruleset=None):
    if catalog and entry:
        for creature in pack['creatures']:
            for ref in creature['match']:
                parts = ref.split('/')
                if len(parts) == 2 and plain(ref) == plain(catalog + '/' + entry):
                    return creature['id']
                if (len(parts) == 3 and ruleset and
                    (ruleset.lower() == parts[0].lower() or
                     ruleset.lower().endswith((':' + parts[0].lower(), '/' + parts[0].lower()))) and
                    plain('/'.join(parts[1:])) == plain(catalog + '/' + entry)):
                    return creature['id']
    name = plain(re.sub(r'#?\d+$', '', name.rstrip()))
    return next((c['id'] for c in pack['creatures']
                 if any('/' not in ref and plain(ref) == name for ref in c['match'])), None)


def inventory(pack):
    return {setting: [{'family': f['id'], 'missing': [n for n in f['names'].get(setting, [])
                                                    if find(pack, n) is None]}
                      for f in families() if f['names'].get(setting)] for setting in SETTINGS}


def write_report(pack, baseline, out):
    current = inventory(pack)
    lines = ['# Creature art coverage', '', '## Lookup and sheet contract', '',
        'Board opponents without their own picture search Experience packs, then the chosen library pack, '
        'then the built-in `srd-monsters` pack. Party figures follow their own path.', '',
        '`packages/shared/src/features/tactical-combat/creature-art.ts` matches `match` entries: '
        'catalog references (`catalog/entry` or ruleset-qualified `ruleset/catalog/entry`, including borrowed catalogs) '
        'before plain names. Case and punctuation are ignored. A trailing number or `#number` is stripped '
        'from the combat name. First pack/entry wins. No substring, family-id or fuzzy matching occurs. '
        '`TacticalCombatUI.tsx` passes only the display name; `RulesetCombatBoard.tsx` also passes creature '
        'and ruleset references. `CreatureArt.tsx` loads the pack and crops the frame. No extra ID map is needed: '
        '`pack.json` is the map. Unmatched units keep their circle/initials. '
        '`packages/server/src/routes/game-creature-packs.routes.ts` derives its served-file allowlist '
        'from this manifest and caches it for the server process. Review on a rebuilt/restarted server '
        'with a refreshed client; do not edit `packages/server/dist`.', '',
        'The README is in the parent `creature-art/` directory. Tile size is 48, gnoll frames are **48×96**, '
        'sheet **144×384**, indexed PNG mode P. Three columns: step, stand, step; rows: down, left, right, up. '
        'The pack allows other whole-tile sizes for smaller/larger creatures. Flyers use a separate `fly` '
        'array and `-fly.png`, with animation steps 0,1,2,1 when the board marks them flying. '
        'Cinder Moth gets the same 48×96 frame contract, with a small figure inside it. Its Ember Roads '
        'entry has speed 12 but no fly speed: its default standing frame must itself read as hovering. '
        'Adding art does not change movement rules.', '',
        'Goblin already had `goblin-walk.png`, `Goblin` and `5e-2014/creatures/goblin` matches. '
        'It is preserved. If a plain Goblin still has initials, check pack loading, an overriding pack, '
        'or its actual display name; a missing goblin drawing is not the cause.', '',
        '## Classic Marinara: missing names by setting', '',
        'Source: `packages/shared/src/features/marinara-bestiary.ts`. Each row preserves source family order. '
        'The initial column records this job’s starting coverage; the remaining column reflects the current pack. '
        'Names separated by semicolons are level-dependent forms, not extra families. '
        'An empty `@level` entry closes availability and is not a creature name.', '']
    for setting in SETTINGS:
        before = {r['family']: r['missing'] for r in baseline[setting]}
        missing = sum(len(r['missing']) for r in current[setting])
        lines += [f'### {setting}' + (' (Classic fantasy first)' if setting == 'high_fantasy' else ''), '',
                  f'Initially {sum(map(len, before.values()))} unmatched names; now {missing}.', '',
                  '| Family | Initially without a match | Still without a match |', '| --- | --- | --- |']
        for row in current[setting]:
            initial = before[row['family']]
            if initial or row['missing']:
                lines.append(f"| {row['family']} | {'; '.join(initial) or '—'} | {'; '.join(row['missing']) or '—'} |")
        lines.append('')
    ember = json.loads((ROOT / 'docs/examples/rulesets/ember-roads.json').read_text())
    lines += ['## Ember Roads example (separate from Classic)', '', '| ID | Name | Current art |', '| --- | --- | --- |']
    for cat in ember['catalogs']:
        for entry in cat.get('entries', []):
            if 'creature' in entry:
                art = find(pack, entry['label'], cat['id'], entry['id'], ember['id'])
                lines.append(f"| {entry['id']} | {entry['label']} | {art or 'Missing'} |")
    lines += ['', 'Scope: repository-defined Classic settings and the Ember Roads example used by the board fixtures. '
              'Downloaded/user-created catalogs and selected external packs may have different coverage.', '']
    out.mkdir(parents=True, exist_ok=True)
    (out / 'MISSING.md').write_text('\n'.join(lines))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--job', type=Path, default=JOB)
    args = parser.parse_args()
    pack = json.loads((ART / 'pack.json').read_text())
    baseline_path = Path(__file__).with_name('coverage-before.json')
    if not baseline_path.exists():
        baseline_path.write_text(json.dumps(inventory(pack), indent=2) + '\n')
    write_report(pack, json.loads(baseline_path.read_text()), args.job)
    print('Coverage written to', args.job / 'MISSING.md')
