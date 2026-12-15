## gnome-g1 stand, attempt 1

```text
Use case: identity-preserve image edit.
Create exactly one standing outfit sheet by EDITING input image 1, body-guide-gnome-stand.png. Input image 2, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume readability and dark outlines. Do not copy its characters, clothes, proportions, poses, faces, hair or palette. This is the NEW gnome-g1 "tinker" design specified below.

OUTPUT AND IMMUTABLE GUIDE:
Keep the original 1536x1024 canvas, the flat opaque #FF00FF magenta background and all empty space. The three existing small mannequins stay exactly where they are: FRONT at left, true SIDE facing RIGHT in the middle, BACK at right. Do not enlarge, recenter, reposition or recompose them; do not fill the empty fourth cell. Keep each mannequin's exact body proportions, pose, size, head, neck, arm positions, bare hand positions, leg positions and foot anchors. Their head tops are at y=488; the centers are approximately x=192, 576, 960. The bodies end around y=880. Preserve the small gnome body beneath the large guide head; draw that compact gnome shape into the fitted clothes. Clothes may extend slightly beyond the body for cloth thickness and curled shoe tips. Nothing may be cut off at any cell edge or canvas edge.

HEAD, NECK, HANDS:
Leave the ENTIRE HEAD AND WHOLE NECK bald, featureless and untouched, retaining the exact original guide pixels, contours, skin tones and positions. No face, eyes, hair, beard, hat, hood, headgear or ears added. The white shirt neckline must sit close around the BASE of the neck, below exposed neck skin, never covering or shortening the neck and never making a low/open neckline. Hands and exposed forearms remain bare guide skin, relaxed in the guide's positions. No gloves and nothing held in the hands.

EXACT NEW DESIGN, IDENTICAL IN ALL THREE VIEWS:
gnome-g1 "tinker": patched waistcoat with many small pockets (main garment), rolled shirt sleeves (white cloth), short trousers (second garment), striped stockings (accent), pointed curled-toe shoes (leather), a tool belt (leather) with small metal tools.
Dress all three mannequins in this one coherent outfit, rotated correctly between front, right-facing side and back. The red sleeveless waistcoat has clearly readable patch panels and multiple small practical pockets, using broad clean pixel shapes. Under it is a white shirt with a close neckline at the base of the neck and sleeves rolled to the elbows. Fit sleeves to the guide's relaxed arms; do not move the arms or hands. Short blue trousers end around the knees; green stockings fill the gap down to the shoes, with clear horizontal stripes alternating ONLY green accent tones. The low cyan leather shoes have unmistakable pointed, upcurled toes while feet remain anchored to the guide. A cyan leather tool belt wraps consistently around the waist, with a yellow metal buckle and a few small yellow metal tools secured in its loops at the hip. The tools are attached clothing details, not handheld or loose props. Keep patch, pocket, belt, tool and garment placement consistent around the same three-dimensional outfit, with natural occlusion in side/back views. No cape, apron, satchel, scarf or other added costume pieces.

STANDING CLOTH AND PIXEL FINISH:
Neutral relaxed standing, arms exactly where the guide has them, feet under the hips. Cloth hangs with weight; rolled sleeves show a few deliberate elbow creases. Maintain the guide's gap between the legs so they read apart. Modern hand-pixelled game sprite finish, clear silhouette, flat confident clean color clusters, one consistent light from upper left. Every art pixel is a hard-edged uniform 8x8 block of image pixels aligned to the canvas 8x8 grid. No fine sub-grid detail, smooth curves, anti-aliasing, blur, gradients, texture, speckle, isolated noisy pixels or dithering. Render patches and pocket edges with simple solid shapes, not stitch noise.

EXACT CODED PALETTE:
Only the following colors may be used for newly drawn clothes; the unusual coded families are intentional, not realistic material colors.
Main waistcoat and its patches/pockets, RED: #6a1414 #a82424 #d84040 #f08080.
Second garment, short trousers, BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent striped stockings, GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather shoes and tool belt, CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle, fasteners and attached small tools, YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White shirt and rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
New clothing outlines and darkest creases: near-black #24161f.
Retain existing guide skin colors only for skin, and preserve the original head/neck exactly.
Background: solid #FF00FF, completely flat throughout. No additional colors.

No ground, floor, floor shadow, cast shadow on background, scenery, text, labels, borders, grid lines, watermarks or props apart from the specified tiny belt-attached tools. Return only the edited standing sheet.
```


## gnome-g1 walk side, attempt 1

```text
Use case: identity-preserve image edit.
Make ONE gnome-g1 tinker WALK SIDE sprite sheet by EDITING INPUT IMAGE 1. This is a clothing overlay on an immutable pose guide, not a new character drawing.

INPUT ROLES:
1. body-guide-gnome-walk-side.png: EDIT TARGET, exact geometry and original head/neck pixels. Preserve its 1536x1024 canvas, four cells, sprite positions, body proportions and poses.
2. gnome-g1-stand.png: DESIGN reference. Dress all four frames in exactly this outfit on this compact gnome body: same pieces, colors, pocket/patch details, tool attachments and anatomical sides. Its middle right-facing side view is the primary clothing reference. Do not copy its pose or its imperfect head/neck geometry.
3. style-ref-r26.png: STYLE ONLY for readable hand-pixelled clusters and deliberate folds. Do not copy its characters, clothes, proportions, faces, hair, props or realistic palette.

IMMUTABLE GEOMETRY, HIGHEST PRIORITY:
Four right-facing walk frames, left to right: contact, passing, opposite contact, passing. Keep the large bald heads at their exact original positions, approximately x=192,576,960,1344, head top y=488. Copy the complete HEAD AND WHOLE NECK pixels unchanged from input 1: every skin shade, outline, contour and location. No face, hair, beard, hat or added head detail. Do not redraw or relight heads/necks.
The shoulders of the clothes MUST begin on the guide shoulder line, immediately around the base of its neck: no dropped shoulders or long exposed neck. A close white shirt neckline surrounds the BASE of the neck below its existing skin; do not cover the original neck pixels.
Pin the body silhouette and exact leg lengths to input 1. Never lengthen the legs, footwear, torso or overall body. The sheet's lowest guide sole row is y=887: nothing below y=887. Copy each individual foot's original height and position, including raised soles above that row; do not lower raised feet. Wrap low shoes around those original feet, with upward curled toes, never add height beneath the sole. A raised shoe remains continuously attached to its own stocking and shin, never a floating foot.
Both arms and both bare hands remain EXACTLY where input 1 shows them in each frame. Wrap rolled sleeves around the guide arms; do not pull arms inward, straighten them, lower them or move a hand. Preserve the forward-reaching hand in frame 1, the downward hand in frame 3, and the opposite arm swings. Do not reuse the standing arms. Hands bare guide skin and empty.
Only loose cloth is allowed to swing away from the guide; no body parts move. Keep all four sprites fully inside their original 384px-wide cells with clear magenta margins. No cutoffs.

EXACT OUTFIT FROM INPUT 2, IDENTICAL IN ALL FOUR FRAMES:
Red sleeveless patched waistcoat with high shoulder fit, small flap pockets with yellow fasteners on the upper front and on the lower panels, visible patch panels, center opening, and short loose lower waistcoat panels extending over the short trousers. White shirt with close base-of-neck collar and sleeves rolled to the elbows, bare lower arms/hands. Short blue cuffed trousers. Green horizontally striped stockings. Low cyan pointed shoes with upcurled toes. Cyan tool belt with rectangular yellow buckle, small attached yellow wrench and slender metal tools in their same hip loops as the stand reference. Tools are secured belt details, never held or loose props. Keep the same front/back panel organization, pocket positions, patch shapes, belt height and tool-bearing side as the reference; let pose occlude details naturally. No new cape, scarf, sash, apron, bag or other garment.

REAL SECONDARY MOTION, CLEARLY VISIBLE AT 8x8 ART-PIXEL SCALE:
Keep the same waistcoat construction, but animate its loose lower panels and pocket-bearing hems independently of the pinned body. Differences must be at least 2-3 ART pixels = 16-24 image pixels between frames, visibly different silhouettes, not shading-only changes.
Frame 1 contact: loose rear/left hem trails backward (screen left) and lifts by 2-3 art pixels; front panels open around the forward thigh.
Frame 2 passing: lower panels settle toward vertical, front panels close, soft sleeve cloth settles around the unchanged arm.
Frame 3 opposite contact: lower panels trail backward and lift again, with a different fold/overlap appropriate to the other forward thigh; the front opening and visible pocket-bearing panel respond to that leg.
Frame 4 passing: hem settles then overshoots slightly forward (screen right) by 2-3 art pixels relative to the contact frames; front panels close. Do not make frames 2 and 4 duplicate cloth silhouettes.
Pocket and patch details travel WITH their panels. Belt tools can swing slightly from their fixed loops, without changing sides or becoming detached. Rolled cuffs can crease but the enclosed arm and bare hand anchors never shift.
Far-side arm and far-side leg, including sleeve/trouser/stocking/shoe portions, are clearly ONE FULL PALETTE TONE DARKER than corresponding near-side parts. Distinguish the overlapping legs. Continuous shin-to-foot connections in every frame.

PIXEL CONSTRUCTION AND PALETTE:
Modern hand-pixelled game sprites, flat clean confident clusters, deliberate folds, hard edges, upper-left lighting. EVERY art pixel is a uniform 8x8 block aligned to the canvas 8x8 grid. No fine sub-grid detail, antialiasing, soft edges, gradients, speckle, dither, stitch noise or texture. Simplify tiny details into clean readable grid-sized clusters.
Use ONLY these exact coded colors for new clothing (do not sample the design reference's off-palette shades):
Main waistcoat/pockets/patches RED: #6a1414 #a82424 #d84040 #f08080.
Second garment, short trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent striped stockings GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather shoes/tool belt CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle/buttons/attached tools YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White shirt/collar/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Clothing outlines and darkest creases: near-black #24161f.
Skin: only original guide skin colors, with original head and whole neck copied unchanged.
Background: opaque, perfectly flat exact #FF00FF magenta throughout, retaining all original empty space. No other colors.

No ground, floor, floor shadow, cast shadow on background, scenery, text, frame labels, borders, grid lines, watermarks or handheld props. Return only the edited four-frame SIDE WALK sheet, same 1536x1024 canvas.
```
## gnome-g1 walk front, attempt 1

```text
Use case: identity-preserve image edit.
Edit INPUT IMAGE 1 into exactly ONE gnome-g1 tinker FRONT WALK sprite sheet. This is a clothing overlay on an immutable guide.

INPUT ROLES:
1. body-guide-gnome-walk-front.png is the EDIT TARGET: exact body geometry, positions, four poses, and head/neck pixels.
2. gnome-g1-stand.png is the DESIGN reference: use exactly its outfit, pieces, colors, pocket/patch layout, attached tools and their anatomical sides. Its LEFTMOST FRONT VIEW controls the design here. Do not copy its standing pose or redrawn head.
3. style-ref-r26.png is STYLE ONLY: confident flat hand-pixelled clusters, readable folds, crisp dark outline. Do not copy its characters, clothes, proportions, hair, faces, props or realistic palette.

IMMUTABLE GEOMETRY — HIGHEST PRIORITY:
Keep the original 1536x1024 canvas, flat magenta empty space and four 384px-wide cells. Four front-facing walk frames from left to right: contact, passing, opposite contact, passing. Preserve the small compact gnome bodies and large heads, centers approximately x=192,576,960,1344, head tops y=488.
COPY the entire HEAD AND WHOLE NECK pixels UNCHANGED from input 1, including skin colors, outlines and contours. Do not redraw, reshape or relight. Bald, featureless, no hair, face, beard, hat or added ears.
The garment shoulders must sit precisely on the guide shoulder line. The white shirt neckline sits CLOSE around the BASE of the neck below its existing skin. No dropped shoulders, long bare neck, low/open neckline, or clothing over original neck pixels.
Pin the body silhouette, hips, leg lengths and individual foot positions to the guide. Never lengthen the body, legs, stockings or shoes. The lowest sole row is y=887: nothing below y=887. Each individual sole remains at its own guide height; raised soles remain raised. Low curled-toe shoes wrap the original feet, with upward tips, no extra sole height. Every lifted shoe is continuously attached to its own stocking/shin: never a floating foot.
Both arms and bare hands must remain EXACTLY on the guide arms and hands in every frame. Sleeves wrap around those arms; never move them inward, downward, straighten them or copy the standing arm pose. Preserve hand shape, position and bare guide skin. Hands empty.
Only loose cloth moves away from guide geometry. Nothing cut off at any cell or canvas edge; maintain clear magenta margins.

IDENTICAL EXACT OUTFIT FROM INPUT 2 IN ALL FOUR FRAMES:
Red sleeveless patched waistcoat with two upper flap pockets and yellow fasteners, matching lower pocket-bearing panels, center opening, patches and yellow center fastener. Copy the reference's asymmetrical red patch tones and construction. White close-neck shirt with sleeves rolled to the elbows; lower forearms and hands bare. Short cuffed blue trousers. Green horizontally striped stockings. Low cyan leather pointed shoes with upcurled toes. Cyan tool belt with rectangular yellow buckle centered at front.
The small yellow wrench and slender yellow tools are ATTACHED TO THE BELT ON THE CHARACTER'S RIGHT HIP, VIEWER'S LEFT in this front view, exactly as in the stand reference. Keep them on that side in all four frames; no mirrored tools, no new tools on the opposite side. They are secured belt details, not handheld or loose props. Keep all pockets and patches on their original anatomical sides. Do not add a cape, sash, scarf, apron or bag. Design is identical through the cycle; details travel with their cloth panels.

REAL SECONDARY MOTION — NOT FOUR COPIED HEMS:
Animate the loose lower waistcoat panels and their pocket-bearing hems with clear differences of AT LEAST 2–3 ART PIXELS = 16–24 image pixels between frames. Body, shoulders, hands, knees and feet stay pinned.
Frame 1 contact: lower waistcoat hem sways LEFT toward the trailing leg by 2–3 art pixels, opens/lifts over the forward knee and drops over the rear leg.
Frame 2 passing: main hem recenters and settles; attached belt tools and loose pocket flaps lag toward the LEFT from frame 1, hinged at their same fixed attachments.
Frame 3 opposite contact: hem sways RIGHT by 2–3 art pixels, with opposite panel lifting/opening over the other forward knee.
Frame 4 passing: hem recenters with a different settling/overshoot fold from frame 2; attached tools and loose pocket flaps lag RIGHT from frame 3 while remaining on the same viewer-left hip.
Keep garment construction and pockets identical, deforming their panels coherently. Do not merely change shading or shift whole bodies. No invented long tails. Cuffs may crease with motion but their enclosed arms and hands never move.
The far arm and far leg, as indicated by the darker guide limbs in each frame, must be ONE FULL PALETTE TONE DARKER, including sleeve/trouser/stocking/shoe portions. Maintain leg separation and continuous shin-to-shoe connections.

PIXEL CONSTRUCTION:
Every art pixel is a UNIFORM 8x8 image-pixel square aligned to the canvas 8x8 grid. Hard edges, clean flat confident clusters, deliberate folds, consistent upper-left lighting. No antialiasing, blur, gradients, sub-grid detail, speckle, texture, dithering or stitch noise. Simplify tiny tools and pocket details into readable grid-sized clusters.

EXACT CODED PALETTE — no extra colors, no sampling off-palette shades from design/style references:
Main waistcoat/pockets/patches RED: #6a1414 #a82424 #d84040 #f08080.
Second garment, short trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent striped stockings GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather shoes/tool belt CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle/buttons/attached tools YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White shirt/collar/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
New clothing outline and darkest creases: near-black #24161f.
Skin: only the guide's original skin colors; head and whole neck copied unchanged.
Background: solid opaque exact #FF00FF magenta throughout.

No ground, floor, floor shadow, cast shadow on background, scenery, text, frame labels, borders, grid lines, watermarks or props apart from reference belt-attached tools. Return only this edited FRONT WALK sheet at 1536x1024.
```

## gnome-g1 walk back, attempt 1

```text
Use case: identity-preserve image edit.
Edit INPUT IMAGE 1 into exactly ONE gnome-g1 tinker BACK WALK sprite sheet. Apply clothes to the original guide, preserving its geometry.

INPUT ROLES:
1. body-guide-gnome-walk-back.png is the EDIT TARGET: exact body geometry, positions, four poses, and original head/neck pixels.
2. gnome-g1-stand.png is the DESIGN reference: exactly its outfit, pieces, colors, pocket/patch layout, attached tools and anatomical sides. Its RIGHTMOST BACK VIEW controls this sheet. Do not copy its standing pose or redrawn head.
3. style-ref-r26.png is STYLE ONLY: confident flat hand-pixelled clusters, readable folds, crisp dark outline. Do not copy its characters, clothes, proportions, hair, faces, props or realistic palette.

IMMUTABLE GEOMETRY — HIGHEST PRIORITY:
Keep original 1536x1024 canvas, empty space and four 384px-wide cells. Four BACK-facing walk frames from left to right: contact, passing, opposite contact, passing. Preserve compact gnome bodies and large heads, centers approximately x=192,576,960,1344, head tops y=488.
COPY the entire HEAD AND WHOLE NECK pixels UNCHANGED from input 1, including skin colors, outlines and contours. Do not redraw, reshape or relight. Bald, featureless, no hair, face, beard, hat or added ears.
The garment shoulders sit precisely on the guide shoulder line. The white shirt neckline sits CLOSE around the BASE of the neck below its existing skin. No dropped shoulders, long bare neck, low/open neckline, or clothing over original neck pixels.
Pin body silhouette, hips, leg lengths and individual foot positions to the guide. Never lengthen body, legs, stockings or shoes. Sole-row pinning: y=887 is the absolute lower limit; retain each foot's actual original guide sole row if higher. Do not extend any sole below its guide foot. Each individual sole remains at its own guide height; raised soles remain raised. Low curled-toe shoes wrap original feet, with upward tips and no extra sole height. Every lifted shoe stays continuously attached to its own stocking and shin, never a floating foot.
Both arms and bare hands must remain EXACTLY on the guide arms and hands in every frame. Sleeves wrap around those arms; never move them inward, downward, straighten them or copy standing arms. Preserve hand shape, position and bare guide skin. Frame 1 has the viewer-left arm hanging and viewer-right arm bent; frame 3 reverses those arm positions; frames 2 and 4 use their exact guide arm placements. Hands empty.
Only loose cloth moves away from guide geometry. Nothing cut off at any cell or canvas edge; clear magenta margins.

IDENTICAL EXACT OUTFIT FROM INPUT 2 IN ALL FOUR FRAMES:
Red sleeveless patched waistcoat with broad rectangular asymmetrical back patch panels, central back seam, short loose lower panels, and small lower side flap pockets exactly as the reference back view shows. Copy that back patch arrangement: light upper viewer-left panel, darker upper viewer-right panel, darker lower viewer-left panel and lighter lower viewer-right panel, with the narrow upper outer patch retained. Preserve the reference's pocket placement and red tonal construction. Do not put front chest pockets, front opening or front buckle onto the back.
White close-neck shirt with sleeves rolled to the elbows; lower forearms and hands bare. Short cuffed blue trousers. Green horizontally striped stockings. Low cyan leather pointed shoes with upcurled toes. Cyan tool belt wrapping as a continuous horizontal band across the back; its yellow front buckle is occluded from this view.
The small yellow wrench and slender yellow tools remain attached at the CHARACTER'S RIGHT HIP, VIEWER'S RIGHT in a back view, exactly the anatomical side established by the standing front and side views. Let them be naturally occluded as in the standing back view; do not invent a prominent rear tool rack or mirror the tools. Tools are secured belt details, not handheld or loose props. Keep all pockets and patches on their original anatomical sides. No cape, sash, scarf, apron or bag. Identical garment construction through the cycle; details travel with their cloth panels.

REAL SECONDARY MOTION — FOUR DISTINCT CLOTH STATES:
Animate loose lower waistcoat panels and their pocket-bearing hems with clear differences of AT LEAST 2–3 ART PIXELS = 16–24 image pixels between frames. Body, shoulders, hands, knees and feet stay pinned.
Frame 1 contact: lower waistcoat hem sways LEFT toward the trailing leg by 2–3 art pixels, lifts over the forward knee and drops over the rear leg.
Frame 2 passing: main hem recenters and settles; loose pocket flaps and any visible belt-attached tools lag LEFT from frame 1, hinged at unchanged attachments.
Frame 3 opposite contact: hem sways RIGHT by 2–3 art pixels, with opposite panel lifting over the other forward knee.
Frame 4 passing: hem recenters with a different settling/overshoot fold from frame 2; loose pocket flaps and visible attached tools lag RIGHT from frame 3 while remaining on the same anatomical hip.
Keep garment construction and pockets identical, deforming their panels coherently. Do not merely change shading or shift whole bodies. No invented long tails. Cuffs may crease with motion but their enclosed arms and hands never move.
The far arm and far leg, as indicated by darker guide limbs in each frame, must be ONE FULL PALETTE TONE DARKER, including sleeve/trouser/stocking/shoe portions. Maintain leg separation and continuous shin-to-shoe connections.

PIXEL CONSTRUCTION:
Every art pixel is a UNIFORM 8x8 image-pixel square aligned to the canvas 8x8 grid. Hard edges, clean flat confident clusters, deliberate folds, consistent upper-left lighting. No antialiasing, blur, gradients, sub-grid detail, speckle, texture, dithering or stitch noise. Simplify tiny tools and pocket details into readable grid-sized clusters.

EXACT CODED PALETTE — no extra colors, no sampling off-palette shades from design/style references:
Main waistcoat/pockets/patches RED: #6a1414 #a82424 #d84040 #f08080.
Second garment, short trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent striped stockings GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather shoes/tool belt CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal buckle/buttons/attached tools YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White shirt/collar/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
New clothing outline and darkest creases: near-black #24161f.
Skin: only the guide's original skin colors; head and whole neck copied unchanged.
Background: solid opaque exact #FF00FF magenta throughout.

No ground, floor, floor shadow, cast shadow on background, scenery, text, frame labels, borders, grid lines, watermarks or props apart from reference belt-attached tools. Return only this edited BACK WALK sheet at 1536x1024.
```



## gnome-g1 walk back, attempt 2

```text
Use case: identity-preserve image edit.
Edit INPUT IMAGE 1 into ONE gnome-g1 tinker BACK WALK sheet. Dress the four original mannequins; preserve the guide geometry exactly. This is attempt 2, correcting rejected back patches and an invented visible yellow tool.

INPUT ROLES:
1. body-guide-gnome-walk-back.png: EDIT TARGET. Preserve its 1536x1024 canvas, four original 384px-wide cells, positions, proportions, poses, and head/neck pixels.
2. gnome-g1-stand.png: DESIGN reference. The RIGHTMOST BACK VIEW is authoritative for garment construction, patch layout, pocket positions, belt and occlusion. Copy this back design, only moved by the walk. The user's explicit color correction takes priority: the contrasting back patches must be NAVY BLUE, never brown; retain the reference's patch placement and sizes. Do not copy the standing pose or its head.
3. style-ref-r26.png: STYLE ONLY for crisp flat hand-pixelled clusters and readable folds. No characters, costumes, anatomy, faces, hair, tools or realistic palette from this reference.

MOST IMPORTANT DESIGN CORRECTION:
The waistcoat is red with NAVY BLUE contrasting patch panels, using the coded blue family below. Reproduce the standing BACK view's asymmetrical rectangular patchwork arrangement: upper viewer-left lighter red panel, upper viewer-right contrasting NAVY panel, lower viewer-left contrasting NAVY panel, lower viewer-right lighter red panel, retaining its narrow outer shoulder patch, center seam and panel boundaries. These patches remain in exactly the same anatomical places in all four frames. No brown, tan, leather-colored or yellow patches. Do not turn every panel red. Navy patches are cloth, not pockets or metal.
Copy the stand back's continuous CYAN belt band and small RED lower side flap pockets. There is NO yellow tool or buckle visible across that back view: preserve that occlusion in all four walk frames. Do NOT invent or expose a rear yellow wrench, tool, tool rack, buckle, fastener or dangling yellow object. The front tools stay hidden on the front/side as in the standing BACK design.
Other pieces exactly as the reference: white shirt with sleeves rolled to elbows, short cuffed BLUE trousers, horizontally striped GREEN stockings, low CYAN pointed upcurled-toe shoes. Bare skin hands, empty. Same garment pieces, colors, patch/pocket layout and sides throughout. No new accessories.

IMMUTABLE GEOMETRY:
Four BACK-facing walk frames left to right: contact, passing, opposite contact, passing.
Copy the complete HEAD AND WHOLE NECK pixels unchanged from image 1, all contours, skin shades, outlines and coordinates. Heads remain bald and featureless. No hair, face, beard, hat, relighting or reshaping. Do not import the design reference's head.
Garment shoulders sit precisely on the guide shoulder line, immediately around the base of its neck. A close white shirt neckline surrounds the BASE of the neck below the original neck skin; no long bare neck, dropped shoulders, low neckline or covering neck pixels.
Pin the body silhouette, hips, leg lengths and exact foot locations to image 1. Never lengthen the torso, legs, stockings, boots or body. y=887 is an absolute bottom ceiling, NOT a reason to lower any foot: every sole ends on its own actual guide sole row, retaining all original raised-foot heights. In contact frames the forward foot remains visibly HIGHER than the back foot exactly as in the guide, NEVER planted on the same baseline. The guide's viewer-left foot is higher in frame 1; viewer-right foot is higher in frame 3. Wrap low shoes around these original feet without adding sole thickness below their original row. Lifted foot always connects continuously to its own stocking and shin, never floating.
Both arms and hands remain EXACTLY where image 1 has them. Sleeves wrap around original arms, never move them inward, down, or into standing poses. Hands end exactly on the guide hand endpoints, never lower. Frame 1 viewer-left arm hangs and viewer-right bends; frame 3 reverses these. Passing frames retain their own guide hand/arm positions. Preserve bare hands.
Only loose cloth can move away from the guide; body, shoulder, hands and feet stay pinned. Nothing cut off at cell edges.

REAL SECONDARY MOTION:
Loose lower waistcoat panels and pocket-bearing hems visibly differ by at least 2-3 ART PIXELS = 16-24 image pixels across the cycle. Animate the same back design; no new long tails.
Frame 1 contact: hem sways LEFT toward trailing leg, lifts over forward knee, drops over back leg.
Frame 2 passing: hem recenters and settles; loose pocket flaps lag left at their unchanged attachment points.
Frame 3 opposite contact: hem sways RIGHT, opposite panel lifts over the other forward knee.
Frame 4 passing: hem recenters with a different settling/overshoot fold from frame 2; loose pocket flaps lag right.
Patch shapes and pockets travel coherently with their cloth panels, same topology and sides. Visible silhouette motion, not only shading changes. Keep waistcoat shoulders and torso fixed. Cuffs crease around pinned arms.
The far arm and far leg indicated by the darker guide limbs are ONE FULL PALETTE TONE DARKER, including sleeve, trousers, stocking and shoe. Maintain leg separation and attached shins/feet.

PIXEL CONSTRUCTION:
Every art pixel is a uniform 8x8 image-pixel square aligned to the canvas 8x8 grid. Hard edges, clean flat confident clusters, deliberate folds, consistent upper-left lighting. No antialiasing, gradients, blur, fine sub-grid detail, speckle, dither, stitch noise or texture. Simplify small pockets to readable grid clusters.
Use ONLY these exact coded colors for clothing:
Red main waistcoat/pockets: #6a1414 #a82424 #d84040 #f08080.
Blue contrasting NAVY back patches and short trousers: #14246a #2440a8 #4068d8 #88a8f0. Keep patches predominantly dark navy #14246a.
Green striped stockings: #145a1c #249838 #40c858 #90e8a0.
Cyan leather belt/shoes: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal palette if an existing reference detail requires it: #6a5a0c #b09818 #e0c830 #f8ec90; no new visible yellow back tools or buckle.
White shirt/collar/rolled cuffs: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Outlines and darkest creases: near-black #24161f.
Skin: only the original guide skin colors, head/whole neck copied unchanged.
Background: opaque perfectly flat exact #FF00FF magenta. Preserve the original empty space.

No ground, floor, floor shadow, background shadow, scenery, text, frame labels, borders, drawn grid, watermark, held props or extra tools. Return only the edited four-frame BACK WALK sheet, 1536x1024.
```
