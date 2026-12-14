# bb — Attempt 4

**Result: fails BRIEF8; raw output retained, not accepted as a compliant layer.** Exactly ONE built-in image-tool attempt was made in this run. No retry, resizing, palette snapping, cleanup, compositing or pixel correction was performed. `out/bb.png` is the raw generated PNG, copied byte for byte. A matching rejected copy is retained at `out/rejected/bb-attempt4.png`.

Read BRIEF8.md and BRIEF6-hair.md in full. Edited `head-guide-key4.png`, with `style-ref-r26.png` attached as style-only reference and `out/rejected/bb-attempt3.png` as beard-look-only reference. Only bb was requested. The exact prompt is appended under **Attempt 4** in `out/PROMPTS-bb.md` and also saved in `out/prompt-bb-attempt4.txt`.

The prompt explicitly applied the user's measured-bias compensation: moustache lowest row **y582–591**, visible dark olive gap **y592–611**, chin beard top **y612**. It also specified the actual protected mouth rectangles and all brow/eye rectangles from BRIEF8. The image tool did not obey the compensated placement or exact dummy preservation.

## Measurement method

All coordinates below are inclusive, original-resolution image pixels, origin top left. Pillow was used only to read pixel values and compare the result with key4; the image was never modified. Exact preservation means identical RGB values, not merely similar appearance. For approximate beard geometry, a low-chroma pixel was defined as max(R,G,B) minus min(R,G,B) < 45; this is a diagnostic only, not a palette conversion or an exact segmentation. The output's noise and softened edges make silhouette limits approximate.

## Mouth alignment — FAIL

- **Front actual mouth bar: x268–307, y602–611.** All **400/400** pixels are low-chroma beard/moustache colours under the broader diagnostic threshold of channel range <55; **0/400** equal the original olive. At **(273,607)**, expected `(150,120,0)` / `#967800`, actual **(148,149,151)**. The actual mouth bar is covered.
- At front centre **x288**, moustache/outline-like colours occupy **y593–619**. The misplaced olive-like opening occupies approximately **y620–632**, with the chin-beard outline beginning around **y633** and light beard fill around **y639**. For example **(288,625)=(167,128,0)** and **(288,635)=(38,17,15)**. This opening is still below the real bar at y602–611; the chin starts about 21 pixels below required y612. The request to lift the moustache and opening failed.
- **Side actual mouth bar: x828–847, y602–611.** **0/200** pixels retain the original olive. At **(833,607)** expected `(150,120,0)`, actual **(162,174,175)**. At **(838,607)** actual **(45,13,24)**. The side opening is also displaced horizontally: the visible olive-like gap is around **x808–833, y620–632**, rather than the protected x828–847, y602–611 rectangle.
- At side **x828**, moustache-like pixels run **y592–619**, olive-like pixels **y620–631**, and chin beard starts around **y633**. At **x838**, **y612–642** is magenta-like background, not the required chin beard; for example **(838,625)=(245,5,232)**. The side chin fails the specified y612 start and profile alignment in those columns.
- The olive-looking gap is not exact `#967800`. Its visible presence is an improvement over a yellow gap in appearance only; it does not preserve the real mouth bar.

## Protected landmarks and dummy — FAIL

The brows and eyes remain visually recognizable and broadly unobscured, but every tested protected rectangle has zero exact RGB matches to key4:

| Landmark | Required rectangle | Exact matching pixels |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 0 / 400 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

Examples of landmark recolouring: **(253,536)** changes from `(150,120,0)` to `(152,114,0)`; **(803,536)** to `(159,118,0)`; **(253,557)** to `(154,114,0)`; **(803,557)** to `(159,117,0)`.

Uncovered dummy areas were re-rendered with colour shifts and texture. The source guide already contains several flat yellow/olive tones; these existing tones should have stayed pixel-identical, not been replaced by new shading.

| Uncovered sample (x,y) | Guide RGB | Output RGB |
|---|---|---|
| (288,500), front crown | (250,220,0) | (251,214,10) |
| (250,500), front highlight-coloured guide block | (255,240,60) | (255,233,70) |
| (768,500), side crown | (255,240,60) | (254,233,70) |
| (1248,500), back crown | (250,220,0) | (248,206,3) |
| (1248,690), back neck | (150,120,0) | (165,122,2) |

The fully clear front-crown rectangle **x238–337, y492–521** has **0/3000** exact matches. The side-crown rectangle **x728–797, y482–521** has **0/2800** exact matches. Within back-view bounds **x1148–1347, y462–731**, all **32,400** original non-magenta dummy pixels differ. Back sideburn tips appear near the lower silhouette, but the uncovered back dummy was not preserved.

## Beard design and extent — partial visual success

- Canvas is correctly **1536×1024**, with front / right-facing side / back order retained. The head placement is visually close to the guide, but pixel-identical geometry cannot be claimed after re-rendering.
- The design retains attempt 3's substantial long full beard, broad flowing grey locks, full moustache and a single rounded point. Front and side read as the same design. No face, scalp hair, body, clothes, props or labels were added. Nothing projects in front of the side forehead or upper face.
- Low-chroma beard bounds are approximately **front x191–382, y573–758** and **side x699–856, y573–758**. The rounded tips are near **y749–758**, longer than the preferred near-y740 point but still inside the y760 maximum by this measurement. No low-chroma beard pixels were found on y759–761 in the respective view bounds; softened coloured edge pixels may extend beyond the low-chroma mask.
- Below jaw line **y642**, each beard visually hangs as a connected mass in front of the neck with an outlined rounded tip, without shoulder cutouts or a flat clipped bottom. The front appears approximately symmetric but is not pixel-exact: reflecting the low-chroma silhouette across the guide's x288 grid boundary (pixel mapping x to 575−x) gives **435** mismatching pixel pairs over x188–287, y572–760.

## Palette, grid and background — FAIL

- Output contains **37,295 distinct RGB colours**, not the original guide palette plus the five allowed beard colours. There are **zero exact occurrences** of each required beard colour: `#3a3a40`, `#6e6e78`, `#a4a4ae`, `#d8d8e0`, `#24161f`.
- Blocks are visually chunky but not flat 10×10 pixels. The guide-aligned block **x278–287, y642–651** contains **73** different RGB values; **x248–257, y592–601** contains **99**; even the protected brow block **x268–277, y532–541** contains **67**. Soft edges and internal texture violate the hard flat grid rule.
- None of the **1,472,364** pixels that were exact `#FF00FF` background in the guide remain exactly `#FF00FF` in the output (this count includes background newly covered by beard). Visually the background remains magenta, but exact flat background preservation failed.

## Disposition

Retain the requested raw `out/bb.png` for review, with the rejected archive copy. Do not treat it as a BRIEF8-compliant finished beard layer. The main failures remain the covered real mouth bars, low/displaced gap and chin start, changed dummy pixels, and non-flat/non-exact palette. No further attempt was made because the user explicitly limited this run to one image-tool attempt.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 4 of 4 (attempt 3 almost identical). Long full beard with moustache, rounded point within y760. FAILS the mouth-bar rule: the moustache's lower row lies on the mouth bar and the visible dark-olive gap is one block lower (y612-621). The dummy is re-rendered with highlights.
