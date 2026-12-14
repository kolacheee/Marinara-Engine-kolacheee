
## o6 stand, attempt 1

```text
Use case: identity-preserve / clothing edit.
Create ONLY outfit o6 "tunic", step 1: a single standing sprite sheet.

INPUT ROLES:
Image 1, body-guide-stand.png, is the IMAGE TO EDIT. Preserve its exact 1536x1024 canvas, composition, mannequin positions, scale, anatomy, poses, bare hands, heads, and complete necks.
Image 2, style-ref-r26.png, is STYLE ONLY: use its confident hand-pixelled costume shapes and readable folds. Do not copy its characters, poses, clothing designs, faces, hair, props, or colours.

EDIT IMAGE 1 IN PLACE:
Dress all three mannequins in the identical new outfit, shown FRONT on the left, strict SIDE facing RIGHT in the middle, and BACK on the right. Keep all existing blank space, including the large empty right margin. Do not recenter, resize, space out, rotate, reposition, or redraw the mannequins. Keep arms hanging exactly where the guide places them, hands at the same coordinates, and feet planted at the same guide coordinates. No hand-on-hip pose. Clothing can extend slightly beyond the body. Preserve the existing gap between the legs wherever exposed.

O6 DESIGN, CONSISTENT ACROSS ALL THREE VIEWS:
- Knee-length red tunic, long sleeves, slits at BOTH side seams. The hem reaches the knees and hangs naturally with weight; clearly readable side slits, no open coat front. Modest close high neckline at the very base of the neck.
- Fitted blue leggings visible through the side slits and between the tunic hem and boot tops.
- Soft cyan leather knee boots with clearly folded-over tops, matching on both legs.
- Long green scarf wrapped ONCE snugly around the BASE of the neck at the shoulder/garment line. Both ends hang down the FRONT of the tunic to the waist, two distinct flat cloth tails. The back view shows only the wrap, not front tails transplanted to the back. Keep the ENTIRE existing skin neck exposed and unchanged: the scarf and neckline sit immediately below it on the upper torso, never cover or replace neck pixels.
- Narrow cyan leather waist belt with a small cyan pouch and small yellow metal buckle. Keep pouch placement anatomically consistent across front, right-facing side, and back.
- Relaxed standing cloth: simple broad vertical folds, slight sleeve creases at the elbows, no wind or walking motion.

STRICT PRESERVATION:
Leave each existing bald featureless HEAD and the WHOLE NECK completely untouched, including their pixels, colours, contours, sizes, and positions. No hair, face, eyes, ears added, hats, head accessories, or skin repainting. Keep hands bare guide skin, relaxed and at their original positions. No gloves, weapons, tools, held items, extra props, ground, ground line, floor shadow, text, labels, borders, or watermark.

PIXEL TECHNIQUE:
Every art pixel must be a uniform 8x8 block of image pixels aligned to the original guide grid. Hard stair-step edges; clean large flat colour clusters and sparse deliberate folds. No antialiasing, blur, gradients, soft shading, speckles, texture noise, dithering, or isolated tiny sub-grid detail. Near-black #24161f outlines and darkest creases. One consistent upper-left light represented only by flat palette clusters. Flat solid exact #FF00FF magenta background throughout.

EXCLUSIVE CODED PALETTE, dark to light:
Main tunic RED: #6a1414 #a82424 #d84040 #f08080.
Second garment / leggings BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent / scarf GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather / boots, belt, pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth, only if needed: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the existing guide skin colours, preserved unchanged.
Outline / deepest creases: #24161f.
Background: #FF00FF.
No additional colours. The coded colours are intentional; do not substitute natural leather browns or the reference image's palette.

Return one edited standing sheet, not a walk sheet or a redesign of the guide.
```

## o6 walk front, attempt 1

```text
Use case: identity-preserve / clothing edit.
Create ONLY outfit o6 "tunic", step 2: one FRONT WALK sprite sheet with four frames. Edit image 1 in place.

INPUT ROLES:
Image 1: body-guide-walk-front.png is the IMAGE TO EDIT, the authoritative pose and anatomy guide. Keep its exact 1536x1024 canvas, four mannequin positions and scales, and all blank margins.
Image 2: o6-stand.png is the DESIGN reference. Dress all four walk frames in exactly its outfit: same pieces, colours, construction, details, and anatomical sides. Its leftmost FRONT view controls front details. Do not copy its standing pose.
Image 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled shapes, rich readable costume folds and flat clean clusters. Do not copy its outfits, characters, colours, faces, hair, hats, props or poses.

EXACT O6 OUTFIT:
Knee-length red tunic with long sleeves and slits at BOTH side seams; retain the design's sleeve creases, simple hem and front construction. Fitted blue leggings. Soft cyan leather boots with broad folded-over tops matching the design. Narrow cyan leather belt with a small central yellow buckle and ONE small cyan flap pouch on the wearer's RIGHT hip, therefore viewer's LEFT in EVERY front frame. Keep that pouch on its original side as it swings. A green scarf wraps once close around the BASE of the neck, with TWO distinct broad green ends hanging down the FRONT to the waist. The scarf is the same width, length and construction as the reference; do not turn it into a cape or add tails behind the body. The scarf and close neckline sit on the upper torso just BELOW the original neck; never cover the guide's exposed neck pixels. No extra trims, ornaments, straps, buttons, gloves or props.

BODY AND SKIN ARE PINNED:
Retain image 1's exact body anatomy, silhouette underneath clothes, head and whole neck, arm and leg poses, hand coordinates, foot coordinates, scale and spacing. Only clothing is added and loose cloth moves. Do not replace guide heads with design-reference heads. Leave all four HEADS and the ENTIRE NECKS bald, featureless and untouched, preserving their original colours, shading, contours and positions. No hair, face, eyes, hat or head accessories. Hands remain bare guide skin and unchanged in shape and position. Clothing may extend slightly outside the body. Do not move or stretch limbs to make room for clothes. Boots enclose the guide feet at their exact original coordinates; each lifted foot must visibly connect to its shin through a continuous foreshortened boot, never float detached below a hem.

REAL SECONDARY MOTION, READABLE ACROSS THE FOUR FRAMES FROM LEFT TO RIGHT:
1 = contact, 2 = passing, 3 = opposite contact, 4 = opposite passing.
The tunic hem and slit flaps sway LEFT in frame 1, return toward CENTRE in frame 2, sway RIGHT in frame 3, return toward CENTRE in frame 4. Move loose hem edges by at least 2-3 ART PIXELS (16-24 image pixels) relative to the body between frames, clearly visible, not four copies of the standing tunic. At contact the slit flaps part over the forward thigh/knee; lift the hem over the forward knee and drop it over the back leg. Passing frames settle and close with natural weight; maintain the same tunic length and construction. The two FRONT scarf ends swing with delayed motion, one frame behind the hem: frame 1 near centre with a slight rightward residual curve, frame 2 clearly left, frame 3 near centre with a slight leftward residual curve, frame 4 clearly right. Their lower ends visibly move at least 2-3 art pixels between adjacent frames. Keep their attachment points fixed on the chest and make both ends readable. The small belt pouch also swings one frame late, subtly, while remaining attached on viewer-left. Sleeves follow the pinned arms with broad elbow folds, not altered hand positions.
Identify the far arm and far leg from the guide pose and existing darker shading in EACH frame. Shade their garments ONE FULL CODED PALETTE TONE DARKER than the corresponding near limb; alternate appropriately with the walk. Maintain clear connected shin/boot forms, including the raised viewer-left foot in frame 2 and raised viewer-right foot in frame 4.

PIXEL TECHNIQUE AND PALETTE:
Every art pixel is a uniform 8x8 image-pixel square aligned to the original guide grid. Hard stair-step edges, large flat clean colour clusters, sparse deliberate folds. No blur, gradients, antialiasing, soft 3D shading, speckle, dithering, grain, texture noise, or tiny sub-grid detail. Use near-black #24161f for outlines and darkest creases. One consistent upper-left light shown only by flat coded tones. Background is solid exact #FF00FF magenta across the entire canvas.
Use ONLY these coded colour families (dark to light):
Main tunic RED: #6a1414 #a82424 #d84040 #f08080.
Leggings BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Scarf GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather boots, belt, pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already present in the design only: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: the original guide skin colours only, preserved unchanged.
Outline and deepest creases: #24161f. Background: #FF00FF.
No additional colours; do not reproduce the design reference's compression or fine colour noise.

No ground, floor shadow, ground line, held objects, props, text, frame labels, borders or watermark. Return one edited four-frame FRONT walk sheet only. Preserve the original guide composition exactly.
```

## o6 walk side, attempt 1

```text
Use case: identity-preserve / clothing edit.
Make ONLY outfit o6, step 2, the WALK SIDE sheet: one 1536x1024 image with the four right-facing walk frames from image 1.

INPUT ROLES:
Image 1: body-guide-walk-side.png is the IMAGE TO EDIT. Edit this existing sheet in place, retaining its exact canvas, frame layout, mannequin scale, pose and position.
Image 2: o6-stand.png is the exact OUTFIT DESIGN reference. Transfer precisely its pieces, silhouettes, colours, construction and anatomical sides to all four moving bodies. The middle right-facing profile is the main design reference for this side sheet; front and back clarify construction. Do not copy its standing pose.
Image 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled shapes, deliberate folds, hard outlines and readable costume detail. Do not borrow its characters, clothes, hair, faces, props or colours.

DRESS THE FOUR EXISTING GUIDE BODIES:
Identical red knee-length tunic with long sleeves and slits at BOTH side seams; same red sleeve cuffs and tunic hem construction as image 2. Fitted blue leggings. Same soft cyan leather boots with broad folded-over tops. Same long green scarf wrapped once, snugly around the base of the neck, with TWO ends attached at the FRONT and reaching the waist. Both tails remain front-attached even when they swing or overlap in profile. Same narrow cyan belt, small yellow metal buckle at the front and small cyan flap pouch on the wearer's RIGHT hip (viewer-left in the standing front, viewer-right in the standing back); preserve the profile reference's pouch position on that anatomical side, allowing arm occlusion. Do not move the pouch to the opposite hip. Keep all design elements consistent in all four frames.

REAL SECONDARY MOTION, READABLE AT SPRITE SCALE:
Walking direction is RIGHT. Frames from left to right are 1 contact, 2 passing, 3 opposite contact, 4 passing. Preserve every body pose exactly as in image 1.
- Frame 1: red loose tunic flaps trail backward to the LEFT and lift behind; side slit opens around the forward thigh. Green front scarf tails bend/trail left, their tips displaced backward by at least 3 art pixels (24 image pixels) from their resting line.
- Frame 2: tunic hem drops closer to the legs and the slits close; scarf tails settle mostly downward, with a small forward overshoot. Its cloth outline must visibly differ from frame 1 by 2-3 art pixels (16-24 image pixels).
- Frame 3: opposite contact. Tunic flaps again open over the newly forward thigh and trail left; give this opposite stride a visibly different flap contour and hem lift from frame 1, at least 2 art pixels. Scarf tips trail left at a different height/bend from frame 1, by at least 2 art pixels.
- Frame 4: cloth settles after the second contact; hem falls and scarf tips overshoot slightly to the RIGHT. Make its hem and scarf-tip silhouette visibly different from frame 2 by at least 2 art pixels.
Show four distinct cloth states with believable inertia and weight, not the same static hem and scarf copied onto four leg poses. Only loose cloth moves independently. The tunic remains a side-slit pullover tunic, never an open-front coat. Preserve scarf length, two ends, garment pieces and their sides throughout the cycle.

PINNED GUIDE AND SKIN:
Keep all mannequin anatomy, body silhouettes beneath clothing, feet, hands, heads and complete necks at the exact original coordinates. Clothing may extend slightly outside the body and loose tunic/scarf can swing; no pose redraw, recentering, resizing, spacing changes or standing-pose substitution. Hands stay bare skin, in the same shapes and positions. Far arm and far leg, including sleeve, legging and boot, must be one full palette tone darker than the near limbs, matching which limbs are darker in the guide.
In passing frames 2 and 4, keep the lifted foot attached to its leg with continuous connected shin, ankle and foreshortened boot. Never a floating shoe or detached foot. Preserve all foot positions, orientations and ground clearance.

LEAVE THE HEAD AND THE ENTIRE NECK BALD AND UNTOUCHED:
Preserve their original pixels, skin colours, edges and contours exactly. No hair, face, eyes, hat, added ear or head accessory. Scarf wrap and close neckline sit immediately BELOW the existing whole neck, on the top of the tunic at the base of the neck; no scarf on the neck and no low/open neckline. Do not reproduce any neck coverage or head drift from the design reference. No gloves, held props, weapons, tools, ground, floor, ground line, floor shadows, labels, frame dividers, text or watermark.

PIXEL TECHNIQUE AND EXACT CODED COLOURS:
Use an aligned 8x8 image-pixel block grid: every art pixel is a uniform solid 8x8 square. Hard stair-step edges, flat clean clusters, sparse deliberate folds, upper-left lighting through discrete palette shapes. No blur, antialiasing, gradients, painterly shading, texture, speckle, dithering, isolated sub-grid pixels or noise. Flat solid exact #FF00FF magenta background. Near-black #24161f outline and deepest creases.

Use ONLY these coded colour families, dark to light; match the design's family assignments:
Tunic RED: #6a1414 #a82424 #d84040 #f08080.
Leggings BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Scarf GREEN: #145a1c #249838 #40c858 #90e8a0.
Boots, belt, pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth family only if already part of the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's unchanged skin colours.
Outline: #24161f. Background: #FF00FF.
Do not sample the design reference's off-palette colour noise; preserve its coded colour assignments using these exact swatches.

Return exactly one edited WALK SIDE sheet with all four frames, not a standing, front or back sheet.
```

## o6 walk back, attempt 1

```text
Use case: identity-preserve / clothing edit.
Make ONLY outfit o6, step 2, the WALK BACK sheet: one 1536x1024 image with the four BACK-VIEW walk frames from image 1. Edit image 1 in place.

INPUT ROLES:
Image 1: body-guide-walk-back.png is the IMAGE TO EDIT and the authoritative body/pose guide. Keep its exact canvas, four mannequin positions, scale, pose, anatomy and blank margins.
Image 2: o6-stand.png is the exact OUTFIT DESIGN reference. Transfer precisely its pieces, colours, construction, details and anatomical sides to all four walking bodies. Its rightmost BACK view controls the back design; front and profile clarify construction. Do not copy its standing pose.
Image 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled shapes, deliberate folds, hard outlines and rich readable costume detail. Do not borrow its characters, clothes, colours, hair, faces, hats, props or poses.

EXACT O6 DESIGN, IDENTICAL IN ALL FOUR FRAMES:
Red knee-length pullover tunic with long sleeves and slits at BOTH side seams; same red cuffs, simple hem and back folds as image 2. Fitted blue leggings. Same soft cyan leather boots with broad folded-over tops. Same narrow cyan belt and ONE small cyan flap pouch on the wearer's RIGHT hip, therefore viewer's RIGHT in every back frame. Preserve that anatomical side when it swings. Yellow buckle is at the FRONT, hidden from this back view; do not add a back buckle.
The same green scarf wraps once close around the BASE of the neck. Its TWO long ends hang down the FRONT to the waist, as in the standing design. Back view principally shows the compact green wrap, never green tails pasted down the back or a new cape. Animate the front-attached tails with natural sideward swing; only their tips/edges may peek around the silhouette when actually visible, otherwise correctly occlude them behind the torso. Do not relocate their attachment points to make them visible.
The close neckline and scarf wrap sit on the upper torso immediately BELOW the entire existing neck. Keep every original neck skin pixel exposed, not covered. Same garments, same dimensions, same colour assignments, same details and sides in all frames. No extra ornaments, straps, buttons, gloves or props.

REAL SECONDARY MOTION, CLEARLY VISIBLE AT SPRITE SCALE:
From left to right: frame 1 contact, frame 2 passing, frame 3 opposite contact, frame 4 opposite passing.
- Frame 1: tunic hem and loose side-slit flaps sway LEFT toward the trailing leg; lift the hem over the forward knee and drop it over the back leg. Slit flaps part over the forward thigh. Hem edge displacement is at least 3 art pixels (24 image pixels) from its centred resting contour.
- Frame 2: hem settles toward CENTRE and slits close with weight. Distinguish the contour from frame 1 by at least 2-3 art pixels (16-24 image pixels).
- Frame 3: hem and slit flaps sway RIGHT toward the other trailing leg, at least 3 art pixels from centre. Lift over the newly forward knee and drop over the back leg; flaps part around that forward leg.
- Frame 4: hem settles toward CENTRE with a small overshoot and different fold/hem heights from frame 2, at least 2 art pixels at the loose edge. Do not duplicate frame 2.
Scarf ends and pouch have a one-frame delay: frame 1 residual rightward motion, frame 2 leftward swing, frame 3 residual leftward motion, frame 4 rightward swing. Front-attached scarf tips move at least 2-3 art pixels where visible, while respecting back-view occlusion. The pouch swings from its fixed viewer-right belt attachment, never changes hips or detaches. Preserve scarf length, tunic construction and belt position. Sleeves bend and crease around the guide arms. Four genuinely distinct loose-cloth states, not one frozen outfit pasted onto four leg poses.

BODY, HEAD, NECK, HANDS AND FEET ARE PINNED TO IMAGE 1:
Keep the exact underlying body silhouettes, poses, all hand and foot coordinates, scale and spacing. Only clothing is added and loose cloth moves. Clothing may extend slightly outside the body. Do not resize, recenter, rotate, reposition, lengthen limbs or substitute standing anatomy.
Leave all four HEADS and the WHOLE NECKS bald, featureless and completely untouched: retain original pixels, colours, contours, sizes and positions. No hair, face, eyes, hat, head accessory or skin repainting. Keep hands bare guide skin with original shapes and positions.
Boots enclose the guide feet exactly where they are. Every raised foot stays visibly attached to its leg by a continuous shin, ankle and foreshortened boot. Never a floating shoe, detached foot, separated toe, or magenta gap across an ankle. Do not turn lifted feet into planted feet.
Identify the far arm and far leg from the guide's pose and existing darker shading in each frame. Render their sleeve, legging and boot ONE FULL CODED PALETTE TONE DARKER than the corresponding near limb, alternating correctly with the guide.

STRICT PIXEL TECHNIQUE:
Every art pixel must be a uniform 8x8 image-pixel square aligned to the guide's grid. Hard stair-step edges, large flat clean colour clusters, sparse deliberate folds. Upper-left light expressed only through discrete palette shapes. No blur, gradients, antialiasing, soft 3D shading, speckle, dithering, grain, texture noise, isolated tiny pixels or sub-grid details. Near-black #24161f outline and darkest creases. Background is flat solid exact #FF00FF magenta everywhere.

EXCLUSIVE CODED PALETTE, dark to light:
Main tunic RED: #6a1414 #a82424 #d84040 #f08080.
Leggings BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Scarf GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather boots, belt, pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal if visible from the existing design only YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already present in the existing design only: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide skin colours, preserved unchanged.
Outline and deepest creases: #24161f. Background: #FF00FF.
No additional colours. Do not reproduce the design/style reference's fine colour noise or off-palette shades.

No ground, floor, floor shadow, ground line, held objects, props, text, frame labels, borders or watermark. Return exactly one edited four-frame BACK walk sheet only, preserving image 1's composition.
```
