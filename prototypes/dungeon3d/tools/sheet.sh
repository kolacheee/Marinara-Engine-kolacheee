#!/bin/bash
# tools/sheet.sh <outdir> [extra query]: every set at its roomiest spot, then a contact sheet
out=$1; extra=$2; mkdir -p $out
for s in cave_rock cave_ice cave_crystal cave_lava dungeon_crypt dungeon_sewer dungeon_temple station_corridor station_lab station_engine station_hydro; do
  WAIT=200000 timeout 260 node tools/shot.cjs "set=$s&at=auto$extra" $out/$s.png 1280 720 2>&1 | grep -v "404\|KHR\|toNonIndexed" | head -3
done
python3 - "$out" <<'PY'
import sys,os
from PIL import Image, ImageDraw
d=sys.argv[1]; fs=sorted(f for f in os.listdir(d) if f.endswith('.png') and f!='sheet.png')
W,H=640,360; cols=3; rows=(len(fs)+cols-1)//cols; out=Image.new('RGB',(W*cols,H*rows))
for i,f in enumerate(fs):
  im=Image.open(os.path.join(d,f)).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((8,8),f[:-4],fill=(255,255,0)); out.paste(im,((i%cols)*W,(i//cols)*H))
out.save(os.path.join(d,'sheet.png'))
PY
