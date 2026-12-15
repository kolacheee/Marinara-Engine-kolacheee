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
## Attempt 2

Built-in image tool; one call. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only). `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY, head-guide-key4.png, to make ta "orc tusks": an ornament-only sheet. Keep the original 1536x1024 canvas. This is a tiny localized addition, not a redraw.

INPUTS IN ORDER:
1. head-guide-key4.png: EDIT TARGET, the immutable underlying dummy sheet.
2. style-ref-r26.png: STYLE ONLY, for chunky hard pixel-art clusters, flat restrained shading and dark outlines. Do not copy its characters, faces, hair, bodies, colours, texture or layout.
3. feature-map-key4.png: PLACEMENT MAP ONLY. Its coloured feature blocks mark the exact brow, eye and mouth locations; the ornament must fit around/onto these exact places. DO NOT COPY ITS COLOURS OR FEATURES. Image 1 remains the edit target.

DRAW ONLY THE NAMED ORNAMENT ta: two short thick orc tusks rising from the outer ends of the mouth bar just past the implied upper lip, slightly curved outward. Each tusk is only 2 art blocks wide and AT MOST 3-4 blocks tall IN TOTAL, INCLUDING ITS OUTLINE. One art block = 10x10 image pixels. These are small lower-mouth tusks, not long horns.

MOST IMPORTANT HEIGHT LIMIT: the topmost tusk pixels must be at y591 OR LOWER ON THE IMAGE (numerically y>=591). On the guide grid use y592 as the top edge; the complete tusk including outline fits within y592-631, maximum 40 pixels tall. Absolutely no tusk at y581 or anywhere in the eye squares. Leave a full 10-pixel yellow gap y582-591 below the eye squares. Do not extend the tusks upward to the eyes.

COLOURS: every tusk has a full closed dark #24161f outline and clean blue-family interior, using only #183080 #2848c0 #6088f0 #a8c0ff. No brown or mauve pixels INSIDE tusks, no skin-tone shadow, no ivory, no white, no grey. Use flat blue stepped planes with a readable blue core. Do not let the outline swallow the blue fill. Follow the guide's hard 10x10 block aesthetic, crisp grid-aligned edges, no blur, antialiasing, gradients, texture or tiny decorative details.

EXACT PROTECTED LANDMARKS, zero-based inclusive pixel coordinates:
Front brow bars x248-277 and x298-327, y532-541.
Front eye squares x248-277 and x298-327, y552-581.
Front mouth bar x268-307, y602-611.
Side brow bar x798-827, y532-541.
Side eye square x798-827, y552-581.
Side mouth bar x828-847, y602-611.
These dark olive #967800 marks stay visible and pixel-for-pixel unchanged. Do not draw any real facial features. Fit the tusks to the mouth bar rather than replacing it.

FRONT VIEW: exactly two mirror-symmetric tusks about x288, immediately OUTSIDE the mouth bar ends x268 and x307. Left tusk within x248-267, right tusk within x308-327, with complete heights within y592-631. They contact the mouth corners at y602-611 while leaving the mouth bar x268-307 visible. Use small outward-stepped tips within these limits; tips stop at y592, well below the eyes. Mirror the shapes, blue fills and outlines consistently across the guide's centre x288. No connecting horizontal strip, lip, mouth, jaw, beard or face.

SIDE VIEW FACING RIGHT: one near tusk visible, the far one naturally hidden. It rises at the BACK END of the side mouth bar, the x828 end toward the cheek, NOT ahead of the nose at x847. Keep the short near tusk approximately within x808-827, y592-631, directly adjacent to x828 at mouth level. Leave most or all of the existing mouth bar x828-847, y602-611 visible and unchanged. It lies ON the head and roots directly at the mouth corner: no magenta gap, floating fang or detached outline. The side tusk has the same 3-4-block total height, blue fill and slight outward curve as the front pair.
BACK VIEW: both tusks are naturally occluded by the head. Leave the entire back-view dummy exactly untouched; no ornament on the back of the skull.

PRESERVE THE SOURCE PIXELS EXACTLY. Every dummy pixel not directly covered by a tusk stays exactly its original flat guide colour. This includes all olive marks, yellow planes, head highlights already present in the guide, neck stubs, the original dark olive outline, and all background. Do NOT re-render, add highlights, shift colours, shade, smooth, simplify, or "improve" the dummy. Existing guide colours include #fadc00 #967800 #e1c300 #6e5a00 #fff03c #5f4b00 #c8aa00: preserve each original pixel literally. The original dummy outline stays dark olive wherever uncovered; NEVER turn it orange-brown. Do not add a new outline around the dummy. The only allowed new paint is the three tiny visible blue tusks.

Keep front, right-facing side and back views at their original sizes and positions. Each drawing stays entirely in its own column: front x60-515, side x545-1000, back x1020-1475. The game cuts at x528 and x1008; nothing crosses those cuts. Keep the solid #FF00FF background and all generous margins. Nothing below y960.

No face, eyes, brows, nose, mouth, skin, ears, hair, beard, body, shoulders, clothes, props, floor, text, labels or other designs. Hair-sheet coverage requirements do not call for hair here: only ta tusks. Guide grid boundaries are x=8 modulo 10 and y=2 modulo 10. Return exactly one edited sheet.
```

## Attempt 3

Built-in image tool; exactly one call in this run. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map only). `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. Make only the ta "orc tusks" ornament layer by editing IMAGE 1, head-guide-key4.png, at its original 1536x1024 resolution. A tiny local addition: preserve the entire original canvas except the three specified tusk footprints.

INPUT ROLES:
IMAGE 1 = head-guide-key4.png, the EDIT TARGET. Preserve its pixels literally.
IMAGE 2 = style-ref-r26.png, STYLE ONLY: chunky hard pixel clusters, flat restrained tones, dark outline. Do not copy its characters, faces, hair, bodies, colours or layout.
IMAGE 3 = feature-map-key4.png, PLACEMENT MAP ONLY. Its coloured blocks indicate the exact places of brows, eyes and mouth; the tusk layer must fit around/onto these exact locations. DO NOT COPY ANY OF ITS COLOURS OR FEATURES. In particular its red/orange mouth is NOT artwork to transfer. Edit target remains IMAGE 1.

MOST IMPORTANT: ONLY BLUE TUSKS. ABSOLUTELY NO LIPS. The olive horizontal mouth bars must stay exactly dark olive #967800, with NO red, orange, brown, pink, skin-colour, blue or outline painted on them. No coloured strip connecting the tusks. No mouth drawing, lip shading, gums or teeth other than the two named tusks. The visible olive bar between the front tusks is the original guide mark, not a mouth to render.

DRAW ta: two short, thick orc tusks, each exactly 2 art blocks wide and 3 art blocks tall overall (20x30 image pixels, including outline), rising from just OUTSIDE the outer ends of the mouth bar. Slight outward curve, blue fill inside a full closed #24161f outline. Only ornament fills #183080 #2848c0 #6088f0 #a8c0ff. No white, ivory, grey, red, orange, skin or brown tusk interiors. Match the hard 10x10 image-pixel block aesthetic of the guide, nominal one-art-pixel dark outline with a readable blue core. No anti-aliasing, blur, gradients or tiny texture.

EXACT TUSK PLACEMENT (zero-based inclusive coordinates):
FRONT: left tusk wholly within x248-267, y582-611; right tusk wholly within x308-327, y582-611. Each is 20 pixels wide and 30 pixels tall overall. Topmost tip y582; bottom y611. The tips curve slightly outward within these boxes. Mirror the front pair about the guide axis x288. Their bases contact the OUTSIDE of the mouth bar at its ends (left tusk ends x267 beside bar starting x268; right tusk begins x308 beside bar ending x307). Mouth bar x268-307, y602-611 remains 100% untouched and visible. Do not connect the tusks. Do not extend into y581 or the eye squares.
SIDE FACING RIGHT: one near tusk visible, far tusk naturally hidden. Same 20x30 total size, wholly within x808-827, y582-611. Tip y582, bottom y611, slight outward curve. It is seated ON the yellow head at the cheek-side mouth corner, immediately beside the bar beginning at x828, not floating ahead of the nose. No gap between tusk and skull. Entire mouth bar x828-847, y602-611 remains untouched olive. Do not extend into the eye square ending y581.
BACK: tusks are fully hidden by the head; leave the back view completely unchanged.

PROTECTED LANDMARKS: every pixel of these rectangles must remain original #967800, fully visible:
Front brow bars x248-277 and x298-327, y532-541.
Front eye squares x248-277 and x298-327, y552-581.
Front mouth bar x268-307, y602-611.
Side brow bar x798-827, y532-541.
Side eye square x798-827, y552-581.
Side mouth bar x828-847, y602-611.
These are placement marks, not a request for facial features. Draw no brows, eyes, pupils, nose, mouth or lips. Tusks start strictly below the eye squares, at y582.

PRESERVE EVERY SOURCE PIXEL OUTSIDE THE THREE TUSK FOOTPRINTS. Do not re-render the dummy. Its existing flat yellow/olive planes and highlights remain exactly as supplied; add no shading or highlights and shift no colours. Preserve all neck pixels. Keep the existing dark olive dummy outline where uncovered; never orange-brown. Guide colours are #fadc00 #967800 #e1c300 #6e5a00 #fff03c #5f4b00 #c8aa00 and background #ff00ff; preserve their original positions pixel for pixel. Do not replace the guide with the placement map.

Same 1536x1024 canvas, same head sizes and positions, front / right-facing side / back order. Front drawing within x60-515, side x545-1000, back x1020-1475. Nothing crosses game cuts x528 and x1008. Nothing below y960. Preserve flat magenta background and margins. Grid boundaries x=8 modulo 10, y=2 modulo 10. Only the ta ornament; no hair, beard, face, ears, skin, body, clothes, props, labels or other designs. Return ONE edited sheet.
```
