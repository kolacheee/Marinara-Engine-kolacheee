# Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

```text
Use case: precise-object-edit. Make exactly one edited sprite sheet for design fe only.
INPUT 1, head-guide-key4.png, is the EDIT TARGET: paint directly over its three yellow heads and olive neck stubs, retaining their exact positions, scale, silhouettes, grid and 1536x1024 canvas. INPUT 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four-tone materials and dark outlines, never its characters, faces, hair, clothes, bodies or layout. The guide geometry and the rules below override the style reference.

SUBJECT: the same completely bald man about forty-five in FRONT, right-facing SIDE, BACK order. Long lean face tapering from ears to a narrow chin, tired hooded eyes with small bags underneath, low neutral-grey brows, straight thin closed mouth. Character and age come from face taper, low brows, lids, small under-eye lines and mouth, never dark cheek patches or hollow-cheek blocks. No hair, beard, stubble, hat, body, shoulders, clothing, props, ground, labels or text. Back view has only bald skull, two small ears and neck, no facial features.

EXACT LANDMARK EDITING: coordinates are inclusive image pixels measured from the top-left on the unchanged 1536x1024 target. One art block is exactly 10x10 image pixels. The dark olive #967800 marks are placement instructions to paint over, NOT features to keep.
BROW BARS: front left x=248-277 and front right x=298-327, y=532-541; side x=798-827, y=532-541. Put fe's low level brows exactly in those columns and rows, at most one block (10 pixels) thick, with no raised brow and no brow outside these rows.
EYE SQUARES: front left x=248-277 and front right x=298-327, y=552-581; side x=798-827, y=552-581. Fill these squares precisely. The entire top row y=552-561 is upper lid/lash line #24161f. Under it the iris occupies the whole square width, 3 blocks wide by 2 blocks tall: front x=248-277 and x=298-327, y=562-581; side x=798-827, y=562-581, pure green #20c040. Within each iris top row put exactly one dark central pupil block: front x=258-267 and x=308-317, y=562-571; side x=808-817, y=562-571. Put exactly one white #ffffff glint block in each iris's top-left corner: front x=248-257 and x=298-307, y=562-571; side x=798-807, y=562-571. Same pupil/glint pattern in both front eyes. Iris bottom row y=572-581 is green across all three blocks. Eye white is only ONE block column on the OUTER side of each front iris: x=238-247 on the left eye, x=328-337 on the right eye, alongside the iris; NO white between either iris and nose bridge. In the side eye, the single white column is toward the nose, x=828-837. These BRIEF8 eye instructions override the earlier three-block total eye-width limit; keep the prescribed 3x2 irises intact even though the man has hooded eyes.
MOUTH BAR: front x=268-307, y=602-611; side x=828-847, y=602-611. Straight thin closed mouth centered on those bars, lip colour #a04848 with dark definition as needed; use the bar width, never move it up or down. No smile or open mouth. Paint over ALL olive landmark pixels with the specified features or skin: no olive left on face or neck.

GEOMETRY: preserve the entire yellow skull's top, sides and back. Front symmetric about x=288: same ears, eye geometry, brows, nose and mouth centered, straight-ahead gaze; identical top-left glints as prescribed. Whole head including dark outline stays in the yellow guide silhouette plus at most ONE 10-pixel block; ears reach no farther than the guide's ears. Jaw and chin may narrow, never widen; from ears down taper toward fe's narrow chin. Chin ends ON the original yellow-to-olive jaw boundary, front/back boundary y=642 (head ends at y=641), preserving the original side-profile jaw boundary. Do not lengthen the face below the guide's jaw to suggest a long face. Close the head with outline #24161f. Keep all three heads in their exact original locations.
Paint the neck stubs in the same skin tones, preserving exact original masks, width, length and straight bottoms: front x=248-327 at its full-width lower portion, bottom y=721; side x=718-807 at its full-width lower portion, bottom y=731; back x=1208-1287 at its full-width lower portion, bottom y=721. Clear shadow band immediately under jaw, lighter lower down, dark side outlines, NO outline across bottom. Plain neck without dots, dimples, creases or lines.

PIXEL STYLE AND PALETTE: opaque flat #ff00ff background unchanged. Uniform 10x10 hard-edged pixel blocks aligned with guide grid (block edges x=8 modulo 10, y=2 modulo 10). No blur, anti-aliasing, gradients, texture, tiny subpixels or uneven pixel sizes. Skin ONLY #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow used sparingly. Calm simple skull shading with one light area, no shiny white patch, veins or skull wrinkles. Cheek modelling only #a16353 in small calm shapes; NO dark cheek hollows or blocks. Brows ONLY neutral greys #3a3a40 and #6e6e78. Iris #20c040; eye whites/glints #ffffff; lashes, pupil and outlines #24161f; lips #a04848. No yellow, gold or olive anywhere. Do not copy the reference palette.
Return the single edited image at its original 1536x1024 dimensions, with no resizing, extra panels or rearrangement.
```


# Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit. EDIT INPUT 1 head-guide-key4.png, not any other guide, into one bald face sheet for fe ONLY. INPUT 2 style-ref-r26.png is STYLE-ONLY: use its chunky pixel clusters, four-tone materials and dark outline, never copy its characters, faces, hair, bodies, clothes or composition. Preserve input 1's 1536x1024 canvas, flat #ff00ff background, head positions, scale, grid and view order exactly.

MOST IMPORTANT: replace the dark olive landmark marks with the actual features AT THEIR EXACT PIXEL COORDINATES, block for block. Each block is precisely 10x10 image pixels. Coordinates below are inclusive, origin top-left. Do not shift, resize or reinterpret this map to suit facial anatomy. A lid, pupil, glint, brow or mouth must occupy the specified blocks. The mouth mark is a MOUTH, never a nose shadow. The front nose ends ABOVE y600. The mouth is at y602-611, NOT y622 or anywhere below it. The side mouth likewise stays on its bar.

EXACT BLOCK MAP (highest priority):
FRONT LEFT EYE:
row y552-561: x248-257 = dark lid #24161f; x258-267 = dark lid #24161f; x268-277 = dark lid #24161f.
row y562-571: x248-257 = white glint #ffffff; x258-267 = dark pupil #24161f; x268-277 = green #20c040.
row y572-581: x248-257 = green #20c040; x258-267 = green #20c040; x268-277 = green #20c040.
eye white = x238-247 at y562-581 ONLY (two blocks: y562-571 and y572-581).

FRONT RIGHT EYE identical, NOT MIRRORED:
row y552-561: x298-307 = dark lid #24161f; x308-317 = dark lid #24161f; x318-327 = dark lid #24161f.
row y562-571: x298-307 = white glint #ffffff; x308-317 = dark pupil #24161f; x318-327 = green #20c040.
row y572-581: x298-307 = green #20c040; x308-317 = green #20c040; x318-327 = green #20c040.
eye white = x328-337 at y562-581 ONLY (two blocks: y562-571 and y572-581).

NOTHING white or green anywhere else. No white between either front iris and the nose bridge. No extra black pupil blocks: each pupil is ONE 10x10 block, in the center of the iris top row. Do not mirror the glint/pupil pattern. Each iris square beneath the lid is three blocks wide and two tall, with only the specified top-left glint and top-middle pupil replacing green.

BROWS:
front left EXACTLY x248-277 y532-541, three 10x10 blocks;
front right EXACTLY x298-327 y532-541, three 10x10 blocks;
side EXACTLY x798-827 y532-541, three 10x10 blocks.
Use neutral grey #3a3a40 for these flat low brows, no other grey anywhere. Not wider, not longer, at most one block thick, no grey on any other rows. A raised brow is permitted in general only at y522-531, but fe has LOW brows: keep all three on y532-541. Do not extend the brows over the eye-white columns.

FRONT MOUTH: straight thin CLOSED lip bar #a04848 at x268-307 y602-611 (four 10x10 blocks), centered on x288. BRIEF8 permits x258-317 maximum, but use x268-307. It sits on and replaces the olive mouth mark, never below it. Keep nose shaping ABOVE y600; do not put nose shadow on y602-611.
SIDE VIEW:
brow x798-827 y532-541 as above;
eye lid row y552-561: x798-827 = dark #24161f (three blocks);
row y562-571: x798-807 = white glint #ffffff; x808-817 = dark pupil #24161f; x818-827 = green #20c040;
row y572-581: x798-827 = green #20c040 (three blocks);
eye white column x828-837 at y562-581 ONLY, toward the nose (two blocks);
mouth EXACTLY x828-847 y602-611 = straight thin closed lip #a04848 (two blocks). No mouth below the bar.

Design fe: the same completely BALD man of about forty-five, long lean face narrowing from ears to a narrow chin, tired hooded eyes with small calm bags beneath, low brows, straight thin mouth. Express age through taper, low brows, lids and subtle under-eye lines while keeping the eye block map intact. No hollow-cheek blocks or dark cheek patches. Cheek modelling only #a16353, small calm shapes. No hair, beard, stubble or hat. No other designs.

Paint over the entire bright yellow head: skull to its very top, forehead, face, ears and jaw. Paint over EVERY olive mark and the olive neck stub; no yellow, gold or olive remains. Preserve skull shape, top, sides and back exactly. The whole head INCLUDING outline stays inside the guide's yellow shape plus at most ONE 10-pixel block; small ears reach no farther than the guide's ears. Jaw and chin may narrow, never widen; face narrows from ears to chin, no square jaw, bulging cheeks or jowls. Chin ends ON the original yellow-to-olive jaw line, never below: front/back head ends at y641, neck starts y642; preserve the side guide's stepped jaw boundary. Do not lengthen the face beneath that line to suggest leanness.
Front view symmetric about x288 in shape, ears, brow placement and eye dimensions; nose and mouth centered. Both eyes straight ahead with identical, not mirrored, glint/pupil patterns as explicitly mapped.
Side view faces RIGHT with one eye, one brow, nose, mouth and ear. Back view is the bald back of the same skull, two ears and neck, NO face.
Close the head with dark #24161f outline. No body, shoulders, clothes, props, ground, text, labels or extra panels.

Paint neck stubs in the same skin tones, preserving original position, width, length and straight bottoms EXACTLY. Front full-width lower neck x248-327, bottom y721; side x718-807, bottom y731; back x1208-1287, bottom y721. Clear shadow band directly under jaw and chin, lighter lower neck, dark outline down both sides, NO outline across bottom. Plain neck: no dots, dimples, creases or lines.

Pixel art: every art pixel is a flat, uniform 10x10 image-pixel block, aligned to guide grid x=8 modulo 10, y=2 modulo 10. Hard edges only. No blur, anti-aliasing, gradients, interpolation, texture or subpixel detail. Keep the background unchanged and uniformly #ff00ff.
Exact palette only: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 (allowed alternate #6e6e78, but use flat #3a3a40 in this sheet); iris #20c040; eye whites and glints #ffffff only in the mapped blocks; lids, pupils, lashes and outlines #24161f; lips #a04848. Calm simple skull shading with one light area, no white shine, skull wrinkles or veins.
Return ONE edited 1536x1024 image. Before completing, check every mapped block: correct one-block pupil, top-left white glint, green bottom row, exact three-block brows, mouths on y602-611, no nose shadow substituted for the mouth. The coordinate map and guide geometry override stylistic suggestions.
```


# Attempt 3

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit. Make ONE edited sheet for bald face design fe ONLY.
INPUT 1 head-guide-key4.png is the EDIT TARGET. Paint directly over this exact guide, preserving its 1536x1024 canvas, magenta background, three head positions, scale, silhouettes and grid.
INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four skin tones, dark outline, HD-2D sprite drawing. Do not copy its characters, faces, hair, bodies, clothes, palette or composition.

CRITICAL CORRECTION: DO NOT LOWER THE EYES. The TOP row of each olive eye square, y552-561, IS THE DARK LID. The iris is y562-581, NOT y572-591. Brows are ONE block thick at y532-541, NOT two blocks thick. Do not extend or widen brows. Mouth is y602-611, NOT lower. These coordinates are absolute inclusive image pixels measured from the top-left of the unchanged 1536x1024 image. Each block is exactly 10x10 image pixels. Paint the features ON the olive marks, block for block, without shifting them to suit anatomy.

EXACT VERTICAL STACK over each three-block eye width:
y532-541: BBB = one row of brow #3a3a40.
y542-551: SSS = skin shadow #a16353 ABOVE the eye, for the hood.
y552-561: DDD = dark upper lid #24161f, the TOP ROW OF THE OLIVE EYE SQUARE.
y562-571: WDG = white glint #ffffff, one dark pupil #24161f, green #20c040.
y572-581: GGG = green #20c040 across all three blocks.
y582-591: SSS = skin shadow #a16353 BELOW the eye, for the bag.
Tired hooded eyes are expressed ONLY through this heavy lid plus the shadow row above it and bag row below it. Never move the eye down, never thicken the brow. The eye square itself is exactly DDD / WDG / GGG.

EXACT BLOCK MAP, highest priority:
FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f, all three blocks.
row y562-571: x248-257 = white glint #ffffff; x258-267 = dark pupil #24161f; x268-277 = green #20c040.
row y572-581: x248-277 = green #20c040, all three blocks.
eye white = x238-247 at y562-581 ONLY, two blocks. No white at y552-561 or y582-591.
hood shadow x248-277 y542-551 = #a16353.
bag shadow x248-277 y582-591 = #a16353.

FRONT RIGHT EYE identical, NOT MIRRORED:
row y552-561, x298-327 = dark lid #24161f, all three blocks.
row y562-571: x298-307 = white glint #ffffff; x308-317 = dark pupil #24161f; x318-327 = green #20c040.
row y572-581: x298-327 = green #20c040, all three blocks.
eye white = x328-337 at y562-581 ONLY, two blocks. No white at y552-561 or y582-591.
hood shadow x298-327 y542-551 = #a16353.
bag shadow x298-327 y582-591 = #a16353.

BROWS EXACTLY:
front left x248-277 y532-541;
front right x298-327 y532-541;
side x798-827 y532-541.
Each brow is exactly THREE blocks wide and ONE block tall in #3a3a40. No grey in other columns or rows. In general only a raised brow may sit at y522-531 instead, but fe has LOW brows, so use y532-541 for all three. No brow over the eye-white column, no extension beyond these bars, no grey at y542-551: that row is SKIN SHADOW #a16353.

FRONT MOUTH: straight thin CLOSED line #a04848 on x258-317 y602-611, six blocks wide and ONE block tall, centered on x288. This replaces the original olive mouth bar x268-307 y602-611 and extends just one block on each side as permitted. No mouth below y611. The NOSE sits ABOVE y600, ending at y599 at the latest, and NEVER occupies the mouth bar. No nose shadow at y602-611.

SIDE VIEW:
brow x798-827 y532-541 = #3a3a40, three blocks wide, one tall.
hood shadow x798-827 y542-551 = #a16353.
eye lid row y552-561 x798-827 = dark #24161f.
row y562-571: x798-807 = white glint #ffffff; x808-817 = dark pupil #24161f; x818-827 = green #20c040.
row y572-581: x798-827 = green #20c040.
eye white column x828-837 at y562-581 ONLY, toward the nose. No eye white at x788-797.
bag shadow x798-827 y582-591 = #a16353.
mouth x828-847 y602-611 = straight thin closed #a04848 line, two blocks wide and one tall. Nose above y600, never on this mouth bar.

NOTHING white or green anywhere else on the entire sheet. No white between front irises and nose bridge. No extra black pupil blocks: each pupil is exactly ONE 10x10 block in the iris top-middle. Three identical eye patterns DDD / WDG / GGG, never mirrored. The iris occupies the full 3-block width and 2-block height beneath the lid, with only the specified top-left glint and top-middle pupil replacing green.

DESIGN fe: same completely BALD man of about forty-five in FRONT, right-facing SIDE, BACK order. Long lean face with a narrow chin, tired hooded eyes and small under-eye bags, low neutral-grey brows, straight thin mouth. No hair, beard, stubble or hat. Age and character from taper, brows, lids, bags and mouth; NO hollow-cheek blocks or dark cheek patches. Cheek modelling only #a16353 in small calm shapes. No other designs.

Paint over the entire bright yellow head with skin: whole skull to its very top, forehead, face, ears and jaw. Paint over EVERY olive landmark and the olive neck stub; no yellow, gold or olive remains. Preserve skull top, sides and back exactly. Whole head INCLUDING dark outline stays in the yellow guide silhouette plus at most ONE 10-pixel block. Small ears reach no farther than the guide's ears. From ears down, the face narrows toward the chin: no square jaw, bulging cheeks or jowls. Jaw and chin may narrow, never widen. Chin sits ON the original yellow-to-olive jaw line, never below; front/back head ends at y641, neck starts y642; preserve the side guide's stepped jaw boundary. Do not lengthen the head to suggest a long face.
Front shape and feature placement symmetric about x288: same ears, eye dimensions, brow positions, nose and mouth centered. Both eyes straight ahead; keep the explicitly identical, NOT mirrored, glint/pupil pattern.
Side profile faces RIGHT with one eye, one brow, nose, mouth and one ear. Back view is the bald back of the same skull, two ears and neck, NO face.
Close the whole head with dark #24161f outline. No body, shoulders, clothes, props, ground, text, labels or extra panels.

Paint neck stubs in the same skin tones, preserving exact original masks, positions, widths, lengths and straight bottoms. Front full-width lower neck x248-327, bottom y721; side x718-807, bottom y731; back x1208-1287, bottom y721. Clear shadow band immediately under jaw and chin, lighter lower neck, dark outline down both sides, NO outline across bottom. Plain neck: no dots, dimples, creases or lines.

Pixel art: every art pixel is a uniform flat 10x10 image-pixel block, aligned to guide grid x=8 modulo 10, y=2 modulo 10. Hard edges only. No blur, anti-aliasing, gradients, interpolation, texture or subpixel detail. Background unchanged, opaque flat #ff00ff.
Exact palette ONLY: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow used sparingly; brows #3a3a40 (allowed alternate #6e6e78, but use flat #3a3a40 here); iris #20c040; eye whites and glints #ffffff only in the mapped blocks; lids, pupils, lashes and outlines #24161f; lips #a04848. Calm simple skull shading: base with one soft-edged-in-blocks highlight area, no shiny white patch, veins or skull wrinkles.
Return ONE edited image at 1536x1024. Final coordinate check: BROWS ONLY y532-541, HOOD SHADOW y542-551, LIDS y552-561, IRIS y562-581, BAG SHADOW y582-591, MOUTH y602-611. The explicit coordinate map and guide geometry override style and anatomy.
```


# Attempt 4

Built-in image tool. Edit target: `head-guide-key4.png`. First reference: `style-ref-r26.png` (style only). Second reference: `out/rejected/fe-attempt3.png` (exact appearance to preserve except mouths). `transparent_background: false`. Exactly one image-tool attempt in this run.

```text
Use case: precise-object-edit. Make ONE image for bald face design fe ONLY, attempt 4.

INPUT ROLES:
Image 1: head-guide-key4.png is the EDIT TARGET, NOT head-guide-key3.png. Paint over this guide at its unchanged 1536x1024 size.
Image 2: style-ref-r26.png is the FIRST REFERENCE, STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, HD-2D sprite style. Do not copy its characters or faces.
Image 3: out/rejected/fe-attempt3.png is attached as the SECOND REFERENCE and is the EXACT APPEARANCE TO COPY. Copy attempt 3 EXACTLY: same eyes, brows, hooded-lid shadow, bags, face shape, skull shading, ears, outline, neck, side view and back view, at the same positions and scale. Do not redesign or improve anything else.

THE ONE REQUESTED CHANGE FROM ATTEMPT 3 IS THE MOUTH POSITION:
The front mouth in attempt 3 is one block too LOW at y612-621. Move the thin straight closed mouth UP exactly one 10-pixel block so that it occupies x268-307, y602-611, centered on x288. Four blocks wide, one block tall. Fill its old location x268-307, y612-621 with plain surrounding skin. No lip, line, mouth shadow or second mouth on y612-621.
The side mouth must occupy x828-847, y602-611, two blocks wide and one block tall. Remove the old low side mouth and restore plain skin beneath it at y612-621. Preserve the side profile outline and all other side-view details exactly. The back view is completely unchanged.
This is a minimal mouth correction, not a new character drawing. The mouth must sit ON the key4 olive mouth bar, not one row below it. Use straight thin closed lips #a04848, no smile and no open mouth. Do not put a nose shadow in place of the mouth.

EXACT KEY4 LANDMARKS FROM BRIEF8 (inclusive image-pixel coordinates, origin top left):
BROW BARS: front x248-277 and x298-327, side x798-827, all y532-541. Low brows sit exactly on these bars, same columns and rows, at most one 10-pixel block thick. General raised-brow allowance is only one block above the bar, but fe has low brows: no raised brow, no brow outside y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, all y552-581. The top row y552-561 is the upper lid/lash line #24161f. Below, the iris fills the whole square width, 3 blocks wide and 2 blocks tall at y562-581, pure green #20c040, except one dark central pupil block and one white top-left glint block in its top row.
Front left iris top row y562-571: x248-257 white #ffffff glint, x258-267 dark #24161f pupil, x268-277 green #20c040. Bottom row y572-581: x248-277 all green.
Front right iris top row y562-571: x298-307 white glint, x308-317 dark pupil, x318-327 green. Bottom row y572-581: x298-327 all green.
Side iris top row y562-571: x798-807 white glint, x808-817 dark pupil, x818-827 green. Bottom row y572-581: x798-827 all green.
Keep the identical top-left glint and central pupil pattern in both front eyes, not mirrored. Eye white only ONE block column on the OUTER side of each front iris: x238-247 and x328-337 at y562-581. No white between front iris and nose bridge. Side white column toward nose at x828-837, y562-581.
Keep attempt 3's hood shadow ABOVE the lids at y542-551 and bags BELOW at y582-591, over the corresponding eye columns, using skin shadow #a16353. Do not lower the eyes or thicken the brows.
MOUTH BARS: front x268-307 and side x828-847, both y602-611. Mouth centered on the bar. BRIEF8 generally permits narrower mouths or one block wider each side, but THIS EDIT must use exactly the bar widths stated above. No open-mouth extension. Plain skin below at y612-621.
Paint over every olive mark and the olive neck: no olive left.

DESIGN AND GEOMETRY TO PRESERVE FROM ATTEMPT 3:
Same completely bald man about forty-five in FRONT, right-facing SIDE, BACK order. Long lean face tapering to a narrow chin, tired hooded eyes with bags, low neutral-grey brows, straight thin mouth. No hair, beard, stubble, hat, body, shoulders, clothes, props, ground, labels or text. Back has bald skull, two ears and neck, no face.
Keep canvas 1536x1024, opaque flat #ff00ff background, head positions and sizes exactly. Paint the entire yellow head with skin. Skull top, sides and back retain the guide shape; whole head including dark outline stays in yellow shape plus at most one 10-pixel block. Ears reach no farther than guide ears. From ears down face narrows; no wide square jaw, bulging cheeks or jowls. Jaw may narrow, never widen. Chin sits on original yellow-to-olive jaw line, never below; front/back boundary y642 (head ends y641), side retains its stepped guide jaw boundary. Front geometry symmetric about x288: matched eye sizes, brow positions, ears, centered nose and mouth, straight-ahead eyes. Preserve the identical, not mirrored, eye glints as specified.
Neck keeps guide stub position, width, length and straight bottom: front full lower width x248-327, bottom y721; side x718-807, bottom y731; back x1208-1287, bottom y721. Clear shadow under jaw, lighter lower neck, dark side outlines, no outline across bottom, no dots/dimples/creases/lines.
Age comes from shape, brows, lids, bags and mouth, never blocky dark cheek shadows. No hollow-cheek blocks or dark cheek patches; cheek modelling only #a16353 in small calm shapes. Calm skull base with one highlight area, no white shine, skull wrinkles or veins.

PIXEL RULES:
Uniform hard-edged 10x10 image-pixel blocks on the guide grid, block edges x=8 modulo 10 and y=2 modulo 10. No blur, anti-aliasing, gradients, texture, subpixel marks or varying block sizes.
Palette: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye whites/glints #ffffff; lashes/pupils/outlines #24161f; lips #a04848. Background #ff00ff. No yellow, gold or olive.
BRIEF8 landmarks override earlier eye size rules and style suggestions. The user's most important instruction is to COPY ATTEMPT 3 EXACTLY with only the mouth correction. Preserve every other detail. Before returning, check front mouth x268-307 y602-611, side mouth x828-847 y602-611, and plain skin immediately below both at y612-621. Return one raw 1536x1024 image.
```
