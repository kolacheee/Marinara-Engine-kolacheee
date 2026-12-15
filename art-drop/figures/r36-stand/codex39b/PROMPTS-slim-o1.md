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
