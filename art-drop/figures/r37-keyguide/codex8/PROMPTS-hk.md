# hk image prompt

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

```text
Use case: precise-object-edit.
Create only hairstyle hk "wings", a hair-only game sprite sheet, by EDITING input image 1, head-guide-key4.png. Input image 2, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, flowing locks, highlight bands and dark hair outlines; do not copy any hairstyle, character, face, body or clothing.

LOCK THE ORIGINAL GUIDE. Output exactly 1536x1024 with its unchanged flat #ff00ff magenta background and the original FRONT, right-facing SIDE, BACK heads at their exact original sizes and positions. Paint only hair and its blue bows onto the existing pixels. Do not regenerate, redraw, recolour, relight, smooth, shade or outline the dummy. Every source dummy pixel that is not actually occluded by hair must be copied exactly from image 1, including all existing yellow and olive swatches, the full exposed head/face silhouette, neck stubs, brow bars, eye squares and mouth bars. Preserve each existing guide colour as a flat colour; add absolutely no new highlights or shadows to the dummy. Existing guide swatches are not an invitation to shade it further. No skin, drawn face, eyes, brows, nose, mouth, ears, beard, body, shoulders, clothes, props, floor, labels or text. The olive landmarks remain plain guide rectangles, not facial features to redraw.

HAIRSTYLE hk "wings": the same hairstyle seen from three sides. Two short stiff PLAITS extend sideways at ear height, one on each side, each ending in a SMALL BLUE BOW. Each plait has 3 or 4 fat overlapping hair lobes alternating left/right as an interwoven herringbone; each lobe has a curved chunky highlight on one side and shadow on the other. The lobes must read as continuous plaited HAIR, never open chain links, rings, beads, checkerboards or separate balls. Keep the two plaits short, stiff and outward pointing. A soft wispy fringe stays strictly ABOVE the brow bars; a few pointed lock tips with varied lengths, no heavy low fringe. Cover both ears with hair. Cover the whole top and back of the skull, with no yellow peeking through above the hairline, and cover the entire skull in BACK view. Use generous readable hair locks and highlight bands, not a smooth helmet. FRONT view symmetric about x = 288. The back view shows the corresponding pair of outward plaits and blue end bows. In the SIDE view show this same arrangement foreshortened naturally from the side; do not turn a lateral plait into a fringe or an appendage in front of the face.

EXACT LANDMARK PROTECTION, image pixel coordinates, zero-based and inclusive:
- FRONT brow bars: x 248-277 and x 298-327, y 532-541.
- SIDE brow bar: x 798-827, y 532-541.
- FRONT eye squares: x 248-277 and x 298-327, y 552-581.
- SIDE eye square: x 798-827, y 552-581.
- FRONT mouth bar: x 268-307, y 602-611.
- SIDE mouth bar: x 828-847, y 602-611.
All these rectangles stay fully visible, completely untouched, exact solid dark olive #967800 at their original coordinates and sizes. Do not cover, move, outline, reshape or repaint them.

EXACT HAIRLINE CLEARANCE: BRIEF8 requires at least ONE 10-pixel art block above the brow tops. Nothing of the hair at or below y = 521 between x 238 and 337 in FRONT view. Nothing of the hair right of x = 788 at or below y = 521 in SIDE view. Keep the bottommost wispy fringe tips at y <= 511 to ensure the clear block. Temples and sideburns may descend only at the sides of the face outside the protected eye columns. Keep the mouth untouched as well.

SIDE FOREHEAD CONTACT AND PROFILE: Hair lies directly ON the skull. Along its entire front edge it touches the forehead, with no magenta slit, detached band, hovering fringe or gap. Nothing of the side-view hair may stand forward/right of the original forehead or face profile. Follow the source stair-step profile: rightmost head pixels are x 807 at y 462-471, x 817 at y 472-481, x 827 at y 482-491, x 837 at y 492-501, x 847 at y 502-511, x 857 at y 512-561. No hair extends right of these edges in these rows; from y 521 downward the stricter x <= 788 hair rule applies. Additional crown volume grows upward and backward, never as a projecting forelock. Leave the entire exposed face contour exactly as in the original guide.

PIXEL MEDIUM AND PALETTE: Octopath Traveler inspired chunky HD-2D sprite hair, but strictly crisp hard-edged pixel art with identical 10x10 image-pixel art blocks aligned to the guide grid (block boundaries x = 8 mod 10, y = 2 mod 10). No blur, antialiasing, gradients, fine brush strokes or sub-block details. Hair uses only these four neutral greys: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Use a one-art-pixel (10 image pixels) outline #24161f around the hair and where hair meets the dummy. Bows use only #183080, #2848c0, #6088f0 with the hair outline colour for their border. No other added colours, no added yellow, gold, olive, skin or green. Hair is complete and unbroken with outlined ends, no shoulder cutouts, all hair above y = 960. Keep all three views fully within the original canvas.

Deliver just this edited hk sheet. Preserve the underlying guide exactly wherever hair does not cover it.
```


## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit.
EDIT input 1, head-guide-key4.png, to add ONLY hairstyle hk "wings". Input 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, big flowing hair locks with highlight bands and dark outlines. Do not copy its hairstyles, colours, people, bodies or faces. Deliver one 1536x1024 hair-only sheet, FRONT / right-facing SIDE / BACK in the original locations.

MOST IMPORTANT DESIGN: two short stiff plaits stand out sideways at ear height, ears covered, each ending in a small blue bow. Each plait is a wheat-ear / herringbone of exactly 3 or 4 FAT ROUNDED OVERLAPPING HAIR LOBES, NOT A TWISTED ROPE. On the leftward plait the rounded lobes alternate tilt up-left, down-left, up-left, down-left; mirror that on the rightward plait. EACH LOBE IS AT LEAST TWO FULL ART BLOCKS (20 image pixels) TALL, broad and swollen, with a curved light highlight along one side, dark tone on the other, and a dark outline separating overlapping lobes. Rounded bean/leaf-shaped locks interleave along a short horizontal axis. These are large individually readable hair masses. NEVER draw diagonal linked stripes, rope twists, chain links, rings, checkerboards, beads, skinny zigzags or little repeated diagonal diamonds. Keep plaits short and stiff with blue bows at their OUTER TIPS, not dangling ponytails. Show the same hairstyle in all three views; back has the corresponding two lateral plaits, side shows their natural foreshortening without hair projecting in front of the face.
Soft wispy fringe, small varied pointed tips, entirely above brows. Whole top and back of skull covered with continuous hair; no yellow holes above hairline. Back view covers the entire back of skull. Front silhouette and hair pattern symmetric about x = 288. Hair clearly wider than head, readable flowing locks, never a smooth helmet.

PIXEL-PRESERVE THE GUIDE: overlay only the hair and bows. Every original dummy pixel NOT covered by hair must remain EXACTLY its original RGB colour, position and shape. This includes the full exposed head/face silhouette, yellow swatches, olive swatches, neck stubs, brow bars, eye squares and mouth bars. Treat existing guide swatches as flat immutable pixels, NOT lighting to reinterpret. Do not regenerate the dummy, shift its colours, add highlights, shading, outlines, texture or antialiasing to it. Do not flatten existing different guide swatches into a replacement colour. Preserve each exposed pixel exactly. The unchanged source guide swatches are #fadc00, #e1c300, #fff03c, #c8aa00, #967800, #6e5a00, #5f4b00. Background remains exactly flat #ff00ff. Same canvas, sizes, positions, view order. No new face, eyes, brows, nose, mouth, ears, skin, beard, body, shoulders, clothing, props, floor, labels or text.

EXACT PROTECTED LANDMARKS (zero-based inclusive image pixel coordinates):
FRONT brow bars x 248-277 and 298-327, rows y 532-541.
SIDE brow bar x 798-827, rows y 532-541.
FRONT eye squares x 248-277 and 298-327, rows y 552-581.
SIDE eye square x 798-827, rows y 552-581.
FRONT mouth bar x 268-307, rows y 602-611.
SIDE mouth bar x 828-847, rows y 602-611.
ALL of these stay fully visible and untouched, solid dark olive #967800, unchanged original rectangles. Do not cover, move, outline or redraw a single landmark pixel.

EXACT FRINGE CLEARANCE: BRIEF8 says nothing of hair at or below y = 521 between x 238 and 337 in FRONT, or right of x = 788 at those rows in SIDE. Leave at least one full 10-pixel block between fringe and brow bars. Use the stricter safe endpoint y511 for the fringe in these columns. In particular SIDE at y522-531: ALL HAIR MUST BE LEFT OF x788, so x<=787. The entire rectangle x788-807, y522-531 must retain original yellow guide pixels, with NO fringe blocks. Side fringe over the forehead at x>=788 ENDS BY y511; rows y512-531 there are exposed guide. At all rows y>=512 of the SIDE forehead/face, keep hair at x<=787. Temples and sideburns may descend only at sides outside the eye columns.

SIDE PROFILE: hair lies directly ON the head; hair front edge touches the forehead along its whole length, with no magenta slit, no floating fringe or detached band. Absolutely no hair stands in front/right of the original forehead or face contour. At y462-471 source right edge is x807; y472-481 x817; y482-491 x827; y492-501 x837; y502-511 x847; y512-561 x857. Do not project hair right of those original edges, and use the stricter hair x<=787 limit from y512 down. Crown volume grows upward and backward. Preserve the exposed profile exactly.

PIXEL ART AND PALETTE: hard square 10x10 image-pixel art blocks aligned with guide grid (boundaries x=8 mod 10, y=2 mod 10), identical block size throughout. Rounded lobes are shaped by chunky stair-step outlines, not smooth vector curves. No blur, antialiasing, gradients, fine pixels or sub-block strokes. Hair only four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0; one-art-pixel/10-image-pixel dark outline #24161f around hair and where it meets dummy. Bows only pure blues #183080 #2848c0 #6088f0 with dark hair outline. Add no other colours. Complete unbroken hair with outlined ends, no shoulder cutouts, all hair above y960. Preserve flat magenta and every uncovered guide pixel verbatim. Return only the edited hk sheet.
```
