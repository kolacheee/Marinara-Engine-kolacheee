# bb — Attempt 3

**Rejected against BRIEF8.md.** Exactly one built-in image-tool attempt was made in this run. No retry, resizing, palette snapping, compositing or cleanup was performed. `out/bb.png` is a byte-for-byte copy of the raw tool output. An identical rejected copy is retained as `out/rejected/bb-attempt3.png`.

Read BRIEF8.md and BRIEF6-hair.md in full. Edited `head-guide-key4.png`, with `style-ref-r26.png` attached only for style. No other design was generated. The exact prompt is appended under `Attempt 3` in `out/PROMPTS-bb.md`; it is also in `out/prompt-bb-attempt3.txt`.

## Measurement method

Coordinates below are original 1536×1024 image pixels, origin top left, inclusive ranges. RGB comparisons use the unmodified output and original key4 guide. Exact-colour counts are literal comparisons, without tolerance. Approximate silhouette and opening measurements use colour classification because the output has softened, noisy edges rather than exact flat blocks. Classification is diagnostic only; it did not alter the image.

## Critical mouth placement — FAIL

The prompt explicitly said to draw the moustache one block higher than natural, with its lowest row at y592–601, leave the original olive mouth at y602–611, and start solid chin beard at y612 with no yellow gap. The output repeats the placement error:

| Check | Required | Observed |
|---|---|---|
| Front mouth | x268–307, y602–611 unchanged #967800 | **0/400 pixels unchanged.** Moustache greys cover this rectangle. At (288,607), source (150,120,0) became (119,121,121). |
| Side mouth | x828–847, y602–611 unchanged #967800 | **0/200 pixels unchanged.** Moustache/outline and shifted profile occupy the region. At (838,607), source (150,120,0) became (31,13,14). |
| Moustache bottom | Entire moustache including outline ends at y601 | Front and side samples show moustache continuing through y612–614 and its dark bottom edge around y615–620. It crosses the protected mouth row. |
| Chin beard top | Starts at y612 directly below original bar | Across the front mouth columns, y612–620 still belongs to the moustache/bottom outline. The chin's top outline is around y637–640; grey fill resumes around y641–642. Side opening samples at x818 show the same vertical shift. |
| No yellow gap | Only original #967800 bar at y602–611 between moustache and beard | A displaced yellow/olive opening remains around y621–636. At y627 it spans approximately x264–312 front and x803–834 side. Every pixel at front x268–307, y621–636 has yellow/olive chroma (R and G each exceed B by more than 30). It is neither the original bar nor its required geometry. At (288,627), output is (173,141,1), not #967800. |

The side opening is also shifted left: much of the required mouth-bar extent lies outside the new opening. For example, (838,627) is magenta-like (248,5,233). The apparent mouth opening must not be mistaken for preservation of the guide's olive mark.

## Protected brows and eyes — FAIL exact preservation

The brow and eye marks remain visually recognizable and are not broadly hidden by beard, but their colours/edges were re-rendered. Every specified landmark rectangle fails literal preservation:

| Landmark | Rectangle | Unchanged pixels |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0/300 |
| Front right brow | x298–327, y532–541 | 0/300 |
| Side brow | x798–827, y532–541 | 0/300 |
| Front left eye | x248–277, y552–581 | 0/900 |
| Front right eye | x298–327, y552–581 | 0/900 |
| Side eye | x798–827, y552–581 | 0/900 |

## Dummy, palette and pixel grid — FAIL

- The supplied guide already has multiple flat yellow/olive regions. Those original regions were supposed to remain exactly as supplied wherever uncovered. They were re-rendered with colour variation and soft boundaries. The clearly uncovered front forehead x238–337, y482–521 preserves **0/4,000** original pixels. At (288,500), source (250,220,0) became (250,217,4).
- The back dummy also changed: among its 32,400 original non-magenta pixels in x1148–1347, y462–731, only **1** remains identical. At (1230,510), source (255,240,60) became (254,236,67); at (1240,680), source neck (150,120,0) became (162,124,0). New dark lower-skull edge pixels are visible, for example (1190,622)=(33,13,14) and (1300,622)=(32,10,13), rather than leaving the back dummy's surfaces untouched.
- Across all source dummy pixels, only 4/100,500 remain identical; this global figure includes legitimate beard-covered areas, so the uncovered-region examples above are the stronger preservation tests.
- Exact #FF00FF background preservation fails: **0/1,472,364** original background pixels remain identical. For example, (100,100) is (252,3,249), and (0,0) is (242,13,240).
- The output has **35,860 distinct RGB colours**, versus eight in the original guide. Only **7/1,572,864** output pixels belong to the combined permitted guide-plus-beard palette. None exactly matches any of the four prescribed beard greys; only two match outline #24161f.
- Flat 10×10 blocks fail. Inclusive guide-grid blocks x268–277/y602–611, x278–287/y642–651, x278–287/y702–711 and x798–807/y662–671 contain respectively **73, 74, 79 and 54 distinct colours**, instead of one flat colour per art pixel. Soft edges and small-scale colour noise are present.

## Shape and extent

- **Canvas passes:** 1536×1024. Front/right-facing side/back order and approximate dummy placement remain recognizable. No body, clothes, props, scalp hair or additional designed face was added.
- **Design broadly recognizable:** full moustache and long grey beard with broad highlighted locks, following cheeks/jaw and continuing below jaw y642 in front of the neck. The lower beard is visually continuous, without shoulder cutouts. The side has no detached hair in front of the forehead or upper face. These visual successes do not override the measured failures.
- **Requested y740 endpoint fails; y760 maximum visually passes.** Both front and side dark beard silhouettes reach y749, with edge blending at y750–751. Front tip sample (290,749)=(27,12,27), (290,750)=(88,6,85); side (802,749)=(28,11,29), (802,750)=(101,5,101). A diagnostic dark/neutral mask found no beard pixels below y760 in x170–400/front or x670–880/side through y799. Thus the previous y770 overrun improved, but the tips still overshoot y740 by approximately ten pixels. They are angular, short flat-bottomed points rather than precisely rounded tips.
- Front shape is approximately bilateral, but exact symmetry about x288 was not achieved or certified. For example, the dark front tip spans x277–303 at y749, centred at x290. The colour noise also defeats exact pixel symmetry.

## Raw-file verification

`out/bb.png` matches the built-in tool's saved PNG byte for byte. SHA-256:

`6c9e4089729c2cfd014593f54c6d4c1763a8bf58210c946c691ed3e67ae19fa9`

This attempt is retained as requested, not accepted as a compliant beard layer. No further image-tool attempt was made.
