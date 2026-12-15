# curvy-o6 stand, attempt 1

```text
Use case: identity-preserve / clothing edit.
Make ONE standing sprite sheet by EDITING input image 1, the curvy body guide. Output a 1536x1024 PNG with the exact same framing and positions as input 1.

INPUT ROLES:
1. bodytypes/body-guide-curvy-stand.png is the EDIT TARGET and absolute authority for anatomy, bald head and whole neck, skin, pose, scale, placement, hands and feet.
2. codex38o/o6-stand.png is the DESIGN REFERENCE: reproduce exactly its o6 tunic outfit, same pieces, colours, construction details and anatomical sides, fitted to the curvy guide.
3. ../r34-outfits/style-ref-r26.png is STYLE ONLY: confident hand-pixelled clusters, deliberate folds, costume readability, upper-left lighting and dark outline. Do not copy its characters, poses, hair, faces, props, palettes or outfits.

Edit all THREE mannequins: FRONT at left, SIDE facing RIGHT at centre, BACK at right. Keep the source canvas, generous empty magenta area, and each guide mannequin's pose, size, position, arm placement, hand placement and feet exactly pinned. Do not recenter or enlarge sprites, redistribute them across the canvas, alter the stance, or copy the slimmer body from input 2. The curvy anatomy must read THROUGH the clothing: full chest and hips, a distinctly narrower waist, sleeves following the guide's arms; fabric hangs over these forms with weight. Relaxed standing pose, arms hanging where the guide puts them. No hand on hip.

EXACT O6 DESIGN from input 2:
Red knee-length long-sleeved tunic, closed neckline, slits at BOTH sides, simple hem and angular broad folds, restrained elbow creases and red cuffs as shown. Fitted blue leggings visible between tunic hem and boots. Cyan soft knee boots with broad folded-over tops, matching input 2. Narrow cyan waist belt with small yellow rectangular buckle at centre front. One small cyan flap pouch on the wearer's RIGHT hip: viewer LEFT in the front view, viewer RIGHT in the back view; retain the reference's near-side visible pouch in the right-facing profile. No extra pouches. Green long scarf wrapped once CLOSE around the BASE of the neck, with TWO flat ends down the FRONT to the waist; reproduce the design's length, width and layered wrap. Back view shows the wrap only, no scarf tails down the back. Profile shows the front-hanging tails overlapping as appropriate. Fit the same pieces to the curvy body without redesigning, adding trim, ornaments or accessories.

PRESERVE UNTOUCHED:
The exact bald, featureless HEAD and the WHOLE NECK of input 1 in every view, including their pixels, colours, size and placement. No hair, face, hat, head ornament or neck repainting. Scarf and neckline sit closely at the BASE of the neck, below its existing exposed skin, not covering or shortening the neck. Hands remain bare guide skin at their original positions. Feet remain in the guide's exact positions; boots can modestly surround feet but may not move them. Keep the small magenta separation between legs where visible. Nothing may touch or be cut off by cell boundaries or canvas edges.

PIXEL ART / PALETTE:
Every art pixel is a hard-edged 8x8 block of image pixels on a single aligned 8x8 grid. Broad flat clean colour clusters, deliberate few folds, no blur, antialiasing, gradients, texture, speckle, isolated noise or dithering. Flat perfectly uniform #FF00FF magenta background. No grid lines, captions or text. Near-black #24161f outlines and darkest clothing creases. Use ONLY these coded clothing colours, four tones dark to light:
main red tunic: #6a1414 #a82424 #d84040 #f08080
second blue leggings: #14246a #2440a8 #4068d8 #88a8f0
accent green scarf: #145a1c #249838 #40c858 #90e8a0
leather cyan boots, belt, pouch: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow buckle: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the edit guide's existing colours, unchanged on head, neck and bare hands.
Do not sample the approximate/noisy colours of reference images: use the exact coded colours above. One consistent upper-left light rendered with flat clusters.

No props, no ground, no floor shadow, no cast shadow on the background. Three views of the IDENTICAL outfit, consistent construction and anatomical side details. Only this standing sheet; no walk frames.
```
## curvy-o6 walk side, attempt 1

```text
Use case: identity-preserve / clothing edit.
EDIT IMAGE 1 into ONE 1536x1024 pixel-art sprite sheet: curvy body, outfit o6, WALK SIDE ONLY, four frames facing RIGHT. Preserve the exact canvas and four-cell arrangement.

INPUT ROLES:
Image 1 body-guide-curvy-walk-side.png = EDIT TARGET. It is the absolute authority for every body pose, proportion, head, neck, shoulder line, arm, hand, leg and foot position.
Image 2 curvy-o6-stand.png = DESIGN REFERENCE. Dress all four frames in exactly this outfit on this curvy body: identical pieces, colours, construction details and anatomical sides. Its standing poses are NOT pose references.
Image 3 style-ref-r26.png = STYLE ONLY: confident hand-pixelled shapes, rich readable costume construction, large clean flat clusters, deliberate folds, upper-left lighting. Do not copy its characters, clothes, hair, faces, props or colours.

CRITICAL PINNING, ABOVE ALL:
Copy the bald featureless HEAD and WHOLE NECK pixels of image 1 unchanged in all four frames. No face, hair, hat or head ornament. Preserve body silhouette, narrow waist, full chest and hips, exact leg lengths, feet positions and hand positions. Shoulders of the garment sit ON the guide's original shoulder line; do not lower the shoulders or create a long bare neck. Scarf and closed neckline sit close at the BASE of the neck without repainting or covering any of the guide's exposed neck.
Sleeves wrap the guide arms exactly where they are, including the swinging arm in frames 1 and 3. Hands stay bare skin, copied in their exact original positions, never moved inward or down. Do not imitate the stand reference's lowered hands.
The legs and boots NEVER lengthen the guide: preserve every individual sole position and raised-foot angle. The guide's bottom sole boundary is image row y=887: no sole or garment may extend below y=887. Do not push feet down to accommodate clothes. Keep the bent lifted feet attached to their own shins, with continuous leggings and foreshortened boots; no floating or detached feet. Preserve guide stride and separation. Far arm and far leg, including sleeve/legging/boot, are one full palette tone darker than near limbs.

EXACT O6 OUTFIT:
Knee-length red long-sleeved tunic fitted to the curvy torso, full at bust and hips, narrow at waist, with slits at BOTH sides, simple hem, broad angular folds and red cuffs, matching image 2. Fitted blue leggings visible beneath. Soft cyan leather knee boots with broad folded-over tops, with lengths fitted INSIDE the guide's leg lengths and foot positions. Narrow cyan waist belt, small yellow rectangular buckle at front. ONE small cyan flap pouch at the wearer's RIGHT hip, visible on the near side in this right-facing profile as in the stand reference; never swap anatomical sides or add pouches.
Green long scarf wrapped once close around the BASE of the neck; TWO ends descend down the FRONT to the waist, overlapping in profile as appropriate. Preserve scarf construction and length, boot cuffs, pouch flap, belt, buckle and all details of image 2. No added trim, ornaments or accessories.

REAL SECONDARY MOTION, NOT FOUR FROZEN COPIES:
Frames left to right: 1 contact, 2 passing, 3 opposite-leg contact, 4 passing.
Only loose cloth moves independently of the pinned guide body.
Frame 1: tunic rear hem trails LEFT/back and lifts, the front slit opens around the forward thigh; the two front scarf ends bend and trail left/back from their fixed neck attachment.
Frame 2: tunic flaps settle lower and close around passing legs, scarf ends settle downward with slight forward/right overshoot.
Frame 3: opposite-leg contact opens the tunic around that forward thigh; rear hem flares LEFT/back and lifts with a different fold/edge shape from frame 1; scarf ends trail back with a different lag.
Frame 4: cloth settles again with slight forward/right overshoot; hem and scarf ends have clearly distinct shapes from frame 2.
Make loose hem/flap edges and scarf-end contours visibly change by AT LEAST 2-3 ART PIXELS (16-24 image pixels) between frames. Keep scarf roots and fitted torso/shoulders pinned. Cloth can modestly extend beyond body, but does not displace anatomy or hide a missing shin. Pouch has small natural lag at the same hip. Keep all four figures fully inside their original 384px-wide cells with magenta clearance; nothing clipped at cell or canvas edges.

PIXEL TECHNIQUE AND EXACT CODED PALETTE:
Every art pixel is a hard-edged aligned 8x8 block of image pixels. Flat solid clean clusters, few deliberate folds, no tiny speckles, no dithering, no gradients, no antialiasing, no blur, no texture/noise. Match the block grid of image 1 rather than the imperfect raster texture of image 2.
Background perfectly uniform #FF00FF. Near-black #24161f outline and darkest clothing creases. Use ONLY these coded clothing colours, four tones dark to light:
Main red tunic: #6a1414 #a82424 #d84040 #f08080
Second blue leggings: #14246a #2440a8 #4068d8 #88a8f0
Accent green scarf: #145a1c #249838 #40c858 #90e8a0
Leather cyan boots, belt and pouch: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal yellow buckle: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the unchanged guide skin colours.
Use the exact codes, do not sample noisy approximate colours from the references.

No props. No ground or floor shadow. No text, captions, grid lines, labels or extra sprites. Only four side-walk frames of this identical curvy-o6 outfit. Preserve the guide's head and whole neck unchanged, shoulder line, arms, bare hands, leg lengths and exact feet, including the y=887 sole boundary.
```


## curvy-o6 walk front, attempt 1

```text
Use case: identity-preserve / clothing edit.
EDIT IMAGE 1 into ONE 1536x1024 pixel-art sprite sheet, curvy body outfit o6, WALK FRONT ONLY. Four front-facing walk frames left to right, contact / passing / opposite contact / passing. Keep the original canvas and positions.

INPUT ROLES:
1. body-guide-curvy-walk-front.png is the EDIT TARGET and absolute authority for anatomy, bald head and whole neck, shoulder line, pose, scale, arms, hands, legs, feet and their exact pixels/positions.
2. curvy-o6-stand.png is the DESIGN REFERENCE: exactly that outfit on this body, same pieces, colours, construction details and anatomical sides. Do not copy its standing pose or any shifted anatomy.
3. style-ref-r26.png is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, readable costume construction and upper-left lighting. Do not copy its characters, clothes, hair, faces, props or palette.

CRITICAL ANATOMICAL PINNING:
Copy every HEAD and the WHOLE NECK from image 1 pixel-for-pixel unchanged, bald and featureless. Do not redraw them. No hair, face, hat. Place garment shoulders on the guide shoulder line, not lower; no long bare neck. Closed neckline and scarf wrap sit close at the BASE of the neck without covering or repainting exposed neck pixels.
Preserve the guide body silhouette, narrow waist, full chest/hips, exact leg lengths and exact foot placements. Sleeves wrap the guide arms where they already are. Hands remain bare original skin in exactly their guide positions; never move them inward or down. Do not copy the lowered hands from the standing design.
Never lengthen legs, boots or body. Keep each sole on its original guide sole row, with the bottom sole limit y=887; never extend below y=887. Preserve lifted feet at their original higher positions, attached continuously to the appropriate shin with foreshortened boot shape; no floating feet. Only loose cloth moves independently. Far arm and far leg, including sleeve, leggings and boot, must be one full coded palette tone darker than the near arm/leg, following the darker limbs in image 1.

IDENTICAL O6 DESIGN ON ALL FOUR FRAMES:
Red knee-length tunic with slits at BOTH sides, long red sleeves and red cuffs, shaped over the curvy chest, narrow waist and full hips. Match the stand reference's cut, simple hem and folds, including its front construction, without extra decorations. Fitted blue leggings. Soft cyan leather knee boots with broad folded-over tops, fitted within the guide leg lengths. Narrow cyan waist belt with one small yellow rectangular buckle at centre front. ONE small cyan flap pouch on the wearer's RIGHT hip, therefore viewer LEFT in every front frame. Keep that side throughout.
Green long scarf wrapped ONCE around the base of the neck, with exactly TWO ends hanging down the FRONT to the waist. Preserve their widths and lengths; let these same two ends swing, never add extra tails, back-streaming ends or cape. Same tunic, cuffs, boot folds, belt, buckle, pouch flap and scarf construction in all four frames. No new trim, ornaments or accessories.

REAL SECONDARY MOTION:
Four distinct cloth states with clearly visible shifts of AT LEAST 2-3 ART PIXELS = 16-24 image pixels. Keep fitted torso, shoulder/scarf attachment, arms, hands, legs and feet fixed to their individual guide frames.
Frame 1 contact: tunic hem/flaps sway toward viewer LEFT, lifting over the forward knee and dropping over the back leg; side slit opens around the forward thigh. Two front scarf ends retain residual rightward lag from the preceding cycle.
Frame 2 passing: tunic hem recentres, settles lower and closes around passing legs. Both scarf ends and the pouch lag LEFT from frame 1; retain the pouch on viewer-left hip.
Frame 3 opposite contact: tunic hem/flaps sway toward viewer RIGHT, opening over the opposite forward thigh, hem higher over forward knee and lower over back leg. Scarf ends pass near centre with different bent silhouettes from frame 1.
Frame 4 passing: hem recentres and settles with a distinct 2-3-art-pixel overshoot/fold shape from frame 2; scarf ends and pouch lag RIGHT from frame 3, still anchored to their correct attachment locations and anatomical side.
Use side slits, flap edges and scarf end contours to make these differences obvious. No frozen repeated hem/scarf silhouettes. Keep boots connected to legs and do not conceal missing shins with cloth.

PIXEL TECHNIQUE:
Every art pixel is a hard-edged aligned 8x8 block of image pixels, as in image 1. Broad solid flat clean clusters, few deliberate folds, no blur, antialiasing, gradients, texture, speckle, isolated noise or dithering. Use exact flat colours, not approximate noisy sampled colours from the references. Perfectly uniform #FF00FF magenta background. Near-black #24161f outline and darkest clothing creases. ONLY these coded clothing colours, four tones dark to light:
Main red tunic: #6a1414 #a82424 #d84040 #f08080
Second blue leggings: #14246a #2440a8 #4068d8 #88a8f0
Accent green scarf: #145a1c #249838 #40c858 #90e8a0
Leather cyan boots/belt/pouch: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal yellow buckle: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth only if present in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the original guide skin colours, unchanged head/whole neck/hands.

Keep all four figures inside their original 384px-wide cells with clear magenta margins. Nothing clipped at cell or canvas edges. No props, no ground, no floor shadow, no text, labels or grid lines. Only this four-frame front-walk sheet. Preserve original heads/necks pixel-for-pixel, shoulder line, arms/hands, leg lengths and feet; only dress the guide and animate its loose cloth.
```


## curvy-o6 walk back, attempt 1

```text
Use case: identity-preserve.
Edit image 1 ONLY: the 1536x1024 curvy body-guide walk BACK sheet. Produce exactly one sheet with its four rear-facing walk frames in the same cells and at the same coordinates. Image 2 is the finished curvy-o6 standing sheet, the exact DESIGN reference. Image 3 is STYLE ONLY for confident hand-pixelled clusters, never its characters, clothes, anatomy or palette.

Dress all four guide figures in precisely outfit o6 from image 2: knee-length red tunic with long sleeves and slits at BOTH sides, fitted blue leggings, soft cyan knee boots with folded-over tops, a narrow cyan belt and ONE small cyan flap pouch at the character's LEFT hip (VIEWER-RIGHT in these rear views). Copy the standing reference's BACK-view construction, folds, pieces, proportions and details. Green scarf wrapped once close around the base of the neck; its exactly TWO long ends hang down the FRONT to the waist and are largely occluded from this back view. Do not invent rear scarf tails or extra scarf ends. Front metal buckle stays at the front, not transplanted to the back. Fit the clothes to this curvy guide's narrow waist and full hips/chest.

PINNING IS CRITICAL: preserve the guide's entire bald HEAD and whole NECK pixel-for-pixel, including shape, shading and outline. Do not redraw them. No face, hair, hat or head details. Place garment shoulders on the guide shoulder line, neckline snug at the base of the neck WITHOUT covering or altering any neck pixels; no long exposed neck. Arms and bare hands must occupy EXACTLY the guide positions and silhouettes; wrap sleeves around the original arms, never move arms or hands inward or down. Preserve the body silhouette, exact leg lengths, shin directions and every individual foot position. Never lengthen the torso, legs or boots. Each sole follows its own guide sole row, and no sole goes below the guide's lowest sole row y=887. Do not level staggered feet. A raised foot remains connected to its leg by its shin and foreshortened boot; no detached or floating feet. Only loose cloth may depart from the body outline.

Animate REAL secondary cloth motion, with visibly different loose-cloth contours across all four frames by at least 2-3 ART pixels (16-24 image pixels), while the anatomy remains pinned. Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing. Back-view tunic hem and side flaps sway LEFT toward trailing leg in frame 1, return toward centre in frame 2, sway RIGHT in frame 3, return toward centre in frame 4 with a distinct settling/overshoot contour so 2 and 4 are not frozen duplicates. Hem lifts over the forward knee and drops over the rear leg; side slits part on contact and settle on passing. The one pouch and any visible front scarf ends swing with one-frame delay, staying on their correct body side. Do not add a cape, rear sash, scarf ends down the back, extra pouches or new trim to manufacture movement. The far leg AND far arm follow the guide's depth and are one full palette tone darker than the near limbs, including far boot and sleeve.

Style: modern hand-pixelled game sprite art, crisp hard-edged flat clean clusters, deliberate readable folds, one consistent light from upper left. Strict 8x8 image-pixel block grid: every art pixel is a uniform solid 8x8 square, no finer details or sub-block edges. No blur, gradients, antialiasing, speckle, dithering, mottling or noise. Flat uniform exact #FF00FF magenta background. Outline and deepest creases exact near-black #24161f.

Use ONLY these coded colour families, with no approximations or intermediate tones:
main tunic reds: #6a1414 #a82424 #d84040 #f08080;
second garment/leggings blues: #14246a #2440a8 #4068d8 #88a8f0;
accent/scarf greens: #145a1c #249838 #40c858 #90e8a0;
leather boots/belt/pouch cyans: #0c4a52 #168a96 #30bcc8 #88e0e8;
metal if visible yellows: #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth only if actually present in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin: ONLY existing guide skin colours, with head and neck unchanged.
Do not reproduce the design reference's soft colour variation; copy its outfit using the exact palette and block-grid finish specified here.

Bare skin hands. No props, floor, ground, ground shadows, labels, borders, text or watermark. Nothing cut off at any cell edge. Preserve 1536x1024 canvas, frame order, guide placement and all negative space. Deliver only the edited four-frame BACK walk sheet.
```
