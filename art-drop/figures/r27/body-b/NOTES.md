# Round 27b: second base body (slimmer feminine build), same method as r27

Same pipeline as art-drop/figures/r27/ (base sheet of six poses, each layer an image edit of that sheet, diff extraction, recolour from Codex's own colours, BOX to 236 px in 192x256). Start with 01-base-body.png (the body-type gate), then 02-random-npcs.png and 03-creator-strip.png.

## Drift per pose (front, side, walk 0-3)

| edit | shift dx,dy (image px) | % base pixels changed where nothing should change |
|---|---|---|
| hair-short | 1,1, 0,1, 0,0, 0,1, 0,1, -1,1 | 4.2, 4.0, 3.5, 2.6, 4.3, 5.3 (legs) |
| hair-long | 0,1, 0,1, 0,1, 0,1, 0,1, 0,1 | 2.5, 3.7, 3.4, 3.2, 3.5, 2.7 (legs) |
| hair-tied | 0,0, 0,0, 1,0, 0,0, 0,0, 0,0 | 5.3, 3.9, 5.5, 5.4, 5.8, 4.4 (legs) |
| outfit-a | 0,0, 0,0, 0,0, 0,0, 0,0, 0,0 | 7.6, 8.3, 6.5, 6.6, 6.1, 6.4 (face band) |
| outfit-b | 0,0, 0,0, 0,0, 0,0, 0,0, 0,0 | 13.1, 12.8, 12.6, 12.6, 13.2, 12.8 (face band) |

## Verdict
- Alignment holds: every edit stayed within 0-1 image px (about a tenth of an art pixel) on all six poses, so the layers fit every frame and the walk.
- The base came out in a grey bra-top and briefs (bare midriff), not the full fitted vest and shorts of the first body. That works under the tunic (outfit A covers it), but outfit B (the long coat and scarf) leaves the midriff and underwear visible, which reads as revealing. Fix before building on it: redraw this base with a full fitted vest and shorts, and give outfit B a shirt under the coat.
- Drift is a little higher than on the first body: 2.5-5.8 % on the legs for hair edits, 6-8 % of the face band for the tunic and about 13 % for the coat (its scarf sits in that band).
- A few skin-coloured specks remain at the hairline of recoloured long hair, where the hair edit left base skin pixels inside the hair shape.
- The walk poses lift the knee quite high on the passing frames.
