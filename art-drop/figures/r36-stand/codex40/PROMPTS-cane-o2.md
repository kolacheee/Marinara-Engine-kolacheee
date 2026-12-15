## cane-o2 stand, attempt 1

```text
Use case: identity-preserve / precise-object-edit.
EDIT IMAGE 1, the 1536x1024 cane standing mannequin sheet. Do ONLY BRIEF11 section B, outfit o2 on the cane pose. This is a clothing edit of the first image, not a new composition.

INPUT ROLES:
1. r36-stand/mobility/mob-guide-cane-stand.png = EDIT TARGET. Preserve its exact canvas, all FOUR mannequins (front, right-facing side, back, right-facing side), positions, poses, scale, silhouettes under the clothes, head and neck pixels, bare hand positions, feet positions, frame/cell arrangement, and orange canes.
2. r36-stand/codex36/o2-stand.png = authoritative DESIGN reference. Dress EVERY mannequin in exactly this identical o2 outfit, matching pieces, colours, details and their anatomical sides. Transfer clothing only; never transfer its three-figure composition, body pose or heads.
3. r34-outfits/style-ref-r26.png = STYLE ONLY: crisp hand-pixelled finish, readable flat clusters and deliberate folds. Do not copy its characters, clothes, props, hair, faces or palette.

OUTFIT: Match image 2 exactly: long knee-length open red frock coat, wide red lapels and raised close collar; big white turned-back cuffs; blue buttoned waistcoat with three yellow metal buttons and pointed lower fronts; white cravat and close white neckline; wide cyan leather belt with a rectangular yellow metal buckle; blue trousers; cyan heeled mid-calf boots with broad turned tops; green trim along the coat hem and back vent. Preserve the reference's red hip pocket flaps, back centre seam and split coat tails, red back waist tab with two yellow buttons, and the same front/side/back detailing. Keep all details on their correct sides; no mirrored accessories, added garments or redesign. Coat hangs with weight in this stationary cane stance, soft folds at elbows; no walking motion. Use large clean clusters without speckle.

PINNED REGIONS: Keep the bald head and exposed neck of EACH guide mannequin completely untouched, in precisely their original pixels and position. No hair, face, hat, altered head shading or new facial detail. Hands stay bare guide skin and in the exact guide pose. The character's RIGHT hand holds the cane handle (front view at viewer-left, back view at viewer-right). Leave EVERY ORANGE CANE EXACTLY AS IT IS: its orange and dark silhouette, position, length, width, angle and handle must remain unchanged. Do not paint, recolour, replace or cover the cane with cloth. This is section B, not the prop-painting work of section A; retaining orange here is REQUIRED. Sleeves/cuffs end before the bare hands, preserving the grip. All body joints and feet remain pinned; only clothing may extend slightly outside the body. Preserve the gap between trouser legs where present.

PIXEL TECHNIQUE: Every art pixel is an aligned 8x8 block of image pixels. Hard edges, clean flat confident clusters, 1 art pixel near-black #24161f outline and darkest creases. Exactly four tones per clothing colour family, single light from upper left. No antialiasing, blur, gradients, dithering, texture noise, speckle or stray pixels. Keep the background perfectly flat #FF00FF. Allowed clothing colours ONLY:
main red: #6a1414 #a82424 #d84040 #f08080
second blue: #14246a #2440a8 #4068d8 #88a8f0
accent green: #145a1c #249838 #40c858 #90e8a0
leather cyan: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth grey: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
outline: #24161f
Skin uses only original guide skin colours; original orange cane pixels are the explicit preserved exception. No other colours.

Keep every figure and cane fully within its existing cell, nothing cut off at cell edges. No ground, cast floor shadow, labels, frame lines, extra props or decoration. Everything not named as clothing stays exactly as in IMAGE 1. Return one edited sheet with all four mannequins clothed, at the original 1536x1024 size.
```

## cane-o2 side, attempt 1

```text
Use case: identity-preserve / precise-object-edit.
EDIT IMAGE 1 ONLY: the 1536x1024 four-frame right-facing cane walk guide. Do ONLY BRIEF11 section B, outfit o2 on the cane pose. Dress all four mannequins in the identical outfit from IMAGE 2. This is a clothing edit, preserving the original guide, not a new composition.

INPUT ROLES:
IMAGE 1: r36-stand/mobility/mob-guide-cane-walk-side.png = EDIT TARGET. Its canvas, four cells, all body poses, scale, positions, bare heads and necks, hands, feet and orange canes are authoritative and pinned.
IMAGE 2: r36-stand/out40/cane-o2-stand.png = EXACT DESIGN reference. Transfer precisely these clothing pieces, colours, details and anatomical sides to all four walk frames. Do not copy its standing poses or head rendering.
IMAGE 3: r34-outfits/style-ref-r26.png = STYLE ONLY for crisp hand-pixelled finish, readable flat clusters and deliberate folds. Do not borrow its characters, clothes, hair, faces, props or colours.

IDENTICAL O2 DESIGN IN EVERY FRAME: knee-length open red frock coat with wide red lapels and raised close collar; large white turned-back cuffs; blue buttoned waistcoat with three yellow buttons and pointed lower fronts; white cravat and close white neckline; wide cyan leather belt and rectangular yellow buckle; blue trousers; cyan heeled mid-calf boots with broad turned tops; green coat-hem and back-vent trim. Match the design's red hip pocket flaps, centre back seam, split tails and red back waist tab with two yellow buttons where visible. Keep details on their correct anatomical sides, with correct side-view occlusion. No added garments, accessories or redesign. Bare skin hands, never gloves. Close neckline around the base of the neck without repainting exposed neck pixels.

SECONDARY CLOTH MOTION: left to right the four frames are contact, passing, opposite contact, passing. In frames 1 and 3, coat tails and green-trimmed hem trail to the LEFT behind the rightward-moving body and lift; front panels open around the forward thigh. In frames 2 and 4, tails settle lower and hang nearer the body, slightly overshooting forward, and front panels close. Make these hem/tail silhouette changes visibly at least 2-3 ART pixels (16-24 image pixels) between contact and passing, while the body, shoulder, elbows, hands, knees and feet stay exactly pinned. Adapt folds and loose cuff edges naturally without moving wrists. Far arm and far leg are one full tone darker; keep every lifted boot attached to its shin. Preserve the leg gap where shown. Large clean flat clusters, no speckled coat.

STRICT INVARIANTS: preserve the entire original canvas and all four guide placements, size and right-facing orientations. Preserve each guide head and exposed neck pixel-for-pixel: bald, no hair, face, hat, extra features, changed shading or changed outline. Hands remain bare original guide skin, exact poses and positions. The anatomical RIGHT hand retains its guide grip on the cane handle; do not move a hand to suit the outfit. Leave all ORANGE CANES EXACTLY UNCHANGED, including every orange and dark pixel, their silhouettes, handles, widths, lengths, angles and positions. Never paint, recolour or cover them with clothing. Original orange is an explicit preserved exception to the clothing palette. This is section B, not section A. Do not paint the prop. Clothing is the only changed layer. Everything else stays exactly as in IMAGE 1. Do not move or reshape the underlying bodies, change their stride, or copy the stationary design pose.

PIXEL TECHNIQUE: exactly 8x8 image-pixel blocks per art pixel on the original aligned grid; hard edges and flat confident clusters; 1 ART pixel near-black #24161f outline and darkest creases. Four tones per colour family, single light from upper left. No antialiasing, blur, gradients, noise, dithering, speckle or stray pixels. Flat background exactly #FF00FF. ONLY these coded clothing colours:
main red: #6a1414 #a82424 #d84040 #f08080
second blue: #14246a #2440a8 #4068d8 #88a8f0
accent green: #145a1c #249838 #40c858 #90e8a0
leather cyan: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth grey: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
outline: #24161f
Skin: unchanged guide skin colours. Canes: unchanged guide pixels. No other colours.

Keep every figure, boot, tail and cane entirely inside its existing cell; nothing cut off at cell edges. No ground, floor shadows, labels, frame lines, added props or decoration. Return one edited sheet at the original 1536x1024 canvas size, all four mannequins wearing the same exact o2 outfit with visibly moving loose cloth.
```


## cane-o2 front, attempt 1

```text
Use case: identity-preserve / precise-object-edit.
EDIT IMAGE 1 ONLY: the 1536x1024 four-frame FRONT cane-walk mannequin guide. Do ONLY BRIEF11 section B, outfit o2 on the cane pose. Dress EVERY mannequin in exactly the identical outfit in IMAGE 2. This is a clothing edit of the guide, not a new composition.

INPUT ROLES:
IMAGE 1: r36-stand/mobility/mob-guide-cane-walk-front.png = EDIT TARGET. Its canvas, four cells, all body poses, scale, positions, bare heads and necks, hands, feet and orange canes are authoritative and pinned.
IMAGE 2: r36-stand/out40/cane-o2-stand.png = EXACT DESIGN reference. Transfer precisely these clothing pieces, colours, details and anatomical sides to all four FRONT walk frames. Use its front-view clothing, not its standing pose or head rendering.
IMAGE 3: r34-outfits/style-ref-r26.png = STYLE ONLY for crisp hand-pixelled finish, readable flat clusters and deliberate folds. Do not copy its characters, clothes, hair, faces, props or palette.

IDENTICAL O2 DESIGN IN EVERY FRAME: knee-length open red frock coat with wide red lapels and raised close collar; large white turned-back cuffs; blue buttoned waistcoat with THREE yellow buttons and pointed lower fronts; white cravat and close white neckline; wide cyan leather belt with rectangular yellow buckle; blue trousers; cyan heeled mid-calf boots with broad turned tops; green coat-hem and back-vent trim. Match the reference's red hip pocket flaps, centre back seam, split tails and red back waist tab with two yellow buttons where actually visible; do not move rear details onto the front. Same pieces, colours, proportions, details and sides in all frames, with correct occlusion. No extra garments, accessories or redesign. Bare skin hands, never gloves. Keep the neckline close around the base of the neck without repainting exposed neck pixels.

SECONDARY CLOTH MOTION: left to right, frames 1 contact, 2 passing, 3 opposite contact, 4 passing. In this FRONT view the loose coat hem and tails sway sideways toward the trailing leg: viewer-LEFT on frame 1, CENTRED on frame 2, viewer-RIGHT on frame 3, CENTRED on frame 4. Make the loose hem/tail displacement clearly 2-3 ART pixels (16-24 image pixels) between frames; cloth must visibly move while the body stays absolutely pinned. Lift the hem over the forward knee and drop it over the back leg. Open the coat front panels around the forward thigh on contact frames and close them on passing frames. Let loose cuff edges and folds respond subtly without moving wrists. Far arm and far leg are one full tone darker so limbs read apart. Keep each lifted boot attached to its shin with correct foreshortening. Preserve the leg gap where shown. Large clean flat clusters; no speckled coat.

STRICT INVARIANTS: preserve the entire original canvas and all FOUR original FRONT-facing guide placements, size and poses. Preserve each guide head and exposed neck pixel-for-pixel: bald, no hair, face, hat, extra features, changed shading or changed outline. Hands remain bare original guide skin, exact poses and positions. The anatomical RIGHT hand, on viewer-LEFT in each front frame, retains its guide grip on the cane handle. Leave ALL ORANGE CANES EXACTLY UNCHANGED, including every orange and dark pixel, their silhouettes, handles, widths, lengths, angles and positions. Never paint, recolour, replace or cover them with clothing. Original orange is an explicit preserved exception to the clothing palette. This is section B, NOT the prop painting in section A. Clothing is the only changed layer. Everything else stays exactly as in IMAGE 1. Do not move or reshape the underlying bodies, shoulders, elbows, hands, hips, knees or feet. Do not change their stride or substitute the stationary design pose.

PIXEL TECHNIQUE: exactly 8x8 image-pixel blocks per art pixel on the original aligned grid. Hard edges, clean flat confident clusters, 1 ART pixel near-black #24161f outline and darkest creases. Four tones per colour family, single light from upper left. No antialiasing, blur, gradients, noise, dithering, speckle or stray pixels. Background perfectly flat #FF00FF. ONLY these coded clothing colours:
main red: #6a1414 #a82424 #d84040 #f08080
second blue: #14246a #2440a8 #4068d8 #88a8f0
accent green: #145a1c #249838 #40c858 #90e8a0
leather cyan: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth grey: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
outline: #24161f
Skin: unchanged guide skin colours. Canes: unchanged guide pixels. No other colours.

Keep every figure, boot, tail and cane entirely inside its original cell, nothing cut off at cell edges. No ground, floor shadows, labels, frame lines, added props or decoration. Return ONE edited sheet at the original 1536x1024 canvas size, all four mannequins wearing the same exact o2 outfit with visibly moving loose cloth.
```


## cane-o2 back, attempt 1

Use case: identity-preserve.
Edit the FIRST attached image, mob-guide-cane-walk-back.png. Produce one 1536x1024 sheet retaining its four back-facing cane-walk frames exactly. This is ONLY BRIEF11 section B, outfit o2: add the referenced outfit over the guide mannequins.

INPUT ROLES:
1. mob-guide-cane-walk-back.png is the EDIT TARGET and absolute authority for canvas, four cells, back-facing view, mannequin anatomy, pose, scale, head, neck, bare hands, feet locations and orange cane pixels.
2. cane-o2-stand.png is the exact DESIGN reference. Transfer precisely this same outfit, same garment pieces, colours, details and anatomical sides to every walk frame. Its third figure is the back-view design authority.
3. style-ref-r26.png is STYLE ONLY: crisp hand-pixelled clusters and costume finish. Do not copy its outfits, heads, hair, characters, props or colours.

DRESS ALL FOUR BACK-VIEW MANNEQUINS IN IDENTICAL o2:
Knee-length red open frock coat, wide lapels where visible, close red rear collar surrounding but never changing the original neck, long red sleeves with large turned-back white cuffs. Blue buttoned waistcoat and white cravat belong on the FRONT and should not be invented on the back. Blue trousers, cyan wide belt with yellow front buckle where actually visible, cyan mid-calf heeled boots with wide turned tops. Match the design's back: fitted red upper back with central seam, red horizontal rear waist tab with TWO yellow buttons, two red pocket flaps at their corresponding hips, central rear coat vent, two long red coat tails edged with green trim along the hem and the lower vent edges. Keep trim width, button count and placement, pockets, cuff treatment and boots consistent. Preserve the reference's asymmetries and anatomical sides, not a mirrored redesign. Hands are uncovered original guide skin.

ABSOLUTE PRESERVATION:
Preserve the guide's entire bald heads and exposed necks verbatim, including their original pixel shapes and shading. No hair, face, hat, headwear or accessories. Do not redraw them. Keep every body, arm, hand, leg and foot pinned to the exact guide pose, size and position. Clothes may extend slightly outside the body; only loose cloth changes its silhouette. Preserve the guide's orange cane EXACTLY in every frame, including original position, size, angle, silhouette, colours and pixels; right hand holds the handle. This is section B outfit work, NOT section A prop painting. Do not recolour, finish, replace, add or hide any part of the orange cane. Do not let cloth cover it. Everything not named for clothing remains exactly as in the guide. No added props, ground, floor shadows, labels, text, frame borders or scenery.

VISIBLE CLOTH MOTION:
Frames from left to right are contact, passing, opposite contact, passing. Back-view coat tails and green hem sway LEFT in frame 1, return toward CENTRE in frame 2, sway RIGHT in frame 3, return toward CENTRE in frame 4. Loose hem/tail displacement between frames must be visibly 2-3 ART pixels (16-24 image pixels), with weighted folds and an alternating vent opening. Hem lifts over the forward knee and drops over the trailing leg. Keep body and feet fixed while moving cloth. Cuffs follow the exact arm poses. Far leg and far arm read one full colour tone darker than near limbs. Preserve any visible leg gap; every raised boot stays attached to its own shin. Avoid a frozen identical hem pasted into each cell.

PIXEL RENDERING AND PALETTE:
Use a strict aligned 8x8 image-pixel block grid: each art pixel is a solid 8x8 block, with hard stepped edges, clean large flat clusters, no antialiasing, gradients, blur, fine texture, speckle or stray pixels. Near-black #24161f outline one ART pixel thick, and #24161f darkest creases. Light from upper left.
Only these four tones per clothing colour family, dark to light:
Main red: #6a1414 #a82424 #d84040 #f08080.
Second blue: #14246a #2440a8 #4068d8 #88a8f0.
Accent green: #145a1c #249838 #40c858 #90e8a0.
Leather cyan: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellow: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth grey: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin only the untouched guide skin colours. The original orange cane is the required unchanged exception to the clothing palette. Background remains flat exact #FF00FF magenta. Do not inherit palette drift, texture or softened edges from the design reference.
Keep all four frames in their existing cells and margins, with no tail, hand, boot or cane cut off at cell edges. Return only the edited sheet.
