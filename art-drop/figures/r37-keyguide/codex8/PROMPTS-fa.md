# Prompts — fa

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; opaque background (`transparent_background: false`). Exact prompt:

```text
Use case: precise-object-edit.
Asset: fa ONLY, a bald face sprite sheet for an HD-2D pixel-art game.

EDIT INPUT IMAGE 1, head-guide-key4.png, directly. This is the actual edit target, NOT key3. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, restrained four-tone material shading and dark outlines, never its characters, faces, hair, clothes, poses, or layout. Produce one image only.

Keep the target canvas exactly 1536x1024, with solid opaque #FF00FF background and the three heads in their exact original size and position: FRONT, right-facing SIDE, BACK. Preserve all empty space. Paint the same woman aged about twenty onto the three heads: soft oval face, large round eyes with long lashes within the specified eye grid, thin gently arched brows, small nose, small closed smile. Completely BALD: no hair, beard, stubble, hat, body, shoulders, clothing, props, labels, or ground.

LANDMARKS — all coordinates below are inclusive IMAGE PIXELS on the original 1536x1024 canvas. Every art block is exactly 10x10 image pixels, aligned to the guide grid (block boundaries x = 8 modulo 10, y = 2 modulo 10). Dark olive #967800 marks on this FACE sheet must be PAINTED OVER with the correct facial features, not preserved as dummy marks. No olive may remain anywhere on the face or neck.
BROW BARS: front x 248-277 and x 298-327, y 532-541; side x 798-827, y 532-541. Brows sit exactly on these bars, same columns and rows, at most ONE block thick. A raised brow is allowed only ONE block above its bar (y 522-531), nothing higher; for this symmetric fa keep both brows on the bars without a raised-brow expression. Use neutral grey brows.
EYE SQUARES: front x 248-277 and x 298-327, y 552-581; side x 798-827, y 552-581. Fill these squares precisely. Their TOP ROW y 552-561 is the dark #24161f upper lid/lash line. Below it each iris occupies the FULL square width, THREE blocks wide by TWO blocks tall, pure #20c040 at y 562-581. In the top iris row y 562-571 place ONE #24161f pupil block at the middle and ONE #ffffff glint block at the top-left, identical pattern in both front eyes.
Explicit front-left iris: x 248-277, y 562-581; glint x 248-257, y 562-571; pupil x 258-267, y 562-571; remaining iris green.
Explicit front-right iris: x 298-327, y 562-581; glint x 298-307, y 562-571; pupil x 308-317, y 562-571; remaining iris green.
Explicit side iris: x 798-827, y 562-581; glint x 798-807, y 562-571; pupil x 808-817, y 562-571; remaining iris green.
Eye white #ffffff ONLY as ONE block column on the OUTER side of each front iris: left x 238-247, right x 328-337, alongside the iris at y 562-581. Absolutely no eye white between either front iris and the nose bridge. In the side view white is on the side TOWARD the nose: x 828-837 alongside the iris. The glint is the separately required white block inside each iris. BRIEF8's specified three-by-two iris plus outer white overrides the earlier three-block maximum total eye width. Keep both front eyes exactly the same shape, size, distance from centre, iris width, centred pupils and identical glint placement. Long lashes must remain modest; do not shift or enlarge the mandated eyes.
MOUTH BAR: front x 268-307, y 602-611; side x 828-847, y 602-611. Put the small CLOSED smile on precisely these rows, centred on each bar. It may be narrower than the bar and at most one block wider on either side. Do not lower it. Paint away any unused olive parts with skin. No open mouth for fa.
Front-view anatomy symmetric about x = 288: matching ears, brows, eye shapes; nose and mouth centred. Preserve the explicitly identical top-left glints in both eyes.

GEOMETRY: Paint over the entire yellow head, including skull top, forehead, face, ears and jaw, with skin. Keep the skull's original shape, top, sides and back. Whole head including dark outline stays within the yellow head shape plus at most ONE 10-pixel block; small ears extend no further than the guide ears. From ears downward, narrow gently to a soft oval chin; never a square jaw or bulging jowls. Chin and jaw end ON the guide's yellow/olive jaw boundary, never below: front/back jaw line y = 642 (head ends at y 641); preserve the side guide's stepped jaw/neck junction. BRIEF8 names jaw line y = 642; do not extend the chin below it. Close the whole head with a #24161f outline.
Paint the olive neck stub in the same skin tones in exactly its current silhouette, position, width, length and straight bottom edge. Front neck spans x 248-327 at its widest and ends at y 721; side neck x 718-807 at its widest, ends at y 731; back neck x 1208-1287 at its widest, ends at y 721. Do not widen or lengthen any neck. Clear shadow band directly under jaw/chin, lighter below, dark outline down sides, NO outline across bottom. Plain neck: no dots, dimples, creases or lines.
Side: one eye, one brow, small nose, closed smile and one ear, facing right. Back: bald rear skull, both ears and neck, NO face.

STYLE AND COLOURS: crisp hard-edged pixel art, uniform 10x10 blocks throughout, no blur, antialiasing, gradients, texture, subpixel marks or varying pixel sizes. Calm simple skull shading: base with one soft-edged-in-blocks highlight area, no shiny white patch, veins or skull wrinkles. Youth and character from oval shape, brows, lids and mouth. NO hollow-cheek blocks or dark cheek patches; cheek modelling only #a16353 in small calm shapes.
Use ONLY this exact palette plus background:
skin light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly;
brows #3a3a40 and #6e6e78;
iris #20c040; eye white/glint #ffffff;
lashes, pupils and all outlines #24161f; lips #a04848;
background #FF00FF.
No yellow, gold or olive remains. Preserve composition and registration exactly. Return the raw finished sheet at 1536x1024.
```

## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run. Exact prompt:

```text
Use case: precise-object-edit. Make ONE edited image: fa ONLY, bald woman about twenty, front/right-facing side/back sprite sheet.

INPUT 1 head-guide-key4.png is the EDIT TARGET. EDIT THIS IMAGE, not key3. INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, restrained four-tone material shading, dark outlines. Do not copy its faces, characters, hair, clothing or composition.

Keep canvas exactly 1536x1024 and opaque flat #FF00FF background. Preserve all three head positions, size, skull silhouettes and empty space. Paint the same completely bald young woman on all three heads: soft oval face, large round eyes with lashes constrained to the exact lid blocks below, thin brows, small nose, small CLOSED smile. No hair, beard, stubble, hat, body, shoulders, clothes, props, text or ground.

CRITICAL: Features must replace the dark olive landmark marks EXACTLY block for block. Each block = 10x10 IMAGE pixels. All coordinates below are inclusive, zero-based on the unchanged 1536x1024 image. Grid boundaries x = 8 modulo 10, y = 2 modulo 10. Copy this exact block map. Do not improvise the eye anatomy. D = #24161f, W = #ffffff, G = #20c040. EACH eye's 3x3 square is:
D D D
W D G
G G G
Thus there is ONE AND ONLY ONE dark pupil block per eye, in the middle of the second row. The white glint is INSIDE the eye square, in the left block of the second row. The third row is ALL GREEN: never extend the pupil downward. Both front eyes have IDENTICAL, NOT MIRRORED, internal block patterns.

FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f (three blocks);
row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040;
row y572-581: x248-277 = green #20c040 (all three blocks);
eye white = x238-247 at y562-581 ONLY (one outer column, two blocks).
FRONT RIGHT EYE identical, NOT mirrored:
row y552-561, x298-327 = dark lid #24161f;
row y562-571: x298-307 = white glint #ffffff, x308-317 = dark pupil #24161f, x318-327 = green #20c040;
row y572-581: x298-327 = green #20c040;
eye white = x328-337 at y562-581 ONLY.
SIDE VIEW EYE:
row y552-561, x798-827 = dark lid #24161f;
row y562-571: x798-807 = white glint #ffffff, x808-817 = dark pupil #24161f, x818-827 = green #20c040;
row y572-581: x798-827 = green #20c040;
eye white = x828-837 at y562-581 ONLY (toward the nose).
NOTHING white or green anywhere else on the whole sheet. No white between the front irises and nose bridge. No extra black pupil blocks. No extra dark blocks added inside iris rows, no glint outside an eye square. Every colored block completely fills its specified 10x10 rectangle, without antialiasing.

BROWS: EXACTLY front x248-277 AND x298-327, y532-541; side x798-827, y532-541. Each brow THREE blocks wide and ONE block tall. Use #3a3a40 and #6e6e78 only inside these rectangles; no grey at any other coordinates. Do not extend brows one block left or right. General brief permits a raised brow at y522-531 instead, but fa here has both brows ON their bars at y532-541, not raised. Convey fa's thin gently arched brows through tone within those three blocks without moving/widening the bars.

MOUTH: Original olive front mouth bar x268-307, y602-611. The small closed smile must sit on y602-611, centred on x288, within the permitted x258-317 extent; choose exactly x268-307, y602-611 for this fa. Use lip #a04848, no open mouth or teeth. Nose is small, centred ABOVE y600, NEVER on the mouth bar.
SIDE MOUTH: EXACTLY x828-847, y602-611, lip #a04848. This is the olive side mouth bar: paint the mouth directly ON it, never below it and never left of it. Do not draw side mouth at x808-827 or y612-621. Side nose is above y600, and cannot replace the mouth. Paint away every unused olive mark with skin. No olive remains on head or neck.

FRONT anatomy symmetric about x288: matched eye sizes, spacing, ears and brow shapes, centred small nose and smile. The explicitly identical, NOT mirrored, white-glint/pupil pattern overrides mirrored coloring inside eyes. The three-wide iris plus prescribed outer white column overrides the earlier maximum eye width in BRIEF7.

HEAD/NECK GEOMETRY: Paint over entire yellow head with skin, including very top of skull, forehead, face, ears, jaw. Preserve guide skull top, sides and back exactly. Whole head including dark outline inside original yellow silhouette plus at most one 10px block; ears reach no further than guide ears. From ears downward face narrows gently to soft oval chin; no square jaw, bulging cheeks or jowls. Chin and jaw end ON the yellow/olive boundary, never below: front/back jaw line y642, head ends y641; respect side's stepped jaw/neck junction. Close whole head with #24161f outline.
Paint olive neck stub in same skin tones, exactly original position, width, length and straight bottom edge: front widest x248-327, ends y721; side widest x718-807, ends y731; back widest x1208-1287, ends y721. Do not widen/lengthen neck or add shoulders. Clear shadow band directly under jaw and chin, lighter lower down, dark outline down both sides, NO outline across bottom edge. Plain neck: no dots, dimples, creases or lines.
Side faces right with one brow/eye/nose/mouth/ear. Back is bald rear skull, both ears and neck, NO face.

STYLE: uniform 10x10 blocks, crisp hard edges, no blur, antialiasing, gradients, texture, subpixel marks or varying pixel sizes. Calm skull base with one simple stepped highlight area, no white shine, veins or skull wrinkles. Youth from oval face, brows, lids, small nose and closed smile. No hollow-cheek blocks or dark cheek patches; cheek modelling uses only #a16353, small calm shapes. Restrained shading.
EXACT PALETTE ONLY: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lashes/pupils/outlines #24161f; lips #a04848; background #FF00FF. No yellow, gold or olive anywhere.

Before finishing, compare each eye to the 3x3 map DDD/WDG/GGG, ensure each pupil is ONE 10x10 block and each glint is INSIDE its square, brows exactly the olive bar widths, and side mouth on x828-847 y602-611. Return the raw 1536x1024 sheet.
```

## Attempt 3

Built-in image tool; exactly one call. Input 1 / edit target: `head-guide-key4.png`. Input 2 / style-only reference: `style-ref-r26.png`. Input 3 / previous appearance reference: `out/rejected/fa-attempt2.png`. `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. Make ONE image, fa ONLY: a bald woman about twenty on a front/right-facing side/back sprite sheet.

INPUT 1 head-guide-key4.png is the EDIT TARGET. Edit this guide, NOT key3.
INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, restrained four-tone material shading, dark outlines. Do not copy its characters, faces, hair, clothes, poses or composition.
INPUT 3 out/rejected/fa-attempt2.png is the PREVIOUS ATTEMPT, an appearance reference. It was CLOSE: KEEP ITS FRONT EYES and small closed FRONT SMILE appearance, size and placement, subject to the exact block map below. Do not redesign them. Correct the overlong brows and incorrect SIDE eye. The guide in INPUT 1 remains the registration and geometry authority.

Canvas exactly 1536x1024, opaque solid #FF00FF. Preserve the three guide heads' exact positions, sizes, skull silhouettes and all empty space. Same young woman in all views: soft oval face, large round eyes with long lashes contained in the lid blocks, thin gently arched brows, small nose, small closed smile. Completely BALD, only brows and lashes: no hair, beard, stubble, hat, body, shoulders, clothes, props, ground, text or labels.

MOST IMPORTANT CORRECTIONS FROM ATTEMPT 2:
1. Front brows were one block too long on their OUTER sides: they reached x238 and x337. Remove those outer blocks. Left brow spans EXACTLY x248-277; right brow spans EXACTLY x298-327. Never grey in x238-247 or x328-337. Side brow spans EXACTLY x798-827. Thin brows, at most one block thick. Any gentle arch is made ONLY by lifting an end block within those columns from y532-541 to y522-531, never by extending sideways or stacking two brow blocks. Keep front brow shapes symmetric. Paint unused olive bar cells with skin.
2. Side eye previously had white on its back side and two white blocks inside its square. That is WRONG. The side eye must have the SAME 3x3 square pattern as each front eye: DDD / WDG / GGG. Its only external eye-white column is x828-837, TOWARD THE NOSE (right side), never on its back/left side. There is only ONE white glint block inside the square, and ONE dark pupil block inside the iris. Do not mirror this pattern.

EXACT LANDMARK MAP: All coordinates are inclusive zero-based IMAGE pixels on the unchanged 1536x1024 canvas. Every art block is exactly 10x10 image pixels, aligned to the guide grid x=8 modulo 10, y=2 modulo 10. Features must sit EXACTLY on the dark olive marks block for block. Paint over ALL olive marks on this FACE sheet, including every unused part, with features or skin. The neck olive is painted as skin too.

D=#24161f dark lid/pupil, W=#ffffff white, G=#20c040 green.
Each 3x3 eye square, read LEFT TO RIGHT in IMAGE coordinates, is:
D D D
W D G
G G G
Each letter is ONE solid 10x10 block. The third row is ALL GREEN. Pupil is ONE block, never two blocks wide or tall. Front internal patterns are IDENTICAL, NOT MIRRORED.

FRONT LEFT EYE:
row y552-561, x248-277 = dark lid #24161f;
row y562-571: x248-257 = white glint #ffffff, x258-267 = dark pupil #24161f, x268-277 = green #20c040;
row y572-581: x248-277 = green #20c040;
eye white = x238-247 at y562-581 ONLY.

FRONT RIGHT EYE identical, NOT mirrored:
row y552-561, x298-327 = dark lid #24161f;
row y562-571: x298-307 = white glint #ffffff, x308-317 = dark pupil #24161f, x318-327 = green #20c040;
row y572-581: x298-327 = green #20c040;
eye white = x328-337 at y562-581 ONLY.

SIDE VIEW:
brow x798-827 y532-541;
eye lid row y552-561 x798-827 = dark #24161f;
row y562-571: x798-807 = white glint #ffffff, x808-817 = dark pupil #24161f, x818-827 = green #20c040;
row y572-581 x798-827 = ALL GREEN #20c040;
eye white column x828-837 at y562-581 ONLY, toward the nose.
For absolute clarity the side eye plus nose-side white column is:
y552: x798 D | x808 D | x818 D | x828 skin
y562: x798 W | x808 D | x818 G | x828 W
y572: x798 G | x808 G | x818 G | x828 W
NO WHITE at x788-797, and NO WHITE at x798-807/y572-581. Do NOT put white at x808-817/y562-571: that is the dark pupil. Do NOT put dark at x818-827/y562-571: that is green.

NOTHING white or green anywhere else on the sheet. No white between front irises and nose bridge. No extra black pupil blocks. White glints are the specified single blocks inside the squares, separate from the specified external white columns. Fill the precise rectangles with the exact hex colors.

BROWS: front exactly x248-277 and x298-327, y532-541; side exactly x798-827 y532-541. Only #3a3a40/#6e6e78. No grey at any other rows except a lifted end at y522-531 instead of y532-541, still within those exact columns. At most one block thick, three blocks across. Thin and gently arched only within these limits; never wider.

MOUTH: Preserve attempt 2's small CLOSED front smile character. Original olive front mouth bar x268-307 y602-611. Mouth sits on rows y602-611 between x258 and x317, centered on x288. No front lip below y611; this is a closed mouth, not an open mouth. Use #a04848, no teeth or white. The small nose sits ABOVE y600, NEVER on the mouth bar.
SIDE MOUTH sits exactly on x828-847 y602-611, #a04848, no extension to x818-827 or y612-621. Small profile nose stays above y600. Paint every unused part of olive marks with skin.

Front anatomy symmetric about x288: matched ears, brow shapes, eye sizes and spacing; centered nose and smile. The explicitly identical NOT MIRRORED internal eye coloring is mandatory. BRIEF8's 3-wide iris plus external white overrides the earlier smaller-eye rule.

HEAD: Paint over entire yellow head with skin, including very top, skull, forehead, face, ears and jaw. Preserve guide skull top, sides and back. Entire head including dark outline within guide yellow shape plus at most one 10px block; ears reach NO farther than guide ears. From ears downward face narrows toward soft oval chin, no square jaw or bulging jowls. Chin and jaw end ON the yellow/olive junction, never below: front/back head ends y641, jaw line y642. Respect side guide's stepped jaw/neck junction. Close whole head with #24161f outline.
NECK: paint olive stub in skin tones, exact original position, shape, width, length and straight bottom. Front widest x248-327 ends y721; side widest x718-807 ends y731; back widest x1208-1287 ends y721. Do not widen upper stub beneath chin. Shadow band directly under jaw/chin, lighter below, dark side outlines, NO outline across bottom. Plain neck with no dot, dimple, crease or line.
Side faces right with one brow/eye/nose/mouth/ear. Back is bald rear skull, both ears and neck, NO face.

STYLE: uniform 10x10 blocks, crisp hard edges, no blur, antialiasing, gradients, texture, subpixel marks or varying pixel sizes. Calm skull base with one simple stepped highlight area, no white shine, veins or skull wrinkles. Youth from oval face, brows, lids, nose and smile. No hollow-cheek blocks or dark cheek patches; cheek modelling only #a16353 in small calm shapes. Restrained four-tone shading.

EXACT PALETTE ONLY:
skin light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly;
brows #3a3a40 and #6e6e78;
iris #20c040; eye white/glint #ffffff;
lashes/pupils/outlines #24161f; lips #a04848;
background #FF00FF.
No yellow, gold or olive anywhere.

Before finishing, compare all three eye squares to DDD/WDG/GGG; the side eye-white must be the RIGHT column x828-837, and both front brows must stop at their exact three-block widths. Keep attempt 2's front eyes and front smile appearance while respecting these exact coordinates. Return the raw 1536x1024 sheet.
```


## Attempt 4

Built-in image tool; exactly one call. Input 1 edit target: `head-guide-key4.png`. Input 2 style-only reference: `style-ref-r26.png`. Input 3 front-eye reference: `out/rejected/fa-attempt2.png`. Input 4 brow and side-white reference: `out/rejected/fa-attempt3.png`. `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. Make ONE image: fa ONLY, a completely bald woman about twenty in FRONT, right-facing SIDE, BACK views.

INPUT 1 head-guide-key4.png is the EDIT TARGET. Edit this image, NOT head-guide-key3.png.
INPUT 2 style-ref-r26.png is attached as STYLE-ONLY reference: borrow chunky pixel clusters, four-tone shading, and dark outlines, never its characters, faces, hair, clothes or composition.
INPUT 3 out/rejected/fa-attempt2.png is ATTACHED AS A REFERENCE, specifically for its best FRONT EYES. Preserve that front-eye appearance using the exact block coordinates below.
INPUT 4 out/rejected/fa-attempt3.png is a supporting reference for the better brows and SIDE EYE WHITE. Combine attempt 2's front eyes with attempt 3's brows and nose-side white column, correcting everything to the coordinates below. Do NOT copy attempt 3's two-block-wide dark pupils or its low mouth. The edit target remains the geometry authority.

Keep the exact 1536x1024 canvas, opaque flat #FF00FF background, three head positions and sizes, skull silhouettes and all empty space. Same young woman in all views: soft oval face, large round eyes with long lashes contained in the prescribed lid blocks, thin gently arched brows within the exact bars, small nose, small CLOSED smile. Completely bald, only eyebrows and lashes. No hair, beard, stubble, hat, body, shoulders, clothes, props, labels or ground.

HIGHEST PRIORITY: THE EYE MAP IS DDD / WDG / GGG, NEVER DDD / WDD / GGG.
D=#24161f, W=#ffffff, G=#20c040. Each letter is exactly ONE solid 10x10 image-pixel block. There is only ONE dark pupil block per eye, not two. The entire bottom iris row is green, all THREE blocks. The rightmost block of the top iris row MUST be green, not dark. Both front eyes have IDENTICAL, NOT MIRRORED, internal patterns.

Coordinates are inclusive, zero-based IMAGE pixels on the unchanged canvas. Guide grid boundaries are x=8 modulo 10, y=2 modulo 10. Dark olive #967800 marks are placement instructions for this FACE sheet: paint over every mark completely with features or skin, and paint the olive neck stub in skin. Never leave olive on the face.

BRIEF8 EXACT LANDMARKS:
BROW BARS front x248-277 and x298-327, side x798-827, y532-541.
EYE SQUARES front x248-277 and x298-327, side x798-827, y552-581.
MOUTH BAR front x268-307, side x828-847, y602-611.

EXACT FRONT LEFT EYE (as attempt 2, corrected to these exact pixels):
y552-561: x248-277 = dark upper lid/lash #24161f.
y562-571: x248-257 WHITE GLINT #ffffff; x258-267 ONE DARK PUPIL #24161f; x268-277 GREEN #20c040.
y572-581: x248-277 ALL GREEN #20c040, three blocks across.
Outer eye-white column x238-247, y562-581 = #ffffff.

EXACT FRONT RIGHT EYE (same internal map, not mirrored):
y552-561: x298-327 = dark upper lid/lash #24161f.
y562-571: x298-307 WHITE GLINT #ffffff; x308-317 ONE DARK PUPIL #24161f; x318-327 GREEN #20c040.
y572-581: x298-327 ALL GREEN #20c040, three blocks across.
Outer eye-white column x328-337, y562-581 = #ffffff.
NO white between the front irises and nose bridge. The white glint inside each square is separate from the external outer white column.

EXACT SIDE EYE:
y552-561: x798-827 = dark upper lid/lash #24161f.
y562-571: x798-807 WHITE GLINT #ffffff; x808-817 ONE DARK PUPIL #24161f; x818-827 GREEN #20c040.
y572-581: x798-827 ALL GREEN #20c040.
White column x828-837, y562-581 = #ffffff, toward the nose, like attempt 3's side eye white.
No external white on the left/back side at x788-797. Do not copy attempt 3's dark block at x818-827/y562-571: this must be GREEN.
Side map including white column:
y552: D D D skin
y562: W D G W
y572: G G G W
No white or green anywhere else on the sheet.

BROWS: EXACTLY x248-277 and x298-327, y532-541 in front, and EXACTLY x798-827, y532-541 in side. Three blocks wide and ONE block thick, no longer. Only neutral greys #3a3a40 and #6e6e78. NO brow at x238-247, x328-337 or side x828-837. No brow above or below y532-541 in this fa. Convey gentle arch through tones inside the specified bars; do not extend or lift them. Attempt 3 is a brow reference only; the precise coordinates override any residual overhang.

MOUTH: small CLOSED smile with lips IN y602-611, not below. Front lips centered on x288 within x268-307, with optional smile corners at x258-267 and x308-317 inside those SAME rows only. Lip color #a04848. This is a small closed smile, no teeth or opening. All lip pixels must stay y602-611; skin below y611. Attempt 3 incorrectly drew the main front lip at y612: move it up to the mouth bar. SIDE mouth EXACTLY x828-847, y602-611, not x818-827 and not y612-621. Paint any unused parts of olive mouth bars with skin. Small nose above y600, not on the mouth bar.

Front anatomy symmetric about x288: matched ears, brow shapes, eye sizes and spacing; centered nose and smile. Explicit identical top-left glints in both eyes take precedence over mirrored internal coloring. BRIEF8's three-by-two iris plus outer white column overrides BRIEF7's older eye width maximum.

HEAD AND NECK: Paint over all yellow with skin, including top of skull, forehead, face, ears and jaw. Preserve the guide's skull top, sides and back exactly. Whole head including dark outline stays inside guide yellow shape plus at most one 10px block; ears reach NO farther than guide ears. From ears downward narrow toward a soft oval chin, never square jaw, bulging cheeks or jowls. Chin and jaw end ON the yellow/olive junction, never below: front/back jaw line y642, head ends y641. Respect side guide's stepped jaw/neck junction. Close the whole head with #24161f outline.
Paint the neck in the same skin tones, preserving the stub's EXACT stepped silhouette, position, width, length and straight bottom. Front upper neck x258-317/y642-661 then widest x248-327/y662-721; back upper x1218-1277/y642-661 then x1208-1287/y662-721. Side preserve every step of its actual guide, widest x718-807 and bottom y731. Do not widen upper neck to lower-stub width. Clear shadow band just under chin and jaw, lighter below, dark outlines down sides, NO outline across bottom. Plain neck, no dot, dimple, crease or line.
Side faces right with one brow, eye, nose, mouth and ear. Back shows bald rear skull, both ears and neck, NO face.

STYLE AND PALETTE: hard-edged pixel art with uniform solid 10x10 blocks on the guide grid. No blur, antialiasing, gradients, texture, subpixel marks or varying pixel sizes. Calm simple skull shading, base with one stepped highlight area, no shiny white patch, veins or skull wrinkles. Youth from soft oval shape, brows, lids, nose and smile. NO hollow-cheek blocks or dark cheek patches; cheek modelling uses only #a16353 in small calm shapes.
Use ONLY these exact colors: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; brows #3a3a40 and #6e6e78; iris #20c040; eye white/glint #ffffff; lashes/pupils/outlines #24161f; lips #a04848; background #FF00FF. No yellow, gold or olive remains.

Final check: each eye DDD/WDG/GGG with ONE dark pupil block and bottom row fully green; three-block brows exactly on y532-541; closed lips IN y602-611; side white column x828-837; unchanged guide registration. Return one raw 1536x1024 sheet.
```
