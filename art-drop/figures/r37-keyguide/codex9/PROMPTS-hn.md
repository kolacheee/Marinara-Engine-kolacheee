# hn — exact image-tool prompt

## Attempt 1

Tool: built-in image_gen.imagegen. Transparent background: false.

Attached images, in order:
1. head-guide-key4.png — edit target.
2. style-ref-r26.png — style-only reference.
3. feature-map-key4.png — placement map only.

```text
Use case: precise-object-edit.
Create ONE hair-only game sprite sheet by EDITING Image 1, head-guide-key4.png. Image 1 is the sole edit target. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel hair clusters, four tones, broad flowing locks and highlight bands, dark outline; do not copy characters, faces, clothes, hairstyles or colours. Image 3, feature-map-key4.png, is a PLACEMENT MAP ONLY: its coloured brow, eye and mouth blocks identify the exact places around which this hair layer must fit. Do NOT copy the placement map's colours or facial features; retain Image 1's original olive landmark marks.

ONLY hairstyle hn "elf braids": very long STRAIGHT hair, CENTRE PARTING, a THIN braid from EACH temple joining at the BACK. Leave the existing dummy ears completely FREE, with space for separate long elf-ear layers; do not draw elf ears. No other design. Show the SAME hairstyle in three existing views: front, profile facing RIGHT, back. Thin temple braids sweep backward above the ears and meet behind the head; long loose straight hair remains the main mass. Keep front symmetric about x=288. Hair is broad and stylised, wider than the skull, with distinct long straight locks. Front: continuous long side panels left and right of neck, ears left visible. Side: hair lies directly ON the skull and forehead, no magenta slit, no floating fringe or detached cap; long hair falls behind the neck. Back: cover the entire skull and neck with an unbroken long straight curtain, show both thin temple braids joining behind. Finish long hair well below the neck in stepped, individually outlined tapering tips, all above y=960, no flat horizontal chopped bottom. No shoulder-shaped cut-outs or internal gaps in the long hair.

PIXEL-PRESERVING OVERLAY EDIT: keep the original 1536x1024 canvas, original exact positions and sizes of all three dummy heads and neck stubs, and original flat #FF00FF background. Draw ONLY the hair layer. Every original dummy pixel NOT covered by the hair MUST remain EXACTLY its original RGB value at the same coordinate, including ears, all olive landmarks, exposed necks and outlines. Do not re-render, shade, recolour, add highlights to, smooth or redraw the dummy. Preserve its existing flat colour blocks exactly (source colours #fadc00, #967800, #e1c300, #6e5a00, #fff03c, #5f4b00, #c8aa00). Preserve the source dark olive outline wherever uncovered; NEVER replace it with orange-brown or with the hair outline. No new yellow, gold, olive, skin, green or brown pixels.

EXACT LANDMARKS, inclusive image-pixel coordinates, origin top left:
Front brow bars x=248..277 and x=298..327, y=532..541.
Front eye squares x=248..277 and x=298..327, y=552..581.
Front mouth bar x=268..307, y=602..611.
Right-facing side brow bar x=798..827, y=532..541.
Side eye square x=798..827, y=552..581.
Side mouth bar x=828..847, y=602..611.
ALL these rectangles remain visible, untouched source #967800; no rendered eyes, eyebrows or mouth. This design has NO brow-covering fringe. Keep forehead hair at least one 10-pixel art block ABOVE brow bars: NO hair at or below y=521 over front forehead/face x=238..337, nor over side forehead/face x>=788. Temple hair can descend only outside the face/eye columns. The side hair front edge must touch the actual skull/forehead continuously along its length, with no background gap. No yellow skull visible through hair above the hairline; no visible yellow skull in back view.

COLUMN BOUNDS: front hair entirely within x=60..515; side hair entirely within x=545..1000; back hair entirely within x=1020..1475. The game slices at x=528 and x=1008: nothing may cross those cuts or spill out of its own column. Nothing drawn at y>=960.

PIXEL STYLE AND PALETTE: hard aligned 10x10 image-pixel blocks on the source guide grid (block boundaries x=8 modulo 10, y=2 modulo 10). Uniform block scale throughout, no tiny subpixels, blur, anti-aliasing, gradients, texture noise or realistic rendering. Hair uses exactly four neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, with a ONE-art-pixel (10 image pixels) outline #24161f around the hair and along its contact with the dummy. Do not add accessories unless needed for the braid join; any small necessary tie must use only #183080, #2848c0, #6088f0. No other new colours.
No face, new ears, beard, body, shoulders, clothes, props, floor, text, labels or extra hair designs. Keep the original uncovered dummy and background pixels unchanged.
```
