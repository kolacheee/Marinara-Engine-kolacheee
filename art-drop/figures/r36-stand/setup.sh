#!/bin/sh
# Rebuild the local working copies the fit scripts expect (fresh container): run from r36-stand, then
# PYTHONPATH=.:../r30-3d:<dir with empty bpy.py and mathutils/bvhtree.py stubs> python3 <script>
set -e
mkdir -p out codex34 codex35 codex36 codex37 codex38
cp ../r33-heads/head-guide.png ../r35-children/head-guide-shirt.png body-guide-*.png body-guide-meta.json body-guide-far.npz ../r34-outfits/body-guide-*.png ../r35-children/body-guide-kid-*.png out/
cp bodytypes/*.png out/
cp ../r34-outfits/codex/*.png codex34/; cp ../r35-children/codex/*.png codex35/; cp codex/*.png codex36/
cp ../r37-keyguide/codex/*.png ../r37-keyguide/codex2/*.png ../r37-keyguide/codex5/*.png ../r37-keyguide/codex3/*.png codex37/
cp ../r37-keyguide/codex2/rejected/t4-run1/t4-run1-selected.png codex37/t4.png
for n in t5 t6; do cp ../r37-keyguide/codex4/$n.png codex37/${n}n.png; done
cp ../r37-keyguide/codex6/*.png ../r37-keyguide/codex7/*.png codex38/
[ -d ../r37-keyguide/codex8 ] && cp ../r37-keyguide/codex8/*.png codex38/ || true
# outfits o5-o10 are read straight from codex38o/ (committed by the laptop)
# r40 mobility guides, meta and 3D masks
cp mobility/mob-guide-*.png mobility/mob-meta.json mobility/mob-masks.npz out/ 2>/dev/null || true
# r39 race ornaments / race hairs (laptop codex9)
mkdir -p codex39 && cp ../r37-keyguide/codex9/*.png codex39/ 2>/dev/null || true
