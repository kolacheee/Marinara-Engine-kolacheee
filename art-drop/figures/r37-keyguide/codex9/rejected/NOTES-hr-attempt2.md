# hr — tiefling mane, Attempt 2

**Result: fails the strict acceptance rules.** Saved the sole image-tool result unchanged as `out/hr.png`. Exactly one built-in image-tool call was made in this run; no retry, resizing, palette snapping, compositing or cleanup was performed. The prior prompt history is retained, with the exact new prompt appended under `Attempt 2` in `out/PROMPTS-hr.md`.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full (including its hair section). Applied BRIEF9 where it differs and the user's current one-attempt/output-path constraints. Inputs were attached in order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map only).

## Raw file and measurement method

- Raw output: RGB PNG, 1536 × 1024, matching the guide canvas dimensions.
- SHA-256: `dfad4407d7b6dd46ebb5635b0f1ba1f8a8b9323828a838f66962b369a5ad4fef`.
- All coordinates below are original image pixels, zero-based; ranges are inclusive unless noted. Images were read for inspection only.
- Exact RGB comparisons are definitive. Approximate silhouette measurements use a dark/neutral colour classifier: max(R,G,B)-min(R,G,B) < 65, R < 235, G < 235, B < 245. This includes some incorrectly darkened dummy outline, so those bounding boxes are not a perfect semantic hair segmentation. Visible dummy spans use R > 120, G > 75, B < 80, R > G; dark feature bars are excluded from that classifier. Shape findings were also checked against the displayed result.

## Critical failures

### Dummy and background were repainted

Only **13 of 1,572,864 output pixels** exactly match the guide at the same coordinate, and those are magenta pixels. This is not a pixel-preserving overlay. Exposed head, neck, landmarks and profile were regenerated despite the prompt.

| Coordinate | Original guide RGB | Output RGB | Finding |
|---|---|---|---|
| (288,522) | (250,220,0) | (250,216,3) | Exposed front forehead changed |
| (288,592) | (225,195,0) | (227,193,3) | Exposed front face changed |
| (288,692) | (150,120,0) | (150,111,2) | Exposed front neck changed |
| (768,692) | (150,120,0) | (148,111,1) | Exposed side neck changed |
| (848,548) | (110,90,0) | (26,9,9) | Exposed side outline redrawn nearly black |
| (858,568) | (110,90,0) | (51,18,13) | Exposed side outline changed to a reddish dark |
| (0,0) | (255,0,255) | (238,16,239) | Background changed |

The source already contains several yellow/olive colour blocks. Preservation means retaining those exact blocks, not creating new shading or flattening them. This output does neither correctly. There are only 13 exact #FF00FF pixels in the entire output; the dominant background colour is (250,4,250), occurring 200,704 times.

### BRIEF8 landmark preservation fails at every rectangle

The bars and squares remain recognizable and are broadly visible, but they are neither exact in colour nor faithfully preserved at their edges. No actual eyes or other coloured map features were intentionally drawn. Visual visibility does not meet the unchanged-pixel requirement.

| Landmark | Required rectangle | Pixels exactly unchanged |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 0 / 400 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

For example, (268,537) changes from #967800 to (108,87,5), (308,567) to (107,85,3), and (808,567) to (97,79,4). The output contains zero exact #967800 pixels anywhere.

### Front symmetry and equal face exposure fail

The front face opening is displaced to the left of the requested x288 centre boundary. At y552 and y572, the approximate exposed dummy spans x200–360, midpoint x280.0. At y522 and y532 it is centred at x280.0 as well (x221–339 and x212–348 respectively). At y612 the span is x228–339, midpoint x283.5. The correct mirror mapping is x to 575-x: a left boundary at x200 would require a right boundary at x375, not x360. Thus the right side is more covered in this result; equal cheek exposure is still not achieved.

The outer mane and its tips are also asymmetric. Mirroring the approximate front dark/neutral mask within x60–515 gives 43,768 differing pixel positions; that count includes some regenerated dummy outline and is a diagnostic rather than an exact hair-only measure.

### Two complete 2-block horn-root gaps are not provided

The prompt specified front windows x238–257 and x318–337, y492–511 (20 × 20 pixels each), directly above the outer brow ends. Both have 0 / 400 original pixels preserved, and hair cuts into both windows. At y502, dark hair occupies x244–254 inside the left window and x318–324 inside the right window. The left window centre (248,502) is dark (48,6,24). Neither window is an unobstructed 2-block opening.

The corresponding side window x798–817, y492–511 also has 0 / 400 pixels preserved; at y502 dark hair occupies x804–817 inside it, with (808,502) = (44,5,24). The visible yellow notches are irregular and misplaced, not faithful guide-colour root gaps. No actual horns were drawn.

### Side front edge still projects ahead of the skull

The previously rejected box x850–890, y380–470 is visually free of hair; this particular protruding lock is absent. Its background is nevertheless recoloured (0 / 3,731 pixels unchanged).

The stronger requirement still fails: at y462 the original skull ends at x807, while the connected side hair reaches x847, **40 pixels farther right**. At y472 the original rightmost skull pixel is x817 but the hair still reaches x847 (+30); at y482 it is x827 versus x847 (+20). The box x838–847,y462–471 is visibly dark hair, with (843,467) = (24,1,16). The forehead-side cap therefore extends forward of the original skull staircase even though it avoids the old x850–890 box.

There is no obvious magenta slit between the mane and the skull: contact looks continuous. This is a visual contact pass only, not a pass for the correct front-edge placement. Below y521, the nearly black regenerated face contour must not be mistaken for acceptable preservation or conclusively classified as hair.

### Column containment fails in the side view

Approximate dark/neutral bounds:

| View | Bounds | Required x column | Finding |
|---|---|---|---|
| Front | x68–468, y393–857 | x60–515 | Within column |
| Side | x529–872, y393–860 | x545–1000 | 16 pixels too far left |
| Back | x1033–1433, y409–860 | x1020–1475 | Within column |

At y682, a connected side-hair run begins at x529 and continues through x726. It occupies the forbidden x529–544 region. There are approximately 1,160 dark/neutral pixels in the x516–544 gutter. The art does not visibly cross x528, but it does violate the stricter allowed side column. No dark/neutral art was found in the x1001–1019 gutter or outside the overall left/right allowed extents.

### Palette and hard 10 × 10 blocks fail

The output contains **52,507 distinct RGB colours**, not the four required hair greys plus outline and unchanged guide palette. Of the prescribed hair colours, #3a3a40, #a4a4ae and #d8d8e0 occur zero times; #6e6e78 occurs twice; #24161f occurs once. The result has within-block colour variation and softened/noisy edges despite looking chunky from a distance.

For example, the intended grid block x678–687,y402–411 contains 94 distinct colours; x1198–1207,y602–611 contains 91. These are inspection samples inside the rendered hair, not solid single-colour 10 × 10 art pixels. The one-block hair-outline rule is also not reliably respected.

## Qualitative successes and remaining limits

- The output depicts one recognizable thick, wild grey mane in front, right-facing side and back views, with flowing locks and highlight bands. No horns, blue accessories, new face features, body, clothes, beard or text were added.
- The mane falls past the guide neck bottoms (front/back y722, side y731) to approximately y857–860, with outlined ragged tips. No hair is detected at or below y960. Front locks continue on both sides of the neck; side locks fall behind it; the rear skull and neck are visually covered by one continuous mane without a shoulder-shaped cutout.
- The central front forehead is visually open: at y522 the exposed yellow region includes x238–337. The brow and eye locations are not visibly buried by the mane. This does not rescue the exact landmark, horn-root, palette or symmetry failures.
- Canvas dimensions and view order are correct. Pixel-exact head preservation is decisively false; unchanged proportions/outline cannot be claimed from visual similarity.

This file is retained as the requested raw Attempt 2 deliverable, **not an accepted production sheet**. No second image-tool attempt was made.
