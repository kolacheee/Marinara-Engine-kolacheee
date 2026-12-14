# fg — Attempt 1 audit

**Result: fails the exact BRIEF8 landmark map.** Retained as the single requested raw attempt, not accepted as a compliant sprite. Exactly one built-in image-tool call was made; no retry, resizing, palette snapping, cleanup, compositing or pixel edits were performed.

Read `BRIEF8.md`, `BRIEF6-faces.md`, and `BRIEF7.md` in full. Edited `head-guide-key4.png`; attached `style-ref-r26.png` as style-only reference. Only fg was requested: completely bald man in his late twenties, lean face, firm chin, level brows, alert eyes, relaxed closed mouth with a slight one-sided smile. The user’s one-attempt limit overrides the briefs’ retry instructions. The exact prompt is in `PROMPTS-fg.md`, under “Attempt 1”.

## Raw file and measurement method

- Raw output: `out/fg.png`, 1536×1024 pixels.
- SHA-256: `a637c1d7c36f4d1993246fb2f8577a77a5f0ff908cd6727075fd7802468d8fef`. Byte-for-byte identical to the tool-created PNG.
- All coordinates below are inclusive, original image pixels, origin at the upper-left. No measurements use resized imagery. Each required block is 10×10 = 100 pixels.
- Exact RGB matching is the strict test. Because the output drifts heavily from the palette, a separate diagnostic assigns each raw pixel to its nearest allowed palette colour by squared RGB distance. This does **not** change the image and does **not** establish compliance. In particular, off-colour pupils can classify as grey, pink glints as light skin, and reddish skin edges as lips. Component bounds below are approximate feature segmentation, not claims that the output uses the required colours.
- Block tables report every required eye, outer-white and brow cell, its centre RGB, nearest-class distribution across all 100 pixels, and exact matching count. A single correct centre pixel does not pass a block.
- Legend: K=`#24161f` lid/pupil/outline; W=`#ffffff`; G=`#20c040`; 1=`#3a3a40`, 2=`#6e6e78` brow greys; L=`#ecc69f`, S=`#dfab7d`, s=`#a16353`, d=`#673333` skin; R=`#a04848` lip; M=`#ff00ff` background.

## Critical failures

1. **One-block pupil / top green rule fails in all three eyes.** In the required top-right green cells, nearest-green coverage is only 8/100 at x268–277 y562–571, 20/100 at x318–327 y562–571, and 0/100 at x818–827 y562–571. Their centre pixels are respectively `#253223`, `#363333`, and `#310f24`: dark rather than green. The left pupil region extends into the adjacent required green block; the right and side glint/pupil positions also drift. Thus none is the specified W–K–G top iris row with one 10×10 pupil.
2. **Brows are too long and off their rows.** Main nearest-grey components: front left x236–275 y534–544 (40×11), front right x304–338 y534–544 (35×11), side x794–829 y534–544 (36×11). Required: x248–277, x298–327, x798–827, all y532–541 (30×10). Left brow starts 12 px too far left; right brow ends 11 px too far right; side brow starts 4 px too far left and ends 2 px too far right. All start 2 px low and extend 3 px below the permitted row. fg’s brows should be level on the bars, not raised.
3. **Closed lips spill below the mouth bar.** Front main lip component is x265–311 y606–616: no lip-class pixels at y602–605, and 179/444 component pixels below y611. Its horizontal midpoint is x288, but it extends 5 px too low. Side main component is x823–840 y606–617: 5 px left of x828, misses x841–847, and extends 6 px below the allowed row. These are downward shifts of roughly 4–6 px, not a full 10 px row, but they still fail the strict y602–611 requirement. No second attempt was made.
4. **Side eye white is on the wrong side.** The visible nearest-white outer column is x794–804 y570–581, away from the nose, rather than x828–837 y562–581. Both required nose-side white blocks have 0/100 nearest-white pixels. The glint is around x806–816 y562–569, shifted into the intended pupil position.
5. **Bottom iris rows and front-eye identity are not exact.** Front-left bottom nearest-green coverage is 100,100,80 out of 100 per block; front-right is 40,100,100; side is 20,100,100. The side’s first bottom block is mostly white, and the front right eye is displaced right. Front eyes differ in width, glint colour and geometry.

## Block-by-block eyes, outer whites and brows

The expected iris pattern is KKK / WKG / GGG at rows y552, y562, y572; white columns occupy y562–581 only. “1 or 2” permits either specified brow grey. Every strict block fails: none contains 100/100 pixels of its required exact colour(s).

### Front Left

| Feature | x range | y range | Expected | Centre RGB (class) | Nearest classes across 100 pixels | Exact /100 |
|---|---|---|---|---|---|---:|
| eye | 248–257 | 552–561 | K | `#4b1b2b` (d) | K:32, S:30, d:28, 2:10 | 0 |
| eye | 258–267 | 552–561 | K | `#451a2b` (K) | K:51, S:30, d:18, 1:1 | 0 |
| eye | 268–277 | 552–561 | K | `#46172c` (K) | K:39, S:37, d:17, s:7 | 0 |
| eye | 248–257 | 562–571 | W | `#f9edf2` (W) | W:81, G:10, 2:4, S:3, L:2 | 1 |
| eye | 258–267 | 562–571 | K | `#40192f` (K) | K:59, 1:22, G:10, 2:6, d:3 | 0 |
| eye | 268–277 | 562–571 | G | `#253223` (K) | 1:37, K:35, S:11, s:9, G:8 | 0 |
| eye | 248–257 | 572–581 | G | `#37a944` (G) | G:100 | 0 |
| eye | 258–267 | 572–581 | G | `#34b040` (G) | G:100 | 0 |
| eye | 268–277 | 572–581 | G | `#2bb635` (G) | G:80, S:10, s:9, 2:1 | 0 |
| sclera | 238–247 | 562–571 | W | `#461230` (K) | K:56, W:24, d:15, 1:2, L:2, 2:1 | 0 |
| sclera | 238–247 | 572–581 | W | `#fffdff` (W) | W:80, L:10, G:10 | 7 |
| brow | 248–257 | 532–541 | 1 or 2 | `#555654` (1) | 2:42, 1:38, L:11, S:9 | 0 |
| brow | 258–267 | 532–541 | 1 or 2 | `#565554` (1) | 1:56, 2:20, S:13, L:7, d:4 | 0 |
| brow | 268–277 | 532–541 | 1 or 2 | `#5a605a` (2) | 2:42, S:28, 1:16, s:8, d:6 | 0 |

### Front Right

| Feature | x range | y range | Expected | Centre RGB (class) | Nearest classes across 100 pixels | Exact /100 |
|---|---|---|---|---|---|---:|
| eye | 298–307 | 552–561 | K | `#c47b51` (s) | S:67, K:22, d:6, s:5 | 0 |
| eye | 308–317 | 552–561 | K | `#411825` (K) | K:60, S:28, d:10, s:2 | 0 |
| eye | 318–327 | 552–561 | K | `#3d1928` (K) | K:60, S:20, s:10, d:10 | 0 |
| eye | 298–307 | 562–571 | W | `#d1884f` (S) | S:55, 2:13, K:12, L:6, s:5, 1:5, G:3, W:1 | 0 |
| eye | 308–317 | 562–571 | K | `#ecbfd1` (L) | L:44, 2:14, G:13, 1:12, K:7, W:5, d:4, S:1 | 0 |
| eye | 318–327 | 562–571 | G | `#363333` (1) | 1:79, G:20, K:1 | 0 |
| eye | 298–307 | 572–581 | G | `#cea155` (S) | S:60, G:40 | 0 |
| eye | 308–317 | 572–581 | G | `#31b139` (G) | G:100 | 0 |
| eye | 318–327 | 572–581 | G | `#27ad35` (G) | G:100 | 0 |
| sclera | 328–337 | 562–571 | W | `#3f142c` (K) | K:71, W:19, 1:9, L:1 | 0 |
| sclera | 328–337 | 572–581 | W | `#fafcf9` (W) | W:90, L:10 | 0 |
| brow | 298–307 | 532–541 | 1 or 2 | `#b1875e` (s) | S:60, 2:31, s:8, 1:1 | 0 |
| brow | 308–317 | 532–541 | 1 or 2 | `#5c5855` (2) | 2:72, S:20, d:8 | 0 |
| brow | 318–327 | 532–541 | 1 or 2 | `#5e5c59` (2) | 2:70, S:20, d:6, 1:4 | 0 |

### Side

| Feature | x range | y range | Expected | Centre RGB (class) | Nearest classes across 100 pixels | Exact /100 |
|---|---|---|---|---|---|---:|
| eye | 798–807 | 552–561 | K | `#3a1421` (K) | K:67, S:20, s:10, 1:2, 2:1 | 0 |
| eye | 808–817 | 552–561 | K | `#3a1327` (K) | K:61, S:20, s:7, 1:7, R:3, d:2 | 0 |
| eye | 818–827 | 552–561 | K | `#3a1227` (K) | K:70, S:20, R:7, d:3 | 0 |
| eye | 798–807 | 562–571 | W | `#3f1a2e` (K) | K:49, W:30, 2:11, 1:5, d:2, G:2, S:1 | 0 |
| eye | 808–817 | 562–571 | K | `#f9e7ee` (W) | W:67, G:10, 1:9, L:8, 2:5, S:1 | 0 |
| eye | 818–827 | 562–571 | G | `#310f24` (K) | K:90, 1:10 | 0 |
| eye | 798–807 | 572–581 | G | `#fffdff` (W) | W:70, G:20, 2:4, S:4, L:2 | 0 |
| eye | 808–817 | 572–581 | G | `#36af41` (G) | G:100 | 0 |
| eye | 818–827 | 572–581 | G | `#30ab3a` (G) | G:100 | 0 |
| sclera | 828–837 | 562–571 | W | `#eca76d` (S) | S:80, K:18, 1:1, G:1 | 0 |
| sclera | 828–837 | 572–581 | W | `#eba76a` (S) | S:80, G:19, 2:1 | 0 |
| brow | 798–807 | 532–541 | 1 or 2 | `#595854` (2) | 2:61, S:20, 1:16, d:3 | 0 |
| brow | 808–817 | 532–541 | 1 or 2 | `#595954` (2) | 1:44, 2:35, S:20, d:1 | 0 |
| brow | 818–827 | 532–541 | 1 or 2 | `#545550` (1) | 1:57, S:20, 2:13, d:10 | 0 |

## Mouth blocks

Front lips may be narrower than the four-block mark or extend one block at either end; therefore each front cell need not be fully lip-coloured. The mandatory constraints are y602–611, within x258–317, centred on x288, with the original olive covered. The table measures actual lip coverage without imposing a new full-width-mouth requirement. Side is required at x828–847 y602–611.

| View | x range | y range | Centre RGB (class) | Nearest R /100 | Exact #a04848 /100 |
|---|---|---|---|---:|---:|
| Front | 258–267 | 602–611 | `#f1a975` (S) | 11 | 0 |
| Front | 268–277 | 602–611 | `#c0473e` (R) | 58 | 0 |
| Front | 278–287 | 602–611 | `#b4433f` (R) | 60 | 0 |
| Front | 288–297 | 602–611 | `#bb4540` (R) | 60 | 0 |
| Front | 298–307 | 602–611 | `#b0423c` (R) | 60 | 0 |
| Front | 308–317 | 602–611 | `#e79a65` (S) | 16 | 0 |
| Side | 828–837 | 602–611 | `#b0453e` (R) | 60 | 0 |
| Side | 838–847 | 602–611 | `#3a1621` (K) | 18 | 0 |

Front lip-class horizontal row bounds: y606–607 x265–311; y608–609 x266–311; y610 x267–307; y611–612 x270–307; y613 x270–306; y614–615 x270–304; y616 x270–303. This documents the actual spill below the allowed row rather than inferring it from a centre sample.

The principal side lip component (165 pixels) is x823–840 y606–617. Some nearby outline/skin pixels also classify as R; the wider side-mouth ROI has 172 R-class pixels, of which 69 are below y611. Treat those extra pixels as classification ambiguity, not additional confirmed lip anatomy.

The nose visually ends above the lip bar, with the side profile’s projection near y572; the bar was not visibly turned into a nose. The front nose is very subtle and cannot be cleanly segmented from the similarly coloured skin. Exact nose geometry is therefore not independently certified.

## Colour, grid and mark removal

- The raw file has **32,962 unique RGB colours**. Only **32/1,572,864 pixels** exactly match any permitted palette entry. This is a severe palette and hard-pixel failure.
- Exact `#20c040` pixels: 0; exact `#ffffff` pixels: 21. The apparent green is approximate rather than the specified recolouring key.
- Only 11 pixels are exact `#ff00ff`. Background samples: (0, 0)=`#f310ef`, (100, 100)=`#fd03f9`, (1535, 1023)=`#f322ef`, (500, 500)=`#fc03fa`, (1000, 800)=`#fc04fa`. The background is visibly magenta but is neither exact nor flat.
- Every audited 10×10 cell has 62–100 distinct RGB values. Blocks are textured/softened and misaligned; they are not hard, uniform 10×10 image-pixel blocks.
- Exact #967800 olive count: 0. Every other original non-magenta guide colour also has count 0. Visually no yellow/olive guide marks remain. This passes removal of the literal guide colours, but does not excuse the output palette drift.
- Nearest-white pixels outside the **white-only** permitted rectangles: 221/546, combined bounds x236–816 y562–581. Nearest-green outside the **green-only** rectangles: 78/846, combined bounds x247–829 y570–581. These are union bounding boxes of separate deviations, not solid rectangles.
- “No grey outside brows” also fails under approximate classification: e.g. x260–275 y563–570 and x315–328 y562–569 are dark/grey eye areas. Main brow components themselves spill into y542–544.

## Sheet geometry, skull, jaw and neck

Canvas size and front / right-facing side / back order are retained. The character is bald, clean-shaven and unclothed, with no body, shoulders, props or ground. Back view has no facial features. Skull and face are outlined; the face tapers toward a firm chin. The closed mouth has a slight asymmetry, though the expression reads more like a simple smile than a precise relaxed one-sided smile.

Bounds use nearest-palette foreground versus magenta within each view’s region.

| View | Guide full silhouette x,y bounds | Raw full silhouette x,y bounds | Pixels outside guide | Pixels >10 px outside guide |
|---|---|---|---:|---:|
| front | [188, 462, 387, 721] | [188, 462, 388, 720] | 1000 | 0 |
| side | [678, 462, 877, 731] | [677, 462, 878, 729] | 881 | 0 |
| back | [1148, 462, 1347, 721] | [1148, 462, 1347, 720] | 1162 | 0 |

All measured foreground remains inside a 10 px Chebyshev expansion of the complete guide silhouette. This is only an outer-limit check; it does **not** pass the stricter unchanged skull/ears/neck rules.

- Skull top is still y462. Front top at y462 remains x258–317; side top changes from x728–807 to x731–805; back top changes from x1218–1277 to x1219–1277. Front upper silhouette at y532 narrows from x198–377 to x209–366, so the exact skull contour is not preserved.
- Front ear extent reaches x388 (guide x387) at y552: a 1 px excess. Front face is also wider lower down: y602 x209–366 versus guide x218–357. Side y602 is x688–856 versus guide x698–847. These are within the one-block overall allowance but fail the original no-wider-jaw rule.
- Front central chin skin at x268–307 remains base-class at y632 and y637, and becomes dark outline/shadow by y642. This is broadly consistent with the jaw transition near y642; no obvious long skin chin hangs below it. A precise chin-versus-neck-shadow boundary is ambiguous in the generated image and is not certified. Side under-jaw geometry also shifts: y652 foreground ends at x818, where the guide ends at x797.
- **Neck stub position/width fails.** Front upper stub at y652 is x247–327 versus guide x258–317, 81 px rather than 60. At y712 it is x247–327 versus x248–327, 1 px too wide/left. Side at y712 is x718–805 versus x718–807, 2 px too narrow. Back upper stub at y652 is x1208–1288 versus x1218–1277, 81 px rather than 60; lower stub at y712 is x1208–1288 versus x1208–1287.
- **Neck length fails.** Front and back end at y720 instead of y721; side ends at y729 instead of y731. Bottom edges look straight and have no continuous dark horizontal outline. Side outlines and a shadow band beneath the jaw are present.
- Neck shading uses several stair-step horizontal tonal bands around y662–697 rather than a very plain stub. There is no obvious isolated dot/dimple, but the banding reads as extra neck detail and exact four-tone skin compliance fails.
- Skull shading is calm in large-scale design with one light area and no white shine, veins or drawn forehead wrinkles; pixel-level surface noise remains. No obvious hollow-cheek blocks or large deep cheek patches are visible. Dark colours occur mainly at the outline, ears and under-jaw band. The exact #a16353-only cheek requirement fails as part of the global palette drift.
- Front silhouette is approximately centred, but the features are not symmetric about x288: brow horizontal midpoints are x255.5 and x321, whose average is x288.25 but whose widths differ, and green components are x247–275 versus x304–327. Identical eye size and internal glint/pupil positioning are not achieved.

## Conclusion

The result captures the broad bald fg character and three-view sheet, but **fails precision acceptance** for pupil/iris map, brow dimensions, mouth row, side sclera orientation, front-eye matching, exact palette, hard 10×10 grid, and neck preservation. It remains at `out/fg.png` unchanged because this run was explicitly limited to one image-tool attempt. No rejected copy or corrective second image was created.

Measurement data: `measurements-fg.json` and `measurements-fg-extra.json`; block measurement script: `measure-fg.py`. Nearest-colour diagnostics are analysis only, never palette-snapped output.
