# t4 run 2 — exact image-edit prompts

Tool: built-in `image_gen`; four attempts, no CLI/API fallback. Each call attached `head-guide-key2.png` as edit target and `style-ref-r26.png` as style-only reference, in that order. `transparent_background: false`. Every retry started from the original guide. No image postprocessing was performed.

All four attempts were rejected because the front chin extended below the original jaw onto the original neck area. No attempt was selected as `out/t4.png`. Raw outputs are preserved as `out/rejected/t4-run2-attempt-N.png`. The earlier `out/rejected/t4-run1/` directory was not modified.

## Attempt 1

```text
Use case: precise-object-edit. EDIT the FIRST attached image, head-guide-key2.png. The SECOND attached image, style-ref-r26.png, is STYLE-ONLY: use its chunky clusters, bold hair locks/highlight bands, four tones per material, small eyes, thick brows and dark outline. Do not copy any of its characters, hairstyles, faces, clothes or composition.

Design t4 "shag" ONLY. Draw the same adult man's head directly over the three existing yellow heads, in FRONT / SIDE FACING RIGHT / BACK order. Heavy layered shag, thick fringe swept to one side over one brow, choppy layers flaring at cheeks with upturned ends and a ragged nape. Broad stylized hair at least 1.4 times the guide head width, distinct large locks, 1-art-pixel dark outline. Adult man with a narrow long-looking face, soft jaw, low calm brows, tired kind eyes, closed relaxed mouth. Make the face look long by NARROWING the jaw within the existing head, NEVER by making it taller or lowering the chin. Front has full face with eyes/brows/nose hint/mouth; true right profile has one eye/brow/nose/mouth; back hair only. Consistent hairstyle across all three views.

MANDATORY JAW LIMIT: In the FRONT view, the guide's final jaw outline occupies y=632..641. Put the dark chin outline ON THAT EXISTING ROW, not below it. All skin must end above this outline. Front yellow NECK begins y=642: absolutely NO skin, jaw outline, chin shadow or face drawing on any of those neck pixels. In particular, do NOT move the chin down two art pixels to y=660. The yellow head is the complete allowed vertical face height. Its jaw row is an immovable hard stop. In the SIDE view follow the original diagonal jaw contour and close at the original jaw and rear-skull boundary: no skin or face outline on any yellow neck pixel. Keep the exposed yellow neck exactly unchanged in both views. Only actual grey hair may hang over neck/shoulder; no dark chin shadow disguised as hair. Back ends at hairline/base of skull.

Keep the ORIGINAL canvas 1536x1024, exact original sprite positions, sizes, shoulder and body shapes. Preserve every original yellow neck, shoulder, chest, arm and body pixel; never redraw the bodies. Keep the exact flat #FF00FF background and the large empty upper area. Change ONLY yellow skull/face/ears/jaw and new hair silhouette. Replace every yellow HEAD pixel including old head outlines with skin/hair/dark outline. Do not leave yellow in the head. No clothes, props, ground, text, accessories.

Pixel art on the ORIGINAL grid: all art pixels are exactly 10x10 image pixels, aligned x=8 modulo 10 and y=2 modulo 10. Face details, hair and outline all use the SAME coarse blocks. Solid square blocks, hard edges, zero blur, antialiasing, gradients, texture, dithering or fine subpixel details. This is a local edit of the fixed template, not a rescaled illustration.

Only these exact solid colors may be added:
Skin four tones #ecc69f #dfab7d #a16353 #673333 (last sparingly).
Hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0.
Iris #20c040; eye white #ffffff; lips #a04848.
ALL outlines, lashes and brows #24161f.
No yellow/gold/olive in new art. Existing yellow mannequin neck and body remain untouched.
Before finishing: verify the FRONT CHIN OUTLINE ends at y=641 and the yellow neck starts intact at y=642. Never lengthen the original head downwards.
```

## Attempt 2

```text
EDIT IMAGE 1 IN PLACE. Image 1 is head-guide-key2.png, a fixed 1536x1024 template. Image 2 is style-ref-r26.png, STYLE ONLY, for chunky locks, highlight bands, small eyes, thick brows, four-tone materials and dark outlines. Do not copy its characters, haircuts or faces.

HARD GEOMETRIC CONSTRAINT, MOST IMPORTANT: Draw the FRONT chin outline at y=632 through y=641, centered x=288. There must be ZERO face/skin/face-outline pixels at y>=642. Keep the guide's entire yellow neck visibly intact, exactly its current height, beginning at y=642. Fit ALL facial anatomy above that cutoff. Place the closed mouth higher, around y=602..611, and chin skin y=612..631. Do not place the mouth or chin down near the shoulders. The face may look long only through a narrower jaw, never greater height. Right-facing SIDE jaw must likewise stay on its original contour, no skin/outline/shadow on its yellow neck. The original guide head boundary is absolute. Close both jaws inside their original yellow head boundaries.

Replace ONLY the yellow HEADS and add the hairstyle. Every yellow head pixel, including skull, ears, jaw and outline, must become skin/hair/dark outline. Keep the yellow NECKS, shoulders, chest and arms pixel-for-pixel intact. Hair alone may overhang neck/shoulder. No added skin, outline, shading or shadow on neck. Keep exact source positions, scale, canvas, and flat #FF00FF background; leave the large blank upper region. No clothes, props, floor, text or accessory.

Design t4 "shag": same adult man in FRONT, SIDE FACING RIGHT, BACK. Heavy layered shag, thick fringe swept to one side over a brow, cheek-flaring choppy layers and upturned tips, ragged nape. Hair >=1.4x head width, large flowing locks and highlight bands, 10px dark outline. Narrow long-looking adult male face WITHIN THE ORIGINAL HEAD HEIGHT, soft jaw, low calm brows, tired kind small green eyes, CLOSED LEVEL RELAXED mouth. Front full face; side one eye/brow/nose/mouth; back hair only.

Draw on the guide's 10x10 image-pixel grid, edges x=8 mod10/y=2 mod10. All face details and hair use the same large square blocks. Strict flat pixel art, no antialias, blur, fine lines, gradients, texture or dithering. Exactly these added colors: skin #ecc69f #dfab7d #a16353 #673333; neutral hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye white #ffffff; lips #a04848; ALL outlines/lashes/brows #24161f. No yellow/gold/olive in new art. Preserve original yellow below head.

The chin must terminate in the ORIGINAL y632..641 row. Leave the neck below it yellow. DO NOT LOWER THE CHIN.
```

## Attempt 3

```text
Precisely EDIT head-guide-key2.png, first image. Keep the existing yellow mannequin bodies and necks completely unchanged. Paint only their heads. The second image style-ref-r26.png is style-only, not a character or composition to copy.

CRITICAL: Fit the faces INSIDE the yellow head shapes. In front view, the chin closes exactly on the guide jaw row y632–641, ABOVE the narrow exposed yellow neck. Keep that whole yellow neck visible and unpainted. Do not extend the face down to the shoulders. Front chin center is (288,636), not (288,660). Front mouth belongs around (288,606), nose around (288,586), eyes around y552. Every pixel at x258..317, y642..661 is protected original yellow neck: no skin, outline or shadow may touch it. In side view fit skin and jaw outline INSIDE the original yellow head too, preserving the original diagonal jaw and yellow neck. Draw a closed dark jaw outline on the head side of the boundary, never below it.

Draw t4: adult man, soft narrow jaw, long face achieved ONLY by narrowing it, calm low thick brows, tired kind green eyes, level closed relaxed mouth. Heavy layered shag with thick sideways fringe over one brow, choppy cheek-level layers flaring out and flicking up, ragged nape. Big clear grey locks with highlight bands; hair at least 1.4x the original head width. Same head design front / right profile / back; back hair only. In right profile show one eye, brow, nose and mouth. Hair may hang over neck/shoulder, but facial skin/outline/shadow never may.

Retain exact 1536x1024 canvas, flat #FF00FF, every mannequin position/scale, original shoulders/chest/arms, empty top space. Replace all yellow skull/face/ears/jaw with skin or hair including old outline. No yellow/gold/olive in new art. No clothes, props, floor, labels or accessories. Do not redraw protected bodies/background.

Style: crisp chunky game pixel art inspired by reference 2's drawing method only. EVERY art pixel is a flat 10x10 image-pixel square matching the guide grid x8 mod10/y2 mod10. Thick one-art-pixel outline. No antialias, blur, fine details, gradients or texture. Exact colors only: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lips #a04848; all outlines, brows and lashes #24161f.

The neck is a PROTECTED MASK: leave its original yellow pixels unchanged. The front jaw closes on y632–641, with no part below this row.
```

## Attempt 4

```text
Local pixel-art EDIT of first image head-guide-key2.png, with second image style-ref-r26.png used ONLY as drawing-style reference. Preserve the first image as the fixed base, including its 1536x1024 canvas, magenta #FF00FF background, all yellow necks and bodies, exact positions and scale.

Paint t4 heads onto the yellow skulls. The most important requirement is a HIGH CHIN: the front chin must sit one full art pixel ABOVE the shoulder tops and immediately above the ORIGINAL narrow yellow neck. CLOSE THE CHIN AT Y632–641. Skin stops at y631. The original neck at y642–661 stays yellow. Leave TWO FULL 10px ROWS OF EXPOSED YELLOW NECK beneath the jaw before it widens into the torso. Do not draw the chin at shoulder level. Fit all features higher within the skull: eyes at y542–551, nose y572–591, mouth y602–611, chin skin y612–631, chin outline y632–641. Keep this front face vertically compact; suggest the requested long adult face solely with a narrow soft jaw. Do not lengthen the face downward. Side skin/outline must also remain entirely inside the original yellow head contour, ending on its original jaw, never overlapping yellow neck. No skin, facial outline, shadow or added shading on ANY neck pixels. Only actual hair can overhang the neck.

Same adult MAN in front, right-facing side profile, back. Low calm thick brows, tired kind green eyes, closed straight relaxed mouth, narrow soft jaw. Heavy layered SHAG hairstyle: thick fringe swept to one side over a brow; choppy cheek-level layers flare out and flick upward at tips; ragged nape. Big neutral-grey hair >=1.4 times head width, bold flowing locks and highlight bands, 10px dark outline. Front full face; profile one eye, brow, nose, mouth; back hair only. Do not copy reference characters or hairstyles.

Replace all yellow skull/face/ears/jaw pixels, including original head outline, with skin or hair. Preserve yellow neck/shoulder/chest/arm pixels exactly. No clothes, accessories, props, floor, labels or extra subjects. Do not move or resize bodies, heads or canvas.

Strict 10x10 image-pixel square blocks everywhere, aligned with guide x8 mod10/y2 mod10. Uniform coarse pixel size on face and hair. Flat exact colors, hard edges; no antialiasing, blur, gradient, texture, noise, dithering or fine details. Skin #ecc69f #dfab7d #a16353 #673333; neutral hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lips #a04848; ALL outlines/lashes/brows #24161f. No yellow/gold/olive in new art. Preserve original yellow only in necks and bodies.

Final geometry check: front chin outline at y632–641, then original yellow neck visible at y642–661. The original head's bottom edge is the absolute cutoff.
```

