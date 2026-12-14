# Prompts — ff

## Attempt 1

Built-in image tool; edit target: `head-guide-key3.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

```text
Use case: precise-object-edit.
EDIT image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four tones per material, small dark eyes with thick brows, and dark outlines. Do not copy its characters, faces, hair, clothing, bodies, or composition.

Create ONLY design ff: the SAME completely bald man of about seventy in all three existing views. He has a broad heavy face, a big nose, bushy neutral-grey brows, deep creases from nose to mouth, and a down-turned mouth. No hair, beard, moustache, stubble, or hat; only brows and lashes.

Treat image 1 as a strict pixel-position template. Preserve its 1536x1024 canvas, flat solid #FF00FF background, and exact three head positions, scale, silhouettes, and view order: FRONT at left, right-facing SIDE in the middle, BACK at right. Keep all empty space. No text, labels, body, shoulders, clothes, props, or ground.

Paint over ALL yellow/gold head pixels with the prescribed skin and dark outline, including the complete bald skull to its very top, forehead, face, ears, and jaw. Keep exactly the guide's skull top, sides, and back outline; do not enlarge any head. Keep ff's jaw broad and heavy within the guide silhouette. The yellow/olive boundary is the JAW LINE: chin and jaw end exactly there, never lower. Close the entire head with the dark outline.

Paint over ALL dark olive neck-stub pixels with the same skin palette. The neck occupies precisely the existing stub: identical position, width, length, and straight bottom edge. A clear shadow band immediately under the jaw/chin becomes lighter lower down. Dark outlines down the two neck sides, NO outline across its bottom. Plain neck: no dot, dimple, crease, or line. Never widen or lengthen necks, never add shoulders.

FRONT: perfectly symmetric facial features about x=288. Both eyes identical in size and shape, equally distant from the centre; identical iris width and centred pupils, gaze straight ahead. Nose and down-turned mouth centred; both ears identical. Bushy grey brows and deep symmetric nasolabial creases convey age seventy. Big broad nose, broad heavy cheeks and jaw, clean-shaven.
SIDE: profile facing right, exactly one eye, one bushy brow, big nose, down-turned mouth, and one ear, matching the same elderly man; fit the nose within the existing guide profile.
BACK: bald back of the same head, two ears and the existing neck; no facial features.

Calm simple bald-skull shading: base tone with one soft-shaped, flat-colour highlight area. No shiny white spot, veins, or skull wrinkles. Facial age creases belong beside the nose and mouth, not on the skull.
Octopath Traveler / HD-2D sprite style, but strictly crisp chunky pixel art on the guide grid: each art pixel is an exact 10x10 image-pixel square. All clusters share that one block scale. Hard edges only: no blur, antialiasing, gradients, smoothing, tiny subpixels, or texture.

Use ONLY this exact palette:
background #FF00FF;
skin light #ecc69f, skin base #dfab7d, skin shadow #a16353, skin deep shadow #673333 sparingly;
brows neutral grey #3a3a40 and #6e6e78;
irises pure green #20c040;
eye whites #ffffff;
lashes and ALL outlines #24161f;
lips #a04848.
No other colours. No yellow, gold, or olive remains anywhere.
Return one edited sheet with precisely these three bald head-and-neck sprites. Preserve the template geometry and 1536x1024 canvas exactly.
```


## Attempt 2

Built-in image tool; edit target: `head-guide-key3.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool attempt in this run.

```text
Use case: precise-object-edit.
EDIT image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE-ONLY: use its chunky pixel clusters, four tones per material, small dark eyes with thick brows, and dark outlines. Do not copy its characters, faces, hair, clothes, bodies, or composition.

Create ONLY design ff: the SAME completely bald man of about seventy on all three existing heads. Broad heavy face, big nose, bushy neutral-grey brows, deep creases from nose to mouth, and a down-turned mouth. No hair, beard, moustache, stubble, or hat; only brows and lashes.

HIGHEST PRIORITY — FRONT CHIN GEOMETRY:
Coordinates are original 1536x1024 image pixels, origin at top left. The front head centre line is x=288. The front chin INCLUDING its dark outline must end at y=641 EXACTLY, the last head row where yellow meets the olive neck. The outline's lowest row is y=641, not y=642, not y=651, not y=653. Put the chin's dark outline INSIDE the yellow head, ending on row 641; do not put that outline below the yellow shape. From y=642 down, the central front stub is NECK ONLY. Its under-chin shadow is skin shadow, not a continuation of the chin or its dark outline. Fit the broad heavy face UPWARD inside the yellow silhouette: compress the cheeks, mouth and chin vertically as needed. Do not lengthen the face downward. No sagging chin or extra jaw block over the neck. The last rejected image placed the chin at about y=653; correct this by holding the complete head and outline above or on y=641. Preserve the original jaw boundary in the other two views as well.

HIGHEST PRIORITY — FRONT EYES:
Mirror-symmetric about x=288. Both eye openings exactly the same shape and size, at equal distances from x=288. Center each pure-green iris within its own eye opening with equal visible WHITE on BOTH sides of that iris. Each iris is the same width, with its pupil centered, looking straight ahead. No inward-looking or outward-looking irises and no iris touching either corner. Mirror the whole front eye/brow/ear geometry exactly about x=288. Nose and down-turned mouth are centered on x=288.

Treat image 1 as a strict position and silhouette template. Preserve its 1536x1024 canvas, flat solid #FF00FF background, exact three head positions and scale, and view order: FRONT at left, right-facing SIDE in the middle, BACK at right. Keep all empty space. No text, labels, body, shoulders, clothes, props, or ground.

Paint over ALL yellow/gold head pixels with the prescribed skin and dark outline: complete bald skull to its very top, forehead, face, ears, and jaw. Keep exactly the yellow shape's skull top, sides, and back. Enclose the whole head with a dark outline inside the original silhouette. Never enlarge any head. Keep ff's jaw broad and heavy within the guide silhouette, never wider. The yellow/olive boundary is the JAW LINE; the chin and its outline end there, never below it.

Paint over ALL dark olive neck-stub pixels with the same skin palette. Each neck occupies precisely the existing stub: identical position, width, length, and straight bottom edge. A clear skin-shadow band immediately under the jaw/chin becomes lighter lower down. Dark outlines down the two neck sides, NO outline across its bottom. Plain neck: no dot, dimple, crease, or line. Never widen or lengthen necks or add shoulders.

FRONT: elderly broad heavy clean-shaven face with a large nose, bushy grey brows, deep symmetric nasolabial creases and a down-turned mouth. Both ears identical. Keep these features above the fixed chin line y=641.
SIDE: profile facing right, exactly one eye, one bushy brow, big nose, down-turned mouth and one ear, matching the same elderly man. Fit the nose within the existing guide profile.
BACK: bald back of the same head, two ears and the existing neck; no facial features.

Calm simple bald-skull shading: base tone with one soft-shaped but flat-colour highlight area. No shiny white spot, veins, or skull wrinkles. Facial age creases belong beside the nose and mouth, not on the skull.
Octopath Traveler / HD-2D sprite style, strictly crisp chunky pixel art on the guide grid: each art pixel is an exact 10x10 image-pixel square. Keep one block size throughout. Hard edges only: no blur, antialiasing, gradients, smoothing, tiny subpixels, or texture.

Use ONLY this exact palette:
background #FF00FF;
skin light #ecc69f, skin base #dfab7d, skin shadow #a16353, skin deep shadow #673333 sparingly;
brows neutral grey #3a3a40 and #6e6e78;
irises pure green #20c040;
eye whites #ffffff;
pupils, lashes and ALL outlines #24161f;
lips #a04848.
No other colours. No yellow, gold, or olive remains anywhere.

Return ONE edited 1536x1024 sheet with precisely these three bald head-and-neck sprites. Preserve template geometry. Final critical check: front chin and its dark outline stop at y=641 EXACTLY; centered irises have white on both sides and the eyes are mirrored about x=288.
```
