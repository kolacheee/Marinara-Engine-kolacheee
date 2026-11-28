# Round 27 layered-sprite proof of concept

## Deliverables and method

- `base.png`: kept base attempt 3.
- `edit-hair-short.png`: kept edit attempt 1.
- `edit-hair-long.png`: kept edit attempt 1.
- `edit-hair-tied.png`: kept edit attempt 1.
- `edit-outfit-a.png`: kept edit attempt 1.
- `edit-outfit-b.png`: kept edit attempt 3.

Used the built-in image tool, with one complete sheet per call: 3 base calls and 7 edit calls, 10 calls total. Each base call attached only `style-ref/r26-style.png` as a style reference. Every layer call attached only the selected `out/base.png` as the image to edit; no layer was generated from scratch or edited from another layer. The output files are complete edited sheets on magenta, not extracted transparent layers.

The image service saved its raw output in its default generated-image directory; selected files were copied unchanged into this folder. Local output and scratch writes were confined to this project. No local keying, resizing, image diffing, recolouring, compositing, palette reduction or other image processing was performed. Review was visual only. Discarded attempts are retained in `scratch/`.

## Selection and honest observations

### Base

1. Rejected attempt 1 (`scratch/base-attempt-1.png`): consistent identity and baseline, but too tall in proportion and the two passing poses did not clearly exchange near and far legs.
2. Rejected attempt 2 (`scratch/base-attempt-2.png`): larger heads and improved passing poses, but the contact poses in columns 3 and 5 repeated the same near-leg-forward arrangement.
3. Kept attempt 3 (`out/base.png`): six well-separated figures, consistent bald character and scale, approximately aligned ground contact, and visibly opposite near/far leg ordering in both contact and passing pairs. Neutral expression and readable eyes. This was the strongest of the three permitted attempts.

Remaining base limitations: the body is somewhat taller than an exact three-head ratio; the side views retain a stylised visible facial plane. The standing side-view arm is mostly down beside the torso rather than strongly separated. Skin is visually warm medium and the undergarments grey with a cool cast, but exact four-colour counts and exact background RGB were not measured. The walk has distinguishable contact/passing phases, though its animation smoothness has not been tested.

### Hair edits

All three first attempts were kept because they added the requested hair to all six figures without obvious gross movement, resizing, pose substitution or facial redraw on visual inspection. Short hair has chunky swept clumps; long hair extends well below the shoulders; tied hair uses a high bun. All read as brown, although exact identical palettes between separate edits were not verified.

Faces, exposed body shapes, hand positions, undergarments, feet and the baseline appear stable. Long hair legitimately occludes shoulders/back regions and adjacent magenta. Visual inspection cannot establish that the other pixels are identical. No numerical preservation claim is made.

### Outfit A

Kept attempt 1: teal tunic and trousers with a brown belt and boots on all six figures. Bald heads and exposed arms/hands appear in their original locations, with no obvious facial or body-scale drift. The garments necessarily replace covered undergarment/leg pixels and enlarge silhouettes slightly. The trousers make near/far leg shading less conspicuous than in the base. Exact preservation outside the additions remains unverified.

### Outfit B

1. Rejected attempt 1 (`scratch/edit-outfit-b-attempt-1.png`): coat, tails, scarf and boots were present, but exposed far-leg skin was visibly lightened, especially the raised leg in column 4. This changed the base's near/far shading.
2. Rejected attempt 2 (`scratch/edit-outfit-b-attempt-2.png`): restored the dark far-leg arrangement, but exposed thigh/knee shading was visibly simplified or repainted.
3. Kept attempt 3: judged the closest visual match overall after explicitly emphasizing locked skin clusters and hand outlines. Near/far leg tones and figure placement are preserved at a broad visual level, with coat tails, scarf and boots on every figure. Some original exposed skin highlight/shadow patches still appear simplified, especially on the walking thighs/knees. This is a visual selection, not a measured least-pixel-change result.

The coat edit did **not** demonstrate strict pixel-for-pixel preservation. Head positions, facial expressions and overall poses look stable, but local skin drift remains after the attempt limit. Hair and tunic edits look more stable; none has been proved pixel-identical outside the additions. These files are suitable for the separately planned extraction/diff evaluation, not a guarantee of interchangeable production layers.

## Exact prompts

### Base attempt 1

```text
Use case: stylized-concept. Create ONE pixel-art base body sprite sheet, exactly SIX full-body figures in ONE horizontal row. Attached image is STYLE REFERENCE ONLY: borrow approximately three-head adult proportions, slim legs, crisp square pixel clusters, four-tone shading lit upper left and selective dark outlines. Do not copy any of its five characters, hair, clothing, props or poses.
Subject: ONE identical average adult, slim-to-medium build, bald, neutral face, clear medium-brown eyes, warm medium skin using four shades, plain fitted grey sleeveless undergarment top and fitted grey undergarment shorts, bare feet. Same identity, head dimensions, torso length, limb lengths, scale and palette in every frame.
Left to right: (1) front three-quarter standing, (2) strict side view facing RIGHT standing, (3) strict side view facing RIGHT walking contact with near leg forward and far leg back, (4) walking passing with near leg supporting under body and far knee bent moving forward, (5) opposite walking contact with far leg forward and near leg back, (6) opposite walking passing with far leg supporting and near knee bent moving forward. Four distinct coherent frames of a walk cycle, with corresponding opposing arm swing and far limbs shaded darker. Standing arms slightly away from torso. Keep all six at the same scale, well separated, complete feet and heads, aligned on ONE ground baseline. Single wide landscape canvas, ample magenta margins and space around each figure for future hair and clothing additions. Flat solid #FF00FF background, no ground line drawn, no shadows, no labels, no text, no props, nothing else. Crisp pixel art matching the reference's cluster language.
```

### Base attempt 2

```text
Use case: stylized-concept. Create ONE pixel-art base body sprite sheet, exactly SIX full-body figures in ONE horizontal row. Attached image is STYLE REFERENCE ONLY: borrow approximately three-head adult proportions, slim legs, crisp square pixel clusters, four-tone shading lit upper left and selective dark outlines. Do not copy any of its five characters, hair, clothing, props or poses.
Subject: ONE identical average adult, slim-to-medium build, bald, neutral face, clear medium-brown eyes, warm medium skin using four shades, plain fitted grey sleeveless undergarment top and fitted grey undergarment shorts, bare feet. Same identity, head dimensions, torso length, limb lengths, scale and palette in every frame.
Left to right: (1) front three-quarter standing, (2) strict side view facing RIGHT standing, (3) strict side view facing RIGHT walking contact with near leg forward and far leg back, (4) walking passing with near leg supporting under body and far knee bent moving forward, (5) opposite walking contact with far leg forward and near leg back, (6) opposite walking passing with far leg supporting and near knee bent moving forward. Four distinct coherent frames of a walk cycle, with corresponding opposing arm swing and far limbs shaded darker. Standing arms slightly away from torso. Keep all six at the same scale, well separated, complete feet and heads, aligned on ONE ground baseline. Single wide landscape canvas, ample magenta margins and space around each figure for future hair and clothing additions. Flat solid #FF00FF background, no ground line drawn, no shadows, no labels, no text, no props, nothing else. Crisp pixel art matching the reference's cluster language.
Critical corrections for this fresh redraw: make the body shorter with a larger head so full height is approximately THREE heads, like the style reference. The final two passing poses MUST have opposite near/far limb ordering: frame 4 has the LIGHTER NEAR leg straight supporting on ground and the DARKER FAR leg raised bent forward; frame 6 has the DARKER FAR leg straight supporting on ground and the LIGHTER NEAR leg raised bent forward. Frame 4 near arm forward, frame 6 near arm back. These are two different halves of a cycle, never duplicate the same passing pose.
```

### Base attempt 3 — kept

```text
Use case: stylized-concept. Create ONE pixel-art base body sprite sheet, exactly SIX full-body figures in ONE horizontal row. Attached image is STYLE REFERENCE ONLY: borrow approximately three-head adult proportions, slim legs, crisp square pixel clusters, four-tone shading lit upper left and selective dark outlines. Do not copy any of its five characters, hair, clothing, props or poses.
Subject: ONE identical average adult, slim-to-medium build, bald, neutral face, clear medium-brown eyes, warm medium skin using four shades, plain fitted grey sleeveless undergarment top and fitted grey undergarment shorts, bare feet. Same identity, head dimensions, torso length, limb lengths, scale and palette in every frame.
Left to right: (1) front three-quarter standing, (2) strict side view facing RIGHT standing, (3) strict side view facing RIGHT walking contact with near leg forward and far leg back, (4) walking passing with near leg supporting under body and far knee bent moving forward, (5) opposite walking contact with far leg forward and near leg back, (6) opposite walking passing with far leg supporting and near knee bent moving forward. Four distinct coherent frames of a walk cycle, with corresponding opposing arm swing and far limbs shaded darker. Standing arms slightly away from torso. Keep all six at the same scale, well separated, complete feet and heads, aligned on ONE ground baseline. Single wide landscape canvas, ample magenta margins and space around each figure for future hair and clothing additions. Flat solid #FF00FF background, no ground line drawn, no shadows, no labels, no text, no props, nothing else. Crisp pixel art matching the reference's cluster language.
Critical corrections for this fresh redraw: make the body shorter with a larger head so full height is approximately THREE heads, like the style reference. The final two passing poses MUST have opposite near/far limb ordering: frame 4 has the LIGHTER NEAR leg straight supporting on ground and the DARKER FAR leg raised bent forward; frame 6 has the DARKER FAR leg straight supporting on ground and the LIGHTER NEAR leg raised bent forward. Frame 4 near arm forward, frame 6 near arm back. These are two different halves of a cycle, never duplicate the same passing pose.
Highest priority: contact frames 3 and 5 must ALSO be visibly opposite. In frame 3 the LIGHT near thigh and shin extend diagonally FORWARD to the right foot, and the DARK far leg extends backward left. In frame 5 the LIGHT near thigh and shin extend diagonally BACKWARD to the left foot, and the DARK far leg extends diagonally forward right. Frame 3 LIGHT near arm swings back-left; frame 5 LIGHT near arm swings forward-right. Do not duplicate contact frames 3 and 5. Frame 4 LIGHT near arm forward-right; frame 6 LIGHT near arm back-left. Use consistent light-near/dark-far shading to make the alternating limbs unambiguous. No smiling expression.
```

### hair-short — attempt 1 — kept

```text
Edit only by adding short stylised hair with clear clumps, in a single neutral mid-brown palette of four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Keep the hairstyle short with distinct chunky sculpted clumps. Add no accessories or facial hair. Hair must not cover the eyes.
```

### hair-long — attempt 1 — kept

```text
Edit only by adding long hair past the shoulders, in a single neutral mid-brown palette of four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Keep the face readable and add flowing chunky hair clumps past the shoulders. Add no accessories or facial hair.
```

### hair-tied — attempt 1 — kept

```text
Edit only by adding hair tied up in a high bun, in a single neutral mid-brown palette of four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Use a clear large stylised bun and sculpted hair clumps, with no accessory or facial hair. Keep the eyes uncovered.
```

### outfit-a — attempt 1 — kept

```text
Edit only by adding a tunic, trousers and boots over the undergarments, using one main cloth colour plus a belt to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Use muted teal as the single main cloth colour for tunic and trousers, a simple brown belt and brown boots. Keep the heads bald. Preserve original bare hands and their exact positions, body pose and leg silhouettes underneath the added garments.
```

### outfit-b — attempt 1

```text
Edit only by adding a long coat with tails, a scarf and boots over the undergarments to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Use a muted deep-blue coat with distinct long split tails, a warm ochre scarf and brown boots. Keep heads bald, the original grey undergarments wherever exposed, and original bare hands and their exact positions. Coat tails follow each existing walk pose without moving limbs.
```

### outfit-b — attempt 2

```text
Edit only by adding a long coat with tails, a scarf and boots over the undergarments to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Use a muted deep-blue coat with distinct long split tails, a warm ochre scarf and brown boots. Keep heads bald, the original grey undergarments wherever exposed, and original bare hands and their exact positions. Coat tails follow each existing walk pose without moving limbs.
Critical preservation instruction: do not repaint or brighten exposed legs. In frame 4, the bent raised FAR thigh and knee must remain the original DARK BROWN skin, not light skin. In frame 3, the backward FAR leg must also retain its original dark brown. In frame 5 the forward FAR leg remains dark brown; in frame 6 the supporting FAR leg remains dark brown and raised NEAR leg remains light. Original exposed skin clusters are immutable. Sleeves, scarf, coat and boots can cover pixels, but can never recolour any still-visible skin. Preserve every unoccluded face/hand/leg pixel exactly.
```

### outfit-b — attempt 3 — kept

```text
Edit only by adding a long coat with tails, a scarf and boots over the undergarments to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. This is an additive sprite-layer experiment: retain the exact canvas dimensions and six figure registrations. Add new pixels only where the requested addition overlays the body or extends into adjacent magenta. Do not regenerate, clean up, restyle, relight, reposition or resize any existing figure. All exposed skin, eyes, eyebrows, ears, facial expressions, hands, limbs, undergarments, silhouettes outside the addition, and background must be copied exactly from the input. Preserve the four distinct walk poses including near/far limb shading. Match the base's crisp pixel clusters, selective dark outline and upper-left four-tone shading. No text, props, ground shadow or other additions.
Addition details: Use a muted deep-blue coat with distinct long split tails, a warm ochre scarf and brown boots. Keep heads bald, the original grey undergarments wherever exposed, and original bare hands and their exact positions. Coat tails follow each existing walk pose without moving limbs.
Critical preservation instruction: do not repaint or brighten exposed legs. In frame 4, the bent raised FAR thigh and knee must remain the original DARK BROWN skin, not light skin. In frame 3, the backward FAR leg must also retain its original dark brown. In frame 5 the forward FAR leg remains dark brown; in frame 6 the supporting FAR leg remains dark brown and raised NEAR leg remains light. Original exposed skin clusters are immutable. Sleeves, scarf, coat and boots can cover pixels, but can never recolour any still-visible skin. Preserve every unoccluded face/hand/leg pixel exactly.
Treat this as painting garment pixels over an otherwise locked existing bitmap. Preserve the original blocky highlight and shadow patches on exposed knees and thighs; no smoothing or new gradients, no new antialiasing and no new skin shading. Preserve the exact hand/finger outlines and interior pixels. Keep clothing slim and follow the original limb contours. Do not reinterpret the anatomy to fit the clothes. The fixed original bitmap is more important than a polished garment illustration.
```


## Outfit A2 redo — 2026-11-28

Used the built-in image editing tool for three attempts. Every call attached only `out/base.png` as the image to EDIT; none used a prior attempt or generated a sheet from scratch. Selected attempt 1, copied unchanged to `out/edit-outfit-a2.png` (1744 × 902). All three raw attempts are retained as `scratch/edit-outfit-a2-attempt-{1,2,3}.png`. Local writes stayed inside this project; the image service also saved its outputs to its automatic generated-image location.

All three attempts visually cover every torso completely with muted madder-red shirt-tunics: no grey undershirt remains visible. All six figures have wrist-length sleeves, waist belts, approximately mid-thigh hems, plain brown trousers and boots. Heads, hand positions and overall body poses appear stable in all three. Attempt 1 was selected for its closest head-region match and good visual pose preservation. Clothing necessarily alters covered silhouettes; no quantitative body-registration claim is made.

Read-only pixel comparison (no image processing or compositing) checked the head band at y=135 through 311. Over original skin-coloured pixels (G > 30 and R > 1.2 × B), mean absolute RGB differences on the 0–255 scale were 6.4071, 6.9897 and 8.1452 for attempts 1, 2 and 3 respectively. For each attempt, comparison over all horizontal/vertical integer offsets from -2 to +2 pixels was best at zero shift. These are limited head-region checks, not proof of exact face geometry or whole-body preservation. Exact pixel matches over the full head band were only 0.021%, 0.018% and 0.017%; strict pixel-for-pixel preservation was NOT achieved. The selected output remains a complete edited sheet on magenta, not an extracted clothing layer. No recolouring, resizing, background replacement or restoration was applied.

### Exact prompts for outfit A2

#### Attempt 1 — kept

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate a new sheet from scratch. Clothing: on ALL SIX figures, add a real long-sleeved shirt-tunic in muted madder red cloth, with a continuous opaque cloth torso FULLY covering the grey undershirt: absolutely no grey visible anywhere on the torso. The tunic must cover shoulders, chest, stomach and hips, extend to MID-THIGH, have full sleeves all the way to both wrists, and be belted at the waist with a plain brown belt. Add plain muted brown trousers covering both legs and simple brown boots on both feet. Same outfit in every frame; no sleeveless vests, no short shirts, no bare upper arms or forearms. Preserve original bare hands exactly. Garments cover existing pixels without changing the underlying anatomy or poses.
Treat the original bitmap as locked: retain its exact canvas dimensions, magenta background, six figure registrations and baseline. Preserve every unoccluded pixel, especially bald heads, face and ear shapes, eyes, eyebrows, neck skin and hands. No movement, resizing, face repainting, relighting, restyling, smoothing or added objects. Follow each existing arm and leg pose exactly, keeping the original near/far limb ordering and shading. Match existing crisp pixel clusters and outlines. Only garment-covered pixels and immediately adjacent silhouette pixels may change.
```

#### Attempt 2

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate a new sheet from scratch. Clothing: on ALL SIX figures, add a real long-sleeved shirt-tunic in muted madder red cloth, with a continuous opaque cloth torso FULLY covering the grey undershirt: absolutely no grey visible anywhere on the torso. The tunic must cover shoulders, chest, stomach and hips, extend to MID-THIGH, have full sleeves all the way to both wrists, and be belted at the waist with a plain brown belt. Add plain muted brown trousers covering both legs and simple brown boots on both feet. Same outfit in every frame; no sleeveless vests, no short shirts, no bare upper arms or forearms. Preserve original bare hands exactly. Garments cover existing pixels without changing the underlying anatomy or poses.
Treat the original bitmap as locked: retain its exact canvas dimensions, magenta background, six figure registrations and baseline. Preserve every unoccluded pixel, especially bald heads, face and ear shapes, eyes, eyebrows, neck skin and hands. No movement, resizing, face repainting, relighting, restyling, smoothing or added objects. Follow each existing arm and leg pose exactly, keeping the original near/far limb ordering and shading. Match existing crisp pixel clusters and outlines. Only garment-covered pixels and immediately adjacent silhouette pixels may change.
Preservation priority: copy the six original head and face regions without redrawing any pixel; keep hands at precisely their original coordinates. Keep trouser-covered far limbs visibly darker than near limbs as in the base, without moving or thickening the anatomy. The shirt-tunic hem must reach the middle of each thigh, following the existing bent-leg poses.
```

#### Attempt 3

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate a new sheet from scratch. Clothing: on ALL SIX figures, add a real long-sleeved shirt-tunic in muted madder red cloth, with a continuous opaque cloth torso FULLY covering the grey undershirt: absolutely no grey visible anywhere on the torso. The tunic must cover shoulders, chest, stomach and hips, extend to MID-THIGH, have full sleeves all the way to both wrists, and be belted at the waist with a plain brown belt. Add plain muted brown trousers covering both legs and simple brown boots on both feet. Same outfit in every frame; no sleeveless vests, no short shirts, no bare upper arms or forearms. Preserve original bare hands exactly. Garments cover existing pixels without changing the underlying anatomy or poses.
Treat the original bitmap as locked: retain its exact canvas dimensions, magenta background, six figure registrations and baseline. Preserve every unoccluded pixel, especially bald heads, face and ear shapes, eyes, eyebrows, neck skin and hands. No movement, resizing, face repainting, relighting, restyling, smoothing or added objects. Follow each existing arm and leg pose exactly, keeping the original near/far limb ordering and shading. Match existing crisp pixel clusters and outlines. Only garment-covered pixels and immediately adjacent silhouette pixels may change.
Critical: This is a single clothing-layer edit on the provided image. Leave the entire original head/face regions and uncovered hands as original bitmap pixels, including original grain, pixel edges, colours and highlights. Do not redraw or approximate these regions. Keep clothing snug enough to preserve the original body placement and limb lengths. Preserve the original background bitmap outside the garment silhouettes.
```


## Outfit B2 redo — 2026-11-28

Used the built-in image editing tool for three attempts. Every call attached only `out/base.png` as the image to EDIT, never another attempt or a newly generated sheet. Selected attempt 1 and copied it unchanged to `out/edit-outfit-b2.png` (1744 × 902). Raw attempts are retained in `scratch/edit-outfit-b2-attempt-{1,2,3}.png`. All local writes stayed inside this folder; the image service also stored its automatic raw outputs in its default generated-image directory.

All three attempts visually cover all six torsos and both legs with a long coat with split tails over a long-sleeved shirt and full-length trousers, plus scarf and boots. No bare torso/leg skin or grey undergarment is visible. Attempt 1 has a dark blue shirt beneath the blue coat, brown trousers and boots, and an ochre scarf. Original heads remain bald, hands remain exposed, and standing/walking poses and placements appear stable. Attempt 1 was selected for the closest head-region pixel match alongside complete clothing coverage and visually stable body placement. Coat tails and clothing necessarily alter the covered silhouettes; whole-body preservation cannot be measured directly through opaque garments.

Read-only comparison checked original skin-coloured pixels (G > 30 and R > 1.2 × B) in the head band y=135 through 284, avoiding scarf overlap. Mean absolute RGB differences on the 0–255 scale were 5.5660, 6.7074 and 6.6896 for attempts 1, 2 and 3. All three matched best at zero offset when checked at every integer horizontal/vertical shift from -2 through +2 pixels. Exact matches over these original head-skin pixels were only 0.0813%, 0.0108% and 0.0282%, respectively. Strict pixel-for-pixel preservation was NOT achieved. These limited head checks support selection but do not prove exact facial geometry or whole-body registration. No image recolouring, resizing, compositing, background restoration or other local image editing was performed; the selected file is the unchanged full edited sheet on magenta.

### Exact prompts for outfit B2

#### Attempt 1 — kept

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate from scratch. On ALL SIX figures add a muted deep-blue long coat with distinct split tails worn OVER a fully opaque long-sleeved shirt and full-length dark brown trousers, plus a warm ochre scarf and brown boots. The shirt completely covers shoulders, chest, stomach and waist beneath the coat, including every opening in its front. Full sleeves reach both wrists. Trousers completely cover BOTH legs from hips through thighs, knees and ankles, including every raised/bent and far leg; boots cover both feet and meet the trousers with no gaps. Absolutely no bare skin or grey undergarment may show anywhere on the torso or legs. Preserve original bare hands and bald heads exactly. Same layered outfit on all six figures.
Treat the original bitmap as locked. Retain its exact canvas dimensions, figure registrations, head and face pixels, hand positions, body proportions, limb lengths, poses, near/far limb ordering, baseline and background. Add garment pixels only where they cover the figure or extend into immediately adjacent magenta. Coat tails follow the original walk poses without moving limbs. Match the original crisp pixel clusters, selective dark outlines and upper-left shading. Do not redraw, move, resize, relight, smooth or restyle any existing figure. Preserve every unoccluded pixel, especially the faces, heads, eyes, ears and hands. No other additions, text, props or ground shadows.
```

#### Attempt 2

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate from scratch. On ALL SIX figures add a muted deep-blue long coat with distinct split tails worn OVER a fully opaque long-sleeved shirt and full-length dark brown trousers, plus a warm ochre scarf and brown boots. The shirt completely covers shoulders, chest, stomach and waist beneath the coat, including every opening in its front. Full sleeves reach both wrists. Trousers completely cover BOTH legs from hips through thighs, knees and ankles, including every raised/bent and far leg; boots cover both feet and meet the trousers with no gaps. Absolutely no bare skin or grey undergarment may show anywhere on the torso or legs. Preserve original bare hands and bald heads exactly. Same layered outfit on all six figures.
Treat the original bitmap as locked. Retain its exact canvas dimensions, figure registrations, head and face pixels, hand positions, body proportions, limb lengths, poses, near/far limb ordering, baseline and background. Add garment pixels only where they cover the figure or extend into immediately adjacent magenta. Coat tails follow the original walk poses without moving limbs. Match the original crisp pixel clusters, selective dark outlines and upper-left shading. Do not redraw, move, resize, relight, smooth or restyle any existing figure. Preserve every unoccluded pixel, especially the faces, heads, eyes, ears and hands. No other additions, text, props or ground shadows.
Preservation priority: copy all six head and face regions directly without any repainting or approximation. Preserve every original bare hand at its precise coordinates. Keep clothing fitted to the existing bodies and legs without shifting silhouettes underneath, and retain darker far limbs through garment shading. A separate opaque shirt must fill every coat-front opening.
```

#### Attempt 3

```text
Edit only by adding this clothing to all six figures. Keep every body, face, head, pose, position, size, skin colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. The attached out/base.png is the sole image to EDIT, not a style reference. Edit this existing bitmap; do not generate from scratch. On ALL SIX figures add a muted deep-blue long coat with distinct split tails worn OVER a fully opaque long-sleeved shirt and full-length dark brown trousers, plus a warm ochre scarf and brown boots. The shirt completely covers shoulders, chest, stomach and waist beneath the coat, including every opening in its front. Full sleeves reach both wrists. Trousers completely cover BOTH legs from hips through thighs, knees and ankles, including every raised/bent and far leg; boots cover both feet and meet the trousers with no gaps. Absolutely no bare skin or grey undergarment may show anywhere on the torso or legs. Preserve original bare hands and bald heads exactly. Same layered outfit on all six figures.
Treat the original bitmap as locked. Retain its exact canvas dimensions, figure registrations, head and face pixels, hand positions, body proportions, limb lengths, poses, near/far limb ordering, baseline and background. Add garment pixels only where they cover the figure or extend into immediately adjacent magenta. Coat tails follow the original walk poses without moving limbs. Match the original crisp pixel clusters, selective dark outlines and upper-left shading. Do not redraw, move, resize, relight, smooth or restyle any existing figure. Preserve every unoccluded pixel, especially the faces, heads, eyes, ears and hands. No other additions, text, props or ground shadows.
Preservation priority: copy all six head and face regions directly without any repainting or approximation. Preserve every original bare hand at its precise coordinates. Keep clothing fitted to the existing bodies and legs without shifting silhouettes underneath, and retain darker far limbs through garment shading. A separate opaque shirt must fill every coat-front opening.
Critical: this is one clothing layer painted over a fixed bitmap, not a reinterpretation. Keep the original head boundaries, facial features, hand outlines and original body registration exactly. Preserve all original grain and pixel edges in uncovered regions. The shirt visible between coat lapels must be clearly opaque cloth, and every trouser leg must extend continuously into its boot.
```


