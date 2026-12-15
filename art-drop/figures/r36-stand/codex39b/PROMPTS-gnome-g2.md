## gnome-g2 stand, attempt 1

Use case: identity-preserve.
Edit the FIRST attached image, body-guide-gnome-stand.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: use its confident hand-pixelled finish and costume readability, never its characters, poses, proportions, outfits, hair, faces or props.

Create ONLY gnome-g2 "gardener", standing sheet, a NEW design specified exactly as: "round smock dress (main) with a big front pocket, short cape with a scalloped edge (accent), knee boots, a little satchel (leather)." Dress all THREE existing mannequins in this IDENTICAL outfit, FRONT, SIDE facing RIGHT, BACK. Round red smock dress with a single big red front patch pocket; short green shoulder cape with clearly readable broad scallops on its lower edge; cyan leather knee boots and a little cyan leather satchel on a shoulder strap. Keep the satchel on the same anatomical hip and the same strap route across views; the front pocket exists only on the front of the dress. Do not invent extra garments, tools, accessories, embroidery or patterns. The short compact gnome body must show in the clothing: rounded smock over its compact torso and hips, short limbs, natural cloth weight, a few deliberate folds, relaxed sleeves following the guide's arms.

STRICT EDIT INVARIANTS: preserve the first image's entire 1536x1024 canvas, framing, empty margins and flat #FF00FF magenta background. Preserve all three mannequin poses, sizes and positions exactly. Do not enlarge, recenter, redistribute, shift or stretch them. Keep arms, bare hands and feet precisely where the guide has them, arms hanging relaxed. Only clothing can extend slightly beyond the existing body. All silhouettes must fit inside their original cells without clipping. Leave the entire HEAD and whole NECK bald, blank and UNTOUCHED, with the original shapes, colours and pixels retained; absolutely no hair, face, ears added, hat or headwear. The dress/cape neckline must sit close around the BASE of the neck, below all exposed neck pixels, without painting over or covering the neck. No low or open neckline. Hands remain bare guide-coloured skin with no gloves and nothing held. Boots follow the original foot positions and ground level, with distinct feet.

RENDERING: modern hand-pixelled game sprite art, crisp hard edges on an exact 8x8 image-pixel block grid (one art pixel = one solid 8x8 block, not a visible grid overlay). Broad flat clean colour clusters, deliberate stepped silhouettes, restrained simple folds, consistent upper-left lighting. No subpixel detailing, blur, antialiasing, gradients, 3D rendering, speckles, dithering or texture noise. Near-black #24161f outlines and darkest creases. No ground, floor, floor shadow, cast shadow, props, labels, text, borders or extra figures.

STRICT CODED COLOURS, only these exact families, dark to light:
Main garment / smock / front pocket: reds #6a1414 #a82424 #d84040 #f08080.
Second garment only if already required: blues #14246a #2440a8 #4068d8 #88a8f0.
Accent / scalloped cape: greens #145a1c #249838 #40c858 #90e8a0.
Leather / knee boots / little satchel / strap: cyans #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal small functional clasps or buckles only: yellows #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if needed: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, retaining exposed skin unchanged.
Outlines and darkest creases: #24161f. Background: uniform #FF00FF.
Do not use the style reference's natural browns or other uncoded colours. Identical garment pieces, colours, hem length, scallop design, pocket and satchel construction in every view. Output one finished edited standing sheet only.


## gnome-g2 walk side, attempt 1

Use case: identity-preserve.
Edit ONLY the FIRST attached image, body-guide-gnome-walk-side.png. Output one 1536x1024 four-frame right-facing walk sheet for gnome-g2 "gardener".
Image 1 is the EDIT TARGET and the sole authority for anatomy, pose, scale, placement, head/neck pixels, shoulder line, arm/hand locations and foot locations.
Image 2, gnome-g2-stand.png, is the DESIGN reference ONLY: reproduce exactly its outfit pieces, colours, construction, details and anatomical sides, fitted to the target guide. Do not copy its standing pose, redrawn head, long arms, lowered hands or altered body geometry.
Image 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled costume readability. Do not copy its characters, clothes, proportions, palette, faces, hair or props.

OUTFIT: the identical round red smock dress, large front patch pocket, red elbow-length sleeves, short green scalloped shoulder cape, cyan leather knee boots, and little cyan leather satchel with yellow fastening and diagonal cyan strap shown in image 2. Preserve the reference's same satchel hip and strap direction: front reference shows pouch on image-left hip with strap to image-right shoulder; back reference shows pouch image-right; right-facing side reference shows the pouch toward the rear/image-left of the body. The front pocket stays on the anatomical front and must be shown only as appropriate in right-facing side view, never pasted on the side or back. Preserve cape length and broad scallops. Do not add belts, tools, patterns, accessories or extra clothing.

PINNING IS CRITICAL: retain the first image's entire canvas, magenta background, empty margins, four 384-pixel-wide cells and all original figure positions. Copy all HEAD and whole NECK pixels unchanged from image 1, including contours, shading and colours: bald, blank, no face, hair or hat. The close neckline goes around the BASE of the neck and shoulders, below the untouched neck; shoulders sit precisely on the guide shoulder line, never lowered and never leaving a long bare neck. Do not replace guide heads with design-reference heads.
The compact gnome body silhouette, torso length and leg lengths stay pinned to image 1. Never lengthen legs, boots or body. Every sole follows its own exact guide sole location; the guide's lowest sole row is y=887, an absolute limit, not a new common baseline. Preserve each individual foot's different elevation: raised feet remain raised, and the forward/back foot height relationship in each contact frame is EXACTLY as in the guide, never levelled onto one line. Boots wrap the existing feet and short shins without adding length below them. A lifted foot stays visibly connected to its leg by the shin and foreshortened boot; no floating or detached feet.
Arms and hands remain EXACTLY over the original guide arms and hands in each frame. Sleeves wrap those existing arms, never relocate them inward or downward. Bare hands retain the guide's exact positions, endpoints, contours and skin pixels; never extend hands lower. Only loose cloth may depart slightly from the body outline. Far arm and far leg are visibly one full palette tone darker than the near limbs. Keep all four figures wholly within their cells with clear margins; no clipping.

REAL SECONDARY MOTION, not four identical frozen dresses: frames left to right are 1 contact, 2 passing, 3 opposite contact, 4 passing. Change only loose cloth and hanging satchel motion, while pinning body, feet, arms and hands. Cloth-edge changes must be visibly at least 2-3 ART pixels (16-24 image pixels) between phases.
Frame 1: smock rear hem flares and lifts toward image-left behind the body; scalloped cape streams backward off its pinned shoulder attachment; front hem opens/lifts over the forward thigh.
Frame 2: cape settles downward and the round smock hem falls closer around the legs; retain a clearly different outline from frame 1. Satchel follows with a slight delayed swing while remaining on the same anatomical hip.
Frame 3: opposite-leg contact; cape streams backward again with a distinct scallop contour, and smock hem lifts over this frame's forward thigh while dropping over the back leg. Keep this frame's hem shape visibly different from frame 1.
Frame 4: cloth settles and slightly overshoots forward toward image-right, creating a visibly different cape/hem edge from frame 2, with at least 16-24 image pixels of loose-edge displacement across phases. Satchel follows one phase late. Keep garment pieces, seams, pocket, cape scallop design, colours and sides identical throughout; animate their shapes, do not redesign them.

RENDERING: exact 8x8 image-pixel block grid, one art pixel = one solid 8x8 block, with crisp hard stepped edges and broad flat clean clusters. Consistent upper-left lighting, simple intentional folds. Near-black #24161f outline and darkest creases. No antialiasing, blur, gradients, speckle, dithering, fine texture noise, 3D shading or stray small pixels. Background must be perfectly flat exact #FF00FF magenta. Hands bare skin, empty; no held props, no ground, no floor shadow, no grid lines, labels, borders or text.

ONLY these exact coded colour families, dark to light:
Main smock, sleeves, front pocket: #6a1414 #a82424 #d84040 #f08080.
Second garment, only if actually present in design: #14246a #2440a8 #4068d8 #88a8f0.
Accent scalloped cape: #145a1c #249838 #40c858 #90e8a0.
Leather boots, satchel and strap: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal fastening: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth, only if actually present in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only guide skin colours, original head, neck and hands copied unchanged.
Outline/darkest creases: #24161f. Background: #FF00FF.
Produce exactly one edited walk SIDE sheet.


## gnome-g2 walk front, attempt 1

Use case: identity-preserve.
Edit ONLY image 1, body-guide-gnome-walk-front.png. Produce ONLY gnome-g2 "gardener", walk FRONT sheet: four frames on the existing 1536x1024 canvas.
Image 1 is the EDIT TARGET and absolute authority for anatomy, pose, scale, placement, shoulder line, head/neck pixels, arms/hands and feet.
Image 2, gnome-g2-stand.png, is the DESIGN reference: exactly its outfit pieces, colours, construction, details and sides, fitted to image 1. Do not copy its standing pose, repainted heads or lowered hands.
Image 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled costume art. Never copy its characters, clothes, palette, anatomy, faces, hair or props.

OUTFIT IDENTICAL IN ALL FOUR FRAMES: round red smock dress with red elbow-length sleeves and one large red FRONT patch pocket; short green shoulder cape with broad scalloped lower edge; cyan leather knee boots; little cyan leather satchel with yellow fastening and diagonal cyan shoulder strap. Match the first/front figure of the design reference: satchel on IMAGE-LEFT hip (character's right), strap rising diagonally to IMAGE-RIGHT shoulder (character's left). Preserve those sides in every frame. Preserve its rounded smock volume, cape length, pocket proportions, satchel flap and fastening, same pieces and details. No extra belt, tools, ornaments, patterns or garments.

CRITICAL PINNING: keep image 1's canvas, blank margins, background, four 384-pixel-wide cells and all original figure positions. Copy HEAD and the WHOLE NECK pixels UNCHANGED from image 1: original outline, skin colours, shading and shape, bald and featureless. No hair, face, hat or added ears. The close neckline sits around the BASE of the neck below the exposed neck pixels; shoulders sit on the guide shoulder line, never dropped and never creating a long bare neck.
Preserve the guide's compact body silhouette, body length and exact leg lengths. Boots wrap the existing short shins and feet; NEVER lengthen legs, boots or body. Match EVERY foot's guide position and sole row exactly. The guide's lowest sole row y=887 is an absolute bottom limit, NOT a shared baseline: raised feet must retain their own higher sole rows. In contact frames retain precisely the guide's unequal forward/back foot elevations, with the forward foot higher than the back foot as drawn. Do not plant both on the same row. Each lifted boot stays attached to its leg by a visible connected shin and foreshortened boot, no floating feet.
Arms and hands stay EXACTLY over the original guide arms and hands: sleeves wrap them, never move them inward or downward. Bare hands retain the original shape, skin pixels and endpoints; hands must never end below the guide's hands. Only loose cloth extends slightly outside the body. Keep all clothing wholly inside each cell with clear margin, nothing clipped.

REAL SECONDARY MOTION: left to right frames 1 contact, 2 passing, 3 opposite contact, 4 passing. The body, arms, hands and feet remain pinned; animate the loose smock hem, cape edge and hanging satchel. Cloth edge displacement must be visibly at least 2-3 ART pixels (16-24 image pixels) between phases, not four identical frozen outfits.
Frame 1: hem and scalloped cape edge sway toward IMAGE-LEFT/trailing leg. Smock hem lifts over forward knee and drops over back leg.
Frame 2: hem and cape return centrally and settle downward; satchel swings image-left one frame late, still attached on its original image-left hip.
Frame 3: hem and cape sway toward IMAGE-RIGHT/trailing leg, with reversed knee lift and dropped trailing hem. Clearly distinct loose silhouette from frame 1.
Frame 4: hem and cape return centrally with a slightly different settling/overshoot contour from frame 2; satchel swings image-right one frame late but remains attached to the SAME anatomical hip and strap. Do not change sides or redesign details.
Keep front pocket sewn to the front of the smock, moving with the cloth. Preserve scallops and garment identity throughout. Far/back arm and leg are clearly ONE FULL CODED PALETTE TONE DARKER than near limbs, following image 1's near/far hierarchy.

RENDERING: 8x8 image-pixel block grid, one art pixel equals one solid 8x8 block, with hard stepped edges, broad flat clean colour clusters and deliberate simple folds. Consistent upper-left light. No blur, antialiasing, gradients, speckle, dithering, fine texture noise, tiny stray pixels or 3D rendering. Near-black #24161f outline and darkest creases. Background perfectly flat exact #FF00FF magenta. No visible grid, text, labels, borders, extra figures, props, ground or floor shadow. Hands bare skin and empty.

ONLY these exact coded colour families, dark to light:
Main smock, sleeves, pocket: #6a1414 #a82424 #d84040 #f08080.
Second garment only if already in design: #14246a #2440a8 #4068d8 #88a8f0.
Accent scalloped cape: #145a1c #249838 #40c858 #90e8a0.
Leather boots, satchel, strap: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal fastening: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the guide's original skin colours, head/neck/hands copied unchanged.
Outline/darkest creases: #24161f. Background: #FF00FF.
Output exactly one edited FRONT walk sheet.


## gnome-g2 walk back, attempt 1

Use case: identity-preserve.
Edit ONLY image 1, body-guide-gnome-walk-back.png. Produce ONLY gnome-g2 "gardener", walk BACK sheet: four rear-facing walk frames on the existing 1536x1024 canvas.
Image 1 is the EDIT TARGET and absolute authority for anatomy, pose, scale, placement, shoulder line, head/neck pixels, arms/hands and feet.
Image 2, gnome-g2-stand.png, is the DESIGN reference: exactly its outfit pieces, colours, construction, details and sides, fitted to image 1. Use its THIRD, BACK-view figure to understand the back of the costume. Do not copy its standing pose, repainted heads or lowered hands.
Image 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled costume art. Never copy its characters, clothes, palette, anatomy, faces, hair or props.

OUTFIT IDENTICAL IN ALL FOUR FRAMES: round red smock dress with red elbow-length sleeves and one large FRONT patch pocket (the front pocket is hidden in these rear views; do NOT draw a pocket on the back); short green shoulder cape with broad scalloped lower edge; cyan leather knee boots; little cyan leather satchel with yellow fastening and diagonal cyan shoulder strap. Match the back figure of image 2: satchel on IMAGE-RIGHT hip (character's right), cyan strap emerging from beneath the cape around the upper centre/left side of the back and descending diagonally toward the IMAGE-RIGHT satchel. Preserve that anatomical side and strap route in every frame. Preserve rounded smock volume, cape length and broad scallops, satchel flap and yellow fastening, same pieces and details. No extra belt, tools, ornaments, patterns or garments.

CRITICAL PINNING: keep image 1's canvas, blank margins, background, four 384-pixel-wide cells and all original figure positions. Copy HEAD and the WHOLE NECK pixels UNCHANGED from image 1: original outline, skin colours, shading and shape, bald and featureless. No hair, face, hat or added ears. The close neckline sits around the BASE of the neck below the exposed neck pixels; shoulders sit precisely on the guide shoulder line, never dropped and never creating a long bare neck.
Preserve the guide's compact body silhouette, body length and exact leg lengths. Boots wrap the existing short shins and feet; NEVER lengthen legs, boots or body. Match EVERY foot's guide position and sole row exactly. The guide's lowest sole row y=887 is an absolute bottom limit, NOT a shared baseline: raised feet must retain their own higher sole rows. In contact frames retain precisely the guide's unequal forward/back foot elevations, with the forward foot higher than the back foot as drawn. Do not plant both on the same row. Each lifted boot stays attached to its leg by a visible connected shin and foreshortened boot, no floating feet.
Arms and hands stay EXACTLY over the original guide arms and hands: sleeves wrap them, never move them inward or downward. Bare hands retain the original shape, skin pixels and endpoints; hands must never end below the guide's hands. Only loose cloth extends slightly outside the body. Keep all clothing wholly inside each cell with clear margin, nothing clipped.

REAL SECONDARY MOTION: left to right frames 1 contact, 2 passing, 3 opposite contact, 4 passing. Body, arms, hands and feet remain pinned; animate the loose smock hem, cape edge and hanging satchel. Cloth edge displacement must be visibly at least 2-3 ART pixels (16-24 image pixels) between phases, not four identical frozen outfits.
Frame 1: hem and scalloped cape edge sway toward IMAGE-LEFT/trailing leg. Smock hem lifts over forward knee and drops over back leg.
Frame 2: hem and cape return centrally and settle downward; satchel swings image-left one frame late, still attached on its original IMAGE-RIGHT hip.
Frame 3: hem and cape sway toward IMAGE-RIGHT/trailing leg, with reversed knee lift and dropped trailing hem. Clearly distinct loose silhouette from frame 1.
Frame 4: hem and cape return centrally with a slightly different settling/overshoot contour from frame 2; satchel swings image-right one frame late but remains attached to the SAME anatomical hip and strap. Do not change sides or redesign details.
Keep the back of the smock free of the hidden front pocket. Preserve scallops and garment identity throughout. Far/back arm and leg are clearly ONE FULL CODED PALETTE TONE DARKER than near limbs, following image 1's near/far hierarchy.

RENDERING: 8x8 image-pixel block grid, one art pixel equals one solid 8x8 block, with hard stepped edges, broad flat clean colour clusters and deliberate simple folds. Consistent upper-left light. No blur, antialiasing, gradients, speckle, dithering, fine texture noise, tiny stray pixels or 3D rendering. Near-black #24161f outline and darkest creases. Background perfectly flat exact #FF00FF magenta. No visible grid, text, labels, borders, extra figures, props, ground or floor shadow. Hands bare skin and empty.

ONLY these exact coded colour families, dark to light:
Main smock and sleeves: #6a1414 #a82424 #d84040 #f08080.
Second garment only if already in design: #14246a #2440a8 #4068d8 #88a8f0.
Accent scalloped cape: #145a1c #249838 #40c858 #90e8a0.
Leather boots, satchel, strap: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal fastening: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the guide's original skin colours, head/neck/hands copied unchanged.
Outline/darkest creases: #24161f. Background: #FF00FF.
Output exactly one edited BACK walk sheet.


## gnome-g2 walk front, attempt 2

Use case: identity-preserve.
Edit image 1 to make a fully clothed small fantasy gnome game sprite sheet. Simply dress all four front-walk figures in the identical outfit from image 2. This is gnome-g2, walk front, attempt 2. Output ONE sheet only.

INPUT ROLES:
1. body-guide-gnome-walk-front.png is the EDIT TARGET: preserve its 1536x1024 canvas, four 384-pixel cells, exact figure scale, positions, poses, anatomy and exposed head/neck/hand pixels.
2. gnome-g2-stand.png is the DESIGN reference: copy exactly its clothing pieces, colours, construction and sides. Use the first/front figure for front details. Do not copy its standing pose or altered head/hand geometry.
3. style-ref-r26.png is STYLE ONLY for readable hand-pixelled costume finish. Do not copy its characters, clothes, proportions, natural palette, faces, hair or props.

OUTFIT: round red smock dress with red elbow-length sleeves, one large red front patch pocket; short green shoulder cape with a broad scalloped lower edge; cyan leather knee boots; small cyan leather satchel with yellow fastening and diagonal cyan strap. The satchel remains on IMAGE-LEFT hip (character's right), the strap rises to IMAGE-RIGHT shoulder (character's left), identically in all four frames. Preserve the reference's pocket size, cape length, scallops, satchel flap and fastening. No redesign, added tools, belts, ornaments or patterns.

EXACT GUIDE PINNING:
Copy the entire bald, featureless HEAD and WHOLE NECK pixels unchanged from image 1, including their contours and colours. No hair, face, hat or new ears. A close neckline wraps the BASE of the neck below its existing pixels. Garment shoulders sit exactly on the guide shoulder line; do not lower shoulders or create a long bare neck.
Preserve the guide's compact body silhouette and exact torso and leg lengths. Never lengthen body, legs or boots. Arms and hands stay precisely over the guide's arms and hands: sleeves wrap them, never move them inward or down. Keep bare hands unchanged, with the same endpoints; never extend hands lower.
Each boot wraps its existing shin and foot. Match EACH individual sole's original row and horizontal position; y=887 is the absolute lowest sole row, not a common baseline. Retain the guide's higher soles where shown. Contact frames keep the forward foot higher than the back foot exactly as drawn, never level both feet. Passing frames preserve the high lifted foot. Connect every lifted foot visibly to its leg through the shin and foreshortened boot; no floating feet.
Far arm and far leg follow the guide's darker limb assignment and are one full coded palette tone darker than near limbs. Only loose cloth and the attached satchel may move beyond the body. Nothing crosses or clips a cell edge.

REAL SECONDARY MOTION:
Left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing. Keep body, shoulders, arms, hands and feet fixed to their individual guide poses. Animate the loose smock hem and cape edge by visibly at least 2-3 ART pixels (16-24 image pixels) between phases.
Frame 1: smock hem and scalloped cape sway toward IMAGE-LEFT, toward the trailing leg. Hem lifts over the forward knee and drops over the back leg.
Frame 2: hem and cape settle centrally; the attached satchel swings image-left one phase late.
Frame 3: hem and cape sway toward IMAGE-RIGHT with the opposite knee lift and trailing drop. Clearly reverse the cloth sway from frame 1.
Frame 4: cloth returns centrally with a distinct settling/overshoot contour from frame 2; satchel swings right one phase late while staying attached to the SAME image-left hip.
The four loose-cloth silhouettes must visibly differ, not be copied frozen costumes. Keep the pocket sewn to the moving smock and preserve identical garment construction, colours and sides.

PIXEL FINISH:
Exact 8x8 image-pixel block grid: each art pixel is a solid 8x8 block, not a drawn grid overlay. Hard stepped edges, broad flat clean clusters, deliberate folds, consistent upper-left light. Near-black #24161f outline and darkest creases. No blur, antialiasing, gradients, speckle, dithering, texture noise, stray tiny pixels or 3D rendering.
Perfectly uniform #FF00FF magenta background. Preserve all empty margins. Bare empty hands. No props, ground, floor shadow, text, labels, borders or extra figures.

ONLY these coded colours, dark to light:
Main smock, sleeves, front pocket: #6a1414 #a82424 #d84040 #f08080.
Second garment, only if present in design: #14246a #2440a8 #4068d8 #88a8f0.
Accent cape: #145a1c #249838 #40c858 #90e8a0.
Leather boots, satchel, strap: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal fastening: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth, only if present in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: original guide skin colours only; original head, whole neck and hands unchanged.
Outline/darkest creases: #24161f. Background: #FF00FF.
Output only the edited four-frame FRONT walk sheet.
