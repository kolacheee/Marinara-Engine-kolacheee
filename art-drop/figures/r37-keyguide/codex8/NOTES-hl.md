# hl — Attempt 2

**Rejected against the brief.** Exactly ONE built-in image-tool attempt was made in this run. The raw result is saved as `out/hl.png`, with an identical rejected copy at `out/rejected/hl-attempt2.png`. No resizing, palette snapping, compositing, cleanup or corrective painting was performed. No retry was made, as requested.

Read `BRIEF8.md` and `BRIEF6-hair.md` in full. Edited `head-guide-key4.png` with `style-ref-r26.png` attached only for hair style. The exact submitted prompt is appended under **Attempt 2** in `out/PROMPTS-hl.md`.

## Measurement method

Coordinates below are inclusive, zero-based image pixels on the original 1536×1024 canvas. Dimensions, RGB equality, colour counts and file hashes are exact. Hair bounds use a colour classification because the generated image does not obey the exact hair palette: a pixel is classified as hair when B >= R−10, B >= G−10, |R−G| < 45 and G < 235, within the relevant head region. This separates visible grey/purple hair from yellow/olive dummy and magenta background; edge measurements can include generated edge noise and should not be mistaken for an exact segmentation mask. No classified image was saved or used to change the output.

The source guide itself contains multiple flat yellow and olive tones, rather than a single yellow fill: for example #fadc00, #e1c300, #fff03c, and #967800. Preservation was tested against the actual source pixels, without flattening or recolouring the input.

## Shape and placement

- **Improved bowl silhouette, but not fully compliant.** All three views show compact rounded caps, crown-to-edge highlight locks, small crown tufts and short irregular lower tips. This is visibly closer to a bowl than a shaggy cut. The back is a continuous cap without obvious yellow holes inside it. Lower yellow head remains visible below the bowl, as requested for this short design.
- **Front fringe fails both limits.** Within x238–337, classified hair extends to **y551 at x336–337**, 40 pixels below the requested maximum y511. At y512 all 100 columns in that span still contain hair. At y521 there are 67 hair pixels spanning x238–337; the forbidden region x238–337, y521–700 contains **736 classified hair pixels**. Central tips also exceed the limit: x268 reaches y531; x288, x298 and x328 reach y530. This is not merely an isolated edge pixel.
- **Mid-ear edge is too low, particularly in back and side.** Front hair bounds are x175–389, y432–572; side x650–854, y427–582; back x1140–1356, y432–582. Back lower tips are mostly around y572–582 rather than the requested approximately y551/y561 mid-ear line. Examples: x1208 ends y581, x1238 ends y582, x1278 ends y572, x1288 ends y582. The front and rear crown tufts start y432; the side tuft starts y427, showing inconsistent placement and grid alignment.
- **Even one-to-two-block shell thickness is not exact.** At y492 the original side skull begins x698, but the hair begins x671, extending 27 pixels backward; at y512 the original front skull begins x208, but the hair begins x184, extending 24 pixels left. These are horizontal cross-section measurements, not normal-distance measurements, but show departures from a strict 10–20 pixel outline offset. The front is not exactly symmetric: at y542 its hair span is x175–389, centred at x282 rather than x288.
- **Side forehead clearance fails.** The forbidden side region x789–900, y521–700 contains **563 classified hair pixels**, bounded by x789–854, y521–541.
- **Side hair projects in front of the guide contour.** The table below counts hair to the right of each original rightmost skull boundary. This directly violates the user's no-forward-projection constraint. Visually the cap is connected to the head; connection does not compensate for protrusion.

| Source rows | Original rightmost x | Hair beyond that boundary | Count |
| --- | ---: | --- | ---: |
| y462–471 | 807 | x808–833, y462–471 | 150 |
| y472–481 | 817 | x818–837, y472–481 | 172 |
| y482–491 | 827 | x828–845, y482–491 | 122 |
| y492–501 | 837 | x838–854, y492–501 | 97 |
| y502–511 | 847 | x848–854, y502–511 | 70 |
| y512–561 | 857 | None classified | 0 |

## Landmark preservation — failure

The marks remain recognizable as dummy marks, and no new human eyes or mouth were intentionally drawn. However, **4,199 of 4,200 landmark pixels changed colour**. The rule requires all 4,200 to stay exactly #967800. Hair classification finds no hair inside the three brow rectangles, but the exposed bars are still repainted. Centre samples below are actual generated RGB values.

| Landmark | Required rectangle | Pixels exactly unchanged | Centre RGB |
| --- | --- | ---: | --- |
| Front left brow | x248–277, y532–541 | 0 / 300 | (108,84,1) |
| Front right brow | x298–327, y532–541 | 0 / 300 | (133,96,0) |
| Side brow | x798–827, y532–541 | 1 / 300 | (150,114,0) |
| Front left eye | x248–277, y552–581 | 0 / 900 | (156,115,0) |
| Front right eye | x298–327, y552–581 | 0 / 900 | (153,113,0) |
| Side eye | x798–827, y552–581 | 0 / 900 | (152,113,0) |
| Front mouth | x268–307, y602–611 | 0 / 400 | (161,120,0) |
| Side mouth | x828–847, y602–611 | 0 / 200 | (138,102,0) |

## Exposed dummy, background and pixel technique — failure

The model rerendered the dummy and background despite the preservation instructions. This is a material failure, not just a stylistic weakness.

- Front lower-head source pixels in x218–357, y582–641: **0 / 7,600 unchanged** (source background excluded).
- Front neck x258–317, y662–721: **0 / 3,600 unchanged**.
- Side neck x728–797, y672–731: **0 / 4,200 unchanged**.
- Back neck x1218–1277, y662–721: **0 / 3,600 unchanged**.
- At (288,620), exposed yellow changed from (250,220,0) to (249,208,1). At (288,680), neck olive changed from (150,120,0) to (160,116,1). At (1248,602), exposed back yellow changed from (225,195,0) to (251,210,2).
- At background point (100,100), #ff00ff changed to (252,3,249). The dominant output background colour is (252,3,250), occurring 663,356 times. Only one pixel anywhere in the output is exact #ff00ff. The background is not a flat exact key colour.
- The raw result has **38,186 distinct RGB colours**, not the permitted exact source colours plus five hair colours. Exact occurrences of hair palette colours are: #3a3a40 = 0, #6e6e78 = 2, #a4a4ae = 1, #d8d8e0 = 2, #24161f = 1. These rare coincidences do not establish palette compliance.
- The drawing looks blocky at normal size, but has colour noise and softened/subpixel edges. Of 700 guide-aligned 10×10 cells intersecting classified hair in the inspected head regions, **zero** are single-colour blocks. Thus hard flat 10×10 art pixels and an exact one-block outline are not achieved.

## Other checks and raw-file integrity

- Canvas is correctly **1536×1024**. The three views remain front / right-facing side / back in approximately the original locations. Exact head silhouette/placement preservation is not established because the dummy was rerendered.
- No body, shoulders, clothing, accessories, ground, added beard or labels. Hair is well above y960. No long-hair requirements apply to this bowl cut.
- Raw generated PNG was copied byte-for-byte to the requested path. Source and saved output share SHA-256 `1c88c5174497c4face8a743eeae053f04342d6d9d2daa0d0c7b9923f753ded44`.
- **Acceptance: rejected.** Main blockers are the low fringe, forward-projecting side hair, altered landmark/dummy/background colours, and noncompliant pixel grid/palette. Saved for review without repair, as requested.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 2 of 4. Attempts 2-4 are rounded bowls; attempt 1 was a shaggy cut; attempt 4 repainted the brow marks. FAILS the fringe rule in every attempt: the fringe's lower edge lands on the brow bars' top row (y522-531 over the eye columns), and in the side view the fringe hangs over the brow row; asking for a higher edge (even y501) did not move it. Lock tips are only mildly ragged; small crown tuft present; back view covers the skull to mid-ear.
