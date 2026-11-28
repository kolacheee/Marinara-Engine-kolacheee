# Round 27: layered sprite proof of concept

## Deliverables and method

Six full sheets are saved in this folder: base.png, edit-hair-short.png, edit-hair-long.png, edit-hair-tied.png, edit-outfit-a.png and edit-outfit-b.png. Each is 1744 × 902, matching both reference canvases. The edit sheets contain the base plus the requested addition; they are not extracted transparent layers.

Used the built-in image tool: one base-sheet call, then five independent edit types, with one retry for outfit B (seven calls total). Every clothing/hair call attached only out/base.png. No edit was made from another clothing or hair result. Base generation attached body-a-base.png for scale/proportions and r26-style.png for style. No other reference images were attached.

Outputs were copied unchanged into the requested paths. No keying, resizing, cropping, diffing, recolouring, palette reduction, layer extraction or compositing was performed. The existing layers.py and compose.py were not run. Validation consisted of visual inspection plus PNG integrity, dimensions and mode checks.

## Attempts retained and visual observations

| Output | Kept attempt | Reason and observations |
| --- | --- | --- |
| base.png | 1 of 1 | Six recognisably consistent bald women, narrower shoulders and slimmer build than body A, aligned crowns and ground level, grey full-torso vest and mid-thigh shorts. White sclera, brown irises and dark pupils are visible. Frames 3–6 alternate contact/passing and near/far legs. Passing feet are much lower than body A's raised-knee poses, although some knee bend remains. Overall scale and placement visually track the reference; exact figure-coordinate equivalence was not measured. |
| edit-hair-short.png | 1 of 1 | Short clumped brown hair on all six figures. Exposed faces, clothing, arms, hands and legs appear aligned with the base. No obvious body translation or rescaling. |
| edit-hair-long.png | 1 of 1 | Long brown hair extends well past the shoulders on all six. It deliberately occludes some shoulders/torso/arms and adjacent background. Visible facial features, hands and lower bodies appear aligned. No obvious body translation or rescaling. |
| edit-hair-tied.png | 1 of 1 | Consistent high bun on all six. Hair silhouette extends above/back from the original scalp as expected; visible faces, clothing and limbs appear aligned. No obvious body translation or rescaling. |
| edit-outfit-a.png | 1 of 1 | Muted moss tunic, belt, trousers and boots cover the grey torso/shorts and bare legs. Tunic hem reaches mid-thigh, sleeves reach wrists. Bald-head highlights and exposed faces/hands appear retained. Garments widen the silhouette as expected without an obvious pose change. |
| edit-outfit-b.png | 2 of 2 | Coat, cream shirt, trousers, scarf and boots provide full torso/leg coverage. This attempt retains the small original scalp highlight clusters that attempt 1 visibly removed. Faces and hands appear aligned, and walk poses remain recognisable. Garment silhouettes naturally cover the underlying body. |

Outfit B attempt 1 is retained for review at ../scratch/edit-outfit-b-attempt-1.png. It kept the broad layout but visibly simplified the scalp shading and removed the small upper-left highlights across the heads, violating the preservation request. Attempt 2 was regenerated directly from the untouched base with an explicit instruction to preserve those clusters. It is the visually closer result, so no third attempt was needed.

### Limits of the preservation claim

The selected edits look spatially stable on visual inspection. This is **not a verified pixel-for-pixel preservation result**: no difference images, image subtraction, alignment measurements or colour-count checks were made, as instructed. Small changes to outlines, skin shading, hand pixels or facial pixels may remain even where overall alignment looks unchanged. The brown hair reads somewhat warm in its highlights. Four-shade palettes and exact #FF00FF background values were requested but were not numerically audited. No manual corrections were applied.

## Exact prompts

### Base — attempt 1 (kept)

Attachments, in order: style-ref/body-a-base.png; style-ref/r26-style.png.

```text
Use case: identity-preserve. Create the base-body counterpart sheet by redrawing the supplied body A reference as ONE adult woman with a slimmer feminine build, narrower shoulders and slight hips.
Input 1 (style-ref/body-a-base.png): PROPORTION AND SCALE reference only. Match its 1744 x 902 canvas, six figure placements, figure height, head size and approximately three-head head-to-height ratio, and limb lengths exactly. The bald crowns are around y=142 and the common ground baseline around y=774. Keep the six figure centers in the same places. These are adults of the same scale. Do not copy its muscular masculine build. Do not copy its exaggerated high-knee passing poses.
Input 2 (style-ref/r26-style.png): STYLE reference only, not characters or outfits. Crisp pixel art, clean clusters, selective dark outlines, four-tone shading lit from upper left.
Draw the SAME bald adult woman SIX times in one well-separated row, left to right: (1) front three-quarter standing, (2) side view facing right standing, (3) side view facing right walking contact, (4) side view facing right walking passing, (5) side view facing right walking contact with other leg, (6) side view facing right walking passing with other leg. A relaxed town walk: in passing frames the swinging foot passes beside the planted ankle, only slightly off the ground, with low relaxed knees. Opposite arm/leg swing and clearly distinct alternating near/far legs make a four-frame walk cycle. Keep all six the same person, body and head scale, same ground line.
Bald, neutral face, clear eyes drawn exactly in body A's manner with visible eye whites, medium-brown coloured irises and dark pupils. A single warm medium skin tone in four shades. Plain fitted grey sleeveless vest covering the WHOLE torso, no bare midriff; plain fitted grey shorts reaching mid-thigh, no briefs or bra-top. Arms slightly away from torso in standing poses. Flat solid #FF00FF background everywhere else. No hair, accessories, lettering, labels, props or ground line. Preserve original canvas size and placement; do not crop or resize.
```

### hair-short — attempt 1 (kept)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding short stylised hair with clear clumps, using a single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical sprite-layer addition, not a redraw. Place short hair on each bald head, with the same haircut shown in the appropriate view on the same woman. Clear sculpted pixel clumps, four neutral mid-brown shades, upper-left light, crisp clusters and selective dark outline matching the base. Keep eyes, brows, ears, mouth, skin, grey vest and shorts, arms, hands, legs and feet untouched wherever not physically occluded by hair. Keep all six sprites and their original coordinates, the complete 1744 x 902 canvas and flat #FF00FF background. Add no clothing, accessories, text or other elements. Return the full base sheet with only this hair added, not isolated hair.
```

### hair-long — attempt 1 (kept)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding long stylised hair extending past the shoulders, using the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical sprite-layer addition, not a redraw. Add the same long hairstyle in the appropriate view to each bald head, falling past the shoulders with clear sculpted clumps. Use four neutral mid-brown shades (dark brown shadows, medium brown base and subdued brown highlights), upper-left lighting, crisp pixel clusters and selective dark outline matching the base. Keep face and clear eyes unchanged and visible. Keep skin, grey vest and shorts, arms, hands, legs and feet untouched wherever not physically occluded by the long hair. Keep all six sprites at their original coordinates, the full 1744 x 902 canvas, same baseline and flat #FF00FF background. No other additions, accessories, clothing or text. Return the full base sheet with only this hair added, not isolated hair.
```

### hair-tied — attempt 1 (kept)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding stylised hair tied up in a bun, using the same single neutral mid-brown in four shades to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical sprite-layer addition, not a redraw. Add the same tied-up bun hairstyle in the appropriate view to each bald head, clear stylised hair clumps pulled into a high bun. Use four neutral mid-brown shades (dark brown shadows, medium brown base and subdued brown highlights), upper-left lighting, crisp pixel clusters and selective dark outline matching the base. Keep eyes, brows, ears, mouth, skin, grey vest and shorts, arms, hands, legs and feet untouched wherever not physically occluded by the hair. Keep all six sprites at their original coordinates, the complete 1744 x 902 canvas, same baseline and flat #FF00FF background. No other additions, accessories, clothing or text. Return the full base sheet with only this hair added, not isolated hair.
```

### outfit-a — attempt 1 (kept)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding a long-sleeved belted shirt-tunic with its hem at mid-thigh, full-length trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical clothing-layer addition, not a redraw. Add the same outfit in the corresponding pose to all six women: a modest long-sleeved shirt-tunic with closed fabric across the chest, fully covering the grey sleeveless vest, sleeves down to wrists, a simple brown belt, a mid-thigh hem that fully covers the shorts, full-length trousers and brown boots covering feet and ankles. One main muted moss-green cloth colour in four shades for tunic and trousers, brown leather belt and boots. No grey undergarment top visible anywhere on the torso; no bare torso or legs. Preserve the exact hands and the full bald head, eyes, face, ear, expression, skin colour and head placement. Let the clothes cover the existing silhouette without altering underlying poses, limb lengths, feet positions, body size or scale. Preserve contact/passing poses and the lifted-foot height. Crisp pixel art and upper-left four-tone shading matching base. Keep all six sprites at their original coordinates and original baseline on the complete 1744 x 902 canvas, flat #FF00FF background. No hair, hats, weapons, bags, text or other additions. Return the complete edited sheet, not isolated clothes.
```

### outfit-b — attempt 1 (rejected)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding a long coat with tails worn OVER a long-sleeved shirt and full-length trousers, with a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical clothing-layer addition, not a redraw. Add the same outfit in the corresponding pose to all six women: a muted slate-teal long coat with distinct tails extending below the knees, worn OVER a fully covering long-sleeved muted cream shirt, full-length dark trousers, a muted rust scarf and brown boots. Even where the coat front opens, the shirt and trousers underneath must completely hide the grey vest and shorts. Sleeves end at the wrists, trousers meet boots. No bare skin or grey undergarment visible anywhere on the torso or legs. Hands and bald heads remain exposed. Preserve exact hands and the full bald head, eyes, face, ear, expression, skin colour and head placement. The scarf may occlude the neck but never the chin or face. Let the clothes cover the existing silhouette without altering underlying poses, limb lengths, feet positions, body size or scale. Preserve contact/passing poses and lifted-foot height. Four-tone upper-left shading, clean pixel clusters and selective dark outlines matching the base. Keep all six sprites at their original coordinates and baseline on the complete 1744 x 902 canvas with flat #FF00FF background. No hair, hats, weapons, bags, text or other additions. Return the complete edited sheet, not isolated clothes.
```

### outfit-b — attempt 2 (kept)

Attachment: out/base.png.

```text
Use case: identity-preserve. Edit the attached out/base.png, which is the ONLY edit target. Edit only by adding a long coat with tails worn OVER a long-sleeved shirt and full-length trousers, with a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
This is a surgical clothing-layer addition, not a redraw. Add the same outfit in the corresponding pose to all six women: a muted slate-teal long coat with distinct tails extending below the knees, worn OVER a fully covering long-sleeved muted cream shirt, full-length dark trousers, a muted rust scarf and brown boots. Even where the coat front opens, the shirt and trousers underneath must completely hide the grey vest and shorts. Sleeves end at the wrists, trousers meet boots. No bare skin or grey undergarment visible anywhere on the torso or legs. Hands and bald heads remain exposed. Preserve exact hands and the full bald head, eyes, face, ear, expression, skin colour and head placement. The scarf may occlude the neck but never the chin or face. Let the clothes cover the existing silhouette without altering underlying poses, limb lengths, feet positions, body size or scale. Preserve contact/passing poses and lifted-foot height. Four-tone upper-left shading, clean pixel clusters and selective dark outlines matching the base. Keep all six sprites at their original coordinates and baseline on the complete 1744 x 902 canvas with flat #FF00FF background. No hair, hats, weapons, bags, text or other additions. Return the complete edited sheet, not isolated clothes.
Critical preservation correction: Treat every pixel above the neck as locked original source pixels. Do not repaint, smooth, simplify or change the bald scalp, face or eyes. In particular KEEP the small light warm highlight clusters on the upper-left forehead/crown of each original head exactly as supplied. Preserve the tiny original highlights and shadows on each exposed hand too. Only paint the outfit over torso, arms, legs and feet, plus scarf at the neck; outside those garment silhouettes copy the input image unchanged.
```

