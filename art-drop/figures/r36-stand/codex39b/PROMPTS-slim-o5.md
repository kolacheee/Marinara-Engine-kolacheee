## slim-o5 stand, attempt 1

```text
Use case: identity-preserve.
Make one image edit: dress the three slim mannequins in Image 1 in the exact o5 gown design from Image 2. Output only the standing sheet, at the original 1536x1024 canvas size.

INPUT ROLES:
Image 1, body-guide-slim-stand.png, is the EDIT TARGET and absolute authority for pose, body proportions, scale, positions, bare head/neck/hands and feet.
Image 2, o5-stand.png, is the DESIGN REFERENCE: copy exactly its garment pieces, colours, construction, trim, belt details and their anatomical sides, fitted to the slim body. Do not copy its wider body, head rendering or shifted head positions.
Image 3, style-ref-r26.png, is STYLE ONLY: confident hand-pixelled clusters, deliberate folds, rich readable costume detail, crisp dark outline. Do not copy its characters, clothes, hair, faces, props or palette.

PINNED COMPOSITION:
Keep Image 1's entire canvas, flat #FF00FF magenta background and empty space unchanged. Three full-body standing views at the same original locations: FRONT on left, SIDE facing RIGHT in middle, BACK on right. Do not recenter the figures or redistribute them across the canvas. Preserve each mannequin's exact pose, size, head shape, head position, neck, shoulders, arm positions, relaxed hanging hands, leg positions and planted foot positions. No raised arms, bent-out elbows or hand-on-hip pose. Nothing cut off at any cell boundary. Retain the complete bald featureless HEAD and the WHOLE NECK from Image 1 untouched, including their original skin colours and pixel geometry. No hair, face, hat, head ornament or neck covering. The narrow white round neckline sits close around the BASE of the neck, below the exposed neck, never a low/open neckline.

EXACT O5 DESIGN, FITTED TO SLIM:
A floor-length straight red gown with long red bell sleeves widening at the wrists; narrow white round collar; green embroidered bands around both cuffs and the entire hem, with the same blocky geometric motifs and border arrangement as Image 2. A cyan corded belt tied low on the hips, with the same central front knot and two long front hanging cord/tassel ends reaching toward the knees, each with a yellow metal tip. Preserve the reference asymmetry: in the front view the viewer-left cord ends higher than the viewer-right cord. In the back, show the plain continuous cyan belt across the hips, no invented back knot or back hanging ends. Side view must show only the naturally visible parts of these front details, not relocate the knot/tassels to the side or back. Preserve Image 2's pieces, colour assignments and detail placement across all three views.
Draw the SLIM body type INTO the clothing: narrow shoulders, narrow torso, small chest, narrow waist and hips, thin upper arms and a narrow straight gown. Do not pad the mannequin into the design reference's fuller body, enlarge the bust or flare the gown into a broad skirt. Fabric may extend slightly outside the guide for the bell cuffs and straight hanging skirt. Let the cloth hang with weight, vertical broad folds and modest elbow creases. Keep hands bare guide skin in their original places, with cuffs ending at the wrists. Preserve the guide's feet exactly, with toes peeking under the hem as in the design; do not move or add footwear. Identical garment in all three views, naturally rotated.

PIXEL TECHNIQUE AND COLOURS:
Strict 8x8 image-pixel block grid: each art pixel is a uniform, hard-edged 8x8 block aligned to the canvas. Flat clean connected colour clusters, readable large folds, one consistent upper-left light. No smoothing, antialiasing, blur, gradients, painterly shading, texture, speckle, isolated noise pixels or dithering. Near-black #24161f outline and darkest creases.
Use ONLY these exact coded colours for new clothing pixels, with no approximations or extra shades:
main/red gown: #6a1414 #a82424 #d84040 #f08080
second garment/blue (only if already required by the design; do not add a garment): #14246a #2440a8 #4068d8 #88a8f0
accent/green embroidery: #145a1c #249838 #40c858 #90e8a0
leather/cyan cord belt: #0c4a52 #168a96 #30bcc8 #88e0e8
metal/yellow cord tips: #6a5a0c #b09818 #e0c830 #f8ec90
white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: preserve only Image 1's original skin colours.
Background exactly flat #FF00FF. No props, ground, floor shadow, text, labels, grid lines, extra characters or decorative additions.

Priority: edit Image 1 while preserving its exact geometry and exposed head/whole neck/hands/feet; reproduce Image 2's identical outfit fitted narrowly to slim; use Image 3 only for pixel-art finish.
```

## slim-o5 walk side, attempt 1

```text
Use case: identity-preserve.
Edit Image 1 into ONE 1536x1024 pixel-art WALK SIDE sheet for slim body, outfit o5. Dress all FOUR existing right-facing walk frames in exactly the outfit of Image 2. This is an edit of Image 1, not a new composition.

INPUT ROLES:
Image 1 = body-guide-slim-walk-side.png, the EDIT TARGET. Absolute authority for every body silhouette, body proportions, pose, scale, placement, head, whole neck, hands and feet.
Image 2 = slim-o5-stand.png, DESIGN reference ONLY. Reproduce this exact red gown, white collar, green embroidery, cyan belt and yellow-tipped cords, with identical pieces, colours, details and anatomical sides in all four frames. Use its front, side and back views to understand construction; do not copy its standing pose or its head/skin rendering.
Image 3 = style-ref-r26.png, STYLE ONLY: rich readable costume detail, confident flat hand-pixelled clusters and crisp dark outlines. Do not copy its characters, clothes, hair, faces, props or colours.

LOCK THE GUIDE:
Keep the entire 1536x1024 canvas, original four frame locations and spacing, and background. Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing, all facing RIGHT. Each cell is 384 image pixels wide. All garments and feet must fit inside their own cells with magenta clearance; no cropping at any edge. Do not recenter, resize or shift figures.
Retain the complete bald featureless HEAD and the WHOLE NECK from Image 1 UNTOUCHED, with their original pixel geometry and skin colours. No hair, face, hat, ornament or neck covering. Narrow white round collar sits snugly at the BASE of the neck without covering or redrawing the neck. No low or open neckline.
Keep the slim body's silhouette under the clothes, shoulder/hip locations, arms, bare hands, legs, ankles and feet exactly pinned to Image 1. Clothes alone may extend beyond the body. Hands stay bare skin at the exact original positions; sleeves end at wrists. Feet retain the exact pose, position and silhouette. A lifted foot must visibly connect to its bent leg via ankle/shin, never a floating separate foot. Do not add boots absent from the reference. Far arm/sleeve and far leg must be one full tone darker than corresponding near parts, preserving depth and guide limb ordering.

EXACT O5 DESIGN:
Floor-length straight red gown, narrowly fitted to the slim torso and hips, long red bell sleeves widening at the wrists. High round neckline with narrow white collar. Broad green embroidered trim bands at both sleeve cuffs and along the full gown hem; repeat the reference's blocky geometric cross-like motifs and horizontal borders consistently. Cyan corded belt tied low on the hips, central FRONT knot with two cyan cord/tassel ends hanging toward the knees and yellow metal tips. Anatomical placement never changes: front knot and cords stay on the front (RIGHT-facing side of each profile), not on the back/left. Preserve the reference's unequal cord lengths (the wearer's right cord is shorter, as seen viewer-left in the front design view). Belt continues plain across the back. Let visible cord portions naturally overlap/occlude with the swinging arm; do not invent a back knot. Same gown length, trim widths, motif scale, collar, belt and details in all frames. Do not inflate the slim chest, torso or hips or turn the gown into a broad full skirt. No added garments or accessories.

REAL SECONDARY MOTION, NOT FOUR COPIES:
Only loose fabric moves independently; guide bodies/hands/feet remain fixed. Make hem contours, bell-sleeve loose fabric and hanging cord tips visibly DIFFER between the four frames by at least 2-3 ART pixels (16-24 image pixels), with distinct fold clusters as the fabric swings.
Frame 1 contact: gown's loose trailing hem lifts and sweeps LEFT/behind by about 3 art pixels, red folds drawn diagonally backward; loose bell cuff fabric and front belt ends lag backward.
Frame 2 passing: gown narrows and drops toward vertical, hem settles downward, sleeve cloth hangs with weight; cord ends swing down from their fixed front knot. Accommodate the guide's bent lifted leg without moving its foot.
Frame 3 opposite contact: hem again trails LEFT, but with a visibly different higher ripple and fold shape from frame 1 as the opposite leg advances; hem lifts over the forward knee and drops over the rear leg. Cuffs follow the opposite arm swing, far sleeve darker. Cord tips lag with a different angle/height from frame 1.
Frame 4 opposite passing: hem and bell cuffs settle with a modest forward/RIGHT overshoot, distinct from frame 2 by 2-3 art pixels in loose edges; cord ends overshoot forward. Preserve the reference's straight-gown construction; do not create an open-front coat or split it into trouser legs.
Show natural continuity from hips through the cloth around the moving legs. Keep every lifted foot connected, including partially occluded shins. Cloth has weight and motion, not stiff identical vertical folds.

STRICT PIXEL TECHNIQUE:
Every art pixel is a uniform 8x8 IMAGE-pixel square aligned to the canvas grid. Hard stair-step edges, large flat clean connected colour clusters, deliberate readable folds, one consistent upper-left light. No blur, gradients, antialiasing, soft edges, texture, speckle, single stray noise pixels or dithering. Near-black outline and darkest creases EXACTLY #24161f.
Use ONLY these exact coded families for clothing, no approximations, additional shades or borrowed reference colours:
main red gown: #6a1414 #a82424 #d84040 #f08080
second garment blue, only if actually present in the design (do not add one): #14246a #2440a8 #4068d8 #88a8f0
accent green cuff and hem embroidery: #145a1c #249838 #40c858 #90e8a0
leather cyan cord belt: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow cord tips: #6a5a0c #b09818 #e0c830 #f8ec90
white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY the original guide skin colours, preserving exposed head/whole neck/hands/feet.
Background uniformly EXACT #FF00FF magenta. No props, ground, floor, floor shadow, text, labels, grid lines, extra figures or decorative additions.

Priority: preserve Image 1's exact body/skin geometry; apply Image 2's identical o5 gown to all four frames; provide unmistakable secondary motion of loose cloth only; use Image 3 for pixel-art finish only. Output only the four-frame side walk sheet.
```


## slim-o5 walk front, attempt 1

```text
Use case: identity-preserve.
Edit Image 1 into ONE 1536x1024 front-view four-frame walk sprite sheet for body type slim, outfit o5. Dress all four existing mannequins in the identical gown from Image 2.

INPUT ROLES:
Image 1: body-guide-slim-walk-front.png is the EDIT TARGET. Preserve its exact canvas, frame layout, pose, body proportions and positions.
Image 2: slim-o5-stand.png is the DESIGN REFERENCE, specifically its front view for all four front walk frames. Copy exactly the same pieces, colours, construction, trim, cord lengths and anatomical sides, fitted to this same narrow slim body. Do not copy its head rendering or standing pose.
Image 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, rich readable costume detail and dark outlines. Do not copy its characters, clothing, palette, faces, hair or props.

PINNED GUIDE:
Keep all four characters at their original coordinates in their original 384-pixel-wide cells, left to right: contact, passing, opposite contact, passing. Preserve the underlying narrow body silhouette and exact shoulders, arm positions, hands, leg positions and feet from Image 1. Only loose cloth may extend modestly beyond the body. Do not recenter, resize, widen, change the stride or invent a new pose. Every figure must fit completely within its cell with generous magenta margins.
Leave the entire HEAD and the WHOLE NECK bald and literally untouched: retain Image 1's original pixels, skin colours, outline, shape and positions. No face, hair, hat or head ornament. The narrow white round collar sits CLOSE around the BASE of the neck, below the exposed neck, never covering the neck and never a low/open neckline. Hands remain bare original guide skin, exactly pinned. Feet stay at their guide coordinates, connected anatomically to their shins. Never draw floating feet or detached skin fragments. Show the foreshortened shin/foot connection where a foot is lifted; maintain continuity behind the gown. Do not invent footwear absent from Image 2.

EXACT O5 GOWN:
Floor-length straight red gown, narrow shoulders and torso, slim waist and hips; long red bell sleeves that widen at the wrist. A narrow white round collar. Green embroidered bands around both cuffs and all around the hem, with the reference's chunky pale-green geometric cross motifs and green border stripes. Low cyan corded hip belt with the same central front knot and TWO long cyan cords hanging toward the knees, each ending in a yellow metal tip. Preserve unequal lengths and sides: the viewer-left cord is shorter/higher, the viewer-right cord is longer/lower. Both originate at the front knot in every frame; no added side pouch, stole, cape, apron or other garment. Same trim structure, motif scale, colour assignments and belt construction in all four frames. Adapt folds to movement without redesigning the outfit. Draw the SLIM body into the clothes: narrow everywhere, not a broad flared dress or padded torso.

REAL SECONDARY MOTION, NOT FOUR FROZEN COPIES:
An art pixel is 8x8 image pixels. Loose cloth edges and hanging cords must visibly move at least 2-3 ART pixels (16-24 image pixels) between phases, independently of the pinned body.
Frame 1 contact: gown hem sways LEFT toward the trailing leg; ripple and lift the hem over the forward knee/leg, let it drop over the back leg. Bell-sleeve cloth trails the arm movement while hands remain pinned.
Frame 2 passing: hem returns toward CENTRE and settles with a different soft fold contour; belt cords now swing LEFT, one frame behind the hem.
Frame 3 opposite contact: hem sways RIGHT, reversing the lifted/dropped sides around the forward and trailing legs. Sleeve drape reverses visibly; do not move the hands. Cords pass toward centre.
Frame 4 passing: hem returns toward CENTRE with a distinct settling/overshoot contour from frame 2; belt cords now swing RIGHT one frame behind the hem.
The two cords keep their original relative lengths and attachment sides while swinging. Keep embroidery attached to the moving hem/cuffs and following their bends. Make the hem, sleeve drape and belt-end silhouettes demonstrably different across the four frames, rather than only changing interior shading.
Use the guide's darker limbs to identify far limbs: far arm/sleeve and far leg must be one full palette tone darker than the near equivalents. Do not flatten both legs/arms to the same tone. Lifted foot remains visibly connected to its leg, never isolated below the skirt.

TECHNIQUE:
Strict 8x8 block grid aligned to the canvas: every art pixel is a uniform hard-edged 8x8 image-pixel square. Flat clean connected colour clusters, crisp deliberate steps, readable broad folds, upper-left lighting. No blur, antialiasing, gradients, texture, speckle, stray noise pixels or dithering. Near-black #24161f outline and darkest creases. Background uniformly exact #FF00FF magenta, including all gaps; no ground, floor, floor shadow, props, text, labels or grid lines.
Use ONLY these exact coded colour families for the clothing; no extra colours or approximations:
main red gown: #6a1414 #a82424 #d84040 #f08080
second garment blue only if present in the design; do not add one: #14246a #2440a8 #4068d8 #88a8f0
accent green embroidery: #145a1c #249838 #40c858 #90e8a0
leather cyan belt and cords: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow cord tips: #6a5a0c #b09818 #e0c830 #f8ec90
white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY Image 1's existing skin colours; preserve exposed head, whole neck and hands untouched.
Do not reproduce Image 2's fine colour noise or approximate magenta: copy its outfit DESIGN, while obeying the exact palette and flat-block requirements here.

Return only the edited four-frame FRONT walk sheet. Preserve Image 1's geometry and exposed skin; copy Image 2's identical outfit; animate only loose cloth with clearly visible 2-3 art-pixel secondary motion. Nothing cut off.
```


## slim-o5 walk back, attempt 1

```text
Use case: identity-preserve.
Edit Image 1 into ONE 1536x1024 BACK-view four-frame walk sprite sheet for body type slim, outfit o5. Dress all four existing mannequins in the identical gown from Image 2. This is an edit of the guide, not a new composition.

INPUT ROLES:
Image 1 = body-guide-slim-walk-back.png, the EDIT TARGET and absolute authority for canvas, body proportions, pose, body silhouette, frame positions, head, whole neck, bare hands and feet.
Image 2 = slim-o5-stand.png, DESIGN reference. Use its RIGHTMOST BACK view as the exact outfit design for this back walk sheet, and the other views only to understand construction and anatomical sides. Same pieces, colours, details and their sides. Do not copy its head rendering or standing pose.
Image 3 = style-ref-r26.png, STYLE ONLY: confident hand-pixelled clusters, deliberate folds, rich readable costume detail, crisp dark outline. Do not copy its characters, clothes, palette, hair, faces or props.

PIN THE GUIDE:
Retain Image 1's full 1536x1024 canvas and four original 384-pixel-wide cells. Left to right: contact, passing, opposite contact, passing. All four figures face AWAY from the viewer. Keep exact size, positions and body silhouette under clothing, shoulders, hips, arms, bare hands, legs, ankles and feet. Do not recenter, resize, widen or change the poses. Only loose cloth may extend modestly beyond the body. Nothing may be cut off at any cell edge.
Leave the entire HEAD and WHOLE NECK bald and literally UNTOUCHED: preserve original guide pixels, colours, outline, shape and coordinates. No hair, face, hat, ornament or neck covering. Narrow white round neckline sits close around the BASE of the neck, below exposed neck pixels; never low/open. Hands are bare original guide skin, exactly at the guide positions.
Preserve the guide's alternating arm gestures, especially the different hand heights in contact frames. Do not repeat the standing arms in all four frames.
Feet remain pinned exactly. A lifted foot must stay attached to its leg by a continuous ankle/shin, even if partly occluded by the gown; show the correct foreshortened connection, never a floating foot. Do not invent footwear absent from Image 2.
Use the guide's darker limbs to identify far limbs. Far arm/sleeve and far leg must be clearly ONE FULL PALETTE TONE DARKER than the corresponding near parts, preserving depth and guide limb ordering.

EXACT O5 GOWN, BACK VIEW:
Floor-length straight red gown fitted narrowly to slim shoulders, torso, waist and hips; long red bell sleeves widening at the wrists. High round neckline with narrow white collar. Green embroidered bands around both cuffs and the entire hem, matching Image 2's chunky pale-green cross-like geometric motifs, scale and green border stripes. Low cyan corded hip belt: in the BACK view it is a plain continuous cyan band across the hips, exactly as the rightmost figure of Image 2. The knot and two unequal yellow-tipped cords belong to the FRONT: do not relocate them to the back, invent rear tassels, or add a rear buckle. Their anatomical attachment sides remain unchanged; naturally hidden front details stay hidden. No new pouch, cape, apron, stole or garment. Same construction, collar, trim widths, motif scale and colour assignments in all four frames.
Draw the slim body into the clothing: narrow everywhere, not a wide full skirt or padded torso. Cloth has weight and broad deliberate folds. Embroidery stays attached to the fabric as it moves.

REAL SECONDARY MOTION:
An art pixel is an 8x8 image-pixel block. Loose hem and bell-cuff contours must visibly differ between all four poses by at least 2-3 ART pixels (16-24 image pixels), beyond changes in interior shading. The fixed body, hands and feet never move from the guide.
Frame 1 contact: hem sways LEFT toward the trailing leg by about 3 art pixels, lifts over the forward knee and drops over the rear leg. Loose bell-cuff fabric trails the guide arm swing, while wrist and hand remain pinned.
Frame 2 passing: hem returns to CENTRE, settling downward into a distinct contour; cuffs hang and lag one phase behind the arm movement.
Frame 3 opposite contact: hem sways RIGHT by about 3 art pixels, reversing the lifted/dropped sides around the legs. Bell-sleeve drape reverses visibly, preserving the different guide hand heights.
Frame 4 passing: hem returns to CENTRE with a different settling ripple and modest overshoot from frame 2; loose cuff corners also differ by 2-3 art pixels from frame 2.
Do not merely repeat a sloped hem for frames 1/2 and the opposite slope for 3/4: passing hems must visibly recenter. Animate silhouette edges, sleeve drape and fold clusters, without changing gown construction or adding an open slit. Front cord ends, if any tiny portion becomes naturally visible at a side, lag hem motion by one frame, and remain attached at the FRONT; never display them as back ornaments.

STRICT PIXEL TECHNIQUE AND PALETTE:
Every art pixel must be a uniform hard-edged 8x8 IMAGE-pixel square aligned to the canvas. Flat clean connected colour clusters, crisp stair-step edges, large readable folds and upper-left lighting. No antialiasing, blur, gradients, soft rendering, texture, speckle, single stray noise pixels or dithering. Near-black outline and darkest creases EXACTLY #24161f.
Use ONLY these exact coded colour families for clothing, no extra colours or approximations:
main red gown: #6a1414 #a82424 #d84040 #f08080
second garment blue ONLY if already present, do not add one: #14246a #2440a8 #4068d8 #88a8f0
accent green embroidery: #145a1c #249838 #40c858 #90e8a0
leather cyan belt/cords: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow tips ONLY where naturally visible, do not invent rear metal: #6a5a0c #b09818 #e0c830 #f8ec90
white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY Image 1's original skin colours.
Background must be uniformly exact #FF00FF magenta, including all gaps. Do not copy the references' fine colour noise or approximate magenta. No props, ground, floor, floor shadow, text, labels, grid lines, extra figures or decorative additions.

Return only the edited four-frame BACK walk sheet. Preserve Image 1's exact body/skin geometry and untouched head/whole neck; apply Image 2's identical back-view o5 outfit; make loose cloth motion unmistakable; use Image 3 for finish only.
```


## slim-o5 walk back, attempt 2

```text
Use case: identity-preserve.
EDIT Image 1 into one 1536x1024 BACK WALK sheet: outfit o5 on the slim body, four frames. Paint clothing onto the existing guide. Do not redraw or re-pose the mannequins.

INPUT ROLES
Image 1: body-guide-slim-walk-back.png = EDIT TARGET. This is the absolute geometry and pixel-position authority.
Image 2: slim-o5-stand.png = DESIGN reference, especially its rightmost BACK view. Copy exactly that outfit, pieces, colours, details and anatomical sides. Its standing arms and hands are NOT pose references.
Image 3: style-ref-r26.png = STYLE ONLY for readable hand-pixelled costume detail, crisp outlines and clean clusters. Do not copy its costumes, colours, characters, hair, faces or props.

CRITICAL CORRECTION FOR ATTEMPT 2: HANDS WERE 3 ART PIXELS TOO LOW IN THE REJECTED ATTEMPT.
Keep the original guide's hands IN PLACE. Do not redraw hands lower, inward, outward, or with different silhouettes. First preserve the head, entire neck, and bare hands as locked original pixels, then fit clothing around the actual shoulders, arms and wrists. Sleeves wrap the guide arms; do not substitute the standing reference's longer arm/sleeve geometry. A cuff must meet the existing wrist, not push the hand downward. Bell sleeves widen laterally around these fixed arms. Loose cuff corners may flutter, but neither wrist nor hand moves.
Measured guide landmarks in original image pixels, origin top-left:
- Frame 1: viewer-left hand bottom y=655; viewer-right hand bottom y=599.
- Frame 2: both hand bottoms y=647.
- Frame 3: viewer-left hand bottom y=599; viewer-right hand bottom y=655.
- Frame 4: both hand bottoms y=647.
These are the existing GUIDE positions, not suggestions for new hand placements. Preserve all original hand pixels and arm axes. No hand can be lowered by 24 pixels (3 art pixels) again. Show the unequal hand heights in contact frames 1 and 3. Sleeves must respect these heights too.

OTHER LOCKED GEOMETRY
Keep canvas 1536x1024 and all four 384-pixel-wide cells unchanged. Keep every figure at its exact guide coordinates and scale. The four frames are contact, passing, opposite contact, passing; all face AWAY from the viewer.
Copy HEAD and WHOLE NECK pixels unchanged from Image 1: bald, featureless, same skin colours and outline, no hair, face, hat, adornment or covered neck. The shoulders of the gown sit on the guide shoulder line at about y=424, not lower. The narrow white round neckline hugs the BASE of the original neck; do not create a long bare neck or low/open neckline.
Keep the slim body's silhouette under the clothing, shoulders, hips, leg lengths, feet and hands exactly pinned to Image 1. Never lengthen the legs, boots, gown's underlying body or figure. Preserve each original foot position and sole row: the lowest contact-frame soles are y=887 (frames 1 and 3); passing frames retain their original highest/lowest foot placements, with lowest silhouette row y=879. No pixels of feet or garments below y=887. Do not force lifted feet down to the ground. A lifted foot stays attached to its own leg through ankle and shin; never a floating foot. Do not invent footwear absent from the reference. Only loose cloth may extend modestly beyond the body. Nothing cut off at cell edges.

EXACT O5 DESIGN, BACK VIEW
Floor-length straight red gown, narrow slim shoulders, torso, waist and hips; long red bell sleeves widening at the wrists. High round neckline with narrow white collar. Green embroidered bands around cuffs and gown hem, the same chunky pale-green cross-like motifs and horizontal green borders as Image 2, consistent motif scale and trim width.
A low cyan corded hip belt is a PLAIN CONTINUOUS BAND across the BACK, exactly as Image 2's rightmost view. The front knot, unequal hanging cords and yellow metal tips remain anatomically at the FRONT and hidden from this back view. Do not add a back knot, rear tassels, buckle, pouch, cape, slit, apron or other garment. Same gown construction and every design feature in all four frames.
Use the guide's darker limbs for depth: far sleeve/arm and far leg one full palette tone darker than near counterparts.

REAL SECONDARY MOTION ONLY IN LOOSE CLOTH
Keep the actual arms/hands/legs/feet pinned. Loose hem contours and bell-sleeve fabric must visibly differ between all four phases by 2-3 art pixels (16-24 image pixels), with broad changing fold shapes, not just different shading.
1 contact: hem sways LEFT toward trailing leg, lifts over forward knee and drops over rear leg; loose cuff corners trail while wrist/hand remain fixed.
2 passing: hem recentres and settles, different contour; bell-sleeve cloth lags without lowering hands.
3 opposite contact: hem sways RIGHT, reversing the lifted/dropped sides, clearly different from frame 1. Cuff fabric follows the opposite arm swing while guide hands remain untouched.
4 passing: hem recentres with a distinct ripple/overshoot from frame 2, differing by 2-3 art pixels along loose contour; cuff fabric differs too without moving wrists/hands.
Keep embroidery attached to the swaying hems/cuffs. Front cords stay hidden; if naturally glimpsed at a side, their motion lags the hem by one frame, never relocated to the back. Do not widen the slim body into a bulky/full gown.

STRICT PIXEL ART
Every art pixel is a uniform 8x8 image-pixel block on the original aligned grid. Hard stair-step edges, flat clean connected clusters, large deliberate folds, consistent upper-left light. No speckle, dithering, fine texture, gradients, antialiasing, blur or stray pixels. Near-black outline and deepest creases exactly #24161f.
Only these exact coded colour families for clothing:
main red: #6a1414 #a82424 #d84040 #f08080
second blue (only if already present; do not add a garment): #14246a #2440a8 #4068d8 #88a8f0
accent green: #145a1c #249838 #40c858 #90e8a0
leather cyan: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow (only if naturally visible): #6a5a0c #b09818 #e0c830 #f8ec90
white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY the original guide's colours; exposed head, whole neck and hands remain untouched.
Flat background exactly #FF00FF. Do not reproduce colour noise or approximate magenta from references. No props, ground, floor shadow, text, labels or grid lines.

Return only the edited four-frame BACK walk sheet. Highest priority: original guide hands and sleeves/arm axes at their exact coordinates, unchanged head and neck, shoulder line and foot/leg lengths pinned; identical back-view o5 design with clearly moving loose fabric.
```
