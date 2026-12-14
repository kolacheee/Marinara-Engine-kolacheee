# Attempt 1

Built-in image tool. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `beard-map-key4.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Create ONLY design bd, "moustache", a beard-only game sprite sheet: a thick moustache only, with ends turned down past the corners of the mouth bar. No chin beard, cheek beard, sideburns, head hair, or new face.

INPUT ROLES:
Image 1, head-guide-key4.png, is the EDIT TARGET. Edit this exact image; preserve its canvas and all source pixels except pixels actually covered by the moustache.
Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, flowing locks with highlight bands, four tones, dark outline, Octopath Traveler HD-2D sprite feel. Do not copy its characters, hairstyles, skin, clothing, layout, or colours.
Image 3, beard-map-key4.png, is a PLACEMENT MAP ONLY. Its grey upper bands show where the moustache may sit, rows y582-601 immediately above the mouth bar; its grey lower bands mark where a chin beard would begin, y612 immediately below the mouth bar. The shapes follow the bd moustache design, not the grey rectangles. Do not edit the map or copy its grey rectangles. The edit target remains head-guide-key4.png.

PIXEL-PRECISE PLACEMENT (all coordinates are full-resolution image pixels, inclusive, origin top-left):
Canvas exactly 1536x1024. Keep FRONT, right-facing SIDE, BACK in their exact original positions, sizes, and view order.
Preserve ALL DARK OLIVE LANDMARKS #967800 completely unchanged:
BROW BARS: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BAR: front x268-307, y602-611; side x828-847, y602-611.
Draw NO moustache on any of those landmark pixels.

CRITICAL VERTICAL CORRECTION: Draw the moustache ONE BLOCK HIGHER than you would naturally. The main moustache sits ONLY in y582-601. Its lowest art-pixel row directly above the mouth is y592-601, with its bottom edge EXACTLY y601, not y611. The complete untouched dark olive mouth bar is visible at y602-611. Do NOT draw the moustache's lower edge on y602-611. Do NOT shift the mouth gap down to y612-621.
The placement map's upper band's bottom edge and the moustache's central bottom edge must coincide exactly at y601. For a chin beard the top edge must be exactly y612, never y602; however bd is MOUSTACHE ONLY, so do not paint the lower grey band and do not add a chin beard. Leave the chin under the mouth uncovered.
The moustache's turned-down END TIPS alone may descend beside and past the mouth corners, OUTSIDE the protected mouth-bar columns; they must never cross, cover, shrink, or recolour the mouth bar. Make a thick paired flowing moustache with a clear downturned end on each side, front view symmetric about x=288. Keep cheeks otherwise clear.
In the right-facing side view, show the same moustache attached directly to the upper-lip/profile surface, with a downturned end beside the mouth corner. Nothing may stand in front of the forehead or face profile; no floating band, no detached hair, no magenta gap between moustache and its attachment. Preserve the forehead and face silhouette. Back view is the original bald dummy unchanged: this moustache is not visible from behind.

PRESERVATION:
Treat the edit as adding a moustache layer over the existing guide. Every dummy pixel not covered by the moustache stays EXACTLY its original flat guide colour, including the original yellow colour blocks, olive neck, brow bars, eye squares, and mouth bar. Copy the original source pixels. Do not re-render the yellow head, shift its colours, smooth it, add highlights, shadows, outline, or change any existing colour boundary. Preserve the original background exactly flat #FF00FF. Do not repaint or flatten the guide's already-existing colour regions either.
No body, shoulders, clothes, props, ground, text, labels, extra ears, eyes, brows, nose, mouth, skin, or other designs.

PIXEL STYLE:
Use only moustache tones #3a3a40, #6e6e78, #a4a4ae, #d8d8e0 and outline #24161f. No other new colours. Clear chunky locks, restrained highlight bands, dark outline one art pixel thick wherever possible. All new art on the guide's exact 10x10 image-pixel block grid (boundaries x=8 modulo 10, y=2 modulo 10). Hard edges, identical block size throughout, no anti-aliasing, blur, gradients, or texture speckles. Keep the moustache compact to the mouth area and within the original face profile in side view.
Return one complete 1536x1024 edited sheet, not a crop, diagram, enlarged head, or comparison.
```

# Attempt 2

Built-in image tool; exactly one call in this run. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `beard-map-key4.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit image 1, head-guide-key4.png, to add ONLY bd: a compact THICK MOUSTACHE, two blocks tall across the upper lip with SHORT downturned ends. NO CHIN BEARD. This is a tiny local edit on the existing dummy sheet.

INPUT ROLES:
1. head-guide-key4.png = the sole EDIT TARGET. Preserve every source pixel except the small moustache footprint.
2. style-ref-r26.png = STYLE ONLY: chunky pixel clusters, flowing locks, highlight bands, four greys and dark outline, Octopath Traveler HD-2D look. Do not copy its characters, hairstyles, colours, clothing or composition.
3. beard-map-key4.png = PLACEMENT MAP ONLY. Its upper grey bands mark rows y582-601 for the moustache. Follow their precise vertical placement, but draw the moustache design, not grey rectangles. IGNORE the lower grey row: bd has NO chin beard. Do not edit the map. Edit target is still head-guide-key4.png.

MOST IMPORTANT: Previous attempt failed by making a huge horseshoe moustache covering the mouth and hanging to the chin. Make a THICK compact upper-lip moustache only, NOT a huge horseshoe. Draw the moustache ONE BLOCK HIGHER than you would naturally. All coordinates below are inclusive, full-resolution 1536x1024 image coordinates, origin top-left.

FRONT:
- Main upper-lip moustache occupies about x248-327 and EXACTLY the two art-pixel rows y582-591 and y592-601. Its lowest central row is y592-601; its bottom edge lands EXACTLY at y601.
- The two ends turn down beside the mouth bar corners only in x238-257 and x318-337, ending at y621 AT MOST. They are short ends, not long hanging legs, not a beard. The central moustache is ONLY two blocks tall; outline is included in that height, not extra height below.
- The entire original mouth bar x268-307, y602-611 remains dark olive #967800, completely visible and untouched. NO hair or outline on that bar. The visible mouth gap is y602-611, NOT y612-621.
- Below the mouth, leave the original yellow chin exposed: NO chin beard, no lower band, no grey at x268-307 from y612 downward. A chin beard would normally start at y612, but this design has NONE. Ignore the placement map's lower grey band completely.
- Symmetric paired moustache about x=288, compact chunky flowing lobes, short downward tips. Cheeks, jaw and neck remain uncovered.

SIDE, facing right:
- Same compact moustache attached at the upper lip, upper band approximately x808-857, ONLY y582-601; bottom edge precisely y601. Constrain it to the existing head silhouette at every row.
- Preserve mouth bar x828-847, y602-611 exactly dark olive. Only the short rear mouth-corner end may turn down beside it, toward x808-827, to y621 at most, within the original face silhouette. Nothing hangs to the chin.
- No hair stands in front of the forehead or face profile; no floating band, no gap, no protrusion beyond the original face silhouette.
BACK: moustache is invisible from behind. Copy the entire back dummy unchanged.

LOCKED LANDMARKS from BRIEF8: do not cover, redraw, recolour or shift ANY of these original dark olive #967800 pixels:
BROW BARS: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BAR: front x268-307, y602-611; side x828-847, y602-611.
Moustache starts at y582 directly below the eye squares, and ends centrally at y601 directly above the mouth bar. The mouth bar remains a full untouched ten-pixel-high olive strip between the moustache and exposed yellow chin.

EXACT PRESERVATION:
Canvas remains 1536x1024. Keep FRONT, right-facing SIDE, BACK in their exact original sizes, positions and order, on the exact flat #FF00FF background.
Every dummy pixel the moustache does not cover must stay EXACTLY its existing flat guide colour. Copy the original pixels, including all yellow regions, existing guide colour boundaries, olive neck, brow bars, eye squares and mouth bar. Do not re-render the dummy, change its colours, add highlights, shadows, outline or smoothing. The source already has distinct flat yellow colour regions: preserve them exactly; do not flatten them into one tone or repaint them.
No new face, head hair, sideburns, cheek beard, chin beard, jaw beard, ears, eyes, brows, nose, mouth, skin, body, shoulders, clothes, props, ground, labels, text or other designs.

PIXEL ART:
Every art pixel is a hard 10x10 image-pixel block on the existing grid: boundaries x=8 modulo 10 and y=2 modulo 10. Use ONLY moustache colours #3a3a40 #6e6e78 #a4a4ae #d8d8e0, outline #24161f. Four neutral grey tones, restrained highlight bands, chunky locks, dark outline within the specified footprint. No new yellow, gold, olive, skin, green or other colours. No gradients, anti-aliasing, blur, fine texture or inconsistent pixel sizes.
Return one complete edited sheet. Remember: two-block-high moustache at y582-601, tiny downturned ends to y621 maximum, fully untouched mouth bars, NO chin beard.
```

# Attempt 3

Built-in image tool; exactly one call in this run. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement map), `out/rejected/bd-attempt2.png` (moustache shape only). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Make a tiny local edit to image 1, head-guide-key4.png: add ONLY design bd, a THICK MOUSTACHE with short turned-down ends. NO chin beard, cheek beard, sideburns, head hair or new face. Return one complete 1536x1024 sheet.

INPUT ROLES:
Image 1: head-guide-key4.png is the sole EDIT TARGET. Keep its source pixels unchanged outside the moustache.
Image 2: style-ref-r26.png is STYLE ONLY: chunky pixel clusters, flowing locks, highlight bands, four tones and dark outline, Octopath Traveler HD-2D look. Copy no characters, hairstyles, skin, clothes, colours or composition.
Image 3: beard-map-key4.png is a PLACEMENT MAP ONLY. Grey upper bands mark the intended final moustache region y582-601, directly above the mouth bar; lower bands mark the chin-beard top at y612, directly below it. Shapes follow the design, not the grey rectangles. Do not copy the map or edit it. bd has NO chin beard, so leave the lower band area uncovered.
Image 4: out/rejected/bd-attempt2.png is MOUSTACHE SHAPE ONLY. Its thick paired moustache with short turned-down ends is right. Its vertical placement and re-rendered dummy are WRONG. Transfer the moustache shape ONE BLOCK UP, not the image's dummy, mouth gap, texture or colours.

MOST IMPORTANT: MOVE THE WHOLE MOUSTACHE UP ONE 10-PIXEL BLOCK FROM ATTEMPT 2.
In attempt 2 its middle lower row lies ON the mouth bar y602-611. That is forbidden. The intended final middle bottom edge is y601, with the complete original olive mouth bar visible at y602-611 between the downturned ends, which remain OUTSIDE x268-307.
MEASURED BIAS COMPENSATION: every previous beard landed exactly one block lower than requested. Therefore draw this moustache ONE BLOCK HIGHER than you would naturally. The compensated drawing instruction is: moustache's LOWEST CENTRAL ROW y582-591, bottom edge y591; request the VISIBLE DARK OLIVE GAP at y592-611 (two rows), with beard-top boundary y612. This deliberately high request compensates for the recurring +10 px shift, so the moustache bottom lands near y601. Do NOT place its bottom at y611. The actual original mouth bar y602-611 MUST stay fully dark olive #967800, never yellow, never grey, never outline. Do not move the gap down to y612-621. The placement map's intended final moustache bottom edge is exactly y601 and chin-beard top exactly y612; bd has no chin beard to draw. Preserve existing source pixels in the gap; the two-row gap request does not authorize painting over any guide colour or moving the original mouth bar.
Keep the thick flowing two-lobed silhouette of attempt 2, lifted one block, with SHORT downturned ends outside the mouth-bar columns. The ends alone can descend beside the bar, not across it. Outline is included in the moustache footprint, not an extra row below.

COORDINATES FROM BRIEF8 (inclusive image pixels, origin top-left):
BROW BARS: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BAR: front x268-307, y602-611; side x828-847, y602-611.
Every pixel of these marks stays exactly the original dark olive #967800. Never cover, shift, repaint, shrink or redraw them. In particular do not let the upward correction overlap any eye square.
Actual allowed final main moustache band: y582-601 at most. Front central bottom edge at y601, downturned ends OUTSIDE x268-307. Front symmetric about x=288. Leave the chin beneath the mouth exposed.
A chin beard would start at y612 and follow the jaw y642, extending no lower than y760, but bd is MOUSTACHE ONLY: add no chin/jaw beard at all.
SIDE facing right: same moustache with short downturned mouth-corner end, attached directly to the upper lip inside the original face silhouette. Keep the entire mouth bar x828-847, y602-611 visible and dark olive. No moustache or hair stands in front of the forehead or face profile; no protruding or floating band, no magenta gap at attachment.
BACK: moustache is not visible from behind. Copy the entire back dummy unchanged.

EXACT PIXEL PRESERVATION:
Treat this as a moustache overlay on image 1, not a re-render of a sheet. Every dummy pixel not covered by moustache stays EXACTLY its original flat guide colour: original yellow colour blocks, olive neck, brow bars, eye squares and mouth bar. Preserve original colour boundaries. No new highlights, shadows, outline, smoothing, texture or shifted yellow/olive colours. The guide already contains several flat yellow regions; preserve each original region exactly.
Keep canvas 1536x1024, exact original head sizes, positions and FRONT / right-facing SIDE / BACK order, flat #FF00FF background. No body, shoulders, clothes, props, ground, text, labels, extra ears, eyes, brows, nose, mouth or skin.

PIXEL STYLE:
Only new moustache colours #3a3a40 #6e6e78 #a4a4ae #d8d8e0, outline #24161f. Four neutral greys, chunky locks and restrained highlight bands, one-art-pixel dark outline within the specified footprint. Use exact hard 10x10 image-pixel blocks on the guide grid (boundaries x=8 modulo 10, y=2 modulo 10). No blur, anti-aliasing, gradients, speckled texture or other new colours.
Final priority: the full dark olive mouth bar shows between the turned-down ends; the thick moustache from attempt 2 is moved UP ONE block; all uncovered dummy pixels stay identical to head-guide-key4.png.
```

# Attempt 4

Built-in image tool; exactly one call in this run. Inputs: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement map). No earlier attempt attached. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit head-guide-key4.png to add ONLY design bd: a thick moustache with two short ends turned down past the mouth corners. This is a beard-only sheet. NO chin beard, cheek beard, sideburns, head hair or new face. Draw fresh using the placement map.

INPUT ROLES:
Image 1 head-guide-key4.png is the sole EDIT TARGET.
Image 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, flowing locks, highlight bands, four tones, dark outline, Octopath Traveler HD-2D look. Copy no characters, hairstyles, skin, clothing or composition.
Image 3 beard-map-key4.png is a PLACEMENT MAP ONLY. Its upper grey bands mark moustache rows y582-601 directly ABOVE the mouth bar. Its lower grey bands show where a chin beard would begin, exactly y612 directly BELOW the bar. The moustache bottom edge must land exactly at y601; a chin beard top edge would land exactly at y612, but bd has NO CHIN BEARD: do not paint the lower grey bands. Shapes follow the moustache design, not grey rectangles. Edit target is still head-guide-key4.png. No earlier attempt is supplied or to be copied.

PRECISE PLACEMENT, inclusive image-pixel coordinates, origin top-left:
Draw the moustache ONE BLOCK HIGHER than you would naturally. The main thick moustache is a TWO-BLOCK-HIGH BAND at y582-601, directly above the existing dark olive mouth bar, with its LOWEST CENTRAL ROW at y592-601. Its central bottom edge is y601, NOT y611. The outline is included in these rows.
FRONT: main paired moustache band x248-327, y582-601, symmetric about x=288. Two thick ends turn down at the mouth corners OUTSIDE the bar: left x248-267 and right x308-327, descending through y602-611 to about y621. These short ends alone extend below y601; no connecting lower band, no chin beard. The full mouth bar x268-307, y602-611 remains visible, untouched dark olive #967800. No hair or outline on the bar. The mouth gap is y602-611, never one block lower at y612-621. The chin below x268-307, y612 onward stays exposed original yellow.
SIDE, facing right: same moustache band follows the upper-lip surface in the placement map at y582-601, approximately x808-857, confined to the existing face silhouette. Bottom edge exactly y601. Full side mouth bar x828-847, y602-611 stays visible and untouched dark olive #967800. The short rear corner end may turn down outside those mouth-bar columns toward x808-827 to about y621, remaining within the source silhouette. No hair stands in front of the forehead or face profile; no floating band, no magenta gap, no protrusion beyond the original face profile.
BACK: moustache is invisible from behind. Preserve the entire back dummy exactly unchanged.

LOCKED DARK OLIVE LANDMARKS FROM BRIEF8:
BROW BARS: front x248-277 and x298-327, side x798-827, rows y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, rows y552-581.
MOUTH BAR: front x268-307, side x828-847, rows y602-611.
Every landmark pixel stays exactly original dark olive #967800. Never cover, move, recolour, shrink or redraw any mark. Main moustache starts at y582, directly below eyes, and ends y601, directly above mouth.
General beard boundary: chin beard starts y612, jaw line y642, hanging beard maximum y760; NONE is drawn for this moustache-only design.

PRESERVE SOURCE PIXELS:
This is a tiny moustache overlay on image 1. Every dummy pixel not covered by the moustache remains EXACTLY its existing flat guide colour. Copy the original pixels and colour boundaries: all yellow head regions, dark olive neck, brow bars, eye squares and mouth bars. The guide already has multiple flat yellow regions; keep those existing regions exactly. Do not re-render the dummy, shift its colours, add highlights or shading, smooth it, or add any outline to the dummy. No new yellow, gold, olive, skin or green.
Keep canvas exactly 1536x1024, background exactly flat #FF00FF, heads exactly the same sizes and positions, FRONT / right-facing SIDE / BACK order.
No body, shoulders, clothes, props, ground, text, labels, extra ears, eyes, brows, nose, mouth, skin or other designs.

PIXEL STYLE:
New moustache uses only four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and outline #24161f. Chunky locks, restrained highlight bands, dark outline one art pixel thick within the specified footprint. Use hard 10x10 image-pixel blocks on the guide grid, boundaries x=8 modulo 10 and y=2 modulo 10. Same block size throughout. No blur, anti-aliasing, gradients or texture speckles.
Return one complete edited sheet. Priority: moustache band ABOVE the fully visible olive bar, bottom y601, downturned ends only outside the bar, NO chin beard, and every uncovered source pixel unchanged.
```
