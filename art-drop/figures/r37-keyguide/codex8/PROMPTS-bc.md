# bc — exact image-tool prompt

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

```text
Use case: precise-object-edit.
EDIT the first attached image, head-guide-key4.png, as the exact pixel-preserved base. The second attached image, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four-tone locks, highlight bands and dark hair outline, never its characters, hairstyles, faces, bodies or colours.

Make ONLY beard design bc, "goatee": a moustache JOINED around the outside corners of the visible mouth bar to a small pointed chin beard, cheeks clear. This is a beard-only game layer on three bald dummy heads, FRONT / SIDE FACING RIGHT / BACK in the existing order and locations. No scalp hair, no sideburns over cheeks, no additional face features, ears, skin, body, shoulders, clothes, props, ground, text or labels. The back dummy stays completely unchanged because this small frontal goatee does not project past the back head outline.

HIGHEST PRIORITY: preserve the original canvas exactly 1536x1024 and all existing guide pixels outside the beard overlay. Copy the underlying guide; do not redraw, relight, rescale, move, outline or reinterpret any dummy. Every uncovered yellow/olive pixel must retain its EXACT original flat guide colour and position, including the guide's already-present block colours: do not add highlights, shading, or shift colours; do not flatten/repaint the existing guide blocks either. Flat background remains exactly #FF00FF. Do not copy the rendered yellow lighting from a different image.

Coordinates below are inclusive IMAGE PIXELS, origin at top left. One art pixel is a hard 10x10 image-pixel block on the existing grid (x boundaries ending in 8, y boundaries ending in 2). Draw no antialiasing, blur, gradients, tiny texture or off-grid detail. Beard palette ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0, with a one-art-pixel #24161f outline around the beard and against the dummy. Use chunky coherent locks and restrained four-tone highlight bands in the style reference's hair language.

PROTECTED DARK OLIVE LANDMARKS: all must remain visible and EXACTLY unchanged #967800, with no beard or added features on them.
- FRONT brow bars x248-277 and x298-327, y532-541.
- SIDE brow bar x798-827, y532-541.
- FRONT eye squares x248-277 and x298-327, y552-581.
- SIDE eye square x798-827, y552-581.
- FRONT mouth bar x268-307, y602-611.
- SIDE mouth bar x828-847, y602-611.
These are guide marks, NOT eyes or a mouth to render. Do not paint over ANY mark.

CRITICAL VERTICAL CORRECTION: DRAW THE MOUSTACHE ONE FULL BLOCK HIGHER THAN YOU WOULD NATURALLY. The moustache is directly ABOVE the mouth bar, confined to y582-601 at most. Its LOWEST 10-pixel row is y592-601, INCLUDING its dark outline. Absolutely no moustache lower-edge/outline on y602-611 over the mouth bar. The visible mouth opening is the EXISTING OLIVE BAR at y602-611, NOT a new hole at y612-621. The chin beard's TOP ROW is exactly y612-621, beginning at y612 immediately BELOW the bar, not at y622. Front x268-307,y602-611 and side x828-847,y602-611 MUST show untouched #967800. Join moustache to chin beard only around the mouth bar's outside corners without crossing the protected bar. Do not draw lips, teeth, black mouth cavity, or yellow replacement gap.

FRONT: symmetrical goatee about x=288. Keep cheeks clear. Small, neatly pointed central chin beard with a matching moustache, connected at the outer mouth corners. It follows the chin/jaw, not a full cheek beard. Below jaw y642 it hangs IN FRONT OF the olive neck as one solid unbroken shape ending in a properly outlined small point; no neck-shaped notch, gap, or straight chopped end. Absolute lower limit y760; this is a SMALL pointed goatee, not the long beard design.
SIDE: same goatee viewed in right profile, attached directly to the lower face/chin and following the jaw profile. Nothing of the hair may stand in front of the forehead or upper face profile. No detached strip, no magenta gap between beard and chin, no forehead hair. Retain all original forehead/nose/profile pixels outside the beard. Moustache directly above the existing side mouth bar, lowest row y592-601; mouth bar x828-847,y602-611 exposed; chin beard begins at y612.
BACK: copy the entire back dummy and neck unchanged, with no scalp hair and no beard visible through the head.

Preservation is more important than decorative detail. Add only this small goatee overlay in the front and side views, keeping every uncovered source pixel identical. Output exactly one edited sheet.
```

## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit. Make exactly one edited beard sprite sheet.
Input 1, head-guide-key4.png, is the EDIT TARGET: use its existing pixels as the immutable base. Input 2, style-ref-r26.png, is STYLE ONLY for chunky hair clusters, four grey tones, flowing locks, highlight bands and dark outline. Do not copy its characters, hairstyles, skin, outfits or composition.

Draw ONLY bc "goatee": a moustache ring above a small pointed chin beard below, JOINED at the mouth corners OUTSIDE front x268-307. Cheeks clear. Front / right-facing side / back views stay in their exact original positions. No other beard designs. No head hair, no new face, eyes, brows, nose, lips, ears, skin, body, shoulders, clothes, accessory, prop, ground, text or label. The back view remains the original bald dummy, entirely unchanged.

MOST IMPORTANT: the previous attempt drew a dark moustache/outline bar ON the mouth bar and a yellow gap BELOW it. Do not repeat this. The central opening of the goatee must show the DARK OLIVE mouth bar, never yellow, never a black moustache bar. The moustache ring connects to the chin beard around the OUTSIDE mouth corners, not through the mouth bar. Include the dark outline when calculating moustache height.

MEASURED BIAS COMPENSATION: in previous runs the moustache and opening landed exactly ONE 10 px BLOCK LOWER than requested. Draw the moustache ONE FULL BLOCK HIGHER than you would naturally. For this attempt ask/draw the moustache's LOWEST row at y582-591, with a visible DARK OLIVE gap at y592-611 (TWO ROWS), and the chin beard TOP at y612. This deliberate upward compensation should land the moustache bottom near y601. Do not lower the chin beard top: it starts at y612, never y622. The actual protected mouth bar is y602-611 and must survive unchanged. The final intended moustache may occupy y582-601 at most, lowest permitted final row y592-601, with absolutely no beard or outline over the central mouth bar at y602-611. Never move the opening down to y612-621.

EXACT PROTECTED LANDMARK COORDINATES from BRIEF8, inclusive IMAGE pixels, origin top-left:
FRONT BROW BARS x248-277 and x298-327, y532-541.
SIDE BROW BAR x798-827, y532-541.
FRONT EYE SQUARES x248-277 and x298-327, y552-581.
SIDE EYE SQUARE x798-827, y552-581.
FRONT MOUTH BAR x268-307, y602-611.
SIDE MOUTH BAR x828-847, y602-611.
All these original marks are #967800 DARK OLIVE, same as the neck stub. Leave them fully visible and EXACTLY unchanged. No painting facial features onto them. Front mouth joins only OUTSIDE x268-307, e.g. left x258-267 and right x308-317; these connectors may pass y602-611 only outside the bar. Side opening must retain x828-847,y602-611 in dark olive, not beard and not yellow.

PIXEL PRESERVATION: copy key4 unchanged except where the new beard covers it. Every dummy pixel not covered by the beard, including all landmark marks, must remain EXACTLY its original flat guide colour at the original coordinate. Do not re-render the yellow head, add highlights, change colour values, smooth it, reshape it, add an outline, or repaint existing guide colour blocks. Keep the existing yellow/olive block pattern precisely. All uncovered neck pixels stay unchanged. Canvas stays exactly 1536x1024; background exactly flat #FF00FF. Heads retain original size, silhouettes and positions. Preserve the entire back view pixel for pixel.

BEARD DESIGN AND STYLE: small pointed goatee, no full cheek beard or sideburns. Front symmetrical about x=288. Moustache wraps around the visible olive mouth opening to join a small central pointed chin tuft, with bare yellow cheeks. Chin beard begins at y612, follows the chin/jaw, and below jaw y642 hangs IN FRONT OF the neck as one unbroken shape with an outlined pointed tip. No neck cut-out or separated tuft, no flat chopped end. Absolute lower limit y760, but this design is SMALL. The same small goatee in side view follows the lower jaw/chin profile and touches it with no magenta separation. Nothing of the hair may stand in front of the forehead or upper face profile. No scalp hair or floating hair strip. In back view only anything actually protruding beyond the skull could appear; for this small frontal goatee show nothing and leave the back dummy unchanged.

All art pixels are 10x10 image pixels on the existing grid: x boundaries 8 mod 10, y boundaries 2 mod 10. Hard rectangular edges, no antialiasing, blur, gradients or tiny texture. Beard colours ONLY four neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0, with one-art-pixel outline #24161f around the beard and against the dummy. Use the style reference only for chunky coherent beard locks and restrained highlight bands. No new yellow, gold, skin, green or other colours. Existing guide colours belong to the unchanged dummy.

Final priority: visible original DARK OLIVE mouth bars at front x268-307,y602-611 and side x828-847,y602-611; moustache raised one block with requested bottom y582-591; small connected pointed chin beard from y612; cheeks and all uncovered dummy pixels unchanged. Output one sheet only.
```


## Attempt 3

Built-in image tool; one call. Attachments in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement map). `transparent_background=false`.

Exact prompt:

```text
Use case: precise-object-edit.
Create ONLY bc "goatee", a beard-only game sprite sheet, by EDITING image 1, head-guide-key4.png. Output exactly one 1536x1024 PNG, same canvas and positions.

INPUT ROLES:
1. head-guide-key4.png is the SOLE EDIT TARGET. Preserve its existing pixels everywhere except where the new beard actually covers them.
2. style-ref-r26.png is STYLE ONLY: use its chunky pixel clusters, flowing locks, highlight bands and dark outlines for the beard. Do not copy its characters, hairstyles, heads, faces, bodies, clothes, colours or composition.
3. beard-map-key4.png is a PLACEMENT MAP ONLY. Its grey upper bands show the allowed moustache rows y582-601 immediately ABOVE the olive mouth bar; its grey lower bands show the chin beard starting at y612 immediately BELOW the bar. Do not edit the map or copy its rectangular bands into the output. The shapes follow the goatee design, not the grey rectangles. The edit target remains head-guide-key4.png.

MOST IMPORTANT: Previous attempts incorrectly put the moustache ON the mouth bar. DRAW THE MOUSTACHE ONE FULL 10-PIXEL BLOCK HIGHER THAN YOU WOULD NATURALLY. Its LOWEST block row, INCLUDING its dark outline, is y592-601. No moustache or outline may enter the mouth-bar rectangle at y602-611. The central opening is at y602-611, NOT y612-621. The chin beard's TOP pixel row is EXACTLY y612, directly under the mouth bar. Match those absolute image coordinates, not an approximate visual position.

DESIGN bc GOATEE:
Same small pointed goatee in FRONT, right-facing SIDE, BACK, in the existing left-to-right order. A moustache immediately above the mouth bar joins a small pointed chin beard at the mouth corners; keep the cheeks clear. Front view symmetric about x=288. Join the moustache to the chin beard immediately OUTSIDE x268-307, at the two mouth corners, leaving the entire olive bar visible in the middle. Narrow corner connectors may occupy x258-267 and x308-317 at y602-611; they must never cross into x268-307. Central chin beard begins at y612, tapers down to the chin/jaw around y642, with a small outlined pointed tip if it hangs just below the jaw. Keep it small, not a full beard or long beard. No beard over broad cheeks, no sideburns running up the head, no head hair. In side view fit the same small goatee to the existing mouth/chin profile; the moustache is above the side mouth bar and the chin tuft below it. No head hair or floating hair in front of the forehead/face profile. In back view this small front-of-chin goatee is not visible: leave the back dummy completely unchanged.

EXACT PROTECTED LANDMARKS (inclusive pixel coordinates; all are existing #967800 dark olive):
BROW BARS: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BAR: front x268-307, y602-611; side x828-847, y602-611.
Every pixel in ALL these rectangles must remain EXACTLY the original #967800. Never paint over, shade, move, outline, narrow or replace them. They are dummy landmarks, not facial features to redraw.
Moustache allowed vertical band is y582-601 ONLY; its bottom edge lands exactly at y601. Lowest moustache block y592-601. Mouth bar y602-611 remains original olive. Chin beard starts EXACTLY y612. Side uses these SAME y rows. The side mouth bar x828-847 remains entirely visible.

PRESERVE THE GUIDE:
Every dummy pixel the beard does not cover stays exactly its original flat guide colour at that coordinate, including yellow head, existing yellow blocks, olive neck, brow bars, eye squares and mouth bars. Copy the underlying target unchanged: do not re-render the yellow head, add highlights, change its colours, smooth its blocks, add shading, add an outline around the dummy, or reinterpret its existing tonal blocks. Preserve the whole back-view dummy pixel for pixel. Preserve the original flat #FF00FF background everywhere except where a beard tip actually extends over it. Same head sizes, silhouettes and positions. No face painting, realistic eyes, eyebrows, nose, lips, mouth, ears, skin, head hair, body, shoulders, clothes, props, ground, text, labels or extra sprites.

BEARD RENDERING ONLY:
Octopath Traveler / HD-2D-style chunky pixel-art locks with broad highlight clusters, four neutral greys EXACTLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0, and a 1-art-pixel dark outline #24161f around the beard and where it lies on the dummy. Use no other new colours. Every art pixel is exactly a hard-edged 10x10 image-pixel block on the guide grid (block boundaries x ending in 8, y ending in 2; e.g. x268-277, y592-601). No anti-aliasing, blur, gradients, texture noise, subpixel marks or varying pixel sizes. Beard below the jaw y642 hangs IN FRONT of the neck as one unbroken shape with outlined tips, never a neck cutout; this small goatee ends near the chin, and in all cases must stay above y760.

Before returning, check the critical three rows in BOTH front and side: moustache y592-601; untouched olive mouth bar y602-611; chin beard begins y612. Keep the corner connection outside the protected bar, cheeks clear, and all uncovered dummy pixels unchanged.
```
