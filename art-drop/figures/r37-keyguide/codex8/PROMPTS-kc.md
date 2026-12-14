# kc — exact image-tool prompt

## Attempt 1

Tool: built-in image_gen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). Opaque background.

```text
Use case: precise-object-edit. Make ONE edited 1536x1024 pixel-art sheet for kc ONLY.
INPUT 1 head-guide-key4.png is the EDIT TARGET: preserve canvas, head sizes, head positions and view order precisely.
INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D sprite drawing style. Do NOT copy its characters, faces, hair, clothes or composition.
INPUT 3 feature-map-key4.png is the PLACEMENT MAP: every eye block, brow block and mouth row must land on EXACTLY the same image pixels as in this map. Use the map's feature geometry, but DO NOT COPY ITS YELLOW/OLIVE COLOUR. The edit target remains input 1. Paint the entire head and neck with skin, including the whole skull.

CHARACTER kc: same completely bald boy about nine in front, right-facing side profile, and back views. Small heart-shaped face, tapering cheeks, pointed chin ON the guide jaw line, a few freckles, small snub nose, bright round eyes, closed lopsided smile. Convey the subtle lopsided smile by shaping lips inside the fixed mouth row, keeping the mouth centred. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground or text. Only brows and lashes are hairlike. Back view is the bald back of the same head, two small ears and neck, no face.

COORDINATES ARE INCLUSIVE IMAGE PIXELS, not approximate positions. Each art block is exactly 10x10 image pixels, aligned to the guide (block origins x=8 mod 10, y=2 mod 10). Do not enlarge, shift, reinterpret, scale or mirror the placement map's features. You may shape brows/lids/mouth for the character INSIDE their prescribed rows, add lashes, a small nose, sparse freckles, lines and shading around them, but the specified eye colour blocks must remain exact.

DARK OLIVE LANDMARKS in input 1, all #967800:
BROW BARS front x248-277 and x298-327, side x798-827, y532-541.
EYE SQUARES front x248-277 and x298-327, side x798-827, y552-581.
MOUTH BAR front x268-307, side x828-847, y602-611.
Replace these marks with the matching features, block for block, and paint over every remaining olive mark with skin. No yellow, gold or olive anywhere.

EXACT BLOCK MAP (highest priority):
FRONT LEFT EYE:
y552-561: x248-257 DARK #24161f, x258-267 DARK #24161f, x268-277 DARK #24161f. This is the upper lid row.
y562-571: x248-257 WHITE GLINT #ffffff; x258-267 ONE DARK PUPIL #24161f; x268-277 GREEN #20c040.
y572-581: x248-257 GREEN #20c040; x258-267 GREEN #20c040; x268-277 GREEN #20c040.
OUTER EYE WHITE column x238-247, y562-581 ONLY (two blocks).
FRONT RIGHT EYE (identical internal glint/pupil arrangement, NOT mirrored):
y552-561: x298-307 DARK #24161f, x308-317 DARK #24161f, x318-327 DARK #24161f.
y562-571: x298-307 WHITE GLINT #ffffff; x308-317 ONE DARK PUPIL #24161f; x318-327 GREEN #20c040.
y572-581: x298-307 GREEN #20c040; x308-317 GREEN #20c040; x318-327 GREEN #20c040.
OUTER EYE WHITE column x328-337, y562-581 ONLY.
SIDE VIEW EYE:
y552-561: x798-807 DARK #24161f, x808-817 DARK #24161f, x818-827 DARK #24161f.
y562-571: x798-807 WHITE GLINT #ffffff; x808-817 ONE DARK PUPIL #24161f; x818-827 GREEN #20c040.
y572-581: x798-807 GREEN #20c040; x808-817 GREEN #20c040; x818-827 GREEN #20c040.
EYE WHITE column x828-837 at y562-581 ONLY, toward the nose.

EACH pupil is ONE 10x10 block, NEVER two blocks wide. Green fills the remaining top iris block and ALL THREE bottom iris blocks. No extra black pupil blocks. No white or green anywhere else. Front has NO white between either iris and the nose bridge. Each iris underlying area is 3 blocks wide and 2 blocks high, with only the specified one glint and one pupil replacing green. The top lid is a separate dark row above it.

BROWS precisely front x248-277 and x298-327, side x798-827 at y532-541, exactly THREE blocks wide and at most ONE block thick. Use neutral grey #3a3a40 and/or #6e6e78. NEVER extend a brow to a fourth block. No grey in other rows. A raised brow is only permitted at y522-531 instead of y532-541; for kc keep both front brows on y532-541.

MOUTH: lips #a04848 must COVER THE OLIVE MOUTH BAR ITSELF: top edge y602, closed lips only in y602-611. Front x268-307 exactly matching the red map blocks, centred on x288; absolute allowed front mouth width is x258-317, but use the map's x268-307. Side lips x828-847 y602-611 exactly matching the red map blocks. Put the mouth ONE BLOCK HIGHER than you would naturally, OVERLAPPING the olive bar. DO NOT put the lips at y612-621. An open mouth could reach y621, but kc has a CLOSED smile. The nose ends ABOVE y600 and never occupies the mouth bar. There must be a painted lip row at y602-611, not a nose or skin-only row there.

GEOMETRY:
Keep flat #ff00ff background and all empty space unchanged. Keep all three heads at exactly their original positions and size. Front view symmetric about x=288 for silhouette, eyes, ears and centred nose/mouth; glints deliberately share the SAME upper-left placement, and the subtle lopsided smile is the character-specific expression.
Paint the full yellow skull up to its original top, forehead, face, ears and jaw with skin and a closed dark outline. Skull top, sides and back retain the guide shape. Whole head including outline remains inside the yellow shape plus at most one 10px block; ears reach no farther than the guide ears. From ears downward, cheeks narrow to the small pointed chin; no square jaw or bulging jowls. Chin and jaw end exactly where the guide yellow meets olive, never below; front jaw line y642. Do not reduce the entire skull to make the face smaller.
Paint the olive neck stub in the same skin palette, at its exact guide position, width, length and straight bottom edge. Strong shadow band immediately under jaw, lighter lower down, dark side outlines, NO outline across bottom. Plain neck without dots, dimples, creases or lines.

PALETTE AND RENDERING:
Only background #ff00ff; skin light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lashes/outlines #24161f; lips #a04848. Exact flat colours. No other colours.
Calm skull shading, base with one simple highlight area, no shiny white spot, veins or skull wrinkles. Cheek modelling only #a16353 in small calm shapes: no dark cheek patches or hollow-cheek blocks. Sparse freckles, youthful face.
Hard 10x10 pixel blocks throughout, no blur, antialiasing, gradients, texture noise, subpixel details or variable block sizes.
Final check within this ONE edit: exactly one pupil block per eye, green top-right iris block present, entire bottom iris row green; brows exactly three blocks long; lips ON y602-611, one block above the common mistaken position. Preserve input 3's exact feature placements while painting input 1's entire head and neck as the bald boy.
```


## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; references in order: `style-ref-r26.png` (style only), `feature-map-key4.png` (placement), `out/rejected/kc-attempt1.png` (character continuity). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit. Make ONE finished pixel-art sprite sheet for design kc ONLY.

INPUT ROLES, in attachment order:
1. head-guide-key4.png is the EDIT TARGET, 1536x1024. Edit this exact guide, never key3.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four tones per material, modest eyes, dark outlines, Octopath Traveler HD-2D sprite feel. Do not copy its people, clothing or hair.
3. feature-map-key4.png is the PLACEMENT MAP: every eye block, brow block and mouth row must land on EXACTLY the same image pixels as in this map. Its coloured blocks prescribe coordinates, not an approximate arrangement. Do NOT copy its yellow head: paint the whole head with skin.
4. out/rejected/kc-attempt1.png is the previous kc CHARACTER reference. Its face shape, freckles, snub nose, closed lopsided smile and mouth on the bar were good. Preserve that character and all good non-eye design choices as closely as possible while painting target 1. This attempt's principal change is to FIX THE EYES: the previous right front eye was shifted about half a block right and had a second pale white column at x338-347; the previous side eye incorrectly had white on BOTH sides. Do not copy those mistakes. Freckles must be whole 10x10 blocks, not little specks. Exact guide/placement coordinates below override any reference drift.

SUBJECT: kc, boy about nine, completely bald, small heart-shaped face narrowing to a pointed chin, a few freckles, snub nose, bright round eyes, closed lopsided smile. Same boy in FRONT, right-facing SIDE, BACK, in that order. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, text or extra designs. Brows and lashes only.

PIXEL-PRECISE PLACEMENT — inclusive absolute image coordinates on the original 1536x1024 canvas. Every art block is exactly 10x10 image pixels. The guide feature grid has x block starts ending in 8 and y block starts ending in 2. Do not move to a rounded-to-ten grid. Do not shift, resize or smooth these blocks. The eye squares are three blocks wide and three blocks high: top row dark lid, then TWO iris rows. Pupil is ONE 10x10 dark block only. White glint is ONE 10x10 block at the top-left of each iris, identical in both front eyes, NOT mirrored. Green fills the remaining top-row block and the ENTIRE bottom iris row. White outside the iris is ONLY the specified one-column sclera.

FRONT LEFT EYE:
- y552-561: x248-257, x258-267, x268-277 = dark lid #24161f (continuous x248-277).
- y562-571: x248-257 = white glint #ffffff; x258-267 = ONE dark pupil #24161f; x268-277 = green #20c040.
- y572-581: x248-257, x258-267, x268-277 = green #20c040 (continuous x248-277).
- Eye-white outer column ONLY x238-247, y562-571 and y572-581. No white at x278-287.

FRONT RIGHT EYE — identical internal pattern, NOT mirrored, NOT shifted right:
- y552-561: x298-307, x308-317, x318-327 = dark lid #24161f (continuous x298-327).
- y562-571: x298-307 = white glint #ffffff; x308-317 = ONE dark pupil #24161f; x318-327 = green #20c040.
- y572-581: x298-307, x308-317, x318-327 = green #20c040 (continuous x298-327).
- Eye-white outer column ONLY x328-337, y562-571 and y572-581. x338-347 must be SKIN, never a second white/pale column. No white at x288-297. Left edge of lid and glint is x298, not x302, x303 or x308.

SIDE EYE — iris at x798-827, white toward the nose ONLY:
- y552-561: x798-807, x808-817, x818-827 = dark lid #24161f.
- y562-571: x798-807 = white glint #ffffff; x808-817 = ONE dark pupil #24161f; x818-827 = green #20c040.
- y572-581: x798-807, x808-817, x818-827 = green #20c040.
- Eye-white column ONLY x828-837 at y562-581, toward the nose on the RIGHT. x788-797 must remain SKIN, no white on that side. The glint at x798-807 is INSIDE the iris, not an extra outside column.
NOTHING white or green anywhere else. No extra black pupil blocks; each pupil is ONE block wide and ONE block tall. Do not put dark pupil in the third top iris block or anywhere in the bottom iris row.

BROWS: paint neutral grey exactly ON the olive bars, front x248-277 and x298-327, side x798-827, all y532-541. Exactly three blocks long and at most one block thick, no fourth block, no extension at either end, no grey at other rows. A raised brow is only allowed at y522-531 instead of y532-541, but keep kc's brows on the bars in this edit. Do not copy attempt 1's slightly displaced/long brows.

MOUTH — put it ONE BLOCK HIGHER than you would naturally, OVERLAPPING AND COVERING THE OLIVE MOUTH BAR ITSELF, never below it:
- Front original bar and required lip core x268-307, y602-611, centred on x288. Closed lopsided smile in lip colour #a04848, may extend at most one block on each side to x258-317. Keep its lips IN y602-611; do not lower lips to y612-621.
- Side x828-847, y602-611, exactly where the placement map has red blocks.
- An open mouth could extend to y621, but kc's mouth is CLOSED, so do not use that exception.
- Snub nose ends ABOVE y600, never on the mouth bar. Mouth is independent of the nose.
You may shape the brows, lids and mouth for the character INSIDE their prescribed rows, and add modest lashes, nose, lines and shading around them, but the specified eye blocks and coordinates must remain exact and unobscured. Character expression must not shift these features.

GEOMETRY AND PAINT:
Keep canvas 1536x1024, solid flat #ff00ff background, same head sizes, placements and view order as target 1. Paint over ALL yellow head and ALL dark olive landmarks #967800 completely. Whole skull, forehead, face, ears and jaw become skin. Keep skull top/sides/back exactly aligned to the guide. Head including outline stays in yellow shape plus at most one 10px block; ears reach no farther than guide ears. From ears down narrow to a heart-shaped pointed chin, not wide cheeks or square jowls. Chin ends on yellow/olive jaw boundary (front y642), never below it. Front face is symmetric about x288 except the requested lopsided smile; equal ears, eyes and feature spacing. Back has bald skull and both ears, NO face.
Paint neck stubs with skin in their exact original position, width, length and straight bottom edge. Do not shorten or enlarge them. Clear shadow band directly under jaw/chin, lighter below, dark side outlines, no bottom outline, no dot, crease or dimple. No shoulders.
Calm skull shading, base with one soft-edged-in-blocks highlight area; no shiny white spot, veins or skull wrinkles. Cheek modelling only #a16353 in small calm shapes; no hollow-cheek blocks or dark cheek patches. Keep the boy's face and good freckles/smile from reference 4, with freckles each a whole 10x10 grid block.

EXACT PALETTE: skin light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye-white/glints #ffffff; lashes/lids/pupils/outlines #24161f; lips #a04848; background #ff00ff. Nothing else, no yellow/gold/olive. Hard pixel edges on consistent 10x10 blocks throughout; no blur, antialiasing, gradients, texture noise, sub-block freckles or palette drift.

Before returning the single result, verify the right eye starts at x298 with only x328-337 outer white, side eye has only x828-837 outer white, each pupil is ONE block with green to its right and below, brows are exactly three blocks, and lips cover y602-611 rather than y612-621. Preserve the good character appearance; fix the exact eye placement.
```
