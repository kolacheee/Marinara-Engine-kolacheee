# t5 rerun prompts

This is a rerun of the earlier t5 edit. Tool: built-in `image_gen.imagegen`, edit mode; four attempts total. Every call used original `codex3/t5.png` as input 1 and `style-ref-r26.png` as input 2, strictly a style-only reference, with `transparent_background: false`. No generated attempt or `run1/out/t5.png` was used as the edit target.

Raw attempt 4 is selected for `out/t5.png`. All four raw attempts are retained as `out/rejected/t5-rerun-attempt-N.png`, including the selected result because it does not meet every strict brief requirement. No image postprocessing was performed.

## Rerun attempt 1

Use case: precise-object-edit. RERUN to fix missing FRONT-neck shadow and side outlines. EDIT input 1, codex3/t5.png (1536x1024). Input 2, style-ref-r26.png, is STYLE ONLY for the blocky skin shading, never for character design, palette, bodies or clothes.

Change ONLY the dark olive neck placeholders. Treat every other original pixel as locked and copy it unchanged: faces, chin/jaw, green eyes, silver hair, all hair occlusion, head positions/sizes, outlines and magenta background. Preserve all three views and the full original canvas. The back view is covered by hair and must stay unchanged.

CRITICAL FRONT NECK, left view: paint a CLEARLY DARKER SKIN SHADOW BAND immediately touching the UNDERSIDE of the chin/jaw, across the FULL exposed neck width from left outline to right outline. This is a visible horizontal band of the face's dark skin shade, roughly one to two existing blocks deep, distinctly darker than the lighter skin below. It must not be a uniformly light neck or merely an outline beneath the chin. Below this band, use the face's lighter skin tones.
CRITICAL OUTLINES: on BOTH left and right sides of BOTH the FRONT neck and the SIDE/profile neck, draw a continuous ONE-BLOCK-WIDE dark #24161f outline down the entire visible side boundary, including against the silver hair and against magenta. Keep outlines INSIDE the original stub footprint. These dark edge strips must visibly separate skin from hair/background, not be replaced by brown skin shading. No outline across the bottom.

For the center right-facing SIDE neck, also put a distinctly darker skin band immediately under jaw/skull and lighter skin lower down. Use only the same FOUR skin tones already on THIS character's face; do not borrow skin colors from reference. Remove all olive/yellow/gold placeholder color.
Exact original stub position, silhouette, width and length, with same straight bottom edge (approximately y=723 in both visible necks). Never widen or lengthen necks. No skin outside olive footprint. Leave overlapping hair exactly as it is. No shoulders, collar, clothes or body.
Existing pixel-art grid: 10x10 image-pixel blocks, hard edges, no blur, no antialiasing. Preserve every pixel outside the neck placeholders. Return the complete original sheet with only those local neck changes.

## Rerun attempt 2

Use case: precise-object-edit. RERUN to fix missing FRONT-neck shadow and side outlines. EDIT input 1, codex3/t5.png (1536x1024). Input 2, style-ref-r26.png, is STYLE ONLY for the blocky skin shading, never for character design, palette, bodies or clothes.

Change ONLY the dark olive neck placeholders. Treat every other original pixel as locked and copy it unchanged: faces, chin/jaw, green eyes, silver hair, all hair occlusion, head positions/sizes, outlines and magenta background. Preserve all three views and the full original canvas. The back view is covered by hair and must stay unchanged.

CRITICAL FRONT NECK, left view: paint a CLEARLY DARKER SKIN SHADOW BAND immediately touching the UNDERSIDE of the chin/jaw, across the FULL exposed neck width from left outline to right outline. This is a visible horizontal band of the face's dark skin shade, roughly one to two existing blocks deep, distinctly darker than the lighter skin below. It must not be a uniformly light neck or merely an outline beneath the chin. Below this band, use the face's lighter skin tones.
CRITICAL OUTLINES: on BOTH left and right sides of BOTH the FRONT neck and the SIDE/profile neck, draw a continuous ONE-BLOCK-WIDE dark #24161f outline down the entire visible side boundary, including against the silver hair and against magenta. Keep outlines INSIDE the original stub footprint. These dark edge strips must visibly separate skin from hair/background, not be replaced by brown skin shading. No outline across the bottom.

For the center right-facing SIDE neck, also put a distinctly darker skin band immediately under jaw/skull and lighter skin lower down. Use only the same FOUR skin tones already on THIS character's face; do not borrow skin colors from reference. Remove all olive/yellow/gold placeholder color.
Exact original stub position, silhouette, width and length, with same straight bottom edge (approximately y=723 in both visible necks). Never widen or lengthen necks. No skin outside olive footprint. Leave overlapping hair exactly as it is. No shoulders, collar, clothes or body.
Existing pixel-art grid: 10x10 image-pixel blocks, hard edges, no blur, no antialiasing. Preserve every pixel outside the neck placeholders. Return the complete original sheet with only those local neck changes.

RETRY PRESERVATION INSTRUCTION: The prior generated attempt showed the requested band but also altered pixels in hair/heads. Copy original input 1's non-olive pixels exactly without resampling or reconstruction. Maintain the dark shadow band spanning the FULL front-neck width directly under chin and the distinct one-block #24161f outline along BOTH neck side edges, but do not modify any original face or hair blocks. Keep no bottom outline. Paint only inside original olive.

## Rerun attempt 3

EDIT input 1 (codex3/t5.png) in place, localized neck recoloring only. Input 2 (style-ref-r26.png) is attached as STYLE ONLY for skin shading. Rerun: the essential correction is a clear dark skin band across the entire FRONT neck directly under chin and dark neck side outlines.

Retain the complete 1536x1024 source sheet pixel-for-pixel outside olive placeholders. Do not regenerate any hair, face, eyes, chin, jaw, head outlines or background. Back view is fully covered by hair and needs absolutely no change. Paint inside the original olive footprints only; preserve their exact position, width, length and straight bottoms. Use the same four skin tones from this character's own face.

FRONT (left): immediately below chin, a solid clearly darker SKIN band across full exposed neck width, 1–2 existing blocks high; lighter skin below. BOTH front-neck sides must have continuous 1-block (10 image pixels) #24161f outlines inside stub edges, wherever neck meets hair or background.
SIDE (center): similarly dark skin under jaw, lighter lower down, and 1-block #24161f outlines on BOTH side boundaries. No outline along either neck's bottom. Do not confuse dark skin shadow with outline: both are required. No olive/yellow/gold remains.

Every hair pixel overlapping neck stays locked. No shoulders, collar, clothes, body, wider or longer necks. Hard 10x10 image-pixel blocks on existing grid; no blur, no antialiasing, no smoothing. Return original image with only olive stubs painted.

## Rerun attempt 4

EDIT input 1 (codex3/t5.png) in place, localized neck recoloring only. Input 2 (style-ref-r26.png) is attached as STYLE ONLY for skin shading. Rerun: the essential correction is a clear dark skin band across the entire FRONT neck directly under chin and dark neck side outlines.

Retain the complete 1536x1024 source sheet pixel-for-pixel outside olive placeholders. Do not regenerate any hair, face, eyes, chin, jaw, head outlines or background. Back view is fully covered by hair and needs absolutely no change. Paint inside the original olive footprints only; preserve their exact position, width, length and straight bottoms. Use the same four skin tones from this character's own face.

FRONT (left): immediately below chin, a solid clearly darker SKIN band across full exposed neck width, 1–2 existing blocks high; lighter skin below. BOTH front-neck sides must have continuous 1-block (10 image pixels) #24161f outlines inside stub edges, wherever neck meets hair or background.
SIDE (center): similarly dark skin under jaw, lighter lower down, and 1-block #24161f outlines on BOTH side boundaries. No outline along either neck's bottom. Do not confuse dark skin shadow with outline: both are required. No olive/yellow/gold remains.

Every hair pixel overlapping neck stays locked. No shoulders, collar, clothes, body, wider or longer necks. Hard 10x10 image-pixel blocks on existing grid; no blur, no antialiasing, no smoothing. Return original image with only olive stubs painted.

FINAL LOCAL-EDIT RETRY: Preserve source pixels without ANY alterations outside the stub. In earlier tries the front neck had small skin-colored protrusions at side boundaries. Ensure a continuous dark #24161f strip down BOTH sides of the entire FRONT neck, one existing grid block wide, inside the original footprint, with no gaps or skin protrusions. Do the same on both visible SIDE-neck boundaries. The full-width shadow band directly under the FRONT chin must be distinctly darker than lower neck, using the face's dark skin shade, never olive or burgundy from hair. Straight skin-colored bottom edge, absolutely NO bottom stroke. All hair overlaps remain exactly unchanged.
