# o5 stand, attempt 1

```text
Use case: identity-preserve.
Edit the FIRST attached image, body-guide-stand.png. It is the actual edit target and must remain the composition and anatomy source. The SECOND attached image, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume richness and dark contours. Do not copy its characters, poses, faces, hair, outfits, props or colours.

Produce ONLY outfit o5 "gown", step 1: one neutral standing sheet. Keep the edit target's 1536x1024 canvas and flat solid #FF00FF magenta background. Preserve all three mannequins exactly at their existing sizes and positions: FRONT on the left, SIDE facing RIGHT in the centre, BACK on the right. Do not centre the trio, enlarge them, redistribute spacing or crop the canvas. Preserve their anatomy, poses, shoulder positions, arm positions, bare hand positions and foot positions exactly. Arms hang down where the guide puts them; do not bend an arm onto a hip. Clothes alone may extend slightly outside the body. The standing cloth hangs naturally with weight and soft deliberate folds, with sleeves creased at the elbows.

Dress all three mannequins in the IDENTICAL new gown, consistent pieces, lengths, colours and details seen from their respective angles:
- Floor-length STRAIGHT gown, main garment in the coded RED family. A long narrow hanging silhouette, not a wide ballgown, not a coat, no open front.
- Long bell sleeves, fitted more closely above and widening at the wrists. Preserve the underlying hanging arms and leave hands bare, visible and in their exact guide locations.
- HIGH ROUND neckline sitting closely around the BASE of the neck with a NARROW WHITE cloth collar. No low or open neckline. The collar lies on the garment below the original exposed neck, not across the neck.
- Long CYAN leather corded belt tied LOW ON THE HIPS, with two tasselled ends hanging down to the knee and small YELLOW metal tips. Show the belt continuing consistently round the side and back; the tied hanging ends belong at the front and should only be visible where the viewing angle permits.
- A band of GREEN embroidered trim at the hem and at both sleeve cuffs, matching in width and motif across views. Draw embroidery as simple clean readable block shapes, not tiny speckles.
- The gown reaches the original foot level and hangs straight with restrained folds; preserve the feet beneath it and any exposed foot portions at their guide locations. No added props or extra costume layers.

HARD INVARIANTS: Leave the entire HEAD and the WHOLE NECK bald and UNTOUCHED in every view: preserve their exact original pixels, skin colours, silhouette, position and shading. Do not redraw, beautify or restyle them. No hair, face, eyes, mouth, hat, headwear, earrings or neck ornament. No change to exposed hand skin. No floor, ground, cast shadow, contact shadow, labels, text, frame or watermark.

Pixel rendering: every art pixel is a hard-edged aligned 8x8 block of image pixels. Use flat, clean, confident colour clusters, deliberate blocky folds and consistent upper-left lighting. No antialiasing, soft edges, gradients, texture, speckle, dithering noise, stray tiny pixels or 3D rendering. Outlines and deepest clothing creases must be near-black #24161f. Keep outlines readable around gown, sleeves and trim.

Use ONLY the following coded colour families for the clothing; these unusual colours are intentional and must not be replaced by natural colours. Use at most the four exact listed tones per family, no extra intermediate shades:
Main gown RED: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE, only if actually needed: #14246a #2440a8 #4068d8 #88a8f0.
Accent embroidered hem/cuff trim GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather cord belt/tassels CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal belt tips YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
Narrow white cloth collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, preserving all exposed head and neck pixels unchanged.
Outline/deepest crease: #24161f.
Background: solid exact #FF00FF throughout all empty space.

Return a single finished edited standing sheet with those three views of the same o5 gown.
```


# o5 walk side, attempt 1

```text
Use case: identity-preserve.
Edit IMAGE 1, body-guide-walk-side.png, the actual edit target. IMAGE 2, o5-stand.png, is the authoritative DESIGN reference: reproduce that exact o5 outfit, the same pieces, colours, proportions, trim motifs and placement on the same anatomical sides. IMAGE 3, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters and finish; do not copy any of its outfits, people, hair, faces, props or palette.

Deliver ONLY one 1536x1024 walk SIDE sprite sheet: the four existing mannequins facing RIGHT, in their original positions and poses, left to right contact, passing, opposite contact, passing. Preserve the target composition, spacing, scale, body silhouette, underlying joints, hands, legs and feet exactly. Do not copy the standing poses. Only garments and loose cloth may extend outside the original anatomy. Keep every head and the WHOLE exposed neck pixel-for-pixel UNTOUCHED from IMAGE 1, bald and featureless. Do not redraw their contours, shading or colours. Preserve all bare hand pixels and their guide locations. No hair, face, hat, headwear, gloves or props.

OUTFIT: faithfully transfer IMAGE 2's red floor-length straight gown, fitted torso, long bell sleeves widening at the wrists, narrow white round collar close around the BASE of the neck, low cyan cord belt and two cyan hanging front ends with yellow metal tips, green embroidered bands at both cuffs and the hem. Keep the same simple block embroidery motifs and band widths from the standing reference. Collar belongs below the exposed neck, never covering or shortening it. No low or open neckline. The belt knot and two ends remain on the anatomical FRONT (right-facing/front edge in this side view), never relocate them to the back or duplicate them on both sides. Preserve occlusion by the near arm where appropriate. No added cape, scarf, pouch, coat lapels, slit or new costume piece. Keep the feet as in the target; do not invent shoes absent from the standing design.

REAL SECONDARY MOTION, clearly different between all four frames, at least 2-3 ART PIXELS = 16-24 image pixels of loose-cloth displacement relative to the body:
Frame 1 contact: gown hem ripples and trails toward screen LEFT, rear lower hem flares and lifts; bell-sleeve fabric and front belt ends lag left behind their anchored joints and knot.
Frame 2 passing: gown falls closer to vertical and narrows around the passing legs; rear hem drops by at least 3 art pixels relative to frame 1. Sleeves settle; belt ends swing down and begin to overshoot slightly toward screen RIGHT.
Frame 3 opposite contact: hem again trails LEFT and lifts over the forward knee, with a visibly different ripple/height from frame 1 (at least 2 art pixels); alternate near/far arm swings exactly as IMAGE 1 shows. Sleeve edges and trailing belt ends have their own distinct lag, at least 2-3 art pixels different from their settled positions.
Frame 4 passing: hem and sleeves settle downward and overshoot slightly RIGHT, with the hem fold and belt tips at least 2 art pixels different from frame 2. Retain the same floor-length gown identity; do not shorten it to knee length or turn it into a wide ballgown.
Let the gown fabric part naturally around the stepping leg through folds and occlusion, then fall closed on passing frames; do not add a permanent front opening. Motion is in loose cloth ONLY. NEVER shift a hand, foot, head or body to create motion.

Depth and anatomy: the FAR arm/sleeve and FAR leg are one full palette tone darker than their near counterparts, following the original guide's dark limbs. Keep every lifted foot connected continuously to its bent leg, including a visible shin/ankle where needed beneath the moving hem. No floating feet, no extra limbs. Preserve the exact planted and lifted foot positions and angles from IMAGE 1 in every frame.

RENDERING: every art pixel is an aligned, uniform 8x8 block of image pixels. Hard stair-step edges, flat clean clusters, restrained deliberate folds, consistent upper-left lighting. No antialiasing, gradients, blur, soft shading, speckles, dithering, mottling, texture noise, stray micro-pixels or 3D rendering. Near-black #24161f outlines and darkest creases. Background must be exactly flat #FF00FF magenta in all empty space. No ground, floor shadow, cast shadow, text, frame labels, borders or watermark.

Use ONLY these exact coded colour families (four tones dark to light), with no intermediate or extra colours:
Main gown RED: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE only if present in the design: #14246a #2440a8 #4068d8 #88a8f0.
Accent hem and cuff embroidery GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt and hanging ends CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal belt tips YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
Narrow white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, with head, whole neck and bare hands untouched.
Outline and deepest crease: #24161f. Background: #FF00FF.

Return the edited four-frame SIDE walk sheet only, all four frames dressed in the identical reference gown with visibly animated cloth.
```


# o5 walk front, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1, body-guide-walk-front.png, the actual edit target. IMAGE 2, o5-stand.png, is the authoritative DESIGN reference: reproduce that exact outfit with the same pieces, colours, details and anatomical sides. IMAGE 3, style-ref-r26.png, is STYLE ONLY for confident pixel clusters, deliberate folds and costume finish. Do not copy its characters, clothing, anatomy, hair, faces, props or colours.

Deliver ONLY the FRONT walk sheet: one 1536x1024 image containing the four existing front-facing guide figures in their original positions, sizes and poses, left to right contact, passing, opposite contact, passing. Preserve the body silhouette, underlying joints, head positions, hands and feet exactly as IMAGE 1. Do not reposition, enlarge, recenter or respread the figures. Do not transfer the standing poses. Only loose cloth moves beyond the guide anatomy.

HARD PRESERVATION: Leave each HEAD and the WHOLE NECK bald, featureless and pixel-for-pixel UNTOUCHED from IMAGE 1, including its original contour, skin colours and shading. Do not redraw them in the standing reference's style. Keep all hands bare skin in their exact original guide positions and preserve their pixels. No hair, face, hat, headwear, gloves or props. The narrow white round neckline sits close around the BASE of the neck, on the garment below the original exposed neck, never covering or shortening the neck. No low or open neckline.

EXACT OUTFIT from IMAGE 2's front view: floor-length straight RED gown with fitted torso; long RED bell sleeves widening at the wrists; narrow WHITE round collar; low CYAN corded belt with central front knot and TWO hanging cyan ends reaching approximately the knees, each with a small YELLOW metal tip; GREEN embroidered bands at both sleeve cuffs and the hem. Preserve the reference's blocky geometric embroidery motif and band widths. The two belt ends are at the front throughout; the screen-left end is the shorter end and the screen-right end is longer in the reference, with motion affecting them naturally but never swapping their attachments. Retain the same gown pieces, construction, side placement and colours in all four frames. No new cape, scarf, pouch, apron, coat opening, permanent slit, trousers or shoes absent from the reference. Bare feet remain the guide's feet.

SECONDARY MOTION MUST BE CLEARLY VISIBLE: the loose gown hem, bell-sleeve fabric and belt ends must not repeat frozen shapes. Use differences of at least 2-3 ART PIXELS (16-24 image pixels) between cloth positions relative to the body, while preserving all body, hand and foot positions.
Frame 1, contact: hem sways toward screen LEFT, the trailing leg; lift and ripple the hem over the forward screen-right knee, dropping over the back screen-left leg. Sleeve fabric trails its guide arm swing while the hands remain exposed and pinned. Belt ends are near centre, lagging the hem by one frame.
Frame 2, passing: hem settles CENTRED with downward weight and a different ripple, clearly 2-3 art pixels away from the contact hem. Belt ends swing LEFT, one frame after frame 1's hem. Bell sleeves settle and lag around their unchanged guide arms.
Frame 3, opposite contact: hem sways toward screen RIGHT, the trailing leg; lift it over the forward screen-left knee and drop it over the back screen-right leg. This is the opposite cloth swing from frame 1. Belt ends return toward CENTRE. Bell-sleeve edges swing with the reversed guide arm motion, not copies of frame 1.
Frame 4, passing: hem settles CENTRED, with a different ripple/settling edge from frame 2 by at least 2 art pixels. Belt ends swing RIGHT, one frame after frame 3's hem. Sleeves settle with a small overshoot distinct from frame 2. Maintain the long straight gown identity; moving fabric may flare slightly, never become a wide ballgown.

DEPTH AND FOOT ATTACHMENT: follow IMAGE 1's darker far limbs. The far arm/sleeve and far leg must be one full palette tone darker than the near arm and leg. In frame 1 the far leg is screen-left; in frame 3 it is screen-right. In frame 2 the screen-left foot is lifted; in frame 4 the screen-right foot is lifted. Keep the lifted feet exactly where the guide puts them and continuously attached to their bent shins/ankles beneath the cloth; where visible, show the connection, never a disconnected floating foot. Do not lengthen a leg or lower a lifted foot to make it planted. Do not hide or move a hand to accommodate a cuff.

RENDERING: every art pixel is an aligned, uniform 8x8 block of image pixels. Hard stair-step edges, flat clean clusters, broad deliberate folds and consistent upper-left lighting. No antialiasing, gradients, blur, soft shading, speckle, dithering, mottling, texture noise, stray micro-pixels or 3D rendering. Near-black #24161f outlines and darkest creases. Background is exactly solid flat #FF00FF magenta in all empty space. No ground, floor shadow, cast shadow, text, frame labels, borders or watermark.

Use ONLY these exact coded colour families, no intermediate or extra shades:
Main gown RED: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE only if present in the design: #14246a #2440a8 #4068d8 #88a8f0.
Accent hem and cuff embroidery GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt and hanging ends CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal belt tips YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
Narrow white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, preserving head, whole neck and bare hand pixels untouched.
Outline and deepest crease: #24161f. Background: #FF00FF.

Return the edited four-frame FRONT walk sheet only, all four frames in the identical reference gown with visibly different secondary cloth motion.
```


# o5 walk back, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1, body-guide-walk-back.png. It is the actual edit target and authoritative source for all four poses, anatomy and placement. IMAGE 2, o5-stand.png, is the DESIGN reference: use exactly that outfit, same pieces, colours, details and anatomical sides. Its rightmost figure is the back-view design to transfer. IMAGE 3, style-ref-r26.png, is STYLE ONLY for confident pixel clusters, deliberate folds and costume finish. Do not copy its characters, clothes, anatomy, faces, hair, props or colours.

Return ONLY one BACK walk sprite sheet, 1536x1024, with all four existing guide figures facing AWAY in their original positions, sizes and poses: contact, passing, opposite contact, passing. Preserve the canvas and spacing exactly. Do not copy the standing pose. Body silhouette, shoulder and hip locations, limbs, hands and feet stay pinned to IMAGE 1. Only loose cloth moves beyond the guide anatomy.

HARD PRESERVATION: Keep every HEAD and the WHOLE NECK bald, featureless and pixel-for-pixel UNTOUCHED from IMAGE 1: original contours, position, skin colours and shading. Do not redraw them to resemble the design reference. Hands remain bare skin and visible at their exact guide positions. No hair, face, hat, headwear, gloves or props. The narrow white round neckline sits close around the BASE of the neck, on the gown below the exposed neck; never cover, shorten or repaint the neck. No low or open neckline.

EXACT O5 DESIGN: floor-length straight RED gown with fitted torso; long RED bell sleeves widening at the wrists; narrow WHITE round collar; low CYAN corded belt round the hips; GREEN embroidered bands at both sleeve cuffs and the hem. Match the reference back view's plain continuous cyan belt band, gown construction, band widths and blocky geometric embroidery. The knot and two knee-length cyan tasselled ends with yellow metal tips belong at the ANATOMICAL FRONT, as in the standing reference. They remain attached there, mostly occluded in this back view; do not invent a rear knot or duplicate hanging ends down the back. A small end may peek around a side only if its front attachment, swing and occlusion make this physically plausible. No new cape, scarf, pouch, apron, coat opening, permanent slit, trousers or footwear. Preserve the bare guide feet; do not add boots absent from the reference.

REAL SECONDARY MOTION: animate loose cloth independently around pinned anatomy. Gown hem, bell-sleeve edges and any visible front belt tips must visibly differ between the four frames by at least 2-3 ART PIXELS = 16-24 image pixels relative to the body. Do not repeat a frozen standing garment.
Frame 1 CONTACT: hem sways LEFT toward the trailing leg, with a clear sideways ripple. Lift the cloth over the advancing knee and let it drop over the trailing leg. Bell-sleeve fabric trails each guide arm swing; the screen-left hand is lower and screen-right hand higher exactly as in the guide. Front belt ends lag near centre, behind the gown from this view.
Frame 2 PASSING: hem settles CENTRED and drops with weight, a clear 2-3-art-pixel displacement from frame 1. Bell sleeves settle and lag around the original arms. Front belt ends swing LEFT one frame after the hem, still on the front and naturally occluded.
Frame 3 OPPOSITE CONTACT: hem sways RIGHT toward the opposite trailing leg, visibly opposite frame 1; lift over the advancing knee and drop over the trailing leg. Sleeve cloth trails the reversed guide arm swing, screen-left hand higher and screen-right hand lower. Front belt ends return toward centre.
Frame 4 PASSING: hem settles CENTRED with a different ripple and settling edge from frame 2 by at least 2 art pixels. Sleeves overshoot slightly and their loose edges differ from frame 2 by 2-3 art pixels while hands stay fixed. Front belt ends swing RIGHT one frame after the hem, naturally hidden on the front.
Keep the long straight gown identity and floor-length weight; allow restrained moving folds and slight flare, not a wide ballgown or short skirt. The hem lifts over the forward knee and drops over the back leg without adding a permanent slit. Do not move a hand, head, body or foot to manufacture cloth motion.

DEPTH AND ATTACHMENT: follow the original guide's darker far limbs. Shade the FAR arm/sleeve and FAR leg one full palette tone darker than the near limbs, preserving the guide skin colours. Keep every lifted foot continuously attached to its bent leg, with the appropriate shin/ankle connection beneath the hem. Reveal that connection wherever the moving cloth exposes it. No floating feet, no extra limbs, no repositioned or lengthened legs. Preserve each planted/lifted foot position and angle exactly. Do not hide a guide hand behind a cuff.

RENDERING: uniform aligned 8x8 blocks of image pixels for every art pixel, hard stair-step edges, flat clean clusters, broad deliberate folds, consistent upper-left lighting. No antialiasing, blur, gradients, soft shading, speckle, dithering, mottling, texture noise, stray micro-pixels or 3D rendering. Near-black #24161f outline and darkest creases. Background is flat exact #FF00FF magenta throughout all empty space. No ground, floor shadow, cast shadow, text, frame labels, borders or watermark.

ONLY these exact coded colour families, no intermediate or extra shades:
Main gown RED: #6a1414 #a82424 #d84040 #f08080.
Second garment BLUE only if present in the design: #14246a #2440a8 #4068d8 #88a8f0.
Accent hem/cuff embroidery GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather belt and ends CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal belt tips YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
Narrow white collar: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the guide's original skin colours, with head, whole neck and bare hands untouched.
Outline/deepest crease: #24161f. Background: #FF00FF.

Return the edited four-frame BACK walk sheet only, all four frames in the identical o5 reference gown with visibly different secondary cloth motion.
```
