# Round 28 edit notes

## Method and output selection

All 16 attempts used the built-in image editing tool with the named local edit target attached. No sheet was generated from scratch. The two walk outputs and ten individual layer outputs were copied byte-for-byte from tool outputs. No keying, resizing, recolouring, cropping, compositing, or other image post-processing was performed. Original base and reference images were not modified.

- walk1.png: attempt 2 of 3 selected.
- walk2.png: attempt 3 of 3 selected.
- All ten layer sheets: attempt 1 selected after visual inspection.
- The six walk attempts are retained in out/attempts/.
- Each layer edit attached its walk sheet as image 1 (edit target) and matching ref sheet as image 2 (design only).

## Sequence review and limitations

Visually reviewed the four walking slots of walk1 followed by the four walking slots of walk2, including both sheet transitions and the wrap back to walk1. Review used the full images without cropping or making a processed animation. Walk1 ends with the far leg advancing; walk2 starts with far contact. Walk2 ends with the near leg advancing; walk1 starts with near contact. Opposite arm directions are present at the two contact poses. Walk2's selected attempt corrects support-leg continuity through down and passing.

The three-attempt cap was reached for both walk sheets. The selected walk1 is the best anatomically intact attempt, but its contact/down arm change is small and its passing foot remains too far behind the support ankle. The up-pose arm swings are larger than requested. The result is therefore a best-effort cycle, not a claim that every gait requirement is satisfied. The alternatives introduced extra arms or poorer support-leg continuity.

All layers were visually checked for pose preservation and reference design. Outfit A has full olive trousers into brown boots; outfit B has full dark charcoal-purple cloth trousers visibly distinct from skin, with coat, scarf and boots matching the reference. No bare leg gaps were observed. Exact unchanged-pixel preservation, exact background RGB uniformity, and exact head pixel identity have not been verified; image edits may introduce small edge/shading changes. No prohibited image processing was used to repair such differences.

## Exact prompts, attempts and choices

### walk1, attempt 1

Inputs in order: `out/base.png`.

Saved result: `out/attempts/walk1-1.png`.

Choice/review: Rejected: slot 4 has an extra arm, and slot 6 retains the near leg forward instead of the far leg.

Prompt:

```text
Use case: precise-object-edit. Edit the attached out/base.png itself; do not generate a new sheet. Output the same dimensions and layout. Six figures in exactly their existing slots on flat solid #FF00FF. Preserve figures 1 and 2 exactly, and preserve EVERY head exactly (position, size, face, outline) in all six slots. Preserve body proportions, skin, purple-grey underwear, pixel-art style, scale, baseline and framing. Change only limbs and very slight torso bob below fixed heads in slots 3-6. These four right-facing side-view poses are consecutive frames 1-4 of an eight-frame relaxed town walk, modest short steps, never marching or high knees.
Near limbs = the bright foreground limbs attached to the visible shoulder and hip; far limbs = darker occluded limbs. Arms always swing opposite the same-side legs. Make each successive arm pose visibly different.
Slot 3 CONTACT: near bright leg forward heel grounded, far dark leg behind resting on toes. Near bright arm back, far dark arm forward, full but relaxed opposite swing.
Slot 4 DOWN: near bright leg supports weight slightly bent, far dark foot begins lifting behind. Torso slightly lower without moving head. Near bright arm still back but only two-thirds of contact swing, far dark arm forward only two-thirds; do NOT reverse the arms yet.
Slot 5 PASSING: near bright leg supports, far dark foot just clears ground alongside near ankle. Torso highest below fixed head. Both arms nearly vertical at sides, subtly separated.
Slot 6 UP: near bright leg pushes off behind, far dark leg swings forward past it with foot low. Near bright arm begins small forward swing; far dark arm begins small backward swing.
Preserve first two figures and heads precisely. No hair/clothes added, no labels, no guides, no new elements, no gradients, no crop or resize.
```

### walk1, attempt 2

Inputs in order: `out/base.png`.

Saved result: `out/attempts/walk1-2.png`.

Choice/review: Improved: two arms and correct far-leg advance in slot 6. Rejected in favor of another attempt because contact/down arm angles remain too similar; passing foot remains behind support ankle.

Prompt:

```text
Use case: precise-object-edit. Edit the attached out/base.png itself; do not generate a new sheet. Output the same dimensions and layout. Six figures in exactly their existing slots on flat solid #FF00FF. Preserve figures 1 and 2 exactly, and preserve EVERY head exactly (position, size, face, outline) in all six slots. Preserve body proportions, skin, purple-grey underwear, pixel-art style, scale, baseline and framing. Change only limbs and very slight torso bob below fixed heads in slots 3-6. These four right-facing side-view poses are consecutive frames 1-4 of an eight-frame relaxed town walk, modest short steps, never marching or high knees.
Near limbs = the bright foreground limbs attached to the visible shoulder and hip; far limbs = darker occluded limbs. Arms always swing opposite the same-side legs. Make each successive arm pose visibly different.
Slot 3 CONTACT: near bright leg forward heel grounded, far dark leg behind resting on toes. Near bright arm back, far dark arm forward, full but relaxed opposite swing.
Slot 4 DOWN: near bright leg supports weight slightly bent, far dark foot begins lifting behind. Torso slightly lower without moving head. Near bright arm still back but only two-thirds of contact swing, far dark arm forward only two-thirds; do NOT reverse the arms yet.
Slot 5 PASSING: near bright leg supports, far dark foot just clears ground alongside near ankle. Torso highest below fixed head. Both arms nearly vertical at sides, subtly separated.
Slot 6 UP: near bright leg pushes off behind, far dark leg swings forward past it with foot low. Near bright arm begins small forward swing; far dark arm begins small backward swing.
Preserve first two figures and heads precisely. No hair/clothes added, no labels, no guides, no new elements, no gradients, no crop or resize.
Critical correction: each figure must have exactly TWO arms and TWO legs, no ghost limbs. Slot 4 foreground arm must slope BACK to a hand left of the hip, not cross forward over the torso; one darker far arm lies forward. Slot 5 far foot must pass beside support ankle rather than remain trailing. Slot 6 foreground bright leg is the BACK leg, pushing off on its toes to the LEFT of the body. The darker FAR leg is the FORWARD leg to the RIGHT, foot hovering just above baseline. Do not reuse slot 3 leg pose in slot 6. Replace existing limbs completely where necessary, leaving clean magenta in vacated areas.
```

### walk1, attempt 3

Inputs in order: `out/base.png`.

Saved result: `out/attempts/walk1-3.png`.

Choice/review: Rejected: better contact/down arm distinction but introduced an extra arm in passing slot 5. Selected attempt 2 as best anatomically intact result within three attempts; small swing difference and trailing passing foot remain limitations.

Prompt:

```text
Use case: precise-object-edit. Edit the attached out/base.png itself; do not generate a new sheet. Output the same dimensions and layout. Six figures in exactly their existing slots on flat solid #FF00FF. Preserve figures 1 and 2 exactly, and preserve EVERY head exactly (position, size, face, outline) in all six slots. Preserve body proportions, skin, purple-grey underwear, pixel-art style, scale, baseline and framing. Change only limbs and very slight torso bob below fixed heads in slots 3-6. These four right-facing side-view poses are consecutive frames 1-4 of an eight-frame relaxed town walk, modest short steps, never marching or high knees.
Near limbs = the bright foreground limbs attached to the visible shoulder and hip; far limbs = darker occluded limbs. Arms always swing opposite the same-side legs. Make each successive arm pose visibly different.
Slot 3 CONTACT: near bright leg forward heel grounded, far dark leg behind resting on toes. Near bright arm back, far dark arm forward, full but relaxed opposite swing.
Slot 4 DOWN: near bright leg supports weight slightly bent, far dark foot begins lifting behind. Torso slightly lower without moving head. Near bright arm still back but only two-thirds of contact swing, far dark arm forward only two-thirds; do NOT reverse the arms yet.
Slot 5 PASSING: near bright leg supports, far dark foot just clears ground alongside near ankle. Torso highest below fixed head. Both arms nearly vertical at sides, subtly separated.
Slot 6 UP: near bright leg pushes off behind, far dark leg swings forward past it with foot low. Near bright arm begins small forward swing; far dark arm begins small backward swing.
Preserve first two figures and heads precisely. No hair/clothes added, no labels, no guides, no new elements, no gradients, no crop or resize.
Critical correction: each figure must have exactly TWO arms and TWO legs, no ghost limbs. Slot 4 foreground arm must slope BACK to a hand left of the hip, not cross forward over the torso; one darker far arm lies forward. Slot 5 far foot must pass beside support ankle rather than remain trailing. Slot 6 foreground bright leg is the BACK leg, pushing off on its toes to the LEFT of the body. The darker FAR leg is the FORWARD leg to the RIGHT, foot hovering just above baseline. Do not reuse slot 3 leg pose in slot 6. Replace existing limbs completely where necessary, leaving clean magenta in vacated areas.
Make the four arm silhouettes unmistakably progressive: slot 3 near arm back at 30 degrees from vertical; slot 4 near arm back only 15 degrees from vertical with hand just left of hip; slot 5 near arm vertical; slot 6 near arm forward only 15 degrees from vertical, NOT a full contact swing. Far arms counter-swing. In slot 5 the dark far foot is underneath the hip beside the near support ankle, just barely airborne: its toe is approximately horizontally aligned with the near ankle, not a foot-length behind. Keep steps small.
```

### walk2, attempt 1

Inputs in order: `out/walk1.png`.

Saved result: `out/attempts/walk2-1.png`.

Choice/review: Rejected: contact/up limb roles reverse correctly, but down/passing near bright leg remains planted, breaking support-leg continuity.

Prompt:

```text
Use case: precise-object-edit. EDIT attached out/walk1.png itself, do not recreate a sheet. This is the SECOND HALF of an eight-frame right-facing walk: swap near/far limb roles in walk slots 3-6 while retaining the same figure layout. Preserve figures 1 and 2 exactly. Preserve every head in all slots exactly, including head size, face, position and outline. Preserve dimensions, body type, skin palette, grey-purple underwear, pixel-art style, scale, ground line and flat #FF00FF background. Only replace limbs and very slight body bob below the fixed heads. Exactly two arms and two legs per character, remove original limb wherever replaced.
Near = bright foreground limb from visible shoulder/hip. Far = darker occluded limb. Arms swing opposite same-side legs.
Slot 3 CONTACT: dark FAR leg forward to right with heel on baseline, bright NEAR leg behind to left on toes. Bright NEAR arm swings forward right fully, dark FAR arm back left fully.
Slot 4 DOWN: dark FAR leg supports weight slightly bent under body, bright NEAR leg bends naturally behind as its foot starts lifting. Bright near arm remains forward but has reduced swing, hand closer to hip; far arm moves back toward body. Arm angles distinctly different from slot 3.
Slot 5 PASSING: dark FAR support leg almost straight, bright NEAR foot airborne just beside support ankle, knee only slightly flexed. Both arms hang close to vertical, each hand beside body, no extra arms.
Slot 6 UP: dark FAR leg behind pushing off on toes, bright NEAR leg swings forward past it with foot just above baseline. Bright NEAR arm starts a SMALL backward swing, dark FAR arm small forward swing.
These lead back into walk1 slot 3 with bright near leg forward and near arm back. Source walk1 slot6 far leg forward leads into this sheet slot3 far contact. Modest town walk, no marching/high knees. Keep heads locked, limbs advance each frame, feet low, no text, no extra figures, no other changes.
```

### walk2, attempt 2

Inputs in order: `out/walk1.png`.

Saved result: `out/attempts/walk2-2.png`.

Choice/review: Down support leg improved, passing still plants near bright leg. Retrying for passing continuity.

Prompt:

```text
Use case: precise-object-edit. EDIT attached out/walk1.png itself, do not recreate a sheet. This is the SECOND HALF of an eight-frame right-facing walk: swap near/far limb roles in walk slots 3-6 while retaining the same figure layout. Preserve figures 1 and 2 exactly. Preserve every head in all slots exactly, including head size, face, position and outline. Preserve dimensions, body type, skin palette, grey-purple underwear, pixel-art style, scale, ground line and flat #FF00FF background. Only replace limbs and very slight body bob below the fixed heads. Exactly two arms and two legs per character, remove original limb wherever replaced.
Near = bright foreground limb from visible shoulder/hip. Far = darker occluded limb. Arms swing opposite same-side legs.
Slot 3 CONTACT: dark FAR leg forward to right with heel on baseline, bright NEAR leg behind to left on toes. Bright NEAR arm swings forward right fully, dark FAR arm back left fully.
Slot 4 DOWN: dark FAR leg supports weight slightly bent under body, bright NEAR leg bends naturally behind as its foot starts lifting. Bright near arm remains forward but has reduced swing, hand closer to hip; far arm moves back toward body. Arm angles distinctly different from slot 3.
Slot 5 PASSING: dark FAR support leg almost straight, bright NEAR foot airborne just beside support ankle, knee only slightly flexed. Both arms hang close to vertical, each hand beside body, no extra arms.
Slot 6 UP: dark FAR leg behind pushing off on toes, bright NEAR leg swings forward past it with foot just above baseline. Bright NEAR arm starts a SMALL backward swing, dark FAR arm small forward swing.
These lead back into walk1 slot 3 with bright near leg forward and near arm back. Source walk1 slot6 far leg forward leads into this sheet slot3 far contact. Modest town walk, no marching/high knees. Keep heads locked, limbs advance each frame, feet low, no text, no extra figures, no other changes.
Critical requirement in slots 4 AND 5: the grounded supporting leg is the DARK FAR LEG from hip all the way down to grounded foot. Bright foreground NEAR leg is entirely airborne behind/beside it, with its foot off the ground. In slot 4 draw the bright thigh sloping slightly backward and calf bent with bright foot lifted behind dark support ankle. In slot 5 the bright near knee passes in front of dark support knee and bright foot hovers just beside dark support ankle; do not leave a bright grounded foot. Consistent warm shadow skin, not purple. Reduce slot6 backward arm amplitude to a small swing.
```

### walk2, attempt 3

Inputs in order: `out/walk1.png`.

Saved result: `out/attempts/walk2-3.png`.

Choice/review: Selected: dark far support leg remains planted in down/passing, near foot is airborne in passing, and next near contact follows the up pose. Reviewed walk1 slots 3-6 then walk2 slots 3-6 in order including wraparound. Arm poses change, but walk1 contact/down difference is small, walk1 passing foot remains trailing, and exact pixel invariance is not guaranteed.

Prompt:

```text
Use case: precise-object-edit. EDIT attached out/walk1.png itself, do not recreate a sheet. This is the SECOND HALF of an eight-frame right-facing walk: swap near/far limb roles in walk slots 3-6 while retaining the same figure layout. Preserve figures 1 and 2 exactly. Preserve every head in all slots exactly, including head size, face, position and outline. Preserve dimensions, body type, skin palette, grey-purple underwear, pixel-art style, scale, ground line and flat #FF00FF background. Only replace limbs and very slight body bob below the fixed heads. Exactly two arms and two legs per character, remove original limb wherever replaced.
Near = bright foreground limb from visible shoulder/hip. Far = darker occluded limb. Arms swing opposite same-side legs.
Slot 3 CONTACT: dark FAR leg forward to right with heel on baseline, bright NEAR leg behind to left on toes. Bright NEAR arm swings forward right fully, dark FAR arm back left fully.
Slot 4 DOWN: dark FAR leg supports weight slightly bent under body, bright NEAR leg bends naturally behind as its foot starts lifting. Bright near arm remains forward but has reduced swing, hand closer to hip; far arm moves back toward body. Arm angles distinctly different from slot 3.
Slot 5 PASSING: dark FAR support leg almost straight, bright NEAR foot airborne just beside support ankle, knee only slightly flexed. Both arms hang close to vertical, each hand beside body, no extra arms.
Slot 6 UP: dark FAR leg behind pushing off on toes, bright NEAR leg swings forward past it with foot just above baseline. Bright NEAR arm starts a SMALL backward swing, dark FAR arm small forward swing.
These lead back into walk1 slot 3 with bright near leg forward and near arm back. Source walk1 slot6 far leg forward leads into this sheet slot3 far contact. Modest town walk, no marching/high knees. Keep heads locked, limbs advance each frame, feet low, no text, no extra figures, no other changes.
Critical requirement in slots 4 AND 5: the grounded supporting leg is the DARK FAR LEG from hip all the way down to grounded foot. Bright foreground NEAR leg is entirely airborne behind/beside it, with its foot off the ground. In slot 4 draw the bright thigh sloping slightly backward and calf bent with bright foot lifted behind dark support ankle. In slot 5 the bright near knee passes in front of dark support knee and bright foot hovers just beside dark support ankle; do not leave a bright grounded foot. Consistent warm shadow skin, not purple. Reduce slot6 backward arm amplitude to a small swing.
Highest priority: SLOT 5 must NOT retain its source legs. Completely redraw ONLY its two legs: the visible foreground bright near leg has its knee slightly forward/right, and its calf descends to a small bright airborne foot just RIGHT of the dark supporting ankle. Its sole is a little above ground. The far supporting leg is visibly shadow brown continuously from thigh through shin to the sole planted on the baseline. The foreground bright leg does NOT touch the ground in slot 5. Ensure only two legs. In slot 4 near hand is closer to hip than contact slot3. Slot6 near hand is only slightly behind hip, not full swing.
```

### walk1-hair-short, attempt 1

Inputs in order: `out/walk1.png`, `ref/edit-hair-short.png`.

Saved result: `out/walk1-hair-short.png`.

Choice/review: Selected attempt 1: reference hairstyle applied; target limb poses, faces and uncovered body visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk1.png. Input image 2 ref/edit-hair-short.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-short to all six figures. Do not copy reference body poses. Only add short tousled chestnut-brown hair, large swept pointed locks and warm highlights, exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk1-hair-long, attempt 1

Inputs in order: `out/walk1.png`, `ref/edit-hair-long.png`.

Saved result: `out/walk1-hair-long.png`.

Choice/review: Selected attempt 1: long wavy reference hair applied; target hands, legs and uncovered body visually remain in place. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk1.png. Input image 2 ref/edit-hair-long.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-long to all six figures. Do not copy reference body poses. Only add long loose wavy chestnut-brown hair to waist, broad swept side fringe, layered waves with warm highlights exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk1-hair-tied, attempt 1

Inputs in order: `out/walk1.png`, `ref/edit-hair-tied.png`.

Saved result: `out/walk1-hair-tied.png`.

Choice/review: Selected attempt 1: tied bun design applied; target faces, hands and uncovered body visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk1.png. Input image 2 ref/edit-hair-tied.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-tied to all six figures. Do not copy reference body poses. Only add chestnut-brown hair swept back into a compact high rear bun, segmented swept locks and warm highlights exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk1-outfit-a, attempt 1

Inputs in order: `out/walk1.png`, `ref/edit-outfit-a.png`.

Saved result: `out/walk1-outfit-a.png`.

Choice/review: Selected attempt 1: olive tunic, trousers and boots fully cover torso/legs, sleeves follow target arm poses, hands and faces visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk1.png. Input image 2 ref/edit-outfit-a.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY outfit-a to all six figures. Do not copy reference body poses. Only add the reference outfit: olive green long sleeved belted tunic, brown leather belt with gold rectangular buckle, full olive cloth trousers and brown ankle boots. Full torso and leg coverage; no skin or purple-grey underwear showing on torso or legs. Sleeves follow the EDIT TARGET arms exactly. Trouser legs follow the EDIT TARGET legs exactly from waist into boots.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. Do not add hair. Only clothing-covered pixels may change; preserve face and hands exactly. Dress existing limb poses, never reposition the body to match reference.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk1-outfit-b, attempt 1

Inputs in order: `out/walk1.png`, `ref/edit-outfit-b.png`.

Saved result: `out/walk1-outfit-b.png`.

Choice/review: Selected attempt 1: slate coat, gold scarf and dark cloth trousers match reference; complete torso/leg coverage into boots; target hands and faces visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk1.png. Input image 2 ref/edit-outfit-b.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY outfit-b to all six figures. Do not copy reference body poses. Only add the reference outfit: long slate blue-grey tailored coat with lapels and two gold buttons, mustard-gold wrapped fringed scarf, cream sleeve cuffs, full dark charcoal-purple CLOTH trousers and brown leather ankle boots. Trousers must match the dark cloth of the reference, clearly different from orange skin. Cover torso and legs fully with outfit; no bare torso/leg skin and no grey undergarment visible. Sleeves follow the EDIT TARGET arm poses exactly. Trouser legs follow EDIT TARGET legs from waist into boots. Keep heads bald.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. Do not add hair. Only clothing-covered pixels may change; preserve face and hands exactly. Dress existing limb poses, never reposition the body to match reference.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk2-hair-short, attempt 1

Inputs in order: `out/walk2.png`, `ref/edit-hair-short.png`.

Saved result: `out/walk2-hair-short.png`.

Choice/review: Selected attempt 1: short reference hair; walk2 reversed limb poses, hands and faces visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk2.png. Input image 2 ref/edit-hair-short.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-short to all six figures. Do not copy reference body poses. Only add short tousled chestnut-brown hair, large swept pointed locks and warm highlights, exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk2-hair-long, attempt 1

Inputs in order: `out/walk2.png`, `ref/edit-hair-long.png`.

Saved result: `out/walk2-hair-long.png`.

Choice/review: Selected attempt 1: long wavy reference hair applied; target walk2 limbs and hands visually retained. Small edge/shading differences may remain; pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk2.png. Input image 2 ref/edit-hair-long.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-long to all six figures. Do not copy reference body poses. Only add long loose wavy chestnut-brown hair to waist, broad swept side fringe, layered waves with warm highlights exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk2-hair-tied, attempt 1

Inputs in order: `out/walk2.png`, `ref/edit-hair-tied.png`.

Saved result: `out/walk2-hair-tied.png`.

Choice/review: Selected attempt 1: tied bun reference design, target walk2 limb poses and uncovered body visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk2.png. Input image 2 ref/edit-hair-tied.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY hair-tied to all six figures. Do not copy reference body poses. Only add chestnut-brown hair swept back into a compact high rear bun, segmented swept locks and warm highlights exactly matching reference design.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. No clothing or body edits; only paint hair over existing heads and behind body as appropriate. Keep the entire target body and every hand, arm and leg precisely in place.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk2-outfit-a, attempt 1

Inputs in order: `out/walk2.png`, `ref/edit-outfit-a.png`.

Saved result: `out/walk2-outfit-a.png`.

Choice/review: Selected attempt 1: full olive outfit covers torso and legs into boots; reversed walk2 support/passing poses and hand positions visually retained. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk2.png. Input image 2 ref/edit-outfit-a.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY outfit-a to all six figures. Do not copy reference body poses. Only add the reference outfit: olive green long sleeved belted tunic, brown leather belt with gold rectangular buckle, full olive cloth trousers and brown ankle boots. Full torso and leg coverage; no skin or purple-grey underwear showing on torso or legs. Sleeves follow the EDIT TARGET arms exactly. Trouser legs follow the EDIT TARGET legs exactly from waist into boots.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. Do not add hair. Only clothing-covered pixels may change; preserve face and hands exactly. Dress existing limb poses, never reposition the body to match reference.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```

### walk2-outfit-b, attempt 1

Inputs in order: `out/walk2.png`, `ref/edit-outfit-b.png`.

Saved result: `out/walk2-outfit-b.png`.

Choice/review: Selected attempt 1: slate coat and mustard scarf match reference, full dark cloth trousers into boots, target reversed limb poses retained visually; heads/hands remain in place visually. Pixel identity not measured.

Prompt:

```text
Use case: precise-object-edit. Input image 1 is the EDIT TARGET out/walk2.png. Input image 2 ref/edit-outfit-b.png is DESIGN REFERENCE ONLY. Edit image 1 itself, adding ONLY outfit-b to all six figures. Do not copy reference body poses. Only add the reference outfit: long slate blue-grey tailored coat with lapels and two gold buttons, mustard-gold wrapped fringed scarf, cream sleeve cuffs, full dark charcoal-purple CLOTH trousers and brown leather ankle boots. Trousers must match the dark cloth of the reference, clearly different from orange skin. Cover torso and legs fully with outfit; no bare torso/leg skin and no grey undergarment visible. Sleeves follow the EDIT TARGET arm poses exactly. Trouser legs follow EDIT TARGET legs from waist into boots. Keep heads bald.
Match reference design, colours, shading, outlines and pixel-art style exactly. Preserve target dimensions, canvas, flat #FF00FF backdrop, six figure locations, every head's position and size and face, all limb poses, hands, ground line, body scale, and every uncovered body pixel. Every other pixel of target must stay unchanged. Do not add hair. Only clothing-covered pixels may change; preserve face and hands exactly. Dress existing limb poses, never reposition the body to match reference.
No text, no guides, no extra figures, no crop, no resize, no new pose.
```




## Grey hair redo — BRIEF-grey.md

Built-in image edits, three attempts per requested image (18 total). Every attempt attached the original `out/walk1.png` or `out/walk2.png` as image 1, and the matching existing brown-haired sheet as image 2 for hairstyle shape only. All inputs remained unchanged. Selected outputs and retained attempts were copied byte-for-byte from the image tool. No keying, resizing, recolouring, cropping, compositing, or image post-processing was performed. Pillow was used only to read dimensions and sample pixels for comparison.

### Result and limitations

Six selected sheets are saved under the requested `out/{walk1,walk2}-hair-{short,long,tied}-grey.png` names. All selected sheets are 1744×902. Visual review compared all six heads in each result with the original bald sheet and the hairstyle reference. Hair is visually grey, covers the scalp to the outer outline, and follows the reference designs.

**The strict unchanged-face requirement was not achieved by the image editor within the three-attempt cap.** All candidates have changed eyebrow-region and exposed forehead pixel values; some brow edges and hairline shading also differ. The files are the best available attempts, not pixel-exact compliant results. Exact five-tone achromatic hair and a perfectly uniform #FF00FF background are also not certified. The requested completion marker records completion of this capped attempt-and-selection workflow, not successful pixel-identity validation.

For comparison, six 28×14 eyebrow windows were sampled at (140,202), (453,202), (743,202), (1034,208), (1325,202), (1617,202). Mean absolute RGB channel error (MAE, 0–255 scale) is reported below. These windows may include hair overlap, so the scores supplement visual review and do not prove preservation. Forehead samples use a small window just above each brow, retaining only output pixels visibly in the orange skin colour range. No image was altered to perform these read-only checks.

### Selections

| Output | Attempt | Brow MAE | Forehead MAE | Choice |
|---|---:|---:|---:|---|
| `out/walk1-hair-short-grey.png` | 3 | 17.44 | 30.14 | Closest measured eyebrow match among the correct-size attempts; swept pointed locks and full scalp coverage retained. |
| `out/walk1-hair-long-grey.png` | 2 | 14.78 | 3.17 | Lowest measured eyebrow and exposed-forehead error of the three; broad fringe and long wave silhouette retained. |
| `out/walk1-hair-tied-grey.png` | 3 | 18.06 | 8.93 | Closest measured eyebrow match; compact rear bun and segmented swept locks retained. Attempt 2 has slightly lower sampled forehead error. |
| `out/walk2-hair-short-grey.png` | 3 | 14.05 | 27.94 | Lowest measured eyebrow and sampled forehead errors; pointed locks and scalp coverage retained. |
| `out/walk2-hair-long-grey.png` | 2 | 20.14 | 7.09 | Closest measured eyebrow match and correct dimensions. Attempt 1 changes the brow region more; attempt 3 has a 901-pixel height. Fringe overlap differs locally from the reference. |
| `out/walk2-hair-tied-grey.png` | 2 | 28.03 | 4.32 | Best measured eyebrow match and close exposed-forehead shading; rear bun and swept sections retained. |

### walk1-hair-long-grey, attempt 1

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-long-grey-1.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 20.08; exposed-forehead MAE 4.7. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk1-hair-long-grey, attempt 2

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-long-grey-2.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2351/2352 pixels; eyebrow MAE 14.78; exposed-forehead MAE 3.17. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Targeted correction: the last result repainted the exposed forehead and eyebrows. Keep the source eyebrow dark pixels at exactly their source coordinates and keep the source orange forehead texture exactly. Do not copy the second image's shifted eyebrows or flattened skin shading. Regard source face/body as immutable. Only draw the five grey hair tones. Every hair pixel must have equal R=G=B; no mauve or purple outlines. Match reference silhouette faithfully.
```


### walk1-hair-long-grey, attempt 3

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-long-grey-3.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 22.11; exposed-forehead MAE 3.24. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```


### walk1-hair-short-grey, attempt 1

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-short-grey-1.png`. Not selected. Dimensions: 1744×901. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 18.86; exposed-forehead MAE 24.16. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
```


### walk1-hair-short-grey, attempt 2

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-short-grey-2.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2351/2352 pixels; eyebrow MAE 22.49; exposed-forehead MAE 26.57. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Retry correction: Output MUST be exactly 1744 pixels wide by 902 pixels high, identical to input 1. Preserve all original exposed face pixels without resampling or regeneration. Especially keep eyebrow edges, thickness and coordinates precisely identical to input 1. Do not apply global sharpening, smoothing, colour correction or contrast changes. Add only hair.
```


### walk1-hair-short-grey, attempt 3

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-short-grey-3.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 17.44; exposed-forehead MAE 30.14. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk1-hair-tied-grey, attempt 1

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-tied-grey-1.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 34.15; exposed-forehead MAE 8.21. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk1-hair-tied-grey, attempt 2

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-tied-grey-2.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 20.86; exposed-forehead MAE 6.63. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Targeted correction: the last result repainted the exposed forehead and eyebrows. Keep the source eyebrow dark pixels at exactly their source coordinates and keep the source orange forehead texture exactly. Do not copy the second image's shifted eyebrows or flattened skin shading. Regard source face/body as immutable. Only draw the five grey hair tones. Every hair pixel must have equal R=G=B; no mauve or purple outlines. Match reference silhouette faithfully.
```


### walk1-hair-tied-grey, attempt 3

Inputs in order: `out/walk1.png` (edit target), `out/walk1-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk1-hair-tied-grey-3.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 18.06; exposed-forehead MAE 8.93. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk1.png, the authoritative original bald six-figure sheet. Input image 2, walk1-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```


### walk2-hair-long-grey, attempt 1

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-long-grey-1.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 62.02; exposed-forehead MAE 6.44. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk2-hair-long-grey, attempt 2

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-long-grey-2.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 20.14; exposed-forehead MAE 7.09. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Targeted correction: the last result repainted the exposed forehead and eyebrows. Keep the source eyebrow dark pixels at exactly their source coordinates and keep the source orange forehead texture exactly. Do not copy the second image's shifted eyebrows or flattened skin shading. Regard source face/body as immutable. Only draw the five grey hair tones. Every hair pixel must have equal R=G=B; no mauve or purple outlines. Match reference silhouette faithfully.
```


### walk2-hair-long-grey, attempt 3

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-long.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-long-grey-3.png`. Not selected. Dimensions: 1744×901. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 37.31; exposed-forehead MAE 6.47. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-long.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference long loose waves down to the waist with broad swept fringe hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```


### walk2-hair-short-grey, attempt 1

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-short-grey-1.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 19.21; exposed-forehead MAE 43.54. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk2-hair-short-grey, attempt 2

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-short-grey-2.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 18.41; exposed-forehead MAE 32.97. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Targeted correction: the last result repainted the exposed forehead and eyebrows. Keep the source eyebrow dark pixels at exactly their source coordinates and keep the source orange forehead texture exactly. Do not copy the second image's shifted eyebrows or flattened skin shading. Regard source face/body as immutable. Only draw the five grey hair tones. Every hair pixel must have equal R=G=B; no mauve or purple outlines. Match reference silhouette faithfully.
```


### walk2-hair-short-grey, attempt 3

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-short.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-short-grey-3.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 14.05; exposed-forehead MAE 27.94. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-short.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference short tousled swept pointed locks hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```


### walk2-hair-tied-grey, attempt 1

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-tied-grey-1.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 30.41; exposed-forehead MAE 5.32. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
```


### walk2-hair-tied-grey, attempt 2

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-tied-grey-2.png`. Selected. Dimensions: 1744×902. Eyebrow sample differences: 2351/2352 pixels; eyebrow MAE 28.03; exposed-forehead MAE 4.32. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```


### walk2-hair-tied-grey, attempt 3

Inputs in order: `out/walk2.png` (edit target), `out/walk2-hair-tied.png` (hair shape only).

Retained unprocessed result: `out/attempts/grey/walk2-hair-tied-grey-3.png`. Not selected. Dimensions: 1744×902. Eyebrow sample differences: 2352/2352 pixels; eyebrow MAE 37.2; exposed-forehead MAE 4.25. Exact face preservation failed.

Exact prompt:

```text
Use case: precise-object-edit. IMAGE EDIT of input image 1, walk2.png, the authoritative original bald six-figure sheet. Input image 2, walk2-hair-tied.png, is ONLY a hairstyle SHAPE reference; its altered facial pixels must NOT be copied.
Add the reference swept-back segmented locks in a compact high rear bun hairstyle to ALL SIX figures of image 1: match its exact silhouette, volume, locks, length, and placement. Draw hair using ONLY 5 neutral greys: #252525 charcoal outline, #494949 deep shade, #727272 midtone, #9D9D9D light, #C7C7C7 highlight. No brown, orange, warm or skin-coloured pixels anywhere in the hair, including edges. A hair tie is dark grey. Cover the whole scalp to the head outline with hair; leave no bald strip along the outer head edge.
CRITICAL: Keep image 1's face exactly intact, including its forehead skin shading, eyebrows in their ORIGINAL position and shape, eyes, ears, cheeks, nose, mouth. Treat the original as a locked background and draw only opaque grey hair over it. Where reference fringe or locks overlap skin or ears, draw grey hair over the original; outside actual hair coverage, preserve original pixels exactly. Do not repaint exposed forehead or hairline skin, do not introduce a new skin-coloured hairline, do not move/recolour/redraw eyebrows. Copy no face or skin from image 2. Keep the neck, body, purple-grey underwear, limbs, hands, feet, poses, positions and sizes of image 1 unchanged. Preserve original pixel-art rendering and original 1744x902 canvas with the same flat #FF00FF backdrop. No text, no layout changes, no crop, no resizing, no other edits.
Preservation priority: return an exact 1744 by 902 pixel edit. No global colour or edge changes. Eyebrows and exposed forehead must be copied untouched from IMAGE 1, with no painted hair shadow on the skin. Hair alone may occlude original skin pixels. Never regenerate the exposed face.
Final precision instruction: modify only hair coverage, using image 1's exact underlying raster. Do not change ANY exposed skin pixels. Leave every original eyebrow where it is, even if the grey fringe covers part of it; do not draw eyebrows above or over hair. Preserve exposed forehead shading from image 1. Use purely achromatic R=G=B hair greys, no purple or warm edge colours. Keep the reference hair silhouette and lock positions exact, scalp completely covered. Output original 1744x902 dimensions.
```

