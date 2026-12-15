# ea — Attempt 1 inspection

Status: **fails strict acceptance; raw single attempt retained as requested.** Exactly one built-in image-tool call was made. No retry, resize, palette snapping, compositing, or cleanup was performed. `ea.png` is a byte-for-byte copy of the tool output, RGB PNG, 1536 × 1024. SHA-256: `8ef3784bc017bf5e59be330db4c3c157f35f3d30c7c740d05c6d3b8096730f65`.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full (including its hair section). Applied BRIEF9's ear exception to the hair-only restrictions. The user's one-attempt limit and `out/` destination supersede the briefs' retries and `codex9/` destination. Image 1 was the guide, image 2 the style-only reference, image 3 the placement map. The exact submitted prompt is in PROMPTS-ea.md under Attempt 1.

All coordinates below are zero-based, inclusive unless a dimension is stated. Measurements compare decoded RGB pixels at their original coordinates, with no alignment correction. Approximate visual boundaries are labelled as such because the generated image has texture and softened edges.

## Critical failure: the dummy and background were repainted

1,572,843 of 1,572,864 image pixels changed (99.998665%); only 21 remain exact. Of the 100,500 original non-background pixels, 100,479 changed. This includes legitimate ear coverage, but uncovered forehead and neck samples independently establish the failure. Every one of the 1,472,364 original background pixels also changed (some are legitimately covered by ears).

The original guide itself contains eight colours, including existing yellow highlights and olive shading. Those existing blocks should have stayed exactly as supplied outside ear coverage. The output instead introduces mottled texture and colour shifts throughout:

| Uncovered region | Changed / total pixels | Example original → output RGB |
|---|---:|---|
| Front forehead x238–337, y482–521 | 4,000 / 4,000 | (288,500): (250,220,0) → (245,212,2) |
| Front neck x258–317, y662–721 | 3,600 / 3,600 | (280,680): (150,120,0) → (162,125,2) |
| Side neck x738–797, y672–721 | 3,000 / 3,000 | (760,690): (150,120,0) → (160,123,1) |
| Back neck x1218–1277, y662–721 | 3,600 / 3,600 | (1240,680): (150,120,0) → (159,123,1) |
| Bottom strip x0–1535, y960–1023 | 98,304 / 98,304 | (100,980): (255,0,255) → (250,3,249) |

The bottom strip contains no visible new object, but it does not remain the required exact background. At (0,0), #ff00ff became (238,14,240). There are zero exact #ff00ff pixels anywhere in the output.

## BRIEF8 landmark audit

The bars and squares remain visually recognizable and unobstructed by ears, but **none of the eight landmark rectangles is preserved exactly**. They were textured/recoloured; visibility alone is not compliance.

| Landmark rectangle | Changed / total | Example output RGB (original was 150,120,0) |
|---|---:|---|
| Front left brow x248–277, y532–541 | 300 / 300 | (250,535): (129,97,2) |
| Front right brow x298–327, y532–541 | 300 / 300 | (300,535): (127,100,0) |
| Side brow x798–827, y532–541 | 300 / 300 | (800,535): (142,106,1) |
| Front left eye x248–277, y552–581 | 900 / 900 | (250,555): (145,110,0) |
| Front right eye x298–327, y552–581 | 900 / 900 | (300,555): (147,110,3) |
| Side eye x798–827, y552–581 | 900 / 900 | (800,555): (139,104,1) |
| Front mouth x268–307, y602–611 | 398 / 400 | (270,605): (168,131,0) |
| Side mouth x828–847, y602–611 | 200 / 200 | (830,605): (157,120,1) |

No coloured eyes, brows or mouth were copied from the placement map. No added ear visibly enters the front central facial columns x238–337 at/below y521 or the side facial region right of x788. This placement is visually correct, while exact dummy-pixel preservation fails.

## Ear design and attachment

- The sheet contains only the requested ea ear design over the three dummies, in front / right-facing side / back order. No hair, face rendering, beard, body, clothes, accessory or text was added. The original dummy silhouettes remain in approximately the same locations, but pixel-exact size/position preservation cannot be claimed after this repaint.
- The ears are clearly long and pointed, sweeping upward/outward in front/back and upward/left (backward) in the right-facing profile. Tips begin around y453, 99 pixels above the eye-square top y552, and lie outside the skull outline. Dark tip pixels were measured in these local windows: front left x118–137,y453–471; front right x428–449,y453–471; side x620–639,y453–471; back left x1079–1097,y453–471; back right x1388–1409,y453–471. These are tip-window bounds, not entire-ear bounds.
- The front ears extend approximately y453–602/609, versus the source ear region about y542–591: roughly three times the source's 50-pixel vertical span. This supports the requested long-ear scale, but is a bounding-span comparison, not a measured anatomical centreline length. Tips overshoot the prompt's suggested y472–481 by about two blocks; BRIEF9 itself only requires them well above the eyes.
- Ears appear complete with outlined lobes and tips. Back views use simpler modelling than front interiors. Ear roots overlap the existing protrusions rather than floating. In the side root rectangle x708–737,y552–591, there are zero magenta-like pixels (R>200, B>180, G<60); visual inspection also shows continuous attachment to the skull. The side root reaches roughly x737, so it remains clear of the x798–827 eye column.
- Front symmetry is imperfect. The approximate outer extents are x118 and x449, whose midpoint is 283.5 rather than the specified boundary axis x288. Their distances from the centre boundary are about 170 and 162 pixels respectively. The left/right interiors and lobes also differ. This is a visible symmetry weakness even allowing for softened boundary estimates.

## Palette, grid and style failures

- The image has **46,104 unique RGB colours**. There are **zero exact pixels** of each prescribed new-layer colour: #ecc69f, #dfab7d, #a16353, #673333 and outline #24161f. The ears visually use a warm light-to-dark skin ramp, but do not satisfy the exact four-tone palette or exact outline colour.
- The ear shapes use coarse stepped clusters broadly resembling the style reference, but their pixels are textured and softened rather than solid 10×10 blocks. On the required grid (boundaries x=8+10n, y=2+10n), the block x148–157,y512–521 contains 98 different colours; x188–197,y552–561 contains 89; x668–677,y542–551 contains 77. A valid flat block would contain one. Thus hard-edge, no-blur, no-antialiasing and uniform-block requirements fail.
- Top ear edges start around y453 rather than the required grid boundary y452. Outline width is only approximately one art pixel and is not reliably grid-exact. No cleanup was applied to hide these deficiencies.

The raw image is useful as a shape proposal but is **not a compliant compositable layer sheet**. The principal blocker is full-sheet repainting, including the protected olive marks; palette and block-grid violations are additional blockers. No second attempt was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/ears.md)

Attempt 1 of 1. Long elf ears sweeping up and back, tips at y453 (about 10 blocks above the eye squares), about 3x the dummy ear, same in all three views, roots on the ear bumps. Weaknesses: right ear one block narrower/shorter than the left; a few small specks on the old head outline; one olive cell inside the side ear near (673,572); side-view ear sits on the back rim of the skull (2-4 blocks behind a realistic ear position). Dummy re-rendered as always (keyed out).
