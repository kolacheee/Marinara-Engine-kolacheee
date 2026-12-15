## Attempt 1

Tool: built-in image_gen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce the rc "nubs" ornament-only sheet, using this exact original 1536x1024 canvas. Image 2, style-ref-r26.png, is STYLE ONLY: chunky hard pixel clusters and dark outlines, not its characters, hair, faces, clothing or composition. Image 3, feature-map-key4.png, is a PLACEMENT MAP ONLY: the face feature blocks are at their exact intended positions. The ornament layer must fit around those exact places. Do NOT copy any colours or features from image 3. The edit target remains image 1.

Only addition: rc "nubs": TWO short stubby blue horns on the forehead corners, each TWO art blocks tall = 20 image pixels tall, tiny blunt nubs, not long horns. Show the same pair consistently in FRONT, SIDE facing RIGHT, and BACK views, in the existing left-to-right order. Account for natural overlap/occlusion in profile and rear view. Each horn grows directly from the skull ABOVE the brow bars; draw its complete root on the skull. Front pair symmetric about x=288. Horns belong at the high forehead corners, not beside the ears. They must touch/overlap the head at their roots, especially in the side view: absolutely NO magenta gap, floating nub, suspended band, or stand-off between root and skull. Keep the two-block height and stubby shape; do not make tall crown spikes, swept horns, curls, antlers, or any other design.

Use ONLY these new ornament colours: #183080 #2848c0 #6088f0 #a8c0ff, with #24161f dark outline, about one art block where the tiny shape permits. Hard 10x10 image-pixel blocks, matching the guide grid (block boundaries at x=8 modulo 10, y=2 modulo 10), no sub-block detail, no antialiasing, blur, soft lighting, gradients, or texture. Tiny chunky blue horn shading only, no shading cast onto the dummy. All artwork above y=960.

PIXEL-PRESERVATION IS ESSENTIAL: Retain every pixel of image 1 outside the small horn shapes EXACTLY. Do not redraw, rescale, reposition, relight, recolour, smooth, trace, add outlines to, or otherwise rerender the dummy. Its existing yellow/olive flat colour blocks, including the source's existing highlight/shadow blocks, must be copied unchanged, without ANY new highlight or shadow. Every dummy pixel not covered by a horn retains its EXACT original RGB value. Leave necks, ears, silhouette and all facial landmark marks unchanged. Keep the entire background exactly #ff00ff, and the original 1536x1024 size and head positions. Do not flatten existing source shading or create new shading.

Exact protected landmark rectangles, coordinates zero-based inclusive, all must remain the original dark olive #967800:
FRONT brow bars x=248..277 and x=298..327, y=532..541.
FRONT eye squares x=248..277 and x=298..327, y=552..581.
FRONT mouth bar x=268..307, y=602..611.
SIDE brow bar x=798..827, y=532..541.
SIDE eye square x=798..827, y=552..581.
SIDE mouth bar x=828..847, y=602..611.
Do not cover, shift, repaint, outline, turn into a face, or add highlights to ANY of these marks. Forehead clearance: no ornament at or below y=521 between x=238..337 in front, or at x>788 over the forehead/feature region in side view. Keep at least one full block of clearance above the brows.

Draw ONLY the named blue horn ornament layer onto the preserved guide. No hair, face, eyes, brows, nose, mouth, skin, replacement ears, beard, body, shoulders, clothes, props, text, labels, borders, extra panels or ground. The olive squares and bars are dummy marks, not a request to render facial features. This is a minimal local overlay edit, not a new rendering of three heads.
```
