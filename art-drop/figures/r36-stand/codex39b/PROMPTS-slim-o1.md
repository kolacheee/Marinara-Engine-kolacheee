## slim-o1 stand, attempt 1

```text
Use case: identity-preserve.
Edit target: image 1, body-guide-slim-stand.png. Create ONE standing sprite sheet by dressing ONLY these three existing slim mannequins in outfit o1. Output the same 1536x1024 canvas. Image 2, codex36/o1-stand.png, is the exact DESIGN reference. Image 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters and costume readability, not for character anatomy, faces, hair, clothes, colours or poses.

Absolute geometry lock: keep image 1's FRONT, SIDE FACING RIGHT and BACK mannequins at exactly their original positions and sizes. Preserve the original spacing and the unused magenta space on the right; do not center or redistribute the three figures. Each head begins at y=280; preserve the guide's entire head and whole neck pixel-for-pixel, including outline, shape and skin shading. Heads remain bald and featureless. Do not copy image 2's head, neck, body dimensions or pose. Arms hang exactly where image 1 has them, hands remain bare at their original coordinates, feet stay at their original coordinates and baseline. Clothes may extend slightly outside the body, but the body, limbs and stance cannot move. Keep the leg separation, including the one-art-pixel magenta gap where shown. Nothing touches or is clipped by a cell boundary.

Fit the exact o1 wayfarer costume from image 2 to image 1's SLIM body: narrow shoulders, narrow torso and waist, narrow hips, thin arms and slim legs. The slim body must remain visible in the clothing silhouette, not become the broad original costume body. Jacket and sleeves follow the slim form, with small weighted folds; do not pad the shoulders or widen the torso.

Identical outfit across all three views, with the same pieces, colours, construction and anatomical sides as image 2:
- Hip-length RED belted jacket with red rolled sleeve cuffs, over a BLUE shirt, and BLUE slim trousers.
- The jacket neckline/collar fits closely around the BASE of the neck. Preserve the whole exposed guide neck unchanged; no low/open neckline or exposed chest, no garment climbing over the neck.
- Short GREEN shoulder cape pinned at the front with YELLOW metal clasp hardware, hanging to mid-back. Preserve its wrapped shoulder shape and angular weighted folds from the design, resized to the slender shoulders.
- GREEN diagonal waist sash with exactly two hanging tails at the wearer's RIGHT hip (image 2 front viewer-left, back viewer-right). Preserve that side in all views.
- CYAN leather belt with YELLOW rectangular buckle; CYAN diagonal satchel strap runs from wearer's RIGHT shoulder to wearer's LEFT hip. In front view it descends from upper viewer-left to lower viewer-right; in back view it descends from upper viewer-right to lower viewer-left.
- CYAN flap satchel/pouch with YELLOW fastening at wearer's LEFT hip (front viewer-right, back viewer-left); preserve the side view layering and pouch placement shown by image 2.
- CYAN leather cuffed ankle boots with broad folded cuffs and simple flat highlight clusters, fitted over the guide's original feet. No change to foot placement.
Do not swap sash and pouch sides, omit either sash tail, invent accessories, or copy any different outfit from image 3. Respect the design's occlusions from each angle rather than displaying all front-facing details on the back.

Rendering: clean modern hand-pixelled game sprites, flat confident colour shapes and deliberate folds; one consistent upper-left light rendered with discrete tones. Every art pixel is an aligned 8x8 block of image pixels. Hard stair-step edges, flat clean clusters, solid broad colour regions, near-black #24161f outline and darkest creases. No subpixel detailing, blur, gradients, antialiasing, speckle, dither, texture noise, painterly shading or 3D rendering. Cloth hangs with weight in the neutral relaxed standing pose; elbows and hands remain pinned to the guide.

STRICT coded palette, ONLY the following colours for the clothes, with the guide's existing skin colours retained unchanged:
Main jacket RED: #6a1414 #a82424 #d84040 #f08080.
Second garments BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent cape and sash GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather boots, belt, strap and pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckles and clasps YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth if already present in the design only: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Outlines/darkest creases: #24161f. Skin: only original guide skin colours.
Background is exactly uniform opaque #FF00FF magenta, including between limbs. No ground, floor, floor shadow, cast shadow, props, text, labels, frame lines, hair, facial features, hats or ornaments. Return only the finished three-view sheet.
```


## slim-o1 walk side, attempt 1

```text
Use case: identity-preserve.
Create ONE edited sprite sheet, outfit o1 wayfarer on body type SLIM, walk SIDE ONLY.
INPUT 1, body-guide-slim-walk-side.png, is the IMAGE TO EDIT and sole authority for geometry. INPUT 2, slim-o1-stand.png, is the exact OUTFIT DESIGN reference, including its side-view layering and the anatomical sides of all accessories. INPUT 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled costume clusters. Never copy input 3's characters, hair, faces, outfits, props or colours.

Edit input 1 in place: keep its 1536x1024 canvas, four equally spaced walk frames facing RIGHT, and all original positions and proportions. Left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Each occupies its existing 384-pixel-wide cell. Keep every figure completely within its cell with magenta clearance. No cropping or clipping, no rearrangement or rescaling.
ABSOLUTE LOCK: preserve input 1's entire bald HEAD and whole exposed NECK pixel-for-pixel, including skin, shading, contour and outline. Do not redraw them or copy the head from input 2. No hair, face, hat or head ornament. Keep the underlying slim body silhouette and limb geometry exactly aligned to the guide. Keep hands bare skin and pinned to the original hand positions and shapes. Keep feet and leg joints pinned to their exact guide positions. A raised boot must be visibly connected through the shin to its leg, never a floating foot. The far arm and far leg, as indicated by the guide's darker limbs, are one full palette tone darker than the near arm and near leg. Maintain a narrow torso, narrow hips, thin arms and slim legs.

Dress all FOUR frames in the IDENTICAL costume from input 2:
RED hip-length belted jacket, rolled red sleeves and red rolled cuffs over a BLUE shirt; BLUE slim trousers. A close red neckline sits around the BASE of the neck, leaving the WHOLE original neck untouched, with no low/open neckline or exposed chest.
GREEN short shoulder cape pinned at the front with YELLOW metal clasp hardware, hanging only to mid-back; same shoulder construction and attachment as the standing design.
GREEN waist sash, exactly TWO hanging ends at the wearer's RIGHT hip. CYAN leather diagonal satchel strap from wearer's RIGHT shoulder to wearer's LEFT hip; CYAN flap pouch with YELLOW fastening at the wearer's LEFT hip. Keep these anatomical sides fixed through all four poses. Use the side view of input 2 for visible layering: cyan pouch sits behind the near arm at the rear/left of the side silhouette, green sash tails fall on the other hip toward the front/right; the strap runs down the front edge of the torso. Do not mirror accessories or move them to the opposite hip to reveal them.
CYAN belt with YELLOW rectangular buckle; CYAN ankle boots with broad folded cuffs, following the original foot angles. Same pieces, lengths, colours and details in every frame, only deformed naturally by walking. No added accessories, gloves or props.

REAL SECONDARY MOTION IS REQUIRED: only the loose clothing moves away from the guide; the body, hands and feet stay fixed. Make the cape's free tip, jacket hem and two sash ends visibly different across the four frames by at least 2-3 ART pixels (16-24 image pixels), with four distinct outlines, not four copies of hanging cloth.
FRAME 1 CONTACT: cape free edge streams BACK/LEFT, jacket rear hem flares back and lifts, sash ends swing back with their hip anchor fixed. Front jacket panels open around the forward thigh.
FRAME 2 PASSING: cape settles closer to the back and hangs lower; jacket hem closes and drops, sash tails hang down with slight lag. Compared with frame 1 move free cloth tips at least 16-24 image pixels.
FRAME 3 OPPOSITE CONTACT: cape streams back/left again with a distinct lower ripple/angle from frame 1; jacket hem lifts over the other forward thigh and its front panels open. Sash ends trail with a different swing angle and overlap than frame 1, at least 2-3 art pixels of visible difference.
FRAME 4 PASSING: cape settles and overshoots slightly FORWARD/RIGHT; jacket hem closes and drops; sash ends overshoot forward, with visibly different tips from frame 2 by at least 16-24 pixels. Keep folds broad and readable, retain the cape's short length and the sash's two separate tails. Pouch and cuffs react modestly with the motion while retaining their construction.

Rendering: clean modern hand-pixelled game sprites, flat confident colour shapes, discrete upper-left lighting, deliberate large clusters. Every art pixel is a uniformly filled aligned 8x8 block of image pixels. Hard stair-step edges, no antialiasing, gradients, blur, fine texture, speckle, isolated stray pixels, dithering or painterly/3D shading. Do not copy the fine colour noise in the design reference. Outline and deepest creases are exact near-black #24161f.

ONLY THESE EXACT CODED COLOURS:
Main jacket RED: #6a1414 #a82424 #d84040 #f08080.
Second garments BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent cape/sash GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt/strap/pouch/boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal hardware YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, with head and neck untouched.
Outline: #24161f. Background: perfectly flat opaque #FF00FF magenta everywhere outside the sprites, including between limbs.
No ground, floor shadow, cast shadow, text, frame labels, grid lines, extra figures, hair, face, hat, props or scenery. Return only the finished four-frame right-facing walk side sheet.
```


## slim-o1 walk front, attempt 1

```text
Use case: identity-preserve.
Create ONE edited sprite sheet: outfit o1 wayfarer on body type SLIM, walk FRONT ONLY.
INPUT 1, body-guide-slim-walk-front.png, is the IMAGE TO EDIT and the sole geometry authority. INPUT 2, slim-o1-stand.png, is the exact OUTFIT DESIGN reference: copy its front-view pieces, colours, construction, details and anatomical sides onto all four guide poses. INPUT 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled costume clusters; never copy its characters, clothes, anatomy, hair, faces, props or palette.

Edit input 1 in place on the same 1536x1024 canvas. Keep four front-facing frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Preserve their existing positions and spacing within their four 384-pixel-wide cells. No rearrangement, rescaling, cropping or clipping; every figure and moving garment must remain inside its own cell with magenta clearance.

ABSOLUTE GEOMETRY LOCK: preserve the entire bald HEAD and whole exposed NECK from input 1 pixel-for-pixel, including skin shading, contour and outline. Do not repaint them or copy input 2's head and neck. No hair, face, hat or head ornament. Keep the underlying slim body silhouette, narrow shoulders and hips, thin limbs, all joints, hands and feet at the guide's exact positions. Bare hands stay the original skin and original shape. Clothing follows these exact poses; only loose cloth can move independently. Boots enclose the guide feet without moving them. Each lifted boot must visibly connect through a continuous trouser shin to its leg, never a floating foot. Preserve the leg separation where present.

Dress all FOUR frames in the IDENTICAL outfit from input 2:
- RED hip-length belted jacket with rolled red sleeves and red rolled cuffs over a BLUE shirt, BLUE slim trousers.
- The red neckline sits close around the BASE of the neck as in the standing design. Leave the WHOLE original neck untouched above it. No low/open neckline or exposed chest, no cloth covering the neck.
- Short GREEN shoulder cape with the same wrapped shoulder construction, front paired YELLOW clasp hardware and mid-back length.
- GREEN diagonal waist sash with exactly TWO hanging ends at the wearer's RIGHT hip, viewer-LEFT in this front view.
- CYAN leather belt with YELLOW rectangular buckle. CYAN diagonal satchel strap starts at the wearer's RIGHT shoulder (upper viewer-LEFT) and descends to the wearer's LEFT hip (lower viewer-RIGHT).
- CYAN flap pouch with YELLOW fastening at the wearer's LEFT hip, viewer-RIGHT. Never swap pouch and sash sides.
- CYAN ankle boots with broad folded cuffs and simple flat highlight clusters, fitted to the guide's original foot positions and angles.
Preserve all pieces, lengths, colours and details across the four frames; only pose-dependent deformation and loose-cloth motion may differ. No invented accessories or props. Fit the slim body, do not pad or widen it.

REAL SECONDARY MOTION, following the front-view walk brief:
The cape free edges and jacket hem sway toward the trailing leg: viewer-LEFT in frame 1, CENTRED in frame 2, viewer-RIGHT in frame 3, CENTRED in frame 4. Make the free edges move at least 2-3 ART pixels (16-24 image pixels) relative to their body anchors between frames. Use clearly distinct outlines, not a frozen costume duplicated four times. Frame 2 settles downward; frame 4 settles with a distinct ripple/vertical overshoot so those two centred frames are visibly different by 2-3 art pixels at the loose tips.
The hem lifts over the forward thigh/knee and drops over the rear leg: frame 1 forward leg is viewer-RIGHT, frame 3 forward leg is viewer-LEFT; passing frames close and settle.
The TWO sash ends and the pouch swing the same way ONE FRAME LATE: frame 1 near centre, frame 2 leftward, frame 3 near centre, frame 4 rightward. Their hip anchors and anatomical sides stay fixed; only their dangling parts swing. Sash tips change by at least 16-24 image pixels and retain two separately readable ends. Pouch swing is restrained enough to keep it on viewer-RIGHT. Cuffs react modestly without moving the bare hands.
The far/back arm and leg indicated by the guide are clearly ONE FULL PALETTE TONE DARKER than the near arm and leg; apply this to sleeves, trousers and boots, retaining the pinned skin. Depth must read clearly, especially the rear/lifted shin and its attached foreshortened boot. Do not lighten both legs equally.

Rendering: clean modern hand-pixelled game sprites, flat confident colour shapes, discrete upper-left lighting and deliberate large clusters. Every art pixel is a uniformly filled aligned 8x8 block of image pixels. Hard stair-step edges, flat solid regions, no blur, antialiasing, gradients, speckle, dither, isolated stray pixels, fine colour noise, texture or painterly/3D shading. Do not copy the fine colour noise in the design reference. Outline and deepest creases are exact near-black #24161f.

ONLY THESE EXACT CODED COLOURS:
Main jacket RED: #6a1414 #a82424 #d84040 #f08080.
Second garments BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent cape/sash GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt/strap/pouch/boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal hardware YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the guide's original skin colours, with head and whole neck untouched.
Outline: #24161f.
Background: perfectly flat opaque #FF00FF magenta everywhere outside the sprites, including between limbs. No ground, floor, floor shadow, cast shadow, text, frame labels, grid lines, extra figures, hair, facial features, hats, props or scenery. Return only the finished four-frame front-walk sheet.
```


## slim-o1 walk back, attempt 1

```text
Use case: identity-preserve.
Create ONE edited sprite sheet: outfit o1 wayfarer on body type SLIM, walk BACK ONLY.
INPUT 1, body-guide-slim-walk-back.png, is the IMAGE TO EDIT and sole geometry authority. INPUT 2, slim-o1-stand.png, is the exact OUTFIT DESIGN reference; use its BACK view for the same pieces, colours, construction, details and their anatomical sides. INPUT 3, style-ref-r26.png, is STYLE ONLY for readable hand-pixelled costume clusters. Never copy input 3's characters, anatomy, outfits, faces, hair, props or colours.

Edit input 1 in place on the same 1536x1024 canvas. Keep its four BACK-facing walk frames, left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Keep their existing positions and spacing inside four 384-pixel-wide cells. No rearrangement, rescaling, cropping or clipping. Every figure, boot and moving garment must stay completely within its own cell with magenta clearance.

ABSOLUTE GEOMETRY LOCK: preserve input 1's entire bald HEAD and whole exposed NECK pixel-for-pixel, including outline, contour and skin shading. Do not repaint them or copy input 2's head and neck. No hair, face, hat or head ornament. Keep the underlying slim body silhouette, narrow shoulders and hips, thin limbs, all joints, feet and bare hands pinned exactly to the guide. Garments dress these exact poses; only loose cloth moves independently. Boots enclose the guide feet without moving them. Each lifted boot stays visibly connected through a continuous trouser shin to its leg, never a floating foot. Preserve leg separation where present.

Dress all FOUR frames in the IDENTICAL costume from input 2:
- RED hip-length belted jacket with rolled red sleeves and red rolled cuffs over a BLUE shirt, BLUE slim trousers.
- The red neckline sits close around the BASE of the neck as in the standing design. Preserve the WHOLE original neck above it unchanged. No low/open neckline or exposed chest, no garment climbing over the neck.
- Short GREEN shoulder cape with the same wrapped shoulder construction, angular folds and mid-back length. Front clasp hardware is naturally hidden from this back view; do not invent a back clasp.
- GREEN diagonal waist sash, exactly TWO separate hanging ends at the wearer's RIGHT hip, viewer-RIGHT in this back view.
- CYAN leather belt and CYAN diagonal satchel strap running from wearer's RIGHT shoulder (upper viewer-RIGHT) down to wearer's LEFT hip (lower viewer-LEFT), OVER the cape as in the standing back view.
- CYAN flap pouch with YELLOW fastening at the wearer's LEFT hip, viewer-LEFT. Do not mirror the strap, swap accessory sides, or add a front belt buckle on the back.
- CYAN cuffed ankle boots with broad folded cuffs and simple flat highlight clusters, fitted over the guide's exact feet and foot angles.
Same pieces, lengths, colours and details in every frame, only deformed naturally by walking. Retain the slim fit; do not pad or widen the body. Bare hands, no gloves, props or invented accessories.

REAL SECONDARY MOTION, following the back-view walk brief:
Cape free edges and jacket hem sway toward the trailing leg: viewer-LEFT on FRAME 1, CENTRED on FRAME 2, viewer-RIGHT on FRAME 3, CENTRED on FRAME 4. Free tips must visibly shift by at least 2-3 ART pixels (16-24 image pixels) relative to their body anchors. Draw four distinct loose-cloth silhouettes, not a static outfit copied four times.
FRAME 1 CONTACT: short cape lower edge sweeps left and lifts on its right, jacket hem flares left, hem lifts over the forward thigh and drops over the rear leg.
FRAME 2 PASSING: cape and hem settle centred and lower; retain a leftward lag in the dangling accessories.
FRAME 3 OPPOSITE CONTACT: cape and hem sweep right, reversing the contact-frame ripple and hem tilt over the opposite leg.
FRAME 4 PASSING: cape and hem return centred with a distinct downward/vertical overshoot and reversed fold from frame 2; loose tips differ by 2-3 art pixels even between the two centred frames.
The TWO sash ends and pouch swing the same way ONE FRAME LATE: frame 1 near their neutral hanging position, frame 2 leftward, frame 3 near neutral, frame 4 rightward. Their anchors and anatomical sides remain fixed. Keep the two sash tips separately readable on viewer-RIGHT even when they swing left, and keep the pouch on viewer-LEFT. Sash tip displacement must visibly reach 16-24 image pixels; the pouch swings modestly from its strap. Cuffs respond without moving the hands.
The far/back arm and leg indicated by the guide's darker limbs are clearly ONE FULL PALETTE TONE DARKER than the near arm and leg. Apply this to sleeves, trousers and boots, retaining the pinned skin. Depth must read clearly, including the rear/lifted shin and its attached foreshortened boot. Do not shade both legs equally.

Rendering: clean modern hand-pixelled game sprites, flat confident colour shapes, discrete upper-left lighting and deliberate large clusters. Every art pixel is a uniformly filled aligned 8x8 block of image pixels. Hard stair-step edges and clean solid regions. No antialiasing, blur, gradients, speckle, dither, isolated stray pixels, fine colour variation, texture noise, painterly shading or 3D rendering. Do not copy the fine colour noise in the design reference. Outline and deepest creases are exact near-black #24161f.

ONLY THESE EXACT CODED COLOURS:
Main jacket RED: #6a1414 #a82424 #d84040 #f08080.
Second garments BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent cape/sash GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt/strap/pouch/boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal hardware YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, with head and whole neck untouched.
Outline: #24161f.
Background: perfectly flat opaque #FF00FF magenta everywhere outside the sprites, including between limbs. No ground, floor, floor shadow, cast shadow, text, frame labels, grid lines, extra figures, hair, face, hats, props or scenery. Return only the finished four-frame back-walk sheet.
```


## slim-o1 stand, attempt 2

```text
Use case: identity-preserve. EDIT image 1 in place; ONE sheet only, standing outfit o1 on SLIM.
Image 1 = body-guide-slim-stand.png, the actual edit target and exclusive authority for all anatomy, positions and dimensions.
Image 2 = codex36/o1-stand.png, exact OUTFIT DESIGN reference only: same pieces, colours, construction, details and sides, fitted to the slim guide.
Image 3 = style-ref-r26.png, STYLE ONLY: confident flat hand-pixelled clusters and readable costume detail, never its characters, clothes, anatomy or palette.

HIGHEST PRIORITY: DO NOT MOVE THE ARMS OR HANDS. Dress the existing guide, do not draw replacement mannequins. The previous rejected edit moved both arms 2 art pixels (16 image pixels) inward. This time retain the guide's entire arm centerlines, elbows, wrists and bare hands at their EXACT original x,y coordinates. Sleeves wrap around those existing arms, with their centers on the guide arms; do not pull sleeves or hands toward the torso, and do not lower them. Slim means the guide's narrow torso and limbs, NOT reducing its arm spacing. Preserve the existing bare forearm/hand pixels below the rolled cuffs. No new hand silhouettes. FRONT outer arms occupy x88..143 at left and x240..295 at right at y520. Front finger-end blocks are x96..119 and x264..287 at y648..655. BACK outer arms at y520 occupy x856..911 and x1008..1063; their last finger blocks are x872..879 and x1040..1047 at y648..655. These landmarks must remain exactly aligned with image 1, not with image 2. SIDE arm and hand follow image 1 exactly, including its forward/right hand projection around x568..623; do not copy image 2's side-arm position. Do not shift any hand by even one 8-pixel block.

Preserve image 1's entire bald HEAD and whole NECK pixel-for-pixel: original outlines, contours, skin colours and shading unchanged. Do not redraw or improve them. Garment shoulders begin on the guide's shoulder line around y424; the close neckline wraps around the BASE of the original neck, leaving the full original neck uncovered, no long bare neck, no dropped shoulders and no low/open neckline. No hair, face, hat or head accessory.

Preserve exact 1536x1024 canvas, magenta background and guide positions: FRONT in first 384px cell, SIDE facing RIGHT in second, BACK in third; fourth cell remains empty. No recentering, rearranging, scaling or cropping. Slim torso, narrow waist/hips, thin arms and legs stay slim inside fitted clothing. Keep legs their exact original length, knees and ankles where they are. Fit boots over the original feet without lengthening legs, boots or body. Every sole ends at y887, never below y887. Preserve the original trouser leg separation. All figures and garment edges remain inside their cells with margin.

Copy EXACT outfit o1 from image 2 in all three views:
- Hip-length RED belted jacket with rolled RED sleeves/cuffs over a BLUE shirt, BLUE slim trousers. Same panel construction and jacket length, fitted to the guide's slim body.
- Short GREEN shoulder cape pinned with the same paired YELLOW metal front clasp, wrapping over shoulders and hanging only to mid-back; same characteristic broad folds.
- GREEN diagonal waist sash with exactly TWO hanging ends at the wearer's RIGHT hip: viewer-LEFT in FRONT, viewer-RIGHT in BACK.
- CYAN leather belt with rectangular YELLOW front buckle; CYAN diagonal satchel strap from wearer's RIGHT shoulder to wearer's LEFT hip. FRONT strap descends upper viewer-left to lower viewer-right; BACK strap descends upper viewer-right to lower viewer-left across the cape.
- CYAN flap pouch with YELLOW fastening at wearer's LEFT hip: viewer-RIGHT in FRONT and viewer-LEFT in BACK. RIGHT-facing SIDE retains reference layering: pouch behind the near arm toward the rear/left of the silhouette, sash tails toward front/right. Do not swap or mirror accessory sides.
- CYAN ankle boots with broad folded cuffs, fitted to original feet and exact sole row.
Keep all pieces, colours and details identical across the three views, naturally occluded where appropriate. No added pieces or accessories. Bare hands and relaxed unchanged guide stance. Cloth hangs with weight, cape and sash fall naturally, sleeves crease around existing elbows.

Render clean modern hand-pixelled game sprites with upper-left lighting in discrete flat tones. Every art pixel is a uniformly filled 8x8 image-pixel square aligned to the canvas grid. Hard stair-step edges, broad flat clean clusters. NO antialiasing, soft edges, gradients, texture, speckle, dither, tiny noise, painterly shading or 3D rendering. Do not reproduce colour noise from the reference images. Near-black outlines and darkest creases are exact #24161f.

ONLY these coded colours:
main jacket RED #6a1414 #a82424 #d84040 #f08080
second shirt/trousers BLUE #14246a #2440a8 #4068d8 #88a8f0
accent cape/sash GREEN #145a1c #249838 #40c858 #90e8a0
leather boots/belt/strap/pouch CYAN #0c4a52 #168a96 #30bcc8 #88e0e8
metal buckles/clasp YELLOW #6a5a0c #b09818 #e0c830 #f8ec90
white cloth only where design requires #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: original guide colours only, head/neck and exposed hands copied unchanged
outline #24161f
background perfectly flat opaque #FF00FF, including gaps between limbs.

No props, ground, floor, floor shadow, cast shadow, labels, text, grid lines, extra figures or scenery. Return only the finished three-view standing sheet. Final priority check: original arm spacing and hands EXACTLY pinned, shoulders on guide shoulder line, original head and entire neck unchanged, original leg length and soles ending y887.
```


## slim-o1 walk front, attempt 2

```text
Use case: identity-preserve. EDIT IMAGE 1 IN PLACE. Output one 1536x1024 four-frame FRONT walk sprite sheet, outfit o1 wayfarer on the SLIM body.
IMAGE 1: body-guide-slim-walk-front.png is the EDIT TARGET and exclusive authority for all anatomy, coordinates, silhouettes and poses.
IMAGE 2: slim-o1-stand.png is the exact OUTFIT DESIGN reference, using its front view: same pieces, colours, construction, details and sides.
IMAGE 3: style-ref-r26.png is STYLE ONLY for confident flat hand-pixelled clusters; do not copy its people, costumes, anatomy, hair, faces, props or palette.

HIGHEST PRIORITY: PAINT CLOTHING AROUND THE EXISTING GUIDE ARMS AND FEET. Never draw replacement anatomy. The rejected attempt pulled both arms/hands about 16 image pixels inward and put boots 19-27 pixels too low. Correct those exact errors: preserve the guide arm spacing, arm centerlines, shoulders, elbows, wrists and original bare hands at their EXACT x,y coordinates. Sleeves wrap the existing arms; never move them inward or down. Slim means the guide's narrow torso and limbs, NOT narrower arm spacing. Preserve the exposed forearms and hand skin pixels below the rolled cuffs.
Arm anchors, absolute image coordinates:
Frame 1 at y520: left arm x96..143, right arm x248..295; last finger blocks at y632..639 are x104..119 and x264..279.
Frame 2 at y520: left arm x472..527, right arm x624..679; last finger blocks at y648..655 are x480..503 and x648..671.
Frame 3 at y520: left arm x856..903, right arm x1008..1055; last finger blocks at y632..639 are x872..887 and x1032..1047.
Frame 4 at y520: left arm x1240..1295, right arm x1392..1447; last finger blocks at y648..655 are x1248..1271 and x1416..1439.
Do not shift any of these landmarks even one 8-pixel art block. Copy the original hands, do not redesign fingers.

HEAD AND WHOLE NECK: copy all their pixels from image 1 UNCHANGED, including contour, shading and outline. Keep bald, featureless, no hair, face, hat or ornament. Garment shoulders sit on the guide shoulder line around y424; neckline sits close around the BASE of the neck. No dropped shoulders, long bare neck, open/low neckline or exposed chest. Do not copy the altered head or anatomy from image 2.

LEGS AND FEET: exact original leg lengths, shin bends and foot locations. Boots wrap directly around the existing feet; do not add length under them or extend a trouser shin. All soles must stay on the original guide sole pixels; y887 is the absolute lowest allowed guide sole row, and NOTHING may descend below it. Preserve the higher foot placements in contact/lifted poses rather than moving all feet to the bottom row. Guide bottommost pixels: contact frames 1 and 3 end at y879; passing frames 2 and 4 end at y887. Preserve these actual guide silhouettes exactly, including each higher lifted foot. Each lifted boot connects continuously to its bent leg, never a floating foot. Preserve the leg gap. Boots must not be lengthened to accommodate their cuffs; fit cuffs above the existing ankles.

Keep image 1's four front-facing frames left to right: contact, passing, opposite contact, passing. Preserve canvas, scale, positions, all joints, body silhouette and spacing within four 384px-wide cells. No recentering, rearranging, cropping or clipping. Nothing touches a cell edge. Only loose cloth moves independently.

EXACT OUTFIT from image 2 on all four frames:
RED hip-length belted jacket, rolled RED sleeves/cuffs over BLUE shirt, BLUE slim trousers.
Short GREEN shoulder cape with the same wrapped shoulder construction, paired YELLOW front clasp and mid-back length.
GREEN diagonal waist sash with exactly TWO hanging ends at wearer's RIGHT hip, viewer-LEFT.
CYAN belt with rectangular YELLOW buckle. CYAN diagonal satchel strap from wearer's RIGHT shoulder (upper viewer-LEFT) to wearer's LEFT hip (lower viewer-RIGHT).
CYAN flap pouch with YELLOW fastening at wearer's LEFT hip, viewer-RIGHT. Never swap pouch and sash sides.
CYAN cuffed ankle boots with broad folded cuffs, fitted to the guide's original feet rather than the stand reference's feet.
Retain all lengths, panels, colours, hardware and accessory sides; do not invent pieces. Hands bare skin, no gloves or props.

REAL SECONDARY MOTION, minimum 2-3 art pixels (16-24 image pixels) of visible loose-tip displacement relative to body anchors:
Cape free edges and jacket hem sway LEFT in frame 1, CENTRE in frame 2, RIGHT in frame 3, CENTRE in frame 4. Frame 2 settles downward; frame 4 has a different vertical overshoot/ripple at the free tips so the two centred frames also visibly differ by 16-24 pixels. Shoulder anchors, arms and hands never move to create this effect.
Hem lifts over the forward thigh/knee and drops over the rear leg: frame 1 forward leg viewer-RIGHT, frame 3 forward leg viewer-LEFT; passing frames close and settle.
The TWO sash ends and pouch swing the same way ONE FRAME LATE: frame 1 neutral, frame 2 leftward, frame 3 neutral, frame 4 rightward. Fixed hip anchors and sides; only dangling parts move. Keep two separate readable sash ends, and keep the pouch on viewer-RIGHT. Pouch swing modest; sash tips clearly shift 16-24 pixels. Rolled cuffs follow the existing arms without moving bare hands.
The far/back arm AND leg, as indicated by the guide, are one full palette tone darker than the near arm and leg; apply to sleeves, trousers and boots. Preserve original exposed skin. Depth follows the alternating gait, never the same arbitrarily chosen side throughout.

RENDERING: 8x8 block grid: every art pixel is a uniformly filled 8x8 square of image pixels aligned to the canvas. Hard edges, clean flat confident clusters, discrete upper-left lighting. No blur, gradients, antialiasing, speckle, dither, texture noise, isolated tiny pixels or 3D/painterly shading. Do not copy noise from either reference. Near-black outline and darkest creases #24161f.
ONLY these exact coded colours:
main RED #6a1414 #a82424 #d84040 #f08080
second BLUE #14246a #2440a8 #4068d8 #88a8f0
accent GREEN #145a1c #249838 #40c858 #90e8a0
leather CYAN #0c4a52 #168a96 #30bcc8 #88e0e8
metal YELLOW #6a5a0c #b09818 #e0c830 #f8ec90
white cloth only where already in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: original guide colours; copy head, whole neck and exposed hand pixels unchanged
outline #24161f
background perfectly flat opaque #FF00FF magenta everywhere outside sprites, including between limbs.
No ground, floor, floor shadow, cast shadow, scenery, text, labels or grid lines.
Return ONLY the edited four-frame front walk sheet. Final priority: hands on guide hands, sleeves on guide arms, shoulders on guide shoulder line, original head/neck unchanged, boots on original feet with no extra leg length and no pixels below y887.
```


## slim-o1 walk back, attempt 2

```text
Use case: identity-preserve. EDIT IMAGE 1 IN PLACE: one 1536x1024 BACK WALK sheet, outfit o1 wayfarer on body type SLIM.
Image 1 = body-guide-slim-walk-back.png: EDIT TARGET, sole authority for anatomy, pose, coordinates and silhouette.
Image 2 = slim-o1-stand.png: exact OUTFIT DESIGN reference, especially its BACK view. Same pieces, colours, construction, details and sides.
Image 3 = style-ref-r26.png: STYLE ONLY for confident flat pixel clusters and costume readability, never its characters, clothes, anatomy, faces, hair, props or palette.

MOST IMPORTANT: KEEP THE GUIDE'S ARMS AND HANDS EXACTLY WHERE THEY ARE. Paint clothing around the EXISTING arms; do not generate replacement anatomy. The rejected attempt pulled arms and hands about 2 art pixels / 16 image pixels inward. Preserve the ORIGINAL arm spacing, arm centerlines, shoulders, elbows, wrists and bare hand pixels. Sleeves wrap the guide arms at their original coordinates, never pulled inward or lowered. Slim means narrow torso and limbs, NOT reducing arm spacing. Copy exposed forearm and hand skin below the rolled cuffs unchanged. Do not copy the standing reference's limb positions.

Absolute arm/hand anchors on image 1:
FRAME 1: at y520, viewer-left arm spans x88..143 and viewer-right arm x240..287. Left fingertips end at y655 (last block x104..119, y648..655); RIGHT fingertips end at y599 (x264..279, y592..599). Left hand is LOWER, right hand is HIGHER.
FRAME 2: at y520, arms span x472..527 and x624..679. Both hands end at y647, with last finger blocks x480..503 and x648..671 at y640..647.
FRAME 3: at y520, arms span x864..911 and x1008..1063. LEFT fingertips end at y599 (x872..887, y592..599); RIGHT fingertips end at y655 (x1032..1047, y648..655). THIS REVERSES FRAME 1: left hand HIGHER, right hand LOWER. Do not repeat frame 1 arm swing.
FRAME 4: at y520, arms span x1240..1295 and x1392..1447. Both hands end at y647, with last finger blocks x1248..1271 and x1416..1439 at y640..647.
These are fixed guide landmarks, not approximate targets. Do not shift hands even one art block. Sleeves follow each guide arm independently.

HEAD AND WHOLE NECK: copy image 1's original pixels unchanged, including outline, shape and shading. Bald and featureless; no hair, face, hat or ornament. Garment shoulders sit on the guide shoulder line around y424. Neckline wraps closely around the BASE of the neck, leaving the entire original neck untouched above it. No dropped shoulders, long bare neck, low/open neckline or exposed chest. Never substitute image 2's head or neck.

FEET AND LEGS: preserve exact original leg lengths, shin bends, ankle locations and foot silhouettes. Boots wrap directly around the guide feet; fit cuffs ABOVE original ankles without adding any leg length or pixels under the original soles. Overall lowest sole row is y887; nothing may extend below it. Preserve the actual higher foot rows in the gait, not a flattened common baseline:
frame 1 viewer-left sole y839, viewer-right sole y887;
frame 2 viewer-left sole y879, viewer-right sole y847;
frame 3 viewer-left sole y887, viewer-right sole y839;
frame 4 viewer-left sole y847, viewer-right sole y879.
Keep each foot at its own guide position. A lifted boot is continuously connected to its trouser shin, never floating. Keep the guide's separation between legs. Do not lengthen body, boots or legs.

Four BACK-facing walk frames left to right: contact, passing, opposite contact, passing. Preserve canvas, scale, positions, body silhouette and cell spacing: four 384px-wide cells. No recentering, rearrangement, scaling or cropping. All clothing and feet remain inside their own cells with magenta clearance. Only loose cloth moves independently.

EXACT OUTFIT from image 2, identical on all four figures:
RED hip-length belted jacket with rolled RED sleeves/cuffs over BLUE shirt; BLUE slim trousers.
Short GREEN shoulder cape with the same wrapped shoulders, angular broad folds and mid-back length. Front clasp is naturally hidden from behind; do not invent a back clasp.
GREEN diagonal waist sash with exactly TWO hanging ends at wearer's RIGHT hip, viewer-RIGHT in these back views.
CYAN leather belt and diagonal satchel strap running from wearer's RIGHT shoulder (upper viewer-RIGHT) to wearer's LEFT hip (lower viewer-LEFT), OVER the cape, matching the standing back view.
CYAN flap pouch with YELLOW fastening at wearer's LEFT hip, viewer-LEFT. No side swaps, mirrored strap or invented back belt buckle.
CYAN cuffed ankle boots with broad folded cuffs and simple flat highlight clusters, shaped around the original walk feet.
Keep pieces, lengths, colours, details and anatomical sides consistent in all frames, naturally occluded where appropriate. Bare skin hands, no gloves, props or additional accessories.

REAL SECONDARY MOTION: cape free edge and jacket hem sway toward trailing leg: LEFT in frame 1, CENTRED in frame 2, RIGHT in frame 3, CENTRED in frame 4. Free tips must visibly differ by at least 2-3 art pixels = 16-24 image pixels relative to their body anchors. Four distinct loose-cloth silhouettes, not a copied static outfit.
Frame 1: cape lower edge sweeps left, jacket hem flares left; hem rises over forward thigh and falls over rear leg.
Frame 2: cape/hem settle centred and down.
Frame 3: cape/hem sweep right, reversing the contact-frame ripple.
Frame 4: centred with distinct downward overshoot and reversed fold; free edge differs from frame 2 by 16-24px without moving the shoulders.
Sash ends and pouch swing the same way ONE FRAME LATE: frame 1 neutral, frame 2 leftward, frame 3 neutral, frame 4 rightward. Hip anchors and anatomical sides fixed. Two separate sash tips remain readable on viewer-right; pouch remains viewer-left. Clear 16-24px sash tip travel and modest visible pouch swing. Cuffs follow original arms without relocating hands.
The far/back arm AND leg indicated by darker limbs in image 1 are ONE FULL PALETTE TONE DARKER than near limbs. Apply to sleeves, trousers and boots; retain original exposed skin. Depth follows the actual alternating guide gait, particularly frame 3, never an arbitrarily fixed side.

RENDERING: clean hand-pixelled sprites, discrete upper-left lighting. Each art pixel is a uniformly filled 8x8 image-pixel square aligned to the canvas grid. Hard stair-step edges, flat clean confident clusters. NO blur, antialiasing, gradients, speckle, dither, texture noise, stray tiny pixels, painterly shading or 3D rendering. Do not reproduce colour noise from the references. Near-black outline and darkest creases #24161f.
ONLY these exact coded colours:
main RED #6a1414 #a82424 #d84040 #f08080
second BLUE #14246a #2440a8 #4068d8 #88a8f0
accent GREEN #145a1c #249838 #40c858 #90e8a0
leather CYAN #0c4a52 #168a96 #30bcc8 #88e0e8
metal YELLOW #6a5a0c #b09818 #e0c830 #f8ec90
white cloth only where already in design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: original guide colours, with head, whole neck and exposed hand pixels copied unchanged
outline #24161f
background perfectly flat opaque #FF00FF magenta, including all gaps between limbs.
No ground, floor, floor shadow, cast shadow, scenery, text, frame labels or grid lines.
Return ONLY the edited four-frame BACK walk sheet. Final priority: hands ON guide hands, sleeves ON guide arms, reversed contact arm swing respected, shoulders ON guide shoulder line, original head/neck unchanged, boots ON guide feet with exact sole rows and no added leg length.
```
