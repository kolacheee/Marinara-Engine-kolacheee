# bd — Attempt 1 review

**Does not meet BRIEF8.** Exactly one built-in image-tool attempt was made, as requested. `bd.png` is the raw returned PNG, copied byte-for-byte; no resizing, palette snapping, compositing, or cleanup. No retry was made. Both briefs were read in full. Only bd was requested and generated.

Inputs: `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, and `beard-map-key4.png` as placement map. The exact submitted prompt is in `PROMPTS-bd.md`, under Attempt 1. It explicitly requested moving the moustache one block higher, preserving the mouth bars, and preserving all uncovered guide pixels.

## Measurements

Coordinates below are inclusive, with origin at the upper-left. Exact preservation checks compare decoded RGB pixels against `head-guide-key4.png`. Moustache extents are approximate colour-based measurements because the result has softened edges and thousands of off-palette colours: the measurement selects pixels with R-B < 40, G-B < 40, R-G < 50, G < 230, R < 230 within the mouth areas. It does not modify the image.

### Mouth placement — FAIL

- Required main moustache band: y582–601, lowest block y592–601, mouth bars untouched at y602–611. The output's approximate front moustache bounds are x223–352, y584–648; side bounds x781–848, y584–648. Downturned ends are appropriate for bd, but the central lower edge is too low.
- At front x268, x278, x298, and x307, moustache pixels reach y614; at x288 they reach y610. The required central bottom is y601. This repeats the low-moustache error despite the explicit correction in the prompt.
- Front mouth bar x268–307, y602–611: **400/400 pixels changed**, no exact #967800 remains; 395/400 pixels match the approximate moustache mask.
- Side mouth bar x828–847, y602–611: **200/200 pixels changed**, no exact #967800 remains; 196/200 pixels match the approximate moustache mask. At side x828 and x838 the moustache reaches y614, and at x847 it reaches y608.
- Example mouth-bar pixels: (278,606) changed from RGB (150,120,0) to (66,65,72); (838,606) changed from (150,120,0) to (68,63,73).
- The visible opening is below the correct mouth-bar band. There is no separate chin beard, which is correct for bd; the map's y612 chin-beard band was not supposed to produce a beard in this design. However, the low moustache still intrudes into that row beneath the mouth.

### Protected landmarks — FAIL

The brow and eye shapes remain visually recognizable and are not visibly covered by the moustache, but their pixels were re-rendered:

| Landmark | Required rectangle | Pixels changed |
| --- | --- | --- |
| Front left brow | x248–277, y532–541 | 299/300 |
| Front right brow | x298–327, y532–541 | 300/300 |
| Side brow | x798–827, y532–541 | 300/300 |
| Front left eye square | x248–277, y552–581 | 900/900 |
| Front right eye square | x298–327, y552–581 | 900/900 |
| Side eye square | x798–827, y552–581 | 900/900 |

### Dummy and background preservation — FAIL

- The source already has multiple flat yellow and olive colour regions. These should have been preserved exactly. The output adds colour variation and softens boundaries throughout all three heads and necks.
- Uncovered forehead examples: (288,500), RGB (250,220,0) → (247,210,3); (760,500), (250,220,0) → (253,214,3). Back head (1240,500), (255,240,60) → (254,231,66).
- Neck examples: (288,680), (150,120,0) → (164,122,1); (760,700), (150,120,0) → (160,118,1); (1240,680), (150,120,0) → (162,120,1).
- All **32,400 original back-dummy pixels** within x1140–1359, y450–739 changed, although this moustache should leave that view entirely untouched.
- Using the approximate moustache exclusion described above, **94,124/94,125 remaining original dummy pixels changed**.
- All **1,472,364 original background pixels changed**. There are zero exact #FF00FF pixels anywhere in the output. At (0,0), background becomes RGB (242,15,240); at (100,100), (252,4,249).

### Grid, palette, and profile — FAIL

- Output has **29,066 distinct RGB colours**. None of the five exact required new colours (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0, #24161f) occurs anywhere.
- Pixels are softened and textured instead of uniform 10×10 blocks. The intended grid cell x268–277, y592–601 contains 95 distinct colours; side cell x828–837, y592–601 contains 94. The approximate moustache top at y584 does not align with required y582.
- In side view there is no visible forehead hair or detached floating band. However, five approximate moustache pixels at x848, y602–606 lie on original magenta immediately beyond the face profile. Strict profile preservation therefore fails too.
- The front moustache is visually balanced with downturned ends, but exact symmetry and a uniform one-block outline are not established by this softened rendering.

## What worked

The raw image is RGB, **1536×1024**. Front / right-facing side / back order and approximate layout remain recognizable. It depicts a thick grey moustache with downturned ends, no independent chin beard, no head hair, no body, and no clothing. No moustache is visible in the back view. These visual successes do not compensate for the coordinate and preservation failures.

Raw output SHA-256: `7853a448ad5cb224cf565aeefc66819be9e251cf3066d1b4eca658c5bb18bc38`. Byte equality with the built-in tool's saved PNG was verified. Retained as the requested single raw attempt, not accepted as a compliant sheet.
