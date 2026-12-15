# ta — orc tusks

## Attempt 1

Built-in image tool; edit target first, style reference second, placement map third. Exactly one attempt. `transparent_background: false`.

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce the ta "orc tusks" ornament-only sheet, exactly 1536x1024. This is a tiny localized overlay edit, not a redraw of the dummy.

INPUT ROLES, in attachment order:
1. head-guide-key4.png = the edit target and immutable source canvas.
2. style-ref-r26.png = STYLE ONLY: chunky hard pixel clusters, restrained tonal planes, dark outline, Octopath Traveler HD-2D sprite craftsmanship. Do not copy any character, face, hair, clothing, colour palette, texture noise, or composition.
3. feature-map-key4.png = PLACEMENT MAP ONLY. Its coloured blocks show the exact positions of features that this ornament must fit around/onto. Do NOT copy its colours or render its face. The edit target remains image 1.

Draw ONLY ta: two thick orc tusks rising from the outer ends of the mouth bar up past the implied upper lip, each 2 art blocks wide and 3–4 art blocks tall, slightly curved outward, consistent in front and right-facing side projection. One art block is exactly 10x10 image pixels. Use ONLY blue-family ornament fills #183080 #2848c0 #6088f0 #a8c0ff and dark outline #24161f. No white ivory, grey, skin, gold or green. Crisp stepped tapered tusk silhouettes, chunky flat blue shading, nominal one-art-block dark outline; keep their scale small and thick, not long horns.

ABSOLUTE LANDMARKS: coordinates are zero-based, inclusive, on the 1536x1024 target.
Front brow bars: x248–277 and x298–327, y532–541.
Front eye squares: x248–277 and x298–327, y552–581.
Front mouth bar: x268–307, y602–611.
Right-facing side brow bar: x798–827, y532–541.
Side eye square: x798–827, y552–581.
Side mouth bar: x828–847, y602–611.
ALL of these olive #967800 rectangles must remain exactly visible, unchanged, pixel for pixel. Never paint a real face onto them. The placement-map brows, eyes and mouth are explanatory only.

FRONT: attach the tusks immediately beside the mouth bar's left and right outer ends, touching its ends at x268 and x307, rather than floating. Keep the olive mouth bar fully visible between them. The two tusks are mirror partners about guide axis x288. They rise from mouth level to just below the eye squares, no ornament above y582 and no eye-square overlap. Aim for 4-block height y582–621: left upper shaft in x248–267 and right upper shaft in x308–327, with bases curving inward one block at y612–621 to x258–277 and x298–317 respectively. Each shaft is 2 blocks wide; tip taper and one-block outward step communicate the slight curve. Do not join the tusks by drawing a mouth, jaw, ring or horizontal strap.
SIDE: same tusks in right-facing profile, near tusk visible and far tusk naturally hidden behind it. Root at the outer mouth corner, touching the skull/profile and the mouth bar endpoint x847; put the near base around x838–857, y612–621, rising around x848–867 toward y582. No gap or magenta seam between tusk root and the head. Preserve the entire side mouth bar and eye/brow marks. A modest forward/outward curve, not a floating fang.
BACK: tusks are hidden by the head in this view. Leave the entire back-view dummy untouched; do not invent tusks on the back of the skull.

PRESERVATION IS CRITICAL: retain the original front, right-facing side and back heads at their exact positions, sizes, shapes and view order. Every original pixel that a tusk does not directly cover must be exactly the source pixel, including every olive landmark, all existing flat yellow/olive head planes, all neck pixels and the solid #FF00FF background. The source guide already contains several flat colours: preserve them literally, do not smooth, shade, recolour, add highlights, flatten existing planes, or add an outline around the dummy. Existing guide colours include #fadc00 #967800 #e1c300 #6e5a00 #fff03c #5f4b00 #c8aa00; none may drift. Never redraw the whole dummy.
Only the small tusk areas may change. No hair, beard, brows, eyes, pupils, nose, mouth, new ears, skin, face, body, shoulders, clothes, props, floor, text, labels or extra designs. Nothing below y960. Hair coverage rules do not call for hair here: this is an ornament-only layer.
Align all new pixel edges to the guide's 10px grid (vertical boundaries x=8 modulo 10; horizontal boundaries y=2 modulo 10). Hard 10x10 blocks only, no anti-aliasing, blur, gradients, subpixel marks or texture. Keep the original generous magenta margins, exact canvas and original dummy pixels. Return one edited sheet.
```
