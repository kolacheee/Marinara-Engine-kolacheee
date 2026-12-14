# t5 edit prompts

Tool: built-in `image_gen.imagegen`, edit mode. Four attempts total.
Every attempt used the original `codex3/t5.png` as the edit target (input 1) and `style-ref-r26.png` as the style-only reference (input 2), with `transparent_background: false`.
No previous generated result was used as an edit target.
Attempt 2 was selected for `out/t5.png`; all four raw attempts are retained in `out/rejected/` because none meets strict pixel preservation.

## Attempt 1

Use case: precise-object-edit. EDIT the FIRST attached image, codex3/t5.png, at its existing 1536x1024 canvas size. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: consult its skin shading treatment, do not copy any characters, costumes, anatomy, layout or colors from it.

Paint ONLY the dark olive placeholder neck areas under the finished heads into this character's skin. The first image shows the same silver-haired, green-eyed character: FRONT at left, right-facing SIDE in center, BACK at right. Preserve every existing pixel of the head, face, hair, eyes, outline, background and composition outside the olive neck placeholders. This is a tiny local recoloring edit, not a redraw.

The new neck must occupy exactly the old olive stub: identical position, width, length and straight horizontal bottom edge. Do not widen or lengthen it even by a block. Front: paint the front of the neck immediately below the chin. Side: paint the profile neck below jaw and skull. Back: preserve the hair exactly, including all hair that covers the neck; only recolor any visible olive. The fully hair-covered back view must stay unchanged.
Use the same four skin tones already present on THIS character's face, not the reference characters' skin colors. A clear darker skin shadow band immediately under jaw/chin, lighter skin lower down. Dark outline #24161f down both side boundaries of each exposed neck, and NO outline across its bottom. Eliminate all olive/yellow/gold placeholder color.
Preserve existing pixel-art grid: 10x10 image-pixel blocks, hard edges, no blur, no antialiasing. Absolutely no shoulders, collars, clothing, body, extra anatomy, labels or objects. Preserve all magenta background pixels and every face/hair pixel exactly. Return the complete edited original canvas.

## Attempt 2

EDIT ONLY the olive neck placeholder pixels in input 1 (codex3/t5.png). Input 2 (style-ref-r26.png) is attached ONLY as a skin-shading style reference. This is pixel-preserving local editing: copy input 1 unchanged, then paint inside the existing olive stubs only. Do not regenerate, redraw, shift, smooth, sharpen, recolor or retouch any other part of the image. Keep even the existing background color variations pixel for pixel. Preserve the 1536x1024 canvas.

Replace the dark olive below the left front-view chin and below the central right-facing profile jaw with skin using the same four tones from this character's own face. Clear shadow band immediately under the jaw/chin, lighter lower down. Dark #24161f outline down the two side boundaries, no outline across bottom. Exact original stub silhouette, same width, length, position and straight bottom edge. No olive/yellow/gold placeholder remains. All hair occluding the neck stays untouched. The right/back head is completely hair-covered and must remain EXACTLY identical to input 1.

Only the original olive placeholder regions may differ from input 1. No changes to faces, hair, eyes, outlines or any magenta pixels. No shoulders, collar, clothes or body. Pixel art on existing 10x10 image-pixel grid, hard-edged blocks, no blur or antialiasing. Output a localized edit of input 1, not a reconstruction.

## Attempt 3

Edit input image 1, the three-view silver-haired head sheet codex3/t5.png. Use image 2 as STYLE-ONLY reference for skin shading. Replace just the olive neck stubs with skin; everything else must be pixel-identical to image 1. Do a strictly localized paint replacement, not a resynthesis of the head sheet.

Keep the exact 1536x1024 image and exact positions. The left/front stub ends at y=723 with a straight bottom; the central/profile stub also ends at y=723. Keep their exact original silhouettes, widths and lengths; follow the existing boundaries where hair overlaps. Paint a clear shadow band directly under chin and jaw, then lighter toward the bottom, using only the same four skin tones as the source face. Outline #24161f on both sides only, no bottom outline. Preserve the existing hair occlusion; the right/back head needs no visible edits. No olive, yellow or gold from the placeholders can remain.
Maintain hard block pixel art on the existing 10x10 image-pixel grid. No blur, antialiasing, extra skin outside the stubs, shoulders, body, clothes or collar. The exact face features, silver hair strands, eyes, outline shapes and all magenta background pixels must remain untouched. Reuse original pixels outside the two exposed olive regions.

## Attempt 4

Use case: precise-object-edit. Make a minimal local edit to the FIRST attached image, codex3/t5.png. The SECOND attached image, style-ref-r26.png, is only a reference for the way skin shadows are painted. Do not copy its subjects or clothing.

Treat all pixels except olive neck placeholders as locked. Paint those olive placeholders as neck skin in the exact existing stub shapes, with the original 1536x1024 canvas untouched. Use precisely the same four skin tones as the source character's face. Use a crisp stepped dark skin shadow band immediately under jaw/chin and lighter lower portions. Preserve dark side outlines in #24161f; bottom edges stay straight with no bottom outline. Preserve each stub's exact width and length and position. Preserve every hair block that overlaps the stubs. The back view is covered by hair and must stay completely untouched. No olive, yellow or gold placeholder color left.

Change NOTHING ELSE. Retain the original faces, green eyes, silver hair, outlines, head locations and scales, and magenta background pixel for pixel. Never redraw those regions. No shoulders, collars, clothing or body. Crisp 10x10 image-pixel art blocks matching the existing grid; no blur, no antialiasing. A neck-only paint edit of the first image, with all original pixels outside the neck preserved.

