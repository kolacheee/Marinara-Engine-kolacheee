# BRIEF15: redraws from the 12-16 QC sweep

The owner asked us to fix everything that looks off without waiting for her pins. Codex redraws are approved. Code fixes are already on the branch (7f406630). The items below come from the drawings themselves, so code can't fix them. Redraw only what is listed. Use the same guide, style and pixel grid as the original sheet, and keep all other frames unchanged.

Check each fix on the mobility review sheet (rebuild it with `mobility_check.py`).

1. **o9 farmer, walk-front sheet (codex38o o9 walk-front):** the trousers are smooth dark chocolate brown. The stand, side and walk-side sheets have textured khaki/grey-brown trousers. Redraw the four walk-front frames with the same khaki trousers.
2. **o9 farmer, walk-front frames 3-4:** the bare shin and sock changes from orange to dark maroon. Keep the same colour as frames 1-2 and the stand sheet.
3. **o9 farmer, stand front frame:** the white rag at the hip (viewer-left) is missing. It is present in the side, back and walk frames, so add it.
4. **cane-o2 and cane-o7, walk-side frame 1:** the front boot is cut off by the cane, so only the toe shows past it. Draw the whole boot: the cane passes in front of the boot, not through it.
5. **chair-stand, side frame (codex40/chair-stand.png, cell 2):** the small front caster under the footplate is a scatter of loose pixels. Redraw it as a clean small wheel, like the caster in chair-push-side.
6. **seat-o3 side frames:** no shoes show on the footplate; the skirt just ends there. The front views show brown shoes, so show the shoe tips resting on the footplate.
7. **Faces with red smudges round the mouth and on one cheek** (fh and fg, as seen on the roster in town9 looks such as fh+hn+ea and fg+he+bb): these read as blood or scratches. Redraw them as subtle wrinkle lines in a skin shadow tone, not red/maroon. Check that the hair fits with fitcheck.py afterwards.

After the redraw, rerun the loader checks (`mobility_check.py`, `bodytypes_check.py`, `town9.py`). Compare before and after on every frame of the affected rows. Commit locally, and push only after the owner says "push".
