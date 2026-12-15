# ra — image-tool prompts

## Attempt 1

Built-in image tool; three input images in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Make one ornament-only game sprite sheet: ra "ram" horns, editing Image 1 directly.

INPUT ROLES AND PRIORITY:
Image 1 = head-guide-key4.png, the ONLY EDIT TARGET and immutable underlying dummy.
Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, broad stepped highlight bands, dark outlines, stylised Octopath Traveler HD-2D sprite rendering. Do not copy its characters, hair, faces, clothes, objects, colours or layout.
Image 3 = feature-map-key4.png, PLACEMENT MAP ONLY. Its coloured feature blocks show exactly where future brows, eyes and mouth will be. Fit the ornament around those exact places. Do NOT copy any colours or features from this map. The target remains Image 1 with its DARK OLIVE marks, NOT the coloured map.

DRAW ONLY ra "ram": a matching pair of thick RIDGED ram horns growing from the skull ABOVE the brow bars, curling backward and downward around the sides of the head, tapering to tips beside the ears. Draw each horn COMPLETE, including its thick root actually seated on the skull. Show the SAME horns in FRONT, SIDE FACING RIGHT, BACK order, aligned exactly with the existing three heads. Front pair is bilaterally symmetric about x=288 (pixel-pair mirror x'=575-x). Horns are prominent, solid, thick curved forms with stepped transverse ridges, not hair, antlers, smooth straight spikes, a helmet, crown or band. Leave the bare central crown and face visible. Back view shows the corresponding rear surfaces of both curling horns; it is not a hair cap. No other design.

PIXEL GEOMETRY:
Keep the original canvas exactly 1536x1024 and heads exactly in place and at the same size. All coordinates here are inclusive native image-pixel coordinates, origin upper left. One art pixel is a hard 10x10 image-pixel block. Align new geometry to the guide's lattice, boundaries x=8+10n, y=2+10n. Every step, ridge and outline uses whole blocks. Outline #24161f, one block thick, including where the horn lies on the dummy. Hard edges only: no anti-aliasing, blur, subpixel marks, gradients, texture noise or smoothing.
Front skull crown begins x258-317 y462-471; upper temple terraces x218-237 and x338-357 around y492-511. Horn roots must overlap/contact these upper skull regions above the brow level, then curl out around the left and right sides. Front ears occupy outer regions x188-217 and x358-387 near y542-591, so end the curls beside these ear regions and keep the eye columns clear.
Side skull crown x728-807 y462-471, forehead steps x808-817 y472-481, x818-827 y482-491, x828-837 y492-501, x838-847 y502-511. Seat the side horn's root directly ON the upper side of this skull, above the brow. Curl backward (toward image left), downward around the side/rear of the skull, ending beside the ear region around x678-717 y542-591. There must be NO magenta seam or air gap between the root and skull: the horn lies ON the head. Any inner curl opening reveals the exact original underlying pixels where it overlaps the head.
Back skull crown x1218-1277 y462-471, ears near x1148-1177 and x1318-1347 y552-591. Place the matching two roots on the upper skull and show both complete curls ending beside these ears.

EXACT PROTECTED LANDMARKS -- ALL MUST STAY ORIGINAL #967800, unchanged pixel for pixel:
Front brow bars: x248-277 y532-541 and x298-327 y532-541.
Side brow bar: x798-827 y532-541.
Front eye squares: x248-277 y552-581 and x298-327 y552-581.
Side eye square: x798-827 y552-581.
Front mouth bar: x268-307 y602-611.
Side mouth bar: x828-847 y602-611.
Forehead clearance: no ornament at or below y521 within front x238-337, or at/right of x788 in the side facial region at those rows. Horn roots stay ABOVE the bars with at least one clear block. Curls can descend only at the sides outside these protected facial columns. All marks remain fully visible; do not turn them into facial features.

PALETTE:
The ONLY newly painted colours are horn blues #183080 #2848c0 #6088f0 #a8c0ff and outline #24161f. Four discrete blue tones, no extra intermediate shades. Background stays exactly #ff00ff. No new yellow, gold, olive, skin, green, grey, white or black.

ABSOLUTE PRESERVATION:
Treat Image 1 as a locked raster and ADD ONLY THE HORNS. Every original pixel not actually covered by the blue/outline horn silhouette must be IDENTICAL to Image 1, including all yellow areas, all pre-existing yellow colour blocks, all olive landmark rectangles, all neck pixels, all existing dummy edges and the magenta background. Preserve its existing flat colour regions exactly; do not flatten, recolour, shade, relight, enhance, redraw, resize, move or re-render the dummy. Do not add highlights or outlines to the dummy. This is a layer edit on the existing guide, not a reconstruction of the whole sheet. No face, eyes, brows, nose, mouth, new ears, skin, hair, beard, body, shoulders, clothes, accessory, prop, ground, labels, text or watermark. Keep all added pixels above y960. Preserve large empty magenta margins. Deliver the edited three-view guide with only the ram horn layer added.
```
