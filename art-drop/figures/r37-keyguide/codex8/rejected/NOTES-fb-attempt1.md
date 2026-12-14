# fb — Attempt 1 audit

Exactly **one** built-in image-tool edit was made, using `head-guide-key4.png` as the edit target and `style-ref-r26.png` as the style-only reference. BRIEF8.md, BRIEF6-faces.md and the face rules of BRIEF7.md were read in full. BRIEF8 and the user's precise block map took precedence. The exact submitted prompt is in `PROMPTS-fb.md`, under `Attempt 1`.

**Result: fails the strict brief.** The raw result is retained as `fb.png`; no retry, resizing, palette snapping, retouching or cleanup was performed. It has the three bald views and an approximate fb expression, but landmark placement, single-block pupils, brow widths, mouth rows and fixed palette are incorrect.

## Measurement method

Coordinates are inclusive, zero-based pixels of the raw 1536×1024 image. The tables measure every pixel of each requested 10×10 block. `Exact` counts pixels equal to the required RGB value (either approved grey for brows). `Approx` counts a broad colour class solely to diagnose geometry; it is **not** a palette pass. The raw PNG was read, never rewritten, by `measure-fb.py`. Full numeric results are in `measurements-fb.json`.

Approximate classes: G = g>r+25 and g>b+15; W = all channels>205 and channel spread<65; D = all channels<85; B = channel spread<45 and 55<mean<165; L = 110<r<200, 35<g,b<110 and |g−b|<28; s = other pixels, mostly skin. The tests run in that order. Brow coverage uses channel spread<45, 50<maximum<165 and minimum>40. These broad classes include blended boundary pixels and can occasionally flag skin/highlights; they do not prove exact colour identity. Measured component footprints are not solid rectangles. Lip bounds/counts use the largest 4-connected lip-like component in each mouth region. Visual/semantic judgments are separated from pixel counts below.

## Main failures

- **Pupils remain about two blocks wide.** At y567, the dark front-left pupil region is x246–264 (19 px), front-right x303–321 (19 px), and side x802–820 (19 px). Required pupils are x258–267, x308–317, x808–817, respectively, all at y562–571. The top-left glint cells were mostly rendered dark; none is a complete white block. The top-right cells contain some green, but this does not repair the oversized pupils or missing glints.
- **Eye placement and sizes differ.** Green footprints: left x246–275/y561–582, right x303–334/y561–582, side x801–831/y560–582. Required eye squares are x248–277, x298–327, x798–827 at y552–581. At y557, lid-like dark spans are x236–274, x303–339 and x791–831, displaced and wider than the 30-pixel bars. Front eyes differ in horizontal placement and outer-white width.
- **Glints and sclera fail.** Main white regions: front-left x236–245/y561–582, front-right x335–339/y561–581, side x791–800/y561–581. The glints are not separate correct 10×10 white cells at x248–257, x298–307 or x798–807/y562–571. Side white is left of its iris, away from the right-facing nose. The required noseward x828–837 column has zero W-class pixels in both intended blocks. The right front sclera is only roughly five pixels wide.
- **Brows are too long, shifted, and in forbidden rows.** At y529 the raised left grey segment is x236–264 (29 px, shifted left), with extra lower segments x227–234 and x266–274 at y539. It is not the required single x248–277/y522–531 bar. At y539 the right brow is x303–347 (45 px; required x298–327), and the side brow x791–831 (41 px; required x798–827). Grey extends to y544 instead of stopping at y541; the raised segment extends to y533 instead of ending at y531. The vacated left brow bar is not all skin.
- **Closed lips sit too low.** Front lip component x264–311/y606–616; side x821–841/y606–616. Required front lips must stay at y602–611 within x258–317, centred on x288; required side mouth is x828–847/y602–611. Both start about four rows too late and continue five rows below the bar. Front component centre x287.5 is close to the intended centre. Side lips extend seven pixels left of the permitted bar and do not reach its right edge. The open-mouth exception does not apply to fb's closed mouth.
- **Nose stays above the mouth, but is off-grid.** The visible front nose shadow is approximately x281–297/y594–599, with blended boundary pixels around y600. (288,597) is RGB (195,113,77), while (288,602) is skin-like RGB (228,161,110). The nose does not replace the mouth bar; its top rows remain skin because the lips are too low. The nose core is above y600, but strict unblended grid compliance cannot be claimed.
- **Front chin/jaw is not locked to the guide's y642 boundary.** Base-colour chin at (288,642) is RGB (231,163,114); a chin-shadow region continues through y652, with a dark underside around y653–663. This reads as a chin reaching roughly one block into the neck region. At y642 the output has foreground runs x240–245 and x248–335, whereas the guide has narrowed to x258–317. Some shadow could be interpreted as the permitted under-jaw neck band, but the boundary is not cleanly preserved. At y632 the front outline is x230–342 versus guide x238–337: wider, not clearly narrower as fb requires.
- **Fixed palette and hard grid fail.** The image has 33,291 RGB colours. No exact #20c040 green, approved brow grey, skin tone or lip colour occurs. Near-magenta replaces #ff00ff throughout the background. Blended edges, texture and irregular feature sizes prevent exact 10×10 block compliance.

## Remaining design and silhouette checks

- Canvas dimensions and view order are correct. The profile faces right; the back has no face. All three are visibly bald, with no beard, stubble, hat, body, shoulders, clothes, props or ground. They remain in the intended regions. No intact yellow or olive landmark is visible.
- A raised left brow, closed mouth and cheek/mouth lines broadly convey fb. Age about forty and the wry expression are subjective; the mouth reads closer to a generic closed smile. Jaw drift weakens the clearly narrower-chin requirement. The front is not symmetric enough in the eyes; the raised-brow exception cannot excuse eye differences.
- Skin has calm highlight masses, no white scalp spot, veins or drawn skull wrinkles. The white-like global threshold does flag a few light/blended pixels outside the eyes; it is deliberately broader than exact white. There are no obvious black hollow-cheek blocks, but the warm cheek clusters do not use exact #a16353 and are somewhat patchy.
- Exact skull and ear contours drift despite fitting within the measured one-block outer tolerance. At y602 the front is x209–366 versus guide x218–357. Ears remain small; the front/back overall ear-extreme width is within the guide, while the side contour extends one pixel left of the guide. Such small drift still fails exact preservation.
- Neck stubs retain lighter lower areas and dark sides, without shoulders, but their upper footprints widen too early. At y652 front x248–324 versus guide x258–317; side x728–820 versus guide x728–797; back x1213–1282 versus guide x1218–1277. Side lower neck is x720–807 versus x718–807, and ends at y723 rather than y731. Front/back lower edges are slightly shortened/blended. There is no deliberate continuous dark bottom border.
- The front under-chin area has a central dark droplet-like patch near x271–305/y654–663, a questionable extra crease/detail against the plain-neck rule. Because the image blends the jaw and neck, this is a visual weakness rather than an unambiguous semantic segmentation claim.
- The raw file is retained as requested, not accepted as a compliant sprite. No second image-tool call was made.


## Exact block-by-block audit

D=#24161f, W=#ffffff, G=#20c040, L=#a04848, B=#3a3a40 or #6e6e78. All coordinates inclusive. Each row measures all 100 pixels of one expected 10×10 block. A pass requires 100 exact pixels and correct placement. Approximate colour counts diagnose placement only and do not establish palette compliance.

| Feature/block | Rectangle | Target | Exact /100 | Approx /100 | Observed classes (pixel counts) | Centre RGB |
|---|---|---|---:|---:|---|---|
| Left eye r1c1 | x248–257, y552–561 | D | 0 | 90 | D:90, s:10 | #1e0d16 |
| Left eye r1c2 | x258–267, y552–561 | D | 0 | 87 | D:87, G:3, s:10 | #250f1a |
| Left eye r1c3 | x268–277, y552–561 | D | 0 | 56 | B:1, D:56, G:7, L:5, s:31 | #221219 |
| Left eye r2c1 | x248–257, y562–571 | W | 0 | 0 | D:90, G:10 | #2a0f1f |
| Left eye r2c2 | x258–267, y562–571 | D | 0 | 63 | D:63, G:37 | #240519 |
| Left eye r2c3 | x268–277, y562–571 | G | 0 | 79 | G:79, s:21 | #2aae34 |
| Left eye r3c1 | x248–257, y572–581 | G | 0 | 100 | G:100 | #2aa43b |
| Left eye r3c2 | x258–267, y572–581 | G | 0 | 100 | G:100 | #2ea739 |
| Left eye r3c3 | x268–277, y572–581 | G | 0 | 80 | G:80, s:20 | #2ea93a |
| Left eye sclera | x238–247, y562–571 | W | 9 | 78 | D:18, G:2, W:78, s:2 | #fefbfb |
| Left eye sclera | x238–247, y572–581 | W | 9 | 80 | G:20, W:80 | #fdfcfa |
| Right eye r1c1 | x298–307, y552–561 | D | 1 | 45 | D:45, L:6, s:49 | #1b0b10 |
| Right eye r1c2 | x308–317, y552–561 | D | 0 | 90 | D:90, s:10 | #28131d |
| Right eye r1c3 | x318–327, y552–561 | D | 0 | 84 | D:84, G:6, s:10 | #200d17 |
| Right eye r2c1 | x298–307, y562–571 | W | 0 | 0 | D:45, G:5, s:50 | #391a23 |
| Right eye r2c2 | x308–317, y562–571 | D | 0 | 90 | D:90, G:10 | #290b1f |
| Right eye r2c3 | x318–327, y562–571 | G | 0 | 69 | D:31, G:69 | #33a134 |
| Right eye r3c1 | x298–307, y572–581 | G | 0 | 50 | G:50, s:50 | #388b35 |
| Right eye r3c2 | x308–317, y572–581 | G | 0 | 100 | G:100 | #29a036 |
| Right eye r3c3 | x318–327, y572–581 | G | 0 | 100 | G:100 | #31a23a |
| Right eye sclera | x328–337, y562–571 | W | 0 | 30 | G:70, W:30 | #1b9526 |
| Right eye sclera | x328–337, y572–581 | W | 0 | 30 | G:70, W:30 | #22902e |
| Side eye r1c1 | x798–807, y552–561 | D | 0 | 87 | D:87, W:3, s:10 | #2a121d |
| Side eye r1c2 | x808–817, y552–561 | D | 0 | 90 | D:90, s:10 | #2b141e |
| Side eye r1c3 | x818–827, y552–561 | D | 0 | 83 | D:83, G:7, s:10 | #1e0f16 |
| Side eye r2c1 | x798–807, y562–571 | W | 3 | 30 | B:9, D:54, G:7, W:30 | #39142b |
| Side eye r2c2 | x808–817, y562–571 | D | 0 | 90 | D:90, G:10 | #260f19 |
| Side eye r2c3 | x818–827, y562–571 | G | 0 | 78 | D:22, G:78 | #2da339 |
| Side eye r3c1 | x798–807, y572–581 | G | 0 | 70 | G:70, W:30 | #2da036 |
| Side eye r3c2 | x808–817, y572–581 | G | 0 | 100 | G:100 | #30a139 |
| Side eye r3c3 | x818–827, y572–581 | G | 0 | 100 | G:100 | #2ea639 |
| Side eye sclera | x828–837, y562–571 | W | 0 | 0 | G:40, s:60 | #f3a47a |
| Side eye sclera | x828–837, y572–581 | W | 0 | 0 | G:40, s:60 | #f1a275 |
| Raised left brow | x248–257, y522–531 | B | 0 | 80 | B:80, s:20 | #5e5954 |
| Raised left brow | x258–267, y522–531 | B | 0 | 57 | B:55, D:2, s:43 | #5d5c57 |
| Raised left brow | x268–277, y522–531 | B | 0 | 0 | s:100 | #e8a874 |
| Right brow | x298–307, y532–541 | B | 0 | 30 | B:25, D:5, s:70 | #565955 |
| Right brow | x308–317, y532–541 | B | 0 | 60 | B:60, s:40 | #5f5e5a |
| Right brow | x318–327, y532–541 | B | 0 | 60 | B:54, D:6, s:40 | #5a5c58 |
| Side brow | x798–807, y532–541 | B | 0 | 60 | B:50, D:10, s:40 | #565855 |
| Side brow | x808–817, y532–541 | B | 0 | 60 | B:59, D:1, s:40 | #5c5f58 |
| Side brow | x818–827, y532–541 | B | 0 | 60 | B:50, D:10, s:40 | #5b5b57 |
| Front mouth core | x268–277, y602–611 | L | 0 | 57 | L:57, s:43 | #bb443a |
| Front mouth core | x278–287, y602–611 | L | 0 | 60 | L:60, s:40 | #a63c35 |
| Front mouth core | x288–297, y602–611 | L | 0 | 60 | L:60, s:40 | #aa3f36 |
| Front mouth core | x298–307, y602–611 | L | 0 | 59 | L:59, s:41 | #a93c33 |
| Side mouth | x828–837, y602–611 | L | 0 | 60 | L:60, s:40 | #b2423c |
| Side mouth | x838–847, y602–611 | L | 0 | 24 | D:41, L:24, s:35 | #1b050e |

### Vacated brow bar and optional mouth extensions

- Vacated raised-brow bar x248–257/y532–541: 20/100 grey-like pixels; this should have been skin.
- Vacated raised-brow bar x258–267/y532–541: 32/100 grey-like pixels; this should have been skin.
- Vacated raised-brow bar x268–277/y532–541: 56/100 grey-like pixels; this should have been skin.
- Optional mouth extension x258–267/y602–611: 13/100 lip-like pixels. These extension columns are allowed, so their use is not itself a failure.
- Optional mouth extension x308–317/y602–611: 16/100 lip-like pixels. These extension columns are allowed, so their use is not itself a failure.
- Front lip-like pixels: bounds [264, 606, 311, 616]; 265 within y602–611; 181 below y611.
- Side lip-like pixels: bounds [821, 606, 841, 616]; 121 within y602–611; 84 below y611.
- G: 1453 approximate-colour pixels in the image, 427 outside all allowed G blocks.
- W: 524 approximate-colour pixels in the image, 276 outside all allowed W blocks.

## Palette and raw-file evidence

- Dimensions: 1536×1024, matching the requested canvas.
- Unique RGB colours: **33,291**, versus 11 allowed including background.
- Exact approved-palette pixels: 37/1,572,864.
- Most common colour: #fc04fa, 754,963 pixels. Required background: #ff00ff.
- Raw PNG SHA-256: 929f32a1bfee2cc14526ee5c659558d220bba47397b540cf89b54a644d179e53.

| Required colour | Exact pixels anywhere |
|---|---:|
| #ecc69f | 0 |
| #dfab7d | 0 |
| #a16353 | 0 |
| #673333 | 0 |
| #3a3a40 | 0 |
| #6e6e78 | 0 |
| #20c040 | 0 |
| #ffffff | 36 |
| #24161f | 1 |
| #a04848 | 0 |
| #ff00ff | 0 |

Exact original yellow/olive guide colours remaining: #5f4b00: 0, #6e5a00: 0, #967800: 0, #c8aa00: 0, #e1c300: 0, #fadc00: 0, #fff03c: 0. No intact olive landmark or yellow head area is visually apparent; exact removal of those source colours succeeds. This does not certify the rest of the palette.

## Silhouette and neck measurements

Output foreground excludes near-magenta pixels (r>200, b>200, g<80). Guide foreground is its exact non-magenta mask. These are measurements only; no mask was applied to the saved image. Output bounds include blended edge pixels. Outside 10 px checks the guide silhouette expanded by a 10-pixel square neighbourhood, including its neck, and does not establish exact skull/neck preservation.

| View | Guide bounds [x1,y1,x2,y2] | Output bounds | Extra / missing silhouette pixels | Outside 10 px |
|---|---|---|---|---:|
| front | [188, 462, 387, 721] | [189, 463, 386, 721] | 1039 / 800 | 0 |
| side | [678, 462, 877, 731] | [677, 463, 876, 723] | 795 / 1237 | 0 |
| back | [1148, 462, 1347, 721] | [1149, 463, 1346, 720] | 873 / 697 | 0 |

Selected horizontal runs expose local drift (inclusive x intervals):

| View | y | Guide x runs | Output x runs |
|---|---:|---|---|
| front | 464 | [[258, 317]] | [[252, 322]] |
| front | 552 | [[188, 387]] | [[189, 386]] |
| front | 602 | [[218, 357]] | [[209, 366]] |
| front | 632 | [[238, 337]] | [[230, 342]] |
| front | 642 | [[258, 317]] | [[240, 245], [248, 335]] |
| front | 652 | [[258, 317]] | [[248, 324]] |
| front | 672 | [[248, 327]] | [[248, 327]] |
| front | 702 | [[248, 327]] | [[248, 327]] |
| front | 720 | [[248, 327]] | [[248, 327]] |
| front | 721 | [[248, 327]] | [[259, 260]] |
| front | 724 | none | none |
| front | 731 | none | none |
| side | 464 | [[728, 807]] | [[728, 808]] |
| side | 552 | [[678, 857]] | [[677, 856]] |
| side | 602 | [[698, 847]] | [[688, 856]] |
| side | 632 | [[728, 827]] | [[719, 834]] |
| side | 642 | [[728, 817]] | [[728, 824]] |
| side | 652 | [[728, 797]] | [[728, 820]] |
| side | 672 | [[718, 807]] | [[720, 807]] |
| side | 702 | [[718, 807]] | [[720, 807]] |
| side | 720 | [[718, 807]] | [[720, 807]] |
| side | 721 | [[718, 807]] | [[720, 807]] |
| side | 724 | [[718, 807]] | none |
| side | 731 | [[718, 807]] | none |
| back | 464 | [[1218, 1277]] | [[1213, 1283]] |
| back | 552 | [[1148, 1347]] | [[1149, 1346]] |
| back | 602 | [[1178, 1317]] | [[1170, 1327]] |
| back | 632 | [[1208, 1287]] | [[1199, 1296]] |
| back | 642 | [[1218, 1277]] | [[1208, 1286]] |
| back | 652 | [[1218, 1277]] | [[1213, 1282]] |
| back | 672 | [[1208, 1287]] | [[1208, 1287]] |
| back | 702 | [[1208, 1287]] | [[1208, 1287]] |
| back | 720 | [[1208, 1287]] | [[1208, 1287]] |
| back | 721 | [[1208, 1287]] | none |
| back | 724 | none | none |
| back | 731 | none | none |
