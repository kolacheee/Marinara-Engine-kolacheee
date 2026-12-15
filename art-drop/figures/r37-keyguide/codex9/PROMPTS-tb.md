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
