# ba — Attempt 3

**Result: fails BRIEF8; retained as the requested raw output, not accepted as a compliant sheet.** Exactly one built-in image-tool attempt was made in this run. No retry, resizing, palette snapping, compositing or cleanup was performed. `out/ba.png` is byte-for-byte identical to the tool output; a rejected copy is retained at `out/rejected/ba-attempt3.png`.

Read `BRIEF8.md` and `BRIEF6-hair.md` in full. Edit target: `head-guide-key4.png`. Attached references: `style-ref-r26.png` for style only and `out/rejected/ba-attempt2.png` for beard shape only. The exact prompt is appended under `Attempt 3` in `out/PROMPTS-ba.md`.

## Measurements

All coordinates below are zero-based, inclusive, on the raw 1536×1024 output. RGB checks compare directly against `head-guide-key4.png`, without resampling or tolerance. Required olive is `#967800` = RGB (150,120,0).

| Protected landmark | Required rectangle | Pixels exactly preserved / total |
| --- | --- | --- |
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 0 / 400 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

None of these rectangles contains even one exact `#967800` pixel. Brows and eye squares remain visually recognizable, but their colors and texture changed. Both mouth bars are covered by beard-colored/dark pixels instead of remaining olive. For example, (268,602) is RGB (124,122,126), (288,607) is (62,52,58), (828,602) is (65,54,60), and (838,607) is (49,4,30). This repeats the main rejected-attempt defect.

The requested moustache / mouth / chin sequence is not respected. Grey moustache material extends into the protected y602–611 band. The apparent yellow mouth opening remains lower, around y622–631; at (288,627) the output is RGB (210,169,1). At (288,617), where chin beard should already be present, the pixel is yellow/olive-toned RGB (112,81,0). There is no correct solid olive separator at the true mouth coordinates.

## Other weaknesses

- **Uncovered dummy repainted:** front skull x258–317, y482–521 preserves 0/2,400 pixels; side skull x738–797, y482–521 preserves 0/2,400. Front neck x258–317, y682–711 preserves 0/1,800. For example, uncovered (268,502) changed from (255,240,60) to (254,232,65); (288,692) changed from (150,120,0) to (171,123,1). Existing flat blocks gained color variation. The back dummy's original non-magenta pixels in x1148–1347, y462–731 preserve only 2/32,400 pixels, despite no visible beard being needed there.
- **Too long for ba:** beard-like neutral pixels extend approximately to y670 in front and y671 in side, versus about y651 for one block beyond jaw line y642. At y661, neutral beard pixels span x259–317 in front and x762–798 in side. These bounds use a loose color predicate (channel spread <40, red <235, blue ≥ green−10), so they are approximate rather than exact outline masks. Visually the outlined tips reach roughly y671. The absolute y760 ceiling is respected, but the short-length target is missed.
- **Palette failure:** the image has 37,167 distinct RGB colors. None of the five exact required beard colors occurs anywhere: `#3a3a40`, `#6e6e78`, `#a4a4ae`, `#d8d8e0`, `#24161f` each has a count of zero.
- **Flat 10×10 blocks fail:** x228–237, y602–611 contains 82 colors; x278–287, y642–651 contains 81. Even untouched forehead block x268–277, y502–511 contains 41 colors. Edges and interiors contain texture/color noise rather than hard flat grid blocks.
- **Background changed:** only 2 of the guide's 1,472,364 magenta background pixels remain exactly `#FF00FF` at their original coordinates. At (10,10), the output is (251,6,249). The background looks magenta but is not the required flat color.
- **Exact preservation fails globally:** only 5/1,572,864 image pixels match the guide. Some differences are the intended beard, but the protected rectangles, exposed skull/neck samples and back dummy demonstrate extensive unintended changes.

## What held visually

Canvas dimensions are 1536×1024. The three views remain front, right-facing side and back, at approximately the guide's locations and sizes. The beard retains attempt 2's recognizable short full shape, with broad cheek coverage, connected jaw/chin and matching moustache; the front silhouette is roughly bilateral. Exact pixel symmetry and exact unchanged head silhouettes are not claimed. There is no added head hair, body, shoulders, clothing, prop, text or newly drawn face. The back remains visually bald. The beard is continuous across the front of the neck and has outlined tips, rather than a shoulder cutout. These visual successes do not outweigh the measured failures above.

Raw output SHA-256: `2546c8ac329e93d43014814166fafe4d70b50f3d46be51c07aec8bdbbe685c01`.
