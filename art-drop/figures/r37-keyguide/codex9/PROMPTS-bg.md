# bg dwarf beard — image prompt

## Attempt 1

Built-in image tool; four local images attached in the order listed below. Exactly one attempt requested. `transparent_background: false`.

```text
Use case: precise-object-edit. Edit IMAGE 1 only: head-guide-key4.png. Produce one beard-only sprite sheet, design bg "dwarf", on the existing dummy. Keep the 1536x1024 canvas at its original size and coordinates.

INPUT ROLES, in attachment order:
1. head-guide-key4.png is the EDIT TARGET. Preserve this exact image under the new beard layer.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, big flowing locks, highlight bands, bold dark outlines, Octopath Traveler HD-2D sprite aesthetic. Do not copy its characters, faces, costumes, hairstyles, colours, scale or composition.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks locate the brow bars, eye squares and mouth bar exactly. The beard layer must fit around/onto these exact facial-feature places. DO NOT copy any map colours or draw its features; the edit target is still image 1.
4. beard-map-key4.png is a second PLACEMENT MAP ONLY: grey bands show allowed moustache placement y582-601 immediately above the mouth bar and chin-beard starting row y612 immediately below it. Use these locations, not the map pixels or colours.

DRAW ONLY bg "dwarf": a huge full grey beard with a moustache, becoming TWO thick braided tails with BLUE metal rings, hanging down to y840. All three views depict the same beard: FRONT, SIDE FACING RIGHT, BACK, in that exact order and at the existing dummy positions. Beard grows naturally from cheeks below the eye squares, with a sideburn line at the ears, follows the jaw and chin, and below jaw line y642 hangs IN FRONT OF the neck as a complete unbroken beard before splitting into two substantial braids. Build braids from fat overlapping alternating lobes with curved highlight bands and shadows, not chain links or checkerboards. Give each braid blue rings and fully drawn outlined tips. The long beard is free hanging: no shoulder gaps or body-shaped cut-outs. BRIEF9's y840 length overrides BRIEF8's usual y760 maximum. Nothing at or below y960.

EXACT LANDMARKS: integer image pixels, inclusive bounds, origin at top left. All of these must remain completely visible, unchanged #967800, pixel for pixel from image 1:
Front brow bars x248-277 and x298-327, y532-541.
Front eye squares x248-277 and x298-327, y552-581.
Front mouth bar x268-307, y602-611.
Side brow bar x798-827, y532-541.
Side eye square x798-827, y552-581.
Side mouth bar x828-847, y602-611.
The moustache sits directly ABOVE the mouth, within y582-601, never on the mouth bar or in the eye squares. Front beard-map moustache band x248-327, side band x808-857; these indicate the placement, with natural beard connections outside the protected mouth. Chin beard starts at y612, directly BELOW the mouth bar, with no yellow gap between the mouth and chin beard. Keep the mouth bar exposed as an exact rectangular olive slot, not a drawn mouth. No beard or outline over ANY landmark.

VIEW FIT: Front drawing only within x60-515, side only within x545-1000, back only within x1020-1475. Game cuts are x528 and x1008: never approach or cross these cuts. Front beard symmetric about x288. In side view the beard touches and follows the original cheek, jaw and chin profile continuously: it lies ON the head, not floating off it, with no magenta gap. The braids hang in front of the side neck and may overlap in profile. In BACK view, the skull and neck obscure the beard: show only beard portions protruding beyond the head silhouette; do not paint beard on the back of the skull or neck, and do not invent rear scalp hair or a pair of back ponytails.

PIXEL STYLE / PALETTE: every art pixel is a hard 10x10 image-pixel block on the existing guide grid (grid edges x=8+10n, y=2+10n). One-art-pixel (10-image-pixel) outline #24161f around the beard and where it meets the dummy. Beard uses exactly these four grey tones: #3a3a40 #6e6e78 #a4a4ae #d8d8e0. Blue metal rings use only #183080 #2848c0 #6088f0 #a8c0ff. No blur, antialiasing, gradients, texture noise, tiny subpixels or variable block sizes.

CRITICAL PRESERVATION: Do not re-render the dummy. Every source pixel the beard does not cover must remain EXACTLY its original RGB value and original coordinate, including all pre-existing flat yellow/olive blocks, highlights already in the guide, the neck, ears and all landmark marks. Do not add highlights, shading, new yellow, orange, gold, brown, skin or olive. Keep every uncovered original dummy outline dark olive, never orange-brown. Do not flatten or recolour the existing guide either. Keep the background exactly flat #FF00FF. Do not move, enlarge, shrink or reshape any head. Draw no face, eyes, brows, nose, mouth, new ears, skin, head hair, body, shoulders, clothes, props, other ornaments, text, labels or extra designs. The only new layer is the requested grey dwarf beard with its moustache and blue braid rings.
```


## Attempt 2

Built-in image tool; one call. Input order: `head-guide-key4.png`, `style-ref-r26.png`, `feature-map-key4.png`, `beard-map-key4.png`. `transparent_background=false`.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png, the original 1536x1024 dummy sheet. Add ONLY bg "dwarf" beard, seen FRONT, SIDE FACING RIGHT, BACK. This is a beard-only game layer on an immutable dummy, not a new character illustration.

INPUT ROLES, in attached order:
1. head-guide-key4.png = EDIT TARGET. Preserve its canvas, positions, proportions, all uncovered pixels and original colours EXACTLY.
2. style-ref-r26.png = STYLE ONLY: chunky pixel clusters, broad flowing locks and highlight bands, bold dark outlines. Do not copy its characters, haircuts, bodies, faces, colours or lighting.
3. feature-map-key4.png = PLACEMENT MAP ONLY. Its coloured blocks show exact locations where other face layers will go. The beard must fit around/onto these exact places without obstructing the marks specified below. Do NOT copy this map's colours or facial features; the edit target remains image 1.
4. beard-map-key4.png = BEARD PLACEMENT MAP ONLY. Grey bands locate the allowed moustache above the mouth and chin start at y612. Use their horizontal positions exactly. Use the UPPER HALF of the moustache band to compensate for the previous downward error: moustache LOWEST occupied block row is y582-591. Leave the lower half of that band clear. Never copy a map over the dummy.

HIGHEST PRIORITY: MOUTH PLACEMENT, IN IMAGE PIXELS, inclusive coordinates.
Front mouth landmark is x268-307, y602-611. Side mouth landmark is x828-847, y602-611. Every pixel of both original dark olive #967800 mouth bars must remain untouched, clearly visible.
Front moustache central band x248-327; side moustache band x808-857. The moustache's LOWEST row of 10px blocks, INCLUDING OUTLINE, must be y582-591, never y602-611. A visible OPEN GAP is at y592-611, containing the unchanged dark olive mouth bar at y602-611. Preserve the existing dummy pixels in this gap: do not paint a new mouth, do not recolour yellow gap pixels olive, do not fill the gap with beard shadow. The gap belongs HERE, not down at y621-638. Chin beard TOP starts exactly y612: front chin start x248-327, side chin start x818-837, expanding below into the full beard. Do not shift these features down. Beard can connect around the outer sides of the gap, never over the mouth bars.

OTHER IMMUTABLE LANDMARKS:
Front brow bars x248-277 and x298-327, y532-541.
Side brow bar x798-827, y532-541.
Front eye squares x248-277 and x298-327, y552-581.
Side eye square x798-827, y552-581.
ALL remain the original dark olive #967800, exact original shape and pixel position. No beard or outline over them. No eyes, eyebrows, nose, mouth, ears or skin are to be drawn. These olive blocks are guide marks, not a face to render.

DESIGN bg ONLY: a huge, full dwarf beard with a substantial moustache, splitting into TWO thick woven braids with BLUE METAL RINGS. Four neutral grey hair tones only: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Dark beard outline #24161f one art pixel thick (10 image pixels). Rings only in blue family #183080 #2848c0 #6088f0 #a8c0ff. Broad locks and alternating overlapping braid lobes, clear highlight bands, not chain links or tiny noisy strands. Moustache belongs directly above the existing mouth location and chin beard directly below it. Beard roots grow from cheeks below eye squares and sideburn line at ears, follow jaw and chin; below jaw y642 it hangs in front of the neck as an unbroken beard mass dividing into two complete braids. Front balanced about x288. Same beard consistently from three sides.

LENGTH IS STRICT: rings sit around y760-800. Draw tapered, fully dark-outlined braid tips; lowest outline pixel at y840 at the very latest, preferably finish last full 10px block at y831. Never extend to y890. No straight cutoff. Nothing anywhere below y960.

SIDE: beard roots lie ON and TOUCH the head/jaw with no magenta gap, following the right-facing profile; not a floating beard. Preserve skull and uncovered ear/nose silhouette as in target. Fit all side beard and braids within x545-1000.
BACK: all original back-of-head AND neck pixels remain UNTOUCHED. The beard is on the face, hidden by head and neck from this angle. Show ONLY beard parts protruding OUTSIDE the original head/neck silhouette, e.g. braid ends visible beside and below the neck. NEVER paint grey, outlines or rings on top of the back head or neck. Do not add back hair. Exposed braid ends end by y840 and correspond to the same two braids seen in front.

SHEET AND PIXEL INVARIANTS:
Keep 1536x1024, exact original flat #FF00FF background, original three dummy positions and sizes, front/side/back order. All new art stays within its own column: front x60-515, side x545-1000, back x1020-1475. Leave cut boundaries x528 and x1008 clear.
Draw hard 10x10 image-pixel blocks on the guide grid (guide edges aligned x ending 8 and y ending 2). No smoothing, anti-aliasing, gradients, blur, fine texture, small pixels or lighting changes.
Every uncovered target pixel must be copied unchanged. The dummy already contains multiple flat yellow and olive blocks: retain each original flat colour exactly, with no added highlight, shade or colour shift. Preserve original DARK OLIVE dummy outline wherever uncovered; NEVER orange-brown, never replace it with beard outline. Add #24161f only to beard edges.
ONLY THE NAMED BEARD AND ITS BLUE RINGS. No head hair, face, new ears, skin, body, shoulders, clothes, props, other designs, labels, text or watermark. Large blank magenta area above remains blank. Preserve target, overlay beard only.
```


## Attempt 3

Built-in image tool; exactly one call in this run. Inputs in order: `head-guide-key4.png`, `style-ref-r26.png`, `feature-map-key4.png`, `beard-map-key4.png`. `transparent_background=false`.

Exact prompt:

```text
Use case: precise-object-edit. EDIT IMAGE 1 ONLY, head-guide-key4.png. Add ONLY bg "dwarf" beard to its original dummy sheet. Keep the 1536x1024 canvas, original positions and all uncovered original pixels.

ATTACHMENT ROLES IN EXACT ORDER:
Image 1 = head-guide-key4.png, the EDIT TARGET, immutable under the new beard layer.
Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, broad flowing locks, highlight bands, bold outlines, Octopath Traveler HD-2D look. Copy no characters, faces, costumes, haircuts, colours or lighting.
Image 3 = feature-map-key4.png, PLACEMENT MAP ONLY. The coloured blocks show the exact positions of brows on brow bars, eyes on eye squares and mouth on mouth bar. This beard layer must fit around/onto those exact feature places while leaving the protected marks visible. DO NOT COPY ITS COLOURS or facial features. The edit target remains image 1.
Image 4 = beard-map-key4.png, PLACEMENT MAP ONLY. Grey bands show the anatomical moustache zone y582-601 above the mouth and chin start y612. Do not copy map colours or paste the map. For this attempt apply the explicit placement compensation below.

MOST IMPORTANT: SMALL MOUSTACHE, HIGHER MOUTH OPENING.
Previous attempts made an oversized curled moustache that covered the real mouth bar, with the opening two blocks too low. This time make a SMALL, restrained moustache only TWO 10px BLOCKS TALL TOTAL including its outline. No big curls, no drooping handlebar loops.
Ask its LOWEST BLOCK ROW to be y572-581 beside the nose (the previous downward tendency will shift it onto y582-601). Keep it beside the nose and NEVER across the protected eye squares: in the front, any moustache pixels within y552-581 must stay in the nose-side corridor x278-297 or outside the eye columns; in the side, keep that raised portion to the right of x827.
Leave a WIDE VISIBLE DARK OLIVE MOUTH SLOT at y592-621, with NO HAIR OVER IT. Front slot spans at least x268-307; side slot at least x828-847. The existing dark olive mouth bar is the visible olive part of this slot. Preserve surrounding original yellow pixels too: do not paint a larger olive mouth or draw a face. Chin beard starts at y622, front x248-327 and side x818-837, expanding into the full beard below. The slot must be immediately at the existing mouth location, not displaced down the chin. Beard can connect around the outer sides of this slot.
The actual original mouth bars MUST remain completely visible, unchanged olive: FRONT x268-307, y602-611; SIDE x828-847, y602-611. Never put moustache, beard, shadow or outline over either bar.

ALL IMMUTABLE LANDMARKS (inclusive image-pixel coordinates, origin top left):
Front brow bars x248-277 and x298-327, y532-541.
Side brow bar x798-827, y532-541.
Front eye squares x248-277 and x298-327, y552-581.
Side eye square x798-827, y552-581.
Front mouth bar x268-307, y602-611.
Side mouth bar x828-847, y602-611.
Every pixel in these rectangles stays exactly original #967800. No features are drawn on them. Do not render eyes, eyebrows, nose or mouth.

DESIGN bg ONLY: huge full neutral-grey dwarf beard, small moustache, TWO thick woven braids with BLUE METAL RINGS, tapered outlined tips ending BY y840. Preserve the two-braid concept: two heavy descending plaits, alternating broad overlapping lobes, one blue ring around each near y760-790, short pointed grey tips below. No chain links or checkerboards. Front balanced about x288. Beard grows from cheeks below eye squares and sideburn line at ears, follows jaw and chin; below jaw line y642 hangs IN FRONT of neck as a complete unbroken beard mass before dividing into the two braids. No body-shaped gaps or shoulder cutouts. Finish last full tip blocks by y831 if necessary so no outline exceeds y840. BRIEF9's y840 overrides the normal beard y760 limit. Absolutely nothing below y960.

SAME BEARD IN THREE VIEWS: FRONT, SIDE FACING RIGHT, BACK in original order.
Front drawing stays inside x60-515.
Side drawing stays inside x545-1000; beard roots lie ON the existing head, touching the cheek, jaw and chin continuously without a magenta gap. Profile braids can overlap; do not float beard away from skull.
Back drawing stays inside x1020-1475. Back skull and neck occlude the beard: leave EVERY original back head and neck pixel untouched. Only portions protruding outside the original head/neck silhouette may show, including braid tips beside/below the neck. No beard painted onto back skull, no scalp hair or back ponytails.
Game cuts x528 and x1008 stay clear.

EXACT PIXEL STYLE AND COLOURS:
Hard, flat 10x10 image-pixel blocks on guide grid, edges x=8+10n and y=2+10n. Uniform block size, no anti-aliasing, blur, gradients, texture noise, tiny pixels or soft edges.
Beard four greys ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; beard outline #24161f one art pixel (10px) thick. Blue rings ONLY #183080 #2848c0 #6088f0 #a8c0ff. No new yellow, orange, gold, brown, green, olive or skin.

PRESERVE THE GUIDE PIXEL FOR PIXEL: Overlay only the beard and rings. Do not re-render, repaint, smooth or relight the dummy. Every source pixel not covered by the named layer stays exactly its original flat guide colour at exactly its original position, including existing yellow/olive blocks, existing highlights, ears, neck, outline and landmark marks. Do not add highlights or shading, and do not flatten the guide's existing blocks. Uncovered dummy outline stays original DARK OLIVE, NEVER orange-brown and never replaced with the beard outline. Keep the background exactly flat #FF00FF. Keep all head shapes, sizes, coordinates and view order unchanged.
Draw no face, head hair, new ears, skin, body, shoulders, clothes, props, other designs, labels, text or watermark. Large blank area above stays blank. This is a beard-only sheet on the original dummy.
```
