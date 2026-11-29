# Round 27, Body A (redrawn walk and eyes)

Base redrawn by Codex with a natural four-frame walk (contact, down, passing with the swing foot just off the ground, up; slight bob; arms swinging opposite the legs) and real eyes (white, coloured iris ring, small dark pupil, highlight). Every layer was re-made as an image edit of the new base. Same pipeline as before; frames are now anchored on the head so the walk does not jitter sideways.

Files: 01-base-body.png (gate), 02-random-npcs.png, 03-creator-strip.png, 04/05 combo frames and walk GIFs, 06-walk-<skin>.gif and -2x.gif (very light, medium, very dark), 07-eyes-6x.png (all four eye colours), layers/, raw-edits/, base-raw.png.

## Drift per pose (front, side, walk 0-3)

| edit | shift dx,dy (image px) | % base pixels changed where nothing should change |
|---|---|---|
| hair-short | 0,0, 0,0, 0,0, 0,0, 0,0, 0,0 | 1.7, 2.0, 3.4, 2.8, 2.5, 2.9 (legs) |
| hair-long | 0,0, 0,0, 0,0, 0,0, 0,0, -1,0 | 2.4, 1.9, 1.4, 1.9, 3.2, 1.7 (legs) |
| hair-tied | 0,0, 0,0, 0,0, 0,0, 0,0, 0,0 | 1.5, 1.6, 1.6, 2.4, 2.0, 2.3 (legs) |
| outfit-a | 0,0, 0,0, 1,0, 0,0, 0,0, 0,0 | 26.5, 22.8, 24.1, 22.4, 26.8, 20.3 (face band) |
| outfit-b | 0,0, 0,0, 0,0, 1,0, 0,0, 0,0 | 27.1, 24.5, 26.2, 25.3, 27.3, 23.3 (face band) |

## Fixes and verdict
- Eye colour now changes the iris only (pupil kept darkest, whites and lids untouched): 675 raw iris pixels across the six poses. Checked at 6x on every pose; on this base the colour shift is visible but subtle at 1x.
- Skin recolours everywhere, including hands in walk frames: the skin mask now takes every pixel close to a confirmed skin colour, and skin-coloured pixels inside clothing layers (hands drawn by an edit) are recoloured too.
- Alignment holds: 0-1 image px on all six poses.
- The outfit edits show 20-27 % changed pixels in the face band, but the extracted layers cover at most 6 % of the head itself: the change is faint shading drift below the layer threshold, and the composite keeps the base face, so it does not show.
