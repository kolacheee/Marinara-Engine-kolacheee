# rd — crown horns

## Attempt 1

Built-in image tool; edit target, style reference and placement map attached in that order. Raw output requested; exactly one attempt.

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce one 1536x1024 PNG ornament-only sprite sheet, rd "crown", keeping the original guide as the immutable base.
INPUT ROLES, in supplied order:
1. head-guide-key4.png = actual EDIT TARGET. Preserve its exact pixels except where the new horn layer physically covers them.
2. style-ref-r26.png = STYLE ONLY: chunky hard pixel clusters, four flat tones, bold dark outline, stylised Octopath Traveler HD-2D sprite aesthetic. Do not copy characters, hair, faces, clothes, compositions or colours.
3. feature-map-key4.png = PLACEMENT MAP ONLY. Its coloured feature blocks mark the exact brow, eye and mouth locations. Fit the horn layer around those exact places. Do NOT copy any of that map's feature colours or render its face. The output base is image 1, never image 3.

DRAW ONLY rd "crown": two tall horns rising upward and slightly outward from the top of the head, each as tall as the head. Smooth tapered pointed horns, complete from thick roots ON the skull to tips; no crown band, no antler branches, no ram curls, no hair. Same pair of horns in all three views: FRONT left, SIDE facing RIGHT middle, BACK right. In side projection the far horn may overlap the near one, but both must read as the same paired crown horns with their roots attached directly to the top of the head, without magenta gaps or floating bases.
Use only these four horn colours: #183080 #2848c0 #6088f0 #a8c0ff. All horn contours, including root boundaries against dummy, have a one-art-pixel (10 image pixels) outline #24161f. Flat solid colour clusters, restrained broad highlight bands, no gradients or texture noise.

PIXEL GEOMETRY (zero-based inclusive coordinates):
Canvas exactly 1536 wide x 1024 high. The guide grid consists of 10x10 image-pixel blocks whose left boundaries are x=8+10n and top boundaries y=2+10n. All newly drawn horn blocks and 10-pixel outlines must align with this grid. No antialiasing, blur, subpixels, smoothing or variable block sizes.
Original front head spans x188-387, top y462, chin through y641 (head height 180 pixels); centre symmetry axis x=288 (mirror pixel centres x and 575-x). Front paired roots can occupy x228-267 and x308-347 at y472-491, overlapping the existing upper skull surface; tips near y292, with left tip slightly outward near x198-207 and right tip near x368-377. Make each horn roughly 180-200 pixels tall root-to-tip, not short nubs. Preserve the visible yellow crown between roots. Keep front silhouette symmetric.
Original side head spans x678-877, crown y462 and jaw through y651 (190-pixel head height). Put paired/overlapping horn roots on the actual upper skull at approximately x728-787,y462-481, with tips near y282-292. Maintain a mainly upward growth with only slight outward splay in projection, not a backwards swept horn. Roots physically overlay/touch the skull along their entire bottom contact; no magenta slit, no floating horns, no detached band.
Original back head spans x1148-1347, top y462, lower skull through y641. Match front horns from behind: roots near x1188-1227 and x1268-1307,y472-491, tips near y292, splaying outward toward x1158-1167 and x1328-1337. Leave all uncovered back skull exactly as supplied.

PROTECTED LANDMARKS: all are #967800 in IMAGE 1 and must remain visible and bit-for-bit unchanged, not outlined, recoloured, shifted or turned into a face:
Front brow bars x248-277,y532-541 and x298-327,y532-541.
Side brow bar x798-827,y532-541.
Front eye squares x248-277,y552-581 and x298-327,y552-581.
Side eye square x798-827,y552-581.
Front mouth bar x268-307,y602-611.
Side mouth bar x828-847,y602-611.
Forehead clearance: no ornament at or below y521 between x238 and337 in front, or right of x788 in the side facial region. Horn roots are ABOVE the brow bars on the skull, far clear of all landmarks.

ABSOLUTE PRESERVATION: copy IMAGE 1 unchanged outside actual horn pixels. Do not regenerate, redraw, relight, beautify, shade, recolour, resize or shift any dummy head, neck, ear, silhouette or existing olive mark. The supplied guide already has discrete yellow/olive flat clusters: preserve every original cluster pixel exactly, not a new interpretation. No extra yellow highlight, no shifted yellow or olive colour, no extra outline on the dummy, no new shadow cast onto it. Existing uncovered pixels including necks and marks must be exactly the original flat guide colour at that coordinate. Keep the #FF00FF background perfectly flat and unchanged outside horn silhouettes. No face, eyes, brows, nose, mouth, skin, replacement ears, hair, beard, body, shoulders, clothes, props, floor, labels or text. Only the named blue horn layer may be added. Do not fill the back skull with hair: ornament-only rules override hair coverage rules. No drawing at or below y960. Preserve all three head positions, scales, view directions and canvas dimensions exactly.
```


## Attempt 2

Built-in image tool; one call. Input order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce one raw 1536x1024 PNG ornament-only sprite sheet, design rd "crown", attempt 2. Add only two tall blue horns to each existing dummy head: FRONT, right-facing SIDE, BACK, in that order. Horns rise upward and slightly outward from the top of the skull, approximately as tall as the head itself (head crown y462 to chin y641, about 180 pixels). They are complete horns with roots seated directly ON the skull, above the brows. No head hair, face, beard, body, clothes, extra ears, jewelry, crown band or other ornament.

INPUT ROLES:
1. head-guide-key4.png is the EDIT TARGET and immutable underlying pixel plate. Preserve its dimensions, registration and every existing pixel outside the actual horn silhouettes.
2. style-ref-r26.png is STYLE ONLY: chunky stepped pixel clusters, broad coherent highlight bands, four tones, dark outline, Octopath-inspired pixel-art forms. Do not copy any character, hair, face, clothes, colours or background texture from it.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its brow, eye and mouth blocks identify the exact places occupied by interchangeable game features. Fit the horn layer around/onto these exact places as appropriate for skull horns, leaving all these feature locations clear. DO NOT copy its coloured face features or its colours. The edit target remains image 1, including its original dark olive landmark marks.

HIGHEST PRIORITY: EXACT FRONT AND BACK MIRROR SYMMETRY.
Front centre line x288; back centre line x1248. The two horns in each of these views must be exact mirror duplicates, block for block, including silhouettes, outlines, blue fill bands and highlights. Same distance from centre, same height, same root size, same tip row and mirrored tip columns. Do not illuminate the two horns differently. On the guide's 10-pixel grid the symmetry axes run between columns 287/288 and 1247/1248: mirror pixel x to 575-x in front and 2495-x in back.
Suggested precise front placement: left root approximately x238-267 at y462-491, right root its exact mirror x308-337 at y462-491. Left tip block approximately x198-207, y282-291; mirrored right tip x368-377, y282-291. Both horns taper smoothly in large stair-step blocks, rising mostly upward and only slightly outward. Maintain identical shape and shade on mirrored blocks. Back placement is the same paired design translated 960 pixels right: roots x1198-1227 and x1268-1297, tip blocks x1158-1167 and x1328-1337, same y coordinates. The two frontal horns remain separate above the skull; the empty space between this separated pair is normal background, not a horn cavity. Never join them with a band across the head.
In SIDE view render this SAME pair of horns in profile, overlapping consistently with the right-facing head. Both horn roots touch and overlap the existing skull at the crown y462-491; no floating root, no magenta strip between root and skull. Tips around y282. Make the overlapping side horns one solid union with an outline/seam where needed: absolutely NO magenta slit, hole, triangle or gap inside a horn or between the overlapping horns. Use only the four BLUE fills and dark outline in this view too, never grey.

PIXEL MEDIUM AND PALETTE:
Hard 10x10 image-pixel art blocks matching the guide lattice (block boundaries x ending in 8, y ending in 2). One art-pixel (10 image pixels) outline #24161f around horns and at their contact with the dummy. Horn fills exclusively #183080 #2848c0 #6088f0 #a8c0ff. All edges stair-stepped and crisp. No antialiasing, blur, gradients, texture, tiny subpixels or extra colours. Blue shadows too; no grey, white, beige or skin-coloured horn areas. Four flat blue tones in large clusters, with smooth taper conveyed by blocks.

PRESERVE THE DUMMY EXACTLY:
This is an additive layer edit, not a redraw of the whole sheet. Every dummy pixel not genuinely covered by a horn must retain the exact RGB value from image 1. Its existing flat yellow/olive blocks are intentional and must not be repainted, flattened to a different yellow, shaded, warmed, highlighted, smoothed or shifted. Keep the original dark olive outline everywhere not covered by a horn: NEVER change it to orange-brown. Keep every ear and neck stub in its original pixels. Preserve head size and placement: original crown y462, original face and jaw, original necks. No new dummy outline and no face. Preserve the flat #ff00ff background exactly outside the horns and dummy.

PROTECTED LANDMARKS, exact inclusive image-pixel coordinates, all remain original #967800:
FRONT brow bars x248-277 and x298-327 at y532-541.
FRONT eye squares x248-277 and x298-327 at y552-581.
FRONT mouth bar x268-307 at y602-611.
SIDE brow bar x798-827 at y532-541.
SIDE eye square x798-827 at y552-581.
SIDE mouth bar x828-847 at y602-611.
Do not turn marks into facial features. Do not touch, cover, move, resize or recolour any mark.
BRIEF8 forehead exclusion: no new ornament at or below y521 within front x238-337, or at/right of x788 over the side face. Horns remain on the crown and above these protected areas. Ornament rules override full-skull hair coverage: leave the bald dummy showing everywhere except the actual horn roots.

LAYOUT AND CUT SAFETY:
Each view's whole drawing stays inside its own column: front x60-515, side x545-1000, back x1020-1475. Game cuts are at x528 and x1008; never cross or touch them with horns. Keep all drawing above y960. Same 1536x1024 canvas, same heads, same view order, same flat magenta background. No text, labels, frame, watermark, ground or additional objects.

Before returning the single edit, ensure the front and back pairs match under their exact mirror reflection; the side horns are solid blue without magenta interior gaps and sit directly on the skull; and the untouched dummy and olive marks are identical to image 1.
```
