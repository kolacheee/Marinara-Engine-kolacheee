# Round 27 layered sprite proof of concept

## Method and files

Used the built-in image generation/editing tool, one output sheet per call: 3 base attempts and 11 edit attempts (14 calls total). Each base attempt used only `style-ref/r26-style.png` as its style reference. Every layer attempt attached only `out/base.png` as the image to edit, always starting from that same base; no edit was chained from another layer.

Final files:

- `base.png`: base attempt 3.
- `edit-hair-short.png`: short hair attempt 1.
- `edit-hair-long.png`: long hair attempt 3.
- `edit-hair-tied.png`: tied hair attempt 3.
- `edit-outfit-a.png`: outfit A attempt 2.
- `edit-outfit-b.png`: outfit B attempt 2.

All final images are full composite sheets on magenta, not extracted transparent layers. Rejected attempts are preserved under `attempts/`; the kept attempts are at the final paths above. Files were copied directly from tool output without image processing. The tool automatically stages its outputs in its managed generated-images directory; all project deliverables and working copies were saved inside this folder.

No keying, resizing, image diffing, recolouring, palette reduction, compositing, or raster repair was performed. Inspection was visual only. Pixel identity, exact colour counts and exact #FF00FF purity have not been measured or certified.

## Attempt selection and honest observations

### Base

1. Rejected: broadly consistent identity and scale, but the two contact poses repeated the same near-leg-forward arrangement. The rendering was too fine and the body too tall relative to its head.
2. Rejected: coarser pixel clusters and opposite contact legs improved the sheet, but the two passing frames repeated the same support-leg arrangement.
3. Kept: best four-phase leg sequence. Frames 3 and 5 switch the near/far contact legs, and frames 4 and 6 switch the supporting leg. Six figures share a baseline, similar scale, warm skin and grey undergarments. They read as one adult woman.

Remaining base limitations: crown-to-sole proportions look closer to four heads than the requested approximately three. The frame-2 standing arm is close to the torso. Arm swing is not correctly alternating throughout the walk cycle, particularly in the first contact pose. There are small view-dependent facial and body variations; the neutral expression is slightly smiling. The side views are stylised rather than strict orthographic profiles. The base is the best of three permitted attempts, not a claim of perfect compliance.

### Short hair

1. Kept: all six receive a consistent short, chunky brown hairstyle. At inspection scale the faces, body silhouettes, poses, foot positions and underwear appear closely aligned with the base. No obvious displacement warranted another attempt. Hair highlights are somewhat warmer and finer than the requested neutral four-shade treatment. Exact pixel preservation is unverified.

### Long hair

1. Rejected: consistent long hairstyle, but visible smoothing/redrawing of skin clusters and outlines, especially bare legs and hands.
2. Rejected in favour of attempt 3: coarser hair and better alignment, but some body shading still looked simplified.
3. Kept: strongest coarse-cluster match and closest apparent preservation of exposed body details among these attempts. Hair extends well below the shoulders. Some minor skin/outline and facial-detail drift remains possible or visible on close visual inspection; this is not a guaranteed fixed-base overlay. Hair is warmer brown than ideal and not verified to use exactly four shades.

### Tied hair

1. Rejected: bun added consistently, but walking heads and arms visibly drifted left and some details were redrawn.
2. Rejected: position drift persisted, including the side-standing body and walking faces/hands.
3. Kept: substantially closer body and hand placement than the first two attempts, with compact high buns. Some facial contours and local skin details still differ subtly. This was the least-changing result by visual judgment, not a numerical comparison.

### Outfit A

1. Rejected in favour of attempt 2: correct teal tunic, belt, trousers and boots, but finer rendering and small apparent hand/face-detail changes prompted a retry.
2. Kept: coarser clothing clusters fit the base better; original head placement and the six underlying poses remain close. The long sleeves and approximately mid-thigh tunic fully cover the grey top in every figure, with no grey visible on the torso. Trousers use the same main muted teal cloth colour, with a brown belt and boots. Hands are not demonstrably pixel-identical. Clothing necessarily occludes much of the original body, so its hidden pixels cannot be assessed from this composite.

### Outfit B

1. Rejected: coat tails, scarf and boots were present, but fine linework and exposed skin/hand changes were visible.
2. Kept: coarser rendering is closer to the base, with stable overall head placement and the same leg poses. Plum coat tails, light scarf and boots appear on all six; grey undergarments remain visible through the open coat. Some exposed knee/leg shading and hand contours still appear altered. The edit has not established exact raster preservation.

## Result

The experiment produced the requested base plus five independent edit sheets. It supports consistent designs and broadly stable placement, but does not establish dependable pixel-for-pixel additive layers. Visible drift occurred despite explicit preservation instructions, and the base still misses some proportion and animation details after the three-attempt limit. The files are left untouched for the separately planned extraction and measurement stage.

## Exact prompts

Each prompt below was sent as written. All calls used an opaque background (`transparent_background: false`).

### Base attempt 1

```text
Use case: stylized-concept. Create ONE pixel-art base sprite sheet.
Input image is STYLE REFERENCE ONLY: use its crisp pixel clusters, selective dark outlines, upper-left light with four-tone shading, approximately three-head-tall proportions and slim legs. Do NOT copy any of its five characters, clothes, hair, props, or poses.
Draw ONE identical adult woman SIX times in one horizontal row. Slim feminine build, narrow shoulders, slight hips, bald head, neutral face with clearly defined medium-brown eyes, single warm medium skin tone in four shades. Plain fitted grey undergarment top and briefs. Same identity and body proportions across all six.
Exactly six full-body figures, left to right: 1 front three-quarter standing, arms slightly away from torso; 2 true side view facing RIGHT standing, arms slightly away; 3 true right-facing side view WALK CONTACT with near leg forward and far leg back, opposite arm swing; 4 right-facing WALK PASSING with near leg planted straight under body and far knee bent passing forward; 5 right-facing WALK OPPOSITE CONTACT with far leg forward and near leg back, reverse arm swing; 6 right-facing WALK OPPOSITE PASSING with far leg planted and near knee bent passing forward. The last four must read as four distinct frames of one walk cycle, not four standing poses.
All six same scale, same head size and body height, one shared ground baseline, evenly spaced and well separated, generous magenta gaps, entire bodies and feet inside canvas. Wide landscape sheet. Flat solid #FF00FF background only. No floor lines, shadows on ground, text, labels, grid, borders, props, jewellery, hair, additional figures, or clothing. Crisp pixel art, no smooth illustration, blur, gradients or antialiasing.
```

### Base attempt 2

```text
Use case: stylized-concept. Create ONE pixel-art base sprite sheet.
Input image is STYLE REFERENCE ONLY: use its crisp pixel clusters, selective dark outlines, upper-left light with four-tone shading, approximately three-head-tall proportions and slim legs. Do NOT copy any of its five characters, clothes, hair, props, or poses.
Draw ONE identical adult woman SIX times in one horizontal row. Slim feminine build, narrow shoulders, slight hips, bald head, neutral face with clearly defined medium-brown eyes, single warm medium skin tone in four shades. Plain fitted grey undergarment top and briefs. Same identity and body proportions across all six.
Exactly six full-body figures, left to right: 1 front three-quarter standing, arms slightly away from torso; 2 true side view facing RIGHT standing, arms slightly away; 3 true right-facing side view WALK CONTACT with near leg forward and far leg back, opposite arm swing; 4 right-facing WALK PASSING with near leg planted straight under body and far knee bent passing forward; 5 right-facing WALK OPPOSITE CONTACT with far leg forward and near leg back, reverse arm swing; 6 right-facing WALK OPPOSITE PASSING with far leg planted and near knee bent passing forward. The last four must read as four distinct frames of one walk cycle, not four standing poses.
All six same scale, same head size and body height, one shared ground baseline, evenly spaced and well separated, generous magenta gaps, entire bodies and feet inside canvas. Wide landscape sheet. Flat solid #FF00FF background only. No floor lines, shadows on ground, text, labels, grid, borders, props, jewellery, hair, additional figures, or clothing. Crisp pixel art, no smooth illustration, blur, gradients or antialiasing.
Corrective instructions for this new drawing: make the bald figure about THREE HEADS TALL from crown to soles (head about one third of total height), matching the reference's compact proportions. Crucial: frames 3 and 5 MUST NOT repeat the same near-leg-forward silhouette. Frame 3 has the near light-toned leg extended FORWARD/right, far darker leg BACK/left. Frame 5 has the near light-toned leg extended BACK/left, far darker leg FORWARD/right. The near arm also reverses direction. Frame 4 near leg supports, far knee passes in FRONT/right of supporting leg. Frame 6 far leg supports, near knee passes in FRONT/right of supporting leg. Four visibly different walking frames.
```

### Base attempt 3 — kept

```text
Use case: stylized-concept. Create ONE pixel-art base sprite sheet.
Input image is STYLE REFERENCE ONLY: use its crisp pixel clusters, selective dark outlines, upper-left light with four-tone shading, approximately three-head-tall proportions and slim legs. Do NOT copy any of its five characters, clothes, hair, props, or poses.
Draw ONE identical adult woman SIX times in one horizontal row. Slim feminine build, narrow shoulders, slight hips, bald head, neutral face with clearly defined medium-brown eyes, single warm medium skin tone in four shades. Plain fitted grey undergarment top and briefs. Same identity and body proportions across all six.
Exactly six full-body figures, left to right: 1 front three-quarter standing, arms slightly away from torso; 2 true side view facing RIGHT standing, arms slightly away; 3 true right-facing side view WALK CONTACT with near leg forward and far leg back, opposite arm swing; 4 right-facing WALK PASSING with near leg planted straight under body and far knee bent passing forward; 5 right-facing WALK OPPOSITE CONTACT with far leg forward and near leg back, reverse arm swing; 6 right-facing WALK OPPOSITE PASSING with far leg planted and near knee bent passing forward. The last four must read as four distinct frames of one walk cycle, not four standing poses.
All six same scale, same head size and body height, one shared ground baseline, evenly spaced and well separated, generous magenta gaps, entire bodies and feet inside canvas. Wide landscape sheet. Flat solid #FF00FF background only. No floor lines, shadows on ground, text, labels, grid, borders, props, jewellery, hair, additional figures, or clothing. Crisp pixel art, no smooth illustration, blur, gradients or antialiasing.
Corrective instructions for this new drawing: make the bald figure about THREE HEADS TALL from crown to soles (head about one third of total height), matching the reference's compact proportions. Crucial: frames 3 and 5 MUST NOT repeat the same near-leg-forward silhouette. Frame 3 has the near light-toned leg extended FORWARD/right, far darker leg BACK/left. Frame 5 has the near light-toned leg extended BACK/left, far darker leg FORWARD/right. The near arm also reverses direction. Frame 4 near leg supports, far knee passes in FRONT/right of supporting leg. Frame 6 far leg supports, near knee passes in FRONT/right of supporting leg. Four visibly different walking frames.
Highest priority: FOUR DISTINCT WALK PHASES, including both passing phases. Frame 4 LIGHT near leg is the vertical straight support leg; DARK far leg is bent forward in the air. Frame 6 DARK far leg is the vertical straight support leg; LIGHT near leg is bent forward in the air with its knee ahead/right and its foot above the ground. Frame 6 near arm points backward/left, unlike frame 4. Never repeat frame 4 in frame 6. Use a compact large head and short torso; head crown-to-chin one third of crown-to-sole height. Preserve adult slim feminine anatomy within stylized three-head proportions.
```

### Short hair attempt 1 — kept

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding short stylised hair with clear clumps, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Keep hair short, with a compact chunky silhouette and upper-left highlights.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
```

### Long hair attempt 1

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding long hair past the shoulders, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Long chunky locks extend past the shoulders. Keep faces, eyes, hands, bare legs and all visible body pixels untouched.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
```

### Long hair attempt 2

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding long hair past the shoulders, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Long chunky locks extend past the shoulders. Keep faces, eyes, hands, bare legs and all visible body pixels untouched.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
Correction: do not smooth or redraw the source skin clusters, leg contours, eye shapes or outlines. Copy source pixels outside the added hair without interpretation. In particular preserve the blocky knee and shin highlights and the exact hand outlines. Use the same coarse square pixel clusters for the hair; no finer rendering.
```

### Long hair attempt 3 — kept

```text
Use case: identity-preserve. Edit the attached base.png in place.
Edit only by adding long hair past the shoulders in neutral mid-brown with four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Strict local edit to add hair ONLY. Preserve every original square skin highlight and shadow cluster. Do not repaint or smooth the original legs, arms, torso, undergarments, hands or face. Hair in chunky clumps, four-tone upper-left shading, crisp square pixel art with selective dark outline. Keep hair mainly behind shoulders, with all six faces fully visible. Retain the exact original canvas, scale, layout and magenta background. No other additions.
```

### Tied hair attempt 1

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding hair tied up in a high bun, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use a clear stylised bun and chunky sculpted hair masses; do not add hair accessories.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
```

### Tied hair attempt 2

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding hair tied up in a high bun, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use a clear stylised bun and chunky sculpted hair masses; do not add hair accessories.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
Correction: keep every walking figure at its EXACT original x/y position. Do not shift the faces, hands, arms or knees even one pixel. Treat the original entire body and facial raster as locked. Only paint brown hair onto and above the scalp. Preserve every exposed skin highlight cluster, nose contour and mouth pixel. The bun may extend upward into magenta; do not shrink or reposition the figure to accommodate it.
```

### Tied hair attempt 3 — kept

```text
Use case: identity-preserve. Edit the attached base.png in place.
Edit only by adding mid-brown hair tied up in a compact high bun to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Strict local edit of scalp region only. Treat the rest of this exact bitmap as frozen. Do not move eyes, nose, mouth, jaw, neck, torso, arms, hands, thighs, knees, shins, or feet. Do not regenerate the scene. Paint four-tone mid-brown chunky pixel-art hair over each bald scalp, with a small high bun just above it; match upper-left light and existing coarse pixel grid. Preserve the source canvas dimensions, six original placements, magenta background and all original skin and underwear pixels outside scalp coverage. No hair accessories, text or other additions.
```

### Outfit A attempt 1

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding a long-sleeved belted shirt-tunic with a mid-thigh hem, trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use one main muted teal cloth colour, a brown belt and dark brown boots. The tunic MUST FULLY cover the grey undergarment top: no grey visible anywhere on the torso or neckline. Cover the midriff too. Sleeves follow the existing arms and end at the original wrists, preserving hands. Trousers follow the exact existing leg poses and boots follow the exact existing feet. No hair.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
```

### Outfit A attempt 2 — kept

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding a long-sleeved belted shirt-tunic with a mid-thigh hem, trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use one main muted teal cloth colour, a brown belt and dark brown boots. The tunic MUST FULLY cover the grey undergarment top: no grey visible anywhere on the torso or neckline. Cover the midriff too. Sleeves follow the existing arms and end at the original wrists, preserving hands. Trousers follow the exact existing leg poses and boots follow the exact existing feet. No hair.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
Correction: leave all heads, faces and hands as exact copies of the source pixels, including original mouth and finger clusters. Do not retouch these areas. Use the same coarse square pixel clusters as the source for the clothing too. Do not alter the underlying pose or silhouette except the necessary added thickness of clothing.
```

### Outfit B attempt 1

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding a long coat with tails, a scarf and boots over the undergarments to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use a muted plum long coat with distinct split tails and a muted warm light scarf, dark brown boots. Keep grey undergarments visible only where an open coat naturally exposes them. Preserve uncovered legs, original knee positions, hands and feet placement. No trousers and no hair.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
```

### Outfit B attempt 2 — kept

```text
Use case: identity-preserve. Input image: out/base.png is the sole EDIT TARGET, not a style reference. Return the entire same six-figure sheet with the same canvas and framing.
Edit only by adding a long coat with tails, a scarf and boots over the undergarments to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use a muted plum long coat with distinct split tails and a muted warm light scarf, dark brown boots. Keep grey undergarments visible only where an open coat naturally exposes them. Preserve uncovered legs, original knee positions, hands and feet placement. No trousers and no hair.
This is an additive sprite-layer experiment: preserve the source raster and draw the requested addition over it. Do not regenerate, redraw, retouch, shift or resize any figure or face. Only pixels directly covered by the new addition may change. All six figures receive the same design adapted to their existing view and pose. Match existing crisp pixel clusters, selective dark outlines, four-tone upper-left shading. Keep the original flat #FF00FF background, exact spacing and common ground baseline. No other clothing, accessories, props, text, shadows, grid or marks.
Correction: uncovered skin must remain the original coarse pixel raster, including the exact highlight clusters at knees and thighs and all original finger shapes. Do not soften, smooth or redraw bare legs or hands. Keep bald heads and faces entirely untouched. Draw the coat, scarf and boots as coarse pixel clusters matching the base grid, not fine detailed illustration.
```


