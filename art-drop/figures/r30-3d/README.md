# r30: 3D model rendered to pixel sprites (prototype)

One base body, three hair layers and two outfit layers are built as 3D meshes with a shared skeleton,
posed (idle + 8-frame walk), ray-cast from front/side/back, and reduced to 96x128 pixel frames with
4-tone ramps per material, outlines and a stamped face. Colours are ramps, so skin/hair/eyes/clothes swap freely.

Run (needs bpy, numpy, scipy, scikit-image, pillow): `bash go.sh && python3 review.py`.
Files: model.py (meshes, skeleton, walk), render.py (ray cast + pixel pass), sheet.py (palettes, characters).
