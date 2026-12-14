## o8 stand, attempt 1

```text
Use case: identity-preserve.
Edit image 1, body-guide-stand.png, into outfit o8 "smith", step 1: a single standing sprite sheet. Image 1 is the EDIT TARGET, not a loose pose reference. Image 2, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume readability, upper-left lighting and dark outlines. Do not copy its characters, poses, outfits, faces, hair, props or colours.

Keep the target canvas exactly 1536x1024. Preserve all three mannequins at their exact original size, position, anatomy and pose: FRONT on the left, SIDE facing RIGHT in the middle, BACK on the right. Keep the arms hanging exactly where the guide puts them and every hand and foot pinned to its original location. Do not recenter, resize, spread the feet, bend the arms, or adopt hand-on-hip poses. Clothes may extend slightly outside the body. Preserve the one-art-pixel gap between trouser legs below the apron wherever the guide shows one.

Dress all three views in the SAME new smith outfit, consistent construction and details shown correctly in each orientation:
- Short-sleeved work tunic in the SECOND garment BLUE family, close neckline, short sleeves ending above the elbows, bare forearms between sleeves and wrist guards.
- Heavy LEATHER CYAN bib apron, from chest to knee, with a neck strap and waist ties. A broad simple bib, weighty flat apron panel, a few deliberate large fold clusters, straight hanging hem at knee height. The apron is on the FRONT of the body: in profile show its thickness and front panel; on the back show the blue tunic, neck strap and tied waist straps, not a second full apron panel.
- Thick CYAN leather wrist guards, with hands completely bare skin, not gloves.
- Broad CYAN leather belt with empty tool loops, NO tools; restrained YELLOW metal buckle/hardware.
- Sturdy MAIN garment RED trousers tucked into heavy CYAN leather boots. Feet and soles remain at the guide positions.
- A rolled GREEN cloth tied closely around the BASE of the neck. Seat its upper edge at the base of the exposed neck on the garment/shoulder side, with a compact tied end, so the entire original exposed neck remains visible and untouched. No open or low neckline, no exposed chest opening. The apron neck strap likewise stays below the unchanged exposed neck boundary.
Neutral relaxed standing, cloth hangs with weight. No wind or walking motion.

CRITICAL UNCHANGED REGIONS: copy the guide's entire bald HEAD and whole exposed NECK exactly, including their original outlines, skin-colour blocks and shape; do not redraw, add, shade, cover, shorten or lengthen any of them. No hair, face, eyes, beard, hat or headwear. Preserve guide skin on exposed arms and hands. Hands stay bare, relaxed, at their original coordinates. No props, no ground, no floor shadow.

Render clean modern hand-pixelled art on the guide's strict 8x8 image-pixel block grid (one art pixel = one solid 8x8 block, aligned to the canvas origin). Hard square stepped edges, flat solid clean colour clusters, crisp deliberate folds and one consistent upper-left light. No blur, gradients, antialiasing, tiny subgrid details, mottling, texture, speckle, dithering or stray pixels. Use near-black #24161f for clothing outlines and darkest creases. Background is uniformly flat exact #FF00FF magenta everywhere outside the sprites, with no text, labels, borders or extra objects.

ONLY use these exact coded colours for new clothing, dark to light:
Main garment RED trousers: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE tunic: #14246a #2440a8 #4068d8 #88a8f0.
Accent GREEN rolled neck cloth: #145a1c #249838 #40c858 #90e8a0.
Leather CYAN apron, neck strap, waist ties, wrist guards, belt, empty loops and boots: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal YELLOW buckle/hardware: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if needed: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the guide's original skin colours, with head and neck pixels unchanged.
Outlines/darkest creases: #24161f. Background: #FF00FF.
No other colour families or natural brown leather. Deliver only this one three-view standing sheet.
```

## o8 walk front, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1, body-guide-walk-front.png, directly. Deliver ONLY outfit o8 "smith", walk FRONT sheet, four frames in the existing left-to-right order. Image 1 is the EDIT TARGET, not merely a pose suggestion. Image 2, o8-stand.png, is the DESIGN reference: exactly that outfit, same pieces, colours, construction, details and their sides. Image 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume readability, upper-left lighting and dark outlines. Do not copy its outfits, characters, hair, faces, props or palette.

Preserve image 1's 1536x1024 canvas, framing, spacing, and all four mannequins' exact original size, body silhouette, anatomy, poses and positions. Frames are 1 contact, 2 passing, 3 opposite contact, 4 passing. Dress the guide in place. Feet and hands remain pinned to their original coordinates, including each lifted foot. Do not substitute standing poses from image 2. Only loose clothing may extend outside the guide silhouette.

Copy the FRONT outfit from image 2 consistently into every front-facing walk frame:
- Blue short-sleeved work tunic, sleeves ending above bare forearms.
- Heavy cyan leather apron, chest bib to knee, with two cyan neck-strap segments and the same two yellow square bib fasteners.
- Broad cyan belt, central rectangular yellow buckle with dark cyan centre, paired empty cyan tool loops in their reference positions, no tools.
- Cyan leather wrist guards on both wrists; hands completely bare skin.
- Sturdy red trousers tucked into heavy cyan boots.
- Rolled green cloth close around the BASE of the neck, with its compact knot and short ends on SCREEN RIGHT, matching the front view of image 2 in every frame. Never mirror or swap sides. Neck strap, bib, buckle, loop count and placement remain the same.
- Same rear waist ties as the design reference: attached behind the waist, with only naturally exposed tips showing at the sides when they swing. No invented front sash, pouch or extra garment.
Preserve the reference's broad apron silhouette and simple stepped fold language while animating its weight. Do not copy the reference's raster texture or off-palette colours.

REAL SECONDARY MOTION IS ESSENTIAL: draw four genuinely different apron shapes, with hem and loose tie-tip offsets at least 2-3 ART PIXELS (16-24 image pixels), clearly readable at native sprite scale. Frame 1: apron hem sways LEFT toward the trailing leg, lifted above the forward screen-right knee and lower over the trailing screen-left leg. Frame 2: hem settles centred, with a different lower fold shape; rear tie tips lag LEFT. Frame 3: apron hem sways RIGHT toward the trailing leg, lifted above the forward screen-left knee and lower over the trailing screen-right leg. Frame 4: hem settles centred with the opposite residual fold/overshoot from frame 2; rear tie tips lag RIGHT. In frames 1 and 3, tie tips follow the preceding centred phase rather than matching the hem instantly. Apron remains one continuous heavy leather panel with attached bib and belt; do not make a split skirt or duplicate frozen panel. Keep its upper attachment stable while the lower panel bends and sways. All motion is clothing motion over the unchanged walk guide.

Follow the guide's far/near limb assignments: FAR LEG AND FAR ARM must be visibly ONE FULL PALETTE TONE DARKER than their near counterparts, including corresponding sleeve/guard/trouser/boot regions. Retain the guide skin colours on bare areas. Each lifted boot remains physically joined to its shin and trouser leg, with a continuous foreshortened ankle: no magenta break, no detached floating feet. Keep the guide's exact hand and foot positions.

CRITICAL UNCHANGED REGIONS: preserve image 1's ENTIRE bald HEAD and WHOLE exposed NECK in every frame exactly, with original silhouette, original outline and original skin-colour blocks. Do not regenerate, shade, resize, move, shorten or cover those pixels. No hair, face, eyes, beard, hat or headwear. The close green neckline sits at the BASE of the neck on the shoulder/garment side, BELOW the original exposed-neck boundary, not across the neck. No low or open neckline. Bare hands and exposed skin remain as in the guide. No props, no ground, no floor shadow.

Render strict pixel art on the guide's aligned 8x8 IMAGE-PIXEL block grid: one art pixel is a SOLID 8x8 square, aligned to canvas origin. Hard stepped edges and flat clean colour clusters, no antialiasing, blur, gradients, texture, speckle, dithering, subgrid details or stray pixels. Use #24161f near-black outlines and darkest creases. Background uniformly exact #FF00FF magenta. No text, labels, borders or additional objects.

Use ONLY the following exact coded colours for clothing, dark to light:
Main garment RED trousers: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE tunic: #14246a #2440a8 #4068d8 #88a8f0.
Accent GREEN rolled neck cloth: #145a1c #249838 #40c858 #90e8a0.
Leather CYAN apron, straps, waist ties, wrist guards, belt, empty loops and boots: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal YELLOW buckle and bib hardware: #6a5a0c #b09818 #e0c830 #f8ec90.
Allowed white cloth family only if already present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide skin colours. Outlines/darkest creases: #24161f. Background: #FF00FF.
No natural brown leather or other colours. Deliver only this four-frame FRONT walking sheet, with the identical reference outfit and clearly different moving apron hems.
```


## o8 walk back, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1, body-guide-walk-back.png. It is the actual edit target, not a loose pose reference. Produce ONLY outfit o8 smith WALK BACK: one 1536x1024 sheet with its four existing back-facing walk frames, in the same order and exact positions. Image 2, o8-stand.png, is the authoritative DESIGN reference: exactly its outfit pieces, coded colours, details and sides. Its RIGHTMOST figure is the back-view design to animate. Image 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled forms, crisp clusters and deliberate folds; copy none of its outfits, hair, faces, props or colours.

LOCK THE GUIDE: retain the exact canvas, mannequin size, body silhouette, frame placement, anatomy and walking poses. All four figures face away. Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing. Keep hands and feet at the guide coordinates; do not replace them with a standing pose. Copy the guide's entire bald HEAD and whole exposed NECK unchanged, including skin blocks and outlines; no redrawing or coverage of these regions. No hair, face, beard, hat or headwear. Hands remain bare skin, never gloves. Preserve the exposed arms and hand shapes. Only clothing can extend modestly beyond the body. A lifted foot MUST remain joined to its shin with a continuous foreshortened boot; no detached or floating feet. Retain the guide's leg separation.

IDENTICAL O8 DESIGN IN EVERY FRAME, based specifically on image 2's back view:
Blue short-sleeved work tunic, sleeves above elbows, tunic back visible down over the hips; red sturdy trousers tucked into heavy cyan boots; thick cyan leather wrist guards with bare hands; broad cyan belt with the same empty tool loops, no tools. The heavy cyan leather apron is a FRONT bib apron with neck strap and waist ties, chest to knee: viewed from behind the BLUE tunic back is exposed, NOT replaced by a cyan rear apron. Preserve the cyan apron edges where visible around the sides; its weighty hem swings around the legs. Two broad cyan waist-tie tails hang from the rear centre of the belt, matching the design reference. Preserve its belt-loop arrangement and hardware placement; do not add a buckle to the centre back. The rolled GREEN neck cloth has its compact tied ends on SCREEN RIGHT in this back view, exactly as the reference back figure shows; do not mirror or alternate their side between frames. Set the close high neckline and green roll directly at the BASE of the neck on the garment side, below the unchanged exposed neck. No low or open neckline. Keep all pieces, proportions, colours and attachments consistent across four frames.

REAL SECONDARY MOTION, clearly visible at sprite scale:
Move the loose apron hem and lower tunic edge sideways toward the trailing leg: frame 1 displaced LEFT by 2-3 art pixels (16-24 image pixels), frame 2 settling near centre, frame 3 displaced RIGHT by 2-3 art pixels, frame 4 near centre with a different settling fold. Lift the apron edge over the forward knee and drop it over the back leg, preserving heavy leather weight; the side glimpses must change, without inventing a rear apron. Animate the two rear cyan waist ties with one-frame lag: frame 1 trailing toward screen RIGHT from the preceding cycle, frame 2 swinging LEFT, frame 3 passing near centre, frame 4 swinging RIGHT. Keep the knot anchored at the rear belt; vary the tails' angle, bend and tips by at least 2-3 art pixels between frames. Do not copy-paste the same hanging tails or hem in four poses. Garment motion must be visible in silhouette, not merely changed shading. Body, head, neck, hands and feet do not move away from the guide. Follow the guide's limb depth: far arm and far leg, including sleeve/guard/trouser/boot, one full palette tone darker than corresponding near limb.

STRICT PIXEL ART: every art pixel is a uniform 8x8 image-pixel square aligned to the canvas origin. Hard stepped edges, clean flat solid clusters, restrained large folds and one upper-left light. No blur, antialiasing, gradients, noisy texture, mottling, speckle, single stray pixels or dithering. Near-black #24161f clothing outlines and darkest creases. Keep the entire background uniformly exact #FF00FF magenta. No ground, floor shadow, props, tools, text, frame labels, borders or extra objects.

Use ONLY these exact coded colour families for the clothing (dark to light), with no sampled near-colours from the references:
Main RED trousers: #6a1414 #a82424 #d84040 #f08080.
Second BLUE tunic: #14246a #2440a8 #4068d8 #88a8f0.
Accent GREEN rolled neck cloth: #145a1c #249838 #40c858 #90e8a0.
Leather CYAN apron, straps, waist ties, wrist guards, belt, loops and boots: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal YELLOW existing hardware only: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already present: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide skin colours. Outline: #24161f. Background: #FF00FF.
Preserve the guide's head and whole neck exactly, despite any head/neck differences in the design reference. Return only the finished four-frame back walk sheet.
```


## o8 walk side, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 into outfit o8 "smith", step 2: ONLY the four-frame right-facing WALK SIDE sheet. Image 1 (body-guide-walk-side.png) is the EDIT TARGET and exact pose/canvas template. Image 2 (o8-stand.png) is the DESIGN reference: reproduce that exact outfit, pieces, proportions, colours, construction and details on the same anatomical sides. Its middle right-facing profile is the authority for visible detail placement. Image 3 (style-ref-r26.png) is STYLE ONLY for confident hand-pixelled clusters, readable costume folds and upper-left light; do not copy any character, outfit, face, hair, prop or palette from it.

Keep the exact 1536x1024 canvas, all four original figure positions and sizes, and the original frame order: 1 contact, 2 passing, 3 opposite contact, 4 passing. All face RIGHT. Do not copy the standing poses from image 2. Treat image 1 as locked anatomy under new clothes. Copy every bald HEAD and the WHOLE exposed NECK from image 1 unchanged, including silhouette, outline, skin colours and shading blocks. No face, hair, beard, hat or headwear. Do not redraw, shorten, cover or move head or neck. Preserve body silhouette, joints, limbs, hands and feet at the exact guide coordinates. Bare hands and all exposed skin remain the guide's skin. Clothing can extend slightly outside the body; only loose cloth moves. Boots must follow each guide foot's orientation and position, including the raised bent feet in passing frames. Connect every boot continuously to its own trouser shin; no floating or detached feet.

Exact smith outfit from image 2, identical in every frame:
- BLUE short-sleeved work tunic, sleeves above the elbow, with the same long lower tunic section visible behind the apron in profile.
- Heavy CYAN leather chest-to-knee bib apron, neck strap and waist ties, matching the design reference's broad bib, long front panel, outline and restrained angular fold construction. Keep the apron on the FRONT/right side of the right-facing torso, never a full rear apron. Preserve the reference apron proportions while letting its lower section swing.
- Broad CYAN belt with the same empty tool loops; YELLOW rectangular buckle at the front and YELLOW apron strap hardware. No tools, no props, no added pouch.
- Thick CYAN leather wrist guards around wrists, hands entirely bare skin, not gloves.
- Sturdy RED trousers tucked into heavy CYAN boots, same boot construction as the reference.
- Compact rolled GREEN neck cloth tied at the base of the neck. Use the reference profile placement: short tied green ends visible at the rear/left of the right-facing shoulders; cyan apron neck strap on the front/right with yellow hardware. Do not mirror these details between frames. The neckline must fit closely around the BASE of the neck on the garment side of the boundary, leaving the WHOLE original exposed neck untouched. No low or open neckline, no added exposed chest.

REAL SECONDARY MOTION, clearly different across all four frames, not a frozen apron pasted four times:
Use one art pixel = 8 image pixels. Relative to the torso, vary loose apron hem and waist-tie ends by at least 2-3 art pixels (16-24 image pixels) between phases. Keep the apron bib, belt and strap anchored to the body.
Frame 1 contact: heavy apron lower panel sweeps backward/LEFT, hem lifted, opens around forward thigh; rear waist-tie ends trail left.
Frame 2 passing: apron drops closer to vertical and its hem moves slightly forward/RIGHT relative to frame 1 by at least 3 art pixels; waist ties drop with a delayed swing, not the same outline as frame 1.
Frame 3 opposite contact: apron again trails LEFT, but give its fold and hem a distinct deeper trailing/lifted shape, at least 2 art pixels different from frame 1; waist-tie tips trail with their own delayed shape.
Frame 4 passing: apron settles downward with a small forward overshoot, distinct from frame 2 by at least 2 art pixels at the hem; waist-tie ends swing slightly forward or hang at a different angle. Maintain weight: this is thick leather, not a floating cape. The blue loose tunic hem can respond subtly too. Add no cape, sash or new garment.
Legs and arms alternate exactly as the guide shows. The FAR leg and FAR arm, including their clothes/boots/guard, are one full palette tone darker than the near equivalents; follow which guide limbs are dark in each frame rather than assuming the frontmost foot is always near. Keep skin darker only where the original guide has the far skin.

Clean modern hand-pixelled sprite art, strict 8x8 image-pixel grid aligned to canvas origin. Every art pixel is a uniform solid 8x8 square; use hard square stepped edges and large flat clean colour clusters. Crisp near-black #24161f outline and darkest creases. No antialiasing, soft edges, gradients, texture, mottling, speckle, dithering, single stray pixels or subgrid details. Do not reproduce image 2's incidental texture, colour drift or altered head/neck; use it for the outfit design. Background everywhere outside sprites is solid exact #FF00FF magenta. No ground, floor shadow, text, frame labels, borders or extra objects.

ONLY these exact coded colours for new clothing (dark to light):
RED main/trousers: #6a1414 #a82424 #d84040 #f08080.
BLUE second/tunic: #14246a #2440a8 #4068d8 #88a8f0.
GREEN accent/neck cloth: #145a1c #249838 #40c858 #90e8a0.
CYAN leather/apron, neck strap, waist ties, belt, loops, wrist guards and boots: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal/buckle and hardware: #6a5a0c #b09818 #e0c830 #f8ec90.
WHITE cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the edit guide's original skin colours, with head and whole neck unchanged.
Outline/darkest creases: #24161f. Background: #FF00FF.
Deliver only this one four-frame walk SIDE sheet.
```
