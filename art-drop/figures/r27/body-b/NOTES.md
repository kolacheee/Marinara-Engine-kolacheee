# Round 27, body B (redrawn): slimmer feminine build, same method as r27

Redrawn after review: the base now wears a fitted grey vest covering the whole torso and grey shorts to mid-thigh (not a bra-top and briefs), and the passing frames lift the foot only slightly. Outfit B is a long coat over a long-sleeved shirt and full-length trousers. Same pipeline as art-drop/figures/r27/. Start with 01-base-body.png (the body-type gate), then 02-random-npcs.png and 03-creator-strip.png.

## Drift per pose (front, side, walk 0-3)

| edit | shift dx,dy (image px) | % base pixels changed where nothing should change |
|---|---|---|
| hair-short | 0,1, 0,1, 0,1, 0,1, 0,1, 0,1 | 1.8, 2.0, 2.2, 2.4, 2.6, 2.6 (legs) |
| hair-long | 0,1, 0,1, 1,1, 0,1, 0,1, -1,1 | 2.4, 3.3, 3.6, 2.4, 2.3, 2.1 (legs) |
| hair-tied | 0,1, 0,1, 0,1, 0,1, -1,1, -1,1 | 1.8, 1.8, 2.2, 2.0, 3.2, 4.3 (legs) |
| outfit-a | 0,-1, 0,-1, 0,-1, 0,-1, 0,-1, 0,-1 | 1.6, 2.2, 2.3, 2.4, 1.6, 2.5 (face band) |
| outfit-b | 0,-1, 0,-1, 0,-1, 0,-1, 0,-1, 0,-1 | 2.4, 2.2, 2.3, 3.6, 2.5, 2.3 (face band) |

## Verdict
- Alignment holds: 0-1 image px on all six poses (about a tenth of an art pixel); changed pixels 1.6-4.3 %, lower than the first body-B attempt.
- Clothes now fully cover torso and legs in both outfits; the base itself is modest.
- The redraw came out with a bigger head and shorter limbs than body A (closer to 2.5 heads), so this body reads younger and more chibi than A. If a matching adult build is wanted, the base needs one more redraw with body A's head-to-height ratio.
- Eye recolour finds almost no eye pixels on this base (19 raw pixels): the eyes are drawn dark without visible whites, so eye colour does not change on body B yet.
- Hairline skin specks are fixed (hair layers are closed and filled before compositing).
