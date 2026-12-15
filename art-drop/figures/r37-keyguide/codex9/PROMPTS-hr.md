# hr — tiefling mane

## Attempt 1

Built-in image tool; edit target, style reference, and placement map attached in that order. `transparent_background: false`. Exactly one attempt requested.

```text
Use case: precise-object-edit.
Create ONLY hr, the "tiefling mane" HAIR-ONLY three-view game sprite sheet, by editing Image 1. Output exactly 1536x1024.

INPUT ROLES, IN THIS EXACT ORDER:
Image 1 = head-guide-key4.png, the ONLY EDIT TARGET and immutable underlying dummy.
Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, big flowing locks, four-tone highlight bands, dark outline. Do not copy its characters, poses, hairstyles, skin, clothes, or palette.
Image 3 = feature-map-key4.png, PLACEMENT MAP ONLY. Its coloured blocks show exactly where brows, eyes and mouth will go. Fit the hair around those exact places. Do NOT copy any of its colours or render its facial features. The edit target remains Image 1.

DRAW ONLY THE NAMED HAIR LAYER:
hr "tiefling mane": thick, wild, generously wide, long neutral-grey hair, strongly separated flowing and spiky locks, falling well past the neck. Same coherent hairstyle in FRONT, SIDE FACING RIGHT, BACK order at the existing heads. Symmetric front around x=288. Part the mane around the two places where separate horns will later sit; leave TWO clearly deliberate 2-block-wide (20-image-pixel) openings in the crown above the OUTER ends of the front brow bars. These openings expose unchanged guide skull, NOT magenta holes. No horns, horn stumps, ears, ornaments, accessories, beard, other hairstyle, face, eyes, brows, nose, mouth, skin, torso, shoulders, body, clothes, props, labels or ground may be drawn.

HORN ROOT PLACEMENT:
In front, leave uncovered 20x20 guide windows x=238..257,y=482..501 and x=318..337,y=482..501, above the outer ends of the brow bars, mirror-paired about x=288. These are the only intentional exceptions to full skull coverage above the hairline. Hair visibly parts around these roots, without filling them, and covers the rest of the crown/back.
In the side projection leave the visible near horn-root window at x=798..817,y=482..501 exposed on the skull; the far-side root is occluded in true profile, not an extra floating hole. In back, represent corresponding paired crown partings x=1198..1217,y=482..501 and x=1278..1297,y=482..501. Do not draw the horns themselves. Preserve original guide pixels in all root windows.

EXACT LANDMARKS, ALL COORDINATES INCLUSIVE:
The original dark olive #967800 brow bars: FRONT x=248..277 and x=298..327,y=532..541; SIDE x=798..827,y=532..541.
The original dark olive eye squares: FRONT x=248..277 and x=298..327,y=552..581; SIDE x=798..827,y=552..581.
The original dark olive mouth bars: FRONT x=268..307,y=602..611; SIDE x=828..847,y=602..611.
EVERY pixel of all these marks must remain visible and byte-for-byte unchanged. No drawn features and no recolouring.
Clear forehead: no hair at or below y=521 in the front face zone x=238..337, or in the side face zone x>=788. The foreground forehead hairline ends by y=520, at least one full block above the brow bars. Temple locks may extend lower only outside those protected face/eye columns. The long front hair falls beside the neck, never across the centre of the face/neck. Side-view long hair falls behind the neck to the left of the face, not over the right-facing profile.

DUMMY IS LOCKED, NOT TO BE REPAINTED:
Keep original heads at exactly their original positions and sizes. Source front head spans x=188..387, side x=678..877, back x=1148..1347; skull tops y=462. Preserve every source pixel not actually covered by hair, including all yellow/olive blocks, existing guide colour variations, neck stub, silhouette and landmark marks. Treat the source as an immutable raster beneath the added wig: do not regenerate, beautify, shade, highlight, flatten, relight, smooth, recolour or resize any exposed dummy pixel. Keep its original dark olive outline wherever uncovered; NEVER replace it with orange-brown or the hair outline. Do not copy the placement map colours. Hair's own outline is separate from the unchanged dummy outline.

FIT AND SILHOUETTE:
Hair sits directly ON the skull. In side view the front edge of the hair contacts/overlaps the forehead continuously wherever it meets it: no magenta slit, no floating crest, no gap between wig and skull. Cover the full crown and back except the explicitly requested horn-root openings. No other yellow islands or holes above the hairline. The back view covers the back of the skull and neck as one continuous solid mane. In front, the long hair flows down both sides of the neck. In side, it hangs behind the neck. Draw each long lock completely, with dark outlined irregular pointed tips, with no shoulder-shaped cut-outs, no missing chunks, no horizontal cropped bottom. Aim for long ends around y=842..891; ALL hair and all marks must remain above y=960.

COLUMN CONTAINMENT:
Every newly drawn pixel of FRONT stays inside x=60..515; SIDE inside x=545..1000; BACK inside x=1020..1475. Nothing crosses the game crop cuts x=528 or x=1008. Plenty of magenta separation between views. Do not move heads to make space.

PIXEL STYLE AND EXACT PALETTE:
Hard 10x10 image-pixel art blocks matching the guide grid, whose block boundaries are x=8+10n,y=2+10n; all outlines one art pixel = 10 image pixels thick. No tiny pixels, antialiasing, blur, gradients, texture, glows, soft shadows or smooth vector curves. Four neutral hair tones ONLY: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; hair outline #24161f. Broad graphic locks with deliberate highlight bands, wild and dimensional through those flat blocks alone. No new yellow, gold, olive, skin, green, orange or blue. Background stays exactly solid #FF00FF. Do not change any original pixels outside the added hair. No text.
```


## Attempt 2

Built-in image tool; exactly one call. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false.

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce one raw 1536x1024 PNG, same canvas, alignment and three original dummy heads. This is hairstyle hr ONLY, "tiefling mane", attempt 2.

INPUT ROLES:
1. head-guide-key4.png is the EDIT TARGET and immutable underlying dummy.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad flowing locks, highlight bands, dark hair outline. Do not copy its people, skin, clothing, faces, poses, palette or hairstyles.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its brow bars, eye squares and mouth bars locate features exactly. Fit the hair around these exact positions; do not copy ANY of its feature colours or draw its features. The edit target remains image 1.

DRAW ONLY THE NAMED HAIR LAYER: same thick, wild, long tiefling mane in FRONT, right-facing SIDE, BACK, in that order. Large layered flowing locks with jagged outlined tips, broad highlights and a thick silhouette wider than the head, falling well past the neck. No horns: leave spaces for horns that will be separate layers. No other hairstyle, face, brows, eyes, nose, mouth, new ears, skin, beard, ornaments, body, shoulders, clothes, props, text, labels or ground.

PIXEL-PRESERVE THE TARGET: treat image 1 as a locked raster and draw hair over it. Every pixel not actually covered by hair must remain EXACTLY its original RGB value and original coordinate: background, exposed head, neck, ear shapes, dark olive landmark marks and original dark olive dummy outline. No re-rendering, recolouring, added highlights, shading, smoothing or changes to the dummy. Preserve even the existing colour blocks of the guide byte-for-byte; do not flatten, replace or reinterpret them. No new yellow, gold, olive, orange-brown, skin or green pixels. Keep the exposed dummy outline its original DARK OLIVE, never orange-brown, never a new hair outline. Background stays pure #FF00FF. Do not change head position, scale or proportions.

ART GRID AND PALETTE: every art pixel is a hard 10x10 image-pixel block on the target's grid (block boundaries x = 8 mod 10, y = 2 mod 10). No subpixels, blur, anti-aliasing, gradients, texture, fine strands or irregular block sizes. Hair uses only these four neutral grey tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline only #24161f, one art pixel (10 image pixels) thick, including where hair overlays the dummy. No accessories in this design.

EXACT LANDMARK KEEP-OUTS, inclusive coordinates in the 1536x1024 output:
FRONT brow bars x248-277 and x298-327, y532-541.
FRONT eye squares x248-277 and x298-327, y552-581.
FRONT mouth bar x268-307, y602-611.
SIDE brow bar x798-827, y532-541.
SIDE eye square x798-827, y552-581.
SIDE mouth bar x828-847, y602-611.
All those rectangles remain FULLY VISIBLE, unchanged original dark olive #967800, with no hair, no replacement face features. Hair must fit around the placement map's exact rectangles without copying its colours.
Forehead clearance: NO hair at or below y521 between x238 and337 in FRONT. NO hair at or below y521 to the right of x788 in SIDE. Leave a full block of bare forehead above the brow bars; this design has no brow-covering fringe. Temples may extend lower only outside the face/eye columns.

FRONT, MOST IMPORTANT: enforce a symmetric silhouette and symmetric inner hairline about x288 (the guide's centre boundary; corresponding pixel centres mirror x to 575-x). Leave EXACTLY equal visible face widths on the left and right at each row. Neither cheek may be covered more than the other. The long lateral mane falls continuously down BOTH sides of the neck to ragged outlined tips below y722, approximately y800-860. Keep the centre face open. Leave TWO clean 2-art-block-wide horn-root gaps directly above the OUTER ends of the brow bars: bare guide windows x238-257 and x318-337, y492-511, each 20x20 pixels, symmetric. Part the mane away from these roots and keep access to the gaps clear; do not paint horns, rings, magenta holes or invented yellow into them. Exposed pixels there are the original skull. Apart from these intentional horn-root gaps and the ordinary exposed face below the hairline, cover the whole crown and back of skull: no unintended yellow holes.

SIDE, MOST IMPORTANT: face points RIGHT, so ALL flowing locks sweep LEFT/backward, over and behind the skull and neck. NOTHING of the hair may stand forward/right of the forehead or face profile. In particular NO lock, spike, fringe, detached band or protruding hair anywhere in x850-890,y380-470; leave that entire box original magenta. Keep the leading/front hair edge BEHIND the forehead line and lying directly ON the skull, with no magenta gap between hair and head. Keep all side hair x<=837, including high tufts; around the crown let the front edge sweep BACKWARD/LEFT, not forward. Follow the actual skull staircase: rightmost guide pixel is x807 at y462-471, x817 at y472-481, x827 at y482-491, x837 at y492-501, x847 at y502-511, x857 at y512-561. Hair below the top of the skull may NOT protrude right of that staircase; the front hairline lies on the skull on its left/interior side. From y521 downward no hair right of x788. Preserve the exposed forehead/nose/mouth/chin profile and its olive outline exactly. Allow the corresponding visible horn-root opening above the side brow outer end, around x798-817,y492-511; original skull shows there, no horn. The far root is occluded in true side view. Hair must be in continuous contact with the back/crown of the head and fall behind the neck to ragged tips approximately y800-860. No floating clump.

BACK: the same wild layered mane viewed from behind, with crown locks parted consistently with the horn roots at the front. Cover the ENTIRE rear skull and neck, continuing below the neck in a continuous solid mane. No central yellow hole, bare neck cutout, shoulder cutouts, invented skin or artificial straight bottom. Finished jagged lock tips approximately y800-860.

STRICT VIEW BOUNDARIES: front drawing ONLY x60-515; side drawing ONLY x545-1000; back drawing ONLY x1020-1475. Nothing crosses the game cuts x528 or x1008. All hair ends ABOVE y960. Match the three heads exactly where the target already places them; use the generous surrounding magenta within each column for the thick mane. Keep every other target pixel untouched. Output the edited guide only, no extra layout.
```


## Attempt 3

Built-in image tool; exactly one call. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map), out/hr-attempt2-keep.png (hairstyle look only). transparent_background=false.

```text
Use case: precise-object-edit. Make ONLY hr "tiefling mane", a hair-only three-view game sheet, attempt 3. EDIT IMAGE 1; output exactly 1536x1024.

INPUT ROLES IN ORDER:
Image 1 head-guide-key4.png = THE EDIT TARGET. Its existing raster is immutable beneath the added hair.
Image 2 style-ref-r26.png = STYLE ONLY: chunky pixel clusters, broad flowing locks, highlight bands, dark outline. Do not copy its characters, poses, faces, clothes, hairstyles or colours.
Image 3 feature-map-key4.png = PLACEMENT MAP ONLY. Its coloured blocks mark the exact brow bars, eye squares and mouth bars. Fit this hair layer around those exact locations. Do not copy the map's colours or facial features; the edit target is still image 1.
Image 4 hr-attempt2-keep.png = HAIRSTYLE-LOOK REFERENCE ONLY. Keep this thick wild mane, layered swept locks, horn gaps, long pointed ends and clear side forehead. Do not copy its repainted dummy, off-palette colours, asymmetry or excessive side width.

PRIORITY CORRECTION FOR ATTEMPT 3:
Keep attempt 2's look but make the mane a little LESS WIDE. In the SIDE view its left/back edge must stay strictly RIGHT of x550, with comfortable margin: design all side hair within x568..837, and below y521 keep its right edge at x787 or less. Pull the backward lock tips inward; do not move the head. In FRONT all hair must stay strictly LEFT of x510; target a symmetric silhouette within x88..487. Do not stretch it toward the column borders. BACK hair within x1058..1437. The absolute allowed columns are front x60..515, side x545..1000, back x1020..1475; game cuts are x528 and x1008. No hair, outline or stray pixel crosses those cuts or the stricter front/side limits. These coordinates refer to the full 1536x1024 canvas, not cropped views.

ONLY ADD HAIR TO THE GUIDE:
Same coherent thick wild tiefling mane in FRONT, SIDE FACING RIGHT, BACK order, on the three original heads. Big flowing layered grey locks with broad highlight bands and irregular outlined tips, wider than the head, falling past the neck to about y842..871. No horns, horn stumps, accessories, face, eyes, brows, nose, mouth, new ears, skin, beard, other hairstyle, body, shoulders, clothes, props, labels, text or ground.

PIXEL-PRESERVATION IS ESSENTIAL:
Every original pixel the hair does not actually cover must stay at its exact original coordinate and exact original RGB colour, including the flat magenta background, all exposed yellow/olive guide blocks, neck stubs, olive landmark marks and original dark olive dummy outline. Treat image 1 as a locked raster, NOT as a drawing to regenerate. Do not relight, repaint, shade, add highlights, smooth, recolour, resize or shift any exposed dummy pixel. Preserve its existing flat colour blocks exactly. Do not flatten existing distinct guide blocks either. Original uncovered dummy outline stays dark olive, NEVER orange-brown and NEVER the dark hair outline. Add only hair pixels. Background remains exactly #FF00FF. Do not copy image 4's altered dummy or background.

EXACT PROTECTED LANDMARK RECTANGLES (inclusive original image coordinates):
Front brow bars x248..277 and x298..327, y532..541.
Front eye squares x248..277 and x298..327, y552..581.
Front mouth bar x268..307, y602..611.
Side brow bar x798..827, y532..541.
Side eye square x798..827, y552..581.
Side mouth bar x828..847, y602..611.
Every pixel in these rectangles remains fully visible and unchanged original #967800. No hair or drawn features there. The placement map is only to demonstrate these locations.

FOREHEAD AND SYMMETRY:
No front hair at or below y521 within x238..337. No side hair at or below y521 at x788 or farther right. The hairline stays at least one full 10-pixel block above the brow bars. No fringe over brows. Temples and descending locks stay outside the protected face/eye columns.
FRONT hair silhouette, inner hairline and highlight layout must be symmetric about the guide centre boundary x288; pixel-centre mirror mapping x -> 575-x. Expose equal widths of the left and right cheek on every row. Do not shift the face opening left or right. Hair falls as complete long locks down BOTH sides of the neck.

HORN ROOT GAPS:
Leave two clean 2-art-block-wide crown gaps directly above the OUTER ends of the front brow bars. Preserve bare original guide windows x238..257,y492..511 and x318..337,y492..511 (each 20x20 pixels, symmetric). Hair parts around them, leaving both entire windows clear. They expose existing skull, not magenta holes or invented yellow. These intentional horn-root gaps are the exception to full skull coverage above the hairline.
In side view preserve the corresponding visible root window x798..817,y492..511 on the original skull; the far root is occluded in true profile. No actual horns.
Back view: show consistent crown partings in the hair, but cover the full rear skull and neck as one continuous solid mane, with no central yellow hole.

SIDE FIT:
ALL long locks sweep LEFT/backward, over and behind the skull and neck. Nothing projects in front of the side forehead. No floating fringe, spike, band or clump. Keep x850..890,y380..470 entirely original magenta. Hair lies directly ON the head without any magenta gap where it contacts the skull. Follow the actual skull's front staircase: rightmost guide pixel x807 at y462..471, x817 at y472..481, x827 at y482..491, x837 at y492..501, x847 at y502..511, x857 at y512..561. In these rows hair must lie on the interior/left side of that contour, never farther right than the skull, and below y521 never right of x787. Above the skull all high tufts sweep backward, not forward. Preserve the exposed forehead/nose/mouth/chin outline exactly. Side mane's LEFTMOST tips stay x568 or greater, safely RIGHT of x550.

COVERAGE AND FINISH:
Except the intentional horn-root openings, cover the whole crown and back above the hairline; no stray yellow islands. Front long locks flow beside both sides of the neck; side long locks fall behind it; back hair covers the rear skull and neck and continues downward as a single solid connected mass. No gaps or cutouts for shoulders, no straight cropped bottom. Draw every pointed lock tip completely with its outline. All hair ends above y960. Match the original head sizes and positions exactly.

STYLE AND COLOURS:
Hard 10x10 image-pixel art blocks matching the guide grid: block boundaries x=8+10n, y=2+10n. Flat single-colour blocks, uniformly sized. Hair uses only four neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; hair outline #24161f, one art pixel = 10 image pixels thick, including at the hair/dummy boundary. No blur, antialiasing, gradients, texture, fine strands, subpixels or soft edges. No new yellow, gold, olive, skin, green, orange, blue or other colours. Existing guide colours remain unchanged where exposed. Output only the edited guide.
```
