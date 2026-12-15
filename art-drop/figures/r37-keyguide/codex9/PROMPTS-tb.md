# tb prompts

## Attempt 1

Tool: built-in image_gen.imagegen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false.

Exact prompt:

```text
Use case: precise-object-edit.
Edit ONLY image 1, head-guide-key4.png, into the tb "half-orc" ORNAMENT-ONLY sheet. Make one image, 1536x1024, with exactly the original layout: front, right-facing side, back. This is a minimal pixel edit, not a repaint of the sheet.

INPUT ROLES:
1. head-guide-key4.png: the EDIT TARGET and immutable base raster.
2. style-ref-r26.png: STYLE ONLY, for hard chunky pixel-art treatment and dark outline language. Do not copy its characters, faces, hair, clothes, proportions, shading onto the dummy, or layout.
3. feature-map-key4.png: PLACEMENT MAP ONLY. Its coloured feature blocks occupy the exact brow, eye and mouth locations. The ornament must fit around/onto these exact places, but DO NOT COPY ANY OF ITS FEATURE COLOURS OR FEATURES. Image 1 remains the edit target; retain its dark olive marks.

DRAW ONLY tb:
Two SMALL lower half-orc fangs at the OUTER ENDS of the mouth bar, each exactly ONE art block wide and TWO art blocks tall: 10 image pixels wide x 20 image pixels tall overall. They point upward from the lower mouth, tiny and restrained, not the larger orc tusks. No additional ornament or teeth, no lips or mouth drawing.
Front: place the left fang at x=268..277, y=582..601, and the right fang at x=298..307, y=582..601 (inclusive pixel coordinates). Their lower edge abuts y=602, the top of the original mouth bar; thus they sit directly at its two outer end blocks without overwriting even one olive mouth pixel. Their footprints are symmetric around the guide centre x=288. Each is one hard 10x20 column, two 10x10 blocks; do not make giant triangular tusks or add curves that enlarge this silhouette.
Right-facing side: the same pair seen in profile, with the far fang naturally occluded by the near fang/head. Draw the one visible small fang at x=838..847, y=582..601, with its bottom touching the original mouth bar at y=602. It lies directly ON the head at the mouth, with no magenta separation or floating gap. Do not draw two spaced teeth across the cheek.
Back: these mouth fangs are completely hidden behind the head; leave the entire back-view dummy EXACTLY unchanged, with no new ornament visible.

NEW ORNAMENT PALETTE:
Blue family only: #183080 #2848c0 #6088f0 #a8c0ff. Outline colour #24161f. Use simple flat blue blocks, with dark contour treatment only as compatible with the tiny two-block silhouette. BRIEF9's one-block width and two-block height take precedence: do not expand either fang with a surrounding outline, do not use sub-block detailing to squeeze an outline inside. No white/ivory teeth, no grey, skin, red, green, yellow, gold or olive added. No gradients or antialiasing. Every new art block is exactly 10x10 image pixels on the existing grid (block edges x=8 modulo 10, y=2 modulo 10), with perfectly hard edges. No finer pixels.

PROTECTED LANDMARKS (inclusive coordinates, all remain original dark olive #967800):
Front brow bars: x=248..277 and x=298..327, y=532..541.
Side brow bar: x=798..827, y=532..541.
Front eye squares: x=248..277 and x=298..327, y=552..581.
Side eye square: x=798..827, y=552..581.
Front mouth bar: x=268..307, y=602..611.
Side mouth bar: x=828..847, y=602..611.
Never repaint, cover, move, outline, recolour or reinterpret these marks as actual facial features. No brow, eye, nose or mouth additions. Fangs end immediately ABOVE the mouth bars; all mouth-bar pixels stay visible. The feature map is only for registration.

ABSOLUTE RASTER PRESERVATION:
Copy every source pixel outside the THREE exact fang rectangles unchanged from image 1. Preserve every uncovered dummy pixel, including all existing yellow and olive blocks and the neck stub. The source has several existing flat colour regions: keep each region and every pixel's original RGB exactly; do not flatten them into a single yellow, re-render them, shift their colours, add highlights, shading, outlines, smoothing, texture or new lighting. Do not reconstruct the dummy from image 2 or image 3. Preserve the exact head silhouettes, positions, sizes, necks, all three view order, and all existing guide colour boundaries.
Keep the opaque flat #FF00FF background exactly, full original canvas, no crop, zoom, rescale or reposition. No additions below y=960; in fact nothing changes except those three tiny rectangles near the mouth.
This is ONLY the fang ornament layer shown on the unchanged guide. No hair, face, beard, ears, horns, body, clothes, shoulders, accessories, ground, text, labels, frame or watermark. Do not apply hair coverage rules to this ornament: keep the entire bald skull visible and unchanged.
Deliver the minimally edited original sheet.
```


## Attempt 2

Tool: built-in image_gen.imagegen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce the tb "half-orc" ornament-only sheet by adding only tiny BLUE lower fangs to the existing raster. Preserve the 1536x1024 canvas exactly.

INPUT ROLES, IN THIS EXACT ORDER:
Image 1 = head-guide-key4.png, the EDIT TARGET, immutable base outside the fangs.
Image 2 = style-ref-r26.png, STYLE-ONLY reference for chunky hard pixel clusters and dark outlines. Do not copy its characters, hair, faces, clothes, palette, composition, or lighting.
Image 3 = feature-map-key4.png, PLACEMENT MAP ONLY. Its coloured blocks show the exact positions of brows on brow bars, eyes on eye squares, and mouth on mouth bar. Fit the ornament around/onto these exact feature locations, but DO NOT COPY its colours or draw its features. The edit target remains image 1, with its original olive marks.

DRAW ONLY tb HALF-ORC FANGS:
Two small lower fangs, pointing upward, each ONE art block wide and TWO art blocks tall (10x20 image pixels), at the mouth bar's outer ends. Keep them tiny, not thick orc tusks.
FRONT: left fang x=268..277, y=582..601; right fang x=298..307, y=582..601. These are the two end columns directly ABOVE the mouth bar. Lower edges touch y=602 without covering the olive mouth bar. Front must be mirror-symmetric about the guide axis x=288 (matching the guide's paired block columns).
SIDE, facing right: show the near fang at x=838..847, y=582..601; far fang is occluded. Its bottom touches the side mouth bar at y=602. It lies directly ON the head at the mouth, with no magenta gap between fang and skull.
BACK: mouth fangs are hidden; leave the entire back view completely unchanged.

MOST IMPORTANT COLOUR AND OUTLINE:
Fang fill MUST be BLUE family only, with exact RGB hex colours #183080 #2848c0 #6088f0 #a8c0ff. Use cobalt/royal blue, NOT purple, lavender or violet. Specifically prohibit #8878e8 and #c8b8f8 and similar lavender substitutions. No ivory or white teeth. A small simple #6088f0 blue fill with #2848c0 shadow is enough; do not force all four colours into each tiny fang.
Give EACH fang a crisp, FULL, CLOSED dark #24161f outline around its entire perimeter, including top, bottom and both sides. This is mandatory for BOTH front fangs AND the side fang. No missing outline, no blue edge touching the dummy without its dark contour. Retain the requested tiny one-block-wide, two-block-tall fang scale.
Pixel art: hard 10x10 image-pixel blocks on the original guide grid, x edges congruent to 8 mod 10, y edges congruent to 2 mod 10. Consistent block size; no blur, antialiasing, gradients, texture, subpixel colour fringes or fine rendered detailing.

PROTECTED DARK OLIVE LANDMARKS — inclusive pixel coordinates:
Front brow bars x=248..277 and x=298..327, y=532..541.
Side brow bar x=798..827, y=532..541.
Front eye squares x=248..277 and x=298..327, y=552..581.
Side eye square x=798..827, y=552..581.
Front mouth bar x=268..307, y=602..611.
Side mouth bar x=828..847, y=602..611.
Keep every pixel of these marks exactly its source #967800. Never paint, move, outline, recolour or reinterpret a mark. No facial features. Fangs fit immediately above the mouth-end columns, leaving every mouth-bar pixel untouched. Brows and eye squares remain fully visible. No hair is requested, so no hairline or fringe is added.

ABSOLUTE PRESERVATION:
Copy every pixel outside the three fang footprints EXACTLY from image 1. Do not re-render the dummy. Every uncovered dummy pixel must retain its EXACT original flat RGB, including the existing yellow regions, olive outline, neck stub, and landmark marks. The guide already has several flat yellow/olive regions: preserve those original regions, do not add highlights or shading and do not flatten them into one colour. The source palette is #ff00ff #fadc00 #967800 #e1c300 #6e5a00 #fff03c #5f4b00 #c8aa00; preserve source colours at their source coordinates. Keep the original dark olive dummy outline everywhere not covered; NEVER replace it with orange-brown.
Keep head size, silhouette, position, view order (front, right-facing side, back), and neck geometry exactly. Keep the opaque flat #FF00FF background pixel-exact, with no colour shift. No zoom, crop, resizing or repositioning.
Each view stays within its own column: front x=60..515; side x=545..1000; back x=1020..1475. Game cuts are x=528 and x=1008: no drawing may cross them. Nothing added at or below y=960.
Only the named fang ornament is added. No face, eyes, brows, nose, lips, other teeth, hair, beard, horns, new ears, skin, body, clothes, shoulders, props, text, labels or watermark. Preserve the original dummy; only the three tiny fangs are new.
Deliver one minimally edited original sheet.
```
