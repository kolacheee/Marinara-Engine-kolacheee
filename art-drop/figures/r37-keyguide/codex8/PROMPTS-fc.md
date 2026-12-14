# fc image edit prompts

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Make exactly one edited image for the game sprite sheet face design fc.

INPUTS: Image 1, head-guide-key4.png, is the EDIT TARGET, 1536x1024. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, modest dark eyes, dark outline, Octopath Traveler HD-2D sprite drawing language. Do not copy any reference character, face, hair, clothing, layout, or proportions. Edit image 1 in place.

SUBJECT fc ONLY: the same completely bald woman of about seventy in FRONT, SIDE facing right, and BACK views, in the existing left-to-right order. Soft sagging cheeks, crow's feet, small gentle eyes, thin lips in a kind CLOSED smile. Age comes from soft face shape, brows, lids, small crow's feet and fine lines beside the mouth. No hollow-cheek blocks or dark cheek patches; use #a16353 only for small calm cheek modelling. From ears downward narrow toward the chin: no square jaw, bulging jowls or oversized cheeks. NO hair, beard, stubble, hat, body, shoulders, clothes, props, ground, text, or labels. Brows and lashes only.

CANVAS AND GEOMETRY: Keep the exact original 1536x1024 canvas, flat #ff00ff background, head positions, head scale, skull top, sides, and back contour. Do not crop, zoom, recenter or enlarge. Paint the entire yellow head, including forehead, skull, ears, jaw, and every olive facial landmark, with the specified skin/features. Whole head including dark outline stays in the guide's yellow silhouette plus at most one 10x10 block; small ears must not extend past guide ears. Jaw may narrow, never widen. Chin ends ON the yellow/olive jaw boundary (front jaw ends at y641, neck begins y642), never below it. Preserve the exact neck stub silhouette, position, width, length and straight bottom edge in all views. Paint it in skin tones, a clear shadow band immediately under jaw, lighter lower down, dark outline down sides but NO outline across bottom. Plain neck: no dots, dimples, crease or lines. No yellow, gold or olive remains anywhere, including facial marks and neck.

PIXEL CONSTRUCTION: Each art pixel is exactly one solid, hard-edged 10x10 IMAGE-PIXEL square. The landmark grid has x starts congruent to 8 mod 10 and y starts congruent to 2 mod 10. No smoothing, anti-aliasing, gradients, blur, fine sub-block details or variable block sizes. Keep skull shading simple: base with one calm highlight, no white shine, veins or skull wrinkles.
ONLY these colours: skin light #ecc69f, skin base #dfab7d, shadow #a16353, deep shadow #673333 sparingly; brows neutral grey #3a3a40 and #6e6e78 only; iris #20c040; eye white/glint #ffffff; lashes, pupil and all outlines #24161f; lips #a04848; background #ff00ff. White and green occur only in the exact eye cells below.

BRIEF8 LANDMARKS (inclusive absolute image coordinates, origin top-left):
BROW BARS front x248-277 and x298-327, side x798-827, y532-541, exactly 30x10 pixels each.
EYE SQUARES front x248-277 and x298-327, side x798-827, y552-581, exactly 30x30 pixels each.
MOUTH BAR front x268-307 and side x828-847, y602-611.
The dark olive #967800 marks are placement instructions, not shadows. Paint over them exactly with the corresponding features. The mouth's lips are IN y602-611, not below. The nose ends ABOVE y600, never on the mouth bar. Brows end where the bars end, never one block longer. Do NOT raise brows for this design: use y532-541 only.

EXACT BLOCK MAP — FOLLOW BLOCK FOR BLOCK, each block = 10x10 image pixels:
FRONT LEFT EYE: row y552-561, x248-277 = dark lid #24161f; row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040; row y572-581: x248-277 = green; eye white = x238-247 at y562-581 only.
FRONT RIGHT EYE identical (not mirrored): row y552-561 x298-327 dark lid #24161f; row y562-571: x298-307 white glint #ffffff, x308-317 dark pupil #24161f, x318-327 green #20c040; row y572-581 x298-327 green #20c040; eye white x328-337 at y562-581.
NOTHING white or green anywhere else, no extra black pupil blocks, the pupil is ONE block.
BROWS exactly x248-277 and x298-327 at y532-541 (not wider, not longer, no grey at other rows; only a raised brow may sit at y522-531 instead). For fc here keep all three brows on y532-541.
MOUTH on rows y602-611 between x258 and x317 (centred on x288); the nose sits ABOVE y600 and never on the mouth bar.
SIDE VIEW: brow x798-827 y532-541; eye lid row y552-561 x798-827; row y562-571: x798-807 white glint #ffffff, x808-817 dark pupil #24161f, x818-827 green #20c040; row y572-581 x798-827 green #20c040; eye white column x828-837 at y562-581 (toward the nose); mouth on x828-847 y602-611.

For absolute clarity, each of the three eye squares is EXACTLY this 3-column x 3-row matrix, in image left-to-right order (NEVER mirror the matrix):
K K K  at y552-561
W K G  at y562-571
G G G  at y572-581
K=#24161f, W=#ffffff, G=#20c040. The iris under the lid is three blocks wide and two tall, with ONE 10x10 pupil only in its top-middle block and ONE 10x10 glint only in its top-left. Its top-right block MUST remain green. Its whole bottom row MUST be green. Do not make the pupil two blocks wide or two blocks tall. In addition to this square, there are exactly two white sclera blocks vertically on its specified outside column: front left x238-247, front right x328-337, side x828-837, y562-581. No white on y552-561 in these columns, and NO white between front irises and nose.

Draw fc's kind closed thin smile with #a04848 at x268-307 y602-611; any corners must stay within x258-317 y602-611. All lips stay on this ONE row, not y612-621. Side thin lips exactly x828-847 y602-611. Nose and nose shading end no lower than y599 (prefer aligned last block ending y591). Do not mistake nose shadow for mouth or put a second mouth underneath. Fill any uncovered portion of olive mouth bar with skin, leaving no olive.

FRONT symmetry about x=288: same ears, eye shapes, eye spacing, brow lengths and face shape; centred nose and mouth. The explicitly required glints remain at image-left in BOTH eyes, so do not mirror the internal WKG eye pattern. SIDE one eye, one brow, one ear, nose and mouth facing right; BACK no facial features, just bald skull, ears and plain neck. Keep facial features modest and let the exact landmarks control their dimensions.

Priority: exact landmark geometry and exact 10x10 block matrix above are mandatory, even if a more elaborate expression might look attractive. Preserve guide geometry while creating this elderly woman's gentle character. Output only the edited sheet.
```

## Attempt 2

Built-in image tool. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `feature-map-key4.png`, attached in that order. `transparent_background: false`. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit. Edit the first attached image in place to make exactly one fc bald face sprite sheet, 1536x1024.

INPUT ROLES: Image 1 = head-guide-key4.png, the EDIT TARGET. Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines and Octopath Traveler HD-2D sprite language; do not copy characters, faces, hair, clothes, proportions or layout. Image 3 = feature-map-key4.png, the PLACEMENT MAP: it shows the exact required feature pixels. Every eye block, brow block and mouth row must land on EXACTLY THE SAME PIXELS as image 3. You may shape brows/lids/mouth for the character inside those rows and add lashes, nose, lines and shading around them, but never move their rows or columns, shrink the iris or alter its block matrix. Do not copy the placement map's yellow: the edit target is image 1 and the WHOLE HEAD must be painted with skin.

CHARACTER fc ONLY: the same completely bald woman of about seventy in FRONT, SIDE facing right, BACK views. Soft sagging cheeks, crow's feet, small gentle eyes, thin lips in a kind CLOSED smile. Small gentle eyes are expressed through a heavier dark upper lid and crow's-feet lines OUTSIDE the eye squares, NEVER by moving, narrowing or shrinking the iris. Age comes from face shape, brows, lids, fine lines beside eyes and mouth, and smile. No hollow-cheek blocks or dark cheek patches; cheek modelling uses only #a16353 in small calm shapes. Narrow from ears toward chin, no square jaw, bulging jowls or oversized cheeks. No head hair, beard, stubble or hat; brows and lashes only. No body, shoulders, clothes, props, ground, text or labels.

ABSOLUTE PIXEL PLACEMENT, origin at top left, ALL coordinates inclusive. Each art block is EXACTLY 10x10 image pixels; grid x starts = 8 modulo 10, y starts = 2 modulo 10. DO NOT shift by half a block or a block. Olive #967800 brow bars: front x248-277 and x298-327, side x798-827, y532-541. Olive eye squares: front x248-277 and x298-327, side x798-827, y552-581. Olive mouth bars: front x268-307, side x828-847, y602-611. These are instructions for feature positions, not shadows. Paint over all marks, no olive on the face or neck.

EXACT BLOCK MAP — features sit EXACTLY on the olive marks, block for block, matching image 3. Each block = 10x10 IMAGE pixels:
FRONT LEFT EYE: row y552-561, x248-277 = dark lid #24161f; row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040; row y572-581: x248-277 = green #20c040; eye white = x238-247 at y562-581 only.
FRONT RIGHT EYE identical (not mirrored): row y552-561, x298-327 = dark lid #24161f; row y562-571: x298-307 = white glint #ffffff, x308-317 = dark pupil #24161f, x318-327 = green #20c040; row y572-581: x298-327 = green #20c040; eye white = x328-337 at y562-581 only.
NOTHING white or green anywhere else, no extra black pupil blocks, the pupil is ONE block. No pink or skin blocks within either eye square. Do not garble the right eye; it has precisely the same W K G / G G G iris matrix as the left.
BROWS exactly x248-277 and x298-327 at y532-541, side x798-827 y532-541. Not wider, not longer, at most one block thick, no grey at other rows. A raised brow may use y522-531 instead under the general rules, but fc has level brows ON y532-541 in this edit, as in the placement map. Do not place brows at y537, y542, or y552.
MOUTH on rows y602-611 between x258 and x317, centred on x288. For this closed thin smile use lips #a04848 on x268-307 y602-611 exactly as in the placement map; any corners may reach x258-267 or x308-317 but stay within y602-611. NO lips at y612-621 or below. The nose ends ABOVE y600, preferably on grid with last nose block ending y591, never on the mouth bar.
SIDE VIEW: brow x798-827 y532-541; eye lid x798-827 y552-561; row y562-571: x798-807 white glint #ffffff, x808-817 dark pupil #24161f, x818-827 green #20c040; row y572-581 x798-827 green #20c040; eye white column x828-837 at y562-581 (toward the nose); thin closed mouth x828-847 y602-611, not below. Nose above y600.

Each of the THREE 30x30 eye squares is EXACTLY this matrix, in image-left-to-right order, NEVER mirror it:
K K K at y552-561
W K G at y562-571
G G G at y572-581
K=#24161f, W=#ffffff, G=#20c040. The iris under the lid is three blocks wide and two tall. ONE 10x10 dark pupil in the top-middle cell, ONE 10x10 white glint in the top-left cell. The remaining top-right cell is GREEN and the entire bottom iris row is GREEN. The pupil is NOT two blocks wide or two tall. The extra white sclera is only the two cells stacked in its specified outside column, y562-581; no sclera in y552-561 and none between front iris and nose bridge. Preserve all exact blocks even when adding characterful lids or lashes outside the square.

CANVAS / SILHOUETTES: Keep original 1536x1024 canvas, flat #ff00ff background, same head sizes, exact head positions and front/side/back order. No crop, zoom, recentering or enlargement. Paint the entire yellow head including skull top, forehead, face, ears and jaw with skin and dark outline. Preserve skull top, sides and back contour; whole head including outline remains in original yellow shape plus at most one 10x10 block. Ears stay small and extend no farther than guide ears. Jaw and chin may narrow, never widen. Chin ends exactly at the yellow/olive jaw boundary, front last head row y632-641 with neck starting y642, never below; corresponding boundary retained in other views.

Paint each olive neck stub with the skin palette, preserving exact position, width, length and straight bottom edge. Clear shadow band right under jaw, lighter lower down, dark outline down sides but NO outline across bottom. Plain neck without dot, dimple, crease or line. No yellow, gold or olive anywhere. Calm simple skull shading: base tone and one soft highlight area made from flat pixel clusters, no shiny white spot, veins or skull wrinkles.

Front symmetric about x=288: same ears, facial outline, brow length, eye shape and spacing; nose and mouth centred. The required internal glint/pupil pattern is identical rather than mirrored. Side: one eye, one brow, one ear, nose and mouth facing right. Back: bald skull with both ears and neck, no face. Features modest, mouth at most one-third face width.

PALETTE ONLY: skin light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly; brows neutral grey #3a3a40 and #6e6e78; iris #20c040; white sclera/glints #ffffff; lashes, pupil, all outlines #24161f; lips #a04848; background #ff00ff. Hard-edged uniform 10x10 blocks only, no blur, antialiasing, gradients, sub-block detailing or variable block sizes.

Highest priority is the exact placement map geometry: brows y532-541 with only THREE blocks width, lids y552-561, iris y562-581 with ONE pupil block and green top-right block, lips y602-611. Earlier rejected faces put brows and eyes half a block to a block too low, corrupted the right eye with pink/white, and put lips under the mouth bar. Avoid all three. Keep the third image's exact feature positions and paint the first image as this elderly woman. Output only the edited sheet.
```


## Attempt 3

Built-in image tool. Attached in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map), `out/rejected/fc-attempt2.png` (eye arrangement and crow's feet reference). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit. Make one edited fc bald face sprite sheet, exactly 1536x1024. Edit Image 1, head-guide-key4.png, in place.

INPUT ROLES: Image 1 = head-guide-key4.png, the EDIT TARGET, not key3. Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, four tones per material, dark outline, Octopath Traveler HD-2D sprite style. Do not copy its characters, faces, hair, clothes or layout. Image 3 = feature-map-key4.png, the PLACEMENT MAP: every eye block, brow block and the mouth row must land on EXACTLY THE SAME PIXELS as this map. You may shape brows/lids/mouth for the character inside those rows and add lashes, nose, lines and shading around them. Do not copy its yellow colour: the edit target is still Image 1, and the WHOLE HEAD is painted with skin. Image 4 = out/rejected/fc-attempt2.png, reference for this same elderly woman: KEEP its successful eye arrangement and crow's feet in all applicable views, but align every block exactly to Image 3. Do NOT keep Image 4's displaced/overlong brows or low mouths.

MOST IMPORTANT CORRECTION: draw the mouth ONE BLOCK HIGHER than you would naturally, OVERLAPPING AND COVERING THE OLIVE MOUTH BAR ITSELF. Lips' TOP EDGE at y602, BOTTOM EDGE at y611, front x268-307, side x828-847, exactly the placement map's red blocks. Directly below them at y612-621 is PLAIN CHIN SKIN, no lips. Prior attempts put lips at y612-621: that is wrong. Nose ends ABOVE y600, with the last nose block ending by y591; it NEVER occupies the mouth bar. Closed, thin, kind smile, not an open mouth. Brows must be exactly three blocks wide on y532-541: neither one block longer outward nor lifted half a block. Keep the one-block pupils and green top-right iris cells of attempt 2.

CHARACTER fc ONLY: the SAME completely bald woman of about seventy in FRONT, SIDE facing right, BACK views. Soft sagging cheeks, crow's feet, small gentle eyes, thin lips in a kind closed smile. Express gentle small eyes with the lid and crow's feet around the prescribed eye squares; do not shrink or move the eye matrix. Age comes from face shape, brows, lids, fine lines beside eyes and mouth, and smile, NOT from blocky dark cheek shadows. No hollow-cheek blocks or dark cheek patches; cheek modelling uses #a16353 only in small calm shapes. Narrow from ears toward chin, no square jaw or bulging jowls. No hair, beard, stubble or hat; brows and lashes only. No body, shoulders, clothes, props, ground, text or labels.

EXACT LANDMARK COORDINATES from BRIEF8, origin upper left, ALL coordinates inclusive. Every art block is EXACTLY 10x10 image pixels; block starts x=8 modulo 10, y=2 modulo 10. Dark olive #967800 BROW BARS: front x248-277 and x298-327, side x798-827, y532-541. EYE SQUARES: front x248-277 and x298-327, side x798-827, y552-581. MOUTH BAR: front x268-307, side x828-847, y602-611. These are exact feature locations, not shading. Paint over ALL marks and the neck stub: no olive remains.

EXACT BLOCK MAP: features must sit EXACTLY on the olive marks, block for block (each block = 10x10 image pixels).
FRONT LEFT EYE: row y552-561, x248-277 = dark lid #24161f; row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040; row y572-581: x248-277 = green #20c040; eye white = x238-247 at y562-581 only.
FRONT RIGHT EYE identical (not mirrored): row y552-561 x298-327 = dark lid #24161f; row y562-571: x298-307 = white glint #ffffff, x308-317 = dark pupil #24161f, x318-327 = green #20c040; row y572-581 x298-327 = green #20c040; eye white x328-337 at y562-581 only.
NOTHING white or green anywhere else, no extra black pupil blocks, the pupil is ONE 10x10 block. Green fills the remaining top-right iris cell and the WHOLE bottom iris row. No white between front irises and nose bridge. No pink or skin inside the eye squares.
BROWS exactly x248-277 and x298-327 at y532-541; side x798-827 y532-541. Neutral greys #3a3a40 and #6e6e78. Not wider, not longer, at most one block thick, no grey at other rows. General rules permit a raised brow at y522-531 instead, but fc has LEVEL brows at y532-541 in this edit. Never lift them half a block.
MOUTH on rows y602-611 between x258 and x317, centred on x288. This edit uses lips #a04848 at front x268-307 y602-611, exactly the placement map's four red blocks; shape the thin kind smile inside this row. No lips below y611. The nose sits ABOVE y600 and never on the mouth bar.
SIDE VIEW: brow x798-827 y532-541; eye lid row y552-561 x798-827 #24161f; row y562-571: x798-807 white glint #ffffff, x808-817 dark pupil #24161f, x818-827 green #20c040; row y572-581 x798-827 green #20c040; eye white column x828-837 at y562-581 (toward the nose); mouth x828-847 y602-611. Below the mouth at y612-621 is plain chin skin. Nose above y600.

All THREE eye squares use this identical matrix in image-left-to-right order, NEVER mirror it:
K K K at y552-561
W K G at y562-571
G G G at y572-581
K=#24161f, W=#ffffff, G=#20c040. Iris is 3 blocks wide and 2 blocks tall. ONE dark pupil in the top-middle cell, ONE white glint in the top-left cell. Pupil is NOT two blocks wide or two tall. Extra sclera is only the two cells stacked in the specified outer/noseward column at y562-581. Preserve the exact matrix when adding lashes outside it. Preserve attempt 2's crow's feet around these eyes.

CANVAS AND GEOMETRY: Keep Image 1's 1536x1024 canvas, flat #ff00ff background, same head sizes, exact head positions and front/side/back order. No crop, zoom, recentering or enlargement. Paint the entire yellow head with skin: skull top, forehead, face, ears and jaw. Keep skull top, sides and back contour, close the whole head with a dark outline; whole head including outline remains inside original yellow shape plus at most one 10x10 block. Small ears reach no farther than the guide's ears. Jaw and chin may narrow, never widen; face narrows from ears toward chin. Chin ends ON the yellow/olive jaw boundary, never below; front last head row y632-641, neck starts y642. Retain the corresponding boundary in side and back views.

Paint each olive NECK STUB with the same skin palette, keeping exactly its original position, width, length and straight bottom edge. Clear shadow band directly under jaw/chin, lighter lower down, dark outline down both sides, NO outline across bottom. Plain neck: no dot, dimple, crease or line. No yellow, gold or olive anywhere. Calm simple skull shading: base with one soft highlight area made from flat clusters, no shiny white spot, veins or skull wrinkles.

Front symmetric about x=288: same ears, facial outline, brow length, eye sizes/shapes and spacing, nose and mouth centred. Required glint/pupil pattern is identical rather than mirrored. Side: one eye, one brow, one ear, nose and mouth facing right. Back: bald back of head with both ears and neck, no facial features. Features modest; mouth at most one third of face width.

PALETTE ONLY: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lashes, pupil and outlines #24161f; lips #a04848; background #ff00ff. Hard-edged uniform 10x10 blocks only, no blur, antialiasing, gradients, sub-block detailing or variable block sizes.

Final placement priorities: KEEP attempt 2's eye arrangement and crow's feet while locking blocks to the placement map. BROWS three blocks wide EXACTLY on y532-541. ONE pupil block per eye, green top-right cell and full green bottom row. MOVE THE MOUTH ONE BLOCK HIGHER THAN NATURAL: lips at y602-611 covering the olive mouth bar, front x268-307, side x828-847; y612-621 directly below is plain chin skin. Output only the edited sheet.
```


## Attempt 4

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `feature-map-key4.png`. No earlier attempts attached.

```text
Use case: precise-object-edit. Make ONE finished pixel-art sprite sheet for fc ONLY.
INPUT 1, head-guide-key4.png, is the EDIT TARGET. INPUT 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, dark outline, HD-2D/Octopath Traveler look; do not copy its characters, faces, hair, bodies or composition. INPUT 3, feature-map-key4.png, is the exact PLACEMENT MAP. Start fresh from INPUT 1. Copy the feature locations block for block from INPUT 3, never its yellow head colour. Every eye block, brow block and mouth row must land on EXACTLY the same image pixels as the placement map. Paint the entire head and neck with skin. No prior face attempt is an input.

SUBJECT fc: the same completely BALD woman of about seventy in FRONT, right-facing SIDE, and BACK views. Soft sagging cheeks that narrow toward the chin, crow's feet, small gentle eyes, thin lips in a kind CLOSED smile. Age and character come from face shape, brows, lids, sparse lines beside eyes/mouth and kind mouth; no hollow-cheek blocks or dark cheek patches. Cheek modelling only small calm shapes of #a16353. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, labels or text. Only brows/lashes can resemble hair. Back view is the bald back of the same head, two small ears and neck, no face.

LOCKED CANVAS AND SHAPES: 1536x1024. Preserve flat #ff00ff background and original three heads' positions, scale, top, sides and back contour exactly. Paint over ALL yellow head pixels including whole skull, forehead, face, ears and jaw, and ALL olive landmarks. Whole head including dark outline stays in yellow shape plus at most one 10px block; ears reach no farther than guide ears. From ears down narrow toward chin; no square jaw, bulging jowls or enlarged cheeks. Chin ends ON original yellow/olive jaw boundary (front at y642), never lower. Close head with #24161f outline. Neck occupies exactly original olive neck stub, same width/length and straight bottom edge, dark outlines at sides only, no bottom outline, no shoulders. Clear shadow band just under jaw, lighter lower neck, no dot/dimple/crease/line on neck. Calm simple skull shading: base with one soft highlight, no white shine, skull wrinkles or veins.

PIXEL GRID: one art block is EXACTLY 10x10 image pixels. Hard edges, no blur, antialiasing or gradients. Coordinates below are absolute original-canvas pixels, inclusive. Features are locked to this grid, not approximately placed. Front face is symmetric about x=288 with equal eyes, ears, centred nose and mouth; exception: the required identical glint/pupil pattern is NOT mirrored. Features stay modest. Brows at most one block thick.

CRITICAL MOUTH FIRST: Put the lips ONE BLOCK HIGHER than you would naturally, OVERLAPPING AND COVERING THE OLIVE MOUTH BAR ITSELF. Top edge y602, bottom y611. The mouth is NOT at y612-621. Front red blocks in placement map are x268-307, y602-611; side red blocks x828-847, y602-611. Put fc's thin kind CLOSED smile on those exact pixels. Shape the expression within that row. Front allowed maximum width x258-317, centred x288, but use x268-307 to match the placement map. Side x828-847. The nose ends ABOVE y600, never on mouth bar. No lips below y611 for this closed smile. An open mouth would be allowed to reach y621, but fc has a closed smile.

EXACT LANDMARK / FEATURE BLOCK MAP -- reproduce these blocks exactly:
BROW BARS: front left x248-277 y532-541, front right x298-327 y532-541; side x798-827 y532-541. Grey #3a3a40 / #6e6e78 within these exact three-block-long bars. NOT four blocks long, no grey outside the bars or in other rows. A raised brow could lift one row to y522-531, but use level bars for fc. You may shape brows inside these rows and columns only.
EYE SQUARES: front x248-277 and x298-327, side x798-827, all y552-581. The entire TOP ROW is dark lid #24161f. Under it, three-block-wide, two-block-tall iris #20c040, with precisely ONE 10x10 dark pupil in the centre of its top row and ONE 10x10 white glint at top left. The remaining top-right iris block is GREEN, and the WHOLE bottom iris row is GREEN. Never make a two-block-wide pupil. Never leave the top-right iris block dark.
FRONT LEFT EYE:
  x248-277 y552-561 = dark lid #24161f (3 blocks).
  x248-257 y562-571 = white glint #ffffff (1 block).
  x258-267 y562-571 = dark pupil #24161f (1 block ONLY).
  x268-277 y562-571 = green #20c040 (1 block).
  x248-277 y572-581 = green #20c040 (3 full blocks).
  Outer eye-white column ONLY x238-247 y562-581 = #ffffff (1 column, 2 blocks high).
FRONT RIGHT EYE, IDENTICAL iris pattern, NOT mirrored:
  x298-327 y552-561 = dark lid #24161f (3 blocks).
  x298-307 y562-571 = white glint #ffffff (1 block).
  x308-317 y562-571 = dark pupil #24161f (1 block ONLY).
  x318-327 y562-571 = green #20c040 (1 block).
  x298-327 y572-581 = green #20c040 (3 full blocks).
  Outer eye-white column ONLY x328-337 y562-581 = #ffffff (1 column, 2 blocks high).
SIDE EYE:
  x798-827 y552-561 = dark lid #24161f (3 blocks).
  x798-807 y562-571 = white glint #ffffff (1 block).
  x808-817 y562-571 = dark pupil #24161f (1 block ONLY).
  x818-827 y562-571 = green #20c040 (1 block).
  x798-827 y572-581 = green #20c040 (3 full blocks).
  Eye-white column ONLY x828-837 y562-581 = #ffffff (toward the nose; 1 column, 2 blocks high).
NOTHING white or green anywhere else. No white between front irises and nose bridge. No extra dark pupil blocks. Green fills the rest of the iris top row and the ENTIRE bottom row. You may add restrained lashes, nose, crow's feet and shading around the fixed eye blocks, and shape brows/lids/mouth for character within their assigned rows, but never shift or enlarge the mapped eye blocks, brows or mouth.

PALETTE ONLY: skin #ecc69f highlight, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows neutral grey #3a3a40 and #6e6e78; irises pure #20c040; eye whites/glints #ffffff; lashes/outlines/lids/pupils #24161f; lips #a04848; background #ff00ff. No yellow, gold or olive anywhere on the drawing. Olive #967800 marks are painted over; neck also becomes skin.

FINAL PRIORITY CHECK: EXACT placement-map pixels. Lips COVER y602-611 olive bar, one block HIGHER than natural placement, not y612-621. Brows EXACTLY x248-277 / x298-327 at y532-541 and side x798-827. Each pupil ONE 10x10 block, adjacent top-right block GREEN; whole bottom iris row GREEN. Keep the edit target's canvas and original head/neck silhouettes, paint the entire heads and necks skin, preserve three views and baldness.
```
