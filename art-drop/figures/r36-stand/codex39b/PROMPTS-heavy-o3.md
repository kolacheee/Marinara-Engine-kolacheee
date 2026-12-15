# heavy-o3 stand, attempt 1

```text
Use case: identity-preserve.
Asset: one standing pixel-art outfit sheet, heavy body wearing existing outfit o3. This is an EDIT of input image 1, not a new layout.

INPUT ROLES:
1. body-guide-heavy-stand.png is the EDIT TARGET and absolute authority for canvas, mannequin anatomy, pose, scale and placement.
2. o3-stand.png is the exact OUTFIT DESIGN reference only. Reproduce its same garment pieces, colours, construction details and anatomical sides, fitted to the heavy mannequin. Do not copy its slimmer body, head, neck or positions.
3. style-ref-r26.png is STYLE ONLY: deliberate hand-pixelled clusters, readable costume detail, crisp dark outline. Do not copy characters, outfits, faces, hair, props or its noncoded palette.

EDIT TARGET INVARIANTS:
Keep the original 1536x1024 canvas and flat solid #FF00FF magenta background. Dress all three existing mannequins: FRONT at left, SIDE facing right in middle, BACK at right. Keep each mannequin's pose, size, position, shoulder placement, arm positions, bare hand positions and foot positions exactly as in image 1. Preserve all original pixels of the bald HEAD and the WHOLE NECK, including outlines and skin shading; no hair, facial details, hat or head ornament. Do not raise or resize the heads or shorten the necks. Garments start at the base of the neck. Keep relaxed hanging arms, no hand on hip. Bare hands and forearms where the design exposes them. Shoes wrap the existing feet without relocating them. Maintain ample magenta space around all three figures; nothing cut off at cell edges.

EXACT O3 DESIGN, FITTED TO HEAVY:
The same market-dress outfit across all views: red fitted bodice with three small yellow metal horizontal fastenings down the centre front; white puffed short blouse sleeves with white cuff bands; full ankle-length blue skirt with broad weighted vertical folds; large white apron over the front skirt, white waistband, and a white bow at centre back with two long hanging white ties; green short shoulder shawl wrapping the shoulders, tied in a green knot with two short pointed green ends at the centre front, and a broad green drape across upper back; cyan leather low shoes; cyan leather hip pouch with a small yellow metal fastening and cyan strap across the apron/hips. The pouch stays on the wearer's RIGHT hip: screen LEFT in the front view, screen RIGHT in the back view, and visible at the near hip in the right-facing profile, exactly as the design reference. Match the reference's strap routing, bow, fastenings and layered hems. No new accessories.
Adapt the neckline to sit CLOSE around the BASE of the guide's neck: the green shawl/high garment neckline closes the upper chest gap; no low or open neckline, no exposed chest, while the whole existing neck remains untouched.
Draw the HEAVY BODY INTO THE CLOTHES. Preserve the guide's broad rounded belly and full hips, thick torso and arms; red bodice and white waistband wrap a wide full waist, apron curves over the belly, skirt falls from broad hips. Profile must clearly show the heavy rounded abdomen under the clothing. Do not pinch into a narrow corset waist or substitute the slim reference body. Clothing may extend slightly beyond the body for puff sleeves, shawl and skirt, but the body silhouette, arms, hands and feet remain pinned to the guide. Cloth hangs with weight in this neutral standing pose: broad clean folds and small elbow creases, no wind or walking motion.

PIXEL STYLE AND EXACT CODED PALETTE:
Every art pixel is an aligned 8x8 block of image pixels. Hard stair-step edges, flat clean confident clusters, near-black #24161f outlines and darkest creases, one consistent light from upper left. No blur, gradients, antialiasing, speckle, dithering, grain, texture noise or stray tiny pixels.
Use ONLY these coded colour families for the clothing:
main/red bodice: #6a1414 #a82424 #d84040 #f08080
second/blue skirt: #14246a #2440a8 #4068d8 #88a8f0
accent/green shawl: #145a1c #249838 #40c858 #90e8a0
leather/cyan shoes, pouch and strap: #0c4a52 #168a96 #30bcc8 #88e0e8
metal/yellow fastenings: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth/sleeves, apron, waistband, bow and ties: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: only the edit target's existing skin colours, preserved unchanged on exposed head, whole neck and hands.
Background: exactly #FF00FF.
No props, ground, floor shadow, labels, text, watermarks or extra figures. Return one finished standing sheet only.
```

## heavy-o3 walk side, attempt 1

```text
Use case: identity-preserve.
Create exactly one pixel-art sprite sheet by EDITING input image 1. Outfit o3 on the HEAVY body, STEP 2 SIDE WALK ONLY, four frames walking RIGHT.

INPUT ROLES:
1. body-guide-heavy-walk-side.png is the EDIT TARGET and absolute authority for the 1536x1024 canvas, four cells, anatomy, body silhouette, frame positions, poses, hands and feet.
2. heavy-o3-stand.png is the exact OUTFIT DESIGN reference, already fitted to this heavy body. Copy its same pieces, colours, construction details and anatomical sides in all four frames. Use its middle right-facing profile to establish the outfit's side appearance; front and back views clarify construction. Do not copy its standing pose or regenerated head.
3. style-ref-r26.png is STYLE ONLY: crisp hand-pixelled clusters, readable clothing detail, dark outline. Do not copy its outfits, heads, faces, hair, props or palette.

PINNED GUIDE:
Keep image 1's original canvas, framing and solid #FF00FF magenta background. Preserve all original pixels of the HEAD and WHOLE NECK, including silhouette, outline and existing skin shading, in all four frames: bald, faceless, no hair, no hat. Clothes start close around the BASE of the neck, with no low/open neckline or exposed chest, without painting over the neck. Preserve the heavy body's full rounded belly, broad hips and thick torso inside the clothing; no slimming or pinched waist. Keep shoulder positions, arm poses, bare skin hands, leg anatomy and exact foot placements fixed to the guide. Only loose cloth moves beyond the body. Hands remain bare and empty. The far arm and far leg are one full tone darker than the near arm and leg, following the guide's existing near/far assignment. Shoes wrap each guide foot in its exact pose; every raised foot must visibly connect through an ankle/shin to its own leg, never float. Keep all sprites and moving cloth completely inside their own 384-pixel-wide cells with clear magenta margins, nothing clipped.

EXACT O3 DESIGN FROM IMAGE 2:
Red bodice with three small yellow metal horizontal centre-front fastenings; white short puffed blouse sleeves with white cuff bands; full ankle-length BLUE skirt with broad weighted folds; large WHITE front apron over the blue skirt, white waistband, centre-back white bow with two hanging white ties; short GREEN shoulder shawl, broad across upper back and tied in a green knot with two short pointed green ends at the centre front; CYAN leather low shoes; CYAN leather pouch with small yellow fastening on the wearer's RIGHT hip, visible at the near hip in this right-facing profile, with the same cyan strap routing across the apron/hips. Maintain these exact layers, colours, proportions, details and sides in all four frames. No new accessories. Keep the heavy belly and hip fullness visible under the bodice, apron and skirt. The shawl neckline hugs the base of the neck without covering or modifying any of the guide's neck.

REAL SECONDARY MOTION, FOUR DISTINCT PHASES LEFT TO RIGHT:
1 = contact, 2 = passing, 3 = opposite contact, 4 = opposite passing, exactly the guide poses.
The long skirt, white apron hem, back bow tails and loose shawl edge MUST visibly change shape and position between all four frames by at least 2-3 ART PIXELS (16-24 image pixels), with broad coherent cloth masses, not added texture. Their roots stay attached to waistband/shoulders.
Frame 1: wide contact stride; blue skirt back hem, apron loose edge and white bow tails trail LEFT behind the body and lift. Skirt drapes over the guide's forward knee, retaining its ankle-length identity while exposing connected shoes.
Frame 2: passing; heavy blue skirt and apron settle more vertically, lower and closer to the body; ties lag then descend; cloth begins a small forward overshoot. Preserve the guide's bent leg and connected raised shoe.
Frame 3: other contact; skirt and apron sweep back LEFT again with a visibly different fold silhouette and lifted hem over the opposite forward knee. Back bow tails and shawl edge flare with phase lag; do not duplicate frame 1 cloth.
Frame 4: other passing; skirt hangs nearer vertical and apron hem/ties overshoot slightly RIGHT/forward, distinct from frame 2 by at least 2-3 art pixels. Keep the raised rear foot connected to its leg.
The right-hip pouch can swing subtly on its fixed strap with a one-frame lag, never change anatomical side or become a hand prop. White puff sleeves follow the exact arm poses. Retain the same skirt/apron design and length in every frame: motion must not turn it into trousers, a split coat or a different dress. Show sufficient connected leg/ankle where a shoe is visible; retain dark far-limb separation.

PIXEL MEDIUM AND STRICT CODED PALETTE:
Each art pixel is an aligned solid 8x8 block of image pixels. Hard stair-step edges, large flat clean colour clusters, deliberate folds, consistent upper-left lighting. Near-black #24161f outline and darkest creases. No blur, gradients, antialiasing, speckle, dithering, grain, texture noise or stray tiny pixels.
Use ONLY these clothing colour families, dark to light:
red bodice/main: #6a1414 #a82424 #d84040 #f08080
blue skirt/second: #14246a #2440a8 #4068d8 #88a8f0
green shawl/accent: #145a1c #249838 #40c858 #90e8a0
cyan shoes, pouch, strap/leather: #0c4a52 #168a96 #30bcc8 #88e0e8
yellow fastenings/metal: #6a5a0c #b09818 #e0c830 #f8ec90
white sleeves, apron, waistband, bow/ties: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the original guide skin colours; head and whole neck untouched.
Background: flat exact #FF00FF.
No props, ground, floor shadow, text, labels, grid lines, watermarks or extra figures. Return ONLY the single four-frame right-facing side walk sheet.
```


# heavy-o3 walk front, attempt 1

```text
Use case: identity-preserve.
Asset: ONE four-frame FRONT WALK pixel-art sprite sheet of the HEAVY body wearing outfit o3. EDIT image 1 directly.

INPUT ROLES:
Image 1, body-guide-heavy-walk-front.png, is the EDIT TARGET: absolute authority for the 1536x1024 canvas, all four FRONT-view poses, body anatomy, positions, bare heads and whole necks, hands, legs and feet.
Image 2, heavy-o3-stand.png, is the exact OUTFIT DESIGN reference on this heavy body. Copy its same pieces, colours, construction details and anatomical sides. Its front figure supplies the front outfit design; do not copy its standing pose or its regenerated head.
Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate hand-pixelled clusters and costume finish. Do not copy its outfits, heads, hair, faces, props or noncoded colours.

PINNED EDIT:
Keep the entire original canvas and four equal 384-pixel-wide cells. Dress the four existing mannequins in place, all facing front, left to right: contact, passing, opposite contact, opposite passing. Preserve the heavy body's full rounded belly, broad hips and thick limbs. Do not slim the waist. The body silhouette, shoulders, arms, bare hands, legs and foot positions are pinned EXACTLY to image 1; only loose cloth can move around the body. Preserve the original pixels of every HEAD and the WHOLE NECK, including their outlines and shading: bald, featureless, untouched. No hair, face, hat, head ornament or neck repainting. The green shawl/high neckline fits CLOSE around the BASE of the existing neck without covering or changing it; no low neckline or exposed chest. Hands remain bare skin and empty. Keep every figure completely within its cell with magenta clearance; no cropping at any cell or canvas edge.

EXACT O3 COSTUME IN EVERY FRAME:
Match image 2: red bodice with exactly three yellow metal horizontal centre-front fastenings; short white puff sleeves with white cuff bands; a green short shoulder shawl tied in a round central green knot with two short pointed green ends on the chest; a long full blue skirt with broad weighted folds; a large white apron over the front skirt, white waistband, and the same centre-back white bow and two long white ties, naturally occluded in front view; cyan leather low shoes; cyan leather hip pouch with yellow fastening and the same cyan strap running diagonally across the apron/hips. Pouch remains on the WEARER'S RIGHT HIP, SCREEN LEFT in ALL FOUR FRONT frames. Do not mirror, switch, remove or add costume pieces. Preserve the heavy, full fit of the design reference. Do not add a slit or change the skirt into trousers.

MANDATORY REAL SECONDARY CLOTH MOTION:
These are four distinct walking phases, not four copies of the standing skirt. Move the blue skirt hem, white apron hem and loose shawl edges by at least 2-3 ART PIXELS = 16-24 image pixels between phases, as clear coherent flat silhouettes and folds.
Frame 1 contact: skirt and apron sway SCREEN LEFT toward the trailing leg; hem lifts over the guide's forward knee and drops over its back leg.
Frame 2 passing: skirt/apron settle toward centre, with a different lower hem contour from frame 1. The right-hip pouch, its flexible strap and short shawl tie ends lag one phase, swinging slightly screen left.
Frame 3 opposite contact: skirt and apron sway SCREEN RIGHT, visibly reversing frame 1 by at least 2-3 art pixels; hem rises over the opposite forward knee and drops over the trailing leg.
Frame 4 passing: skirt/apron return toward centre with a slight settling overshoot and distinct folds/hem from frame 2. Pouch and short tie ends lag one phase, swinging slightly screen right while still anchored on the wearer's right hip.
Do not shift the torso, bare hands, heads or feet to create motion. Animate the loose cloth itself. Keep apron over skirt, natural gravity and garment weight. Keep the pouch attached to its strap. The FAR/BACK LEG and FAR ARM are one full palette tone DARKER than the near limbs, following the guide's limb depth. Every raised shoe remains continuously attached to its own shin and leg under the skirt: show a connected foreshortened ankle/shin where visible, never an isolated floating shoe or a magenta gap between shoe and leg. Retain the low shoe design and the guide's exact raised versus grounded foot locations.

PIXEL TECHNIQUE AND PALETTE:
True aligned 8x8 image-pixel blocks throughout, hard stair-step edges, large flat clean clusters, intentional broad folds, upper-left lighting, near-black #24161f outline and darkest creases. No antialiasing, blur, gradient, speckle, dither, grain, texture noise, or tiny stray pixels. Render the background uniformly EXACT #FF00FF, not the slightly varied magenta of the design reference.
ONLY these garment colour families, dark to light:
Red main bodice: #6a1414 #a82424 #d84040 #f08080
Blue second garment/skirt: #14246a #2440a8 #4068d8 #88a8f0
Green accent/shawl and tie: #145a1c #249838 #40c858 #90e8a0
Cyan leather/shoes, pouch and strap: #0c4a52 #168a96 #30bcc8 #88e0e8
Yellow metal/fastenings: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth/sleeves, apron, waistband and back bow/ties: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the guide's skin colours, with head and whole neck unchanged.
Outline: #24161f. Background: #FF00FF.
No props, ground, floor shadow, text, frame labels, borders, watermark, extra figures, side view or back view. Return exactly one edited FRONT WALK sheet.
```


# heavy-o3 walk back, attempt 1

```text
Use case: identity-preserve.
Asset: ONE four-frame BACK WALK pixel-art sprite sheet, outfit o3 on the HEAVY body. EDIT input image 1 directly.

INPUT ROLES:
Image 1, body-guide-heavy-walk-back.png, is the EDIT TARGET and absolute authority for the 1536x1024 canvas, four back-facing poses, anatomy, body silhouette, frame placement, heads, whole necks, hands, legs and feet.
Image 2, heavy-o3-stand.png, is the exact OUTFIT DESIGN reference on this heavy body. Its rightmost BACK figure is the primary costume reference; its other views clarify construction. Copy the same pieces, colours, details and anatomical sides. Do not copy its standing pose or regenerated head.
Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate hand-pixelled clusters and readable costume finish. Do not copy its characters, clothes, hair, faces, props or noncoded colours.

PINNED GUIDE AND EDIT BOUNDARIES:
Keep image 1's original canvas and four 384-pixel-wide cells. Dress the four existing mannequins in place, ALL SEEN FROM BEHIND, in their original left-to-right sequence: contact, passing, opposite contact, opposite passing.
Preserve every original pixel of the HEAD and WHOLE NECK, including silhouette, outline and skin shading. Heads remain bald and featureless; no hair, face, hat, head ornament or neck repainting. The close green neckline hugs the BASE of the existing neck without covering or modifying any of the neck. No low or open neckline.
Preserve the heavy body's full rounded torso and belly, broad hips and thick limbs inside the clothing; no slimming or pinched waist. Body silhouette, shoulder placement, arm poses, bare skin hands, legs and exact foot positions stay pinned to the guide. Only loose cloth moves around the body. Hands stay bare skin, empty and in place.
Match the guide's far/near limb assignment: the FAR ARM and FAR LEG are one full palette tone darker than the near arm and leg. Each shoe wraps the corresponding guide foot without relocation. Every lifted foot stays continuously attached through its own ankle/shin to its leg, never a floating foot or magenta gap between shoe and leg. Keep all four figures and all moving cloth within their own cells with magenta clearance; nothing cut off at cell edges.

EXACT O3 DESIGN FROM IMAGE 2:
A red bodice over the full heavy torso, short white puffed blouse sleeves with white cuff bands, a broad short green shoulder shawl draped across the upper back, a full ankle-length BLUE skirt with broad weighted folds, white apron waistband with a WHITE bow centred at the back and TWO long white ties hanging over the back skirt, cyan leather low shoes, and a cyan leather pouch with small yellow metal fastening on the WEARER'S RIGHT HIP, SCREEN RIGHT in every back frame. Preserve the same cyan strap routing from the reference, the same layers and their sides.
The large white apron lies over the FRONT of the skirt and is naturally hidden from this back view except any physically visible side edge. Do not put a white apron panel on the back. The three yellow bodice fastenings and the green shawl knot/short ends belong at the FRONT and must not be copied onto the back. The white centre-back bow and two long white ties are clearly visible in this back view. Maintain the broad rounded back shawl silhouette and same o3 garment lengths and proportions. No new accessories.

REAL SECONDARY MOTION, FOUR DISTINCT PHASES:
The loose blue skirt hem, white back bow tails and loose lower shawl edge must visibly change by at least 2-3 ART PIXELS = 16-24 image pixels across the four phases. Draw coherent silhouette and fold changes, not texture. Waistband and bow knot stay anchored at the waist, shawl stays anchored at the shoulders, and the pouch stays attached on the same anatomical hip.
Frame 1 CONTACT: blue skirt hem and loose shawl edge sway SCREEN LEFT toward the trailing leg. The hem lifts over the guide's forward knee and drops over the back leg. Bow tails and pouch are at the preceding phase of their swing, lagging the main cloth.
Frame 2 PASSING: skirt and shawl settle toward CENTRE with a lower, narrower hem and distinct folds. White bow tails and right-hip pouch now swing SCREEN LEFT one phase late.
Frame 3 OPPOSITE CONTACT: skirt and shawl sway SCREEN RIGHT, visibly reversing frame 1. Lift the hem over the opposite forward knee and drop it over the back leg. Bow tails and pouch pass back toward centre, lagging the main cloth.
Frame 4 PASSING: skirt and shawl settle toward CENTRE with a small opposite overshoot, and a hem contour visibly different from frame 2 by 2-3 art pixels. White bow tails and right-hip pouch now swing SCREEN RIGHT one phase late.
The two passing frames must not duplicate each other's cloth. Keep the heavy long skirt's identity and weight; do not turn it into trousers, a split coat or a short skirt. Where shoes emerge, show the connected foreshortened shin/ankle appropriate to the guide, preserving the original lifted/grounded foot positions. No isolated shoe shapes. Do not move heads, body, hands or feet to fake cloth motion.

STRICT PIXEL TECHNIQUE AND COLOUR CODES:
Every art pixel is an aligned solid 8x8 block of image pixels. Hard stair-step edges, large flat clean colour clusters, deliberate broad folds, upper-left lighting. Near-black #24161f outline and darkest creases. No antialiasing, blur, gradients, speckle, dithering, grain, texture noise or stray tiny pixels.
Use ONLY these clothing colour families, dark to light:
Main red bodice: #6a1414 #a82424 #d84040 #f08080
Second blue skirt: #14246a #2440a8 #4068d8 #88a8f0
Accent green shawl: #145a1c #249838 #40c858 #90e8a0
Leather cyan shoes, pouch and strap: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal yellow fastenings: #6a5a0c #b09818 #e0c830 #f8ec90
White sleeves, apron, waistband, back bow and ties: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the original guide's skin colours; head and whole neck untouched.
Outline: #24161f. Background: perfectly uniform exact #FF00FF magenta, not the slightly varied background of the design reference.
No props, ground, floor shadow, text, frame labels, borders, grid lines, watermarks or extra figures. Return ONLY the single four-frame BACK WALK sheet.
```


## heavy-o3 walk side, attempt 2

```text
Use case: identity-preserve.
EDIT IMAGE 1 DIRECTLY into ONE 1536x1024 four-frame right-facing SIDE WALK sprite sheet: heavy body wearing outfit o3. This is attempt 2. Preserve the mannequin geometry exactly; dress it in place.

INPUT ROLES:
Image 1 = body-guide-heavy-walk-side.png, the EDIT TARGET. Absolute authority for canvas, four cells, head and whole neck pixels, shoulders, body proportions, all arms/hands/legs/feet and their exact positions.
Image 2 = heavy-o3-stand.png, EXACT DESIGN reference on this heavy body. Same pieces, colours, construction and anatomical sides; its middle profile defines this outfit. Do not copy its standing pose.
Image 3 = style-ref-r26.png, STYLE ONLY: clean deliberate pixel clusters and readable costume detail. Do not copy its characters, clothes, hair, faces or palette.
Image 4 = rejected heavy-o3-walk2-side-attempt1.png, CLOTH MOTION ONLY. Preserve its very good swinging skirt/apron/bow-tail motion, but NEVER copy its misplaced hands, missing far arm, lowered shoe, head repainting or noisy colours. The edit target remains image 1.

TOP PRIORITY CORRECTIONS:
Frame 3 MUST show the guide's far forearm and bare hand swinging FORWARD to screen right, emerging from the far sleeve. This is the dark skin diagonal limb beside/in front of the belly, reaching approximately x=1095,y=591 (outline extends to x=1103,y=599) in the full canvas. Reproduce that exact limb, wrist and hand, one full tone darker; do not replace it with a white apron panel, hide it in the apron, or omit it. The near arm hangs down at the guide's position.
Frame 1 MUST retain the forward near hand at exactly the guide location, around x=304..327,y=592..623 with its existing surrounding outline. Attempt 1 pulled it back by 7 art pixels: do NOT do that. Keep the entire forward forearm and bare hand on the original guide pixels, not beside the waist or against the pouch.
Frame 2 MUST place shoes directly over the original guide feet. Attempt 1 lowered the shoe 3 art pixels: do NOT do that. No leg, body or boot elongation.
Copy the target's bald HEAD and WHOLE NECK pixels UNCHANGED in every frame, including edges, outline and skin shading. No hair, face, hat or head details.

ANATOMICAL PINNING:
Keep all arms, hands, shoulders, body silhouette, legs and feet fixed to image 1. Sleeves wrap around existing arms without moving them inward or downward. Hands end exactly where the guide hands end. Garment shoulders sit on the guide shoulder line, neckline closes snugly at the BASE of the untouched neck; no long bare neck, open neckline or exposed chest.
Maintain the broad heavy belly, hips and thick torso inside the clothing; no slim or pinched waist. Only loose cloth moves.
Match each individual foot's exact height, angle, silhouette and sole row from image 1. The requested y=887 sole reference must not cause normalizing the four differing guide poses onto one baseline. Measured full-canvas guide bottom rows are frame 1 y=887, frame 2 y=863, frame 3 y=871, frame 4 y=895. Follow the actual guide pixels. In frame 1 the forward foot ends at y=847 and trailing foot at y=887: preserve this height difference, never plant them on one line. Frame 3 also retains its own guide's unequal foot heights. No longer legs or thicker downward-extending soles. Every lifted shoe remains physically attached to its own leg through ankle/shin, never floating. Far leg and far arm are one full tone darker than near limbs.

EXACT O3 DESIGN, SAME IN ALL FOUR FRAMES:
Red bodice with three small yellow metal horizontal centre-front fastenings; short white puffed blouse sleeves with white cuff bands; full ankle-length BLUE skirt with broad weighted folds; large WHITE FRONT apron, white waistband and centre-BACK white bow with two hanging ties; short GREEN shoulder shawl broad across upper back, tied with green knot and two short pointed ends at centre front; CYAN leather low shoes; CYAN leather pouch with small yellow fastening on the wearer's RIGHT hip, visible at the near hip in this right-facing profile, with the same cyan strap routing across apron/hips. Copy image 2's layers, lengths, sides and details. No extra accessories. Apron remains cloth, never substitutes for skin forearms/hands. Allow the frame 3 forward far forearm to remain visible where the guide places it.

REAL SECONDARY MOTION:
Four poses left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Retain image 4's strong skirt motion, adapted around image 1's exact limbs.
Frame 1: blue skirt hem, apron loose edge and white bow tails trail LEFT/back and lift around the stride, with broad folds.
Frame 2: skirt/apron settle lower and more vertically, narrower; ties lag then drop; a small forward overshoot. Preserve original raised foot and stationary shoe positions.
Frame 3: skirt/apron trail LEFT again with a distinct folded contour and hem lifted around the other forward knee. Back ties flare; the far forward forearm and hand must remain visible above/along the apron.
Frame 4: cloth settles nearly vertically with slight RIGHT/forward overshoot, distinct from frame 2.
Loose cloth contours must visibly differ between all four phases by at least 2-3 art pixels (16-24 image pixels), not merely recoloured folds. Waistband and bow root remain attached, shawl roots remain on the shoulders. Pouch swings slightly with one-phase lag while staying on the same anatomical hip. Maintain the long heavy skirt design, not trousers or a split coat. Do not move anatomy to create cloth motion.

STRICT PIXEL MEDIUM AND PALETTE:
Every art pixel is a solid aligned 8x8 image-pixel block. Hard stair-step edges, flat clean clusters, intentional broad folds, upper-left lighting. Near-black #24161f outline and darkest creases. No antialiasing, blur, gradients, speckle, dither, grain, texture noise or stray tiny pixels.
Use ONLY these coded clothing families, dark to light:
Red main bodice: #6a1414 #a82424 #d84040 #f08080
Blue second/skirt: #14246a #2440a8 #4068d8 #88a8f0
Green accent/shawl: #145a1c #249838 #40c858 #90e8a0
Cyan leather/shoes/pouch/strap: #0c4a52 #168a96 #30bcc8 #88e0e8
Yellow metal: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth/sleeves/apron/waistband/bow/ties: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the guide skin colours. Copy head and entire neck unchanged.
Flat uniform exact #FF00FF magenta background. Do not imitate reference-image colour noise.
All moving cloth and every limb remain completely inside their own 384-pixel-wide cells with magenta clearance, nothing cut off. Hands bare and empty. No props, ground, floor shadows, text, labels, frame lines, watermarks or extra figures. Return ONLY the single four-frame SIDE WALK sheet.
```
