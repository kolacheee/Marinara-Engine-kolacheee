# hk — Attempt 1 review

## Result and provenance

Exactly **one built-in image-tool attempt** was made, editing `head-guide-key4.png` with `style-ref-r26.png` attached as a style-only reference. Both `BRIEF8.md` and `BRIEF6-hair.md` were read in full. Only hk was requested. The exact tool prompt is in `PROMPTS-hk.md`, under `Attempt 1`.

`hk.png` is the raw returned PNG, copied byte for byte without resizing, palette snapping, compositing, cleanup or other image processing. Byte equality with the tool output was verified. It is RGB, **1536 × 1024**. SHA-256: `128d9f8ad6d840ce5fc348b961641f64c1fc0da52712a8f917e8a1cfdd8159af`.

**This result fails the briefs' exact preservation, hairline, side-profile, palette and pixel-grid requirements.** It is retained at the requested path as the sole raw attempt, not certified as compliant. No retry was made because the user's one-attempt limit overrides the briefs' retry instructions.

## Measurement method

Coordinates below are zero-based original image pixels. Rectangle endpoints are inclusive unless explicitly described otherwise. Direct RGB comparisons used the original guide and the raw result at identical coordinates. No images were modified during measurement. Approximate hair bounds use colour classification and visual inspection; edge colour contamination makes those bounds estimates. The individual RGB samples and landmark equality counts are exact.

The actual guide contains multiple existing flat yellow/olive swatches, including `#fadc00`, `#fff03c`, and `#967800`, rather than one uniform yellow across the entire head. Preservation was evaluated against each original source pixel, not against an invented flattened replacement.

## Olive landmarks — all fail exact preservation

The required source colour throughout every rectangle is `#967800` / RGB `(150,120,0)`. All eight landmarks remain recognizable visually, but none retains even one correctly coloured pixel within its prescribed rectangle. Visibility alone is insufficient.

| Landmark | Required rectangle | Pixels exactly matching guide | Output RGB at rectangle's integer midpoint |
| --- | --- | --- | --- |
| Front left brow | x 248–277, y 532–541 | 0 / 300 | (142,110,2) at (262,536) |
| Front right brow | x 298–327, y 532–541 | 0 / 300 | (150,114,1) at (312,536) |
| Side brow | x 798–827, y 532–541 | 0 / 300 | (143,110,0) at (812,536) |
| Front left eye square | x 248–277, y 552–581 | 0 / 900 | (140,105,4) at (262,566) |
| Front right eye square | x 298–327, y 552–581 | 0 / 900 | (143,108,4) at (312,566) |
| Side eye square | x 798–827, y 552–581 | 0 / 900 | (140,104,3) at (812,566) |
| Front mouth | x 268–307, y 602–611 | 0 / 400 | (141,110,2) at (287,606) |
| Side mouth | x 828–847, y 602–611 | 0 / 200 | (133,104,1) at (837,606) |

These rectangles should be flat, but instead contain between 176 and 396 distinct RGB colours each. The face-feature painting instructions for face sheets do not apply: this is a hair-only sheet, so the marks must remain untouched olive guide marks.

## Exposed dummy and background — fail

The model rerendered visible dummy areas and added colour variation despite the explicit preservation instruction. Examples not covered by hair:

| Pixel | Source RGB | Raw output RGB |
| --- | --- | --- |
| Front forehead (288,535) | (250,220,0) | (252,218,6) |
| Front face (288,590) | (250,220,0) | (252,220,9) |
| Front neck (260,680) | (150,120,0) | (155,119,7) |
| Side neck (750,690) | (150,120,0) | (156,118,7) |
| Back neck (1240,690) | (150,120,0) | (153,116,8) |

In exposed neck rectangles, exact matches are **0/4,800** for front x 248–327, y 662–721; **0/5,400** for side x 718–807, y 672–731; and **0/4,800** for back x 1208–1287, y 662–721. Their olive fills are visibly textured rather than the original flat swatches.

The background also changed. At (0,0), source `#ff00ff` became `(243,15,240)`; at (1000,100), it became `(252,3,250)`. Only **4 pixels in the entire result** are exactly `#ff00ff`. Most background pixels are near-magenta variations, so the flat chroma-key background requirement fails.

## Hairline and side profile — fail

- **Front clearance:** BRIEF8 permits no hair at or below y 521 within x 238–337. At **(263,521)** the original yellow `(255,240,60)` is replaced by dark hair/outline `(60,12,27)`; (263,522) is also covered. Approximate hair-colour samples in x 238–337, y 521–551 extend down to **y 529**, including temple-edge intrusions near x 337. The required clear block above the brow bars is not maintained.
- **Side clearance:** no hair may be right of x 788 at or below y 521. At **(796,525)** original yellow `(250,220,0)` becomes dark hair `(50,14,23)`. At **(803,522)** original `(255,240,60)` becomes `(57,15,31)`. Approximate intrusion occupies x **793–803**, y **521–528**.
- **Forward projection:** at y 500 the original forehead ends at **x 837**, but **(855,500)** changes from magenta to hair/outline `(44,14,33)`, an **18-pixel forward projection**. At y 510 the original forehead ends at **x 847**, while **(852,510)** becomes `(64,13,36)`, projecting **5 pixels**. This violates the user's explicit requirement that no side-view hair stand in front of the forehead or face profile.
- The side hair appears connected to the head rather than floating with a large magenta slit, but this does not compensate for the measured forward projection and low fringe.

## Palette, grid, symmetry and hairstyle

- **Palette fails:** the raw image contains **53,362 distinct RGB colours**. Only **6 of 1,572,864 pixels** exactly match any permitted hair/bow colour or any original guide colour. Thus it does not preserve the four greys, the dark outline, the blue accessory swatches, or the original guide/background palette.
- **10 × 10 grid fails:** the guide-aligned hair tile x 258–267, y 412–421 contains **89 colours**, rather than one flat art pixel. The supposedly untouched eye tile x 248–257, y 552–561 contains **70 colours**, and neck tile x 248–257, y 662–671 contains **84 colours**. Fine texture and softened edges are visible. A nearest-palette screening found no fully uniform tile among 1,317 guide-aligned tiles touching its approximate hair mask; that screening is approximate because altered dark olive may be classified as outline. The cited individual tiles are direct exact measurements.
- **Front symmetry is weak:** approximate outer hair/bow extents are x **112–451**, whose midpoint is **281.5**, rather than the required x 288. The corresponding distances from x 288 are 176 pixels left and 163 pixels right. Locks are also visibly unequal. These silhouette bounds include colour-contaminated edges, but do not support claiming exact symmetry.
- **Design partially recognizable:** front and back show two short outward plaits with blue end bows at approximately ear height, and the side view has a foreshortened plait. Ears are covered; the back skull appears covered by a continuous mass. No body, shoulders, clothing, or newly drawn facial features were added.
- **Plait construction is weak:** the short plaits around front x 145–207 and x 367–418, y approximately 550–597, read as compressed crossed loops/lobes. Three or four distinct fat alternating overlapping lobes cannot be confidently counted. Their form is closer to a tiny twist than the requested clearly articulated herringbone plaits.
- **Fringe is too heavy:** the front has broad split locks with pointed tips, rather than a particularly soft wispy fringe, and those tips also fail the measured clearance requirement.
- **Layout broadly retained:** the canvas dimensions and front/right-facing-side/back order are correct, and the heads remain in their general guide locations. Exact unchanged head shape/position cannot be certified after rerendering; no claim of pixel-perfect registration is made.
- Hair is short, connected, and well above y 960. Approximate visible hair ends around y 643 in front/side and y 641 in back; no long-hair shoulder cutouts or straight cropped hanging ends are present.

## Disposition

Keep `hk.png` as the requested unmodified one-attempt deliverable, with these failures documented. It is not suitable for strict pixel-preserving layer use without further work, which was deliberately not performed in this run.
