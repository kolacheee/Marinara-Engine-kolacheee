# fg — built-in image-tool prompt

## Attempt 1

Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`.
Tool: built-in `image_gen`; `transparent_background: false`.

```text
Use case: precise-object-edit.
EDIT INPUT IMAGE 1, head-guide-key4.png, directly. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, dark outline, HD-2D/Octopath-like pixel-art craft. Do not copy its characters, faces, hair, clothing, composition or proportions. Output one 1536x1024 PNG sheet, retaining input 1's exact canvas, flat #FF00FF background and three head placements, sizes and view order.

Draw fg ONLY: the SAME completely bald man in his late twenties in FRONT, right-facing SIDE, BACK views. Lean face tapering from ears to a firm chin, level neutral-grey brows, alert green eyes, relaxed CLOSED mouth with a slight one-sided smile. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, labels or text. Back view has only bald skull, ears and neck, no face.

Input 1 is the landmark guide: bright yellow head and dark olive #967800 neck and feature marks are placeholders to paint over. Paint all yellow/gold/olive completely away. Skull keeps the yellow guide's exact top, sides and back. Small ears no farther out than guide ears. Whole head including outline remains inside yellow shape plus at most ONE 10x10 block, but keep original skull size. Jaw narrows from ears; no square jaw block, jowls or bulging cheeks. Chin ends exactly at original yellow-to-olive jaw line near y642, never below. Close head with dark outline. Neck uses precisely the existing stub position, width, length and straight bottom edge: dark side outlines, clear shadow directly under jaw and lighter lower down, NO dark outline across bottom, no dots, dimples, creases or lines. Do not widen or lengthen neck.

PIXEL GEOMETRY IS MANDATORY: each art pixel is an axis-aligned 10x10 IMAGE-PIXEL block on the guide grid. Inclusive coordinates below use origin (0,0) at upper-left of the 1536x1024 image. Hard block edges, no blur, antialiasing, gradients, texture, micro-pixels or smoothing. All feature placements must coincide with the dark olive marks block for block; do not shift features or scale the guide. The coordinates override generic stylization.

Original dark olive landmarks:
BROW BARS front x248-277 and x298-327, side x798-827, all y532-541 (3 blocks wide, 1 tall).
EYE SQUARES front x248-277 and x298-327, side x798-827, all y552-581 (3x3 blocks).
MOUTH BAR front x268-307, side x828-847, all y602-611.
Replace marks completely with the specified features/skin. No olive remains on face or neck.

EXACT BLOCK MAP — reproduce literally:
FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f (three 10x10 blocks).
row y562-571: x248-257 = white glint #ffffff; x258-267 = dark pupil #24161f; x268-277 = green #20c040.
row y572-581: x248-277 = green #20c040 (three blocks, entire row).
eye white = x238-247 at y562-581 ONLY (one outer column, two blocks).
FRONT RIGHT EYE identical internal pattern, NOT mirrored:
row y552-561, x298-327 = dark lid #24161f.
row y562-571: x298-307 = white glint #ffffff; x308-317 = dark pupil #24161f; x318-327 = green #20c040.
row y572-581: x298-327 = green #20c040.
eye white = x328-337 at y562-581 ONLY (one outer column, two blocks).
SIDE VIEW EYE:
row y552-561, x798-827 = dark lid #24161f.
row y562-571: x798-807 = white glint #ffffff; x808-817 = dark pupil #24161f; x818-827 = green #20c040.
row y572-581: x798-827 = green #20c040.
eye white column x828-837 at y562-581 ONLY, toward the nose.

Each eye's diagram is exactly:
L L L
W P G
G G G
L=#24161f upper lid, W=#ffffff glint, P=#24161f pupil, G=#20c040 iris. Outer white column is additional only where specified. Each pupil is ONE 10x10 block, not two. Green occupies the RIGHTMOST top iris block AND ALL THREE bottom iris blocks. Never expand dark pupil across the rightmost top iris block. No white or green anywhere outside the specified eye blocks. No extra black pupil blocks. No white between front irises and nose bridge. Eye patterns are identical rather than mirrored; front face otherwise symmetric about x=288 except the slight one-sided closed smile.

BROWS: exactly x248-277 and x298-327 at y532-541 on front; exactly x798-827 y532-541 on side. Each brow is THREE blocks long and ONE thick, level, neutral greys #3a3a40 / #6e6e78. Not four blocks long, no brow extension to x238-247 or x328-337, no grey elsewhere or on other rows. General guide allows a raised brow at y522-531 instead, but fg has LEVEL brows on y532-541; do not raise fg's brows. Keep y542-551 as skin between brows and lids.

MOUTH: lips are IN y602-611, centred on x288, within x258-317 on front, replacing front mouth bar x268-307. Use a modest relaxed CLOSED lip shape #a04848 with a subtle one-sided smile within that same single row; no teeth, no open mouth. Side lips exactly on x828-847 y602-611. NEVER put lips at y612-621 or below the mouth bar. Nose sits ABOVE y600, ending at or before y599, never on mouth bar. Do not mistake mouth bar for nose. No detached lip or under-mouth dark mark.

PALETTE ONLY: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lids/lashes and outlines #24161f; lips #a04848; background #FF00FF. No additional colours, yellow, gold or olive. Calm skull base with one soft-edged-in-blocks highlight area, no shiny white spot, skull veins or skull wrinkles. Cheek modelling only #a16353 in small calm shapes: no dark cheek patches, hollow-cheek blocks or deep cheek shadows. Character is young, lean, alert and relaxed; express it through taper, level brows and slight closed smile while obeying the exact landmark geometry.

Preserve sheet geometry and abundant magenta negative space exactly as input 1. This is a face-layer sprite sheet, not a portrait enlargement. The precise one-block pupils, three-block brow lengths, and mouth ON y602-611 are the highest-priority details.
```


## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement map: `feature-map-key4.png`. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE raw pixel-art sprite sheet for design fg ONLY. EDIT image 1, head-guide-key4.png, at its original 1536x1024 size. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D look; do not copy characters, hair, bodies, or faces. Image 3, feature-map-key4.png, is the exact PLACEMENT MAP, not the edit target. Every eye block, brow block and mouth row must land on EXACTLY the same image pixels as in image 3. Do not copy its yellow colour: paint the whole head with skin. No repositioning, scaling, half-block displacement, or mirroring of the mapped eye pattern.

CHARACTER fg: same completely bald man in his late twenties in FRONT, right-facing SIDE, BACK views, in the existing order and locations. Lean face, firm chin, level brows, alert eyes, relaxed CLOSED mouth with a slight one-sided smile. No head hair, beard, stubble, hat, body, shoulders, clothes, props, ground, labels, or text. Only eyebrows and lashes. Shape the character through modest brows/lids/mouth inside the prescribed rows, nose, lines and calm shading around them; never move the mapped blocks. Keep cheek modelling small and calm using #a16353 only: no hollow-cheek blocks or dark cheek patches.

COORDINATE SYSTEM: all x/y values below are inclusive, zero-based IMAGE PIXELS on the original 1536x1024 canvas. ONE art block = exactly 10x10 image pixels. The feature grid starts at x ending in 8 and y ending in 2. A row described as y552 means y552-561, NOT a single-pixel line. Absolutely no five-pixel/half-block shifts.

BRIEF8 LANDMARKS on image 1, dark olive #967800:
BROW BARS: front x248-277 and x298-327, side x798-827, all y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, all y552-581.
MOUTH BAR: front x268-307, side x828-847, all y602-611.
Paint every landmark over; no olive remains. Eye lid is the TOP ROW of each eye square, not above it. Brows are EXACTLY three blocks wide, one block high, on the brow bars. This character has LEVEL brows, not raised brows. Do not extend brows by one block.

EXACT BLOCK MAP — transplant the locations of image 3's features block for block, without displacement:
FRONT LEFT EYE:
- y552-561: x248-257, x258-267, x268-277 are all dark upper lid/lash #24161f (the entire x248-277 row).
- y562-571: x248-257 = white glint #ffffff; x258-267 = ONE dark pupil #24161f; x268-277 = pure green #20c040.
- y572-581: x248-257, x258-267, x268-277 = pure green #20c040 (the entire x248-277 row).
- Outer eye-white column ONLY: x238-247, y562-571 and y572-581 = #ffffff. No white column on the nose/inner side.
FRONT RIGHT EYE, IDENTICAL iris pattern, NOT mirrored:
- y552-561: x298-307, x308-317, x318-327 are all dark upper lid/lash #24161f (the entire x298-327 row).
- y562-571: x298-307 = white glint #ffffff; x308-317 = ONE dark pupil #24161f; x318-327 = pure green #20c040.
- y572-581: x298-307, x308-317, x318-327 = pure green #20c040 (the entire x298-327 row).
- Outer eye-white column ONLY: x328-337, y562-571 and y572-581 = #ffffff. No white column on the nose/inner side.
FRONT BROWS:
- x248-277 y532-541 and x298-327 y532-541, exactly THREE blocks wide and ONE block tall, neutral grey #3a3a40 / #6e6e78. Not wider, not longer; no grey at other rows or columns.
FRONT MOUTH:
- Lips lie IN y602-611, centred on x288, within x258-317. Use the mouth bar x268-307 as the core, at most one block wider on each side. Small relaxed CLOSED mouth, slight one-sided smile within this row. Lips #a04848 with dark #24161f detail if needed. No lip pixels at y612 or lower; no open mouth. Nose ends ABOVE y600, never on the mouth bar.

SIDE VIEW, facing right:
- Brow: x798-827 y532-541, exactly three blocks wide by one high, neutral greys.
- Eye lid y552-561: x798-807, x808-817, x818-827 = dark #24161f.
- Eye top iris row y562-571: x798-807 = white glint #ffffff; x808-817 = ONE dark pupil #24161f; x818-827 = pure green #20c040.
- Eye bottom iris row y572-581: x798-807, x808-817, x818-827 = pure green #20c040.
- Eye-white column ONLY x828-837 at y562-571 and y572-581, toward the nose. NO white column at x788-797, NO white on both sides of the pupil. The top-left glint occupies its prescribed block and is not an extra side-white column.
- Mouth x828-847 y602-611, ON the mouth bar, closed. Nose above y600.

EYE CHECK: each 3x2-block iris area has exactly ONE 10x10 dark pupil in the middle of its top row, ONE 10x10 white glint at its top-left, ONE 10x10 green block at its top-right, and THREE green blocks across its entire bottom row. Never a two-block-wide pupil; never dark pixels replacing the top-right green block; never mirror the right eye. Green and white nowhere except the explicitly mapped eye blocks. No extra black pupil blocks. Feature positions and exact pixels take priority over stylistic embellishment. In particular do not shift lids, pupils, brows, or whites five pixels right/outward.

GEOMETRY AND PAINT:
Keep canvas 1536x1024 and flat #ff00ff background unchanged. Keep all three heads at exactly the guide's size and position. Paint over the entire bright yellow head: skull to its very top, forehead, face, ears, jaw, and entire olive neck stub. Skull retains guide's top, sides and back contour; whole head including dark outline stays inside guide yellow silhouette plus at most one 10px block. Ears small and reach no farther than guide ears. From ears down, lean cheeks/jaw narrow to a firm chin; never a square block of jaw or bulging jowls. Jaw and chin end ON the original yellow/olive boundary, near front y642, never below; follow the actual boundary in each view. Dark outline closes whole head.
Neck takes exactly the olive stub's position, width, length and straight bottom edge. No widening, lengthening, shoulders. Clear shadow band directly under jaw/chin, lighter below, dark outline down sides, NO outline across bottom. Neck plain, no dot, dimple, crease or decorative line.
Front face symmetric about x288: matched eye sizes, spacing, ears and lean shape; mapped glints are identical rather than mirrored. Nose centred on x288; mouth centred with only slight one-sided expression. Side one eye/brow/nose/mouth/ear; back bald skull, two ears and neck, NO face.
Skull shading calm: base with one soft-edged-in-blocks highlight area, no shiny white spot, veins or skull wrinkles.

EXACT PALETTE ONLY:
Skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly. Brows #3a3a40 and #6e6e78. Iris #20c040. Eye glint/white #ffffff. Lashes, lids, pupils, outlines #24161f. Lips #a04848. Background #ff00ff. Nothing else: no yellow, gold, olive, added colours, gradients, blur, anti-aliasing or small off-grid detail. All drawing uses hard-edged uniform 10x10 image-pixel blocks.
Return only the edited sheet at original dimensions, raw, without resizing or cleanup.
```
