# Round 27 layered-sprite proof of concept

## Deliverables and method

Six selected, unprocessed image-tool PNG outputs:

- `base.png`
- `edit-hair-short.png`
- `edit-hair-long.png`
- `edit-hair-tied.png`
- `edit-outfit-a.png`
- `edit-outfit-b.png`

All six selected files have PNG header dimensions of **2172 × 724**. These are full edited sheets on magenta, not extracted transparent layers.

Used the built-in image tool. Each base attempt was one call producing one six-figure sheet, with only `style-ref/r26-style.png` attached as a style reference. Each of the eight edit calls attached **only the selected `out/base.png`** as its edit target. No edit was generated from scratch or from another edit. Every call requested an opaque background (`transparent_background: false`).

There were 11 image calls in total: 3 base attempts, 1 short-hair edit, 1 long-hair edit, 3 tied-hair edits, 2 outfit-A edits and 1 outfit-B edit. Three attempts was treated as the total cap per asset.

The tool saved its originals to its automatic output location; selected outputs and rejected attempts were copied unchanged into this folder. All task-authored files are inside this folder. No keying, resizing, image diffing, recolouring, compositing, palette reduction or other image processing was performed. Verification consisted of visual inspection and reading PNG header dimensions.

## Attempt selection

| Asset | Kept | Reason and visual observations |
| --- | --- | --- |
| Base | Attempt 3 | Best combination of chunky reference-like proportions, consistent identity/scale, aligned grounded feet and four distinguishable walk phases. Attempt 1 was much too tall and finely rendered. Attempt 2 improved proportions but its passing poses were effectively duplicates. Attempt 3 alternates contact legs and provides different low passing poses. |
| Short hair | Attempt 1 | Clear short clumps across all six figures. Exposed faces, clothes, limbs and placement look closely aligned with the base; no obvious gross movement or resizing observed. |
| Long hair | Attempt 1 | Consistent long clumped silhouette extending below the shoulders. Face landmarks and visible limbs appear close to the base. Hair necessarily occludes some arms, shoulders and clothes. No obvious gross repositioning observed. |
| Tied hair | Attempt 2 of 3 | Least objectionable overall drift by visual judgement. Attempt 1 visibly compressed/shifted the side-view facial profiles and changed some upper-body outlines. Attempt 2 retains the body arrangement better, but facial profiles still shift slightly. Attempt 3 visibly redraws eyes and facial contours, especially toward the right end of the row. The selected version is **not a successful pixel-locked edit**. |
| Outfit A | Attempt 2 of 2 | Attempt 1 changed several hands into round fists and used finer clothing shading. Attempt 2 preserves the original finger silhouettes and body arrangement more closely, with a blockier finish. Teal long sleeves and tunic cover the grey top and shorts, with trousers and boots covering the legs/feet. |
| Outfit B | Attempt 1 | Coat tails, scarf, cream shirt/cuffs, trousers and boots are present in all six poses. No obvious exposed grey undergarment or bare torso/legs. Bald heads and face placement appear stable; clothing obscures much of the body, so hidden anatomy cannot be assessed visually. |

Rejected attempts are retained under `attempts/`:
`base-1.png`, `base-2.png`, `edit-hair-tied-1.png`, `edit-hair-tied-2.png`, `edit-hair-tied-3.png`, `edit-outfit-a-1.png`.
The retained tied-hair attempt 2 is also copied to the final filename.

## Honest limitations

- This demonstrates visually consistent edits, not proven interchangeable pixel-perfect layers. The tied-hair sheet visibly fails the strict fixed-face requirement despite all three attempts.
- Short hair, long hair and both outfits look substantially better registered at inspection scale, but **pixel-for-pixel preservation has not been verified**. Small edge, shading, hand or face changes may remain. No numerical comparison or changed-pixel mask was made.
- The base is compact and close to the requested large-head proportions. Its side views are stylized profiles, and the gait is a static four-pose approximation; it was not assembled or played as an animation.
- The selected base reads as the same character in all six positions. Shorts coverage and body shading vary slightly with pose. Palette shade counts, exact brown neutrality and exact background colour uniformity were requested but not measured. Hair appears warm brown rather than strictly neutral.
- The new garment shading is somewhat finer than the coarsest base clusters in places. Boots add volume around the original bare feet; coat tails and long hair expand the silhouette as expected.
- No local corrections were made to hide any of these limitations. Exact prompts follow, including the retry instructions.

## Exact prompts

### Base — attempt 1

```text
Use case: stylized-concept. Create ONE pixel-art base-body sprite sheet.
Input image is STYLE REFERENCE ONLY: style-ref/r26-style.png. Do not copy any of its five characters. Follow its approximately three-head-tall proportions, slim legs, four-tone upper-left lighting, clean pixel clusters, selective dark outline and crisp pixel-art finish. This new base is bald, with room for big stylized hair to be added later.
Draw ONE identical adult woman SIX times in ONE horizontal row. Slim feminine build, narrower shoulders, slight hips, same warm medium skin tone with four shades, clear medium-brown eyes, neutral face. Plain fitted grey sleeveless vest covering the ENTIRE torso (no bare midriff, no bra top), plain fitted grey shorts reaching mid-thigh (not briefs), bare feet, bald head. The six figures must be exactly the same person, size and scale, consistently aligned on one ground line, well separated.
Left to right: (1) front three-quarter standing; (2) strict side view facing right standing; (3) strict side facing right walk contact, near leg forward and far leg back; (4) strict side facing right walk passing, near leg planted under body, far foot passing very low above ground; (5) strict side facing right opposite contact, far leg forward and near leg back; (6) strict side facing right opposite passing, far leg planted and near foot passing very low above ground. Clearly readable four-frame relaxed town walk in figures 3-6, reciprocal gentle arm swings, no high knee lifts. Standing arms slightly away from torso. Same head height/size, face, torso length and limb lengths in every figure; ground line means alignment only, do not draw a line.
Wide landscape sheet, all six full bodies and feet visible with ample separation and margin. Flat solid #FF00FF background everywhere outside the figures. Nothing else: no labels, text, accessories, hair, props, scenery, cast shadows or grid.
```

### Base — attempt 2

```text
Use case: stylized-concept. Create ONE pixel-art base-body sprite sheet.
Input image is STYLE REFERENCE ONLY: style-ref/r26-style.png. Do not copy any of its five characters. Follow its approximately three-head-tall proportions, slim legs, four-tone upper-left lighting, clean pixel clusters, selective dark outline and crisp pixel-art finish. This new base is bald, with room for big stylized hair to be added later.
Draw ONE identical adult woman SIX times in ONE horizontal row. Slim feminine build, narrower shoulders, slight hips, same warm medium skin tone with four shades, clear medium-brown eyes, neutral face. Plain fitted grey sleeveless vest covering the ENTIRE torso (no bare midriff, no bra top), plain fitted grey shorts reaching mid-thigh (not briefs), bare feet, bald head. The six figures must be exactly the same person, size and scale, consistently aligned on one ground line, well separated.
Left to right: (1) front three-quarter standing; (2) strict side view facing right standing; (3) strict side facing right walk contact, near leg forward and far leg back; (4) strict side facing right walk passing, near leg planted under body, far foot passing very low above ground; (5) strict side facing right opposite contact, far leg forward and near leg back; (6) strict side facing right opposite passing, far leg planted and near foot passing very low above ground. Clearly readable four-frame relaxed town walk in figures 3-6, reciprocal gentle arm swings, no high knee lifts. Standing arms slightly away from torso. Same head height/size, face, torso length and limb lengths in every figure; ground line means alignment only, do not draw a line.
Wide landscape sheet, all six full bodies and feet visible with ample separation and margin. Flat solid #FF00FF background everywhere outside the figures. Nothing else: no labels, text, accessories, hair, props, scenery, cast shadows or grid.
Correction for this new draw: use a MUCH larger head and much shorter compact torso and legs, three heads total from crown to soles (head one third of full figure height). The reference has chunky visible low-resolution pixel clusters, not fine detailed raster drawing. Preserve its coarse pixel scale and angular cluster edges, four shades per material, no smoothing or fine stippled texture. Avoid realistic five-head-tall anatomical proportions. In walk frames 3 and 5 the visible near leg must alternate: near leg points FORWARD in 3, BACKWARD in 5, with arm swing reversed. The two passing poses have gently flexed knees with toes barely above the common ground line, not a lifted rear calf.
```

### Base — attempt 3 (kept)

```text
Use case: stylized-concept. Create ONE pixel-art base-body sprite sheet.
Input image is STYLE REFERENCE ONLY: style-ref/r26-style.png. Do not copy any of its five characters. Follow its approximately three-head-tall proportions, slim legs, four-tone upper-left lighting, clean pixel clusters, selective dark outline and crisp pixel-art finish. This new base is bald, with room for big stylized hair to be added later.
Draw ONE identical adult woman SIX times in ONE horizontal row. Slim feminine build, narrower shoulders, slight hips, same warm medium skin tone with four shades, clear medium-brown eyes, neutral face. Plain fitted grey sleeveless vest covering the ENTIRE torso (no bare midriff, no bra top), plain fitted grey shorts reaching mid-thigh (not briefs), bare feet, bald head. The six figures must be exactly the same person, size and scale, consistently aligned on one ground line, well separated.
Left to right: (1) front three-quarter standing; (2) strict side view facing right standing; (3) strict side facing right walk contact, near leg forward and far leg back; (4) strict side facing right walk passing, near leg planted under body, far foot passing very low above ground; (5) strict side facing right opposite contact, far leg forward and near leg back; (6) strict side facing right opposite passing, far leg planted and near foot passing very low above ground. Clearly readable four-frame relaxed town walk in figures 3-6, reciprocal gentle arm swings, no high knee lifts. Standing arms slightly away from torso. Same head height/size, face, torso length and limb lengths in every figure; ground line means alignment only, do not draw a line.
Wide landscape sheet, all six full bodies and feet visible with ample separation and margin. Flat solid #FF00FF background everywhere outside the figures. Nothing else: no labels, text, accessories, hair, props, scenery, cast shadows or grid.
Correction for this new draw: use a MUCH larger head and much shorter compact torso and legs, three heads total from crown to soles (head one third of full figure height). The reference has chunky visible low-resolution pixel clusters, not fine detailed raster drawing. Preserve its coarse pixel scale and angular cluster edges, four shades per material, no smoothing or fine stippled texture. Avoid realistic five-head-tall anatomical proportions. In walk frames 3 and 5 the visible near leg must alternate: near leg points FORWARD in 3, BACKWARD in 5, with arm swing reversed. The two passing poses have gently flexed knees with toes barely above the common ground line, not a lifted rear calf.
Final emphasis: figures 4 and 6 MUST BE DIFFERENT OPPOSITE passing phases, not duplicated poses. At frame 4, the foreground near arm hangs almost vertically by the hip and the near leg is planted straight beneath the body; the darker far knee/foot passes just in FRONT of the planted shin, toe 1 coarse pixel above ground. At frame 6, the darker far leg is planted beneath body; the foreground near knee/foot passes just in FRONT of that shin, toe 1 coarse pixel above ground, foreground arm gently behind vertical. Figure 3 foreground thigh angles forward toward screen-right, figure 5 foreground thigh angles backward toward screen-left. Never copy the same passing silhouette twice. All figures same head size and crown height, same grounded sole height. Keep chunky, compact approximately 3-head proportions. All side poses have only one visible eye, no peek of the other eye.
```

### Short hair — attempt 1 (kept)

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding short stylised hair with clear clumps, single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Add a short chunky pixie-like hairstyle to each bald head, matched to each viewing angle. The hair is the only new material. Keep the forehead, eyebrows, eyes, ears, nose, mouth, face outline, skin and entire body untouched wherever not covered by added hair.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
```

### Long hair — attempt 1 (kept)

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding long hair past the shoulders in the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Add chunky long hair extending past the shoulders on all six figures, consistent hairstyle and length for all views. Let hair fall behind the shoulders with a clear clumped silhouette. All exposed face and body pixels remain untouched, and all grey clothes stay unchanged wherever not occluded by hair.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
```

### Tied hair — attempt 1

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding hair tied up in a bun in the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Add a consistent chunky swept-back hairstyle with a high bun to all six heads. Preserve all exposed facial and body pixels, expression, grey clothes and limb pixels. Do not add any ornaments.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
```

### Tied hair — attempt 2 (kept)

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding hair tied up in a bun in the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Add a consistent chunky swept-back hairstyle with a high bun to all six heads. Preserve all exposed facial and body pixels, expression, grey clothes and limb pixels. Do not add any ornaments.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
Critical correction: do not make room for the bun by shrinking, shifting or reshaping any head or face. The bald skull must remain as the unchanged supporting silhouette beneath the added hair. Keep nose tips, eyes, ears, eyebrows, mouth, jaw, neck and shoulder in their EXACT source coordinates. Build the bun into the existing magenta above/back of each head. Only overlay hair; do not reconstruct the faces or upper bodies.
```

### Tied hair — attempt 3

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding hair tied up in a bun in the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Add a consistent chunky swept-back hairstyle with a high bun to all six heads. Preserve all exposed facial and body pixels, expression, grey clothes and limb pixels. Do not add any ornaments.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
Critical correction: do not make room for the bun by shrinking, shifting or reshaping any head or face. The bald skull must remain as the unchanged supporting silhouette beneath the added hair. Keep nose tips, eyes, ears, eyebrows, mouth, jaw, neck and shoulder in their EXACT source coordinates. Build the bun into the existing magenta above/back of each head. Only overlay hair; do not reconstruct the faces or upper bodies.
Use a smaller bun if necessary to fit available space. Keep absolutely all skin-colored pixels on the face, all existing facial dark outlines and all body/clothing pixels copied from the source. Do not erase or replace the existing facial contour or change its expression. Overlay a thin swept-back hair cap on the skull and a compact bun above the back of the skull. There is no need to move or scale any existing feature to accommodate hair. This is a registered layer proof-of-concept, so matching source pixel locations takes priority over beautifying the result.
```

### Outfit A — attempt 1

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding a belted long-sleeved shirt-tunic with a mid-thigh hem, full-length trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The tunic fully covers the grey sleeveless vest: absolutely NO grey undergarment or bare skin visible on the torso. Use muted desaturated teal as the one main cloth colour, brown belt and brown boots, full-length darker muted teal trousers. Sleeves reach wrists. Tunic hem reaches mid-thigh and covers the shorts. Preserve bald heads, faces, hands and exact pose of every limb. No hair, scarf, accessories or weapons.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
```

### Outfit A — attempt 2 (kept)

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding a belted long-sleeved shirt-tunic with a mid-thigh hem, full-length trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The tunic fully covers the grey sleeveless vest: absolutely NO grey undergarment or bare skin visible on the torso. Use muted desaturated teal as the one main cloth colour, brown belt and brown boots, full-length darker muted teal trousers. Sleeves reach wrists. Tunic hem reaches mid-thigh and covers the shorts. Preserve bald heads, faces, hands and exact pose of every limb. No hair, scarf, accessories or weapons.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
Critical: keep ALL exposed hands exactly unchanged. Do not turn the existing hands into round fists, shorten fingers, move wrists or change skin pixels. Sleeves must stop before the original hands. Preserve the original blocky pixel scale in clothing; no fine-resolution painted folds. All head and face pixels must be exact source copies. Overlay clothes around the existing anatomy without replacing it.
```

### Outfit B — attempt 1 (kept)

```text
Use case: identity-preserve. IMAGE EDIT of the attached out/base.png, not a newly generated sheet. Edit only by adding a long coat with tails OVER a long-sleeved shirt and full-length trousers, plus a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use a muted olive long coat with clearly visible tails over a fully covering long-sleeved cream shirt, dark full-length trousers, a muted rust scarf and brown boots. No bare skin or grey undergarments may show anywhere on torso or legs. Sleeves reach wrists; trousers meet boots. Preserve bald heads, faces, hands and exact pose of every limb. No hair, weapons or extra accessories.
Maintain the original canvas dimensions and registration exactly. Lock the six original figures in place; do not recenter, crop, scale, move, retouch, restyle or redraw them. Change pixels only where the newly added item physically covers the base or extends into the immediately surrounding magenta. Everywhere else copy the existing image unchanged. Match the existing crisp chunky pixel clusters, selective dark outline and four-tone shading lit from upper left. Preserve the flat #FF00FF background. Six figures only in the same row, original ground line, no text, labels, scenery, shadows or additional objects.
Critical: preserve every exposed hand and all bald head and face pixels at their exact source locations. Do not turn existing fingers into rounded fists. Clothing sleeves must end at the existing wrists. Keep the chunky source pixel scale in the new clothing.
```

