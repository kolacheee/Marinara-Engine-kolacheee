# Attempt 1

Tool: built-in image_gen, edit mode. First reference: `head-guide-key3.png` (edit target). Second reference: `style-ref-r26.png` (style only). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT the first attached image, head-guide-key3.png. It is the edit target and exact spatial template. The second attached image, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, four-tone materials, thick brows, dark outlines and Octopath Traveler HD-2D sprite drawing language. Do not copy any of its people, faces, hair, bodies, clothing or composition.

Create ONLY design kb: the same completely bald girl of about seven in three views. Round cheeks, very large eyes, tiny nose, small OPEN surprised mouth, soft chin. Her large eyes should retain simple dark pixel-art construction, with green irises and small white areas. No hair, beard, stubble or hat; only brows and lashes.

Preserve the edit target's 1536x1024 canvas, flat solid #FF00FF background, extensive empty space, and exact three head positions and sizes. View order remains FRONT at left, right-facing SIDE profile in the middle, BACK at right. Do not recenter, enlarge, move or redraw the layout. No body, shoulders, clothes, props, ground, text, labels or extra sprites.

Paint over ALL of the bright yellow head placeholders with skin, including the entire bald skull to its very top, forehead, face, ears and jaw. Keep exactly the guide's skull silhouette: same top, sides and back. Round cheeks must stay INSIDE that silhouette, never wider. The soft jaw/chin may be slightly narrower but never larger than the yellow shape. The boundary where the yellow head meets the dark olive neck is the fixed JAW LINE: the chin sits ON that line and never below it. Close the whole head with the dark outline.

Paint over ALL of each dark olive neck stub with the same skin tones. Keep each stub's exact original position, width, length and straight bottom edge. Never widen or lengthen the neck or add shoulders. Add a clear shadow band immediately under the jaw/chin with lighter skin lower down; dark outlines only down the neck's sides, NO outline across its bottom. Plain neck: no dot, dimple, crease or decorative line.

FRONT: strictly symmetric facial geometry about x=288. Both very large eyes have identical size and shape, equal distance from center, equal-width green irises and centered pupils looking straight ahead. Both ears match. Brows match. Tiny nose and small open surprised mouth centered exactly on x=288. Soft round cheeks and chin.
SIDE: profile facing RIGHT, one very large eye, one brow, tiny nose, small open surprised mouth, one ear, matching the same girl.
BACK: bald back of the same skull with both ears and the neck; absolutely no facial features.

Keep bald skull shading calm and simple: skin base with ONE simple light-tone highlight area, no shiny white spot, veins or wrinkles. Convey a seven-year-old child through the features within the fixed guide silhouette.

Strict chunky pixel art on the guide's existing grid: every art pixel is a 10x10 image-pixel square block, consistent everywhere. Hard stepped edges, solid color clusters; no blur, antialiasing, gradients, texture, tiny subpixels or smoothing.

Use ONLY these exact solid colors: background #FF00FF; skin light #ecc69f, skin base #dfab7d, skin shadow #a16353, skin deep shadow #673333 sparingly; brows neutral grey #3a3a40 and #6e6e78; irises pure green #20c040; eye whites #ffffff; lashes, pupils and ALL outlines #24161f; lips #a04848. No other colors. No yellow, gold or olive remains anywhere. Return one finished edited sprite sheet at the original 1536x1024 dimensions.
```


# Attempt 2

Tool: built-in image_gen, edit mode. First reference: `head-guide-key3.png` (edit target). Second reference: `style-ref-r26.png` (style only). `transparent_background: false`. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE edited sprite sheet, design kb ONLY.
Input image 1, head-guide-key3.png, is the EDIT TARGET and exact geometry template. Input image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four-tone materials, dark outlines, Octopath Traveler HD-2D sprite style. Do not copy its characters, faces, hair, clothing or composition.

MOST IMPORTANT: CLOSE THE ENTIRE HEAD OUTLINE, INCLUDING UNDER THE CHIN. The front head must be a closed shape: trace a continuous #24161f outline down both round cheeks, along both stepped jaws, and horizontally UNDER THE CHIN in the exact ten-pixel band y=632..641. The chin outline joins the left and right jaw outlines WITHOUT ANY GAP across the neck attachment. This is a dark contour separating head from neck, not merely a skin shadow. Put a distinct skin shadow band on the neck immediately BELOW this dark chin contour, then lighter neck skin lower down. The head must never flow uninterrupted into the neck. Keep the chin on this fixed jaw line, never below y=641 in the front view. Close the other two head silhouettes too, following their own guide boundaries, with a dark jaw/nape contour separating each head from its neck.

Subject: the SAME completely BALD girl of about seven in FRONT, right-facing SIDE, and BACK views, in that exact left-to-right order. Round cheeks, very large eyes, tiny nose, small OPEN surprised mouth, soft chin. Only brows and lashes; no hair, beard, stubble or hat.
FRONT: facial geometry strictly mirror-symmetric about x=288. Make both very large eyes identical mirrored shapes, at equal distances from x=288, with identical widths of pure-green irises, each iris centered within its eye, dark pupils centered in the irises and looking straight ahead. Match both ears and brows. Tiny nose and small open surprised mouth centered exactly on x=288. The mouth has a clearly visible small dark open cavity with a restrained lip edge; it is not a smile or a solid red dot.
SIDE: profile facing RIGHT, one large eye, one brow, tiny nose, small open surprised mouth and one ear, matching the same child.
BACK: bald back of the same head, two ears and neck only; no facial features.

Preserve EXACTLY the target's 1536x1024 canvas, flat solid #FF00FF background, extensive empty space, three head positions, skull sizes and silhouettes. Do not move, enlarge or recenter the heads. Paint over ALL bright yellow HEAD areas with skin, including the entire skull top, forehead, face, ears and jaw. Keep exactly the yellow skull's top, sides and back. Round cheeks remain INSIDE its silhouette. The soft chin may be slightly narrower, never wider or lower. The yellow/olive boundary is the fixed head/neck boundary.
Paint over ALL dark olive NECK stubs with the same skin palette. Keep each stub's exact position, width, length and straight bottom edge. No widening, lengthening, shoulders or body. Under the dark chin outline, make a clear skin shadow band, lighter skin below. Dark outlines down neck SIDES, but NO outline across the neck BOTTOM. Plain neck: no dot, dimple, crease or decorative line.
Calm simple bald-skull shading: base tone with one simple light area, no shiny white spot, veins or wrinkles.
No body, shoulders, clothes, props, ground, text, labels or extra sprites.

Pixel art on the guide's existing grid: EVERY art pixel is a solid 10x10 image-pixel square block, consistent throughout; hard stepped edges and flat solid clusters. No blur, antialiasing, gradients, mottling, texture or subpixel details.
ONLY these exact colors: background #FF00FF; skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; irises #20c040; eye whites #ffffff; pupils, lashes and ALL outlines #24161f; lips #a04848. No other colors, no yellow, gold or olive anywhere.
Final priority check: a clearly visible continuous dark #24161f chin outline across y=632..641 closes the FRONT head above a separate neck-shadow band. Preserve round cheeks, very large precisely mirrored eyes with centered irises, and the small open surprised mouth centered on x=288. Return the single edited image at 1536x1024.
```
