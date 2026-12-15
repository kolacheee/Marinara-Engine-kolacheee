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
