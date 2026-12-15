## tall-o6 stand, attempt 1

Use case: identity-preserve.
Make one image EDIT of input image 1, the tall standing body guide. Output a single 1536x1024 standing sprite sheet. Dress the three existing mannequins in outfit o6 from input image 2, fitted to the TALL body, preserving the original guide exactly wherever clothing does not cover it.

INPUT ROLES:
1. body-guide-tall-stand.png: EDIT TARGET, absolute authority for canvas, mannequin anatomy, pose, scale, placement, head, whole neck, hands and feet.
2. o6-stand.png: DESIGN REFERENCE only. Reproduce exactly this outfit's pieces, colours, construction, details and anatomical sides. Do not copy its shorter body proportions or its head/hand positions.
3. style-ref-r26.png: STYLE ONLY for confident hand-pixelled finish, readable folds and costume richness. Do not copy its characters, clothes, hair, faces, poses, props or colours.

COMPOSITION AND LOCKS:
Keep the entire 1536x1024 canvas and flat solid #FF00FF magenta background. Preserve all three mannequins in their exact original positions: FRONT at left, SIDE facing RIGHT at centre, BACK at right. Do not centre the trio across the canvas or change margins. Keep the tall guide's long torso and long limbs visibly embodied in the clothing; fit and extend the garments to this anatomy rather than shortening the body to match the design sheet. Every head and the WHOLE NECK must remain bald and untouched, with the original shapes and skin pixels; no face, hair or hat. Preserve original arms, elbows, relaxed bare hands and feet at their exact guide locations. Sleeves follow the existing arms. Boots enclose the guide's feet with only modest clothing thickness; do not move their placement or baseline. Neutral relaxed stance, arms hanging where the guide puts them. No hand-on-hip pose. Keep leg separation where the guide shows it.

OUTFIT o6, IDENTICAL IN ALL THREE VIEWS:
Red knee-length tunic with long sleeves and slits at BOTH sides, fitted naturally at the waist, hanging with weight and clean broad folds over the tall hips and thighs. Match the design's red sleeve cuffs and elbow creases; not rolled sleeves or additional layers.
Fitted blue leggings visible below the tunic.
Soft cyan leather knee boots with broad folded-over tops, matching the design's boot construction.
Long green scarf wrapped once closely around the BASE of the neck, both straight ends hanging down the FRONT to the waist, exactly as the design. Keep the whole original neck exposed and unchanged above that close base-of-neck scarf neckline; no low/open neckline and no scarf raised to cover the neck. Back view shows only the wrap across the upper back, no hanging scarf ends. Side view shows the front ends on the forward/right side.
Narrow cyan leather belt with the small yellow metal rectangular front buckle. Small cyan flap pouch on the CHARACTER'S RIGHT HIP: viewer-left in front view, viewer-right in back view; preserve its corresponding placement/visibility in the right-facing profile exactly as input 2. Preserve the reference pouch flap and small pale-cyan fastening detail. No invented extra pouches, trim, buttons, jewellery or equipment.
Match the reference's details and their sides throughout, adapting garment lengths to the tall anatomy while keeping the same design and proportions relative to anatomical landmarks.

PIXEL ART AND COLOUR:
Modern hand-pixelled sprite art, every art pixel is a hard square 8x8 block of image pixels on one consistent grid. Clean flat contiguous colour clusters, crisp deliberate stepped edges, near-black #24161f outline and darkest creases. One consistent light from upper left; convey volume through a few flat shapes, never gradients, blur, smooth 3D rendering, antialiasing, tiny speckle or dithering noise.
Use ONLY these exact coded families, dark to light:
Main tunic reds: #6a1414 #a82424 #d84040 #f08080.
Second garment leggings blues: #14246a #2440a8 #4068d8 #88a8f0.
Accent scarf greens: #145a1c #249838 #40c858 #90e8a0.
Leather boots belt pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already required by the design only: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the edit target's original skin colours, preserving all exposed head/neck/hand pixels.
Outlines/darkest creases: #24161f. Background: #FF00FF.
No additional colours. Do not inherit the style reference's natural clothing palette.

No props, no ground, no floor shadow, no labels, no border, no visible grid lines. Nothing may be clipped at canvas or cell edges. Change only the clothing over the tall guide, keeping its exact anatomy, pose, scale, exposed skin and registration. Single finished standing sheet only.

## tall-o6 walk side, attempt 1

Use case: identity-preserve.
Make exactly one image EDIT of input image 1. Deliver one 1536x1024 pixel-art sprite sheet: outfit o6 on the TALL body, four right-facing walk frames. Dress the existing guide; do not generate a differently positioned lineup.

INPUT ROLES:
1. body-guide-tall-walk-side.png is the EDIT TARGET and absolute authority for canvas, four cells, body anatomy, pose, scale, head, whole neck, hands, legs and feet.
2. tall-o6-stand.png is the DESIGN REFERENCE: copy exactly its red long-sleeved slit tunic, green scarf, blue fitted leggings, cyan folded-top boots, narrow cyan belt with yellow buckle and small cyan flap pouch, including construction, colour roles, details and anatomical sides. Its standing poses and registration are not instructions for body placement.
3. style-ref-r26.png is STYLE ONLY: clean confident hand-pixelled clusters and readable costume folds. Never copy its characters, clothes, hair, faces, natural colours, props or poses.

EXACT GUIDE LOCK:
Retain canvas size 1536x1024 and all four 384-pixel-wide cells in their current order. All figures face RIGHT. Preserve each guide head and the WHOLE NECK pixel-for-pixel, bald, featureless and untouched, including outline and original skin colours. No hair, face or hat. Preserve body silhouette, shoulder, elbows, wrists, bare hands, thighs, knees, shins and feet at their exact guide positions. Only clothes may extend modestly beyond the body. Do not lengthen or shift the figures to copy the stand reference. Boots wrap the existing feet; do not relocate any foot or change any ankle angle. Keep every lifted foot visibly connected through its boot and shin to its own leg, especially frames 2 and 4. No floating feet. Do not straighten the passing knees. Every figure and swinging cloth must fit wholly inside its own cell with magenta clearance. No cropping at any cell or canvas edge.

IDENTICAL OUTFIT IN ALL FOUR FRAMES:
Red knee-length tunic, long red sleeves, slits on BOTH sides, fitted naturally around the tall waist; same red cuff and elbow-fold construction as the standing reference. Blue fitted leggings beneath it. Soft cyan leather knee boots with broad folded-over tops, matching the design reference. Narrow cyan leather belt with small yellow rectangular buckle at the front. The small cyan flap pouch with pale-cyan fastening remains on the CHARACTER'S RIGHT HIP, visible on the near side in this right-facing profile, with natural arm occlusion; never switch hips, add a second pouch or omit it where exposed.
Long green scarf wrapped once closely around the BASE of the neck, both ends originating at the FRONT and reaching the waist. The wrap must sit around the neck base without painting over ANY original neck pixels. No low/open neckline. Both scarf ends stay front-originating even when trailing; preserve two ends, with slight depth overlap and visible separation at the tips where possible. No ends added to the back. Maintain identical garment lengths, pieces, palette roles and fixed details across all frames, changing only pose-dependent folds and loose-cloth motion.

REAL SECONDARY MOTION, READABLE BETWEEN ALL FOUR FRAMES:
Frames left to right are 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Loose tunic flap contours and scarf-tip positions MUST differ by at least 2-3 ART pixels (16-24 image pixels) between phases; these are actual displaced edges, not merely changed shading.
Frame 1: the split tunic hem trails LEFT behind the body and lifts; front panel parts over the forward thigh. Scarf ends trail backward from their front chest attachments, separated tips with a slight lag.
Frame 2: tunic flaps settle down and close around the passing legs; scarf ends hang lower and more vertically, one just beginning a small forward/right overshoot. Preserve bent knee and attached lifted foot.
Frame 3: opposite contact. Tunic front opens over the other forward thigh; rear loose hem flares LEFT and lifts with a visibly different flap overlap and tip height from frame 1. Scarf ends again trail LEFT, with a different delayed arc and tip separation. No mirrored body or reversed facing.
Frame 4: tunic flaps settle and close with a slight forward/right overshoot different from frame 2; scarf tips swing visibly farther forward/right by 2-3 art pixels relative to frame 2. Preserve bent knee and attached lifted foot.
The pouch can swing subtly from its same belt anchor. Sleeves follow the exact arm poses. Do not move the body, head, neck, hands or feet to create cloth motion. Preserve the guide's far/near limb identity: far arm and far leg, including sleeve/legging/boot, are clearly ONE FULL PALETTE TONE DARKER than corresponding near limbs.

STRICT PIXEL FINISH:
Each art pixel is a hard, flat, square 8x8 block of image pixels aligned to one consistent grid. Clean large flat connected clusters and deliberate stepped edges. No subpixel texture, antialiasing, gradients, blur, speckles, dithering, grain or stray single pixels. Use near-black #24161f outline and darkest creases. One consistent light from upper left.
Only the following exact coded colour families, dark to light:
Main tunic reds: #6a1414 #a82424 #d84040 #f08080.
Second garment leggings blues: #14246a #2440a8 #4068d8 #88a8f0.
Accent scarf greens: #145a1c #249838 #40c858 #90e8a0.
Leather boots belt pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8. Do not invent white trim.
Skin: only the edit target's original skin colours, with head, whole neck and bare hands untouched.
Outline/darkest creases: #24161f.
Background: absolutely uniform flat #FF00FF magenta throughout.
Do not reproduce near-palette compression/noise colours from the design/style references.

No props, ground, floor shadow, text, labels, frame borders or visible grid lines. Only this four-frame walk SIDE sheet. Keep all original guide registration and uncovered skin intact; change only clothing.


## tall-o6 walk front, attempt 1

Use case: identity-preserve.
EDIT input image 1 directly: dress its four TALL front-walk mannequins in outfit o6. Output one 1536x1024 sheet, four FRONT-facing walk frames left to right. Preserve the guide's registration and original exposed skin. This is a clothing edit, not a new character lineup.

INPUT ROLES:
1. body-guide-tall-walk-front.png is the EDIT TARGET and absolute authority for canvas, anatomy, silhouette, pose, scale, placement, head, whole neck, hands, knees, ankles and feet.
2. tall-o6-stand.png is the DESIGN REFERENCE: exactly its outfit pieces, colours, construction, details and anatomical sides on this tall body. Do not copy its standing pose, lengthened silhouette or shifted hands/feet.
3. style-ref-r26.png is STYLE ONLY for confident hand-pixelled finish and readable folds. Do not copy its characters, clothes, hair, faces, props, poses or natural clothing palette.

LOCK THE GUIDE:
Keep 1536x1024 canvas, four existing 384-pixel-wide cells, and all four figures in their original positions. Preserve every HEAD and the WHOLE NECK pixel-for-pixel, bald and featureless, including original contours, outlines and skin colours. No hair, face or hat. Preserve the body silhouette, shoulders, elbows, wrists, bare hands, legs, knees, ankles and feet at the guide positions. Only clothing thickness and moving loose cloth may extend modestly beyond the anatomy. No shifting, scaling, lengthening, straightening the passing legs or changing foot placement. Boots enclose the guide feet; every lifted foot remains visibly attached through its foreshortened boot and shin to its own leg, especially frames 2 and 4. Nothing may be cut off at any cell or canvas edge; maintain magenta clearance.

IDENTICAL o6 DESIGN IN ALL FOUR FRAMES:
Red knee-length tunic with slits at BOTH sides, long red sleeves, the same cuff and elbow-fold construction as the stand reference. Fit its waist and length to the tall guide anatomy. Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops, matching the reference's construction.
Long green scarf wrapped once closely around the BASE of the neck, with TWO ends hanging down the FRONT to the waist. The neckline sits close around the neck base without covering or redrawing any of the original neck. No low/open neckline. Both scarf ends stay attached at the front of the wrap and remain two readable ends as they swing.
Narrow cyan belt, small rectangular yellow metal front buckle. A single small cyan flap pouch with pale-cyan fastening on the CHARACTER'S RIGHT HIP, VIEWER-LEFT in EVERY frame. Never switch its side. Preserve its belt anchor while allowing delayed swing. No extra pouches, trim, buttons, jewellery or equipment. Preserve all reference pieces and their colours/details consistently; only pose-dependent folds and loose-cloth motion differ.

SECONDARY MOTION MUST BE VISIBLE, NOT JUST SHADING:
Frames 1 and 3 are opposite contacts; frames 2 and 4 are opposite passing poses. Actual loose-cloth edge and tip displacement must be at least 2-3 ART pixels, meaning 16-24 image pixels, across the motion phases. Keep the body, hands, head, neck and feet pinned while moving cloth.
Frame 1: tunic hem and side flaps sway toward VIEWER-LEFT, lifting over the forward knee and dropping over the trailing leg. Part the tunic flaps around the forward thigh. Scarf ends and pouch retain a slight VIEWER-RIGHT swing from the preceding phase, one frame late.
Frame 2: hem settles CENTRED and drops closer around passing legs. Scarf ends and pouch now swing VIEWER-LEFT, delayed from frame 1. Keep the lifted foot attached to its bent leg.
Frame 3: tunic hem and side flaps sway toward VIEWER-RIGHT, lifting over the opposite forward knee and dropping over the trailing leg. Scarf ends and pouch return toward CENTRE, delayed from frame 2.
Frame 4: hem returns CENTRED with a different settling fold and flap overlap from frame 2. Scarf ends and pouch swing VIEWER-RIGHT, delayed from frame 3. Preserve the opposite passing knee and its connected lifted foot.
Use asymmetric hem slopes, shifted slit openings and visibly displaced scarf tips; do not repeat frozen cloth silhouettes. The pouch stays on viewer-left even while swinging locally from its anchor. Sleeves follow the original arm poses.
Follow the guide's darker far-limb identity in each frame: FAR ARM and FAR LEG, including sleeve, legging and boot, must be clearly ONE FULL PALETTE TONE DARKER than corresponding near limbs. Preserve upper-left light and clean readable limb separation.

STRICT PIXEL ART AND CODED PALETTE:
Every art pixel is a hard, flat 8x8 block of image pixels aligned to one consistent grid. Clean large flat connected clusters, crisp deliberate steps, no blur, antialiasing, gradients, smooth 3D shading, speckle, grain, dithering or stray noisy pixels. Near-black #24161f outline and darkest creases.
Use ONLY these exact colour families, dark to light:
Main tunic reds: #6a1414 #a82424 #d84040 #f08080.
Second garment leggings blues: #14246a #2440a8 #4068d8 #88a8f0.
Accent scarf greens: #145a1c #249838 #40c858 #90e8a0.
Leather boots belt pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8. Do not invent white trim.
Skin: only the original guide skin colours; preserve all exposed head, whole neck and hand pixels.
Outline/darkest creases: #24161f.
Background: absolutely uniform flat #FF00FF magenta.
Do not reproduce near-palette compression colours or noise from the reference images.

No props, ground, floor shadow, text, labels, borders or visible grid lines. Only this FRONT walk sheet; four front-facing frames of the same tall body and same o6 outfit.

## tall-o6 walk back, attempt 1

Use case: identity-preserve.
EDIT image 1 directly. Dress its four TALL back-walk mannequins in outfit o6 from image 2. Output ONE 1536x1024 sprite sheet, four BACK-facing walk frames left to right. Preserve the guide's registration and uncovered skin exactly.

INPUT ROLES:
1. body-guide-tall-walk-back.png: EDIT TARGET. Absolute authority for canvas, anatomy, silhouette, scale, placement, poses, heads, whole necks, hands, knees, ankles and feet.
2. tall-o6-stand.png: DESIGN REFERENCE only. Copy exactly the outfit shown, especially its BACK view: same pieces, colours, construction, details and anatomical sides. Do not copy its standing pose or its longer legs, lower feet and hands.
3. style-ref-r26.png: STYLE ONLY for confident hand-pixelled finish and clear costume folds. Never copy its characters, clothes, hair, faces, props, poses or natural colour palette.

GUIDE LOCK:
Keep 1536x1024 canvas, four 384-pixel-wide cells, and all four guide figures in their original positions. All face AWAY from the viewer. Preserve every HEAD and the WHOLE NECK pixel-for-pixel, bald and featureless, including original contours, outlines and skin colours. No hair, face or hat.
Keep body silhouette, shoulders, elbows, wrists, bare hands, legs, knees, ankles and feet pinned to the guide. Only clothing thickness and moving loose cloth may extend modestly beyond the anatomy. No shifting, scaling, lengthening, changing gait or straightening passing legs. Boots enclose the guide feet; do not lower or move the soles. A lifted foot must remain visibly connected through its foreshortened boot and shin to its own leg, especially frames 2 and 4. Nothing may be clipped at any cell or canvas edge; maintain magenta clearance.

IDENTICAL o6 OUTFIT:
Knee-length red tunic with slits at BOTH sides, long red sleeves, same red cuffs and elbow-fold construction as the standing reference. Fit the tall guide anatomy without changing its proportions. The back tunic is continuous fabric, with the same simple folds as the design; do not invent a centre-back split, coat, cape or extra trim.
Fitted blue leggings under the tunic. Soft cyan leather knee boots with broad folded-over tops, matching the design construction.
Long green scarf wrapped once closely around the BASE of the neck. Its two ends hang down the FRONT to the waist, therefore hidden by the torso from this BACK view. Show only the close green wrap across the upper back, as in the standing design. Do not add rear scarf tails or convert it into a cape. Preserve the whole original neck above the close base-of-neck neckline; no low/open neckline and no scarf covering the neck.
Narrow cyan leather belt. Its small yellow rectangular buckle is at the FRONT and hidden from this back view. One small cyan flap pouch with pale-cyan fastening on the CHARACTER'S RIGHT HIP, VIEWER-RIGHT in all four back frames. Keep that anatomical side even while the pouch swings locally. Match its flap, construction, scale and belt anchor to the design. No second pouch, new jewellery, buttons, equipment or props.
Same garment lengths, pieces, palette roles and fixed details in every frame; change only pose-dependent folds and loose-cloth motion.

REAL SECONDARY MOTION:
Frames 1 and 3 are opposite contacts; 2 and 4 are opposite passing poses. Actual loose-cloth contour displacement must be at least 2-3 ART pixels (16-24 image pixels) across phases, visibly different edges, not merely changing shading. Move cloth while keeping the body, head, neck, hands and feet pinned.
Frame 1: tunic hem and side flaps sway VIEWER-LEFT toward the trailing leg, lifting over the forward knee and dropping over the back leg. Part side flaps over the forward thigh. Pouch retains a small VIEWER-RIGHT local swing from the preceding phase.
Frame 2: hem settles CENTRED, drops and closes around passing legs. Pouch swings locally VIEWER-LEFT, one frame late, still anchored on viewer-right hip. Preserve attached lifted foot.
Frame 3: tunic hem and side flaps sway VIEWER-RIGHT toward the opposite trailing leg, lifting over the other forward knee and dropping over the back leg. Pouch returns toward its neutral anchor, delayed from frame 2.
Frame 4: hem returns CENTRED with a different settling fold, flap overlap and tip height from frame 2. Pouch swings locally VIEWER-RIGHT, delayed from frame 3. Preserve opposite passing leg and attached lifted foot.
The hidden front scarf ends also move with this delayed rhythm but remain correctly occluded by the torso. Do not invent visible rear scarf ends to demonstrate motion. Use displaced hem corners, side slits and broad folds to make the visible motion clear.
Follow the guide's darker far-limb identity in each frame: FAR ARM and FAR LEG, including sleeve, legging and boot, must be ONE FULL PALETTE TONE DARKER than corresponding near limbs. Keep clean leg separation and original bare hands.

STRICT PIXEL ART:
Every art pixel is a flat, hard-edged square 8x8 block of image pixels aligned to one consistent grid. Clean large flat connected clusters and deliberate stepped edges. No antialiasing, gradients, blur, smooth 3D shading, speckles, grain, dithering or stray noisy pixels. Near-black #24161f outline and darkest creases. One consistent light from upper left.
ONLY these exact coded colour families, dark to light:
Main tunic reds: #6a1414 #a82424 #d84040 #f08080.
Second garment leggings blues: #14246a #2440a8 #4068d8 #88a8f0.
Accent scarf greens: #145a1c #249838 #40c858 #90e8a0.
Leather boots belt pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal where visible in the existing design only: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; do not invent trim.
Skin: only the edit target's original skin colours, with head, whole neck and bare hands untouched.
Outline/darkest creases: #24161f. Background: absolutely uniform flat #FF00FF magenta.
Do not reproduce near-palette compression colours or noise from the references.

No props, ground, floor shadow, text, labels, borders or visible grid lines. Only this four-frame BACK walk sheet of the same tall body wearing the same o6 outfit. Change clothing only; preserve guide registration and uncovered skin.
