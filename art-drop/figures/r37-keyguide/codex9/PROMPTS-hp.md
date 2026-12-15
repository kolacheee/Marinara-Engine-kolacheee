# hp — image edit prompt

## Attempt 1

Built-in image tool; input order: `head-guide-key4.png`, `style-ref-r26.png`, `feature-map-key4.png`. Opaque background (`transparent_background: false`).

```text
Use case: precise-object-edit.
Create ONLY the hp "dwarf braids" HAIR-ONLY game sprite sheet by editing IMAGE 1.

INPUT ROLES, in this exact order:
1. head-guide-key4.png is the EDIT TARGET and immutable underlying dummy.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four-tone locks, broad highlight bands and dark outline. Do not copy its characters, hairstyles, faces, clothes, proportions or colours.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks show the exact brow, eye and mouth locations; fit the hair layer around those exact places. DO NOT copy its colours or render its facial features. The edit target remains image 1, with its original olive marks.

OUTPUT: one 1536x1024 image, same canvas, scale, positions and view order as image 1: FRONT, SIDE FACING RIGHT, BACK. Solid #ff00ff background. No text or labels.

DESIGN hp ONLY: thick, luxuriant hair swept BACK from a completely clear forehead into SEVERAL HEAVY BRAIDS hanging down the BACK, with BLUE METAL RINGS around the braids. Clearly show multiple thick interwoven plaits in the back view, with chunky alternating overlapping lobes, shadow troughs and broad flowing highlight bands; the same hairstyle seen from all three sides. Do not turn the braids into chains, links, checkerboards or loose unbraided curtains. Front view is symmetric about x=288; swept-back crown and side masses with the rear braids visible beside the neck. Side view has the swept-back hair resting directly ON the skull and heavy braids falling behind the neck (toward the LEFT of this right-facing head). Back view covers the ENTIRE rear skull and neck with a continuous thick hair mass flowing into the heavy braids. Hair is visibly wider than the head. All braids are drawn complete, unbroken, with outlined tapered tips, no shoulder-shaped cut-outs or straight-cut ends. Keep the whole drawing above y=960.

PIXEL STYLE AND EXACT PALETTE:
Hard 10x10 image-pixel art blocks matching the guide grid (block boundaries x=8+10k, y=2+10k); all edges crisp, no anti-aliasing, blur, fine strands, gradients, texture noise or sub-block details. Hair uses only #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline #24161f, one art pixel = 10 image pixels thick, including the boundary where hair lies on the dummy. Metal rings use ONLY the blue family #183080 #2848c0 #6088f0 #a8c0ff. No gold or brown. Show metal shine using flat blue blocks.

IMMUTABLE DUMMY — HIGHEST PRIORITY:
This is an additive hair-layer edit, not a repaint of the heads. Copy every source pixel not covered by the actual hair or blue ring layer EXACTLY from IMAGE 1. Preserve all original yellow and olive blocks and their existing flat colours, and the original dark-olive dummy outline wherever uncovered. DO NOT add highlights, shading, new yellow/gold/olive/skin/green, recolour or smooth the dummy, move its outline, change its shape, resize it, or turn the dark-olive outline orange-brown. Preserve the existing source's block colours exactly rather than flattening or relighting them. Do not treat the dummy as a character to redraw.

EXACT LANDMARKS (inclusive image-pixel coordinates, origin top left):
All these must remain fully visible and pixel-identical to image 1, #967800 olive:
Front brow bars x=248..277 and x=298..327, y=532..541.
Front eye squares x=248..277 and x=298..327, y=552..581.
Front mouth bar x=268..307, y=602..611.
Side brow bar x=798..827, y=532..541.
Side eye square x=798..827, y=552..581.
Side mouth bar x=828..847, y=602..611.
Never draw eyes, brows, nose, mouth, skin, ears, facial expression, moustache or beard. These are olive registration marks, not a request for facial features.

FOREHEAD AND SKULL FIT:
No fringe: forehead CLEAR. No hair at or below y=521 in the front forehead corridor x=238..337; leave a full 10-pixel block between the hairline and y=532 brow bars. In the side view, no hair at or below y=521 to the right of x=788 within that view. With the guide's grid, end forehead hair blocks no lower than y=511. Temples may extend lower only outside the eye columns. Hair covers the entire top and rear skull above the hairline, with NO yellow holes through the hair. In side view the front edge of the hair TOUCHES and overlaps the existing skull along its whole contact edge: no magenta slit, air gap, floating band, floating fringe or detached crown. Source side skull top is x=728..807,y=462..471; its forehead steps through x=808..817,y=472..481; x=818..827,y=482..491; x=828..837,y=492..501; x=838..847,y=502..511. Fit directly onto this original contour, preserving the exposed lower forehead.

COLUMN LIMITS:
Every pixel of each view's added layer must stay in its own inclusive column:
FRONT x=60..515; SIDE x=545..1000; BACK x=1020..1475.
The game cuts at x=528 and x=1008: nothing may cross these cuts or bleed into another view. Retain the vast unused magenta canvas around the small original heads. Do not enlarge or recenter the heads to fill the canvas.

Draw ONLY this named scalp-hair layer and its blue metal rings. No other hairstyle, beard, horns, ears, ornaments, body, shoulders, clothes, props, floor or scene. Keep every uncovered original pixel, including olive landmarks, neck and dark olive outline, exactly unchanged.
```
