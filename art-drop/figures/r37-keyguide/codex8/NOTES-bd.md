# bd — Attempt 4

**Rejected against BRIEF8.md and BRIEF6-hair.md.** Exactly one built-in image-tool attempt was made in this run. No retry or cleanup was performed. Only the key4 guide, style reference and placement map were attached; no earlier generated attempt was attached or copied into the prompt.

`out/bd.png` is the raw tool output, copied byte-for-byte, with no resizing, palette snapping, compositing or cleanup. An identical rejection copy is saved as `out/rejected/bd-attempt4.png`. Exact prompt appended under `Attempt 4` in `out/PROMPTS-bd.md`.

SHA-256: `ebcf4d958decbcb5277595aba1f6c88373a2eef7ffbd64595d397a91c4799c12`.

## Measurement method

Coordinates below are inclusive, original-resolution image pixels, origin top-left. Compared the decoded RGB pixels directly with `head-guide-key4.png` using Pillow. Canvas is correctly 1536×1024. Exact colour and changed-pixel counts are direct measurements. Because the output does not use the requested palette, approximate moustache bounds use a near-neutral/dark pixel classifier within the mouth regions: RGB channel spread <65, R<235, G<230, B>20. Those bounds are estimates of visible hair, not exact segmentation; outline fringes may extend farther.

## Placement failures

- Required main moustache band: y582–601, lowest central row y592–601, bottom edge y601. Detected front central hair within x268–307 spans y586–616. It covers all 40 central columns at y602 and y605, and 32 at y611. The central lower edge is too low, on and below the mouth bar.
- Required front mouth bar: x268–307, y602–611, untouched #967800. All 400 pixels changed; zero remain exact #967800. Approximately 383/400 are detected as moustache. At (280,606), the guide is (150,120,0), but the output is (79,78,87). The visible opening occurs beneath the required bar, around the y612–621 block, instead of preserving the olive strip.
- Required side mouth bar: x828–847, y602–611. All 200 pixels changed; zero remain exact #967800. Approximately 176/200 are detected as moustache. At (830,606), the guide is (150,120,0), but the output is (96,97,105). Hair in these columns spans approximately y586–615, again extending below y601.
- Front moustache approximate bounds: x228–346, y586–635. Requested short downturned ends were x248–267 and x308–327, down to about y621. The output is too wide and its ends extend at least 14 pixels below y621. Side bounds are approximately x783–847, y586–632, with an overly broad rear end and excessive downward extent.
- The shape reads as a thick moustache with downturned ends, and no separate chin beard is visible. However, the low central edge and oversized ends do not satisfy the requested placement. The chin-beard start rule y612 is inapplicable to bd because bd must have no chin beard; the placement map's lower grey band was not to be rendered.
- No near-neutral moustache pixels were detected outside the source side silhouette in x770–879, y580–649. Visually the moustache is attached, with no floating hair ahead of the forehead. This limited check passes, but does not repair the placement failures.

## Landmark and dummy preservation failures

Every brow and eye mark was recoloured, although their general shapes remain recognizable:

| Protected rectangle | Changed pixels | Exact #967800 remaining |
| --- | ---: | ---: |
| Front left brow x248–277, y532–541 | 300/300 | 0 |
| Front right brow x298–327, y532–541 | 300/300 | 0 |
| Side brow x798–827, y532–541 | 300/300 | 0 |
| Front left eye x248–277, y552–581 | 900/900 | 0 |
| Front right eye x298–327, y552–581 | 900/900 | 0 |
| Side eye x798–827, y552–581 | 900/900 | 0 |

The whole dummy was re-rendered with mottled shading and changed colours, including exposed areas and the back view. Examples:

| Coordinate | Guide RGB | Output RGB |
| --- | --- | --- |
| (260,500), exposed front head | (255,240,60) | (255,234,63) |
| (300,500), exposed front head | (250,220,0) | (249,211,2) |
| (270,537), front brow | (150,120,0) | (158,119,0) |
| (260,565), front eye | (150,120,0) | (162,119,0) |
| (1250,520), back head | (250,220,0) | (251,214,2) |
| (1250,690), back neck | (150,120,0) | (166,121,1) |

All 52,200 pixels in the back-view rectangle x1148–1347, y462–722 changed, including its background pixels. Overall 1,572,861 of 1,572,864 image pixels differ from the guide; 1,569,061 differences lie outside the requested moustache regions. These exact differences include subtle encoding/colour shifts as well as visible redraws; they are not all geometric alterations. Nevertheless, exact source-pixel preservation fails decisively.

## Palette, grid and other checks

- All 1,472,364 original #FF00FF background pixels changed. The most common output colour is (252,3,250), not (255,0,255); the background is not exactly flat magenta.
- Output has 27,934 distinct RGB colours. None of the five required moustache/outline colours (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0, #24161f) occurs exactly anywhere.
- Exact hard 10×10 blocks fail: x268–277,y592–601 contains 80 colours; x268–277,y602–611 contains 89 colours; x808–817,y592–601 contains 71 colours. Edges and colour areas contain smoothing and texture, rather than uniform grid cells.
- Front / right-facing side / back order and broad head placement remain recognizable. No body, shoulders, clothes, props, labels, head hair or new facial features were added. Exact silhouette and source-pixel preservation cannot be claimed.

The raw deliverable is retained for review, not accepted as a compliant sprite. No further image-tool attempt was made, as explicitly requested.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 4 of 4. Thick moustache with ends turned down past the mouth corners, symmetric. FAILS the mouth-bar rule in all four attempts: the moustache's lower row lies across the mouth bar (y602-611); the placement map, bias compensation and fresh redraws did not move it up.
