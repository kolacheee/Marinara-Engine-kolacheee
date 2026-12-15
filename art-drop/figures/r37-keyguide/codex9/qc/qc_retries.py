"""QC of the retry sheets (ta tb rd bg + earlier attempts). Run from r39-round9:
~/art-tools/venv/bin/python -I qc/qc_retries.py   -> qc/<tag>-keyed-*.png, qc/<tag>-pipeline-cells-6x.png, qc/retries-metrics.json"""
import sys, json
sys.path.insert(0, '/home/kolache/Downloads/figure-samples/r39-round9/qc')
import qc_ornaments as Q
R = Q.R
SHEETS = {'ta3': 'ta', 'ta2': 'rejected/ta-attempt2', 'ta1': 'rejected/ta-attempt1',
          'tb2': 'tb', 'tb1': 'rejected/tb-attempt1', 'rd2': 'rd', 'rd1': 'rejected/rd-attempt1'}
if __name__ == '__main__':
    allr = {}
    for tag in sys.argv[1:] or SHEETS:
        rep, img, lay, layw = Q.run(SHEETS[tag])
        Q.render(tag, rep, img, lay, layw)
        for k in ('_p_is_key', '_p_wide'): rep.pop(k)
        allr[tag] = rep
    json.dump(allr, open(R+'qc/retries-metrics.json', 'w'), default=str, indent=1)
    for t, r in allr.items():
        print('==', t)
        for v in ('front', 'side', 'back'):
            i = r[v]
            if i == 'empty': print(v, 'empty'); continue
            print(v, 'bbox', i['bbox'], 'cross', i['cross_window'], 'comps', [(c['px'], c['bbox']) for c in i['components']], 'small', i['small_comps'])
            print('   marks', i['marks_covered'], 'offpal', i['offpal_px'], '/', i['orn_px'], 'pal', i['pal_counts'], 'purple', i['purple_px'], 'cyan', i['cyan_px'], 'holes', i['holes'], i.get('sym_mismatch'), i.get('sym_list'))
        for k in ('pipe_is_key', 'pipe_wide'): print(k, {v: (x['n'], x['sizes'], x['cls']) for v, x in r[k].items()})
