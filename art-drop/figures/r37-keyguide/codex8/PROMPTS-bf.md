

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `beard-map-key4.png`; transparent_background: false.

```text
Use case: precise-object-edit.
Create ONLY beard design bf "forked": a medium beard split into two points below the chin, with a matching moustache, as a beard-only game sprite layer on the existing dummy.

INPUT ROLES:
Image 1, head-guide-key4.png, is the EDIT TARGET. Edit this exact image, NOT head-guide-key3.png.
Image 2, style-ref-r26.png, is STYLE-ONLY: use its chunky pixel clusters, four-tone locks, broad flowing highlight bands and dark outline. Do not copy its characters, hairstyles, faces, clothing or palette.
Image 3, beard-map-key4.png, is a PLACEMENT MAP ONLY. Its grey bands show allowed moustache rows y582-601 and chin-beard starting row y612, with the olive mouth bar visible between. The finished shapes follow the forked beard design, NOT the grey rectangles. Do not edit the map or copy its rectangular bands into the output.

PRESERVE THE TARGET:
Keep the exact 1536x1024 canvas, flat #FF00FF background, and all three dummy heads in the exact original size and position, ordered FRONT, SIDE facing right, BACK. Every dummy pixel that the beard does not cover must stay EXACTLY its source guide colour. Preserve the existing flat yellow/olive pixel blocks verbatim: no re-rendering, no extra highlights, no recolouring, no new shading, no added outline around the dummy, no altered silhouette. Preserve all uncovered neck pixels too. Draw only the beard and moustache, no head hair, no face, no eyes, no brows, no new nose, no mouth, no ears, no skin, no body, no shoulders, no clothes, no props, no ground, no text.

PROTECTED LANDMARKS -- ALL COORDINATES ARE INCLUSIVE IMAGE PIXELS:
The existing dark olive #967800 brow bars remain fully visible and untouched: front x248-277 and x298-327 at y532-541; side x798-827 at y532-541.
The existing dark olive #967800 eye squares remain fully visible and untouched: front x248-277 and x298-327 at y552-581; side x798-827 at y552-581.
The existing dark olive #967800 mouth bars remain fully visible and untouched: FRONT x268-307 at y602-611; SIDE x828-847 at y602-611. These are dummy marks, never facial features to redraw.

CRITICAL ONE-BLOCK CORRECTION:
Draw the moustache ONE BLOCK HIGHER than you would naturally. The moustache may occupy rows y582-601 ONLY. Its LOWEST 10-pixel row is y592-601, with its bottom edge EXACTLY at y601. Do NOT draw its lower edge on y602-611. At y602-611, front x268-307 and side x828-847 must show the ORIGINAL UNTOUCHED OLIVE MOUTH BAR, not beard, outline, yellow, or magenta. The chin beard's TOP edge starts EXACTLY at y612, directly below the mouth bar; its first block row is y612-621. Do NOT shift the mouth opening down to y612-621. Match these exact edges to the placement map while shaping an actual moustache and forked beard, not rectangles.

BEARD SHAPE:
Grow the beard from the cheeks below the eye squares, with the sideburn line at the ears, along the jaw and chin. Keep it entirely clear of every brow and eye mark. In the front view make it symmetric about x=288, full enough to read as a medium beard, then divide the hanging lower end into two clearly drawn tapered points below the chin. Below the jaw line y642 it hangs IN FRONT of the neck as one connected beard mass, splitting only at its terminal fork; no neck-shaped cutout or shoulder gaps. All beard pixels must be at or above y760. Give both tips dark outlined ends, not a straight crop. The side view is the same beard following the jaw/chin profile, with the two tips overlapping as appropriate in profile. Nothing of the hair may stand in front of the forehead or upper face profile. At the mouth use only the placement-map moustache location, and keep the mouth bar clear. The BACK head stays bare and unchanged except, if needed, tiny beard/sideburn tips that actually project past the head's outline; no beard painted across the back of the skull.

PIXEL STYLE AND PALETTE:
Use the guide's aligned grid of 10x10 image-pixel art blocks, hard stair-step edges, consistent block size, no blur, no antialiasing, no gradients. Beard has big readable locks and highlight bands, using ONLY four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and a one-art-pixel dark outline #24161f around the beard and where it lies on the dummy. No accessories. Add no yellow, gold, olive, skin, green, or other colours. Existing guide colours remain exactly unchanged everywhere uncovered. Output the edited target sheet only.
```
## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `beard-map-key4.png`; transparent_background: false. Exactly one image-tool call in this run. Prompt follows verbatim.

```text
Use case: precise-object-edit. Edit the supplied target to create ONLY beard bf "forked": a medium full beard with a moustache and TWO distinctly pointed lower tips.

INPUTS:
Image 1 = head-guide-key4.png, the ONLY EDIT TARGET. Keep its exact pixels except where the new beard covers them. Do not edit key3.
Image 2 = style-ref-r26.png, STYLE-ONLY reference for chunky pixel clusters, flowing locks, broad highlight bands, four tones and dark outline. Do not copy any character, face, hairstyle, clothing or colour.
Image 3 = beard-map-key4.png, PLACEMENT MAP ONLY. Grey bands mark the nominal moustache zone y582-601 and chin-beard start y612. The original dark olive mouth bar is between them. The finished shapes must follow the forked beard design, NOT the grey rectangles. Still edit image 1, never image 3.

HIGHEST PRIORITY: MOUSTACHE UP ONE BLOCK, MOUTH BAR VISIBLE, STRONG TWO-POINT FORK.
Previous results placed moustache, mouth gap and beard top exactly ONE 10-pixel BLOCK too low. COMPENSATE for this measured bias: draw the moustache ONE BLOCK HIGHER than you would naturally. Commanded moustache LOWEST block row is y582-591, bottom edge y591. Commanded visible DARK OLIVE gap is y592-611, TWO block rows. Chin beard TOP edge is exactly y612, first block row y612-621; do not lower it. This intentional upward moustache command should land the actual moustache bottom near y601. The final required mouth bar is y602-611 and MUST remain dark olive #967800, never yellow, grey, black or magenta. Absolutely no moustache or its outline ON that mouth bar. Do not put the opening at y612-621. The placement map shows the nominal final boundaries: actual moustache bottom no lower than y601, actual chin beard begins y612. Use the higher y591 moustache instruction above to counter your placement bias.

ALL LANDMARK COORDINATES ARE INCLUSIVE IMAGE PIXELS:
BROW BARS, protected untouched dark olive #967800: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES, protected untouched dark olive #967800: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BARS, protected untouched dark olive #967800: FRONT x268-307, y602-611; SIDE x828-847, y602-611.
Never cover, shift, repaint, recolour or stylize those marks. They are dummy guide marks, not facial features to redraw.

FORKED DESIGN:
In front view, symmetric about x288. Beard grows from cheeks below the eye squares, sideburn line at ears, then covers cheeks, jaw and chin from y612 and hangs continuously IN FRONT of the neck below jaw line y642. Form one connected upper beard, then split clearly into TWO long tapered pointed tips below the chin. Make the fork unmistakable: a deep V-shaped notch centered at x288 between two distinct prongs, not just a small dent or two rounded lobes. Start the terminal notch below the chin, around y672, widening toward the bottom; left and right outlined points end around y720. Keep the two tips balanced, with chunky flowing highlight locks leading down each point. Preserve any underlying neck pixels exposed by that terminal V exactly. No neck-shaped cutout higher in the beard, no disconnected beard patches, no shoulder gaps. Nothing below y760.
Side view faces right and shows the same medium forked beard following the jaw/chin profile, with prongs overlapping naturally in profile and pointed ends around y720. Keep the moustache up and the side mouth mark clear. No head hair; nothing may stand in front of the forehead or upper face profile. At the lower face use the placement-map location.
Back view: leave the back of the head and neck exactly unchanged; only beard tips that genuinely project past the head silhouette could show, usually none. No beard across the back skull.

EXACT SOURCE PRESERVATION:
1536x1024 canvas, flat #FF00FF background, same three heads in original positions and sizes: FRONT, SIDE facing right, BACK. Every dummy pixel not covered by the beard stays EXACTLY its original flat guide colour. Copy the source pixel blocks verbatim, including existing yellow/olive blocks and outlines; no re-rendering, no added highlights, no new shading, no textures, no colour shifts, no altered silhouette, no new outline around dummy. The source's existing different yellow blocks must stay exactly as supplied, not be embellished or flattened into a new rendering. Neck remains exact wherever exposed. Beard-only sheet: no head hair, face, eyes, brows, new nose, mouth drawing, ears, skin, body, shoulders, clothes, props, ground, text, labels or accessories.

PIXEL ART:
Guide-aligned 10x10 image-pixel art blocks throughout. Hard edges, no antialiasing, no blur, no gradients, no fine texture. Beard colours ONLY four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and dark outline #24161f one art pixel thick, including beard/dummy boundary and pointed tips. Big readable locks with highlight bands as in style reference. No extra palette colours. Background and all uncovered dummy areas retain their exact source colours. Return only the edited target sheet.
```

# Attempt 3

Built-in image tool; one call. Attachments, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement only). No earlier attempts attached.

Exact prompt:

```text
Use case: precise-object-edit.
Create ONLY bf "forked": a beard-only game sprite sheet. EDIT IMAGE 1 head-guide-key4.png, NOT key3. Output exactly 1536x1024.
INPUT ROLES: Image 1 head-guide-key4.png is the EDIT TARGET; preserve its pixels wherever beard is absent. Image 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad flowing locks, highlight bands, four tones, dark outline. Do not copy its characters, hairstyles, bodies, clothes or colours. Image 3 beard-map-key4.png is a PLACEMENT MAP ONLY: grey bands show moustache rows and chin-beard starting row. The edit target remains Image 1. Draw fresh; no earlier attempts are attached or to be copied. Grey rectangles are placement guides, NOT the beard shapes to reproduce.

MOST IMPORTANT: draw the moustache ONE 10-PIXEL BLOCK HIGHER than you would naturally. Its complete silhouette INCLUDING dark outline occupies rows y582-601 only. Its LOWEST block row is y592-601, with bottom edge exactly y601. The dark olive mouth bar is the visible gap immediately BELOW the moustache, NOT a place to draw its lower edge. The chin beard's TOP block row is y612-621, with top edge exactly y612 directly BELOW the mouth bar. Follow these exact rows in BOTH front and side views. Do not open the mouth gap a block too low at y612-621. The placement map's grey moustache bands are directly ABOVE the mouth, and its lower bands indicate where the beard BEGINS. Replace those conceptual bands with shaped hair on IMAGE 1, without copying rectangular map shapes.

PIXEL COORDINATES are absolute, zero-based and inclusive on the 1536x1024 target:
- BROW BARS, front x248-277 and x298-327, side x798-827, all y532-541: keep every original dark olive pixel untouched.
- EYE SQUARES, front x248-277 and x298-327, side x798-827, all y552-581: keep every original dark olive pixel untouched. No beard touches these marks.
- MOUTH BAR, front x268-307, side x828-847, all y602-611: all of each bar stays fully visible and exactly original #967800, unchanged. NO moustache, outline, beard, or new mouth pixel inside these rectangles.
- Moustache rows y582-601 at most; lowest row y592-601. Chin beard starts at y612. Shape the moustache above the complete olive mouth bar, with cheek connections outside the mouth-bar rectangle.
- Jaw line y642. Beard descends continuously over cheeks, jaw and chin and hangs IN FRONT OF the neck below y642; no shoulder-shaped cut-outs. Maximum permitted bottom y760; this medium forked design ends near y720.
- Front view symmetric about x288. Beard splits BELOW the chin into TWO clear pointed tips with a deep, visibly open V notch centred on x288. Two pointed lock ends near y720, not one rounded point, not three points. Keep the upper beard connected.
- Side view faces RIGHT: beard follows jaw/chin profile, connects naturally below the eyes at the ear-side sideburn line, with moustache at the mapped rows. No hair floating or standing in front of the forehead or upper face profile. No head hair at all. Show a consistent profile of the same medium forked beard; tips may overlap in profile.
- Back view: preserve the entire bald back of head. Only beard/sideburn tips that actually project past the head silhouette may show; usually little or nothing. Do not place a beard on the back of the skull or neck.

DESIGN: bf forked, medium full beard over lower cheeks, jaw and chin, matching moustache, two clearly separated pointed lower locks. Broad stylised flowing grey locks, calm highlight bands and a one-art-pixel dark outline around beard and against dummy. Not a goatee with bare cheeks. Beard and moustache only, no face or scalp hair.

STRICT PRESERVATION: Keep canvas, flat #FF00FF background, front/side/back order, head positions, head sizes, silhouettes and neck stubs pixel-for-pixel identical to Image 1 wherever not covered by the beard. Every uncovered dummy pixel retains EXACTLY its original flat guide colour, including existing yellow/olive guide blocks. Do not re-render, repaint, recolour, smooth, relight or add highlights or shading to the yellow head, olive marks or neck. Preserve existing source blocks as-is; do not reinterpret them. No new yellow, gold, olive, skin, green or blue. No new outline around exposed dummy. No eyes, brows, nose, mouth, ears, skin, head hair, body, shoulders, clothes, accessories, props, ground, labels or text.

PIXEL STYLE: Each art pixel is a uniform 10x10 image-pixel block on the guide grid (block boundaries x=8 modulo 10 and y=2 modulo 10). Hard square stepped edges, no blur, antialiasing, gradients, texture noise or subpixel details. Beard colours ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; outline ONLY #24161f. Preserve original guide colours outside the beard.
Final priority check: moustache bottom y601; untouched olive mouth row band y602-611 at front x268-307 and side x828-847; beard starts y612; two front points near y720 and V notch centred x288; uncovered dummy and all landmark marks unchanged.
```



## Attempt 4

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `beard-map-key4.png`. No earlier attempts attached.

```text
Use case: precise-object-edit.
Create ONLY bf "forked": a medium beard with a moustache, splitting below the chin into TWO clear pointed tips with a V notch centred at x288, tips near y720.

INPUT ROLES:
1. head-guide-key4.png is the EDIT TARGET. Edit this image, preserving its exact 1536x1024 canvas and every uncovered original pixel.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four grey tones, flowing locks, highlight bands, dark outline. Do not copy its characters, hairstyles, colours, bodies, or faces.
3. beard-map-key4.png is a PLACEMENT MAP ONLY. Its grey rectangles show moustache rows y582-601 above the mouth and beard beginning y612 below the mouth; shapes must follow the forked beard design, NOT the grey rectangles. Do not edit the map or copy its guide bands. No earlier attempt is supplied or should be imitated.

CRITICAL PLACEMENT / MEASURED BIAS COMPENSATION:
Earlier outputs placed the moustache and mouth gap exactly one 10px block too low. DRAW THE MOUSTACHE ONE BLOCK HIGHER THAN YOU WOULD NATURALLY. For this attempt ask the moustache's LOWEST row to be y582-591 (including its dark outline), leave a visible DARK OLIVE gap across y592-611 (two block rows), and start the chin beard TOP at exactly y612. Apply this same compensation in front and side views. The intended final moustache must never extend onto y602-611. The actual guide mouth bars at front x268-307, side x828-847, y602-611 MUST REMAIN VISIBLE, UNTOUCHED DARK OLIVE #967800, never yellow, grey, black, or beard. Retain the original guide pixels in the extra clearance row y592-601; any already-olive pixels remain olive, no repainting the yellow dummy to invent a gap. The real mouth bar itself is the mandatory dark olive separation. Lock the beard's top edge to y612, immediately below the mouth bar. Use the map for that exact edge, do not shift the beard down to y622. Moustache edge is requested at y591 as compensation for the measured downward drift. No moustache pixels anywhere on the mouth bar.

EXACT LANDMARKS FROM BRIEF8 (inclusive image-pixel coordinates, origin top left):
BROW BARS front x248-277 and x298-327, side x798-827, y532-541.
EYE SQUARES front x248-277 and x298-327, side x798-827, y552-581.
MOUTH BAR front x268-307, side x828-847, y602-611.
All marks are dark olive #967800. These are dummy landmarks, not facial features to redraw. Keep every brow bar, eye square and mouth bar exactly untouched and visible; no beard coverage of them. Beard may grow on cheeks below the eye squares from y582, from the ear sideburn line over jaw and chin. Jaw line y642. Below y642 the beard hangs IN FRONT of the neck as one connected beard mass which splits only at its terminal V notch into two outlined points. Maximum beard extent y760; bf tips near y720. Front beard symmetric about x288. Clearly separate two pointed lower tips, not a single point, rounded end, or three prongs. The V notch centred x288 must be obvious.

THREE VIEWS:
Keep front / right-facing side / back in their original positions and sizes. Same forked beard in each view. Front: medium beard connected over cheeks and jaw, moustache above the visible mouth bar, strong fork below chin. Side: beard follows jaw/chin profile, drops forward of neck; moustache attaches at its proper position below nose, with the original mouth bar visible. Nothing stands in front of the forehead or upper face profile; no head hair, detached tuft or floating fringe. Back: preserve the entire bald rear head and neck; show only beard/sideburn tips that actually project past the head silhouette, usually almost nothing. Do not draw the frontal beard onto the back of the head.

PIXEL ART / PALETTE:
10x10 image-pixel blocks on the guide grid, hard edges, no anti-aliasing, blur, gradients or tiny subpixels. Flowing beard locks and broad highlight bands in only #3a3a40 #6e6e78 #a4a4ae #d8d8e0, with one art-pixel dark outline #24161f around beard edges and where beard meets dummy. Outline is included in the placement limits. No accessories.
Keep the flat #FF00FF background exact. Every dummy pixel not covered by the beard stays EXACTLY its original guide colour: preserve original yellow regions, existing tonal boundaries, olive marks and neck pixel-for-pixel. Do not re-render, recolour, brighten, shade or add highlights or outlines to the yellow head or olive neck. Only the newly added beard has new shading. No face, eyes, brows, nose, lips, mouth drawing, skin, new ears, head hair, body, shoulders, clothes, props, ground, text, labels or additional panels.
Return one raw edited sheet at 1536x1024.
```
