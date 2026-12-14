# t4 image-edit prompts

Tool: built-in `image_gen`, edit mode. Four attempts total. Each attempt supplied the original `head-guide-key2.png` as edit target and `style-ref-r26.png` as style-only reference, in that order. `transparent_background: false`. All retries started from the original guide. No CLI/API fallback or postprocessing.

Selected raw output: attempt 2, copied unchanged to `t4.png`. All four attempts failed strict acceptance and are retained under `rejected/`.

## Attempt 1

```text
Use case: style-transfer (EDIT).
Edit input image 1, head-guide-key2.png, in place. Input image 2, style-ref-r26.png, is STYLE ONLY: copy its chunky pixel clusters, 4 tones per material, big flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline. Do NOT copy any reference character, hairstyle, face, clothing, layout, or proportions.

Produce design t4 "shag" only: the SAME adult man's head in FRONT, right-facing SIDE profile, and BACK views, exactly on the three existing yellow mannequin heads. Heavy layered shag: thick fringe swept to one side over one brow, choppy layers flaring out at cheeks and flicking up at ends, ragged at nape. Adult male long face, soft jaw, low calm brows, closed relaxed mouth, tired but kind eyes. Big stylized hair at least 1.4x the guide head width, clear locks and a one-art-pixel dark outline. Back is hair only. Front has full face; right profile has one eye, brow, nose, mouth. Consistent hairstyle through all three views. No accessory needed.

CRITICAL PRESERVATION:
Keep input 1 canvas exactly 1536x1024 and its flat #FF00FF background. Keep all three mannequins exactly at their current positions and sizes and FRONT / RIGHT PROFILE / BACK order. Preserve the large empty magenta area above them. Do not zoom, recenter, resize, or redraw the bodies.
Paint over EVERY yellow pixel belonging to skull, face, ears, jaw (including yellow/olive guide outline) with skin or hair. The HEAD ENDS AT THE JAW. Close chin and jaw with #24161f outline; in profile close jaw and back of skull; back ends at hairline/base of skull.
The yellow NECK IS NOT PART OF THE HEAD. Keep neck, shoulders, chest and arms pixel-for-pixel unchanged, in their original yellow tones. NO skin on neck, NO neck shading, NO added neck outline, NO shadow under chin. Only hair may overhang the original yellow neck or shoulders. Original skull runs approximately y462 through y641; the narrow yellow neck starts around y642. Do not extend skin below the existing jaw.
No clothes, props, ground, labels, or extra characters.

PIXEL GRID: all drawn art must use uniform hard-edged 10x10 image-pixel blocks on the existing guide grid, including facial details. Guide grid edges align at x=8 modulo 10 and y=2 modulo 10. No subpixels, fine linework, blur, anti-aliasing, gradients, or texture. Match the guide's coarse pixel scale; do not make a higher-resolution face.

EXACT DRAWING PALETTE ONLY:
Skin: #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly.
Hair: neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0 only.
Iris #20c040; eye white #ffffff; lashes, brows and ALL outlines #24161f; lips #a04848.
No yellow, gold, olive, or other colors in any newly drawn area. Original yellow body remains as supplied. Background remains #FF00FF.
```

## Attempt 2

```text
Use case: style-transfer (EDIT).
Edit input image 1, head-guide-key2.png, in place. Input image 2, style-ref-r26.png, is STYLE ONLY: copy its chunky pixel clusters, 4 tones per material, big flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline. Do NOT copy any reference character, hairstyle, face, clothing, layout, or proportions.

Produce design t4 "shag" only: the SAME adult man's head in FRONT, right-facing SIDE profile, and BACK views, exactly on the three existing yellow mannequin heads. Heavy layered shag: thick fringe swept to one side over one brow, choppy layers flaring out at cheeks and flicking up at ends, ragged at nape. Adult male long face, soft jaw, low calm brows, closed relaxed mouth, tired but kind eyes. Big stylized hair at least 1.4x the guide head width, clear locks and a one-art-pixel dark outline. Back is hair only. Front has full face; right profile has one eye, brow, nose, mouth. Consistent hairstyle through all three views. No accessory needed.

CRITICAL PRESERVATION:
Keep input 1 canvas exactly 1536x1024 and its flat #FF00FF background. Keep all three mannequins exactly at their current positions and sizes and FRONT / RIGHT PROFILE / BACK order. Preserve the large empty magenta area above them. Do not zoom, recenter, resize, or redraw the bodies.
Paint over EVERY yellow pixel belonging to skull, face, ears, jaw (including yellow/olive guide outline) with skin or hair. The HEAD ENDS AT THE JAW. Close chin and jaw with #24161f outline; in profile close jaw and back of skull; back ends at hairline/base of skull.
The yellow NECK IS NOT PART OF THE HEAD. Keep neck, shoulders, chest and arms pixel-for-pixel unchanged, in their original yellow tones. NO skin on neck, NO neck shading, NO added neck outline, NO shadow under chin. Only hair may overhang the original yellow neck or shoulders. Original skull runs approximately y462 through y641; the narrow yellow neck starts around y642. Do not extend skin below the existing jaw.
No clothes, props, ground, labels, or extra characters.

PIXEL GRID: all drawn art must use uniform hard-edged 10x10 image-pixel blocks on the existing guide grid, including facial details. Guide grid edges align at x=8 modulo 10 and y=2 modulo 10. No subpixels, fine linework, blur, anti-aliasing, gradients, or texture. Match the guide's coarse pixel scale; do not make a higher-resolution face.

EXACT DRAWING PALETTE ONLY:
Skin: #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly.
Hair: neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0 only.
Iris #20c040; eye white #ffffff; lashes, brows and ALL outlines #24161f; lips #a04848.
No yellow, gold, olive, or other colors in any newly drawn area. Original yellow body remains as supplied. Background remains #FF00FF.

STRICT EDIT CORRECTION: Treat image 1 as a fixed sprite sheet with a protected body/background, not as inspiration for a redraw. Preserve the exact source pixels outside the heads and hair. The yellow body shapes, shoulder tops at y652, arms, chest, shading and bottom edge at y832 MUST remain exact. The previous failure repainted and blurred the bodies, lowered the chin and changed the pixel lattice; avoid that entirely. Keep face jaw closure within the original skull area ending y642, leaving yellow neck visible below. Draw discrete perfectly square 10x10 blocks; every feature is an integer number of those blocks, with no intermediate edge pixels. Background must be exactly flat #FF00FF, not textured or dithered. Right view is a true 90-degree profile. Keep hair clearly a layered shag, not a long mane. Preserve input 1's pixel positions and resolution exactly.
```

## Attempt 3

```text
EDIT the FIRST image head-guide-key2.png. Use SECOND image style-ref-r26.png solely for chunky pixel-cluster drawing style; do not copy characters, faces or hairstyles. This is a precision head-only edit on a fixed 1536x1024 sprite sheet.

Keep first image's magenta #FF00FF background and yellow mannequin necks/bodies EXACTLY unchanged at their original coordinates. Do not regenerate them. Retain all original yellow pixels below the jaws, including neck shading and shoulder geometry. No skin, outline or shadow on neck. Only shag hair can overhang neck/shoulder. Original head area ends at y642. Close the skin chin/jaw above that boundary with dark outline; side view also close rear skull; back ends at hairline/base of skull. Replace every yellow head/skull/ear/jaw pixel including old head outlines. Add no clothes, props, ground or text.

Draw t4 "shag": same adult man in the three guide heads, FRONT / SIDE FACING RIGHT / BACK. Long face, soft jaw, low calm thick brows, tired kind small eyes, relaxed closed mouth. Thick heavy layered shag with one-sided swept fringe over one brow; choppy cheek-level layers flare out and flick upward, ragged nape. Big clear locks with highlight bands, hair at least 1.4 times head width. Front full face with brows/eyes/nose hint/mouth; true side profile one eye/brow/nose/mouth; back hair only.

Render as STRICT LOW-RES PIXEL ART: every single art pixel is a solid untextured 10x10 image-pixel square matching the first image lattice x=8 mod10, y=2 mod10. Faces use the SAME coarse blocks as hair and bodies. Dark outline exactly 10 image pixels thick. Zero blur, zero antialiasing, zero gradients, zero dither or texture. Preserve canvas size, large top empty area, guide head scales and positions.

Use ONLY these exact solid colors for new art:
Skin #ecc69f #dfab7d #a16353 #673333 (last sparingly).
Hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0, neutral grey.
Irises #20c040, whites #ffffff, lips #a04848.
ALL outlines, lashes and brows #24161f.
No accessories. No yellow/gold/olive in new head art; existing yellow body pixels unchanged.
Prioritize unaltered original yellow neck/body and perfectly crisp large pixel squares over extra facial or hair detail.
```

## Attempt 4

```text
Make a LOCAL EDIT of head-guide-key2.png (FIRST attached image). Keep the entire source canvas and all source pixels except the bald heads and the new hair silhouettes. SECOND attached image style-ref-r26.png is ONLY an illustration style reference for bold chunky locks, four-tone materials, dark thick outlines and small eyes; NEVER reproduce its character designs or its fine pixel scale.

Design t4 only, "shag": adult MAN with a long face, soft jaw, low calm thick brows, tired kind eyes, closed relaxed mouth. Heavy layered shag with a thick fringe swept to one side over one brow, choppy layers flaring out at cheeks and flicking up at tips, ragged nape. Broad stylized hair >=1.4x head width, bold locks with highlight bands. SAME character and hairstyle in front / right-facing side profile / back, placed directly on those three source heads. Full features in front; exactly one eye and profile nose/mouth in side; hair only in back.

Do not change mannequin placement or size. Source canvas 1536x1024. Keep flat source #FF00FF. Do not shift the bodies down: body bottom MUST stay at original y832, shoulder tops at original y652, head/neck junction at original y642. Maintain original yellow shoulders, chest, arms and NECK pixel-for-pixel. Neck stays YELLOW, with absolutely no added skin, outline, shading or chin shadow. Do not redraw or smooth any body pixels. Only hair may hang over yellow neck/shoulder.
Replace ALL yellow skull/face/ears/jaw pixels, including their old yellow outlines. Close the skin chin and jaw using dark outline above the neck boundary, no skin below original jaw. Profile closes at jaw and rear skull; back closes at hairline/base of skull. No clothes, props, floor, text, accessories.

Render all NEW ART on the EXACT source 10x10 IMAGE-PIXEL square grid (grid x8 mod10, y2 mod10). Hair, face, eyes and outlines all use the SAME coarse pixel size. A feature cannot be thinner than 10 pixels. Outline 1 art pixel thick. Entire squares each a single flat exact RGB color. No softened edges, no antialiasing, no noise or texture, no gradients. Use only these colors for new art:
Skin: #ecc69f #dfab7d #a16353 #673333 (deepest sparingly).
Hair: neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0.
Iris #20c040. Eye white #ffffff. Lips #a04848.
Outlines/lashes/brows #24161f.
Never put yellow, gold or olive in the heads. Keep original yellow only in original neck and body.
This is a fixed-template pixel-art edit: retain the original file's unmodified lower bodies, flat background, exact dimensions and coordinates.
```
