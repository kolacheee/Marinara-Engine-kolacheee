# fb prompts

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1, head-guide-key4.png, as the exact pixel-position template. IMAGE 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four skin tones, dark outline, Octopath Traveler HD-2D sprite drawing. Do not copy its faces, characters, hair, clothing, bodies, palette or composition.

Create ONLY design fb: the same completely BALD woman of about forty in all three existing views: FRONT, right-facing SIDE, BACK. High cheekbones, chin clearly narrower than the guide, one raised brow, almond-eye impression within the EXACT rectangular eye block map below, a wry CLOSED mouth and fine lines beside the mouth. No hair, beard, stubble, hat, body, shoulders, clothing, props, ground, text or extra views.

Preserve the entire 1536x1024 canvas, flat #FF00FF background, head positions, scale, view order, skull tops/sides/backs, ears and neck-stub footprints from IMAGE 1. Do not crop, zoom, recenter or enlarge anything. Paint over ALL yellow head pixels including the complete bald skull, forehead, face, ears, jaw, and ALL dark olive landmarks and neck pixels. Olive #967800 is a positional instruction, not a feature colour. The chin ends on the guide's jaw line, at y642 in front (last head row y632-641); it must not extend down the neck. Narrow the jaw toward a clearly narrower chin from the ears downward; never widen the guide jaw or add bulging jowls. Head including outline stays within the yellow head shape plus at most ONE 10x10 block, ears no farther out than guide ears. Preserve skull shape and use a complete dark outline.
Paint the neck precisely within the original olive stub: same width, length, location and straight bottom edge. Shadow band directly beneath jaw, lighter lower neck, dark outline down sides, NO outline across bottom. Plain neck: no dots, dimples, creases or lines. Back view is bald skull, ears, neck only, no face. Skull shading is calm, one simple soft-shaped highlight cluster, no shiny white patch, no skull veins or wrinkles.

PIXEL CONSTRUCTION: every art pixel is a uniform, hard-edged 10x10 IMAGE-PIXEL square on the guide's grid. Here x/y are zero-based image coordinates from the top left, and all listed ranges are inclusive. No antialiasing, gradients, blur, texture, subpixel marks or extra colours.
Only these drawing colours: skin light #ecc69f, skin base #dfab7d, shadow #a16353, deepest shadow #673333 sparingly; brows neutral grey #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lashes, pupil and outlines #24161f; lips #a04848. Background #FF00FF. No yellow, gold or olive anywhere. No dark cheek patches or hollow-cheek blocks: cheekbone modelling uses only small calm #a16353 clusters. Fine lines beside the mouth must be restrained. Keep front face symmetric about x=288 except its single deliberately raised brow and subtle wry mouth expression; eyes same size, shape, spacing and IDENTICAL internal block layout, not mirrored. Nose and mouth centred on x288.

EXACT LANDMARKS FROM BRIEF8:
BROW BARS front x248-277 and x298-327, side x798-827, y532-541.
EYE SQUARES front x248-277 and x298-327, side x798-827, y552-581.
MOUTH BAR front x268-307, side x828-847, y602-611.
Replace these marks block for block as follows. No olive is left on the face even when a brow is raised: repaint the vacated brow bar with skin.

EXACT BLOCK MAP (each cell is one 10x10 image-pixel square):
For every eye the 3x3 eye square is:
D D D
W D G
G G G
D = #24161f, W = #ffffff, G = #20c040.
The second-row D is the ONLY pupil block. The top row is the lid. Do NOT expand the pupil into the third column: the third cell of the middle row MUST remain green. The entire bottom row MUST be green. The iris is three blocks wide by two blocks high, with only its top-left cell replaced by glint and top-middle cell replaced by pupil. White sclera is outside this square only in the specified outer/noseward column.

FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f;
row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040;
row y572-581: x248-277 = green #20c040;
eye white = x238-247 at y562-581 ONLY.
FRONT RIGHT EYE IDENTICAL, NOT MIRRORED:
row y552-561, x298-327 = dark lid #24161f;
row y562-571: x298-307 = white glint #ffffff, x308-317 = dark pupil #24161f, x318-327 = green #20c040;
row y572-581: x298-327 = green #20c040;
eye white = x328-337 at y562-581 ONLY.
NOTHING white or green anywhere else; no white between the front irises and nose bridge; no extra black pupil blocks. EACH PUPIL IS ONE 10x10 BLOCK, never two blocks wide.

BROWS:
exactly x248-277 and x298-327, exactly THREE blocks long, ONE block thick, never wider or longer.
For fb raise the front LEFT brow by exactly one block: x248-277 y522-531 in neutral grey; its original x248-277 y532-541 bar becomes skin.
Front RIGHT brow stays x298-327 y532-541 in neutral grey.
No grey at any other front-face rows or columns, no fourth brow block, no brow extension or separate dark border that enlarges the brow.

FRONT MOUTH:
closed wry lips #a04848 ON rows y602-611, centred on x288. Use x268-307, the exact four-block original mouth bar. A subtle expression must stay within the permitted x258-317 y602-611 envelope. DO NOT drop the lips to y612-621. The nose sits ABOVE y600, with its lowest blocks ending by y591; the nose never occupies the mouth bar. No teeth, open mouth or extra white. Fine lines beside the mouth stay separate from the lips.

SIDE VIEW facing right:
brow exactly x798-827 y532-541, three blocks long and one block thick, neutral grey, no longer;
eye lid row y552-561 x798-827 = #24161f;
row y562-571: x798-807 white glint #ffffff, x808-817 dark pupil #24161f, x818-827 green #20c040;
row y572-581 x798-827 entirely green #20c040;
eye white column x828-837 at y562-581 ONLY, toward the nose.
Side closed mouth #a04848 exactly on x828-847 y602-611. No mouth one block lower. Side nose ends ABOVE y600 and does not replace the mouth bar.

Final internal check before output: exactly one 10x10 pupil per eye, green remains in the iris top-right cell and entire bottom row; brows exactly three blocks long at the specified rows; lips IN y602-611, nose ABOVE y600; all guide olive and yellow fully covered; same original 1536x1024 framing; same three small heads and precise neck stubs; no dark cheek hollows. Return the single edited sheet.
```


## Attempt 2

Built-in image tool; exactly one call. Attached in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit. Make ONE edited pixel-art sheet, design fb ONLY.

INPUT ROLES, in attachment order:
1. head-guide-key4.png is the EDIT TARGET. Edit this exact 1536x1024 canvas; do not use key3.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D sprite drawing language. Do not copy its people, faces, hair, clothes, bodies, composition or scale.
3. feature-map-key4.png is the PLACEMENT MAP: it shows precisely where every feature block lands. Match every eye block, brow block and mouth row to exactly the same IMAGE PIXELS, except the single explicitly raised front brow below. Do NOT copy the map's yellow head colour: paint the ENTIRE head with skin. Target remains image 1.

Draw fb: the same completely BALD woman of about forty in FRONT, right-facing SIDE, BACK, in the existing positions. High cheekbones, chin clearly narrower than the guide, almond eyes, ONE raised brow, a wry CLOSED mouth, fine lines beside the mouth. No hair, beard, stubble, hat, body, shoulders, clothes, props, text, ground or decorations. Only brows and lashes.

ABSOLUTE PIXEL PLACEMENT — all coordinates inclusive, measured on the full 1536x1024 canvas, origin at top left. One art block is EXACTLY 10x10 image pixels. Features occupy the guide's olive landmarks block for block, not approximately near them. Keep these coordinates unchanged even when shaping the face. The map is a stencil for exact placement, not a loose visual suggestion.

EYE BLOCK MAP, identical orientation in both front eyes (NOT mirrored):
FRONT LEFT EYE:
- Top/lid row y552-561: x248-257, x258-267, x268-277 are all dark lid #24161f.
- Iris top row y562-571: x248-257 WHITE GLINT #ffffff; x258-267 ONE DARK PUPIL #24161f; x268-277 GREEN #20c040.
- Iris bottom row y572-581: x248-257 GREEN, x258-267 GREEN, x268-277 GREEN, all #20c040.
- Outer eye-white column ONLY x238-247, y562-571 and y572-581, #ffffff. No white at y552-561.
FRONT RIGHT EYE:
- Top/lid row y552-561: x298-307, x308-317, x318-327 all dark #24161f.
- Iris top row y562-571: x298-307 WHITE GLINT #ffffff; x308-317 ONE DARK PUPIL #24161f; x318-327 GREEN #20c040.
- Iris bottom row y572-581: x298-307 GREEN, x308-317 GREEN, x318-327 GREEN, all #20c040.
- Outer eye-white column ONLY x328-337 at y562-571 and y572-581, #ffffff. No white at y552-561.
SIDE EYE:
- Top/lid row y552-561: x798-807, x808-817, x818-827 all dark #24161f.
- Iris top row y562-571: x798-807 WHITE GLINT #ffffff; x808-817 ONE DARK PUPIL #24161f; x818-827 GREEN #20c040.
- Iris bottom row y572-581: x798-807 GREEN, x808-817 GREEN, x818-827 GREEN, all #20c040.
- Eye-white column ONLY x828-837 at y562-571 and y572-581, #ffffff, toward the nose.

Each eye square has this exact 3x3 matrix:
D D D
W D G
G G G
D=#24161f, W=#ffffff, G=#20c040.
The pupil is ONLY the single centre 10x10 block of the middle row. NEVER two dark pupil blocks. Green fills the remaining top-iris block and ALL THREE bottom-iris blocks. Glint is INSIDE the eye square's top-left IRIS block, not outside. No extra white or green anywhere in the entire image, no extra pupil blocks. No white between the front irises and nose bridge. Preserve identical front eye sizes, shapes, distances and iris pattern; straight-ahead gaze. Lashes may shape the outside of the eyes without covering or moving any specified block.

BROWS:
The original bars are front x248-277 and x298-327 at y532-541, side x798-827 at y532-541. At most ONE block thick, EXACTLY THREE blocks wide, never four.
For fb raise the FRONT LEFT brow ONLY by EXACTLY one block: draw ONE CONTINUOUS 30x10 grey bar across x248-277 at y522-531. The three adjacent blocks x248-257, x258-267, x268-277 must all be filled and connected in that same row. NO breaks, disconnected pieces, stair steps, tails, extensions, or grey at other rows. Paint the vacated left bar x248-277/y532-541 as skin.
The FRONT RIGHT brow stays ONE continuous bar exactly x298-327/y532-541.
SIDE brow stays ONE continuous bar exactly x798-827/y532-541.
Use neutral greys #3a3a40 and #6e6e78 only for brows. No brow beyond those columns and no brow grey at any other rows. The raised-left-brow exception is the ONLY brow position change from image 3.

MOUTH AND NOSE:
Guide mouth bars: FRONT x268-307/y602-611; SIDE x828-847/y602-611.
Place the wry CLOSED front lips IN y602-611, centred on x288. Prefer x268-307, may be narrower or at most one block wider each side, absolute allowed x258-317. Keep lip shape and wry character inside this row. Side lips exactly on x828-847/y602-611. Lips #a04848 with any dark closed seam inside the SAME rows.
DO NOT put the lips at y612-621 or below. NO open mouth, no teeth, no white mouth pixels.
The nose ends ABOVE y600, NEVER on or over the mouth bar. Fine lines beside the mouth must not become dark cheek patches.

HEAD AND NECK INVARIANTS:
Retain canvas 1536x1024 and flat exact #ff00ff background. Keep all three heads at their existing size and location, FRONT/SIDE/BACK order. Paint the entire bright yellow head including skull top, forehead, face, ears and jaw with skin. No yellow, gold or olive remains anywhere, including original brow marks, eye marks, mouth marks and necks.
Keep skull top, sides and back at the guide silhouette; whole head including dark outline stays inside the yellow shape plus at most one 10px block; ears stay small and no farther out than guide ears. From ears downward, narrow the face toward a clearly narrower chin. No square jaw or bulging jowls. Chin ends ON the yellow/olive jaw boundary (front at y642), never lower. Front geometry symmetric about x288 except the explicitly raised brow and subtle wry mouth; equal ears. Side is a right-facing profile with one eye, one brow, nose, mouth and one ear. Back shows only bald skull, ears, neck, NO face.
Paint every olive neck stub with skin in exactly its original position, width, length and straight bottom edge. Do not widen/lengthen; no shoulders. Clear shadow band directly under jaw and chin, lighter below, dark outline down neck sides but NO dark outline across bottom edge. Neck plain, no dot, dimple, crease or line.
Skull shading calm and simple: base plus one soft-edged-in-blocks highlight area, no gradients, no shiny white spot, veins or skull wrinkles. High cheekbones conveyed by face contour and restrained #a16353 shadow only in small calm shapes. No hollow-cheek blocks or deep dark cheek patches. Age and character come from face shape, brow asymmetry, almond lids, mouth and fine lines.

EXACT PALETTE ONLY:
Skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly.
Brows #3a3a40 and #6e6e78.
Iris #20c040, glints and eye-white #ffffff.
Lashes and outlines #24161f. Lips #a04848.
Background #ff00ff. Nothing else.
Hard-edged uniform 10x10 pixel blocks aligned with the guide grid (block origins x=8 modulo 10, y=2 modulo 10), no blur, antialiasing, gradients, tiny sub-block details or texture noise.

Priority check before completing: one continuous raised LEFT brow at x248-277/y522-531; right brow on x298-327/y532-541; side brow on x798-827/y532-541; every eye exactly DDD/WDG/GGG with ONE dark pupil, glint INSIDE eye square and GREEN at the right of that same iris row; mouths IN y602-611. Preserve these exact feature pixels from the placement map while painting the skin and character around them. Return only the finished sheet.
```


## Attempt 3

Built-in image tool; exactly one call. Attachments in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map), `out/rejected/fb-attempt2.png` (prior front-eye/identity reference). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit. Attempt 3: edit ONE sheet for bald face design fb ONLY.

INPUT IMAGES, in order:
1. head-guide-key4.png is the EDIT TARGET, exact 1536x1024 canvas. Do not edit key3.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D sprite style. Do not copy its characters, faces, hair, clothes, bodies or composition.
3. feature-map-key4.png is the exact PLACEMENT MAP. Every eye block, brow block and mouth row must land on EXACTLY the same pixels as in this map, except the specified raised left brow. It is a pixel stencil, not a loose suggestion. Do not copy its yellow colour: paint the whole head with skin.
4. out/rejected/fb-attempt2.png is the previous rejected attempt, provided to PRESERVE ITS CORRECT FRONT EYE BLOCK PATTERN and fb identity. It is NOT the edit target. Correct its mouth, brow and side-eye mistakes as specified below.

Draw the same completely BALD woman of about forty in the three existing FRONT, right-facing SIDE and BACK views. High cheekbones, chin clearly narrower than the guide, one raised brow, almond eyes, wry CLOSED mouth, fine lines beside the mouth. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, text or decorations. Only brows and lashes.

CRITICAL CORRECTIONS:
MOUTH MUST BE ONE BLOCK HIGHER THAN YOU WOULD NATURALLY DRAW IT. OVERLAP/COVER THE OLIVE MOUTH BAR ITSELF with lips, top edge y602, bottom edge y611. Front x268-307; side x828-847. The placement map's red blocks are the lips' exact positions. Do NOT reproduce attempt 2's low mouth at y612-621. Directly below the lips, y612-621, is PLAIN CHIN SKIN, no lips or mouth seam. Nose ends above y600, not on the mouth bar.
Raised FRONT LEFT brow is ONLY x248-277 y522-531, ONE 30x10 bar. Do not extend left to x238; no stray grey at x228,y532. Front RIGHT brow ONLY x298-327 y532-541: do not extend to x337. Side brow ONLY x798-827 y532-541. Three blocks long, one block high, never longer.
SIDE EYE WHITE goes ONLY in x828-837 y562-581, TOWARD THE NOSE (right side). No white or pink eye-white on the back/left side. Keep the correct front eye block arrangement from attempt 2, using exact coordinates below.

All coordinates below are inclusive, zero-based full-canvas IMAGE pixels, not art pixels. Each art block = exactly 10x10 image pixels; block origins x=8 modulo 10, y=2 modulo 10. NO resizing, repositioning or approximation.

EXACT ORIGINAL OLIVE LANDMARKS FROM BRIEF8:
BROW BARS front x248-277 and x298-327, side x798-827, rows y532-541.
EYE SQUARES front x248-277 and x298-327, side x798-827, rows y552-581.
MOUTH BAR front x268-307, side x828-847, rows y602-611.
Paint every olive landmark over. Paint the vacated raised-brow bar with skin.

EXACT BLOCK MAP:
FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f (three adjacent 10x10 blocks).
row y562-571: x248-257 = white glint #ffffff; x258-267 = dark pupil #24161f; x268-277 = green #20c040.
row y572-581: x248-277 = green #20c040 (all three blocks).
eye white = x238-247 at y562-581 ONLY (two blocks vertically). No white in this column at y552-561.

FRONT RIGHT EYE IDENTICAL, NOT MIRRORED:
row y552-561, x298-327 = dark lid #24161f.
row y562-571: x298-307 = white glint #ffffff; x308-317 = dark pupil #24161f; x318-327 = green #20c040.
row y572-581: x298-327 = green #20c040.
eye white = x328-337 at y562-581 ONLY. No white in this column at y552-561.

SIDE EYE:
row y552-561, x798-827 = dark lid #24161f.
row y562-571: x798-807 = white glint #ffffff; x808-817 = dark pupil #24161f; x818-827 = green #20c040.
row y572-581: x798-827 = green #20c040.
eye white = x828-837 at y562-581 ONLY, toward the nose. x788-797 is SKIN, never white or pink eye-white.

Each 3x3 eye square is exactly:
D D D
W D G
G G G
D=#24161f, W=#ffffff, G=#20c040.
The pupil is ONE 10x10 block, the MIDDLE block in the iris's top row, never two blocks wide. Green fills the remaining top-iris block and the WHOLE bottom iris row. The white glint replaces the top-left iris block. No extra black pupil blocks. NOTHING white or green anywhere else. No white between front irises and nose bridge. Same straight-ahead eye size, spacing and internal arrangement in both front eyes.

BROWS:
Front LEFT raised brow exactly x248-277 y522-531; original x248-277 y532-541 becomes skin.
Front RIGHT brow exactly x298-327 y532-541.
SIDE brow exactly x798-827 y532-541.
Neutral grey #3a3a40 and #6e6e78. Exactly THREE adjacent blocks wide, ONE block tall. No grey in any other rows or columns, no tails, fourth blocks or stray blocks. You may shape brows inside those exact rectangles only.

MOUTH:
FRONT closed lips #a04848 exactly x268-307 y602-611, centred on x288. BRIEF8 permits x258-317, but for this attempt use the four-block x268-307 bar itself.
SIDE closed lips #a04848 exactly x828-847 y602-611.
Both lips' top edge is y602, bottom edge y611. Draw the mouth ONE BLOCK HIGHER than the mouth of attempt 2, directly OVER the olive bar. Any closed seam remains inside this same row. Plain chin skin directly beneath, y612-621. A wry expression must stay within the mouth row, not extend downward. No teeth, no open mouth. Nose ends ABOVE y600, preferably by y591; never occupies the lip row. Fine mouth-adjacent lines stay restrained and separate.
You may shape the lids, brows and mouth for the character INSIDE their assigned rows, and add lashes, nose, fine lines and shading around the fixed map. Never cover, displace or recolour the specified eye blocks. Exact landmark placement takes priority over natural-looking feature spacing.

HEAD/NECK INVARIANTS:
Retain 1536x1024 canvas, flat exact #ff00ff background, same three small heads at the original size, position, order. Do not crop, zoom or recenter.
Paint all bright yellow head pixels with skin: whole bald skull up to its very top, forehead, face, ears, jaw. Paint every olive mark and neck stub; no yellow, gold or olive anywhere.
Skull top/sides/back follow the guide exactly, enclosed with dark outline. Entire head including outline stays inside guide yellow shape plus at most one 10px block; ears reach no farther than guide ears. From ears down narrow toward a clearly narrower chin, never widen jaw or make bulging cheeks/jowls. Chin ends ON the yellow/olive jaw boundary, front last head row y632-641, jaw line y642, never below.
Front face symmetric about x288 except the specifically raised brow and subtle wry mouth; equal ears, eyes equal size and shape, nose/mouth centred. Back is bald skull, two ears, neck only, no face.
Each neck occupies precisely the original olive stub: same position, width, length, straight bottom edge. Shadow band directly under jaw, lighter lower down, dark outline down sides, NO outline across bottom. Plain neck, no dot, dimple, crease or line.
Skull shading calm, base plus one simple highlight cluster, no shiny white patch, no veins or skull wrinkles.
Age and character from contour, high cheekbones, brows, lids, fine lines and mouth. No hollow-cheek blocks or dark cheek patches; cheek modelling uses only #a16353 in small calm shapes.

PALETTE AND PIXEL STYLE:
Skin ONLY #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deepest shadow sparingly.
Brows ONLY neutral #3a3a40 and #6e6e78.
Iris #20c040. Glints and eye-white #ffffff. Lashes, pupils, outlines #24161f. Lips #a04848. Background #ff00ff. Nothing else.
Uniform hard-edged 10x10 image-pixel blocks on the guide grid throughout. No antialiasing, blur, gradients, texture noise, sub-block details or intermediate colours.
Final check: preserve correct front eyes, ONE pupil block per eye, all required green remains; side eye-white on NOSEWARD right; brows exactly three blocks with no extensions; lips COVER y602-611 mouth bar and y612-621 directly below is plain chin skin; all placeholder colours painted over. Return only the one edited sheet.
```


## Attempt 4

Built-in image tool; edit target: head-guide-key4.png; style-only reference: style-ref-r26.png; placement map: feature-map-key4.png. No earlier attempt attached.

```text
Use case: precise-object-edit. Make ONLY bald face design fb, attempt 4, as a pixel-art game head sheet.

INPUT ROLES:
Image 1 head-guide-key4.png is the EDIT TARGET. Edit this exact 1536x1024 canvas, preserving the three heads' positions, scale, skull silhouettes and neck-stub footprints. Do not edit key3.
Image 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four skin tones, dark outline, Octopath Traveler HD-2D sprite feel. Do not copy its characters, faces, hair, clothes, proportions or layout.
Image 3 feature-map-key4.png is the PLACEMENT MAP: it shows precisely where the eye blocks, brow bars and mouth blocks belong. Every eye block, brow block and mouth row must land on EXACTLY THE SAME IMAGE PIXELS as this placement map, except the specified left brow raised exactly one block. You may shape brows/lids/mouth for the character inside their specified rows, and add lashes, nose, lines and shading around them, without displacing or enlarging the fixed blocks. DO NOT COPY THE MAP'S YELLOW OR OLIVE COLOUR. The edit target remains image 1; paint the ENTIRE head with skin. No earlier attempts are inputs; draw fresh from this guide and map.

CHARACTER fb ONLY: woman about forty, completely bald, high cheekbones, chin clearly narrower than the guide, one raised brow, almond eyes, wry CLOSED mouth and fine lines beside the mouth. The same woman in FRONT, SIDE facing right, BACK, in that exact left-to-right order. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, labels or text. Only brows and lashes are hair-like. Back is bald skull, two ears and neck, no face. Express character through tapering face shape, raised brow, lids, small lines beside the mouth and restrained wry lips. Cheek modelling only #a16353 in small calm shapes: no hollow-cheek blocks, dark cheek patches or deep-shadow cheek hollows.

CRITICAL FIXED PIXEL GEOMETRY:
Coordinates are zero-based, inclusive, in the original 1536x1024 image. One art block is EXACTLY 10x10 image pixels, on the guide grid x=...238,248,258... and y=...522,532,542.... Preserve it everywhere: no blur, antialiasing, gradients, sub-block texture or variable pixel sizes.
The guide's dark olive #967800 LANDMARKS are brow bars front x248-277 and x298-327, side x798-827 at y532-541; eye squares front x248-277 and x298-327, side x798-827 at y552-581; mouth bar front x268-307 and side x828-847 at y602-611. These are exact replacement sites, not areas to place features underneath. Paint over ALL olive landmarks with the required features/skin. No olive remains on the face.

EXACT EYE BLOCK MAP — copy the placement map pixel for pixel:
FRONT LEFT EYE:
y552-561: x248-257 DARK #24161f, x258-267 DARK #24161f, x268-277 DARK #24161f (the lid).
y562-571: x248-257 WHITE GLINT #ffffff; x258-267 ONE DARK PUPIL #24161f; x268-277 GREEN #20c040.
y572-581: x248-257 GREEN #20c040; x258-267 GREEN #20c040; x268-277 GREEN #20c040.
Outer eye-white column ONLY x238-247, y562-581.
FRONT RIGHT EYE — IDENTICAL glint/pupil pattern, NOT mirrored:
y552-561: x298-307 DARK #24161f, x308-317 DARK #24161f, x318-327 DARK #24161f.
y562-571: x298-307 WHITE GLINT #ffffff; x308-317 ONE DARK PUPIL #24161f; x318-327 GREEN #20c040.
y572-581: x298-307 GREEN #20c040; x308-317 GREEN #20c040; x318-327 GREEN #20c040.
Outer eye-white column ONLY x328-337, y562-581.
SIDE EYE:
y552-561: x798-807 DARK #24161f, x808-817 DARK #24161f, x818-827 DARK #24161f.
y562-571: x798-807 WHITE GLINT #ffffff; x808-817 ONE DARK PUPIL #24161f; x818-827 GREEN #20c040.
y572-581: x798-807 GREEN #20c040; x808-817 GREEN #20c040; x818-827 GREEN #20c040.
Eye-white column ONLY x828-837, y562-581, toward the nose.

Each iris is THREE blocks wide and TWO blocks tall below the lid. In its top row, the white glint replaces the left green block, the ONE 10x10 dark pupil replaces the middle green block, and the RIGHT block MUST REMAIN GREEN. The whole bottom row MUST be green. The pupil is ONE block, never two blocks wide or two blocks tall. No extra black pupil blocks. No white or green anywhere else; no eye white on the front inner/nose side. Both front eyes have identical size, shape, spacing and straight-ahead gaze. Lashes may refine the almond expression around the fixed eye map but may not overwrite its white, green or pupil blocks.

BROWS — THREE blocks long, ONE block thick:
Front LEFT raised brow exactly x248-277 at y522-531, only these three 10x10 blocks; paint its original olive bar at y532-541 skin.
Front RIGHT brow exactly x298-327 at y532-541, only these three 10x10 blocks.
Side brow exactly x798-827 at y532-541, only these three blocks.
Use neutral greys #3a3a40 and #6e6e78 only for brows. No wider/longer brow, no fourth block, no brow at x238 or x337, no grey in other rows. The raised brow lifts precisely ONE block; never further.

MOUTH — PUT IT ONE BLOCK HIGHER THAN YOU WOULD NATURALLY, OVERLAPPING AND COVERING THE OLIVE MOUTH BAR ITSELF:
The lips' TOP EDGE IS y602. CLOSED lips must occupy y602-611, NOT y612-621. Front lips #a04848 cover x268-307 y602-611, precisely the placement map's red blocks, centred on x288. They may shape a wry expression within that row; maximum permitted horizontal extent is x258-317. Side lips #a04848 occupy x828-847 y602-611, precisely the map's red blocks. No lip blocks at y612-621 for this CLOSED mouth. Only an open mouth could reach that lower row, and fb's mouth is closed. Nose ends ABOVE y600, never on the mouth bar. Do not mistake the mouth bar for a nose shadow or draw a mouth beneath it. The row below the mouth is skin/chin, not lips.

HEAD / NECK / COMPOSITION:
Keep canvas 1536x1024 with perfectly flat #FF00FF background and the heads exactly where the guide places them. Paint the entire yellow head including crown, forehead, face, ears and jaw with skin; keep crown, sides and rear skull the same shape. Whole head including outline remains within guide yellow shape plus at most one block; ears stay small and no farther out than guide ears. From ears downward narrow toward a clearly narrower chin, not a square jaw or bulging jowls. Front face outline, ears, nose and mouth centred and symmetric about x=288, apart from the requested raised brow and subtle wry mouth; eye block pattern identical as above.
The yellow/olive boundary is the JAW LINE: front chin ends at the jaw line y642 boundary (last head row y632-641), never below it. Follow the actual jaw boundary of each guide view. Close the head with dark outline #24161f.
Paint the olive neck stubs completely in the same skin tones at their EXACT existing positions, widths, lengths and straight bottom edges. Clear shadow band directly under jaw/chin, lighter below, dark outlines down sides, NO outline across bottom. Neck plain: no dot, dimple, crease or decorative line. Do not widen or lengthen necks.
Skull shading calm and simple: base tone and one soft-shaped flat highlight cluster, no shiny white spot, skull veins or skull wrinkles.
Allowed exact palette only: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye whites/glints #ffffff only in specified eye blocks; outlines/lashes/lids/pupils #24161f; lips #a04848; background #ff00ff. No yellow, gold or olive anywhere.

Before finishing check all three eyes against the explicit block map: each has WHITE / ONE DARK / GREEN top iris row and GREEN / GREEN / GREEN bottom row; brows exactly three blocks; front left brow y522-531; other brows y532-541; lips y602-611 covering the mouth bar, NEVER one block lower. Return just this one raw edited sheet.
```
