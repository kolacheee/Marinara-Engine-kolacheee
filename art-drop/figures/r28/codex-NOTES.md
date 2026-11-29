# Image edit notes

Method: built-in image_gen image edits only. Outputs are copied without image processing. No keying, resizing, recolouring, or cropping.

## walk1 — attempt 1

Edit target: `out/base.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of the attached out/base.png, not a new sheet. Preserve original canvas, six slots, pixel art style, scale, flat #FF00FF background and ground line. Figures 1 and 2 must remain exactly unchanged. Every head in all six slots must remain exactly unchanged in size, face and absolute position. Keep same character, torso and grey undergarments. Only change walk limbs in slots 3–6 and very slight torso bob beneath the fixed heads.
Make slots 3–6 the FIRST HALF of a relaxed full eight-frame right-facing town walk, NEAR leg initially leading. Near means the lighter limb closest to viewer; far means the darker limb behind. Small easy steps, no marching, no high knees.
Slot 3 CONTACT: near leg forward heel down, far leg back on toes. Far arm forward, near arm back, full but relaxed opposite swing.
Slot 4 DOWN: weight on near leg, slightly lowered body, far leg starts lifting. Both arms advance toward the body to TWO THIRDS of slot 3's swing: near hand visibly farther right and far hand visibly farther left than slot 3. Do not repeat slot 3 arms.
Slot 5 PASSING: far foot just above ground beside near support leg, body highest while head stays fixed; both arms hanging close to sides.
Slot 6 UP: far leg moves forward past near support leg, near leg pushing off. Near arm now a LITTLE forward, far arm a LITTLE back. This leads into far-leg-forward contact next frame.
Arms always oppose legs. Four distinct progressive arm poses. Preserve anatomy, same hands, head registration, slot centers, scale, style. No text, no extra figures.
```

Attempt 1 inspection: arms advance, but slot 6 extends the advancing foot to the ground too early, resembling contact. Retrying from the required base target with a specific up-phase correction.

## walk1 — attempt 2

Edit target: `out/base.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of the attached out/base.png, not a new sheet. Preserve original canvas, six slots, pixel art style, scale, flat #FF00FF background and ground line. Figures 1 and 2 must remain exactly unchanged. Every head in all six slots must remain exactly unchanged in size, face and absolute position. Keep same character, torso and grey undergarments. Only change walk limbs in slots 3–6 and very slight torso bob beneath the fixed heads.
Make slots 3–6 the FIRST HALF of a relaxed full eight-frame right-facing town walk, NEAR leg initially leading. Near means the lighter limb closest to viewer; far means the darker limb behind. Small easy steps, no marching, no high knees.
Slot 3 CONTACT: near leg forward heel down, far leg back on toes. Far arm forward, near arm back, full but relaxed opposite swing.
Slot 4 DOWN: weight on near leg, slightly lowered body, far leg starts lifting. Both arms advance toward the body to TWO THIRDS of slot 3's swing: near hand visibly farther right and far hand visibly farther left than slot 3. Do not repeat slot 3 arms.
Slot 5 PASSING: far foot just above ground beside near support leg, body highest while head stays fixed; both arms hanging close to sides.
Slot 6 UP: far leg moves forward past near support leg, near leg pushing off. Near arm now a LITTLE forward, far arm a LITTLE back. This leads into far-leg-forward contact next frame.
Arms always oppose legs. Four distinct progressive arm poses. Preserve anatomy, same hands, head registration, slot centers, scale, style. No text, no extra figures.
Critical correction to slot 6: It is UP, not contact. The darker FAR leg swings forward to the RIGHT and its foot is in the AIR, a little ahead of the support ankle, not extended all the way out to contact. The lighter NEAR leg is the trailing support leg with toes down at the original ground line. Near hand a LITTLE forward only, between passing and full forward swing. Keep short relaxed steps in all four phases.
```

walk1 choice: attempt 2. Slot 6 now has an airborne advancing far foot; the four arm positions progress from back through the body to forward. Kept for the eight-frame review.

## walk2 — attempt 1

Edit target: `out/walk1.png`.

Prompt:

```text
Use case: precise-object-edit. Edit attached out/walk1.png into the SECOND HALF of its eight-frame relaxed right-facing town walk. This is an IMAGE EDIT, not a new sheet. Keep canvas dimensions, flat #FF00FF, scale, ground line, character, shading and pixel-art style. Keep figures 1 and 2 exactly unchanged. Keep ALL SIX HEADS exactly unchanged at identical absolute pixel positions, same faces and sizes. Only alter limbs and minimal torso bob in slots 3–6; retain grey undergarments.
The previous sheet has NEAR (lighter, viewer-side) leg leading. This sheet must switch to FAR (darker, behind-body) leg leading. Do not reflect the image: character still faces RIGHT. Swap which anatomical leg supports and which arm leads.
Slot 3 CONTACT: darker FAR leg forward to RIGHT heel down, lighter NEAR leg back to LEFT on toes. Lighter NEAR arm swings forward to RIGHT, darker FAR arm back to LEFT; full relaxed swing.
Slot 4 DOWN: weight on darker FAR leg, slightly lower torso but fixed head; lighter NEAR foot starts lifting from behind. Arms advance back toward body to about TWO THIRDS swing: near hand less forward than slot 3, far hand less back. Distinct arms from slot 3.
Slot 5 PASSING: darker FAR leg supports vertically, lighter NEAR foot just off ground beside it. Both arms close to sides. Body highest with head fixed.
Slot 6 UP: lighter NEAR leg swings a little forward to RIGHT past the far leg, foot still in AIR. Darker FAR leg trails/pushes off on toes at ground line. Near arm a LITTLE back to LEFT, far arm a LITTLE forward to RIGHT. This must lead naturally into slot 3 of the input sheet, where near leg contacts forward and near arm is fully back.
Small steps and low foot clearance, relaxed town walk, no marching or high knees. Each of the four frames must advance arms AND legs. Maintain every head, slot, body proportions and ground line exactly; no extra figures or labels.
```

walk2 attempt 1 rejected: contact and up swap the limbs, but down and passing retain too much of the first-half poses. This produces an abrupt arm change after contact. Retry explicitly swaps the supporting limb and arm direction in slots 4 and 5.

## walk2 — attempt 2

Edit target: `out/walk1.png`.

Prompt:

```text
Use case: precise-object-edit. Edit attached out/walk1.png into the SECOND HALF of its eight-frame relaxed right-facing town walk. This is an IMAGE EDIT, not a new sheet. Keep canvas dimensions, flat #FF00FF, scale, ground line, character, shading and pixel-art style. Keep figures 1 and 2 exactly unchanged. Keep ALL SIX HEADS exactly unchanged at identical absolute pixel positions, same faces and sizes. Only alter limbs and minimal torso bob in slots 3–6; retain grey undergarments.
The previous sheet has NEAR (lighter, viewer-side) leg leading. This sheet must switch to FAR (darker, behind-body) leg leading. Do not reflect the image: character still faces RIGHT. Swap which anatomical leg supports and which arm leads.
Slot 3 CONTACT: darker FAR leg forward to RIGHT heel down, lighter NEAR leg back to LEFT on toes. Lighter NEAR arm swings forward to RIGHT, darker FAR arm back to LEFT; full relaxed swing.
Slot 4 DOWN: weight on darker FAR leg, slightly lower torso but fixed head; lighter NEAR foot starts lifting from behind. Arms advance back toward body to about TWO THIRDS swing: near hand less forward than slot 3, far hand less back. Distinct arms from slot 3.
Slot 5 PASSING: darker FAR leg supports vertically, lighter NEAR foot just off ground beside it. Both arms close to sides. Body highest with head fixed.
Slot 6 UP: lighter NEAR leg swings a little forward to RIGHT past the far leg, foot still in AIR. Darker FAR leg trails/pushes off on toes at ground line. Near arm a LITTLE back to LEFT, far arm a LITTLE forward to RIGHT. This must lead naturally into slot 3 of the input sheet, where near leg contacts forward and near arm is fully back.
Small steps and low foot clearance, relaxed town walk, no marching or high knees. Each of the four frames must advance arms AND legs. Maintain every head, slot, body proportions and ground line exactly; no extra figures or labels.
CRITICAL: The DOWN and PASSING poses in slots 4 and 5 must ALSO swap the near and far limbs relative to the input, not retain input poses. In slot 4 the visible lighter NEAR arm reaches diagonally FORWARD/RIGHT from shoulder, hand just right of hip, while darker FAR arm trails LEFT. The darker FAR leg is weight-bearing planted forward; the lighter NEAR leg bends BACK/LEFT with heel lifted. In slot 5 the lighter NEAR leg passes visibly in FRONT of the darker straight planted FAR support leg, knee mildly bent, foot hovering beside support ankle. All four slots need the opposite anatomical leg phase to input. Keep slot 3's near arm full forward then slot 4 near arm two-thirds forward then slot 5 vertical then slot 6 near arm slightly back. Never jump from near arm forward in slot 3 to near arm back in slot 4.
```

walk2 attempt 2: arm progression improved, but down/passing leg identity still reads too similarly to walk1. Final retry emphasizes dark planted support leg and light airborne leg in those slots.

## walk2 — attempt 3

Edit target: `out/walk1.png`.

Prompt:

```text
Use case: precise-object-edit. Edit attached out/walk1.png into the SECOND HALF of its eight-frame relaxed right-facing town walk. This is an IMAGE EDIT, not a new sheet. Keep canvas dimensions, flat #FF00FF, scale, ground line, character, shading and pixel-art style. Keep figures 1 and 2 exactly unchanged. Keep ALL SIX HEADS exactly unchanged at identical absolute pixel positions, same faces and sizes. Only alter limbs and minimal torso bob in slots 3–6; retain grey undergarments.
The previous sheet has NEAR (lighter, viewer-side) leg leading. This sheet must switch to FAR (darker, behind-body) leg leading. Do not reflect the image: character still faces RIGHT. Swap which anatomical leg supports and which arm leads.
Slot 3 CONTACT: darker FAR leg forward to RIGHT heel down, lighter NEAR leg back to LEFT on toes. Lighter NEAR arm swings forward to RIGHT, darker FAR arm back to LEFT; full relaxed swing.
Slot 4 DOWN: weight on darker FAR leg, slightly lower torso but fixed head; lighter NEAR foot starts lifting from behind. Arms advance back toward body to about TWO THIRDS swing: near hand less forward than slot 3, far hand less back. Distinct arms from slot 3.
Slot 5 PASSING: darker FAR leg supports vertically, lighter NEAR foot just off ground beside it. Both arms close to sides. Body highest with head fixed.
Slot 6 UP: lighter NEAR leg swings a little forward to RIGHT past the far leg, foot still in AIR. Darker FAR leg trails/pushes off on toes at ground line. Near arm a LITTLE back to LEFT, far arm a LITTLE forward to RIGHT. This must lead naturally into slot 3 of the input sheet, where near leg contacts forward and near arm is fully back.
Small steps and low foot clearance, relaxed town walk, no marching or high knees. Each of the four frames must advance arms AND legs. Maintain every head, slot, body proportions and ground line exactly; no extra figures or labels.
CRITICAL: The DOWN and PASSING poses in slots 4 and 5 must ALSO swap the near and far limbs relative to the input, not retain input poses. In slot 4 the visible lighter NEAR arm reaches diagonally FORWARD/RIGHT from shoulder, hand just right of hip, while darker FAR arm trails LEFT. The darker FAR leg is weight-bearing planted forward; the lighter NEAR leg bends BACK/LEFT with heel lifted. In slot 5 the lighter NEAR leg passes visibly in FRONT of the darker straight planted FAR support leg, knee mildly bent, foot hovering beside support ankle. All four slots need the opposite anatomical leg phase to input. Keep slot 3's near arm full forward then slot 4 near arm two-thirds forward then slot 5 vertical then slot 6 near arm slightly back. Never jump from near arm forward in slot 3 to near arm back in slot 4.
FINAL PRIORITY FOR LEG IDENTITY: Slots 4 and 5 must visibly change the legs from input. Slot 4: dark far support thigh is forward/right, dark support shin and sole reach the ground at the right; LIGHT near thigh slopes back/left, LIGHT bent lower leg and foot lift behind the planted dark leg at left. Slot 5: DARK straight support leg is behind, planted sole on ground; LIGHT passing leg in foreground has a slightly bent knee in front/right and a hovering foot above and just right of the support ankle. Do not leave a light straight planted leg in slots 4 or 5. Slot 6 light forward foot should hover above ground, with only dark trailing toes on the ground. Pixel-perfect locked heads and unchanged figures 1 and 2.
```

walk2 choice: attempt 3, best of the three permitted attempts. Reviewed the unmodified full sheets in order, reading walk1 slots 3–6 followed by walk2 slots 3–6 and back to walk1 slot 3. No adjacent arms repeat; the two up poses advance into the opposite contacts. Passing now visibly swaps its foreground leg. Remaining limitation: walk2 slot 4 still has ambiguous near/far leg overlap and shading; the requested anatomical swap is not perfectly resolved. No additional attempts beyond the limit, and no pixel processing was used to hide this.

Layer review uses the full unprocessed images. Visual alignment can be assessed, but exact unchanged-pixel preservation is not asserted from visual inspection alone.


## walk1-hair-short — attempt 1

Edit target: `out/walk1.png`. Design reference only: `ref/edit-hair-short.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk1.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-short.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the short tousled chestnut-brown hair from image 2 to all six heads, matching its layered pointed tufts, warm highlights, dark outlines, silhouette, colours and shading. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk1-hair-long — attempt 1

Edit target: `out/walk1.png`. Design reference only: `ref/edit-hair-long.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk1.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-long.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the long wavy chestnut-brown hair from image 2 to all six heads, matching its side part, large flowing waves down the back to around the waist, warm highlight bands, dark outlines, colours and shading. Hair may cover the same natural areas but never change the body beneath or the pose. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk1-hair-tied — attempt 1

Edit target: `out/walk1.png`. Design reference only: `ref/edit-hair-tied.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk1.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-tied.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the tied chestnut-brown hair from image 2 to all six heads, matching its swept-back ridges, rounded high rear bun, narrow tie, warm highlights, dark outlines, colours and shading. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk1-outfit-a — attempt 1

Edit target: `out/walk1.png`. Design reference only: `ref/edit-outfit-a.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk1.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-outfit-a.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the complete outfit A from image 2 to all six figures: muted dark teal short-sleeved split-hem tunic, brown waist belt, dark teal cloth trousers, brown cuffed boots. Match exact reference design, colours and shading. Trousers cover both legs entirely from waist down INTO boots, no bare thighs/calves/ankles and no grey undergarments visible anywhere on torso or legs. Sleeves follow image 1's arm positions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk1-outfit-b — attempt 1

Edit target: `out/walk1.png`. Design reference only: `ref/edit-outfit-b.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk1.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-outfit-b.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the complete outfit B from image 2 to all six figures: deep indigo-purple long tailored coat with lapels, small buttons, pockets and long split tails, muted mauve scarf, fully covering inner shirt, slate-purple CLOTH trousers, dark plum boots. Match reference design, colours and shading. Trousers must clearly be slate-purple cloth, never tan or skin colour, covering both legs completely from waist down INTO boots. No bare skin or grey undergarment on torso or legs. Sleeves follow image 1's arm positions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk2-hair-short — attempt 1

Edit target: `out/walk2.png`. Design reference only: `ref/edit-hair-short.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk2.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-short.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the short tousled chestnut-brown hair from image 2 to all six heads, matching its layered pointed tufts, warm highlights, dark outlines, silhouette, colours and shading. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk2-hair-long — attempt 1

Edit target: `out/walk2.png`. Design reference only: `ref/edit-hair-long.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk2.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-long.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the long wavy chestnut-brown hair from image 2 to all six heads, matching its side part, large flowing waves down the back to around the waist, warm highlight bands, dark outlines, colours and shading. Hair may cover the same natural areas but never change the body beneath or the pose. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk2-hair-tied — attempt 1

Edit target: `out/walk2.png`. Design reference only: `ref/edit-hair-tied.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk2.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-hair-tied.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the tied chestnut-brown hair from image 2 to all six heads, matching its swept-back ridges, rounded high rear bun, narrow tie, warm highlights, dark outlines, colours and shading. No other additions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk2-outfit-a — attempt 1

Edit target: `out/walk2.png`. Design reference only: `ref/edit-outfit-a.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk2.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-outfit-a.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the complete outfit A from image 2 to all six figures: muted dark teal short-sleeved split-hem tunic, brown waist belt, dark teal cloth trousers, brown cuffed boots. Match exact reference design, colours and shading. Trousers cover both legs entirely from waist down INTO boots, no bare thighs/calves/ankles and no grey undergarments visible anywhere on torso or legs. Sleeves follow image 1's arm positions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## walk2-outfit-b — attempt 1

Edit target: `out/walk2.png`. Design reference only: `ref/edit-outfit-b.png`.

Prompt:

```text
Use case: precise-object-edit. IMAGE EDIT. Image 1 (walk2.png) is the ONLY EDIT TARGET. Image 2 (ref/edit-outfit-b.png) is DESIGN REFERENCE ONLY; do not copy its poses. Output the same full six-figure canvas as image 1.
Add ONLY the complete outfit B from image 2 to all six figures: deep indigo-purple long tailored coat with lapels, small buttons, pockets and long split tails, muted mauve scarf, fully covering inner shirt, slate-purple CLOTH trousers, dark plum boots. Match reference design, colours and shading. Trousers must clearly be slate-purple cloth, never tan or skin colour, covering both legs completely from waist down INTO boots. No bare skin or grey undergarment on torso or legs. Sleeves follow image 1's arm positions.
Freeze image 1 exactly: every head's size, face, eyes, ears and absolute position; all six body proportions, poses, hand positions, feet, arm and leg angles, standing figures 1 and 2, four specific walk phases, slot spacing, ground line, canvas dimensions, original pixel-art style, flat #FF00FF background. Add the specified layer only, leaving every pixel outside the new layer unchanged. Do not reposition or redraw exposed body, hands or faces. No additional hair on outfit edits, no outfits on hair edits, no extra objects, labels, shadows or background changes. Keep the NEW walk poses of image 1, never the old walk in image 2.
```


## Layer choices and final inspection

Each layer used one attempt; each was inspected as a complete, unprocessed sheet before being selected and copied to its requested filename.

| Output | Attempts | Choice and visual inspection |
| --- | --- | --- |
| walk1-hair-short.png | 1 | Attempt 1; chestnut tufts match reference, exposed bodies and new hand/foot positions visually retained. |
| walk1-hair-long.png | 1 | Attempt 1; side-parted brown waves match design, exposed limbs retain walk1 poses. Some wave tips differ from reference. |
| walk1-hair-tied.png | 1 | Attempt 1; swept hair and rear bun match design, faces and uncovered bodies visually retain alignment. |
| walk1-outfit-a.png | 1 | Attempt 1; teal tunic, belt, full teal trousers and brown boots; sleeves follow revised arms, no exposed leg skin or undergarments. |
| walk1-outfit-b.png | 1 | Attempt 1; indigo coat, mauve scarf, slate-purple cloth trousers and plum boots; complete torso/leg coverage and revised arm poses. |
| walk2-hair-short.png | 1 | Attempt 1; reference tufts, walk2 arm progression and selected legs visually retained. |
| walk2-hair-long.png | 1 | Attempt 1; reference waves, walk2 poses retained with natural hair overlap. Some wave tips differ from reference. |
| walk2-hair-tied.png | 1 | Attempt 1; reference bun, face positions and uncovered limbs visually retained. |
| walk2-outfit-a.png | 1 | Attempt 1; full teal trousers enter brown boots; sleeves follow walk2 arms, hands retain their positions visually. |
| walk2-outfit-b.png | 1 | Attempt 1; full slate-purple cloth trousers clearly differ from skin, boots and sleeves match reference design and walk2 poses. |

All 12 requested final PNGs are present. File signatures and dimensions were read without decoding, altering, or writing any image pixels. Every final sheet is 1902 × 827 pixels. No image was keyed, resized, recoloured, cropped, composited, or otherwise postprocessed. File copies preserve the tool output bytes.

The walk1 and walk2 choices and their limitations are documented above. These are the selected image-edit results within the permitted attempt limits, not a claim of verified pixel identity outside the edited regions. All prompts used the required walk target as image 1; layer reference sheets were used only as image 2 for design.


## Neutral-grey hair redo — 2026-11-29

Method: built-in image editor, three attempts per requested image. In every call, the first attachment was the original `out/walk1.png` or `out/walk2.png` as the edit target; the second was the matching existing hairstyle sheet as a shape reference only. No earlier generated attempt was used as the edit target. All 18 raw attempts are preserved in `out/attempts/grey/`.

No keying, resizing, recolouring, compositing, cropping, palette conversion or other postprocessing was performed. Outputs were copied byte-for-byte. Pixel values were read for comparison only; no decoded image was saved.

### Result limitation

The requested grey hairstyle outputs were produced, but the strict unchanged-face requirement was NOT achieved within three attempts per image. Eyebrow shapes/positions and exposed forehead/face pixels still differ from the bald originals. The selected files are the closest available candidates, not verified face-preserving layers. Hair silhouettes and scalp coverage were visually checked on all six figures per sheet. Hair reads as grey, but an exact 4–5-colour palette is not certified. No pixel repair was applied because the brief prohibits image processing.

### Prompts

#### walk1-hair-short-grey — attempt 1

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-short.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk1.png sheet. Image 2, walk1-hair-short.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's short hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
```

#### walk1-hair-short-grey — attempt 2

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-short.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk1.png sheet. Image 2, walk1-hair-short.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's short hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk1-hair-short-grey — attempt 3

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-short.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk1.png sheet. Image 2, walk1-hair-short.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's short hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
Use a strictly localized hair-only edit. Do not regenerate the character or face. The eyebrows are protected original artwork, not hair to be changed. Leave all underlying nonhair raster content intact. The reference has incorrect face edits that must NOT enter this output. Copy only its hair geometry. Start from the bald image 1.
```

#### walk1-hair-long-grey — attempt 1

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-long.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk1.png sheet. Image 2, walk1-hair-long.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's long hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk1-hair-long-grey — attempt 2

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-long.png`.

```text
Edit image 1 (walk1.png) by adding ONLY grey long hair. The second attached image (walk1-hair-long.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
```

#### walk1-hair-long-grey — attempt 3

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-long.png`.

```text
Edit image 1 (walk1.png) by adding ONLY grey long hair. The second attached image (walk1-hair-long.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk1-hair-tied-grey — attempt 1

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-tied.png`.

```text
Edit image 1 (walk1.png) by adding ONLY grey tied hair. The second attached image (walk1-hair-tied.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk1-hair-tied-grey — attempt 2

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-tied.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk1.png sheet. Image 2, walk1-hair-tied.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's tied hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk1-hair-tied-grey — attempt 3

Edit target: `out/walk1.png`. Hairstyle-shape reference only: `out/walk1-hair-tied.png`.

```text
Edit image 1 (walk1.png) by adding ONLY grey tied hair. The second attached image (walk1-hair-tied.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-short-grey — attempt 1

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-short.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey short hair. The second attached image (walk2-hair-short.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-short-grey — attempt 2

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-short.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk2.png sheet. Image 2, walk2-hair-short.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's short hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk2-hair-short-grey — attempt 3

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-short.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey short hair. The second attached image (walk2-hair-short.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-long-grey — attempt 1

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-long.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey long hair. The second attached image (walk2-hair-long.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-long-grey — attempt 2

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-long.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk2.png sheet. Image 2, walk2-hair-long.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's long hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk2-hair-long-grey — attempt 3

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-long.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey long hair. The second attached image (walk2-hair-long.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-tied-grey — attempt 1

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-tied.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey tied hair. The second attached image (walk2-hair-tied.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

#### walk2-hair-tied-grey — attempt 2

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-tied.png`.

```text
Use case: precise-object-edit. Make an IMAGE EDIT of image 1, the original walk2.png sheet. Image 2, walk2-hair-tied.png, is ONLY a reference for hairstyle shape, never a source for face or body pixels.
Add the reference's tied hairstyle to ALL SIX figures: exactly the same shape, volume, locks, silhouette, placement and hairline as image 2. Paint ALL hair in only 4–5 neutral cool grey tones, from dark charcoal outline to light grey highlights. Use achromatic greys, no warm/brown/orange/skin-tinted pixels in hair; any tie is dark grey. Hair must cover the entire scalp all the way to the head outline, with NO bald skin strip between hair and head outline.
CRITICAL: Preserve image 1's original face pixels. Forehead skin that remains exposed, both eyebrows in their EXACT original positions and shapes, eyes, ears, cheeks, nose, mouth, neck, body, clothes and limbs must stay exactly unchanged. Do NOT copy image 2's repainted forehead or moved eyebrows. Only where fringe or locks actually cover original skin/ears may you overlay opaque grey hair; everywhere else keep original skin shading and pixels, without added shadows, retouching, outline changes or facial redraw. Do not recolour the eyebrows grey.
Keep the exact 1902 × 827 canvas, all six figure positions and sizes, each original pose and the flat #FF00FF background of image 1. Output only the full edited sheet, no labels.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
```

#### walk2-hair-tied-grey — attempt 3

Edit target: `out/walk2.png`. Hairstyle-shape reference only: `out/walk2-hair-tied.png`.

```text
Edit image 1 (walk2.png) by adding ONLY grey tied hair. The second attached image (walk2-hair-tied.png) shows the exact hair silhouette and locks to draw on all six figures, but its faces are WRONG: do not transfer any of its skin or face. Work on image 1's raster. Preserve all exposed face pixels including original forehead shading, eyebrows (same shape, same coordinates), eyes, ears, cheeks, nose, mouth. Preserve original body, neck, clothing, poses, positions, sizes, 1902x827 dimensions and #FF00FF background. The only changes permitted are opaque grey hair pixels within the new hairstyle, including locks over ears/face. Hair fully covers the scalp to its outer outline with no bald strip. Use exactly five neutral greys: #202020, #444444, #777777, #AAAAAA, #CCCCCC. No brown/warm/orange/skin tones in hair. A tie if present is dark grey. Match reference hair shape, volume, locks and positions, but freeze the original image 1 face. Do not add or change skin shading beneath fringe or elsewhere. Return the full sheet.
Preservation correction: prioritize the edit target over the hairstyle reference in every conflict. The first figure's thick eyebrow starts at x155,y112 in image 1; retain this and every other eyebrow exactly, never lower them. The original exposed forehead includes an angular darker skin patch along the left temple; retain all such original skin pixels below the hair boundary. Treat image 1 as a locked raster and overlay only the new grey hair silhouette. The new hair must not cause any smoothing or repainting of skin. Never use the skin from image 2.
Highest priority: the first image's eyebrows and exposed forehead must not be replaced with the reference face. Preserve the original raster outside the new hair silhouette. No new shadows on skin, no modified ear contours. Grey hair is the only allowed painted area.
```

### Selected attempts

| Output | Selected attempt | Choice |
| --- | --- | --- |
| walk1-hair-short-grey.png | 3 of 3 | Closest of the three in both sampled eyebrow and forehead regions; reference tuft silhouette and scalp coverage retained. Face is still not pixel-identical. |
| walk1-hair-long-grey.png | 1 of 3 | Best sampled eyebrow agreement; forehead score close to attempt 2. Long waves and coverage match the reference. Attempt 3 visibly lowered/changed brows and ear detail. |
| walk1-hair-tied-grey.png | 3 of 3 | Best sampled eyebrow agreement, with a small forehead tradeoff. Swept locks and bun match; face is still not pixel-identical. |
| walk2-hair-short-grey.png | 1 of 3 | Best sampled eyebrow and forehead agreement of the three. Tuft placement and walk2 poses retained; exposed face still differs. |
| walk2-hair-long-grey.png | 2 of 3 | Best sampled eyebrow and forehead agreement. Reference waves, volume and coverage retained; exposed face still differs. |
| walk2-hair-tied-grey.png | 3 of 3 | Best sampled eyebrow and forehead agreement. Reference swept hair and bun retained; exposed face still differs. |

Selection used full-sheet visual inspection plus read-only comparisons of six fixed eyebrow-region rectangles and six exposed-forehead sample rectangles against the corresponding original. These samples aid ranking and are not a full segmentation or proof of face preservation. Their coordinates and per-attempt RGB mean absolute differences are recorded in `out/attempts/grey/comparison.json`. Zero would mean exact agreement in a sampled region; all candidates had nonzero errors. The brief's requested `DONE-grey` marker records completion of this bounded attempt run, not satisfaction of the failed unchanged-face requirement.

