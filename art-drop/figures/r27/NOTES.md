# Round 27: layered sprite proof of concept

Style reference: art-drop/figures/r26/raw.png (owner-approved), style only.

## How it was made
1. Codex drew ONE base sheet: one bald body in grey undergarments, six poses in a row (front three-quarter, side, 4-frame side walk), flat magenta (01-base-body.png shows it first, as the gate).
2. Every layer is an image EDIT of that same base sheet (base attached as the image to edit), each adding one thing to all six poses: short hair, long hair, tied hair, outfit A (tunic/trousers/boots), outfit B (long coat, scarf, boots). Codex kept the attempt that changed the base least (its NOTES are in codex-NOTES.md).
3. Code: key magenta and remove spill; per figure, find the best alignment shift (within +-10 px) between edit and base; the layer = edit pixels that differ from the base by more than 48 levels (or cover the background). Skin, eye and hair/cloth colours are remapped in HSV from Codex's own drawn colours (no outside palette): skin 6 tones, hair 6 colours, eyes 4 colours, cloth 5 hue shifts. Outline-dark pixels are never recoloured. Composite order: base, outfit, hair. Each frame BOX-downsampled so the figure is 236 px tall in a 192x256 frame, alpha cut at 128.

## Drift (how far each edit moved the base), per pose: front, side, walk 0-3
| edit | shift (dx, dy) px | base pixels changed where nothing should change |
|---|---|---|
| hair short | 0,0 in all six | 1.2-1.7 % of the legs |
| hair long | 0,0 in all six | 2.6-3.1 % of the legs |
| hair tied | 0,0 or 0,1 | 1.7-2.7 % of the legs |
| outfit A | 0,0 (one pose 1,0) | 2.6-4.4 % of the face band |
| outfit B (coat) | 0,0 in all six | 7.5-9.5 % of the face band (the scarf sits in that band, and Codex notes some skin-shading drift) |
Raw-image scale: the shifts are in 1744x902 image pixels (about 11 image px per art pixel), so the edits stayed aligned to within a fraction of an art pixel.

## Verdict
- Alignment: the method works. Image edits of one base sheet stayed fixed (0-1 px) on every pose, so each layer fits all six frames, including the walk.
- Recolouring works for skin, hair and eyes from Codex's own colours: 6 skin tones, 6 hair colours and 4 eye colours composite cleanly (02-random-npcs.png, 03-creator-strip.png).
- Weak spots: outfit A barely changed the grey undergarment top, so it reads as trousers and boots under the base vest rather than a tunic. Cloth recolouring by hue shift also shifts belts and boots, so a real version needs separate ramps per garment part. Eye recolour is small (about 1,800 raw pixels in all six poses) and subtle at 1x. The coat edit carries a little skin-shading drift on the face. Front three-quarter only: side and walk use the same layers (04-combo*-all-frames.png, 05-combo*-walk.gif).

## Update (fixes after review)
- Outfit A redone as a real long-sleeved tunic that fully covers the undershirt (raw-edits/edit-outfit-a2.png). Drift: 0,0 px on all six poses; face-band pixels changed 3.1%, 3.7%, 3.5%, 3.7%, 3.5%, 3.2%.
- Hair recolour now maps every hair pixel by luminance onto a 5-tone ramp per colour (black, auburn, blonde, silver, blue; brown is Codex's own), so no source hue (orange specks) survives.
- Eyes use natural colours (hazel-brown, green, blue, grey), saturation capped. Cloth recolours use muted absolute hues (teal, wine, moss, navy) with saturation and value capped inside r26's range.
- Layer extraction now closes and fills each outfit layer so no base skin shows through gaps in clothes.
- Still one colour per outfit: belts and boots take the cloth colour; a full version needs separate ramps per garment part.

## Update 2
- Outfit B redone as a long coat over a long-sleeved shirt and full-length trousers (raw-edits/edit-outfit-b2.png); no bare legs. Drift 0,0 px on all six poses; 7.3-9.4 % of the face band changed (the scarf sits in that band).
- Hairline skin specks fixed: hair layers are closed and filled before compositing.
