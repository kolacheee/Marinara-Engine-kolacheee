# Attempt 1

Built-in image tool. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; placement reference: `feature-map-key4.png`, attached in that order. Exactly one call; opaque background.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE finished pixel-art sprite sheet for design fh ONLY.
INPUTS IN ORDER:
1. head-guide-key4.png is the EDIT TARGET. Edit this exact 1536x1024 canvas, retaining its head positions, scale, silhouettes, view order and flat #ff00ff background.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four tones per material, dark outline, Octopath Traveler HD-2D sprite drawing style. Do not copy its people, faces, hair, clothes, anatomy proportions or layout.
3. feature-map-key4.png is the PLACEMENT MAP: every eye block, brow block and mouth row must land on EXACTLY THE SAME IMAGE PIXELS as its coloured blocks. It is not the edit target. Do not copy its yellow head colour: paint the whole head with skin. You may shape brows/lids/mouth for the character INSIDE those rows and add lashes, a nose, lines and shading around them without changing mapped eye blocks or extending brow bounds.

PERSON fh: same completely bald man of about seventy in all three views: thin weathered face, hollow temples, long nose, deep-set eyes under sparse neutral-grey brows, thin lips pressed flat, a few fine forehead wrinkles. Age comes from sparse brows, deep-set lids, forehead lines and lines beside the mouth, NOT cheek hollows or dark cheek patches. Cheek modelling only #a16353 in small calm shapes. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, lettering or labels. Only brows and lashes are hair-like.

GEOMETRY: FRONT at left, right-facing SIDE in middle, BACK at right. Keep all three at exactly the guide's size and location. Paint over ALL yellow head pixels including whole skull top, forehead, face, ears, jaw; paint over all dark olive marks and neck. Keep skull top/sides/back exactly the guide shape. Head including outline remains inside yellow silhouette plus at most ONE 10x10 block, ears no larger or farther out than guide ears. From ears down narrow toward chin; no square jaw or bulging jowls. Chin and jaw end ON the original yellow/olive jaw boundary, never below it (front jaw ends at y641, neck begins y642). Close the head with dark outline. Front facial geometry symmetric about x=288, nose and mouth centred, ears equal, eyes equal size and spacing. Eye glint/pupil pattern is IDENTICAL, not mirrored.
Neck occupies exactly each original olive stub: same position, width, length and straight bottom. Skin tones, shadow band immediately under jaw, lighter lower down, dark outline down sides, NO outline across bottom. Plain neck without dots, dimples, creases or lines. Back view has bald skull, two ears and neck only, NO face. Calm skull base with one soft highlight, no shiny white spot, veins or skull wrinkles; only a few fine facial forehead lines.

PIXEL GRID: each art block = EXACTLY 10x10 image pixels. Hard aligned edges, no blur, antialiasing, gradients, texture noise, subpixels or varying block size. Use exact palette only: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; outline/lashes/lids/pupil #24161f; lips #a04848; background #ff00ff. No yellow, gold or olive remains anywhere.

LANDMARKS FROM BRIEF8 (inclusive image-pixel bounds, origin upper left):
Brow bars front x248-277 and x298-327, side x798-827, y532-541.
Eye squares front x248-277 and x298-327, side x798-827, y552-581.
Mouth bars front x268-307, side x828-847, y602-611.
These dark olive #967800 marks indicate EXACT feature positions. Draw ON them, not next to them. Paint every mark completely; no olive remains.

EXACT BLOCK MAP, highest-priority placement:
FRONT LEFT EYE
y552-561: x248-257 DARK LID #24161f; x258-267 DARK LID #24161f; x268-277 DARK LID #24161f.
y562-571: x248-257 WHITE GLINT #ffffff; x258-267 ONE DARK PUPIL #24161f; x268-277 GREEN #20c040.
y572-581: x248-257 GREEN #20c040; x258-267 GREEN #20c040; x268-277 GREEN #20c040.
Outer eye white: x238-247 y562-571 AND x238-247 y572-581, #ffffff. No eye white on nose-facing side.

FRONT RIGHT EYE, IDENTICAL PATTERN, NOT MIRRORED
y552-561: x298-307 DARK LID #24161f; x308-317 DARK LID #24161f; x318-327 DARK LID #24161f.
y562-571: x298-307 WHITE GLINT #ffffff; x308-317 ONE DARK PUPIL #24161f; x318-327 GREEN #20c040.
y572-581: x298-307 GREEN #20c040; x308-317 GREEN #20c040; x318-327 GREEN #20c040.
Outer eye white: x328-337 y562-571 AND x328-337 y572-581, #ffffff. No white between iris and nose bridge.

SIDE EYE, right-facing profile
y552-561: x798-807 DARK LID #24161f; x808-817 DARK LID #24161f; x818-827 DARK LID #24161f.
y562-571: x798-807 WHITE GLINT #ffffff; x808-817 ONE DARK PUPIL #24161f; x818-827 GREEN #20c040.
y572-581: x798-807 GREEN #20c040; x808-817 GREEN #20c040; x818-827 GREEN #20c040.
Eye white column toward nose: x828-837 y562-571 AND x828-837 y572-581, #ffffff.

Each iris occupies the whole 3-block-wide x 2-block-high area below the lid, with only the top-left glint and top-middle pupil replacing green. The pupil is ONE 10x10 block, never two blocks wide, never two blocks tall. The third block in the iris TOP row stays green. The ENTIRE iris BOTTOM row stays green. NOTHING white or green anywhere else; no extra black pupil blocks.

BROWS: exactly x248-277 and x298-327 at y532-541 front, x798-827 y532-541 side. Each is at most ONE block thick and exactly THREE blocks in its permitted horizontal span, never a fourth block. Neutral greys, sparse appearance kept within those bars. NO grey at other rows or columns. A raised brow would be permitted at y522-531 instead, but fh uses level sparse brows ON y532-541. Do not extend brows toward nose or temples.

MOUTH: lips MUST COVER the olive mouth bar itself with TOP EDGE y602. Put the mouth ONE BLOCK HIGHER than you would naturally, overlapping the olive bar. Front closed thin flat lips #a04848 at x268-307 y602-611, centred on x288, exactly the placement-map red blocks. Front permitted maximum span is x258-317 y602-611, but use the map's x268-307. Side closed thin flat lips #a04848 at x828-847 y602-611, exactly the map's red blocks. Never put the lips at y612-621; that was the recurring error. Only an OPEN mouth could extend one block below, but fh has a CLOSED pressed-flat mouth. The long nose ends ABOVE y600, NEVER on the mouth bar. Mouth is separate from nose.

FINAL CHECK BEFORE RENDERING: preserve target canvas and head placements; all three mapped eye matrices at exact coordinates; exactly one pupil block per eye, green top-right block and full green bottom row; brows not a block too long; lips on y602-611 overlapping original mouth marks, not one row lower; whole heads painted skin, no yellow/olive; thin elderly bald fh without dark cheek hollows. Output only the edited sheet.
```


## Attempt 2

Built-in image tool; exactly one call in this run. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background=false`.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE finished pixel-art sprite sheet for design fh only.

INPUTS IN ORDER:
1. head-guide-key4.png is the EDIT TARGET. Edit this exact 1536x1024 canvas, retaining the three heads' position, scale, silhouettes and neck stubs, with the flat #ff00ff background.
2. style-ref-r26.png is STYLE ONLY: chunky hard pixel clusters, restrained four-tone materials, dark outlines, Octopath Traveler HD-2D sprite aesthetic. Do not copy its people, clothing, hair, compositions or facial placements.
3. feature-map-key4.png is the PLACEMENT MAP: it shows precisely where every feature block goes. Every eye block, brow block and mouth row must land on EXACTLY THE SAME IMAGE PIXELS as in this map. You may shape the sparse brows/lids/mouth for fh inside their assigned rows, and add nose, lashes, wrinkles and shading around them. Do NOT copy the map's yellow/olive head colour: paint the whole head and neck as skin. Image 1 remains the edit target.

PERSON fh: same completely BALD man of about seventy in FRONT, right-facing SIDE, BACK, in that order. Thin weathered face, subtly hollow temples, deep-set eyes beneath sparse brows, thin flat pressed lips, a few forehead wrinkles and creases beside the mouth. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, text or labels. From ears down, narrow toward the chin; no square jaw, bulging jowls, hollow-cheek blocks or dark cheek patches. Age is conveyed by sparse brows, deep-set lids, forehead lines and lines beside the mouth. Cheek modelling only small calm #a16353 shapes. Temples may look lean without large dark patches.

PRIORITY: EXACT LANDMARK REGISTRATION. All coordinates below are inclusive, original 1536x1024 image pixels measured from upper-left. Each art block is exactly 10x10 image pixels. Grid is x=...238,248,258... and y=...522,532,542... . Never shift the features to a different grid row. Replace the dark olive #967800 brow bars, eye squares and mouth bars at exactly their existing locations, painting over ALL olive on the face.

EXACT BLOCK MAP — copy these placements literally from input 3:
FRONT LEFT EYE:
- y552-561: x248-257, x258-267, x268-277 = dark upper lid #24161f (three blocks).
- y562-571: x248-257 = white glint #ffffff; x258-267 = ONE dark pupil #24161f; x268-277 = green #20c040.
- y572-581: x248-257, x258-267, x268-277 = green #20c040 (all three blocks).
- Outer eye-white column ONLY x238-247, y562-571 and y572-581 = #ffffff.
FRONT RIGHT EYE, identical internal pattern, NOT mirrored:
- y552-561: x298-307, x308-317, x318-327 = dark upper lid #24161f.
- y562-571: x298-307 = white glint #ffffff; x308-317 = ONE dark pupil #24161f; x318-327 = green #20c040.
- y572-581: x298-307, x308-317, x318-327 = green #20c040.
- Outer eye-white column ONLY x328-337, y562-571 and y572-581 = #ffffff.
SIDE EYE:
- y552-561: x798-807, x808-817, x818-827 = dark upper lid #24161f.
- y562-571: x798-807 = white glint #ffffff; x808-817 = ONE dark pupil #24161f; x818-827 = green #20c040.
- y572-581: x798-807, x808-817, x818-827 = green #20c040.
- Eye-white column toward the nose ONLY x828-837, y562-571 and y572-581 = #ffffff.
Each iris is 3 blocks wide and 2 blocks high below the dark lid. Its top row MUST visibly read WHITE, DARK, GREEN. The pupil is ONE 10x10 block, never two blocks wide and never extending into the bottom green row. The entire bottom iris row is green. No white or green anywhere else; no extra black pupil blocks; no front inner eye-white next to the nose. Keep all three exact eye patterns, even with deep-set lids. Express tired age around the eyes without covering or enlarging these blocks.

SPARSE BROWS:
- FRONT LEFT strictly inside x248-277 y532-541.
- FRONT RIGHT strictly inside x298-327 y532-541.
- SIDE strictly inside x798-827 y532-541.
Neutral greys #3a3a40 and #6e6e78 only. Broken ONE-BLOCK bars: use separated 10x10 grey blocks inside those three-block spans, with skin in the breaks. No brow longer than three blocks, no grey at other rows. A raised brow is permitted only at y522-531 instead of its normal bar, but fh here has level sparse brows at y532-541. Do not draw the earlier erroneous spans x228-287 / x288-347; no extra blocks at either end. Paint any uncovered olive underneath a sparse brow gap with skin.

CRITICAL MOUTH AND SHORT NOSE — PLACE THE MOUTH ONE BLOCK HIGHER THAN YOU WOULD NATURALLY:
- Thin flat FRONT lips #a04848 cover the olive mouth bar itself at x268-307 y602-611, centered at x288. This is exactly the placement map's red four-block bar. The general allowed maximum is x258-317 y602-611, but use x268-307 for fh.
- SIDE lips cover x828-847 y602-611, the exact red two-block bar in the placement map.
- NO lips at y612-621 or y615-625. Do not put the lips BELOW the olive bar. They must OVERLAP/COVER the olive bar with their top edge at y602.
- Give fh a long-looking narrow bridge but a SHORT nose in pixel placement: its bottom and nose-wing shading END AT y591, never below. Exactly ONE skin row follows, y592-601, then the thin flat lips ON y602-611.
- Creases beside the mouth run from the nose wings down to y621 BESIDE the lips, never becoming a second mouth row. Use #a16353 for these small calm creases.
- General rule: an open mouth could reach y621, but fh has CLOSED flat thin lips entirely in y602-611.
- Forehead wrinkles MUST consist of full 10x10 pixel blocks in #a16353, not thin strokes or sub-block lines. Only a few on the forehead; no wrinkles on the crown/skull.

HEAD AND NECK INVARIANTS:
Retain canvas 1536x1024 and view positions exactly. Paint all bright yellow head pixels, including crown, forehead, ears, cheeks and jaw, into skin. Keep crown, sides and back exactly the guide's size and shape, with dark #24161f outlines. Entire head including outline remains within yellow silhouette plus at most one block; small ears never extend beyond guide ears. Front face is symmetric about x=288: same eye size, placement, brows, ears and jaw shape, centered nose and mouth. The explicitly identical, not mirrored, glint/pupil pattern overrides mirroring within eyes. Side is a right-facing profile with one eye, one brow, one nose, one mouth and one ear. Back shows only bald head, both ears and neck, no face.
Chin/jaw ends on the guide's yellow-to-olive jaw line (front/back boundary y642; preserve the side's stepped jaw boundary); never elongate the face into the neck. Paint olive neck stubs in the SAME skin tones and exact original footprint, width, length and straight bottom edge. Shadow band directly under jaw, lighter lower neck, dark outline down neck sides but NO outline across bottom. Plain neck: no dots, dimples, creases or lines. No shoulders.
Skull shading calm and simple: base plus one soft-edged-in-blocks highlight region; no white shiny spot, veins, crown wrinkles or gradients.

EXACT PALETTE ONLY:
Skin #ecc69f highlight, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly. Brows #3a3a40 and #6e6e78. Iris #20c040. Eye white/glint #ffffff. Lashes/lids/outlines/pupil #24161f. Lips #a04848. Background #ff00ff. Nothing else: no yellow, gold or olive anywhere after painting. Hard-edged uniform 10x10 blocks only, no blur, antialiasing, gradients, texture, fine lines, resizing or repositioning.
FINAL CHECK BEFORE RETURN: brows confined to their three-block bars; top iris rows WHITE / ONE DARK / GREEN, bottom iris rows GREEN / GREEN / GREEN; lips begin exactly y602 on the mouth marks; nose ends y591; one skin row y592-601. Return only the finished raw sheet.
```
