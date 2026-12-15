# eb — image prompt log

## Attempt 1

Built-in image tool; reference order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background: false`.

```text
Use case: precise-object-edit.
Create only ornament eb, "low elf" ears, as a game sprite ear-layer sheet. EDIT IMAGE 1, head-guide-key4.png. Output the same 1536x1024 canvas.

INPUT ROLES, in order:
1. head-guide-key4.png: the sole EDIT TARGET. Preserve its exact pixels except where the new ear layer physically covers them.
2. style-ref-r26.png: STYLE ONLY. Borrow chunky pixel clusters, four-tone modelling and dark outlines for the ears only; do not borrow its characters, faces, hair, bodies, clothes, poses, composition or background texture.
3. feature-map-key4.png: PLACEMENT MAP ONLY. Its feature blocks show the exact future face locations: brows on brow bars, eyes on eye squares, mouth on mouth bar. Fit the ear layer around those exact places. DO NOT copy any colours or face features from this map. The edit target remains image 1.

DRAW ONLY eb: long low-elf ears pointing sideways and slightly down, with pointed tips at eye height (y 552-581), about TWO AND A HALF times the dummy ear's length. Not upright or upward-swept elf ears. Ears replace the dummy ears: roots sit at the existing ear locations and the ears grow outward from them. Draw each whole ear, including the root and parts that would later be hidden by hair. Match the same ear design in all three views: FRONT at left, SIDE FACING RIGHT at centre, BACK at right. Front ears are mirrored about x=288; back ears match the rear projection. In the side view the ear projects backward/left and slightly down from its anatomical root on the side of the skull, behind the eye columns. It must lie ON and overlap the head at its root, with absolutely no magenta gap between ear and skull. Do not put an ear in front of the side-view face.

Existing front ear area: left x188-217 and right x358-387 around y542-591; rear ear area: left x1148-1177 and right x1318-1347 around y542-591. Keep roots anchored to those anatomical positions. The side-view ear belongs on the side of the skull, behind the x798-827 eye columns, around y542-591, with its root attached to the head.

EAR PALETTE ONLY: four skin tones #ecc69f #dfab7d #a16353 #673333; one art-pixel (10 image pixels) outline #24161f around the ears and at their attachment boundary. These four tones shade a single ears-only layer, not four rows of different heads. No blue ornaments, hair, beard, horns, tusks, earrings, face features, body, shoulders, clothes, props, labels or ground.

PIXEL GRID: hard 10x10 image-pixel blocks, matching the guide's grid: block boundaries x=8+10n and y=2+10n. Consistent block size; stepped pixel silhouettes; no smooth curves, anti-aliasing, blur, gradients, texture, subpixel marks or tiny details. Match the chunky style through ear shape and four discrete skin tones only.

ABSOLUTE LOCKED LANDMARKS: leave every pixel of these rectangles EXACTLY the source dark olive #967800, fully visible, uncovered and unmoved:
- Front brow bars x248-277 and x298-327, y532-541.
- Side brow bar x798-827, y532-541.
- Front eye squares x248-277 and x298-327, y552-581.
- Side eye square x798-827, y552-581.
- Front mouth bar x268-307, y602-611.
- Side mouth bar x828-847, y602-611.
Coordinates are inclusive image pixels measured from the top left. No ear layer over the front forehead/face corridor x238-337 at y521 or below, nor in the side facial corridor x788 and to its right at y521 or below. Ear roots stay at the lateral head sides, outside these feature columns. No new forehead layer or fringe.

CRITICAL EXACT-PIXEL PRESERVATION: treat image 1 as a locked raster and add ears locally. Every existing dummy pixel not covered by an ear must remain BYTE-FOR-BYTE its original flat guide colour. Preserve the existing yellow/olive pixel blocks, existing guide highlights and contour pixels exactly as supplied: do not re-render, recolour, flatten, shade, relight, add highlights, outline or reshape the dummy. Do not paint skin on the head or neck. Preserve the neck stubs, skull positions and sizes, silhouettes outside ear overlaps, all dark olive marks, view order, and all blank space. Background stays exactly flat #FF00FF. Do not move, crop, enlarge or resize anything. No art below y960. Output only the edited sheet.
```
