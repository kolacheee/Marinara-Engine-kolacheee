# hp — dwarf braids, Attempt 1

## Result and provenance

**Does not pass the briefs' strict acceptance rules.** Saved the single built-in image-tool result unchanged as `out/hp.png`. No second attempt, resizing, palette snapping, compositing, cleanup or repair was performed. The user's one-attempt limit overrides the briefs' retry instructions; the requested `out/` destination overrides BRIEF9's `codex9/` destination. Only hp was attempted.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full including its hair section. The image inputs were, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only). The exact submitted prompt is in `PROMPTS-hp.md`, under Attempt 1.

Raw image: 1536 × 1024, RGB PNG. SHA-256: `0d112815c7cc766a36cafab8a28a524121d3dd518ea8b696bf777512f30ad2c3`.

Coordinates below are inclusive, with the origin at the upper left. Exact preservation checks compare RGB pixels directly with the original guide. Approximate visible-content bounds use colour thresholds and are explicitly not a recovered layer mask; dark dummy outlines can enter those bounds. Analysis did not modify the image.

## BRIEF9 design and layout

- **Design largely reads correctly:** thick grey hair sweeps back from the forehead, and several heavy lobed braids carry blue rings. The back shows three substantial braids, approximately centred at x=1155, 1245 and 1340, descending to y≈777. The front shows two side-visible rear braids; the side shows overlapping braids behind the right-facing head. Exact braid correspondence between views is less clear because they overlap.
- **Only the requested type of layer is depicted:** no added body, clothing, beard, horns or other race ornament. No coloured eyes from the placement map were copied. The olive guide marks remain recognizable as bars/squares, although their pixels were repainted.
- **Views and canvas:** front, right-facing side, back in the original order; canvas size is correct. The dummy geometry is approximately retained but not pixel-identical (see below).
- **Column containment passes visually:** conservative non-background/hair-like bounds are front x=131–437, y=389–767; side x=581–874, y=389–777; back x=1093–1404, y=389–777. These lie within front x=60–515, side x=545–1000 and back x=1020–1475. No perceptibly non-magenta pixels occur in x=0–59, 516–544, 1001–1019 or 1476–1535. The cuts at x=528 and x=1008 are clear. This is a geometric pass, not an exact background-colour pass.
- **Length passes:** no perceptibly non-magenta pixels at y≥960. The braids finish in outlined tapered tips near y=767–777, not a straight horizontal cutoff.
- **Coverage mostly passes visually:** the back skull rectangle x=1148–1347, y=462–641 contains no visible yellow/olive pixels or magenta holes inside the source silhouette. Hair covers the rear neck and continues into complete braids. The apparent gaps between separate tips are normal braid separation, rather than shoulder cut-outs. No obvious yellow holes show through the crown.

## BRIEF8 landmark preservation — FAIL

All source landmark pixels are #967800 (RGB 150,120,0). **0 of 4,200 landmark pixels are unchanged.** Shapes remain approximately in position, but that does not satisfy the requirement to leave them untouched.

| Landmark | Required rectangle | Exact unchanged pixels | Example output RGB at coordinate |
|---|---|---:|---|
| Front left brow | x=248–277, y=532–541 | 0 / 300 | (253,536): (132,102,0) |
| Front right brow | x=298–327, y=532–541 | 0 / 300 | (303,536): (134,101,1) |
| Front left eye square | x=248–277, y=552–581 | 0 / 900 | (253,566): (141,107,1) |
| Front right eye square | x=298–327, y=552–581 | 0 / 900 | (303,566): (148,114,0) |
| Front mouth | x=268–307, y=602–611 | 0 / 400 | (283,606): (144,112,0) |
| Side brow | x=798–827, y=532–541 | 0 / 300 | (803,536): (133,101,0) |
| Side eye square | x=798–827, y=552–581 | 0 / 900 | (813,566): (139,107,2) |
| Side mouth | x=828–847, y=602–611 | 0 / 200 | (833,606): (137,103,1) |

## Forehead clearance, symmetry and skull contact

- **Forehead clearance visually passes:** front hair over x=238–337 ends around y=490, comfortably above the forbidden y≥521. Side hair over x=789–847 ends around y=500; most of that front edge ends higher. No grey/blue/dark-purple hair-like pixels were detected in those forehead/eye corridors from y=521 through y=581. The remaining yellow forehead is nevertheless re-rendered: 0/2,000 pixels in front x=238–337, y=512–531 match the source.
- **Side contact looks continuous at ordinary scale, but exact fit fails.** The hair mass touches the visible head, with no obvious detached crown or broad magenta slit. However, the original skull outline has been eroded: source olive pixels at (846,505), (847,505) and (857,515) became near-magenta RGB (233,15,224), (250,3,239) and (248,0,250). In x=678–877, 13 source-silhouette pixels became perceptually magenta within y=502–511, and another 60 within y=512–541. These are outline losses at the forehead boundary; they do not prove a large gap between hair and head, but prevent claiming exact placement on the original skull.
- **Front symmetry is approximate, not exact.** The visible hair bounds x=131–437 have a centre near x=284, rather than x=288. Comparing the perceptual non-magenta silhouette over y=380–779 using the guide's pixel-edge symmetry x↔575−x gives 2,846 unequal left/right pixel pairs. Individual braid highlights and rings also differ. This is not an intentionally asymmetric hairstyle, so strict BRIEF8 symmetry is not met.

## Uncovered dummy and outline preservation — FAIL

The source actually contains several existing flat yellow/olive shades; preserving it means retaining each source pixel, not flattening the whole dummy to a single yellow. The prompt explicitly required that preservation. The result introduces extensive colour drift and texture across exposed areas.

- Front exposed neck x=258–317, y=662–711: **0 / 3,000** exact matches. At (283,686), #967800 became RGB (153,118,2).
- Side exposed neck x=738–787, y=672–721: **0 / 2,500** exact matches. At (763,696), #967800 became RGB (157,121,2).
- Front forehead (283,516): source RGB (250,220,0), output (254,223,0). Side forehead (813,516): source (255,240,60), output (255,236,44).
- Original dark-olive side outline at (853,536): source (110,90,0), output (107,75,8); at (853,551): source (110,90,0), output (113,78,10). These are warmer brown shifts. The requirement to preserve the original dark-olive outline is not met.
- Front lower contour also changes: at (323,631), original yellow shade (225,195,0) became dark (110,81,2). This is evidence of re-rendering/contour drift, not simply covering the source with grey hair.

## Hard blocks, palette and background — FAIL

- The output contains **66,884 distinct RGB colours**, incompatible with the required four hair greys, dark outline, blue ring palette and unchanged flat guide palette.
- The whole image contains **zero exact #967800 pixels**. Of the prescribed hair greys, #3a3a40 occurs only 10 times, while #6e6e78, #a4a4ae and #d8d8e0 occur zero times. #24161f occurs only four times. The blue palette values #183080, #2848c0 and #a8c0ff occur zero times; #6088f0 occurs once. Visually the colour families are appropriate, but the exact palette fails.
- The required background #ff00ff occurs only **three times in the entire image**. Untouched background sample (5,5) changed from (255,0,255) to (252,3,250); (100,900) changed to (251,3,250). Background tone varies throughout. Counting original magenta positions is not by itself a preservation test because hair legitimately covers some, but these distant samples conclusively fail it.
- The art resembles chunky pixel art at normal viewing size, but fine colour variation and softened boundaries violate hard, uniform 10×10 blocks. On the source grid x=8+10k, y=2+10k, 1,760 cells classified as >90% non-magenta/non-yellow art were checked: **none was a single flat colour**, and the median was **82 distinct RGB colours per 100-pixel cell**. The classifier can include dark outline pixels, but the result still demonstrates substantial sub-block variation.

## Disposition

Retain `out/hp.png` as the requested raw single attempt, **not an accepted production-ready sheet**. Its main successes are the recognizable hp design, clear forehead, complete braid tips, rear skull coverage and column containment. Its decisive failures are repainting the dummy and landmarks, changing the exposed outline and background, non-exact palette/block rendering, and imperfect symmetry/skull geometry. No retry or cleanup was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/hairs.md)

Attempt 1. Thick hair swept back into heavy braids with blue rings, forehead clear, ears covered. Weaknesses: the white glint in each ring is read as white cloth by the game (1-cell hole per ring); two leftover brown cells.
