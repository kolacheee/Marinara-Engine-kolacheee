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


## tall-o6 stand, attempt 2

Use case: identity-preserve.
EDIT IMAGE 1 DIRECTLY. Dress the existing tall mannequins; do not redraw a new lineup. Output ONE 1536x1024 standing sprite sheet.

INPUT ROLES:
Image 1, body-guide-tall-stand.png, is the EDIT TARGET and absolute authority for body proportions, pose, scale, registration and exposed skin.
Image 2, codex38o/o6-stand.png, is the DESIGN REFERENCE: exactly this o6 outfit, same pieces, colours, construction, details and anatomical sides, fitted to image 1.
Image 3, style-ref-r26.png, is STYLE ONLY for clean confident pixel clusters and readable cloth folds. Do not copy its characters, clothes, proportions, hair, faces, props or colours.

CRITICAL REGISTRATION — THE PREVIOUS ATTEMPT WAS REJECTED FOR STRETCHING THE LEGS:
The canvas stays 1536x1024. Every boot sole ends at image row y=887 inclusive, with completely empty magenta beneath it through y=1023. NEVER put feet at y=946 or y=947. Do not lengthen legs, boots, torso or total body height. Fit boots WITHIN the existing leg/foot height, not appended beneath the feet. Preserve all original hip, knee, ankle and foot locations; the tall body is ALREADY tall enough in the guide. Dress that exact body without extending it.
Keep the existing placement: FRONT left, SIDE facing RIGHT centre, BACK right, in their original 384px cells with the original large empty right margin. Head tops remain y=248. Do not recenter or enlarge the trio.
Copy HEAD and WHOLE NECK pixels unchanged from image 1, including skin, shading, outlines and contours. Bald, featureless, no hair, no face, no hat. The head and neck are protected, not areas to repaint.
Garment shoulders sit on the guide shoulder line, around y=392, not dropped lower. A close neckline sits immediately at the base of the original neck; do not expose a long bare neck. Scarf and tunic sit below the original neck pixels.
Arms, elbows, wrists and bare hands stay EXACTLY on the guide's arms and hands. Sleeves wrap those existing arms, never relocate them inward or downward. Preserve the original hand pixels, not newly drawn lower hands. Keep the relaxed neutral standing pose. Feet remain under the hips; preserve the guide's one-art-pixel leg gap where shown.

EXACT OUTFIT o6, IDENTICAL IN ALL THREE VIEWS:
Red knee-length tunic with slits at BOTH sides, long red sleeves, matching cuff and elbow folds. Cloth hangs with weight. Fit the tunic to the guide's tall torso, waist, hips and limbs while retaining exact original body height.
Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops, matching the design reference. Fit boot shafts and toes around existing legs and feet; all soles terminate on y=887.
Long green scarf wrapped once closely at the BASE of the neck, with TWO ends hanging down the FRONT to the waist. Match the design's broad wrap, two flat ends and their lengths. In profile the front ends may overlap but retain both; in back show only the wrap, no rear scarf tails.
Narrow cyan belt, small rectangular yellow buckle at the front. One small cyan flap pouch with pale-cyan fastening on the CHARACTER'S RIGHT HIP: viewer-left in front, visible near hip in right-facing side with natural arm occlusion, viewer-right in back. Match exactly the reference's details and sides. No extra pouch, trim, buttons, jewellery or equipment.
Use the design reference for clothing only, not its head, body or hand placement. The tall guide's anatomy must remain visible through the fitted clothes.

PIXEL STYLE:
Strict aligned 8x8 image-pixel blocks, every block perfectly flat. Hard stepped edges, clean connected colour clusters, deliberate folds, consistent upper-left lighting. No blur, gradients, antialiasing, speckle, dithering, grain, texture noise or stray pixels. Near-black #24161f outline and darkest creases.
Use ONLY these exact coded colours:
Main tunic reds: #6a1414 #a82424 #d84040 #f08080.
Second garment leggings blues: #14246a #2440a8 #4068d8 #88a8f0.
Accent scarf greens: #145a1c #249838 #40c858 #90e8a0.
Leather boots belt pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if present in the existing design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; do not invent white trim.
Skin: only the original guide colours, with head, whole neck and hands copied unchanged.
Outline/darkest creases: #24161f.
Background: absolutely uniform flat #FF00FF magenta.

Nothing cut off at any cell or canvas edge. No props, ground, floor shadow, labels, text, borders or visible grid lines.
FINAL PRIORITY: preserve image 1's exact body/limb length and placement. Every sole ends at y=887, all pixels below are magenta. Only clothing changes; head, whole neck and bare hands remain untouched.


## tall-o6 walk front, attempt 2

Use case: identity-preserve.
EDIT IMAGE 1 DIRECTLY, dressing the four existing tall front-walk mannequins in outfit o6. Return ONE 1536x1024 image with the same four 384px cells and original registration.

INPUTS:
Image 1 = body-guide-tall-walk-front.png, EDIT TARGET. This is the absolute authority for every body coordinate.
Image 2 = tall-o6-stand.png, DESIGN reference ONLY: copy exactly its clothing pieces, colours, construction, details and sides; do not copy its standing pose, anatomy or foot positions.
Image 3 = style-ref-r26.png, STYLE ONLY: clean confident hand-pixelled clusters and folds. No copying characters, clothing designs, faces, hair, props or natural palette.

HIGHEST PRIORITY: DO NOT STRETCH THE LEGS. The previous attempt failed by putting soles 40-50 pixels below the guide. Paint clothes onto the existing body; never regenerate longer bodies. Preserve hip, knee, ankle, foot, shoulder, elbow, wrist and hand coordinates precisely. Boots REPLACE the surface of existing legs/feet, they do not add length below them. Never lower a sole to make room for a boot.
Exact original sole rows, zero-based image coordinates, left/right meaning VIEWER left/right:
Frame 1: left foot ends y=863, right foot ends y=871.
Frame 2: left lifted foot ends y=831, right supporting foot ends y=887.
Frame 3: left foot ends y=871, right foot ends y=863.
Frame 4: left supporting foot ends y=887, right lifted foot ends y=831.
These are the target image's actual foot positions: KEEP ALL EIGHT. y=887 is the absolute lowest allowable row on the entire sheet, not a reason to lower the higher feet. ALL rows y=888 through 1023 remain pure magenta. Contact frames end at y=871; keep their original gait height.
Do not shorten legs either. Preserve the existing narrow leg gaps and leg silhouette under the clothes. Each lifted boot stays attached continuously through its foreshortened shin to its own bent leg. No floating feet, no straightened passing legs.

PROTECTED PIXELS:
COPY HEAD AND WHOLE NECK PIXELS UNCHANGED FROM IMAGE 1, all contours, outlines, skin colours and shading. Head tops remain y=248. Bald featureless heads, no hair, face or hat.
Copy original bare hand pixels unchanged. Sleeves wrap the guide's existing arms, never move arms or hands inward, down or otherwise. Garment shoulders sit on the guide shoulder line around y=392, not dropped lower; preserve original shoulder slope. Scarf and tunic neckline close immediately around the BASE of the original neck, below its protected pixels; no long bare neck or low/open neckline.
The only changes are clothing over the body and modest loose-cloth extensions. No body scaling, shifting, recentering or changed proportions.

EXACT o6 OUTFIT, IDENTICAL IN ALL FOUR FRONT FRAMES:
Red knee-length tunic, slits on BOTH sides, long red sleeves, matching cuff/elbow construction and plain hem from image 2. Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops; fit entirely within the guide's original leg/foot length.
Green scarf wrapped once closely at neck base, with TWO flat ends hanging down the FRONT to waist level. Keep both ends visibly attached to the wrap, separated and readable, matching image 2's broad wrap and construction.
Narrow cyan belt, small rectangular yellow buckle at front centre. One small cyan flap pouch with pale-cyan fastening on CHARACTER'S RIGHT HIP = VIEWER-LEFT in EVERY frame. Keep the same side and belt anchor through motion. No extra pouch, buttons, trim, jewellery, equipment or props.
Match image 2's clothing only. Do not copy its repainting of skin, its dimensions, noise or colours outside the coded palette.

REAL SECONDARY MOTION, ACTUAL EDGE DISPLACEMENT:
Loose cloth differs clearly by at least 2-3 ART pixels (16-24 image pixels) across phases, not merely by shading changes. Only loose cloth moves, not the body, feet, hands, neck or head.
1 contact: tunic hem/side flaps sway VIEWER-LEFT toward the trailing leg, hem lifts over forward knee and drops over rear leg, slit parts over the forward thigh. Scarf ends retain a slight rightward swing, one phase behind.
2 passing: hem settles CENTRED and closes around passing legs. Scarf tips and pouch swing LEFT with one-frame delay. Pouch remains attached on viewer-left hip.
3 opposite contact: tunic hem/side flaps sway VIEWER-RIGHT, lift over opposite forward knee, drop over trailing leg. Scarf tips move back toward centre.
4 opposite passing: hem returns CENTRED with distinct settling fold/overlap compared with frame 2; scarf ends swing RIGHT with visibly different tips at least 16-24px from frame 2. Pouch swings right locally but stays on its viewer-left belt anchor.
Preserve guide's far/near limb identity. Far ARM and far LEG, including sleeve, legging and boot, ONE FULL PALETTE TONE DARKER than near limbs. Keep clean separation, consistent upper-left light.

STRICT FINISH:
Hard flat aligned 8x8 image-pixel blocks, clean large connected clusters, crisp deliberate steps. No antialiasing, gradients, blur, smooth 3D shading, speckles, grain, dithering, noisy texture or stray tiny pixels.
Only exact coded colours:
main tunic reds #6a1414 #a82424 #d84040 #f08080
second garment leggings blues #14246a #2440a8 #4068d8 #88a8f0
accent scarf greens #145a1c #249838 #40c858 #90e8a0
leather boots belt pouch cyans #0c4a52 #168a96 #30bcc8 #88e0e8
metal buckle yellows #6a5a0c #b09818 #e0c830 #f8ec90
white cloth only if already in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8, do not add trim
skin ONLY original guide skin, exposed head/whole neck/hands copied untouched
outline/darkest creases #24161f
background uniformly flat #FF00FF.
Nothing cut off at any cell or canvas edge; maintain magenta clearance. No ground, floor shadow, props, text, labels, borders or visible grid lines.
FINAL PRIORITY: exact original guide anatomy and eight sole positions, no stretched legs or boots. All pixels below y=887 are magenta. Four FRONT walk frames only.


## tall-o6 walk back, attempt 2

Use case: identity-preserve.
Edit image 1 in place into one 1536x1024 four-frame BACK-view walking sprite sheet: tall body wearing outfit o6. This is attempt 2. Image 1 (body-guide-tall-walk-back.png) is the EDIT TARGET and sole authority for anatomy, limb length, pose, placement, head/neck and feet. Image 2 (tall-o6-stand.png) is DESIGN ONLY: reproduce exactly its costume, pieces, colours, construction and anatomical sides fitted onto image 1. Image 3 (style-ref-r26.png) is STYLE ONLY for crisp deliberate pixel clusters, not anatomy, colours, heads or costume.

CRITICAL REGISTRATION — THE PREVIOUS ATTEMPT STRETCHED LEGS 36–47 PIXELS TOO FAR DOWN. Do not do that. Paint clothes ONTO the existing guide, keeping its exact skeleton and each foot endpoint. Do not redraw a taller figure. Do not use the design reference's stance or body proportions. Preserve the 1536x1024 canvas, 4 cells of width 384, and all original figure positions. Coordinates below are zero-based original image pixels, not art pixels:
Frame 1: viewer-left sole ends y=839, viewer-right sole ends y=887.
Frame 2: viewer-left sole ends y=879, viewer-right lifted sole ends y=847.
Frame 3: viewer-left sole ends y=887, viewer-right sole ends y=839.
Frame 4: viewer-left lifted sole ends y=847, viewer-right sole ends y=879.
Every foot ends EXACTLY at its own guide position. Preserve original foot x positions and leg angles as well. Absolute bottom limit y=887: the whole region y=888 through 1023 stays background magenta. Do not lengthen legs, lower the feet, add sole thickness below those rows, or extend boot toes downward. Folded soft boots wrap around the original shins/feet within their original vertical extent. Lifted boots remain connected by the original bent shin to the same leg, no floating feet.

PROTECTED PIXELS: Copy the bald featureless HEAD AND WHOLE NECK from image 1 pixel-for-pixel unchanged, including outlines, shape, colour, shading and position. No hair, face, hat, or repainting. Keep shoulders on the guide shoulder line (around y=384–400); garment shoulders wrap the original shoulders, not lower, no long bare neck. Close green scarf neckline sits immediately around the BASE of the untouched neck; do not extend the neck or cover its protected pixels. Copy bare hand positions and shapes unchanged. Sleeves wrap the guide arms exactly, never move arms or hands inward or down. Preserve the body's silhouette and limb lengths; only loose cloth can extend slightly outward.

IDENTICAL O6 OUTFIT IN ALL FOUR BACK FRAMES: exactly the standing reference's red knee-length tunic with long sleeves and a slit at each side; fitted blue leggings; cyan leather soft knee boots with folded-over tops; narrow cyan belt and one small cyan flap pouch with its small metal detail on the CHARACTER'S RIGHT HIP, which is VIEWER-RIGHT in these back views. Green long scarf wrapped once around the neck, with exactly TWO ends hanging down the FRONT to the waist. Back view shows the close wrapped green scarf across the neck base/upper shoulders; front scarf ends are normally hidden behind the torso. Do not invent rear scarf tails, cape, rear buckle, trim, extra pouches or extra pieces. The yellow front belt buckle is hidden in back. Preserve costume details and sides from image 2, especially its back-view costume.

REAL SECONDARY MOTION, while the underlying body, arms, hands and feet remain pinned: four phases left to right are contact, passing, opposite contact, passing. Tunic hem and side-slit flaps sway toward the trailing leg: LEFT in frame 1, near centre in frame 2, RIGHT in frame 3, near centre with a different settling/overshoot fold in frame 4. Hem contour/loose cloth must visibly differ by at least 2–3 ART pixels (16–24 original image pixels), with intentional distinct shapes, not four identical hems. Lift hem over forward knee and drop over back leg. Keep attachment at waist/shoulders fixed. Pouch swings with a one-frame delay but stays attached on the same anatomical right hip. Front scarf ends swing naturally out of sight, with no fabricated rear ends. The far leg AND far arm, as identified by the darker guide limbs, must read one full coded palette tone darker than near limbs, including far boots and sleeves.

PIXEL MEDIUM: hard edges on the original 8x8 block grid (one art pixel is an 8x8 solid square), large flat clean clusters, deliberate folds, consistent upper-left light, near-black #24161f outline and darkest creases. No gradients, blur, antialiasing, soft texture, speckle, dither, noise, tiny stray pixels. Exactly flat #FF00FF magenta background. ONLY these coded colour families (dark to light): main red #6a1414 #a82424 #d84040 #f08080; second blue #14246a #2440a8 #4068d8 #88a8f0; accent green #145a1c #249838 #40c858 #90e8a0; leather cyan #0c4a52 #168a96 #30bcc8 #88e0e8; metal yellow #6a5a0c #b09818 #e0c830 #f8ec90; white cloth only if present in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; skin only original guide colours. No other colours.

No props, floor, ground shadow, captions, grid lines, labels or extra views. Nothing cut off at any cell edge. Most important: clothing changes, not guide anatomy; every sole at the exact original per-foot row above, head/neck and hands untouched. Return only this edited back walk sheet.


## tall-o6 stand, attempt 3

```text
Use case: identity-preserve / precise clothing edit.
Make ONE standing sprite sheet by EDITING INPUT 1, the tall bald mannequin guide. Output exactly its 1536x1024 canvas. Dress only these three existing mannequins: FRONT at left, SIDE FACING RIGHT at centre, BACK at right. Preserve the empty fourth-cell/right margin and all original positions. This is tall body type, outfit o6, standing attempt 3.

INPUT ROLES:
1. bodytypes/body-guide-tall-stand.png: EDIT TARGET and absolute authority for anatomy, pose, scale, head/neck pixels, shoulder line, arm/hand locations and foot locations.
2. codex38o/o6-stand.png: PRIMARY OUTFIT DESIGN reference, exactly this outfit's pieces, colours, construction and anatomical sides, fitted to the tall target body.
3. ../r34-outfits/style-ref-r26.png: STYLE ONLY for deliberate readable pixel clusters and dark outline. Do not copy its costumes, colours, characters, hair, faces, props or textures.
4. out/tall-o6-walk2-side.png, 5. out/tall-o6-walk2-front.png, 6. out/tall-o6-walk2-back.png: ADDITIONAL OUTFIT DESIGN references, especially the PLAIN CLEAN RED FABRIC and broad flat folds. Copy their clean material treatment, never their walking poses or shifted feet.

TOP PRIORITY — TWO CORRECTIONS:
The tunic/coat is PLAIN RED, matching the walk sheets: large solid red areas separated by a few deliberate dark red fold shapes. Absolutely NO gold/tan flecks, mottling, speckle, woven texture, stippling, grain, scattered highlights, decorative gold embroidery or dither anywhere in the red fabric. Yellow is limited to the small metal buckle/hardware.
The boot soles must end EXACTLY on the target mannequin soles, never half a block above, never below. Keep the guide's entire original leg length. Using zero-based image coordinates: both FRONT soles end on y=887; SIDE sole ends on y=887; the actual BACK guide soles end on y=879, so preserve y=879 for both BACK soles instead of lengthening them to a common baseline. These are inclusive bottom rows: front/side final sole blocks cover y=880–887, back final sole blocks y=872–879. No foreground below these respective rows. Foot placement comes from INPUT 1, not the references. Front left foot spans x=112–167 and right x=216–271; back left x=880–935 and right x=984–1039 in the guide's lower-foot regions. Keep foot centres and soles registered, allowing only modest boot volume horizontally.

PINNED EDIT INVARIANTS:
Do not redraw, rescale, reposition, lengthen or shorten the mannequins. COPY ALL original HEAD AND WHOLE NECK pixels UNCHANGED, including the original shading, silhouette and bald featureless heads (head tops at y=248). No hair, face, hat, head ornament or neck repainting. The green scarf/high neckline sits closely at the BASE of the neck, below its protected pixels; no low neckline or extra-long bare neck.
The garment shoulders sit exactly at the original shoulder line. Front/back shoulder tops begin around y=392, not down at the reference's lower shoulder line.
Arms stay exactly on the target arms: sleeves wrap around them without pulling arms inward, pushing them out or moving them down. COPY the visible bare hands at their original coordinates, shape and endpoints. Hands must not end any lower than the guide, and sleeves must not swallow them. No gloves or held props.
Clothes must express the tall body under them: fit its longer torso and legs within the same original silhouette height; do not transplant the shorter reference body's proportions. Keep the original leg gap where visible.

IDENTICAL O6 OUTFIT ACROSS ALL THREE VIEWS:
Plain red knee-length tunic with slits on BOTH sides, long fitted sleeves and sparse elbow creases; the exact reference construction, no extra coat lapels or buttons.
Fitted blue leggings visible below the tunic.
Cyan leather soft knee boots with folded-over tops, fitted around the existing calves and feet without changing sole positions.
Green long scarf wrapped ONCE closely around the base of the neck, BOTH ends hanging down the FRONT to the waist. Both front ends visible in front; naturally overlap/occlude in side; no invented scarf tails hanging down the back.
Narrow cyan leather belt with small yellow metal front buckle and ONE cyan flap pouch on the CHARACTER'S RIGHT HIP: viewer-left in front, viewer-right in back, correctly projected in right-facing side. Keep the reference pouch flap and small hardware. Back shows plain belt and pouch, not a second front buckle.
Relaxed neutral standing stance, original hanging arms, cloth hangs with weight and gentle broad folds. No walking poses.

PIXEL TECHNIQUE AND PALETTE:
Every art pixel is a uniform 8x8 image-pixel square on the original guide grid. Hard stair-step edges; flat clean solid clusters; no blur, antialiasing, gradients, noise, microtexture or dithering. Upper-left light expressed only through a few flat tone shapes. Near-black outline and darkest creases #24161f.
Use ONLY these exact coded colour families (dark to light):
Main tunic: #6a1414 #a82424 #d84040 #f08080.
Second garment/leggings: #14246a #2440a8 #4068d8 #88a8f0.
Accent/scarf: #145a1c #249838 #40c858 #90e8a0.
Leather boots/belt/pouch: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle/hardware ONLY: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already present in reference ONLY: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8. Do not invent white garments.
Skin: retain only the original guide skin pixels and colours.
Background: solid exact #FF00FF magenta, fully opaque and untouched.

Keep all figures and clothing within their cells, fully visible with clearance; nothing cut off. No text, labels, grid lines, ground, floor, floor shadow, extra figures or props. Return only the edited standing sheet.
```


## tall-o6 stand, attempt 4

```text
Use case: identity-preserve / precise clothing edit.
EDIT IMAGE 1 IN PLACE. Return ONE 1536x1024 standing sprite sheet, dressing its three tall mannequins in outfit o6: FRONT, SIDE FACING RIGHT, BACK. Keep the original three 384px cells and empty right margin. This is tall-o6 stand, attempt 4.

EXACTLY FOUR INPUT IMAGES:
1. body-guide-tall-stand.png = EDIT TARGET. Absolute authority for anatomy, pose, scale, placement, shoulder line, arms, hands, head, whole neck and feet.
2. codex38o/o6-stand.png = PRIMARY DESIGN reference. Copy exactly this outfit's pieces, colours, construction, details and anatomical sides, fitted to the tall target body.
3. style-ref-r26.png = STYLE ONLY for deliberate readable pixel shapes and outline. Do not copy its costumes, colours, people, hair, faces, props or textures.
4. tall-o6-walk2-front.png = PLAIN FABRIC reference for this same outfit. Match its clean red tunic surfaces and broad sparse red folds. Do not copy walking poses, frame layout, foot heights or anatomy.

MOST IMPORTANT CORRECTIONS:
The tunic/coat must be PLAIN CLEAN RED exactly like image 4. Broad solid red areas, a few large connected dark-red fold shapes. NO gold/tan texture, flecks, mottling, embroidery, grain, scattered highlights, speckle, stippling, dithering or tiny noise. Yellow is only the small metal buckle/hardware, never the red fabric.
Every boot sole must terminate EXACTLY at its original mannequin sole, never half a block above, never below. Boots wrap the existing feet; do not shorten or lengthen the legs or add sole thickness outside the original height. Zero-based image coordinates: FRONT soles both end at inclusive y=887, SIDE sole ends at y=887; BACK guide soles actually end at y=879, so preserve y=879 exactly in back. Final front/side sole blocks occupy y=880-887; final back sole blocks occupy y=872-879. Keep the original feet's x positions too. All rows below each view's original soles stay magenta. Do not align the back to a new lower baseline. Do not copy the design reference's dimensions.

PINNED AND PROTECTED:
Copy the original HEAD AND WHOLE NECK pixels from image 1 UNCHANGED, including their outlines, contours, bald featureless heads and skin shading. Heads start at y=248. No hair, face, hat, adornment or repainting. The close scarf/neckline sits immediately around the BASE of the original neck below its protected pixels; no low neckline or long bare neck.
Garment shoulders sit on the guide shoulder line, around y=392 in front/back, following the original shoulder slope. Do not drop the shoulder line toward the design reference's shoulders.
Arms and hands stay exactly on the guide's arms and hands. Sleeves wrap around existing arms without moving them inward, outward or down. Preserve original bare hands and endpoints exactly; hands never end lower than the guide and are not swallowed by cuffs. No gloves or held props.
Keep the tall body shape evident through the clothes: its long torso and limbs fitted within the EXACT original height and joint locations. No rescaling, recentering, regeneration into shorter proportions, longer boots, longer legs or stretched torso. Keep the guide's leg gap where visible.
This is STANDING ONLY: relaxed hanging arms, feet under hips, cloth hangs with weight. No contact or passing walking frames.

IDENTICAL O6 DESIGN IN ALL THREE VIEWS:
Plain red knee-length tunic, slits on BOTH sides, long red sleeves with the reference's cuff/elbow construction. Sparse broad folds, plain hem; no invented lapels, buttons or decorative trim.
Fitted blue leggings.
Soft cyan leather knee boots with broad folded-over tops, matching image 2's construction, fitted around the target legs and feet at their exact original sole rows.
Long green scarf wrapped ONCE closely around the neck base, with BOTH ends hanging down the FRONT to the waist. Two readable front ends; natural overlap in side; back shows only the wrap, NO rear scarf tails.
Narrow cyan belt, small rectangular yellow buckle at front. ONE small cyan flap pouch with its pale-cyan fastening on the CHARACTER'S RIGHT HIP: viewer-left in front, viewer-right in back, correctly projected in right-facing side with natural arm occlusion. Preserve the reference details and sides. Back belt has no invented front buckle. No extra pouch, equipment, jewellery or props.

STRICT PIXEL MEDIUM:
Original 8x8 image-pixel grid: each art pixel is a uniform solid 8x8 square. Hard stair-step edges, flat clean connected clusters, upper-left lighting expressed only through a few flat shapes. No blur, gradients, antialiasing, soft 3D rendering, microtexture, speckle, dithering or stray pixels.
ONLY these exact coded colours:
main tunic reds #6a1414 #a82424 #d84040 #f08080
second garment leggings blues #14246a #2440a8 #4068d8 #88a8f0
accent scarf greens #145a1c #249838 #40c858 #90e8a0
leather boots belt pouch cyans #0c4a52 #168a96 #30bcc8 #88e0e8
metal buckle/hardware yellows #6a5a0c #b09818 #e0c830 #f8ec90
white cloth ONLY if already present in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; do not add white trim
skin ONLY original guide skin, head/whole neck/hands copied untouched
outline and darkest creases #24161f
background perfectly flat exact #FF00FF magenta, fully opaque.

Nothing cut off at any cell or canvas edge. No ground, floor, floor shadow, labels, text, grid lines, extra figures or props.
FINAL PRIORITY: plain clean red tunic matching image 4; exact original guide registration, shoulders, arms and hands; head and entire neck unchanged; sole rows FRONT/SIDE 887, BACK 879 exactly, never a partial-block gap above the mannequin soles. Return only the edited standing sheet.
```


## tall-o6 stand, attempt 1

```text
Use case: identity-preserve.
Edit image 1, the NEW tall standing body guide, into one 1536x1024 standing outfit sheet. Image 1 is the edit target and sole authority for anatomy, pose, scale and placement. Image 2 is the OLD tall-o6 standing sheet: DESIGN REFERENCE ONLY, copy exactly its outfit pieces, colours, details and their anatomical sides, fitted to image 1. Image 3 is STYLE ONLY for confident clean pixel clusters, never its characters, clothes, anatomy or colours.

Only outfit o6 on body type tall. Dress all three existing mannequins: FRONT at left, SIDE facing right in middle, BACK at right. Keep the original canvas and all blank space. The NEW tall body has standard torso, neck and arms; its extra height comes ONLY from its legs. Do not copy the old reference's body dimensions, head placement or longer neck.

Exact outfit from image 2: red knee-length tunic, slits on both sides, long red sleeves with restrained elbow folds, fitted blue leggings, soft cyan leather knee boots with broad folded-over tops, a long green scarf wrapped once closely at the BASE of the short neck with TWO ends down the FRONT to the waist, narrow cyan leather belt with small yellow square buckle at front and small cyan flap pouch at the wearer's right hip (viewer LEFT in FRONT; viewer RIGHT in BACK; retain reference placement in SIDE). No scarf tails on back. Match reference hems, folds, construction and accessories, adjusted to the new legs. Cloth hangs with weight in this neutral standing pose. Body shape remains legible through clothes.

CRITICAL PINNING: preserve image 1's head and whole neck pixels EXACTLY unchanged, including silhouette, skin colours and shading; no redrawing or rescaling the heads. Heads bald and featureless, no hair, face, hat. Place garment shoulders exactly on the guide shoulder line, neckline/scarf snugly against the base of its short neck without covering neck pixels or leaving a long bare neck. Arms and hands stay EXACTLY on the guide's arms and hands: sleeves wrap those arms without shifting them inward or down. Bare hands retain guide placement, size, silhouette and endpoints. Feet remain precisely where the guide puts them. Do not lengthen legs, boots or body: soles terminate on guide sole row y=887 (zero-based), never below it; retain individual foot placement from guide. Preserve the gap between legs where shown. No cutoffs at cell edges. No props, no floor, no ground shadow, no text, no labels.

Rendering: crisp hand-pixelled game sprite art strictly on an aligned 8x8 image-pixel block grid. Hard edges, flat clean confident clusters, deliberate folds, consistent upper-left light. No blur, gradients, antialiasing, speckle, texture noise or dithering. Flat exact #FF00FF magenta background. Near-black #24161f outlines and darkest creases. Use ONLY these coded colour families (dark to light):
main tunic reds #6a1414 #a82424 #d84040 #f08080;
second garment leggings blues #14246a #2440a8 #4068d8 #88a8f0;
accent scarf greens #145a1c #249838 #40c858 #90e8a0;
leather boots/belt/pouch cyans #0c4a52 #168a96 #30bcc8 #88e0e8;
metal buckle yellows #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth if present in reference #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin only unchanged guide skin colours.
Identical outfit across front, right-facing side and back, consistent details and anatomical sides. Deliver exactly one edited standing sheet.
```


## tall-o6 walk side, attempt 1

```text
Use case: identity-preserve. EDIT image 1 in place into one 1536x1024 sprite sheet: outfit o6 on the NEW tall body, WALK SIDE ONLY, all FOUR frames facing right in their original four 384px cells. Do not remake the anatomy or reposition the lineup.

INPUT ROLES:
Image 1 body-guide-tall-walk-side.png = EDIT TARGET and absolute authority for all body pixels, proportions, poses and registration.
Image 2 tall-o6-stand.png = DESIGN reference only: exactly its outfit pieces, colours, details and their anatomical sides. Do not inherit its standing pose or registration errors.
Image 3 style-ref-r26.png = STYLE ONLY for readable deliberate pixel clusters and costume folds. Never copy its costumes, colours, characters, hair, faces or props.

CRITICAL PINNING:
The NEW tall guide has STANDARD torso, neck and arm lengths; extra height is ONLY in the legs. Preserve those exact existing leg lengths. Copy the HEAD and WHOLE NECK pixels unchanged from image 1, including skin, shading, outline and silhouette. Bald featureless head, no face, hair or hat. Garment shoulders must sit exactly on the guide shoulder line. Scarf neckline sits close around the BASE of the neck without covering the protected neck or leaving a long bare neck.
Arms and hands stay EXACTLY on the guide arms and hands. Sleeves wrap these arms; do not move them inward, down or otherwise. Hands bare skin, copied in their exact silhouettes and positions, ending exactly at the original endpoints, never lower.
Body silhouette, joint positions, feet and hands remain pinned. Boots wrap the existing feet; do not lengthen legs, boots or body. Preserve each individual foot's exact sole row and x position, with absolute bottom limit y=887 (zero based). Do NOT align every foot to a common baseline: in contact frames the FORWARD foot stays HIGHER than the back foot exactly as image 1. In passing frames preserve the raised foot and bent knee. Every lifted boot remains physically attached through its shin to its leg, no floating feet. Only loose cloth moves outside the guide.

IDENTICAL O6 DESIGN, ALL FOUR FRAMES:
Red knee-length tunic with slits at BOTH sides, long red sleeves, same restrained red cuffs/elbow folds and plain hem as image 2. Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops. Long green scarf wrapped ONCE closely around the neck BASE, TWO ends hanging down the FRONT to the waist, never scarf tails on the back. Narrow cyan leather belt with small yellow rectangular front buckle, ONE small cyan flap pouch with pale-cyan fastening on the wearer's RIGHT HIP, visible on the near side in this right-facing profile as in the standing design; keep sides and natural arm occlusion. No extra trim, embroidery, buttons, pockets, equipment, jewellery or layers.

REAL SECONDARY MOTION, visibly different between the four frames by AT LEAST 2–3 ART PIXELS (16–24 image pixels):
Frame 1 contact: tunic rear hem flares back/left and lifts, front panel parts over forward thigh; scarf ends swing back/left while remaining attached at the front wrap.
Frame 2 passing: tunic panels settle and close, hem drops, scarf ends hang closer to vertical with a small delayed swing.
Frame 3 opposite contact: tunic rear hem trails/lifts again in a distinctly different silhouette from frame 1 following the other forward thigh; front slit opens around that thigh, scarf ends swing back with a different delayed angle and separation.
Frame 4 passing: hem settles and slightly overshoots forward/right, front panels close, scarf ends overshoot forward/right distinctly from frame 2.
Keep the same garment lengths and construction; differences come from bending, overlap and swing, not changing costume. Scarf attachment, belt and pouch stay anatomically correct; small pouch swing lags the gait. Cloth moves; body, hands and feet do not move from image 1.
Far leg and far arm ONE FULL PALETTE TONE DARKER than near limbs, including far clothing and boot, so overlap is clear.

STRICT PIXEL MEDIUM:
Every art pixel is a uniform 8x8 image-pixel square on the original aligned grid. Hard stair-step edges, broad flat clean connected clusters, sparse deliberate folds, consistent upper-left light. No blur, gradients, antialiasing, speckle, mottling, dithering, noise or tiny stray pixels. Near-black #24161f outline and darkest creases.
Use ONLY these exact coded colours:
main tunic reds #6a1414 #a82424 #d84040 #f08080
second garment leggings blues #14246a #2440a8 #4068d8 #88a8f0
accent scarf greens #145a1c #249838 #40c858 #90e8a0
leather boots belt pouch cyans #0c4a52 #168a96 #30bcc8 #88e0e8
metal buckle yellows #6a5a0c #b09818 #e0c830 #f8ec90
white cloth ONLY if already present in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin ONLY original unchanged guide skin colours.
Background perfectly flat exact #FF00FF magenta, fully opaque.
Nothing clipped at any cell or canvas edge; maintain magenta clearance. No props, ground, floor shadow, text, labels or visible grid lines.
Return only this one edited four-frame walk SIDE sheet.
```


## tall-o6 walk front, attempt 1

Use case: identity-preserve. Edit image 1, the tall body walk FRONT guide. Produce ONLY one 1536x1024 sheet with its four front-facing walk frames, left to right contact, passing, opposite contact, passing. This is outfit o6 on body type tall.
INPUT ROLES: Image 1 / body-guide-tall-walk-front.png is the EDIT TARGET and absolute authority for anatomy, pose, scale and placement. Image 2 / tall-o6-stand.png is DESIGN ONLY: reproduce exactly its outfit pieces, colours, construction and sides on all four target poses. Image 3 / style-ref-r26.png is STYLE ONLY for confident pixel clusters and costume finish, never its characters, clothes, palette, hair, faces or props.

CRITICAL PINNING: Paint clothes over the existing guide; do not redraw, resize, reposition or reinterpret the mannequin. Copy the entire bald featureless HEAD and whole NECK pixels unchanged from image 1 in every frame. Standard-length torso, neck and arms; height comes ONLY from the already longer legs. Garment shoulders sit on the guide shoulder line, not lower. Close scarf neckline around the BASE of the neck without covering or lengthening the neck. Arms and hands exactly follow the guide, sleeves wrap around them, never move them inward/down. Bare hand endpoints exactly match the guide. Keep every leg exactly its guide length; do not lengthen boots, legs or body. Each sole follows its OWN guide foot row, with the lowest guide sole row y=887 as the absolute lower limit. Preserve unequal foot heights in contact frames: the forward foot remains higher than the back foot exactly as drawn, never plant both on one line. Keep all lifted feet connected by the shin and foreshortened boot; no floating feet. Body silhouette, foot positions and hands pinned; ONLY loose clothing moves.

DESIGN: Exactly the standing reference's knee-length red tunic with long fitted sleeves and slits at BOTH sides; blue fitted leggings; cyan soft knee boots with broad folded-over tops; green long scarf wrapped once closely at neck BASE, with BOTH broad ends hanging down the FRONT to the waist; narrow cyan belt, central small square yellow buckle, small cyan flap pouch on character's right hip / VIEWER-LEFT. Keep pouch on that side in all four front views. Preserve reference cuff structure, scarf widths, boot folds, tunic construction and details; no extra decorations. Scarf and tunic change shape with motion but retain identity. Bare hands, bald head and whole bare neck, no face, hat, hair, gloves, held objects, ground, floor shadow, text or labels.

REAL SECONDARY MOTION, visible differences of at least 2-3 ART pixels (16-24 image pixels) between frames: red tunic flaps part over each forward thigh and sway toward the trailing leg: viewer-left in frame 1, settle centred in frame 2, viewer-right in frame 3, settle centred with a different overshoot in frame 4. Hem lifts over the forward knee and drops over the rear leg. Two green scarf tails swing with a one-frame lag, as does the viewer-left pouch, while staying anchored correctly. Each frame has distinctly different flowing hem and scarf-tail contours, not four static garments. Maintain two separate scarf ends. The far/back leg and far/back arm must be clearly one full palette tone darker than the near limb.

STYLE: deliberate modern hand-pixelled sprite art, hard stepped edges on an EXACT 8x8 image-pixel block grid. Large clean flat clusters, no speckle, no dithering, no texture noise, no gradients, no blur, no antialiasing. Consistent upper-left illumination expressed ONLY with flat coded tones. Near-black #24161f outline and darkest creases. Background uniformly exact #FF00FF. Keep target canvas dimensions, all four cell centres and generous margins. Nothing cropped or crossing a cell edge.
ONLY coded colour families (dark to light):
main red tunic #6a1414 #a82424 #d84040 #f08080;
second blue leggings #14246a #2440a8 #4068d8 #88a8f0;
accent green scarf #145a1c #249838 #40c858 #90e8a0;
leather cyan boots/belt/pouch #0c4a52 #168a96 #30bcc8 #88e0e8;
metal yellow buckle #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth if already present #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin ONLY original guide skin colours; preserve head/neck exactly. No other colours.
Return only the edited four-frame front walk sheet.


## tall-o6 walk back, attempt 1

```text
Use case: identity-preserve.
EDIT image 1 directly. Output exactly one 1536x1024 sprite sheet of outfit o6 on the NEW tall body, WALK BACK ONLY: four back-facing frames in the existing four 384px cells. Preserve original canvas, anatomy, poses and registration.

INPUT ROLES:
1. body-guide-tall-walk-back.png is the EDIT TARGET, absolute authority for anatomy, silhouettes, head, whole neck, shoulders, arms, hands, legs, feet and their placement.
2. tall-o6-stand.png is the DESIGN REFERENCE: exactly this outfit on this body, same pieces, colours, construction, details and anatomical sides. Its third figure is the back-view clothing reference. Do not copy its standing pose or registration errors.
3. style-ref-r26.png is STYLE ONLY for crisp deliberate pixel clusters and readable costume folds. Never copy its people, outfits, hair, faces, colours or props.

CRITICAL GUIDE PINNING:
The NEW tall guide has STANDARD torso, neck and arms; extra height comes ONLY from the legs. Preserve the existing exact leg lengths. Copy the HEAD and the WHOLE NECK pixels UNCHANGED from image 1, including skin, shading, silhouette and outline. Bald featureless heads, no hair, face or hat.
Garment shoulders sit exactly on the guide shoulder line. Scarf neckline sits close around the BASE of the original short neck, below its protected pixels; no low neckline or long bare neck.
Arms and hands stay EXACTLY on the guide's arms and hands. Sleeves wrap those existing arms, never moving them inward or down. Bare hands preserve original silhouettes, positions and endpoints: hands end exactly where the guide's hands end, never lower.
Body silhouette, joint positions and feet stay pinned. Boots wrap the original legs and feet; NEVER lengthen legs, boots or body. Preserve each individual foot's exact x position and sole row. Absolute lowest guide sole row is y=887 (zero based); no foot below it. Do NOT plant all soles on one line: contact-frame forward foot stays HIGHER than the back foot exactly as in the guide. Preserve the raised feet and bent knees in passing frames. Each lifted boot stays attached through the shin to its own leg, no floating feet. Only loose cloth moves beyond the guide.

IDENTICAL O6 DESIGN IN ALL FOUR BACK FRAMES:
Red knee-length tunic, slits on BOTH sides, long red sleeves, reference red cuffs and restrained elbow folds, plain red hem. Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops matching the reference construction. Long green scarf wrapped ONCE closely around the base of the neck; both ends hang down the FRONT to the waist, so back view shows only the wrap across the shoulders. Do not invent hanging rear scarf tails or turn the scarf into a cape. Narrow cyan leather belt, ONE small cyan flap pouch with pale-cyan fastening on the wearer's RIGHT HIP, which is VIEWER-RIGHT in these back views. The yellow front buckle is hidden from the back; no invented rear buckle. Keep pouch side unchanged through all phases with natural arm occlusion. No extra decorations, trim, buttons, pockets, jewellery, equipment or layers.

REAL SECONDARY MOTION:
Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing.
Loose tunic flap contours MUST visibly differ by at least 2–3 ART PIXELS (16–24 image pixels) between phases, using actual displaced hem edges, not just shading.
Frame 1: hem and side flaps sway toward viewer-LEFT, toward the trailing leg; lift over the forward knee and drop over the back leg, opening the side slit over the advancing thigh.
Frame 2: hem settles toward centre and drops around passing legs, flaps close; pouch swings viewer-left one frame late while staying attached to the RIGHT hip.
Frame 3: hem and flaps sway viewer-RIGHT toward the opposite trailing leg, lift above the other forward knee and drop over the other leg, a distinct silhouette from frame 1. Pouch returns toward its anchor.
Frame 4: hem returns toward centre with a visibly different overshoot/fold contour from frame 2; pouch swings viewer-right one frame late.
Scarf ends remain anatomically on the FRONT even during their delayed swing: show only any naturally visible edge at a side, never relocate ends to the back to demonstrate motion.
Same garment lengths and design throughout: bends, overlaps and swings produce the differences. Arms, hands, body and feet stay EXACTLY in their guide positions.
Far leg and far arm ONE FULL PALETTE TONE DARKER than near limbs, including far sleeve, leggings and boot. Preserve guide near/far identity and readable connected shins.

STRICT PIXEL ART:
Every art pixel is a uniform solid 8x8 image-pixel square on the guide grid. Hard edges, clean flat connected clusters, sparse broad folds, upper-left lighting. No blur, gradients, antialiasing, speckle, mottling, dithering, grain, microtexture or stray tiny pixels. Near-black #24161f outline and darkest creases.
Use ONLY these exact coded colours:
main tunic reds #6a1414 #a82424 #d84040 #f08080
second garment leggings blues #14246a #2440a8 #4068d8 #88a8f0
accent scarf greens #145a1c #249838 #40c858 #90e8a0
leather boots belt pouch cyans #0c4a52 #168a96 #30bcc8 #88e0e8
metal hardware yellows #6a5a0c #b09818 #e0c830 #f8ec90
white cloth ONLY if already present in reference #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; do not invent white trim
skin ONLY original unchanged guide skin colours.
Perfectly uniform flat #FF00FF magenta background, fully opaque. Do not copy near-palette noise colours from references.
Nothing cut off at any cell or canvas edge; maintain magenta clearance. No props, ground, floor shadow, text, labels, borders or visible grid lines.
Return only this edited four-frame BACK walk sheet.
```


## tall-o6 walk back, attempt 2

```text
Use case: identity-preserve / precise clothing edit.
EDIT IMAGE 1 IN PLACE: body-guide-tall-walk-back.png. Output the same 1536x1024 canvas, four back-view walk frames in their existing 384px cells. Image 2, tall-o6-stand.png, is DESIGN ONLY: reproduce exactly its o6 tunic outfit, pieces, colours, details and anatomical sides. Its back view is the third figure. Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate pixel clusters; do not copy characters, costumes, anatomy or palette.

HIGHEST PRIORITY: DO NOT LENGTHEN THE LEGS OR BOOTS. Dress the existing mannequin pixels; do not redraw a taller figure. Preserve Image 1's exact torso, neck, shoulder line, arm length, hand positions, leg length and every individual foot position. Tall height already comes from the legs; torso, neck and arms have standard proportions. Boots must end ON each original guide foot's own bottom row, with the sole outline INCLUDED inside that boundary, never below it. Zero-based image coordinates, viewer-left foot / viewer-right foot:
Frame 1 (x 0–383): soles y=839 / y=887.
Frame 2 (x 384–767): soles y=879 / y=847.
Frame 3 (x 768–1151): soles y=887 / y=839.
Frame 4 (x 1152–1535): soles y=847 / y=879.
These DIFFERENT sole rows are mandatory: do not plant both feet on a shared baseline. Absolutely no boot or body pixels below y=887 anywhere. Leave the entire y=888–1023 bottom margin magenta. Keep exact guide foot x positions and leg axes; boots wrap the guide feet and shins without adding downward height. Lifted foot stays joined to its shin with a foreshortened boot, never floating. Do not copy the standing reference's leg lengths or foot positions.

COPY ALL HEAD AND WHOLE NECK PIXELS FROM IMAGE 1 UNCHANGED. Bald, featureless, no hair, face, hat. Garment shoulders sit precisely at the guide's shoulder line, not below it; no long exposed neck. Scarf neckline hugs the BASE of the neck without covering or changing the original neck. Arms and bare hands must remain at their guide coordinates: sleeves wrap those arms, never bring them inward or down. Hands end exactly at the original guide endpoints, never lower.

Outfit o6, exactly as Image 2: red knee-length tunic, slits on BOTH sides, long red sleeves with restrained elbow folds; fitted blue leggings; soft cyan knee boots with broad folded cyan tops; long green scarf wrapped once close around the neck, BOTH scarf ends hanging down the FRONT to waist. This is a back sheet, so show the green neck wrap but do not invent rear scarf tails or drape a scarf down the back. Narrow cyan waist belt, small cyan flap pouch on wearer's LEFT hip (VIEWER RIGHT in these back views), small yellow buckle on the front hidden from back. Keep the standing design's simple rear tunic panel, boot folds and pouch flap; no invented rear buckle, trim, cape, decorations or extra layers.

Real secondary motion in all four frames, while skeleton, head, neck, hands and feet remain pinned. Frames 1 and 3 contact, 2 and 4 passing. Red loose tunic hem sways LEFT toward trailing leg in frame 1, centred and settling in frame 2, RIGHT in frame 3, centred with a different overshoot in frame 4. Hem shape and loose side flaps must visibly differ by at least 2–3 ART pixels (16–24 image pixels) between phases. Lift cloth over forward knee and drop it over back leg, opening slits over forward thigh. Scarf front ends swing naturally but stay on the front, occluded in back view. Pouch swings with a one-frame delay while staying attached to the same hip; do not switch sides. Far leg and far arm follow the guide depth assignment and are one full coded tone darker. Only loose cloth moves, not the underlying body.

Pixel art: every art pixel is a uniform 8x8 image-pixel square on the guide grid. Hard stair-step edges, large flat clean colour clusters, deliberate folds, consistent upper-left lighting. No blur, gradients, texture, speckle, dithering, fine noise or stray pixels. EXACT flat #FF00FF magenta background. ONLY these coded colour families (dark to light):
main red #6a1414 #a82424 #d84040 #f08080;
second blue #14246a #2440a8 #4068d8 #88a8f0;
accent green #145a1c #249838 #40c858 #90e8a0;
leather cyan #0c4a52 #168a96 #30bcc8 #88e0e8;
metal yellow #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth if present in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin only unchanged guide skin colours; outlines and darkest creases #24161f.
Hands bare skin, no props, no ground or floor shadow, no labels or grid lines. Nothing cropped or touching cell edges. Keep original canvas, spacing and scale. The exact guide sole positions above take precedence over costume-reference boot proportions. Return only the edited four-frame BACK walk sheet.
```
