# o9 stand, attempt 1

```text
Use case: identity-preserve.
Create exactly one edited standing sprite sheet for outfit o9 "farmer".
INPUT 1, body-guide-stand.png, is the IMAGE TO EDIT. INPUT 2, style-ref-r26.png, is STYLE ONLY: use its confident hand-pixelled finish, readable costume construction and crisp flat clusters, never its characters, poses, palette, hair, faces, props or outfits.

Edit the original 1536x1024 canvas in place. Dress all three existing mannequins in the identical farmer outfit: left FRONT, middle SIDE facing RIGHT, right BACK. Preserve their exact sizes, positions, proportions, neutral relaxed standing poses, arm positions, hand positions and feet positions. Preserve the wide empty magenta area to the right; do not recenter or redistribute figures. Clothes may extend slightly beyond the body. Arms hang exactly as in the guide, never hands on hips. Feet stay planted at the guide coordinates. Keep the one-art-pixel gap between the legs where shown.

Outfit o9:
- A loose white-cloth long-sleeved smock shirt, sleeves rolled up to the elbows with clearly readable chunky rolled cuffs and bare forearms. Smock has a high closed band collar fitting closely around the BASE of the neck. Preserve the entire guide neck above it unchanged; build the collar on the garment below the neck, never paint over neck skin. No low or open neckline. Shirt blouses slightly with gravity and has a few broad intentional folds.
- Cyan-coded leather braces over BOTH shoulders, visibly connecting to the knee breeches. Front has two straight shoulder straps with small yellow metal fasteners; back shows the same braces crossing neatly between the shoulder blades. Side view shows their appropriate side projection.
- Blue-coded knee breeches, loose through the thighs and gathered neatly just below the knees. Clearly separate the two legs.
- Long green-coded stockings from below the knee breeches to the ankles.
- Low red-coded clogs on the exact guide feet, not boots. Short rounded clog silhouette, small dark sole, no displaced or floating feet.
- A small folded white cloth tucked into one rear breeches pocket, with its end hanging down over the back of the thigh. This is the same cloth and same pocket in all views, visible in the back and in side view only as appropriate; do not place a second cloth on the front.
Same garment lengths, cuff shapes, straps, fasteners, colours and construction across the three views. Cloth hangs with weight in this standing sheet; no walking action. Add no belt, apron, jacket, hat, tools, held objects or other outfit elements.

IMMUTABLE AREAS: Leave every HEAD and the WHOLE NECK exactly as the guide, bald and featureless, including original shape, skin pixels, shading and outline. No hair, face, eyes, beard, hat, neck accessory or redrawn head. Hands remain bare guide skin in their original positions. Do not copy the style reference's anatomy.

Pixel-art rules: every art pixel is a hard-edged aligned 8x8 block of image pixels. Modern hand-pixelled sprite art, broad clean flat colour clusters, deliberate stepped edges and sparse folds. One consistent upper-left light expressed ONLY in flat palette steps. Near-black #24161f outline and darkest creases. No antialiasing, soft edges, gradients, blur, speckles, single-pixel noise, dithering, texture noise or 3D rendering. Do not draw a visible grid.

Use ONLY these exact coded colours for new clothing, with no colour mixing:
main / clogs RED: #6a1414 #a82424 #d84040 #f08080
second / knee breeches BLUE: #14246a #2440a8 #4068d8 #88a8f0
accent / long stockings GREEN: #145a1c #249838 #40c858 #90e8a0
leather / braces CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
metal / small fasteners YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth / smock, collar, rolled cuffs, pocket cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY existing guide skin colours, preserving all exposed guide skin.
outlines and darkest creases: #24161f.
Background: solid flat exact #FF00FF magenta across the full canvas. No ground, floor, floor shadow, cast shadow, scenery, props, labels, lettering, borders or watermark. Output only the single edited three-view standing sheet.
```
## o9 walk front, attempt 1

```text
Use case: identity-preserve.
Make exactly ONE edited sprite sheet: outfit o9 "farmer", FRONT WALK ONLY, four frames.

INPUT ROLES:
Image 1, body-guide-walk-front.png, is the IMAGE TO EDIT. Edit this exact 1536x1024 canvas in place.
Image 2, o9-stand.png, is the authoritative OUTFIT DESIGN reference: reproduce exactly its pieces, colours, construction, details and anatomical sides. Its three views describe one outfit; do not copy its standing pose or its altered anatomy.
Image 3, style-ref-r26.png, is STYLE ONLY for confident modern hand-pixelled rendering and readable flat clusters. Do not copy its characters, clothes, colours, hair, faces or props.

Keep all FOUR original FRONT-facing walking mannequins in their exact original positions, sizes, body silhouettes and poses. Left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Do not redistribute, recenter or rescale the figures. Keep the guide's feet and hands at their exact coordinates. Only clothing is added and loose cloth moves. Keep the guide limb geometry and negative spaces. Lifted feet in frames 2 and 4 must remain continuously attached to their own shins through the green stockings into the red clogs: no floating feet.

OUTFIT, identical across all four frames:
White loose long-sleeved smock shirt with high close band collar, sleeves rolled to the elbows in chunky white cuffs, bare forearms and bare hands. The collar hugs the BASE of the neck while sitting below all original neck skin; leave the WHOLE original neck untouched. Shirt is bloused above the breeches waistband, as in the standing design; do not invent a long tunic skirt.
Two cyan leather braces running straight over the shoulders and down the front, each ending in a small square yellow metal fastener at the waistband. Crossed braces belong on the back only.
Blue knee breeches with the same gathered knee bands; long green stockings; low red clogs with short dark soles. Preserve the reference garment lengths and proportions.
Exactly one white cloth tucked into the wearer's RIGHT REAR breeches pocket: in the design's back view it is on screen-right, so its possible outer-edge glimpse in these front views is on screen-left. Keep it attached to that same rear pocket throughout. It can peek and swing around that side with motion; never relocate it to the front, swap sides or add a second cloth. Preserve rear occlusion.
No additional garments, belt, apron, pouches, tools, jewellery, neck scarf or accessories.

REAL SECONDARY MOTION, plainly visible, not four identical static outfits:
Move loose smock folds, its bloused lower edge and sleeve fullness by at least 2-3 ART pixels (16-24 image pixels) between phases, without moving the underlying torso, arms or hands. Frame 1: smock lower fullness sways toward screen-left, lifting on the advancing thigh side and dropping toward the trailing leg. Frame 2: fullness settles toward centre with a distinct hanging fold shape; rear pocket cloth tip swings left one phase late. Frame 3: smock fullness sways toward screen-right, reversing the lifted/dropped fold arrangement. Frame 4: smock settles near centre with a distinct overshoot from frame 2; rear pocket cloth swings right one phase late while still anchored on the same anatomical right rear pocket. Frames 1 and 3 cloth tips pass near their resting positions with different trailing angles. Make the cloth end's visible silhouette differ by 2-3 art pixels where exposed; hide only portions physically behind the body. Roll cuffs and loose sleeve folds respond to arm swing. Keep the garment identity and all attachment points coherent. Movement is in loose cloth, never by shifting the guide anatomy.

DEPTH: follow the guide's darker far limbs. Shade the far/back arm's clothing and far/back leg's breeches, stocking and clog ONE FULL PALETTE TONE darker than the near limb. Reverse the appropriate limb depth with the alternating step. Keep exposed hands and all skin from the guide unchanged. Do not merge the legs; retain their guide separation and connected lifted feet.

IMMUTABLE: preserve every original HEAD and the ENTIRE NECK pixel-for-pixel, including outline, shape, bald featureless surface, shading and position. Do not use the design reference's head or neck. No face, eyes, hair, hat, beard or head detail. The high neckline must be built on the torso at the base of the neck, never cover or redraw any neck skin. Preserve guide hands as bare skin in their exact original positions. No props. No floor, ground, ground shadow or cast shadow.

PIXEL MEDIUM: hard-edged aligned 8x8 IMAGE-PIXEL blocks, one art pixel = one solid 8x8 block. Deliberate stepped outlines, broad flat clean colour clusters, sparse readable folds. No visible grid. No fine sub-grid detail, antialiasing, soft edges, gradients, blur, mottling, speckle, dithering or texture noise. Upper-left light expressed only through discrete flat palette tones. Outline and darkest creases exactly near-black #24161f.

ONLY THESE EXACT CODED COLOURS for new clothing:
main / red clogs: #6a1414 #a82424 #d84040 #f08080
second / blue knee breeches: #14246a #2440a8 #4068d8 #88a8f0
accent / green long stockings: #145a1c #249838 #40c858 #90e8a0
leather / cyan braces: #0c4a52 #168a96 #30bcc8 #88e0e8
metal / yellow fasteners: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth / smock, collar, rolled cuffs, rear pocket cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: preserve the guide's existing skin colours exactly.
outline: #24161f.
Background is uniform exact #FF00FF magenta. No labels, lettering, frame borders or watermark. Output only the single 1536x1024 four-frame FRONT walk sheet.
```

## o9 walk side, attempt 1

```text
Use case: identity-preserve.
Make one EDIT of the supplied walk-side guide: outfit o9 "farmer", four right-facing walk frames ONLY.

INPUT ROLES:
Image 1, body-guide-walk-side.png, is the IMAGE TO EDIT, not merely a pose inspiration. Keep its original 1536x1024 canvas and the exact four existing mannequins.
Image 2, o9-stand.png, is the authoritative DESIGN reference: copy exactly this outfit, its pieces, colours, construction, details and their anatomical sides. Its middle right-facing side view is particularly relevant. Do not copy its standing pose or its altered head/neck; the walk guide controls anatomy.
Image 3, style-ref-r26.png, is STYLE ONLY: confident hand-pixelled finish, readable construction, broad deliberate clusters. Never copy its characters, clothes, hair, faces, props or palette.

LOCKED GUIDE:
Keep all four body silhouettes, proportions, positions, head positions, arm gestures, bare hand silhouettes, leg poses and foot anchors pinned exactly to Image 1. Left to right: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. All face RIGHT. Preserve the differences between near and far limbs already shown in the guide. Do not replace these with four generic walking poses. Clothes may extend a little outside the body; only loose cloth moves independently.
Leave the HEAD and the WHOLE NECK bald, featureless and literally untouched: preserve their guide pixels, shape, shading and outline. No hair, face, hat, eyes, beard or head redraw. The small closed high band collar hugs the BASE of the neck, drawn below the existing neck on the shirt; it must not cover or shorten any neck skin. Hands and exposed forearms remain bare guide skin. Do not shift hands to accommodate the shirt.
Follow every shin into its foot, including the bent/lifted legs in passing frames. Each red clog remains attached to its green stocking and leg, with the guide's foot orientation and position. Never a floating shoe, severed shin or extra leg.

EXACT OUTFIT FROM IMAGE 2:
White loose long-sleeved smock shirt with high close band collar, sleeves rolled to the elbows into chunky white cuffs, bare forearms. The shirt is tucked at the blue waistband but blouses loosely above it. Use the same short rolled sleeves and construction as the reference.
Cyan leather braces over both shoulders, two front straps and crossed straps on the back, same small yellow metal waistband fasteners. Side projection follows the reference. Braces remain anchored to shoulder and waistband while shirt cloth billows between them.
Blue knee breeches with the same gathered knee bands, pockets, waistband and broad thigh folds; long green stockings below them; red low clogs with dark soles. Preserve these unusual coded material colours exactly: clogs are RED, not cyan boots.
One white folded cloth tucked into the SAME rear breeches pocket as the design reference. In its back view the cloth is on screen right, and in its right-facing side view it hangs behind the visible hip. Retain that exact pocket/anatomical side in all four frames; do not mirror, move to the front, add a second cloth or turn it into a pouch. Keep the pocket attachment fixed, with only the free cloth end swinging.
Same pieces, strap widths, cuff construction, pocket placement, garment lengths and small metal details in every frame. No added belt, scarf, cape, coat, apron, gloves, tools or handheld objects.

SECONDARY CLOTH MOTION IS REQUIRED, clearly different across ALL FOUR frames:
Use the guide poses unchanged. At the working scale one art pixel = 8x8 image pixels; changes in loose edges must be at least 2-3 art pixels (16-24 image pixels), visible at a glance relative to each torso/pocket.
Frame 1 CONTACT: smock billows backward (screen LEFT), loose side/back shirt edge bulging left above the fixed waistband. Rear-pocket cloth trails back and slightly upward, its tip distinctly left of its attachment.
Frame 2 PASSING: shirt fullness settles closer/down toward the waistband, with a different lower-fold silhouette. Pocket cloth hangs downward with its free end beginning to swing forward (screen RIGHT), visibly 2-3 art pixels away from its frame-1 trailing position.
Frame 3 OPPOSITE CONTACT: shirt billows backward again but with a visibly different, higher/larger back fold than frame 1. Pocket cloth trails farther left and lifts more than frame 1; keep the attachment at the same anatomical pocket.
Frame 4 OPPOSITE PASSING: shirt settles with a slight forward overshoot distinct from frame 2; pocket cloth swings forward more than frame 2 with a distinctly bent tip. Preserve cloth length and identity, changing fold and orientation rather than size.
Do not freeze or merely translate the identical shirt and cloth shape four times. Shirt billow and cloth free-end silhouette must visibly animate; do not move the underlying torso, hands, legs or feet to create motion. Rolled cuffs move only with the guide arms.

DEPTH:
Far arm and far leg must be clearly one full palette tone darker than corresponding near limb surfaces, including far sleeve/cuff, breeches, stocking and clog; use guide skin shades for exposed far skin. Maintain clear limb separation and continuous foot-to-leg connection.

PIXEL ART AND COLOUR:
Hard-edged aligned 8x8 image-pixel blocks throughout; no finer invented pixels. Flat clean clusters, deliberate stepped edges, sparse broad folds, upper-left lighting using discrete palette tones only. No antialiasing, gradients, blur, smooth 3D shading, speckles, dithering, mottling or texture noise. Near-black outline and darkest creases exactly #24161f. Do not draw a visible grid.
Use ONLY these exact coded colours on new clothing:
RED main/clogs: #6a1414 #a82424 #d84040 #f08080
BLUE second/breeches: #14246a #2440a8 #4068d8 #88a8f0
GREEN accent/stockings: #145a1c #249838 #40c858 #90e8a0
CYAN leather/braces: #0c4a52 #168a96 #30bcc8 #88e0e8
YELLOW metal/fasteners: #6a5a0c #b09818 #e0c830 #f8ec90
WHITE cloth/smock, collar, rolled cuffs, pocket cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
SKIN: only original guide skin colours; preserve exposed guide skin.
OUTLINE: #24161f.
Background is uniform exact #FF00FF magenta. No ground, floor, floor shadow, cast shadow, scenery, props, labels, frame numbers, lettering, borders or watermark. Output only the edited four-frame SIDE walk sheet at the guide's original size.
```


## o9 walk back, attempt 1

```text
Use case: identity-preserve.
Make exactly ONE EDIT: outfit o9 "farmer", BACK WALK ONLY, four frames.

INPUTS:
Image 1, body-guide-walk-back.png, is the IMAGE TO EDIT. Edit this exact 1536x1024 canvas, preserving its four existing back-facing mannequins.
Image 2, o9-stand.png, is the authoritative DESIGN reference. Reproduce exactly that outfit, its pieces, colours, construction, details and anatomical sides. Its rightmost BACK view specifies the back design. Do not copy its standing pose or redrawn anatomy.
Image 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled finish and clear flat clusters. Do not copy its characters, clothes, palette, faces, hair or props.

LOCKED GUIDE:
All FOUR figures face AWAY from the viewer, in the original guide order: 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. Keep their exact positions, sizes, body silhouettes, proportions, limb poses, feet and hands. Do not recenter, rescale or redistribute. Only clothes are added; only loose cloth moves independently. Clothes may extend slightly outside the body. Preserve the leg gaps and guide depth cues. In every frame draw each stocking continuously from its knee breeches into its attached clog, including bent/lifted feet in frames 2 and 4: no floating feet or severed shins.
Leave every HEAD and the WHOLE NECK literally untouched, with the original bald featureless guide pixels, outline, shape and shading. No face, hair, hat, eyes, beard, head redraw or neck covering. The close high band collar must sit on the shirt at the BASE of the neck BELOW all original neck skin; no open neckline and no encroachment on the neck. Hands and exposed forearms remain bare guide skin in exactly their guide locations.

EXACT OUTFIT:
Loose white long-sleeved smock shirt with high close band collar, sleeves rolled to the elbows into chunky white cuffs, exposed bare forearms. Smock is loosely bloused above the blue breeches waistband, as in the standing reference; no long tunic or skirt.
Cyan leather braces over BOTH shoulders, crossed in a clean X on the back. Preserve the crossing direction/layering visible in the reference: the strap rising from screen-left waist toward screen-right shoulder passes in front at the X. Two small square yellow fasteners at the rear waistband, matching the design. Keep straps anchored to shoulders and waistband.
Blue knee breeches, same rear pocket construction and gathered knee bands; long green stockings; low red clogs with short dark soles. Clogs are RED, not cyan boots.
Exactly ONE white folded cloth tucked into the wearer's RIGHT REAR pocket, which is SCREEN-RIGHT in these back views and in the reference back view. Keep this attachment and anatomical side in all four frames. The other rear pocket remains blue without another cloth. The free white cloth end hangs over the right back thigh and swings; never relocate the pocket, mirror the cloth to the other hip, duplicate it or turn it into a pouch.
Maintain the same garment lengths, cuff shapes, strap widths, fasteners, pocket position and colours across all four frames. No added belt, apron, scarf, cloak, tools, jewellery or accessories.

SECONDARY MOTION: animate loose edges visibly, not only interior shading.
One art pixel = 8x8 image pixels. Loose smock silhouette and pocket cloth tip must change at least 2-3 ART pixels (16-24 image pixels) between phases relative to their torso/pocket anchors. Keep cloth length and construction consistent while changing folds and swing.
Frame 1 CONTACT: lower smock fullness billows and sways toward screen LEFT, lifting on the advancing-thigh side and drooping toward the trailing leg; pocket cloth passes near its resting position with a slight rightward trailing angle.
Frame 2 PASSING: smock settles near centre into a lower hanging fold; pocket cloth swings screen LEFT one frame late, tip displaced at least 2-3 art pixels from frame 1 but anchored in the screen-right rear pocket.
Frame 3 OPPOSITE CONTACT: lower smock fullness billows toward screen RIGHT, visibly reversing frame 1's silhouette and lifted/dropped folds; pocket cloth passes back through its hanging position at a distinct angle from frame 1.
Frame 4 OPPOSITE PASSING: smock settles near centre with a slight overshoot distinct from frame 2; pocket cloth swings screen RIGHT one frame late, tip displaced at least 2-3 art pixels from frame 3. This rightward swing must look clearly different from frame 2's leftward swing.
Loose sleeve fullness follows the arm swing while cuffs and hands follow their guide anchors. Keep smock billow plausible for this short tucked shirt. Do not move the underlying body or pocket to fake cloth motion. Four copied static shirt/cloth silhouettes are unacceptable.

DEPTH:
Follow the guide's far/back limbs. Far arm clothing and far leg breeches, stocking and clog are ONE FULL PALETTE TONE darker than their near counterparts, following the alternating stride. Preserve original guide shades for exposed skin. Keep legs separately readable and every lifted foot connected.

PIXEL MEDIUM:
Every drawn art pixel is an aligned solid 8x8 IMAGE-PIXEL block. Hard edges, deliberate stepped contours, broad flat clean clusters, sparse readable folds, one consistent upper-left light shown only by discrete palette tones. No visible grid. No fine sub-grid detail, antialiasing, gradients, blur, mottling, speckle, dithering, noise, texture or smooth 3D shading. Near-black outline and darkest creases exactly #24161f.

ONLY THESE EXACT CODED COLOURS for new clothing:
RED main/clogs: #6a1414 #a82424 #d84040 #f08080
BLUE second/breeches: #14246a #2440a8 #4068d8 #88a8f0
GREEN accent/stockings: #145a1c #249838 #40c858 #90e8a0
CYAN leather/braces: #0c4a52 #168a96 #30bcc8 #88e0e8
YELLOW metal/fasteners: #6a5a0c #b09818 #e0c830 #f8ec90
WHITE cloth/smock, collar, rolled cuffs, pocket cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
SKIN: preserve existing guide skin colours.
OUTLINE: #24161f.
Background is uniform exact #FF00FF magenta. No ground, floor, floor shadow, cast shadow, scenery, props, labels, frame numbers, lettering, borders or watermark. Output only the single edited 1536x1024 four-frame BACK walk sheet.
```
