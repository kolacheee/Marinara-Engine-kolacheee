# Attempt 1

Tool: built-in image_gen. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Asset type: hj "halo" HAIR-ONLY game sprite sheet, three views of the SAME hairstyle.

INPUTS: Image 1, head-guide-key4.png, is the EDIT TARGET and immutable positioning/dummy guide. Edit this image. Image 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four-tone sculpted locks with highlight bands and dark outlines. Do not copy its characters, hairstyles, bodies, faces, clothing or palette.

Preserve the 1536x1024 canvas, flat opaque #FF00FF background, and original three heads at exactly their existing pixel coordinates and sizes: FRONT at left, right-facing SIDE in middle, BACK at right. Draw only the hairstyle and its blue cloth band ON those existing heads. Preserve every uncovered source pixel of the yellow heads and dark olive neck stubs, including the existing guide's colour regions; do not repaint, shade, outline or redesign the dummy. Existing olive landmark marks are registration marks, not an invitation to draw a face.

DESIGN hj "halo": a huge, round, continuous mass of tight spiral curls, far wider and taller than the head, pushed back from the forehead by a broad BLUE cloth band. Curls must read as densely packed tight spirals with curved stepped highlight bands and shadow centres, within a unified rounded halo, not disconnected puffs. The curls touch the head all the way round with no gaps. Ears covered by hair. Forehead clear above the brows. In FRONT, band runs straight across the forehead, horizontal, level and centred on x = 288. The front hairstyle is symmetric about x = 288, including silhouette and band. In SIDE, the band lies flat on the skull from the forehead over the crown, following and touching its contour along its whole length, never standing up or floating. Hair's front edge contacts the forehead continuously: no magenta gap, no detached band or fringe. Show the same enormous round curl mass in BACK, fully covering the back of the skull with no yellow skull showing through; retain any uncovered neck exactly. Cover the whole top and back of the skull in all views, down to the hairline, with no yellow islands above the hairline.

MANDATORY EXACT PIXEL LANDMARKS (inclusive coordinates, origin top-left):
- BROW BARS, dark olive #967800: FRONT x 248-277 and x 298-327, y 532-541; SIDE x 798-827, y 532-541. Keep every one of these existing pixels VISIBLE AND UNTOUCHED.
- EYE SQUARES, dark olive #967800: FRONT x 248-277 and x 298-327, y 552-581; SIDE x 798-827, y 552-581. Keep every one of these existing pixels VISIBLE AND UNTOUCHED. Do not turn them into eyes.
- MOUTH BAR, dark olive #967800: FRONT x 268-307, y 602-611; SIDE x 828-847, y 602-611. Keep every one of these existing pixels VISIBLE AND UNTOUCHED. Do not turn them into mouths.
- hj has NO brow-covering fringe. The lower edge of hair AND band over the forehead stays at least ONE 10-pixel art block above the brow bars: NOTHING of the hair or band at or below y = 521 between x 238 and 337 in FRONT, or right of x = 788 at those rows in SIDE. On the guide's grid, end the forehead hair/band no lower than row y = 511, leaving the full y 512-531 strip clear. Temples and sideburns can extend lower only at the sides outside the eye columns. Keep all landmark rectangles above intact.
- All hair remains above y = 960. Any hanging hair must be one complete unbroken shape, no shoulder-shaped cut-outs or arbitrary straight cutoffs, with outlined tips.

PIXEL CONSTRUCTION: every art pixel is a uniform 10x10 image-pixel square aligned with the guide's existing grid (grid boundaries x = 8 modulo 10, y = 2 modulo 10). Hard square stepped edges; no antialiasing, blur, gradients, texture noise, subpixel marks or varying pixel sizes. Sculpt curls with chunky clusters and four grey tones. Exactly one art pixel (10 image pixels) of dark outline around the hair and where it contacts the dummy.
EXCLUSIVE ADDED PALETTE: hair #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; outline #24161f; cloth band blues #183080, #2848c0, #6088f0. No other new colours, no new yellow/gold/olive/skin/green.
Do not add faces, eyes, brows, nose, mouth, drawn ears, skin, beard, body, shoulders, clothes, props, ground, text, labels or extra designs. The pre-existing dummy and registration marks remain unchanged wherever not legitimately covered by hair; all specified landmarks remain completely uncovered. Output only the edited hj sheet.
```

# Attempt 2

Tool: built-in image_gen. Exactly one image-tool call in this run. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. Previous-design reference: `out/rejected/hj-attempt1.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Asset type: hj "halo" HAIR-ONLY game sprite sheet, three views of the SAME hairstyle.

INPUT ROLES:
Image 1, head-guide-key4.png, is the EDIT TARGET. Edit this image, preserving its exact canvas, head geometry, locations, uncovered dummy pixels, and landmark marks.
Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four-tone locks with stepped highlights and dark outlines. Do not copy its characters, hairstyles, bodies, faces, clothes or colours.
Image 3, out/rejected/hj-attempt1.png, is the previous rejected hairstyle reference. Retain its huge round mass of densely packed tight outlined spiral curls, overall scale, ears covered, and hair touching the head all around. Correct its front band arch, left-shifted front mass, and protruding side curls. Do NOT copy its dummy pixel drift or texture. The actual edit base is Image 1.

HIGHEST PRIORITY CORRECTION — FRONT BAND:
Draw a STRAIGHT, LEVEL, HORIZONTAL broad blue cloth band across the upper yellow forehead. Both its TOP AND BOTTOM edges are perfectly horizontal pixel rows from left end through centre to right end. Same top y at left, centre and right; same bottom y at left, centre and right. It is a horizontal rectangular strip, NOT an arch, tiara, chevron, curved headband or peaked crown. Place it symmetrically about x = 288, NOT x = 283. Target the rectangular outer band including outline at x 218-357, y 472-511, with the blue interior at x 228-347, y 482-501. Its left and right ends join the surrounding hair; neither end drops down. Keep the entire lower edge including outline no lower than y = 511. The strip lies on the upper forehead, with clear yellow forehead below it and above the brows. Keep its long edges absolutely level even though the curl silhouette above it is round.

HIGHEST PRIORITY CORRECTION — FRONT CURL MASS:
Centre the entire huge round curl mass on x = 288, NOT x = 280. Mirror the front silhouette, curl placement and band about the vertical guide axis x = 288. Equal left and right extent at each corresponding row; balanced volume on both sides. Retain the previous attempt's big round silhouette, dense tight outlined spirals with curved stepped highlight bands and dark centres, continuous mass touching the head all around, and covered ears. Do not turn the curls into smooth waves or loose puffs.

HIGHEST PRIORITY CORRECTION — RIGHT-FACING SIDE:
The blue band lies FLAT ON the original skull from the upper forehead over the crown, continuously touching the skull. The side band may follow the skull's curve but cannot stand up, float, or protrude in front of the forehead. Keep the curls pushed BACK behind this band. NO curls to the right of the forehead or face profile; remove the previous attempt's projecting curls on the right of the side head. No magenta slit between hair/band and forehead. At and below y = 521, nothing of hair or band right of x = 788. Curls may extend backwards and upwards to form the same huge round mass.

PRESERVE THE GUIDE:
1536x1024 canvas, flat opaque #FF00FF background, same three original dummy heads at the exact same sizes and coordinates: FRONT left, SIDE facing right middle, BACK right. Draw only hj hair and its blue cloth band. Preserve every uncovered source pixel of the yellow heads and dark olive necks EXACTLY, including the guide's pre-existing colour regions. Do not repaint, shade, outline or redesign the dummy. Olive marks are registration marks, not a drawn face. No new eyes, brows, nose, mouth, ears, skin or beard. No body, shoulders, clothes, props, ground, text, labels or extra designs.

EXACT LANDMARK COORDINATES FROM BRIEF8 (inclusive image pixels, origin top-left):
- BROW BARS: FRONT x 248-277 and x 298-327, rows y 532-541; SIDE x 798-827, rows y 532-541. Existing dark olive #967800 marks stay fully visible and pixel-for-pixel UNTOUCHED.
- EYE SQUARES: FRONT x 248-277 and x 298-327, rows y 552-581; SIDE x 798-827, rows y 552-581. Existing dark olive #967800 marks stay fully visible and pixel-for-pixel UNTOUCHED.
- MOUTH BAR: FRONT x 268-307, SIDE x 828-847, rows y 602-611. Existing dark olive #967800 marks stay fully visible and pixel-for-pixel UNTOUCHED.
- No brow-covering fringe. Nothing of the hair at or below y = 521 between x 238 and 337 in FRONT, or right of x = 788 at those rows in SIDE. Hair and band over the forehead end no lower than y = 511, leaving rows y 512-531 clear. Temples and sideburns can descend only at the sides outside the eye columns. FRONT is symmetric about x = 288.
- All hair stays above y = 960.

HAIR COVERAGE AND THREE-VIEW CONSISTENCY:
Huge round halo, far wider and taller than the head, made of tight outlined spiral curls. Curls contact the head all the way round with no gaps, all ears covered, forehead clear above the brows. Whole top and back of skull covered down to the hairline, no yellow islands showing above the hairline. In BACK cover the whole back of the yellow skull with one solid round curly mass, no yellow skull visible. Preserve any uncovered neck. Same hairstyle and volume in all three views. Hair is complete and unbroken, no gaps or shoulder-shaped cut-outs, outlined ends rather than a straight cut-off.

PIXEL CONSTRUCTION AND PALETTE:
Every art pixel is a uniform 10x10 image-pixel square on the guide grid: boundaries x = 8 modulo 10, y = 2 modulo 10. Hard stepped edges, no antialiasing, blur, gradients, texture noise, subpixel marks or varying block sizes. Four-tone sculpted grey curls, 10-image-pixel dark outlines around hair and where it contacts the dummy.
Only added hair colours: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline: #24161f. Only band blues: #183080, #2848c0, #6088f0. No other added colours, no new yellow, gold, olive, skin or green.
Output only the edited hj sheet. Final visual check: the front blue band has two straight horizontal edges, is centred on x = 288, and has bottom edge at or above y = 511; front curls mirror around x = 288; side band touches the skull and no curls protrude to the right of the forehead or face.
```
