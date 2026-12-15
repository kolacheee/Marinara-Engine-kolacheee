# ta — Attempt 3 review

**FAIL: not compliant with the pixel-preservation, placement, size, palette or block-grid rules.** Exactly one built-in image-tool call was made in this run. No retry, resizing, palette snapping, compositing or cleanup was performed. `ta.png` is a byte-for-byte copy of the raw result. Earlier rejected attempts remain unchanged. The exact prompt was appended under `Attempt 3` in `PROMPTS-ta.md`.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and all of BRIEF8.md, including its hair section. Applied BRIEF9's ornament requirements and the user's more specific attempt-3 coordinates. Hair coverage requirements do not imply adding hair to this ornament sheet.

## Measurement method

Coordinates below are zero-based, inclusive, on the original 1536×1024 canvas. Exact RGB comparisons use `head-guide-key4.png` as the source, without alignment or resampling. Tusk bounds are approximate colour-based measurements because the result contains textured, interpolated colours rather than a discrete layer mask. Within local mouth regions, the detection includes blue pixels (B > R+25 and G > R+10) and dark outline pixels (R < 80, G < 65, B < 100). Pale edge pixels can extend beyond this estimate; these are not claimed as exact alpha bounds.

## Placement and shape

| View / tusk | Required total footprint | Measured blue/dark footprint | Assessment |
|---|---|---|---|
| Front left | x248–267, y582–611; 20×30 px | approximately x233–268, y592–631; 36×40 px | Too wide, shifted left, tip 10 px too low, bottom 20 px too low. |
| Front right | x308–327, y582–611; 20×30 px | approximately x308–347, y592–631; 40×40 px | Twice the intended width, tip 10 px too low, bottom 20 px too low. |
| Side | x808–827, y582–611; 20×30 px | approximately x788–817, y592–631; 30×40 px | Shifted left, too wide and too low. |

The pair reads as short blue tusks with some outward curvature, but front footprints are not exactly mirrored. One side tusk is visible and no tusk is drawn on the back of the skull. The side tusk visually lies on the head without a magenta gap, but is shifted away from the prescribed mouth-bar endpoint x828. The detected tusks do not enter the eye squares ending at y581. They fail the user's 3-block height and exact placement; approximately 4-block height alone would fall within BRIEF9's broader 3–4-block wording.

## Mouth and protected landmarks

There is no distinct red/orange lip strip like the reported attempt-2 error. However, the mouth bars are **not untouched**: all their pixels changed. The front bar remains broadly olive; the side bar contains warm brown/orange contamination. A simple warm-colour test (R > 1.5G, R > 100, B < 80) finds 26 such pixels in the side mouth rectangle and zero in the front mouth rectangle. This is a colour-contamination measurement, not proof of an intentionally drawn lip. The strict no-red/orange and exact-olive requirements still fail.

| Protected rectangle | Pixels changed from the guide |
|---|---:|
| Front left brow x248–277, y532–541 | 300 / 300 |
| Front right brow x298–327, y532–541 | 300 / 300 |
| Front left eye x248–277, y552–581 | 900 / 900 |
| Front right eye x298–327, y552–581 | 900 / 900 |
| Front mouth x268–307, y602–611 | 400 / 400 |
| Side brow x798–827, y532–541 | 300 / 300 |
| Side eye x798–827, y552–581 | 900 / 900 |
| Side mouth x828–847, y602–611 | 200 / 200 |

All 4,200 protected landmark pixels differ. At (288,607), the front mouth changed from #967800 to RGB(164,132,1). At (838,607), the side mouth changed from #967800 to RGB(138,103,1). Marks remain recognizable as guide blocks, but BRIEF8's untouched requirement fails.

## Dummy, palette and rendering

- 1,572,857 of 1,572,864 image pixels differ from the guide. Only seven pixels match exactly. Of these changes, 1,571,059 lie outside the three permitted 20×30 footprints. The dummy and background were re-rendered globally.
- All 1,472,364 original background pixels changed. At (0,0), #ff00ff became RGB(238,17,241). The background looks magenta but is no longer flat or exact.
- The yellow forehead at (288,500) changed from RGB(250,220,0) to RGB(246,215,11); the front neck at (288,680) changed from #967800 to RGB(159,127,1). The back highlight at (1240,500) changed from RGB(255,240,60) to RGB(254,235,74).
- The original side head outline at (768,462) became RGB(152,73,31), visibly orange-brown. This directly fails the dark-olive-outline requirement.
- In the complete back column x1020–1475, 466,942 pixels changed despite no requested ornament there. Back neck sample (1248,680) is RGB(159,127,1), not #967800.
- The output contains 27,845 distinct RGB colours. None of the four required exact blues (#183080, #2848c0, #6088f0, #a8c0ff), nor the exact outline #24161f, occurs anywhere. The tusks read as blue but their palette is not exact; a front outline sample at (248,592) is brown RGB(50,24,18).
- The hard, uniform 10×10 block rule fails: the unchanged-intended guide block x278–287, y482–491 contains 58 distinct output colours. Tusk contours also contain small, interpolated steps rather than only uniform guide-grid blocks.

## Layout and content

The raw image remains 1536×1024. The three heads retain approximately the original composition and front / right-facing side / back order; exact geometry preservation cannot be claimed. Visible ornament stays well inside the allowed front x60–515 and side x545–1000 columns, with no ornament crossing x528 or x1008. There is no visible new hair, beard, body, clothes, extra ears, rendered face, text or other design. No object extends below y960, although all 98,304 background pixels at y960–1023 differ from exact magenta because of the global re-rendering.

## Raw-file verification

SHA-256 of both the generated source PNG and `out/ta.png`:

`021893bbe7cfa66f903259834f2602ecb1f5ca27705a39e99fe0e94adc4343b2`

Kept the failed raw result at the requested destination for review. No second image-tool attempt was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/retries-beard.md)

Attempt 3 (attempt 1: tips touched the eye squares; attempt 2: painted red lips). Thick tusks from the lower jaw just outside the mouth bar ends, tips at y592 (a block below the eyes), mouth bars free, front nearly symmetric. Already sits one block lower than attempt 1, lined up with the faces' mouths: use NO extra tusk shift for this sheet. Weaknesses: pale tips the current classify reads as hair (front x239-248/x332-341 y597-607, side x795-802); olive speck at x333-340 y622-631.
