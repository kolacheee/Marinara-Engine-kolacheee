# fc — Attempt 2 measurement notes

**Rejected against BRIEF8's exact requirements.** Exactly ONE built-in image-tool edit was made in this run. The raw output is retained at `out/fc.png`, with an identical rejection archive at `out/rejected/fc-attempt2.png`. No resizing, palette snapping, cleanup, compositing or pixel corrections were applied. The source and saved PNG bytes were compared and are identical.

Read BRIEF8.md, BRIEF6-faces.md and BRIEF7.md in full. Applied the fc face rules only, with BRIEF8 taking precedence and the user's one-attempt limit overriding retries. Attached, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). Exact prompt is appended under **Attempt 2** in `PROMPTS-fc.md` and also saved in `prompt-fc-attempt2.txt`.

## Measurement method

All coordinates below are inclusive, unscaled image pixels with origin at the upper left. Measured the original 1536×1024 result directly with Pillow. Exact-colour counts compare raw RGB values. Because the output drifts from the requested palette, feature bounds and coverage use the nearest specified palette colour by squared RGB distance, solely as an analytical classification; no image was changed. Thus approximate coverage does NOT mean palette or placement compliance. Anti-aliased boundaries can classify as grey, lip or skin without representing intentional extra features. The full data are in `measurements-fc-attempt2.json`, `measurements-fc-attempt2-extra.json`, and `measurement-log-fc-attempt2.txt`.

## Main failures and improvements

- **Brows are too high and too long.** Main grey-class components: left x239–276 y527–537 (38×11), right x298–336 y527–537 (39×11), side x794–835 y527–537 (42×11). Required: x248–277, x298–327, x798–827 respectively, all y532–541 (30×10). They begin 5 pixels above the bar; the left extends 9 pixels too far left, the right 9 too far right, and the side 4 left / 8 right. They do not occupy either legal row exactly, including the optional raised row y522–531.
- **Closed mouths are still below the bar.** Main front lip-class component x266–312 y610–620; main side x813–836 y611–620. Required front lips within x258–317 y602–611, with placement-map core x268–307; side x828–847 y602–611. Most lips fall below y611; the side smile is also substantially left of its target. The four front mouth-core blocks at y602–611 contain zero lip-class pixels. A closed smile cannot use the open-mouth exception.
- **The one-pupil arrangement is visually improved:** the three eye matrices at block centres are all `KKK / WKG / GGG`, including the right eye. Green remains in the top-right iris cell and all bottom-row cell centres. There is no two-block-wide pupil mass. However, the pupils and other cells are not exact solid 10×10 blocks and are not the required colours. At y566 the dark pupil runs are left x258–266 (9 pixels), right x309–317 (9), side x806–815 (10), versus required x258–267, x308–317, x808–817. The right pupil is shifted 1 pixel right and the side 2 pixels left on that row.
- **Eyes still drift from exact coordinates.** Dark lids already appear at y550 (required y552); iris colours begin at y561 (required y562), and green/white extend to y582 (required last row y581). Front green-class component bounds are x248–277 and x298–327, both y561–582. Side green is x795–825 y561–582, shifted left relative to x798–827. The side glint is x795–804 y561–571 instead of x798–807 y562–571. Side sclera is x827–835 y561–582 instead of x828–837 y562–581. At y552 the dark runs are x239–276, x298–336 and x795–835; extensions could serve as lashes, but the missing/contaminated pixels inside the mandated lid squares fail the map.
- **No exact eye block passes.** White and green are broadly in the proper eye roles, but 112 white-class pixels and 156 green-class pixels lie outside the union of permitted white/green cells. That union test is permissive: the block table below also checks the correct colour in each specific cell. No white-column swap toward the front nose bridge is visible.
- **Palette and hard-block rules fail.** The image contains 30,883 unique RGB colours. Only 119 of 1,572,864 pixels exactly match any permitted palette entry. There are zero exact #ff00ff pixels; the most common background colour is #fc03fa (639,846 pixels), and (0,0) is #f310f0. None of the 50 measured feature/envelope blocks is a uniform solid colour. Interior variation and softened boundaries violate the hard 10×10 block / no-antialiasing requirement. For example left iris top-right centre (273,567) is #2aab40 rather than #20c040.

## Geometry and character

The canvas size, view order, baldness and overall head-only composition are preserved. Visually the woman reads as elderly and gentle, with crow's feet, a closed smile and soft cheeks; the back has no facial features. There is no hair, beard, stubble, body, shoulders, clothing or prop. Skull shading is calm, but has colour variation beyond four flat tones. Cheeks avoid obvious hollow dark patches; strict use of only #a16353 for cheek modelling nevertheless fails with the rest of the palette.

Approximate non-background bounds (nearest-palette classification) are front x188–387 y462–721, side x678–877 y462–727, back x1149–1346 y462–721. Guide bounds are front x188–387 y462–721, side x678–877 y462–731, back x1148–1347 y462–721. All measured foreground stays within a ten-pixel Chebyshev expansion of the guide, but exact silhouette preservation fails. The side neck is **4 pixels too short**. At y712 its result spans x719–807 instead of x718–807. The back neck at y712 spans x1209–1288 instead of x1208–1287 (one pixel right). Front neck bottom width/length is approximately retained.

The front chin boundary spills into y642: foreground there spans x238–336, while the guide has already narrowed to the neck x258–317. Back y642 similarly spans x1209–1288 instead of neck x1218–1277. Side y652 spans x729–817 instead of x728–797. These boundary drifts fail the exact jaw/neck transition. At y612 the front spans x219–355 versus guide x228–347, so the lower face widens beyond the original on that row even though it remains within the later one-block overall allowance. The ears do not exceed the guide's overall horizontal extremes, but ear-edge steps drift: front y582 is x189–386 instead of x198–377. Approximate front silhouette is not perfectly symmetric (e.g. x219–355 at y602 rather than symmetric guide x218–357). The intentional same-direction glints are not counted as a symmetry mistake.

No exact guide yellow/gold/olive RGB values remain and no obvious placeholder-coloured patch is visible. This does not certify every near-colour pixel as absent. Neck stubs appear plain with side outlines and under-jaw shadow; the precise neck geometry and palette remain noncompliant. The thin mouth and visible age cues are reasonable stylistically but cannot compensate for placement failures.

The front nose shadow also appears to run approximately through y594–603, crossing the required y600 limit: samples (288,599) = #c27b58, (288,602) = #d08a63, and (288,603) = #cd8960 remain darker than the skin below at (288,605) = #e9a779. This is a visual/colour-sample diagnosis, not an exact semantic nose mask; the softened boundary prevents claiming a precise clean nose endpoint above y600.

## Block-by-block audit

K = #24161f; W = #ffffff; G = #20c040; B = either brow grey (#3a3a40 / #6e6e78); R = #a04848. Each listed rectangle is a required 10×10 block. “Approx.” is the count /100 assigned to the requested colour class. “Exact” is the count /100 equal to the required literal RGB value. Exact compliance requires 100/100, as well as no forbidden pixels outside the region. All fixed-colour blocks fail exact compliance. Optional mouth corners are reported as lip occupancy, without requiring the corner block to be filled.

| Feature | x | y | Expected | Approx. /100 | Exact /100 | Centre RGB |
|---|---|---|---|---:|---:|---|
| front left eye | 248–257 | 552–561 | K | 86 | 0 | #2b0f1b |
| front left eye | 258–267 | 552–561 | K | 99 | 0 | #2f0f1e |
| front left eye | 268–277 | 552–561 | K | 81 | 0 | #2c101d |
| front left eye | 248–257 | 562–571 | W | 93 | 16 | #fffefe |
| front left eye | 258–267 | 562–571 | K | 81 | 0 | #331122 |
| front left eye | 268–277 | 562–571 | G | 97 | 0 | #2aab40 |
| front left eye | 248–257 | 572–581 | G | 100 | 0 | #32b149 |
| front left eye | 258–267 | 572–581 | G | 100 | 0 | #35b046 |
| front left eye | 268–277 | 572–581 | G | 93 | 0 | #30b748 |
| front left sclera | 238–247 | 562–571 | W | 90 | 10 | #fffefe |
| front left sclera | 238–247 | 572–581 | W | 94 | 20 | #fefdfe |
| front left brow | 248–257 | 532–541 | B | 60 | 0 | #6f5e56 |
| front left brow | 258–267 | 532–541 | B | 56 | 0 | #7f695b |
| front left brow | 268–277 | 532–541 | B | 48 | 0 | #826d5c |
| front right eye | 298–307 | 552–561 | K | 81 | 0 | #280f1b |
| front right eye | 308–317 | 552–561 | K | 99 | 0 | #2e0f1f |
| front right eye | 318–327 | 552–561 | K | 90 | 0 | #321122 |
| front right eye | 298–307 | 562–571 | W | 100 | 2 | #fefdfb |
| front right eye | 308–317 | 562–571 | K | 82 | 0 | #280f1c |
| front right eye | 318–327 | 562–571 | G | 91 | 0 | #22b63a |
| front right eye | 298–307 | 572–581 | G | 100 | 0 | #31b546 |
| front right eye | 308–317 | 572–581 | G | 100 | 0 | #2fb141 |
| front right eye | 318–327 | 572–581 | G | 100 | 0 | #2fb346 |
| front right sclera | 328–337 | 562–571 | W | 88 | 14 | #fdfdfc |
| front right sclera | 328–337 | 572–581 | W | 80 | 1 | #fdfbf7 |
| front right brow | 298–307 | 532–541 | B | 59 | 0 | #786457 |
| front right brow | 308–317 | 532–541 | B | 60 | 0 | #7f685e |
| front right brow | 318–327 | 532–541 | B | 60 | 0 | #7a645a |
| side eye | 798–807 | 552–561 | K | 84 | 0 | #2a0d1b |
| side eye | 808–817 | 552–561 | K | 98 | 0 | #31101f |
| side eye | 818–827 | 552–561 | K | 87 | 0 | #300e20 |
| side eye | 798–807 | 562–571 | W | 70 | 16 | #fefdfd |
| side eye | 808–817 | 562–571 | K | 72 | 0 | #2b0c1a |
| side eye | 818–827 | 562–571 | G | 80 | 0 | #26b240 |
| side eye | 798–807 | 572–581 | G | 100 | 0 | #2fb246 |
| side eye | 808–817 | 572–581 | G | 100 | 0 | #2bb341 |
| side eye | 818–827 | 572–581 | G | 80 | 0 | #28b841 |
| side sclera | 828–837 | 562–571 | W | 80 | 13 | #ffffff |
| side sclera | 828–837 | 572–581 | W | 80 | 0 | #fdfaf9 |
| side brow | 798–807 | 532–541 | B | 59 | 0 | #836e61 |
| side brow | 808–817 | 532–541 | B | 60 | 0 | #746258 |
| side brow | 818–827 | 532–541 | B | 59 | 0 | #756357 |
| front mouth envelope | 258–267 | 602–611 | optional lip corner | 0 | — | #efaf81 |
| front mouth envelope | 268–277 | 602–611 | R | 0 | 0 | #edae81 |
| front mouth envelope | 278–287 | 602–611 | R | 0 | 0 | #e9a578 |
| front mouth envelope | 288–297 | 602–611 | R | 0 | 0 | #e8a87a |
| front mouth envelope | 298–307 | 602–611 | R | 0 | 0 | #e8a87a |
| front mouth envelope | 308–317 | 602–611 | optional lip corner | 8 | — | #e3a27c |
| side mouth | 828–837 | 602–611 | R | 0 | 0 | #ebaa7f |
| side mouth | 838–847 | 602–611 | R | 1 | 0 | #3c0d26 |

Raw PNG SHA-256: `e27215a72d15e0088b5bcfb196e17e6665cc6d2cfb266f987abc0e0510e04d06`.

No second image call or corrective edit was made. This raw attempt is saved as requested, but is not accepted as a BRIEF8-compliant face.
