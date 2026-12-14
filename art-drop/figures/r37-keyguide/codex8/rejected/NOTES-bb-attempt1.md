# bb — Attempt 1 review

## Result and provenance

**Does not meet BRIEF8.md.** Saved the single built-in image-tool result as `out/bb.png`, without resizing, palette snapping, compositing, cleanup, or any other image modification. Exactly one image-tool attempt was made, as requested; no retry was made despite the failures. The edit target was `head-guide-key4.png`; `style-ref-r26.png` was attached only as a style reference. Both requested briefs were read in full. Only design bb was requested from the tool.

The exact prompt is recorded under `Attempt 1` in `out/PROMPTS-bb.md`. It explicitly said to draw the moustache one block higher, including its outline, with its lowest row at y592–601, the original mouth bar at y602–611, and the chin beard starting at y612. The tool did not obey those coordinates.

Raw image: 1536 × 1024 PNG. SHA-256: `71fb5125600846a05afb013176b41d66fad0b21e6ba60560fc593f5cb5779dd4`.

## Measurement method

All coordinates below are original-resolution image pixels, zero-based, with inclusive ranges. Pillow was used to read the source and result, count exact RGB matches, inspect individual pixels, and measure colour regions. No processed image was saved. Exact colour counts are literal comparisons, without tolerance.

For approximate beard extents and row occupancy only, pixels were classified as magenta-like when R−G > 60 and B−G > 60, yellow/olive-like when R−B > 35 and G−B > 20, and beard-like otherwise. Large connected regions were inspected alongside the image. This is a diagnostic heuristic, not palette correction or a precise semantic mask; antialiasing and colour drift make some boundary pixels ambiguous.

The source itself has eight flat colours, including several pre-existing yellow and olive tones. Preservation means keeping those exact original pixels, not flattening or recolouring them. The generated result fails that comparison.

## Critical mouth placement — FAIL

| Region | Required | Observed |
|---|---|---|
| Front mouth bar | x268–307, y602–611, original #967800 visible | 0/400 pixels unchanged; all 400 classify as beard-like. Moustache covers the bar. |
| Side mouth bar | x828–847, y602–611, original #967800 visible | 0/200 pixels unchanged; all 200 classify as beard-like. Moustache covers the bar. |
| Front moustache / opening | Lowest moustache row y592–601; opening y602–611 | Moustache occupies y602–611 and continues through y612–621 across the mouth strip. The visible yellow/olive opening is instead at y622–641, two blocks below the required opening. |
| Side moustache / opening | Same vertical rule | Beard-like pixels occupy all of x828–847 at y592–621. The yellow/olive opening is predominantly y622–641, again too low. |
| Chin beard under front mouth | Starts y612 | At the central mouth strip, y612–621 still belongs to the moustache; y622–641 is exposed yellow/olive. Beard resumes partially at y642 and across the full width at y643. |
| Chin beard under side mouth | Starts y612 | The same incorrect opening separates moustache and chin mass around y622–641; the full mouth-strip width becomes beard-like at y643. |

Examples: front (283,607) must be #967800 but is RGB (103,96,114); side (833,607) must be #967800 but is (149,152,158). Front (283,617) is (19,5,13), in the moustache's dark lower edge; (283,627) is (246,201,1), and (283,637) is (164,125,0), in the misplaced exposed opening. Side (833,617) is (75,63,78), while (833,627) is (114,79,1) and (833,637) is (145,113,28). The latter coordinate was magenta in the guide, so the tool also invented yellow/olive outside the original side profile.

## Landmark preservation — FAIL

The brows and eyes remain recognizable as olive guide marks and are not intentionally filled with beard. Nevertheless, **none of the pixels in any protected landmark rectangle retain their exact source RGB**.

| Landmark | Required rectangle | Exact unchanged pixels |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0/300 |
| Front right brow | x298–327, y532–541 | 0/300 |
| Side brow | x798–827, y532–541 | 0/300 |
| Front left eye | x248–277, y552–581 | 0/900 |
| Front right eye | x298–327, y552–581 | 0/900 |
| Side eye | x798–827, y552–581 | 0/900 |
| Front mouth | x268–307, y602–611 | 0/400 |
| Side mouth | x828–847, y602–611 | 0/200 |

For example, the most frequent result colour within the front left brow is (151,114,0), rather than the required (150,120,0). Mouth landmarks are covered, not merely recoloured.

## Uncovered dummy and background — FAIL

The tool re-rendered exposed areas with colour drift and within-block texture despite the preservation instructions:

- Front upper-head test rectangle x238–337, y492–531: 0/4,000 pixels unchanged.
- Side upper-head test rectangle x718–817, y492–531: 0/4,000 pixels unchanged.
- Back crown test rectangle x1218–1277, y482–531: 0/3,000 pixels unchanged.
- Exposed front highlight (263,507): source (255,240,60), result (255,236,72).
- Exposed side head (753,507): source (250,220,0), result (254,218,4).
- Exposed back head (1253,507): source (250,220,0), result (252,215,3).
- Exposed back neck (1243,687): source (150,120,0), result (164,121,1).
- Exposed side neck (743,697): source (150,120,0), result (160,125,0).
- Background corner (0,0): source #FF00FF, result (240,15,238). Across all 1,472,364 pixels that were magenta in the guide, only one remains exactly #FF00FF. That total includes legitimate beard additions, but the uncovered corner establishes background recolouring independently.

## Beard design and extent — PARTIAL / FAIL

The image does depict a long full beard with a full moustache, broad grey locks, highlights, and dark outlined tips. Front and side read as the same general beard. The three views remain in the original order and broadly in the original locations. No body, shoulders, clothing, props, scalp hair, or newly drawn eyes were added. There is no separate hair mass standing in front of the side forehead or upper face. Exact dummy preservation still fails as measured above.

The large front beard-like connected region spans approximately x189–386, y582–796; the side region spans x719–874, y582–796. Both tips reach **y796**, about 56 pixels below the requested point near y740 and 36 pixels beyond the hard y760 limit. The front region contains 1,647 beard-like pixels below y760; the side search region contains 1,166. Pixels (283,796) and (813,796) are dark beard-tip pixels, respectively (26,0,17) and (30,0,20), where the guide was magenta.

The front beard hangs as a connected mass in front of the neck below y642; the side beard likewise has a connected hanging mass, with part of the neck left exposed behind it. The tips are outlined and not horizontally clipped, but are sharper and substantially longer than the requested rounded point near y740. Front silhouette is roughly centered about the required x=288, but the flowing internal locks are visibly asymmetric rather than a symmetric front design.

Back view largely follows the intended silhouette-only treatment: the skull stays bald and beard tips project outside its lower sides. For example, (1183,617), (1193,627), (1203,637), and (1293,637) were magenta in the guide and now contain grey beard pixels. The back is not painted with a full beard across its skull. Its exposed dummy and neck are still recoloured, so this is not an exact pass.

## Palette and 10 × 10 grid — FAIL

The output contains **45,592 distinct RGB colours**, not the guide colours plus the five allowed beard colours. Counts of exact allowed beard colours across the entire image are: #3a3a40: 0; #6e6e78: 6; #a4a4ae: 2; #d8d8e0: 1; outline #24161f: 4. These counts cannot establish meaningful palette compliance.

The rendering suggests chunky pixel art, but its blocks are textured/softened and not flat 10 × 10 cells. On the guide grid x=8+10k, y=2+10k:

- x268–277, y602–611 contains 88 distinct colours.
- x278–287, y702–711 contains 97 distinct colours.
- x748–757, y672–681 contains 95 distinct colours.
- Even the uncovered dummy cell x248–257, y502–511 contains 19 distinct colours.

These cells should each be one flat colour. The raw file is retained as the requested one-attempt deliverable, **not an accepted compliant beard layer**.
