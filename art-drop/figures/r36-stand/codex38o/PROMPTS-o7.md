## o7 stand, attempt 1

```text
Use case: identity-preserve / precise clothing edit.
Create ONLY outfit o7 "pinafore", step 1: a standing sprite sheet. EDIT INPUT IMAGE 1, body-guide-stand.png. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: study its confident hand-pixelled costume shapes and readable folds; do not copy any character, outfit, pose, anatomy, hair, face, colours, accessories or layout from it.

CANVAS AND LOCKED GUIDE: Keep image 1's exact 1536x1024 canvas, flat #FF00FF magenta background and three mannequin positions: FRONT on left, SIDE facing RIGHT in middle, BACK on right. Dress these existing mannequins in the identical outfit viewed from those three directions. Preserve every mannequin's pose, size, proportions and placement exactly. Arms remain hanging where the guide puts them; hands and feet stay at their exact guide locations. Do not recenter, resize, redraw or rearrange the figures. Clothing may extend slightly outside the body. Preserve each entire bald HEAD and the WHOLE exposed NECK from image 1 exactly, including their original shapes, skin pixels and outline. No hair, face, hat, head ornament or neck covering. The blouse's high frilled neckline must sit snugly around the BASE of the neck on the torso, meeting the neck base without painting over any neck skin. No low or open neckline. Hands and exposed forearms remain bare guide skin; no gloves, wrist accessories or props.

OUTFIT o7, IDENTICAL CONSTRUCTION AND COLOURS IN ALL THREE VIEWS:
- Calf-length pinafore dress in the coded RED main-garment family. Readable pinafore bib and shoulder straps over the blouse, a softly weighted skirt ending at mid-calf, and one clearly readable patch pocket on the FRONT of the pinafore. Keep the pocket in its actual front location, visible in profile only as appropriate and absent from the back.
- WHITE long-sleeved blouse with a high frilled collar close around the base of the neck. Its sleeves are rolled up to the ELBOW, creating substantial white folded cuffs at the elbows, with bare forearms below. The arms stay relaxed and pinned to the guide. Small deliberate blouse folds around the elbows.
- Short CROPPED knitted shawl-cardigan over the shoulders in the coded GREEN accent family, closed at the front with exactly ONE small coded YELLOW metal button. Keep it short, ending around the upper waist, to reveal the pinafore bib/pocket and long skirt. Same cardigan length and edges around the side and back. Suggest its knitted weight with a few broad, clean stepped fold or rib clusters, NEVER speckled stitch texture.
- Sturdy CYAN leather ankle boots following the exact guide foot positions and orientations; no floating or shifted feet.
Neutral relaxed standing, cloth hanging with weight. Clean skirt pleats and a small natural drape in the cropped cardigan. No extra belt, sash, bag, cape, jewellery, tools or decoration.

PIXEL LANGUAGE: Modern hand-pixelled game sprite finish informed only stylistically by image 2. Every art pixel is an aligned 8x8 block of image pixels on image 1's grid. Hard stair-step edges, flat clean connected colour clusters, deliberate sparse folds, consistent light from upper left, near-black #24161f outline and darkest creases. No subpixel detailing, blur, anti-aliasing, gradients, blended shading, painterly shading, 3D rendering, dithering, speckle, scattered pixels or noise. Use large readable clusters so details work at small size.

STRICT CODED PALETTE: Use ONLY these exact colour families for the clothing; the strange colours are intentional for later recolouring:
main garment / pinafore RED: #6a1414 #a82424 #d84040 #f08080
second garment BLUE, only if actually needed by the specified outfit: #14246a #2440a8 #4068d8 #88a8f0
accent / shawl-cardigan GREEN: #145a1c #249838 #40c858 #90e8a0
leather / boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
metal / single cardigan button YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90
white blouse, frill and rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: preserve only the original guide skin colours
outline and deepest creases: #24161f
background: uniformly #FF00FF.
No additional colours. No text, view labels, borders, extra sprites, ground, floor, floor shadow, cast shadow on background or scenery. The final image is the guide edited only by adding this same o7 outfit to all three pinned figures.
```
## o7 walk front, attempt 1

```text
Use case: identity-preserve / precise clothing edit.
Make ONLY outfit o7, step 2, WALK FRONT sheet, four frames. EDIT IMAGE 1: body-guide-walk-front.png. IMAGE 2: o7-stand.png is the exact OUTFIT DESIGN reference, not a pose or anatomy reference. IMAGE 3: style-ref-r26.png is STYLE ONLY for confident clean hand-pixelled clusters and readable folds; never copy its characters, clothes, colours, heads or props.

EDIT TARGET AND INVARIANTS: Keep image 1's exact 1536x1024 canvas, four front-facing mannequins in their exact original locations, sizes, silhouettes and poses, left to right contact / passing / opposite contact / passing. Keep body, shoulders, arms, bare hands and foot anchors pinned to image 1. Only add the referenced clothes; only loose cloth can move outside the body. Preserve each entire bald featureless HEAD and WHOLE NECK from image 1 untouched, including exact skin pixels and outline. Do not copy the altered heads or neck coverage from image 2. No hair, face, hat. Place the high frilled blouse neckline snugly around the BASE of the neck ON THE TORSO, entirely below exposed neck skin. No low or open neckline, no neck covering. Bare forearms and hands, no gloves or props.

EXACT O7 OUTFIT IN ALL FOUR FRAMES: Match the FRONT view at the left of image 2. Red pinafore with the same bib, straps, waist construction, long calf-length flared skirt and one centred red patch pocket on the front, same pocket shape and light top lip. White blouse with long sleeves rolled to the elbows into chunky folded white cuffs, leaving forearms bare. Same short cropped green knitted shawl-cardigan over shoulders, curved layered green shoulder panels, the same short front edges beside the bib, closed at centre front with exactly ONE small yellow metal button. Same sturdy cyan leather ankle boots. Preserve pieces, colour-family assignments, details, and their sides throughout the four frames. Do not mirror details, add belt, sash, bag, trim, buttons or any other accessories. Preserve the reference garment construction and proportions as it follows each guide pose. Indicate knit only with broad flat stepped clusters, no stitch speckle.

REQUIRED REAL SECONDARY MOTION, READABLE ACROSS FOUR FRAMES: The body stays pinned; skirt and shawl edges must NOT be copy-pasted or frozen. Loose edges must move by at least 2-3 ART PIXELS (16-24 image pixels) between phases, not merely change shading.
Frame 1 (leftmost, contact): skirt hem and loose shawl edges sway LEFT toward the trailing leg, visibly displaced 3 art pixels from the settled position. Lift the skirt over the forward knee and drop it over the back leg; diagonal weighted folds support the sway.
Frame 2 (passing): skirt settles near CENTRE, folds drop more vertically, shawl edges settle down with slight lag. The lifted foot is still attached to its bent leg via a visible continuous shin/ankle and foreshortened boot where exposed.
Frame 3 (opposite contact): skirt hem and shawl edges sway RIGHT toward the opposite trailing leg, visibly displaced 3 art pixels from centre, reversing the silhouette of frame 1. Lift hem over this forward knee, lower it over the opposite back leg.
Frame 4 (passing): skirt returns near CENTRE with a small distinct settling ripple; shawl tips settle/flick with lag. Its drape and fold silhouette must visibly differ from frame 2 while remaining the identical garment.
The centred pocket remains sewn to the same front panel and follows its motion; it does not jump to a hip. Shoulders and central button are anchored; only free shawl edges flick. Preserve exact guide foot positions and hands. Far/back arm and leg are clearly ONE FULL PALETTE TONE DARKER than near limbs, including far sleeve and far boot, following the guide's darker limbs. Keep every lifted foot physically attached to its own leg, never a detached floating boot or foot. No extra limbs.

PIXEL FINISH: aligned 8x8 image-pixel blocks, hard stair-step edges, large flat clean connected colour clusters, deliberate folds, consistent light from upper left, near-black #24161f outlines and darkest creases. No antialiasing, blur, gradients, painterly shading, 3D shading, dithering, speckle, isolated stray pixels, fine texture or noise. Use the style reference only for finish, retaining the target guide layout.

EXACT CODED COLOUR FAMILIES ONLY (do not sample the design reference's off-palette shades):
main pinafore RED: #6a1414 #a82424 #d84040 #f08080
second garment BLUE, only if already present in the specified design: #14246a #2440a8 #4068d8 #88a8f0
accent shawl-cardigan GREEN: #145a1c #249838 #40c858 #90e8a0
leather boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
metal single button YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90
white blouse/frill/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY existing guide skin colours, with head and whole neck untouched
outline/darkest creases: #24161f
background: flat uniform exact #FF00FF magenta everywhere outside the figures.
No other colours, text, frame labels, borders, extra sprites, scenery, ground, floor, or floor shadows. Output just the edited four-frame front walk sheet.
```

## o7 walk side, attempt 1

```text
Use case: identity-preserve / precise clothing edit.
Make ONLY outfit o7 "pinafore", step 2, the WALK SIDE sheet. EDIT INPUT IMAGE 1, body-guide-walk-side.png, dressing its four existing right-facing mannequins. INPUT IMAGE 2, o7-stand.png, is the authoritative DESIGN reference: exactly its outfit, same garment pieces, colours, construction, details and their anatomical sides. INPUT IMAGE 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters and readable cloth folds; do not copy its costumes, colours, characters, hair, faces, accessories or poses.

LOCKED EDIT TARGET: Preserve image 1's exact 1536x1024 canvas, four frame positions, scale, body silhouettes, anatomy, poses, feet and hands. Frame order left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing. All face RIGHT. Do not shift, resize or recenter any figure. Clothes may extend slightly outside the body; only loose cloth moves independently. Copy the guide's entire bald HEAD and WHOLE NECK unchanged, including shape, shading, outline and skin pixels. No hair, face, hat or head ornament. Do not copy the standing reference's covered neck: place its white frilled neckline snugly around the BASE of the guide neck, entirely on the torso below the exposed neck, without covering a single neck pixel. Bare forearms and hands remain guide skin at their original positions. No gloves or props.

EXACT O7 DESIGN FROM IMAGE 2, IN ALL FOUR FRAMES:
Red calf-length pinafore with bib/straps, fitted upper waist, broad weighted pleated skirt, and the same single rectangular red patch pocket on the FRONT. In right-facing profile the pocket stays on the forward/right-facing front surface, only as visible in profile; never move it to the back/left or side. White blouse under the pinafore, high small frilled neckline at the neck BASE, full sleeves rolled to the elbow into the same thick white cuffs, bare forearms below. Short green cropped knitted shawl-cardigan over shoulders, the same curved layered fold bands and short edges, closed with exactly one small yellow metal button at the FRONT (right-facing chest edge in profile). Preserve the standing design's cropped shoulder silhouette and relative proportions, not a long cape. Sturdy cyan ankle boots, same construction as the reference. No extra belt, sash, bag, trim, jewellery, buttons or garments. Match the reference's red, white, green, cyan and yellow family assignments, using only the exact coded swatches below.

REAL SECONDARY MOTION, NOT FOUR COPIES OF THE STANDING DRESS:
The skirt sways and the cropped shawl edges flick. Move the free skirt hem and free shawl corners by at least 2-3 ART pixels (16-24 image pixels) between contact and passing phases, clearly visible at sprite scale, while all underlying body/hand/foot anchors stay exactly pinned.
Frame 1 contact: skirt trails BACKWARD/LEFT, rear hem flares left and lifts; front hem rises naturally over the forward thigh/knee without turning the closed pinafore into an open coat. Shawl's short free rear edge flicks left/up. Preserve garment length and design.
Frame 2 passing: skirt settles narrower and down around the legs, hem returns toward the body and slightly forward/right; shawl edge drops down. Keep the bent lifted leg and foot anatomically connected under the skirt.
Frame 3 opposite contact: skirt again trails left and lifts, with a different fold/hem contour driven by the opposite forward knee; shawl rear corner flicks left with a distinct contour from frame 1. Do not just copy frame 1.
Frame 4 passing: skirt hangs down with a small forward/right overshoot differing from frame 2; shawl edge also settles with a slight forward overshoot. These are the identical garments deforming naturally, not changes in garment pieces or length.
Clearly shade the FAR arm and FAR leg/boot one full allowed tone darker than the near arm and leg/boot, respecting the guide's near/far assignment. Every lifted boot must visibly connect to its shin/leg or continue convincingly beneath the hem; no isolated floating feet. Follow the guide's exact foot positions and angles, including bent passing feet. Never change feet to make skirt motion easier.

PIXEL LANGUAGE: Modern hand-pixelled sprite art, every art pixel an aligned 8x8 solid block of image pixels. Hard stair-step edges, large flat clean connected clusters, sparse deliberate folds, consistent upper-left lighting, near-black #24161f outline and darkest creases. No texture noise, speckle, single stray pixels, dithering, gradients, blur, anti-aliasing, blended shading, painterly shading or 3D rendering. Knitted weight is conveyed with broad stepped bands, never scattered stitches. Flat uniform #FF00FF magenta background everywhere outside figures. No ground, floor, floor shadow, cast shadow on background, text, frame labels, borders or extra sprites.

STRICT CODED COLOURS ONLY:
main / red pinafore: #6a1414 #a82424 #d84040 #f08080
second garment blue only if actually needed by the reference (do not invent a garment): #14246a #2440a8 #4068d8 #88a8f0
accent / green shawl-cardigan: #145a1c #249838 #40c858 #90e8a0
leather / cyan boots: #0c4a52 #168a96 #30bcc8 #88e0e8
metal / one yellow front button: #6a5a0c #b09818 #e0c830 #f8ec90
white blouse/frill/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY original guide skin colours
outline/deepest creases: #24161f
background: #FF00FF.
Output only the edited four-frame right-facing walk sheet. Preserve guide heads and entire necks, hands, body poses and feet; transfer only o7 clothing design, with clearly changing skirt and shawl motion across all four frames.
```


## o7 walk back, attempt 1

```text
Use case: identity-preserve / precise clothing edit.
Make ONLY outfit o7 "pinafore", step 2, the WALK BACK sheet. EDIT IMAGE 1: body-guide-walk-back.png. IMAGE 2: o7-stand.png is the exact OUTFIT DESIGN reference, not a pose/anatomy reference. IMAGE 3: style-ref-r26.png is STYLE ONLY for clean confident hand-pixelled clusters and readable folds. Never copy its outfits, characters, colours, heads or props.

LOCKED GUIDE: Retain image 1's exact 1536x1024 canvas and four BACK-facing mannequins in their exact original sizes, positions, body silhouettes and poses. Left to right: contact, passing, opposite contact, passing. Preserve shoulders, underlying torso, arms, bare hands and foot anchors. Do not shift, resize or recenter figures. Only the added loose clothing may extend outside the body. Preserve each entire bald featureless HEAD and WHOLE NECK from image 1 completely untouched, including exact skin pixels, outline and shape. No hair, face, hat. Do not copy image 2's altered head or covered neck. The white high frilled neckline sits snugly around the BASE of the neck ON THE TORSO, entirely below exposed neck skin, never painted over the neck. No low or open neckline. Bare hands and forearms remain pinned guide skin, no gloves or props.

EXACT O7 DESIGN: Dress all four frames in exactly the outfit shown in the BACK view (rightmost figure) of image 2. Same red calf-length pinafore dress, fitted waist and weighted long pleated skirt; same white blouse underneath with full sleeves rolled to the elbows into chunky folded white cuffs, leaving forearms bare; same short cropped green knitted shawl-cardigan covering shoulders and upper back, with curved layered stepped green fold bands and the same short lower edge around the waist; same sturdy cyan leather ankle boots. Preserve pieces, colour-family assignments, proportions, details and their anatomical sides. The single patch pocket is on the FRONT of the pinafore and the single yellow closure button is at the FRONT of the cardigan: neither is visible on these BACK views. Do not add a back pocket, back button, belt, sash, bag, trim, jewellery, extra fastening or other garment. Knit weight is suggested by broad flat stepped clusters, never stitch speckle. Keep the cardigan short, not a long cape.

REAL SECONDARY MOTION: The skirt SWAYS and the shawl's free EDGES FLICK. Both must visibly change silhouettes by at least 2-3 ART PIXELS (16-24 image pixels) between phases. No frozen or copy-pasted cloth. The shoulders and waist attachment stay fixed; only free fabric moves.
Frame 1, leftmost contact: skirt hem sways LEFT toward the trailing leg by 3 art pixels relative to the settled position. Loose shawl corners flick LEFT, with a visibly raised left tip. Skirt hem lifts over the forward knee and drops over the back leg; diagonal weighted folds support the sway.
Frame 2, passing: skirt settles near CENTRE with more vertical folds; shawl free corners drop toward centre with a slight lag. Its lifted boot remains connected to its own shin and ankle.
Frame 3, opposite contact: skirt hem sways RIGHT by 3 art pixels relative to centre, reversing frame 1. Shawl free edges flick RIGHT, raising the right tip. Hem lifts over this forward knee and drops over the opposite back leg.
Frame 4, passing: skirt returns near CENTRE with a distinct settling ripple/overshoot, not a copy of frame 2; let a free hem corner drop or curl 2-3 art pixels differently. Shawl corners settle with a distinct delayed flick, visibly different from frame 2 while shoulders remain anchored.
Keep clothing construction and length consistent: these are deformations of identical garments, not four redesigns. Follow the exact hands and foot positions of the guide. Respect the guide's darker FAR arm and FAR leg: shade far sleeve/arm and far leg/boot ONE FULL allowed tone darker than the near counterparts. Every lifted foot stays anatomically attached to its leg through continuous shin/ankle and foreshortened boot where exposed, or convincingly continuous beneath the skirt. No floating feet and no extra limbs.

PIXEL LANGUAGE: Modern hand-pixelled sprite finish. Every art pixel is a solid aligned 8x8 block of image pixels. Hard stair-step edges, large flat clean connected colour clusters, deliberate folds, consistent light from upper left, near-black #24161f outline and darkest creases. No antialiasing, blur, gradients, blended shading, painterly shading, 3D rendering, dithering, speckle, isolated stray pixels, fine texture or noise.

EXACT CODED COLOUR FAMILIES ONLY; preserve the design's colour assignments using these exact swatches rather than sampling its off-palette shades:
main pinafore RED: #6a1414 #a82424 #d84040 #f08080
second garment BLUE, only if actually present in the design: #14246a #2440a8 #4068d8 #88a8f0
accent shawl-cardigan GREEN: #145a1c #249838 #40c858 #90e8a0
leather boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
metal YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90 (front button hidden in back view)
white blouse/frill/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY existing guide skin colours, with head and whole neck untouched
outline/darkest creases: #24161f
background: flat uniform exact #FF00FF magenta everywhere outside figures.
No other colours, text, frame labels, borders, extra sprites, scenery, ground, floor or floor shadows. Output just the edited four-frame BACK walk sheet.
```
