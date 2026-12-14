# fc — Attempt 1 measurement notes

## Outcome

**Fails BRIEF8's exact landmark/block-map requirements.** This is the single raw image-tool attempt requested, retained as `out/fc.png`. No retry, resizing, palette snapping, cleanup, compositing, or pixel correction was performed. The source and saved PNG are byte-for-byte identical. The correct edit target was `head-guide-key4.png`; `style-ref-r26.png` was attached only as a style reference. All three briefs were read in full; only fc was requested in the prompt. The exact prompt is in `PROMPTS-fc.md`, under `Attempt 1`.

The sheet depicts a bald older woman in front, right-facing side, and back views, with small eyes, soft cheeks and mouth-side age lines. It has no hair, beard, hat, body, shoulders, clothing, props, or text. The broad layout is retained, but this is not a compliant production sheet.

## Measurement method

Coordinates below are inclusive, in the unmodified 1536×1024 output, with (0,0) at top left. Every requested cell is measured over its full 10×10 pixels, not just its centre. `measure-fc.py` and `measurements-fc.json` retain the measurement procedure and results. The supplied `check8.py` could not run because NumPy is unavailable; a read-only Pillow measurement was used instead. Its eye-white column for side view was not adopted: this audit uses the user's correct x828–837 column.

The image does not use a fixed palette. For shape diagnostics only, each pixel is assigned to its nearest requested RGB colour by squared Euclidean RGB distance. This classification does **not** alter the image and does **not** establish exact colour compliance. Small isolated classifications may be interpolation artifacts rather than deliberate feature pixels. Connected-component bounds below refer to the principal component unless stated otherwise.

Legend: K = outline/pupil #24161f; W = white #ffffff; G = green #20c040; 1/2 = brow greys #3a3a40/#6e6e78; L = skin light #ecc69f; S = skin base #dfab7d; s = shadow #a16353; d = deep shadow #673333; R = lip #a04848; M = magenta #ff00ff.

## Main failures, with coordinates

- **Brows too long and too low.** Required front spans are x248–277 and x298–327, y532–541. Actual principal grey regions are x239–277 y536–546 (39×11 pixels) and x298–337 y536–546 (40×11). The left extends 9 pixels outward, the right 10; both start 4 pixels too low and extend 5 pixels below the permitted row. Side brow is x792–836 y536–546 (45×11), against x798–827 y532–541: 6 pixels too far left, 9 too far right, and 4 too low. No brow is raised to the permitted alternate row; the spill below y541 is invalid.
- **Lid row misplaced.** All nine required lid cells at y552–561 have shadow-coloured centres, and only 36–40 of 100 pixels per cell classify as K. At y562, the front lids occupy approximately x239–277 and x299–337, and side x798–827, so the dark lid has spilled into the iris's required top row. The front lids also extend into the outer sclera columns.
- **Front left iris is vertically shifted.** At required y562–571, the x258–267 pupil cell is 95% K, but the adjacent required green x268–277 cell is 60% K and only 38% G: this reproduces the apparent two-dark-block failure at the prescribed position. At the actual lower iris row y571, the pupil itself is roughly one block (x259–267), with green x268–277; the extra darkness at the requested row is largely the displaced lid. It is therefore inaccurate to call the actual lower pupil uniformly 20 pixels wide. Nonetheless the exact block map fails. At required bottom y572–581, the first two green blocks contain 50% white and 45% dark respectively. Green extends down to y586 instead of ending at y581.
- **Front right eye does not match the left.** The required glint cell x298–307 y562–571 contains just 2% white-class pixels and 51% dark; the pupil cell x308–317 contains 22% white and 50% dark, with its centre classified as brow-grey. At y568, the visible white patch is x308–316, displaced toward the pupil position; there is no corresponding one-block dark pupil under the lid. Required bottom-left green x298–307 y572–581 has 0% green-class pixels. Principal green is only x308–327 y568–586, so the lower iris reads two blocks wide rather than three. Identical WKG/GGG matrices are not present.
- **Side eye wrong internally and missing nose-side white.** Required pupil x808–817 y562–571 has 42% white versus 41% dark and a white centre. At y567, white spans x798–815, intruding into the pupil location. Required bottom-left green x798–807 y572–581 is 93% white. Principal green spans x808–827 y568–583. Required sclera x828–837 y562–581 has 0% white-class pixels in either block: it is skin. The side white is on the image-left portion of the eye instead of the required nose-side column.
- **Mouth below its bar, nose intrudes on the bar.** Front lips' principal component is x269–306 y617–626, 15 pixels below the required start y602; a closed smile has no permission to extend there. The mouth is approximately centred and narrow enough, but is on the wrong rows. The four prompted lip cells x268–307 y602–611 have skin centres, no exact lip-colour pixels, and only one isolated R-class pixel total. Central nose shadow occupies x278–297 at y600–604, violating the instruction to end above y600 and using the mouth-bar area. Side lips' principal component is x818–845 y610–626: it begins 8 pixels low, extends left of the requested x828–847, and mostly falls below y611. The side mouth's required x838–847 y602–611 block is 96% dark outline, not lip.
- **Not uniform pixel art or exact colours.** The PNG contains 30,447 distinct RGB colours. Only 53 of 1,572,864 image pixels equal any allowed palette colour; only 5 equal #ff00ff. The predominant background colour is #fc03fa (587,786 pixels), with other near-magenta values: the required flat #ff00ff background is not retained. None of the 36 measured brow/eye-square cells is a uniform solid 10×10 block. Soft edges, texture and colour variation violate the hard-block/no-gradient/no-antialiasing requirement. Even cells with 100% nearest-colour matches do not pass exact-colour checks.

## Geometry and other face rules

The canvas is exactly 1536×1024, with the original view order and broadly preserved placement. Comparing a nearest-palette foreground silhouette to the guide's exact non-magenta mask gives:

| View | Guide bounds (x0,y0)–(x1,y1) | Output foreground bounds | Pixels outside guide | Pixels beyond 10-pixel allowance |
|---|---|---|---:|---:|
| front | [188, 462, 387, 721] | [188, 462, 387, 722] | 762 | 0 |
| side | [678, 462, 877, 731] | [678, 462, 874, 726] | 580 | 0 |
| back | [1148, 462, 1347, 721] | [1149, 462, 1347, 722] | 854 | 0 |

The one-block outer allowance passes under this diagnostic; exact skull/neck preservation does not. This comparison uses the whole original head-and-neck silhouette and is not an assertion that the jaw or neck has permission to expand.

- Front narrowing is visible, but at y612 the output spans x219–357 versus the guide x228–347. Thus the jaw is locally wider than its guide, despite staying within the broad one-block silhouette allowance.
- The front chin's skin continues at x269–307 through y647; the dark under-chin band begins near y648. The requested front jaw/neck boundary is y642, so the chin is roughly 6 pixels too low. At y642 the output foreground is x248–327, versus the neck's x258–317. Back at y642 the result is x1209–1287 versus x1218–1277. These are not exact stub outlines.
- Front and back bottoms reach y722 versus required y721. Side bottom reaches y726 versus required y731, shortening that stub by about 5 pixels. At side y671 the output spans x718–807 versus the guide x728–807; the wider lower part of the neck begins too early. These violate exact neck size/shape even though no shoulders were added. There is no obvious full dark line across the bottom; side outlines and under-jaw shadow bands are visible.
- Maximum ear widths remain approximately within the original extreme x-bounds, but ear/jaw contours shift vertically: front at y582 spans x189–387 versus guide x198–377; back at y582 spans x1149–1347 versus x1158–1337. The original contour is not preserved pixel for pixel.
- The front silhouette and expression are approximately centred about x288, but the front eye patterns are substantially different. The identical-not-mirrored glint/pupil requirement fails, independently of any allowed lighting asymmetry.
- No exact #967800 olive remains (0 pixels), and all seven non-background guide colour values also have 0 exact matches. No obvious yellow/olive marks remain visually. This is a placeholder-removal success, not palette compliance.
- The back has no facial features. Skull shading is simple in broad shape and has no white shiny spot, but contains soft tonal texture rather than four flat tones. Age reads mostly through mouth-side creases and soft cheeks; the oversized grey brow spans are heavy for the requested gentle, small-featured treatment. Crow's feet are subtle and not cleanly resolved as exact blocks. No conspicuous hollow-cheek patches are visible, but exact use of #a16353 for cheek modelling cannot pass because the palette drifts.

## Block-by-block audit

Each row below measures the entire inclusive 10×10 rectangle. `Counts` lists nearest-palette classes out of 100 pixels. `Exact` counts pixels equal to the required literal RGB value (either allowed grey for brows). A fully compliant fixed-colour block needs 100 exact pixels and the right placement. **No measured required feature block achieves this.** For the two optional front mouth corner cells, skin/outline/lip is permitted by the prompt; these are envelope checks, not a requirement to fill the whole six-block mouth width.

| Feature | x range | y range | Required | Centre RGB → class | Counts /100 | Exact /100 |
|---|---|---|---|---|---|---:|
| front left eye | 248–257 | 552–561 | K | #b07c64 → s | S:50, K:40, s:10 | 0 |
| front left eye | 258–267 | 552–561 | K | #a2705b → s | S:50, K:40, s:10 | 0 |
| front left eye | 268–277 | 552–561 | K | #a87d6a → s | S:50, K:40, s:10 | 0 |
| front left eye | 248–257 | 562–571 | W | #745f67 → 2 | K:50, W:40, 2:10 | 3 |
| front left eye | 258–267 | 562–571 | K | #2c0d1b → K | K:95, 2:3, d:1, S:1 | 0 |
| front left eye | 268–277 | 562–571 | G | #25371a → K | K:60, G:38, 1:2 | 0 |
| front left eye | 248–257 | 572–581 | G | #41ae53 → G | W:50, G:49, 2:1 | 0 |
| front left eye | 258–267 | 572–581 | G | #3a943a → G | G:50, K:45, 2:5 | 0 |
| front left eye | 268–277 | 572–581 | G | #2daa39 → G | G:100 | 0 |
| front left sclera | 238–247 | 562–571 | W | #604652 → d | K:45, W:36, d:7, s:6, 2:6 | 6 |
| front left sclera | 238–247 | 572–581 | W | #fef7f6 → W | W:90, 2:5, L:4, S:1 | 1 |
| front left brow | 248–257 | 532–541 | 12 | #636364 → 2 | 2:60, L:40 | 0 |
| front left brow | 258–267 | 532–541 | 12 | #686667 → 2 | 2:60, S:40 | 0 |
| front left brow | 268–277 | 532–541 | 12 | #696b69 → 2 | 2:57, S:40, s:3 | 0 |
| front right eye | 298–307 | 552–561 | K | #b6886b → s | S:53, K:36, s:7, d:4 | 0 |
| front right eye | 308–317 | 552–561 | K | #ae7f63 → s | S:50, K:40, s:10 | 0 |
| front right eye | 318–327 | 552–561 | K | #9d7057 → s | S:50, K:40, s:10 | 0 |
| front right eye | 298–307 | 562–571 | W | #3d1d22 → K | K:51, L:37, d:6, 1:3, W:2, S:1 | 0 |
| front right eye | 308–317 | 562–571 | K | #4a3039 → 1 | K:50, W:22, L:15, 1:9, S:3, d:1 | 0 |
| front right eye | 318–327 | 562–571 | G | #1c3b1a → K | K:59, G:36, 1:5 | 0 |
| front right eye | 298–307 | 572–581 | G | #92c683 → S | L:47, S:41, 2:12 | 0 |
| front right eye | 308–317 | 572–581 | G | #2aac3d → G | G:49, L:23, W:18, 2:7, S:3 | 0 |
| front right eye | 318–327 | 572–581 | G | #26a030 → G | G:96, 1:4 | 0 |
| front right sclera | 328–337 | 562–571 | W | #716566 → 2 | K:50, W:39, 2:10, L:1 | 10 |
| front right sclera | 328–337 | 572–581 | W | #fdfbf8 → W | W:100 | 3 |
| front right brow | 298–307 | 532–541 | 12 | #6d6968 → 2 | 2:56, S:40, s:4 | 0 |
| front right brow | 308–317 | 532–541 | 12 | #6a6568 → 2 | 2:58, S:40, s:2 | 0 |
| front right brow | 318–327 | 532–541 | 12 | #6c6869 → 2 | 2:59, S:40, s:1 | 0 |
| side eye | 798–807 | 552–561 | K | #885c4c → s | S:50, K:40, s:10 | 0 |
| side eye | 808–817 | 552–561 | K | #8d6052 → s | S:50, K:40, s:10 | 0 |
| side eye | 818–827 | 552–561 | K | #9c6959 → s | S:42, K:40, s:10, L:8 | 0 |
| side eye | 798–807 | 562–571 | W | #fbf8f8 → W | W:50, K:40, 1:6, 2:2, d:2 | 7 |
| side eye | 808–817 | 562–571 | K | #f5ece8 → W | W:42, K:41, 1:14, L:3 | 0 |
| side eye | 818–827 | 562–571 | G | #285f28 → 1 | K:50, G:32, 1:18 | 0 |
| side eye | 798–807 | 572–581 | G | #fdf9f7 → W | W:93, S:7 | 0 |
| side eye | 808–817 | 572–581 | G | #2cb93b → G | G:70, W:24, L:3, 1:2, 2:1 | 0 |
| side eye | 818–827 | 572–581 | G | #2eac38 → G | G:98, 1:2 | 0 |
| side sclera | 828–837 | 562–571 | W | #d0956f → S | s:46, S:27, L:27 | 0 |
| side sclera | 828–837 | 572–581 | W | #edb58d → S | S:62, L:38 | 0 |
| side brow | 798–807 | 532–541 | 12 | #69676c → 2 | 2:60, S:40 | 0 |
| side brow | 808–817 | 532–541 | 12 | #6a686c → 2 | 2:60, S:40 | 0 |
| side brow | 818–827 | 532–541 | 12 | #696768 → 2 | 2:60, S:40 | 0 |
| front mouth envelope | 258–267 | 602–611 | LSsRdK | #c68358 → s | S:66, s:34 | 0 |
| front mouth envelope | 268–277 | 602–611 | R | #e7a976 → S | S:100 | 0 |
| front mouth envelope | 278–287 | 602–611 | R | #e6a671 → S | S:61, s:38, R:1 | 0 |
| front mouth envelope | 288–297 | 602–611 | R | #e6a873 → S | S:67, s:33 | 0 |
| front mouth envelope | 298–307 | 602–611 | R | #e5aa74 → S | S:100 | 0 |
| front mouth envelope | 308–317 | 602–611 | LSsRdK | #c0794d → s | S:51, s:49 | 0 |
| side mouth | 828–837 | 602–611 | R | #e9a572 → S | S:80, R:17, s:3 | 0 |
| side mouth | 838–847 | 602–611 | R | #2f101e → K | K:96, d:4 | 0 |


Required green/white also spills outside the combined permitted green-and-white rectangles: 277 nearest-green pixels (bounded by x248–827 y582–586) and 177 nearest-white pixels (combined bounds x239–816 y567–586). This union check is conservative: it does not count white in a permitted green rectangle as outside, although the individual block table still flags such substitutions. These colours remain near the eyes visually, but fail the exact no-white-or-green-elsewhere map.

## Raw-file provenance

- SHA-256: `0e1a1d38f368718d98f9f6adf5530148af91461b8294a7afcf6f490075c9c581`
- Raw generator source and `out/fc.png` compared byte-for-byte: identical.
- Exactly one image-tool call was made in this run. No further attempt was made, as instructed.
