# fb — Attempt 2 review

**Result: fails the exact BRIEF8 / user placement specification.** Exactly ONE built-in image-tool edit was made in this run. No retry, resize, palette snapping, cleanup, compositing or pixel correction was performed. `fb.png` is the raw tool PNG, byte-identical to the generated source. The tool received `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, and `feature-map-key4.png` as the third, placement-map attachment. The complete exact prompt is appended under “Attempt 2” in `PROMPTS-fb.md`.

## Principal findings

- **Raised brow is continuous this time, but all three brows are too long.** Using the grey-like classifier documented below, the left brow spans x238–277/y523–532, versus required x248–277/y522–531. At y527 it is one uninterrupted run x239–277, so the prior disconnected-brow failure is not repeated. However, it extends one block left and shifts one pixel down. The extra block x238–247/y522–531 contains 86/100 grey-like pixels; the three vacated blocks at y532–541 each still contain 10 grey-like pixels.
- Right brow spans x298–336/y533–542, versus x298–327/y532–541. Extra block x328–337/y532–541 contains 81/100 grey-like pixels. Side brow spans x788–827/y533–542, versus x798–827/y532–541; extra block x788–797/y532–541 contains 90/100 grey-like pixels. Both also shift one pixel down. No brow uses either exact required grey.
- **The two-block-pupil failure is not repeated at the block-centre/approximate-colour level.** All three eye squares read DDD / WDG / GGG at the block centres. Dark pupil occupancy in the required single middle block is 91/100 front left, 92/100 front right and 100/100 side. The top-right iris blocks contain 91/100, 95/100 and 93/100 green-like pixels respectively. The glints are now inside the prescribed eye squares. This is a placement improvement, not an exact pass: edge drift and wrong RGB values remain.
- **Side eye-white column is missing.** Both required white blocks x828–837/y562–571 and y572–581 are entirely skin-like (0/100 white-like pixels each). Instead, x798–807/y572–581 is pale green/whitish (centre #c6f6c6), including 7 white-like pixels where the whole block should be pure green. There are 24 green-like and 18 white-like pixels outside their permitted masks globally.
- **Front mouth is still one whole block too low.** Its main lip component is x268–307/y612–621, with 394 lip-like pixels below y611 and zero in y602–611. All four expected core mouth blocks at x268–307/y602–611 contain zero lip-like pixels. The optional corner x258–267/y602–611 contains 22 lip-like pixels, but that does not make the absent central mouth compliant.
- Side lips do occupy much of x828–847/y602–611 (99/100 and 90/100 lip-like pixels in those two blocks), but the main connected lip-like region extends to x818–846/y602–621. Of that component, 159 pixels lie below y611. The classifier may include adjacent mouth crease/shadow pixels, so the complete component is not asserted to be lips alone; the desired exact closed-mouth shape is not achieved.
- **Nose is not strictly above y600.** A front nose-shadow colour test within x278–297/y582–611 finds 190 pixels at x278–297/y592–601. It stays above the actual mouth but extends to y601, beyond the requested y599 limit.
- **Palette and hard block edges fail.** There are 33,100 RGB colours instead of the 11 permitted colours including background. No exact #20c040 green, #24161f outline/pupil, prescribed skin, brow grey, or lip colour occurs. Only 92 pixels match any allowed palette entry. The most common background colour is #fc03fa, not #ff00ff. Fine colour noise and softened/drifting boundaries prevent exact uniform 10×10 blocks. No measured feature block is an exact 100/100 pass.

## Character, silhouette and neck review

The sheet contains the same bald adult woman in front, right-facing profile and rear views. There is no hair, beard, stubble, clothing, body, shoulder, prop or extra face on the rear head. The raised brow and closed mouth communicate expression, but the mouth reads as a fairly regular smile rather than strongly wry. The age cues are modest; high cheekbones are suggested, not strongly articulated. Fine mouth-side lines are visible around x258–267 and x318–327/y602–621. There are no obvious large hollow-cheek patches, though the exact permitted #a16353 modelling colour is absent.

The front chin visibly narrows: at y632 the foreground is x247–327 versus guide x238–337. The jaw/shadow transition is around y642–651, with no obvious full-block dropped chin; exact jaw-line compliance is not certified because skin/outline/shadow boundaries are softened. Front features follow the intended layout in broad form, but pixel symmetry is not exact; the eye blocks have differing RGB values and occupancy. Brow asymmetry was intentional; this does not excuse the extra brow columns.

All three silhouettes remain within a 10-pixel expansion of the guide mask, but original skull and neck contours are not preserved exactly. Tops begin at y463 rather than y462. Front/back bottoms stop at y720 rather than y721; side stops at y727 rather than y731. At y702, front neck is x247–327 versus x248–327, side matches x718–807, and back is x1209–1288 versus x1208–1287. Ears stay approximately in place but contour pixels drift. These failures matter because neck shape and placement were required to remain exact, even though no large resizing occurred.

Necks have side outlines and under-jaw shading, lighter lower portions and no obvious separate bottom outline. They are not perfectly plain flat clusters: mottled shading and stepped shadow patches remain. Skull highlights are skin-coloured, without white shine, veins or drawn wrinkles, but contain more texture and tonal variation than the requested calm four-tone treatment. No intact yellow/olive region is visible; every original exact guide yellow/olive colour is absent (counts below).

## Measurement method and limits

Coordinates below are inclusive and refer to the unmodified 1536×1024 raw PNG. All expected feature blocks are checked over all 100 pixels. Exact equality is the strict rule; approximate classifications are diagnostic only. The diagnostic classifier is applied in this order: green if g>r+25 and g>b+15; white if min(RGB)>205 and channel range<65; dark if max(RGB)<85; grey if channel range<45 and 55<mean(RGB)<165; lip-like if 110<r<200, 35<g<110, 35<b<110 and |g−b|<28; otherwise skin/other. Brow occupancy uses channel range<45, 50<max(RGB)<165 and min(RGB)>40. Thus lip-like or grey-like counts can include nearby shadows; they are not semantic segmentation. Nose-shadow bounds use 125<r<200, 60<g<125 and 45<b<100 in the stated nose region. No image pixels were changed by analysis.

The following complete block audit and silhouette measurements were generated by `measure-fb-attempt2.py`; numeric data are in `measurements-fb-attempt2.json`. Prior attempt measurement files remain untouched.

## Exact block-by-block audit

D=#24161f, W=#ffffff, G=#20c040, L=#a04848, B=#3a3a40 or #6e6e78. All coordinates inclusive. Each row measures all 100 pixels of one expected 10×10 block. A pass requires 100 exact pixels and correct placement. Approximate colour counts diagnose placement only and do not establish palette compliance.

| Feature/block | Rectangle | Target | Exact /100 | Approx /100 | Observed classes (pixel counts) | Centre RGB |
|---|---|---|---:|---:|---|---|
| Left eye r1c1 | x248–257, y552–561 | D | 0 | 90 | D:90, L:4, s:6 | #210a15 |
| Left eye r1c2 | x258–267, y552–561 | D | 0 | 90 | D:90, L:1, s:9 | #331020 |
| Left eye r1c3 | x268–277, y552–561 | D | 0 | 83 | B:5, D:83, s:12 | #2c111b |
| Left eye r2c1 | x248–257, y562–571 | W | 22 | 81 | B:12, D:1, W:81, s:6 | #ffffff |
| Left eye r2c2 | x258–267, y562–571 | D | 0 | 91 | D:91, G:9 | #331020 |
| Left eye r2c3 | x268–277, y562–571 | G | 0 | 91 | D:8, G:91, s:1 | #2f8f2f |
| Left eye r3c1 | x248–257, y572–581 | G | 0 | 100 | G:100 | #41b043 |
| Left eye r3c2 | x258–267, y572–581 | G | 0 | 100 | G:100 | #47b141 |
| Left eye r3c3 | x268–277, y572–581 | G | 0 | 100 | G:100 | #40b344 |
| Left eye sclera | x238–247, y562–571 | W | 9 | 89 | B:5, W:89, s:6 | #fffefe |
| Left eye sclera | x238–247, y572–581 | W | 11 | 93 | G:6, W:93, s:1 | #fefdfa |
| Right eye r1c1 | x298–307, y552–561 | D | 0 | 90 | D:90, s:10 | #280d18 |
| Right eye r1c2 | x308–317, y552–561 | D | 0 | 90 | D:90, s:10 | #300f20 |
| Right eye r1c3 | x318–327, y552–561 | D | 0 | 90 | D:90, L:8, s:2 | #260d19 |
| Right eye r2c1 | x298–307, y562–571 | W | 0 | 81 | B:15, D:1, W:81, s:3 | #fdfbf9 |
| Right eye r2c2 | x308–317, y562–571 | D | 0 | 92 | D:92, G:8 | #270e1a |
| Right eye r2c3 | x318–327, y562–571 | G | 0 | 95 | B:1, D:4, G:95 | #29a831 |
| Right eye r3c1 | x298–307, y572–581 | G | 0 | 100 | G:100 | #47b043 |
| Right eye r3c2 | x308–317, y572–581 | G | 0 | 100 | G:100 | #44b041 |
| Right eye r3c3 | x318–327, y572–581 | G | 0 | 100 | G:100 | #38ae40 |
| Right eye sclera | x328–337, y562–571 | W | 10 | 81 | B:18, L:1, W:81 | #fefbfa |
| Right eye sclera | x328–337, y572–581 | W | 6 | 90 | W:90, s:10 | #fefafa |
| Side eye r1c1 | x798–807, y552–561 | D | 0 | 90 | D:90, s:10 | #240c17 |
| Side eye r1c2 | x808–817, y552–561 | D | 0 | 90 | D:90, s:10 | #2f0d1e |
| Side eye r1c3 | x818–827, y552–561 | D | 0 | 90 | D:90, s:10 | #2a101b |
| Side eye r2c1 | x798–807, y562–571 | W | 31 | 89 | B:10, W:89, s:1 | #fefefe |
| Side eye r2c2 | x808–817, y562–571 | D | 0 | 100 | D:100 | #330e21 |
| Side eye r2c3 | x818–827, y562–571 | G | 0 | 93 | D:7, G:93 | #3c9833 |
| Side eye r3c1 | x798–807, y572–581 | G | 0 | 84 | G:84, W:7, s:9 | #c6f6c6 |
| Side eye r3c2 | x808–817, y572–581 | G | 0 | 100 | G:100 | #3cad42 |
| Side eye r3c3 | x818–827, y572–581 | G | 0 | 100 | G:100 | #3fb043 |
| Side eye sclera | x828–837, y562–571 | W | 0 | 0 | s:100 | #e4a271 |
| Side eye sclera | x828–837, y572–581 | W | 0 | 0 | s:100 | #e39f6e |
| Raised left brow | x248–257, y522–531 | B | 0 | 90 | B:90, s:10 | #5e5e5e |
| Raised left brow | x258–267, y522–531 | B | 0 | 90 | B:90, s:10 | #605f5e |
| Raised left brow | x268–277, y522–531 | B | 0 | 90 | B:90, s:10 | #626462 |
| Right brow | x298–307, y532–541 | B | 0 | 90 | B:90, s:10 | #61605c |
| Right brow | x308–317, y532–541 | B | 0 | 90 | B:90, s:10 | #5f5e5b |
| Right brow | x318–327, y532–541 | B | 0 | 90 | B:90, s:10 | #61605d |
| Side brow | x798–807, y532–541 | B | 0 | 90 | B:90, s:10 | #63605b |
| Side brow | x808–817, y532–541 | B | 0 | 90 | B:90, s:10 | #615f5a |
| Side brow | x818–827, y532–541 | B | 0 | 90 | B:90, s:10 | #62605b |
| Front mouth core | x268–277, y602–611 | L | 0 | 0 | s:100 | #e4a26e |
| Front mouth core | x278–287, y602–611 | L | 0 | 0 | s:100 | #e09a68 |
| Front mouth core | x288–297, y602–611 | L | 0 | 0 | s:100 | #e39e6b |
| Front mouth core | x298–307, y602–611 | L | 0 | 0 | s:100 | #e3a16c |
| Side mouth | x828–837, y602–611 | L | 0 | 99 | L:99, s:1 | #c4514a |
| Side mouth | x838–847, y602–611 | L | 0 | 90 | L:90, s:10 | #ba5048 |

### Vacated brow bar and optional mouth extensions

- Vacated raised-brow bar x248–257/y532–541: 10/100 grey-like pixels; this should have been skin.
- Vacated raised-brow bar x258–267/y532–541: 10/100 grey-like pixels; this should have been skin.
- Vacated raised-brow bar x268–277/y532–541: 10/100 grey-like pixels; this should have been skin.
- Optional mouth extension x258–267/y602–611: 22/100 lip-like pixels. These extension columns are allowed, so their use is not itself a failure.
- Optional mouth extension x308–317/y602–611: 0/100 lip-like pixels. These extension columns are allowed, so their use is not itself a failure.
- Front lip-like pixels: bounds [268, 612, 307, 621]; 0 within y602–611; 394 below y611.
- Side lip-like pixels: bounds [818, 602, 846, 621]; 188 within y602–611; 159 below y611.
- G: 1187 approximate-colour pixels in the image, 24 outside all allowed G blocks.
- W: 622 approximate-colour pixels in the image, 18 outside all allowed W blocks.

## Palette and raw-file evidence

- Dimensions: 1536×1024, matching the requested canvas.
- Unique RGB colours: **33,100**, versus 11 allowed including background.
- Exact approved-palette pixels: 92/1,572,864.
- Most common colour: #fc03fa, 736,554 pixels. Required background: #ff00ff.
- Raw PNG SHA-256: 38c6f5eb3a032fbbe2871f5a64aeb3110f7f913b82273a3a097a4a3b7a0fa007.

| Required colour | Exact pixels anywhere |
|---|---:|
| #ecc69f | 0 |
| #dfab7d | 0 |
| #a16353 | 0 |
| #673333 | 0 |
| #3a3a40 | 0 |
| #6e6e78 | 0 |
| #20c040 | 0 |
| #ffffff | 89 |
| #24161f | 0 |
| #a04848 | 0 |
| #ff00ff | 3 |

Exact original yellow/olive guide colours remaining: #5f4b00: 0, #6e5a00: 0, #967800: 0, #c8aa00: 0, #e1c300: 0, #fadc00: 0, #fff03c: 0. No intact olive landmark or yellow head area is visually apparent; exact removal of those source colours succeeds. This does not certify the rest of the palette.

## Silhouette and neck measurements

Output foreground excludes near-magenta pixels (r>200, b>200, g<80). Guide foreground is its exact non-magenta mask. These are measurements only; no mask was applied to the saved image. Output bounds include blended edge pixels. Outside 10 px checks the guide silhouette expanded by a 10-pixel square neighbourhood, including its neck, and does not establish exact skull/neck preservation.

| View | Guide bounds [x1,y1,x2,y2] | Output bounds | Extra / missing silhouette pixels | Outside 10 px |
|---|---|---|---|---:|
| front | [188, 462, 387, 721] | [188, 463, 387, 720] | 137 / 692 | 0 |
| side | [678, 462, 877, 731] | [678, 463, 877, 727] | 142 / 541 | 0 |
| back | [1148, 462, 1347, 721] | [1149, 463, 1347, 720] | 221 / 493 | 0 |

Selected horizontal runs expose local drift (inclusive x intervals):

| View | y | Guide x runs | Output x runs |
|---|---:|---|---|
| front | 464 | [[258, 317]] | [[257, 317]] |
| front | 552 | [[188, 387]] | [[188, 387]] |
| front | 602 | [[218, 357]] | [[218, 356]] |
| front | 632 | [[238, 337]] | [[247, 327]] |
| front | 642 | [[258, 317]] | [[248, 248], [257, 318], [320, 322]] |
| front | 652 | [[258, 317]] | [[257, 317]] |
| front | 672 | [[248, 327]] | [[247, 327]] |
| front | 702 | [[248, 327]] | [[247, 327]] |
| front | 720 | [[248, 327]] | [[247, 327]] |
| front | 721 | [[248, 327]] | none |
| front | 724 | none | none |
| front | 731 | none | none |
| side | 464 | [[728, 807]] | [[728, 807]] |
| side | 552 | [[678, 857]] | [[678, 857]] |
| side | 602 | [[698, 847]] | [[698, 847]] |
| side | 632 | [[728, 827]] | [[728, 828]] |
| side | 642 | [[728, 817]] | [[728, 818]] |
| side | 652 | [[728, 797]] | [[728, 797]] |
| side | 672 | [[718, 807]] | [[718, 807]] |
| side | 702 | [[718, 807]] | [[718, 807]] |
| side | 720 | [[718, 807]] | [[718, 807]] |
| side | 721 | [[718, 807]] | [[718, 807]] |
| side | 724 | [[718, 807]] | [[718, 807]] |
| side | 731 | [[718, 807]] | none |
| back | 464 | [[1218, 1277]] | [[1218, 1278]] |
| back | 552 | [[1148, 1347]] | [[1150, 1342], [1346, 1346]] |
| back | 602 | [[1178, 1317]] | [[1170, 1170], [1179, 1317], [1326, 1326]] |
| back | 632 | [[1208, 1287]] | [[1209, 1288]] |
| back | 642 | [[1218, 1277]] | [[1218, 1280]] |
| back | 652 | [[1218, 1277]] | [[1218, 1279]] |
| back | 672 | [[1208, 1287]] | [[1209, 1288]] |
| back | 702 | [[1208, 1287]] | [[1209, 1288]] |
| back | 720 | [[1208, 1287]] | [[1209, 1288]] |
| back | 721 | [[1208, 1287]] | none |
| back | 724 | none | none |
| back | 731 | none | none |
