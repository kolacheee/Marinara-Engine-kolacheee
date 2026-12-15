# curvy-e2 stand, attempt 1

```text
Use case: identity-preserve.
Create ONE standing sprite sheet by EDITING input image 1, body-guide-curvy-stand.png. Input image 2, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume richness and crisp outlines. Do not copy its characters, poses, outfits, faces, hair, props or palette. This is a NEW outfit design.

EDIT TARGET AND PINNED GEOMETRY:
Keep the exact 1536x1024 canvas, flat #FF00FF magenta background, original three mannequin locations and original scale. Dress all three existing mannequins: FRONT at left, true SIDE facing RIGHT in middle, BACK at right. Do not rearrange or recenter the sheet. Preserve each mannequin's exact pose, size, body proportions and position. Arms stay hanging relaxed exactly where the guide puts them; hands and feet stay exactly where the guide puts them. Do not turn the arms into a hand-on-hip pose. Keep each entire bald HEAD and whole NECK pixel-for-pixel untouched, including the guide skin, shape and shading. No hair, face, hat, crown, head circlet, new ears or head decoration. The neck remains fully exposed as in the guide; the garment neckline sits snugly at the BASE of the neck, not up over the neck, and is never low or open. Bare skin hands, no gloves and no props. Clothes may extend slightly outside the body, but the underlying body does not move. All three figures and their hanging sleeves and pointed hems must fit fully within their existing cells with magenta clearance; nothing cut off at cell edges.

EXACT NEW DESIGN: curvy-e2, "elf robe":
"layered flowing robe with long hanging sleeves (main) over an under-gown (second), a leaf-pattern belt and a thin metal circlet-free collar clasp, hem in points."
Interpret this literally as the same red flowing layered outer robe in all three views, over the same blue under-gown; long hanging red sleeves, a cyan leather belt bearing a readable green leaf pattern, and a small thin yellow metal clasp closing the high neckline at the neck base. The clasp is on the garment, never a circlet or a band across exposed neck skin. Pointed robe hem. The blue under-gown reads as a gown beneath the red layers. Fit the clothes to THIS curvy guide: full chest and hips, visibly narrow belted waist; preserve the curvy silhouette through the fabric. Robe and sleeves hang naturally with weight and deliberate soft folds expressed as hard pixel clusters. Sleeves may drape below the wrists while the hands remain exposed at their exact guide locations. Hem points hang near the ankles, leaving the guide-position feet readable. Same pieces, colours, layered construction, belt pattern and sleeve shapes across front, right side and back, correctly rotated. No added cape, scarf, pouch, tools, jewellery on the head or unrelated decoration.

PIXEL ART AND COLOUR:
Modern hand-pixelled game sprites with a consistent upper-left light. Use a strict 8x8 IMAGE-PIXEL BLOCK GRID: every art pixel is a solid aligned 8x8 square, all contours and details in whole blocks. Large flat clean colour clusters, hard edges, sparse deliberate folds. No blur, gradients, antialiasing, soft 3D shading, speckles, single-pixel noise or dithering. Near-black #24161f outlines and darkest creases.
Use ONLY these exact coded colour families (dark to light), with no substitutions:
main garment / outer robe and hanging sleeves RED: #6a1414 #a82424 #d84040 #f08080
second garment / under-gown BLUE: #14246a #2440a8 #4068d8 #88a8f0
accent / leaf pattern GREEN: #145a1c #249838 #40c858 #90e8a0
leather / belt CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
metal / thin collar clasp YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth if needed ONLY: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY existing guide skin colours, retaining the original head, whole neck and bare hands.
background: exactly flat #FF00FF.
Nothing else. No ground, floor, floor shadow, cast shadow behind figures, text, labels, borders, extra figures or props. Preserve the guide's pose and anatomy; change only clothing below the neck. Output only the edited standing sheet.
```


## curvy-e2 walk side, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 ONLY to produce one 1536x1024 four-frame right-facing WALK SIDE sprite sheet for curvy-e2, the elf robe. Do not generate a new layout.

INPUT ROLES:
1. body-guide-curvy-walk-side.png: EDIT TARGET and absolute authority for anatomy, canvas, positions, poses, skin, heads, necks, shoulders, arms, hands, legs and feet.
2. curvy-e2-stand.png: DESIGN reference. Transfer exactly this finished outfit on this curvy body: same red layered flowing outer robe, long hanging red sleeves, pointed overlapping red hem panels, blue under-gown, cyan belt with green leaf motifs and yellow collar clasp at the front of the neck base. Match the middle, right-facing standing view for side construction. The collar clasp stays on the forward/right side of the neckline; belt motifs stay on their corresponding anatomical sides. Preserve all pieces, colours, details and sides. Bare feet as in this design: do not invent boots, trousers, cape, scarf or accessories. Do not copy reference image 2's pose or texture/noise.
3. style-ref-r26.png: STYLE ONLY for confident hand-pixelled clusters, deliberate folds, costume richness and dark contours. Do not copy its characters, poses, outfits, faces, hair, hats, props or colours.

ABSOLUTE PINNING — EDIT CLOTH ONLY:
Retain image 1's exact 1536x1024 canvas and four original cells, x=0–383, 384–767, 768–1151, 1152–1535. Keep every mannequin at its exact guide coordinates and scale. Preserve the curvy full chest and hips and narrow waist. Copy every HEAD and the WHOLE NECK pixel-for-pixel unchanged from image 1, including skin tones, shading and outline. They must be completely bald, faceless, unadorned. No hair, face, hat, crown, circlet, new ears or neck jewellery.
The garment shoulders must sit exactly on the guide shoulder line. The closed high neckline hugs the BASE of the neck, leaving the whole original neck untouched, with no long bare-neck gap or low/open neckline. Place the tiny yellow clasp on the garment at the front of that neckline, not across exposed neck skin.
Arms and hands MUST remain exactly on the guide's arms and hands. Sleeves wrap the guide arms; do not shift them inward or down. Hands are bare skin and end exactly where the original guide hands end, never lower. Long sleeve cloth can hang from the arms but is not a relocated hand.
Legs keep the guide's exact lengths, joints and poses. Feet stay at exactly the guide's x/y coordinates, shapes and individual sole rows. The sheet's lowest guide sole row is y=887: nothing may lengthen legs, feet or body below it. Do NOT flatten the distinct sole heights: in contact frames 1 and 3 the forward/right foot is HIGHER than the backward/left foot, exactly as drawn in the guide, never on a shared baseline. Passing frames preserve the raised bent leg, the connected shin and lifted foot, and the original planted foot. No detached or floating feet. Maintain limb connections under the gown. Do not move or stretch anatomy to accommodate cloth.

FOUR DISTINCT WALK PHASES, LEFT TO RIGHT:
1 contact, 2 passing, 3 opposite-leg contact, 4 passing. All four wear the IDENTICAL design from image 2.
Animate ONLY loose fabric, with clearly visible differences of at least 2–3 ART pixels (16–24 image pixels) between the frames; avoid four identical frozen robe silhouettes.
Frame 1: pointed red robe panels and long hanging sleeves trail to the LEFT behind the rightward walk, flare backward and lift. Open front panels around the forward thigh; the blue gown hem lifts over that knee while dropping over the back leg.
Frame 2: robe and sleeves settle downward closer to the body, pointed layers hang with weight, front panels close, with slight forward/right overshoot of loose cloth.
Frame 3: opposite contact pose from the guide; loose red panels flare backward/left again with a distinct arrangement and lift from frame 1 as the other leg advances. Sleeve trailing follows each pinned arm, never replacing the arm position. Blue under-gown folds respond to the other forward knee.
Frame 4: cloth settles and overshoots slightly forward/right again, with visibly different sleeve tips and hem points from frame 2. Maintain continuity and the same number/construction of garment layers.
Far leg and far arm, including their corresponding clothing, must be one full palette tone darker than the near limbs, matching which limbs are dark in image 1. Retain the guide skin colours for exposed limbs. Keep all four feet and hands readable at their exact guide positions. Each entire figure and all moving cloth must fit wholly inside its own cell with magenta clearance. No clipping at any cell edge.

PIXEL ART AND EXACT COLOURS:
Strict aligned 8x8 IMAGE-PIXEL BLOCK GRID: each art pixel is a solid, flat 8x8 square. Hard edges, clean flat clusters, sparse deliberate folds, consistent upper-left lighting. No smoothing, antialiasing, gradients, soft 3D rendering, mottling, speckle, single stray pixels or dithering. Near-black outline and darkest creases exactly #24161f.
Use ONLY these coded colour families, dark to light:
main red outer robe and hanging sleeves: #6a1414 #a82424 #d84040 #f08080
second blue under-gown: #14246a #2440a8 #4068d8 #88a8f0
accent green leaf belt pattern: #145a1c #249838 #40c858 #90e8a0
leather cyan belt: #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow collar clasp: #6a5a0c #b09818 #e0c830 #f8ec90
white cloth if present in the design only: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin: ONLY original image 1 guide skin colours.
Background exactly flat #FF00FF magenta throughout.
No props, ground, floor, floor shadow, cast shadow behind figures, text, labels, borders or extra figures. Output only this edited walk SIDE sheet.
```

## curvy-e2 walk front, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 ONLY. Produce exactly one 1536x1024 four-frame WALK FRONT sprite sheet for curvy-e2, the elf robe. Preserve the existing layout and anatomy.

INPUT ROLES:
Image 1, body-guide-curvy-walk-front.png, is the EDIT TARGET and absolute authority for pose, scale, body shape, limb placement, head, neck, hands, feet and canvas.
Image 2, curvy-e2-stand.png, is the DESIGN reference: transfer exactly its FRONT-view outfit to all four guide poses. Same red layered flowing outer robe, long hanging red sleeves, overlapping pointed red hem panels, blue under-gown visible down the centre and below the outer robe, cyan belt with green leaf motifs and central leaf detail, paired small yellow metal clasp at the front neckline. Preserve the same pieces, colours, construction, details and their anatomical sides. Full curvy chest and hips, narrow waist. Feet are bare as in this design: no invented boots. Do not copy the standing pose, regenerated head, or surface noise.
Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate pixel clusters, costume richness, folds and near-black contours. Do not copy its characters, clothes, anatomy, poses, faces, hair, hats, props or palette.

ABSOLUTE PINNING: CHANGE CLOTHING ONLY.
Keep the exact 1536x1024 canvas, four original 384px-wide cells, and all four original figure positions and sizes. Do not recenter or enlarge any figure.
Copy all HEAD and WHOLE NECK pixels unchanged from image 1, including skin colours, shading and contour. Leave every head and neck bald, faceless and undecorated. No hair, face, hat, crown, circlet, new ears or neck jewellery.
Garment shoulders sit precisely on the guide shoulder line. The closed neckline hugs the BASE of the neck, with the yellow clasp on the garment. Do not lower the shoulders or neckline, expose a long bare neck, cover the existing neck, or make a low/open neckline.
Arms and hands stay EXACTLY on the guide arms and hands. Sleeves wrap around these pinned arms; never move them inward, outward or down. Hands remain bare skin at the exact original coordinates and end exactly where the guide hands end, never lower. The hanging sleeve fabric may extend below a wrist, but the hand itself must not move.
Keep exact body silhouette, leg length, knee and ankle coordinates. Do not lengthen the torso, legs or feet. Preserve EACH original foot's x/y placement, shape and sole row. The guide's lowest sole row is y=887: no body or foot extends below y=887. Do not force all feet onto one shared baseline. In contact frames, the forward foot remains higher than the back foot exactly as in the guide. Passing frames keep the guide's raised bent leg and foot height. Every lifted foot stays anatomically attached to its own leg, with connected shin and ankle beneath the gown; no floating or detached feet. No invented footwear.
The darker guide arm and leg are the far-side limbs: keep the far arm and far leg, and their corresponding clothing, one full palette tone darker than the near arm and near leg. Maintain the guide's exposed skin colours and foot shading.
Clothing fits the curvy figure, retaining its narrow waist and full chest/hips. Only loose cloth moves beyond the pinned body; do not move anatomy to accommodate the robe.

IDENTICAL OUTFIT, FOUR DISTINCT CLOTH PHASES:
Left to right: frame 1 contact, frame 2 passing, frame 3 opposite-leg contact, frame 4 passing.
All four must wear the exact outfit from image 2 with unchanged construction and sided details.
Make real secondary motion conspicuous: hanging sleeve tips, loose pointed outer-robe panels and blue under-gown hem must visibly change by at least 2–3 ART pixels, meaning 16–24 image pixels, across the phases. Never four copies of the same frozen cloth silhouette.
Frame 1: loose pointed hem panels and long hanging sleeves sway toward IMAGE LEFT, toward the trailing leg; lift the hem over the forward knee and let it drop over the back leg. Keep pinned hands visible.
Frame 2: hem settles toward the centre and hangs down with weight, with a small delayed leftward residual swing of sleeve tails; close the robe panels somewhat around the passing legs. Reveal the original raised foot without detaching it.
Frame 3: loose pointed hem panels and hanging sleeves sway toward IMAGE RIGHT, toward the opposite trailing leg; lift the hem over the other forward knee and drop it over the back leg. Use distinct folds and panel-tip positions from frame 1.
Frame 4: hem returns toward the centre and settles, with a small delayed rightward residual swing of the sleeve tails. Its folds and pointed tips differ from frame 2 by 2–3 art pixels while retaining the same layered robe construction.
Sleeve motion comes from the hanging fabric, never arm displacement. The belt remains fitted at the waist, retaining its green leaf motifs and cyan structure. Clasp remains centred on the front garment neckline. No added cape, scarf, sash, pouch, tools or accessories. Do not turn the blue under-gown into trousers.
Every figure, moving sleeve and hem point must fit completely within its own original cell with magenta clearance. Nothing cut off at cell edges.

PIXEL ART AND COLOUR:
Strict aligned 8x8 IMAGE-PIXEL BLOCK GRID. Each art pixel is a solid aligned 8x8 block, with hard stepped edges, flat clean confident clusters and sparse deliberate folds. Consistent upper-left light. No blur, gradients, antialiasing, soft 3D shading, surface texture, speckle, stray tiny pixels or dithering noise.
Near-black outlines and darkest creases exactly #24161f.
Use ONLY these coded colour families, dark to light:
Main red outer robe and hanging sleeves: #6a1414 #a82424 #d84040 #f08080
Second blue under-gown: #14246a #2440a8 #4068d8 #88a8f0
Accent green leaf belt pattern: #145a1c #249838 #40c858 #90e8a0
Leather cyan belt: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal yellow collar clasp: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the original guide skin colours; head and whole neck unchanged.
Background: exactly flat #FF00FF magenta throughout.
No props, ground, floor, floor shadow, cast shadow behind figures, text, labels, cell borders or extra figures. Output only this edited WALK FRONT sheet.
```


## curvy-e2 walk back, attempt 1

```text
Use case: identity-preserve.
EDIT IMAGE 1 ONLY. Produce one 1536x1024 four-frame WALK BACK sprite sheet for curvy-e2, the elf robe, by dressing the existing guide. All four figures face AWAY from the viewer.

INPUT ROLES:
Image 1: body-guide-curvy-walk-back.png is the EDIT TARGET, absolute authority for canvas, anatomy, curvy body silhouette, poses, positions, head, whole neck, shoulder line, arms, hands, legs and feet.
Image 2: curvy-e2-stand.png is the DESIGN reference. Transfer EXACTLY the outfit in its rightmost BACK view onto all four guide poses: red layered flowing outer robe, long hanging red sleeves, overlapping pointed red hem panels including the long central back point, blue under-gown below the robe, cyan fitted belt with green leaf motifs and central leaf detail, close red rear neckline. Retain the same pieces, colours, construction, details and their anatomical sides. The yellow metal collar clasp belongs to the FRONT and is hidden in this back view; do not move it to the back. Bare feet as in the standing design. Do not copy the standing pose, regenerated head, noise or texture.
Image 3: style-ref-r26.png is STYLE ONLY for deliberate hand-pixelled clusters, costume richness, folds and dark contours. Do not copy characters, clothes, anatomy, poses, heads, faces, hair, hats, props or palette.

ABSOLUTE PINNING: CHANGE CLOTH ONLY.
Keep the exact 1536x1024 canvas, the four 384px-wide cells, and original figure locations and scale. Do not recenter or enlarge any figure.
Copy the HEAD and WHOLE NECK pixels UNCHANGED from image 1, including skin tones, shading and contour. Leave them bald, faceless, untouched and undecorated. No hair, face, hat, crown, circlet, new ears or neck jewellery.
The garment shoulders sit EXACTLY on the guide shoulder line. The closed neckline hugs the BASE of the original neck; never lower the shoulders or expose a long bare neck, never cover original neck pixels. No low or open neckline.
Keep arms and hands EXACTLY on the guide arms and hands. Sleeves wrap those existing arms, never moving them inward or down. Hands stay bare skin, end exactly where the guide hands end, never lower. The guide's contact frames have unequal hand heights: preserve these, do not level the hands. Hanging sleeve cloth can extend below the wrist, but the hand itself must not move.
Keep exact body silhouette, narrow waist, full hips, leg lengths and joint coordinates. Do not lengthen legs, feet, boots or torso. Do not invent boots.
Keep EACH foot's original x/y shape, location and individual sole row, not a common baseline. The sheet's lowest sole row is y=887, and no foot or body may extend below it. Concrete guide sole rows, zero-based, for image-left / image-right foot within each cell:
frame 1: y=847 / y=887;
frame 2: y=879 / y=847;
frame 3: y=887 / y=847;
frame 4: y=847 / y=879.
Preserve these unequal heights exactly. In contact frames the forward foot remains higher than the back foot exactly as in the guide, never planted on the same line. Passing poses retain the guide's bent raised leg and foot. Every lifted foot stays attached to its own leg through a connected shin and ankle beneath the gown; no floating or detached feet. Do not extend the feet downward to meet a longer hem.
The far arm and far leg, identified by the darker guide limbs, and their corresponding sleeve/cloth must be one full coded palette tone darker than the near arm and leg. Preserve guide skin tones for visible feet and hands.

IDENTICAL DESIGN, REAL SECONDARY CLOTH MOTION:
Left to right: frame 1 contact, frame 2 passing, frame 3 opposite-leg contact, frame 4 passing. Same outfit in every frame, only pose and loose cloth motion differ.
Make hanging sleeve tips, loose pointed outer-robe panels and blue under-gown hem visibly differ between the four frames by at least 2–3 ART pixels, meaning 16–24 image pixels. Avoid four copies of frozen cloth.
Frame 1: hem and pointed robe tails sway toward IMAGE LEFT, toward the trailing leg. Lift the hem over the forward knee and drop it over the back leg. Keep hands pinned and visible.
Frame 2: hem settles toward the CENTRE and hangs down with weight, while sleeve tails retain a small delayed leftward swing. Panels settle around the passing legs and leave the raised foot attached and readable.
Frame 3: hem and pointed robe tails sway toward IMAGE RIGHT toward the opposite trailing leg. Lift over the other forward knee and drop over the back leg; clearly different hem tips and folds from frame 1.
Frame 4: hem returns toward the CENTRE and settles, with a small delayed rightward sleeve-tail swing. Tips and folds differ by 2–3 art pixels from frame 2 without changing the construction.
Only loose cloth moves beyond the guide silhouette; arms, hands, feet and underlying body stay pinned. Retain the fitted cyan belt and corresponding green leaf pattern. Keep back construction from the standing design, including the red covered back and pointed central panel, not the front opening. Do not turn the blue under-gown into trousers. No extra cape, scarf, sash, pouch or accessories.
Every figure and all moving cloth must fit fully within its own original cell with magenta clearance. Nothing cut off at cell edges.

PIXEL ART AND COLOUR:
Strict aligned 8x8 IMAGE-PIXEL BLOCK GRID: every art pixel is a solid flat aligned 8x8 square. Hard stepped edges, clean flat confident clusters, sparse deliberate folds, consistent upper-left light. No blur, gradients, antialiasing, soft 3D shading, surface texture, speckle, single stray pixels or dithering noise.
Near-black outlines and darkest creases exactly #24161f.
Use ONLY these coded colour families, dark to light:
Main red outer robe and hanging sleeves: #6a1414 #a82424 #d84040 #f08080
Second blue under-gown: #14246a #2440a8 #4068d8 #88a8f0
Accent green belt leaf motifs: #145a1c #249838 #40c858 #90e8a0
Leather cyan belt: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal yellow front collar clasp, hidden in this back view: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth only if present in the design: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Skin: only the original guide skin colours; copy head and whole neck unchanged.
Background: exactly flat #FF00FF magenta throughout.
No props, ground, floor, floor shadow, cast shadow behind figures, text, labels, cell borders or extra figures. Output only this edited WALK BACK sheet.
```
