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
