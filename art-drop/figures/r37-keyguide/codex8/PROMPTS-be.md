# Prompts — be chinstrap

## Attempt 1

Tool: built-in image tool. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement map). Exactly one attempt in this run.

```text
Use case: precise-object-edit.
Create ONE beard-only sprite sheet, design be "chinstrap": a narrow band of beard following the jaw from ear to ear, NO MOUSTACHE. Ignore every other beard and hair design.

INPUT ROLES:
Image 1, head-guide-key4.png, is the ONLY EDIT TARGET. Edit this exact original in place, keeping its 1536x1024 canvas and every uncovered source pixel unchanged.
Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four grey tones, flowing short locks and highlight bands, dark outline, Octopath Traveler HD-2D sprite aesthetic. Do not copy its characters, hairstyles, skin, clothing, colours, composition, or lighting onto the dummy.
Image 3, beard-map-key4.png, is a PLACEMENT MAP ONLY. Its grey rectangles show moustache-allowed rows y582-601 above the dark olive mouth bar, and the chin beard start at y612 below the mouth bar. The shapes themselves follow the chinstrap design, NOT the grey rectangles. Do not edit the map or copy its grey rectangles. The edit target remains head-guide-key4.png.

DESIGN AND VIEWS:
Draw only a short, narrow chinstrap beard on the existing dummy, front / right-facing side / back in their exact original order and positions. No moustache, no head hair, no face, no new eyes, brows, nose, mouth, ears or skin. Keep the upper lip and central cheeks clear. A narrow connected band grows at the ear sideburn line, below the eye squares, descends along both jaw edges and connects across the chin. Front view symmetric about x=288. Keep the chinstrap narrow, not a full cheek beard or goatee. Chin beard TOP row exactly y612, immediately below the mouth bar; its central top edge must land on y612, never y602 or y622. Follow the jaw at y642; any short tips below the jaw hang IN FRONT of the neck as one unbroken outlined shape. Do not turn it into a long beard. Absolute maximum beard bottom y760. In the side view follow the existing jaw/chin profile, with NO beard or hair standing in front of the forehead or upper face profile. In the back view show only tiny sideburn tips if they actually protrude beyond the original head outline; otherwise leave the entire back dummy unchanged. Never wrap a beard across the back skull or neck.

EXACT LANDMARK COORDINATES, inclusive, in the unscaled 1536x1024 canvas:
BROW BARS: front x248-277 and x298-327, y532-541; side x798-827, y532-541.
EYE SQUARES: front x248-277 and x298-327, y552-581; side x798-827, y552-581.
MOUTH BAR: front x268-307, y602-611; side x828-847, y602-611.
ALL of these are existing dark olive #967800 dummy marks and must remain visible, pixel-for-pixel untouched. Never paint over, shift, redraw, recolour, outline or shade them. Do not render a face on them.

PLACEMENT PRECISION:
The general moustache rule is: draw a moustache ONE BLOCK HIGHER than it would naturally sit; its LOWEST art-pixel row would be y592-601, with all moustache pixels within y582-601. Its bottom edge must end exactly at y601, NEVER on the mouth bar y602-611; the mouth opening is y602-611, NEVER y612-621. But this design be has NO MOUSTACHE AT ALL: leave the map's upper grey-band area as the original yellow guide, do not draw any moustache. The chin beard begins exactly y612 as indicated by the lower map band. The mouth bar between the two bands stays the original #967800 at front x268-307 and side x828-847 throughout y602-611. These placement rows are exact, not approximate.

PIXEL ART AND COLOUR:
Every art pixel is a 10x10 image-pixel block on the original guide grid, whose block boundaries are x=8 modulo 10 and y=2 modulo 10. Hard rectangular edges, no blur, antialiasing, gradients, subpixel marks or smaller texture pixels. Use only these four neutral greys for the beard: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, and a one-art-pixel dark outline #24161f around the beard and where it lies on the dummy. Use compact lock clusters and restrained highlight bands within this narrow chinstrap. No accessories, no other new colours.

STRICT SOURCE PRESERVATION:
This is an additive beard-layer edit, not a re-render of the sheet. Every dummy pixel that the beard does not cover must stay EXACTLY its existing flat guide colour at that exact coordinate. Preserve the existing source yellow and olive blocks exactly, including their existing block-to-block colour differences; do not flatten them to a different yellow, reinterpret them, add highlights, shift their colours or add shading. The entire bald skull, forehead, all landmarks, uncovered cheeks, ears and neck remain the original pixels. Do not redraw or add outlines around the dummy. Preserve its size, shape, position, original neck stubs and silhouette except where the beard physically overlays them. Keep the background exactly flat #FF00FF. Do not move or scale any head. Keep 1536x1024. No body, shoulders, clothes, props, ground, labels, text, frame or watermark.

Return just the edited head-guide-key4.png sheet: be chinstrap only, no moustache, three consistent views, all uncovered guide pixels and all olive marks unchanged.
```
