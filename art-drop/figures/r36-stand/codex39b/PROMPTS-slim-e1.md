## slim-e1 stand, attempt 1

```text
Use case: identity-preserve.
Edit the FIRST attached image, body-guide-slim-stand.png, into ONE standing outfit sprite sheet. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: use its confident hand-pixelled finish and costume richness, never its characters, poses, proportions, palette or clothing designs. This is a fresh design, slim-e1 "elf ranger", specified below.

KEEP THE EDIT TARGET'S CANVAS AND REGISTRATION EXACTLY: 1536x1024 pixels. Three mannequins in their original places: FRONT at left, true SIDE facing RIGHT in the middle, BACK at right. Keep each mannequin's pose, size, head silhouette, position, arm placement, hand placement, leg placement and foot placement exactly as in the guide. Do not recenter the figures or spread them across the canvas; retain the guide's large unused magenta space at right and above. Do not enlarge, shorten, widen or move the bodies. Dress the existing silhouettes. The slim body type must show through the clothing: narrow shoulders, slender arms, narrow waist and hips, slender legs, a fitted narrow silhouette throughout. Arms hang relaxed precisely where the guide puts them; feet remain where the guide puts them. Preserve the one-art-pixel gap between trouser legs wherever visible. Clothes may extend slightly outside the guide for fabric thickness and hems, but nothing else moves. Entire figures and every garment detail must fit inside their respective cells, with no clipping.

NEW DESIGN, IDENTICAL IN ALL THREE VIEWS:
"Long fitted coat split at the front into four leaf-shaped panels down to the knees (main), high collar, fine embroidered leaf trim (accent), slim trousers (second), tall soft boots, a sash (accent)."
Render this exact set of pieces: a long close-fitted RED coat with slender long sleeves, a close high collar at the BASE of the neck, and a front split separating FOUR individually readable, narrow leaf-shaped coat panels reaching the knees. Give the panels pointed leaf ends and fine GREEN embroidered leaf trim, expressed as intentional clean pixel clusters. The four-panel construction must be coherent in the front, right profile and back; profile naturally occludes some panels. GREEN sash fitted around the waist. Slim BLUE trousers visible through the front split and below the panels, tucked into tall soft CYAN leather boots. Keep the same collar, sash, trim, coat construction, colours, boot height and details across views. Fabric hangs with weight in this neutral standing pose: panels fall down with a few deliberate folds, small sleeve creases at the elbows. No dramatic flare, wind or walking motion. Do not add a cape, hood, armour, satchel, weapons, tools, jewellery, extra belts or props.

CRITICAL UNTOUCHED REGIONS:
Leave the ENTIRE HEAD AND WHOLE NECK bald and untouched, preserving the original guide pixels, shape, colours and outline. No hair, face, eyes, facial features, hat, headwear or added elf ears. The high collar is a close-fitting standing garment collar immediately around the BASE of the neck, below the exposed neck; it must not cover, repaint, lengthen or reshape any part of the neck. No low or open neckline, no exposed chest. Hands are the original bare skin, relaxed, at their original coordinates, with no gloves or objects.

PIXEL LANGUAGE:
Modern hand-pixelled game sprite art, crisp hard-edged silhouettes, flat confident colour shapes, clean large clusters, deliberate readable folds, one consistent light from upper left. Every art pixel is a solid 8x8 block of image pixels aligned to the original guide grid. No pixels or details smaller than an 8x8 block, no anti-aliasing, blur, smooth gradients, speckle, stray pixel noise, dithering, grain, texture noise, painterly strokes or 3D rendering. Fine embroidery must remain readable block clusters, not noisy tiny dots. Use near-black #24161f for all NEW garment outlines and darkest creases. Preserve original head/neck outline pixels unchanged.

STRICT CODED COLOURS, ONLY these families (dark to light):
Main coat: reds #6a1414 #a82424 #d84040 #f08080.
Second garment, slim trousers: blues #14246a #2440a8 #4068d8 #88a8f0.
Accent leaf embroidery and sash: greens #145a1c #249838 #40c858 #90e8a0.
Leather, tall soft boots: cyans #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal, only if a necessary tiny fastening: yellows #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth, only if needed by the specified design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the unchanged guide skin colours #dfab7d #a16353 #ecc69f #673333; preserve original protected pixels.
New outlines and darkest creases: #24161f.
Background: absolutely uniform solid #FF00FF magenta everywhere outside the figures. No other colours. These unusual garment colours are intentional recolouring codes; do not substitute natural leather brown or fantasy greens for the red coat.

No ground, floor, floor shadow, cast shadow outside figures, backdrop decoration, text, labels, borders, grid lines or watermarks. Output only the edited standing sheet.
```
## slim-e1 walk side, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 ONLY: body-guide-slim-walk-side.png. Output one 1536x1024 four-frame right-facing SIDE WALK sprite sheet for slim-e1, elf ranger.
IMAGE 2, slim-e1-stand.png, is the exact OUTFIT DESIGN reference: same pieces, colours, construction, trim, cuffs, sash and anatomical sides, fitted to the slim guide. Its standing poses, redrawn heads and neck coverage must NOT replace the walk guide.
IMAGE 3, style-ref-r26.png, is STYLE ONLY: confident crisp hand-pixelled finish and costume richness, not its characters, clothes, proportions, natural colours, hair or faces.

REGISTRATION IS THE HIGHEST PRIORITY. Dress the four original mannequins in image 1 in place; do not generate new poses. Preserve the canvas, four 384-pixel-wide cells, body length, narrow slim silhouette, limb lengths, head positions and exact arm/hand/foot coordinates. Frames left to right are contact, passing, opposite contact, passing, all facing right. Copy the original HEAD AND WHOLE NECK pixels unchanged, including their outline and skin colours. No hair, face, hat, added ears, eyes or head details. Clothing shoulders sit precisely on the guide shoulder line, not below it; no long bare neck. A close collar sits immediately around the BASE of the neck without repainting or covering the protected neck. Preserve the entire original exposed neck, not just the head.

PIN EVERY ARM AND HAND: sleeves wrap around the guide arms and follow their exact angles, lengths and locations. Never move an arm or hand inward, downward or to a more convenient pose. Bare hands end EXACTLY where the guide hands end, no lower. Do not copy the hanging standing-reference arm into the contact frames. Keep the guide's alternating arm swing.
PIN EVERY LEG AND FOOT: trousers and boots follow the guide legs without lengthening the body, thighs, shins or boots. Match each foot's exact position, orientation and sole height in its own frame. The guide's lowest sole row is y=887; never extend below it, and do not move higher feet down to this row. In contact frames the forward foot remains higher than the back foot exactly as shown in the guide, never place both soles on a shared baseline. Keep lifted feet joined continuously to their bent shin and boot, including the foreshortened passing foot, no floating feet. Near and far legs remain distinguishable; far leg AND far arm are one full palette tone darker than the near limbs, following the guide's limb identities.

EXACT OUTFIT FROM IMAGE 2, IDENTICAL IN EVERY FRAME:
Long fitted RED coat with slender long sleeves, close high base-of-neck collar, green leaf embroidery around collar and chest, narrow green edging and leafy embroidered trim on the pointed knee-length split coat panels. The specified four leaf-shaped panels remain one coherent coat construction; show the same overlapping panels as the reference where profile occlusion allows, without inventing a different coat. Match reference cuff folds, fitted waist and seam details. Broad GREEN wrapped waist sash, its knot and two unequal hanging ends on the same anatomical hip as the reference; do not mirror or relocate these between frames. Slim BLUE trousers beneath the coat. Tall soft CYAN boots with the reference folded cuffs, fitted around the guide lower legs and feet. Match all actual garment shapes and green leaf motifs from the design, simplified only into clean 8x8 blocks. No new cape, armour, hood, pouch, extra belt, weapon, jewellery or accessory. Hands bare skin, no props.

REAL SECONDARY MOTION, WITHOUT MOVING THE BODY:
Loose coat panels and the sash ends must visibly change between all four frames by at least 2-3 ART pixels, meaning 16-24 image pixels on this 8x8 grid, relative to their attachments.
Frame 1 contact: pointed rear coat panels trail left behind the body, flare back and lift; front panels open around the forward thigh; sash ends swing back.
Frame 2 passing: panels drop closer to vertical and close around the thighs, sash tails settle with a small delayed backward swing.
Frame 3 opposite contact: panels open around the other forward thigh and trail back again, with visibly different overlapping tips and folds from frame 1; sash tails swing back with a different delayed angle.
Frame 4 passing: panels settle down and overshoot slightly forward to the right, with sash ends following, visibly different from frame 2.
Keep the same panel lengths, leaf-trim construction, sash attachment and costume details throughout. Move cloth tips and folds, never the pinned pelvis, shoulders, arms, hands or feet. Avoid rigid identical copied coat hems. All cloth and boots must stay fully inside each 384-pixel cell; no cropped tips, hands or feet.

PIXEL ART AND COLOUR:
Every art pixel must be an aligned uniform 8x8 block of image pixels. Hard edges, clean flat confident clusters, deliberate folds, single upper-left light. No sub-grid details, anti-aliasing, gradients, blur, mottling, speckle, dithering, grain, noise, painterly or 3D shading. Render leaf embroidery as simple clean blocks rather than tiny speckles.
Use ONLY these exact coded colour families, dark to light:
Main coat RED: #6a1414 #a82424 #d84040 #f08080.
Second garment trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent trim and sash GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal only if already in design YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: original guide skin colours only; preserve protected guide pixels unchanged.
Garment outlines and darkest creases: near-black #24161f.
Background: absolutely uniform flat #FF00FF magenta. No other colours. Do not copy texture, palette drift or softened edges from the design image.
No ground, no floor, no floor shadow, no props, no labels, no text, no grid lines, no borders. Output only the edited four-frame SIDE WALK sheet.
```

## slim-e1 walk front, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 ONLY: body-guide-slim-walk-front.png. Output ONE 1536x1024 FRONT WALK sheet with the four original slim mannequins dressed as slim-e1, elf ranger.
IMAGE 2, slim-e1-stand.png, is the exact OUTFIT DESIGN reference: same pieces, colours, construction, trim, cuffs, sash and anatomical sides. Its standing poses, redrawn heads and neck coverage must not replace the guide.
IMAGE 3, style-ref-r26.png, is STYLE ONLY for confident clean hand-pixelled finish and costume richness; never copy its characters, clothes, palette, faces or proportions.

HIGHEST PRIORITY: PIN THE GUIDE EXACTLY.
Preserve the 1536x1024 canvas, four 384-pixel-wide cells, original figure positions, narrow slim body silhouette, body length, shoulders, limb lengths, hands and feet. Frames left to right: contact, passing, opposite contact, passing, all viewed from FRONT. Dress the existing bodies in place.
COPY THE HEAD AND THE WHOLE NECK PIXELS UNCHANGED FROM IMAGE 1, including skin, silhouette, outline and shading. Bald, faceless, no hair, eyes, hat, added ears or head details. Clothing shoulders sit precisely on the guide shoulder line. The high neckline is close around the BASE of the neck, BELOW the protected neck. Never cover or repaint the neck, lower the shoulders, or create a long bare neck.
Sleeves wrap around the EXACT GUIDE ARMS at their existing angles and positions. Never move arms or hands inward or downward. Original bare hands stay at their exact coordinates and end exactly where the guide hands end, never lower. Do not copy the standing arm pose.
Trousers and boots fit the original legs. NEVER lengthen legs, shins, boots or body. Keep each sole on its own guide sole row, not a shared baseline. Global maximum sole row is y=887, never extend below it. EXACT per-frame sole bottom rows, screen-left foot / screen-right foot: frame 1 y=863 / 879; frame 2 y=831 / 887; frame 3 y=879 / 863; frame 4 y=887 / 831. These are zero-based original image coordinates. Contact frames retain the guide's higher forward foot and lower back foot; never plant both on one line. Preserve each foot's horizontal placement and orientation. Passing-frame lifted feet remain continuously attached to their bent shin and foreshortened boot, no floating feet.
Far leg AND far arm are one full palette tone darker than near limbs, following the darker limb identities in the guide, including boots. Keep the leg gap where visible.

OUTFIT: EXACTLY IMAGE 2, IDENTICAL IN ALL FOUR FRAMES.
Long close-fitted RED coat with slender long sleeves, close high base-of-neck collar, GREEN embroidered leaf motifs around collar and chest, green edging and leafy embroidered trim along pointed split coat panels. Match the reference cuff folds and seams. The specified four leaf-shaped knee-length panels form one coherent coat with the reference's overlapping pointed front construction; preserve its design rather than inventing a new coat. Broad GREEN wrapped waist sash, knot and two unequal hanging ends on the wearer's LEFT hip (screen-RIGHT in this FRONT view), exactly as the front standing reference. Keep attachment on this same side in every frame even when its tails swing. Slim BLUE trousers, tall soft CYAN leather boots with the reference folded cuffs. Preserve the same collar, embroidery placement, cuffs, sash construction and boot details across the four frames. Use the actual reference for design and simplify its motifs into clean 8x8 blocks. No new cape, armour, hood, pouch, belt, weapon, jewellery or accessory. Hands bare skin, no props.

REAL FRONT-VIEW SECONDARY MOTION:
Only loose cloth moves, not the body. Differences in loose panel and sash-tip positions between frames must visibly reach at least 2-3 ART pixels, meaning 16-24 image pixels on the 8x8 grid, relative to their attachment points.
Frame 1 CONTACT: coat hem and leaf-shaped tails sway to screen-LEFT toward the trailing leg; panels lift over the forward knee and drop over the back leg, opening around the forward thigh.
Frame 2 PASSING: panels settle near centre and close around thighs, but with different tip heights and folds from contact; sash ends now follow frame 1's left swing with a one-frame lag.
Frame 3 OPPOSITE CONTACT: coat hem and pointed tails sway to screen-RIGHT toward the other trailing leg, lift above the other forward knee and drop over the opposite back leg; sash returns toward centre with its delay.
Frame 4 PASSING: panels settle near centre with a slight overshoot and different overlaps/tip heights from frame 2; sash tails now follow frame 3's right swing with the same one-frame lag.
At frame 1 the sash is completing the previous phase, offset to screen-right; its attachment always stays at the same screen-right hip. Distinguish frame 2 and frame 4 through visible 16-24-pixel changes in loose tips and folds while keeping the main hem near centre. Never translate a whole body or alter leg/hand positions to simulate motion. Do not repeat a frozen identical hem. Retain the same panel lengths and leaf-trim construction through motion.

PIXEL LANGUAGE:
Uniform solid 8x8 image-pixel blocks on the original guide grid, hard edges, flat clean confident clusters, deliberate folds, consistent upper-left light. No sub-grid details, anti-aliasing, blur, smooth gradients, speckle, mottling, dithering, grain, stray pixels, texture noise, painterly strokes or 3D shading. Leaf embroidery uses simple readable block clusters.
ONLY exact coded colour families (dark to light):
Main coat RED: #6a1414 #a82424 #d84040 #f08080.
Second garment trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Accent sash and trim GREEN: #145a1c #249838 #40c858 #90e8a0.
Leather boots CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal only if already in design YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth only if already in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide skin colours; copy protected head/neck and exposed hand pixels unchanged.
New outlines and darkest creases: near-black #24161f.
Background: absolutely uniform flat #FF00FF magenta. No other colours; do not copy texture, palette drift or softened edges from the design reference.
Entire figures, hands, boots, sash and coat tips fit inside each original cell without clipping. No ground, floor, floor shadow, cast shadow outside figures, text, labels, grid lines, borders or watermark. Output only the edited four-frame FRONT WALK sheet.
```



## slim-e1 walk back, attempt 1

```text
Use case: identity-preserve.
Edit ONLY image 1, the 1536x1024 slim body walk BACK guide. Deliver that same canvas with its four back-facing frames dressed in outfit slim-e1. Image 1 is the immutable anatomy/pose/placement source. Image 2, slim-e1-stand.png, is the exact OUTFIT DESIGN reference (especially its third, back view); image 3 is STYLE ONLY for confident hand-pixelled clusters, never its characters, clothes, colours, hair, faces or props.

CRITICAL PINNING: Preserve the guide's bald head and WHOLE neck pixels verbatim, including colours, edges, position and shading. Do not regenerate these pixels. Leave every exposed neck pixel untouched. Keep the slim torso silhouette, shoulder line, arm positions, elbows, wrists, hands, legs, knees, ankles and feet registered to image 1. Garment shoulders sit on the guide shoulder line, not lower; no long bare neck. Collar hugs the BASE of the neck without covering or changing the neck. Sleeves wrap the guide arms at their existing locations, never pull them inward or downward. Copy bare hands at their exact guide locations and endpoints, never extend fingers lower. The guide's asymmetric arm swings must remain in all four frames; do not copy the standing reference pose.

LEGS/FEET: Do not lengthen the body, legs or boots. Every boot sole must terminate exactly on its own guide foot's row, with the sheet's maximum sole row y=887. Preserve each guide foot's individual height; never equalize the two contact-frame soles. A raised foot stays physically attached to its own shin with a foreshortened boot, no gap, no floating feet. Only loose cloth may depart from the body silhouette.

DESIGN: Exactly the standing reference's slim fitted red long coat, high close green-leaf-trimmed collar at the neck base, long fitted red sleeves with the reference cuff/elbow construction, broad wrapped green waist sash, fine green embroidered leaf-vine trim and narrow green edging along the pointed coat panels, slim blue trousers, tall soft cyan boots with the reference folded cuffs. Preserve the back centre seam and the reference's plain upper back; do not transplant front chest embroidery onto the back. The coat is the same four leaf-panel construction as the reference, with visible rear pointed panels and side overlaps, knee-length. Retain the same pieces, colours, detailing and anatomical sides in every frame. The sash is tied on the character's LEFT hip (screen-right in the front reference, screen-left when seen from behind); show the tails on screen-left in these BACK views when visible. Do not mirror the outfit side. No added cape, pouch, belt, clasp, ornaments, gloves or props.

REAL SECONDARY MOTION, four frames from left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing. Coat hem and pointed tails sway toward screen-left in frame 1, settle centred in frame 2, sway toward screen-right in frame 3, settle centred with a different recovery fold in frame 4. Loose panel tips must visibly shift at least 2-3 ART pixels (16-24 image pixels), with different overlap/opening and folds in all four frames, not a pasted identical coat. Lift the hem over the forward knee and drop it over the back leg; panels open in contact and close in passing. Sash tails swing with this rhythm one frame late, still attached to the same anatomical hip: recovery/rightward on 1, leftward on 2, settling on 3, rightward on 4. The cloth moves, not the underlying body or hands. Match which guide arm and leg are far/darker, and render each far limb ONE FULL PALETTE TONE DARKER than its near counterpart, including its sleeve, trouser leg and boot.

RENDERING: True coarse pixel art: every art pixel is an aligned solid 8x8 image-pixel square. Hard stair-step edges, large flat clean clusters, deliberate folds, consistent upper-left light. No tiny sub-grid embroidery, no smooth shading, no gradients, no antialiasing, no speckle, no dithering, no mottling. Simplify leaf motifs into readable grid-sized clusters while preserving the standing design. Exact near-black outline #24161f.
Use ONLY these coded colour families, dark to light:
main red coat: #6a1414 #a82424 #d84040 #f08080
second blue trousers: #14246a #2440a8 #4068d8 #88a8f0
accent green sash/leaf trim: #145a1c #249838 #40c858 #90e8a0
leather cyan boots: #0c4a52 #168a96 #30bcc8 #88e0e8
metal, only if actually present in design: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth, only if actually present in design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY existing guide skin colours, preserved unchanged.
Background stays uniformly exactly #FF00FF. Do not copy the reference images' off-palette noise or background variations.
Keep all four full figures within their existing 384-pixel-wide cells; nothing cut off at cell edges. No hair, face, hat, head accessories, props, floor, ground, floor shadow, text, labels or grid lines. This is only the BACK walk sheet; preserve the guide pixels outside the clothing edit.
```
