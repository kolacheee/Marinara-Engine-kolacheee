# short-o7

## stand

Exactly one built-in image-tool edit attempt was made. Saved `short-o7-stand.png` is the raw result, copied byte-for-byte without resizing, palette snapping, retouching or cleanup. No retry was made. The exact submitted prompt is appended in `PROMPTS-short-o7.md` under `short-o7 stand, attempt 1`.

Read in full: `BRIEF10-bodies.md`, `BRIEF8-outfits.md`, this folder's `BRIEF.md`, `../r34-outfits/BRIEF.md`, and `../r34-outfits/BRIEF-walk2.md`. Inputs were `bodytypes/body-guide-short-stand.png` (edit target), `codex38o/o7-stand.png` (design), and `../r34-outfits/style-ref-r26.png` (style only). Scope was short/o7/standing only.

### Observed strengths

- The 1536×1024 canvas contains front, right-facing side and back views, with the short guide's approximate overall height and placement. Heads remain bald and featureless; hands are bare. No props, floor, ground shadow or visible cell-edge clipping.
- The recognizable design is retained: red pinafore, front patch pocket, white rolled sleeves, cropped green shawl-cardigan, one yellow front fastening, and cyan ankle boots. The side fastening faces right/front; the back has the curved shawl folds without a front pocket or button.
- The skirt hangs with broad downward folds and the cropped bodice helps convey the shorter proportions.

### Weaknesses / failed constraints

- Head and whole neck are NOT untouched. The skin shading and pixel contours were regenerated. The white frill occupies part of the original neck region, despite the prompt requiring it to sit below the whole neck. This is a material failure of the edit target lock.
- Exact pose/hand/foot registration is not certified. Visual comparison shows the side hand extending lower than in the guide, changed hand shapes, and boots altering the original foot silhouettes. The overall anchors are close, but this is not an exact clothing-only overlay.
- Exact coded palette fails. The raw RGB image contains 69,849 distinct colours; only 1 of 1,572,864 pixels exactly matches the union of the specified coded colours and the guide's original colours. The visible colour-family assignments are recognizable, but the hex values are not preserved, including the outline.
- Background is visually magenta but is neither flat nor exact #FF00FF. There are zero exact #FF00FF pixels. Its most common RGB value is (251, 3, 250), with many nearby variations.
- Strict 8×8 grid and clean flat clusters fail: none of the 24,576 aligned 8×8 blocks is completely uniform. Close inspection shows small colour variations and softened/textured cluster edges instead of perfectly hard, flat blocks.
- Reference details are approximated rather than copied exactly: the rolled cuffs, shawl fold boundaries, front pocket proportions and skirt fold pattern differ. The skirt hem also reads relatively low, closer to the boot tops than a clearly mid-calf hem.

This is the requested single raw attempt, not a fully compliant accepted sprite. No corrections were performed because the run was limited to one image-tool attempt and an unchanged raw output.

### Verification

- Raw generated file and saved deliverable are byte-identical.
- SHA-256: `cc4d207d23b3a40259082c3844d16d54ce7c008270a76891124b4f584539490e`.
- Direct RGB comparison in front/side/back head-and-neck bounding regions found every original non-background pixel changed (22,336 / 19,328 / 22,144 respectively). These rectangular checks also include adjacent body pixels; they establish failure of exact preservation, not a precise anatomical neck mask.

## walk side

Exactly one built-in image-tool edit attempt was made for this sheet. Saved `short-o7-walk2-side.png` is the raw 1536×1024 result, copied byte-for-byte without resizing, palette snapping, retouching or cleanup. No retry was made. The exact submitted prompt is in `PROMPTS-short-o7.md` under `short-o7 walk side, attempt 1`.

Read in full: `BRIEF10-bodies.md`, `BRIEF8-outfits.md`, this folder's `BRIEF.md`, `../r34-outfits/BRIEF.md`, and `../r34-outfits/BRIEF-walk2.md`. Attached inputs: `bodytypes/body-guide-short-walk-side.png` (edit target), `out/short-o7-stand.png` (design), and `../r34-outfits/style-ref-r26.png` (style only). Scope: short/o7/walk side only.

### Observed strengths

- Four right-facing walk frames retain the approximate guide placement and short proportions. Heads are bald and featureless; hands are bare. No props, floor, ground shadow, or visible cell-edge clipping.
- Recognizable outfit continuity: red pinafore, white rolled blouse cuffs and frill, cropped green shawl-cardigan, yellow front fastening, front pocket on the right/anterior side, and cyan boots.
- Secondary motion is visibly present: contact-frame skirts flare left/back, while passing-frame skirts hang more vertically. Shawl rear edges extend backward on contact and settle on passing. The large contact-to-passing displacements clearly exceed roughly 16–24 image pixels.

### Weaknesses / failed constraints

- Head and whole neck are NOT untouched. The model regenerated their contours and shading, and the white collar covers original neck area. Direct comparison in each cell's y=328–495 head/upper-neck region found every original non-magenta pixel changed: 19,776 / 19,328 / 19,584 / 19,328 respectively. These bounding-region checks are not precise anatomical masks.
- Exact body, hand and foot registration fails or remains unverified. Hands and exposed arms were redrawn with altered shapes, and boots change the foot silhouettes; the broad poses remain recognizable but this is not an exact clothing-only overlay.
- Far-limb contrast is inconsistent. In particular, frame 3's forward-reaching far arm is rendered light rather than clearly one full tone darker. Far boots are darker in some frames, but this is not consistent across the cycle.
- Lifted boots visually meet the skirt/leg area rather than floating in open magenta, but the passing-frame bent shins are largely hidden by the long skirt. Their anatomical attachment cannot be confidently verified.
- Contact versus passing motion is strong, but the two passing shawl shapes are very similar. The required 2–3-art-pixel difference for every loose element across all four frames is not established; frame 4's shawl overshoot is subtle.
- Design details are approximated: pocket size and visibility vary, shawl folds and cuffs change, and boots read taller than the standing reference's ankle boots. Some hem areas remain close to the boots instead of reading clearly calf-length.
- Exact coded palette fails: the raw RGB image contains 94,608 distinct colours. Only 25 of 1,572,864 pixels exactly match the union of the prescribed coded colours and original guide colours. Outline and garment colours visually approximate the families but do not preserve the required hex values.
- The background is visually magenta but is neither flat nor exact #FF00FF: only 17 pixels are exact magenta; the most common RGB value is (251, 4, 250).
- Strict aligned 8×8 blocks and flat clean clusters fail: none of the 24,576 aligned 8×8 blocks is completely uniform. Fine colour noise and softened edges remain in the raw rendering.

This is the requested single raw attempt, not a fully compliant accepted sprite. No corrections were performed because this run was limited to one image-tool attempt and an unchanged raw output.

### Verification

- Saved deliverable and original generated file are byte-identical.
- SHA-256: `b6e9122a9aa53f9a7d9ff6a0c46e07c6494025246c3697fee4319d83ef857361`.

## walk front

Exactly one built-in image-tool edit attempt was made for this sheet. `short-o7-walk2-front.png` is the raw 1536×1024 result, copied byte-for-byte without resizing, palette snapping, retouching or cleanup. No retry was made. The exact submitted prompt is appended in `PROMPTS-short-o7.md` under `short-o7 walk front, attempt 1`.

Read in full: `BRIEF10-bodies.md`, `BRIEF8-outfits.md`, this folder's `BRIEF.md`, `../r34-outfits/BRIEF.md`, and `../r34-outfits/BRIEF-walk2.md`. Attached inputs: `bodytypes/body-guide-short-walk-front.png` (edit target), `out/short-o7-stand.png` (design), and `../r34-outfits/style-ref-r26.png` (style only). Scope: short/o7/front walk only.

### Observed strengths

- Four front-facing walk frames retain the recognizable red pinafore, centred front patch pocket, white rolled sleeves, cropped green shawl with one yellow centre button, and cyan ankle boots. No added props, hair, face, hat, floor or floor shadow; no visible clipping at cell edges.
- The skirt has conspicuous secondary motion: leftward flare in frame 1, a centred hang in frame 2, rightward flare in frame 3 and a different centred fold/hem in frame 4. Contact-frame skirt silhouette changes visibly exceed 16–24 image pixels (2–3 nominal art pixels). This is not a frozen skirt repeated four times.
- Lifted boots in frames 2 and 4 visually meet the skirt/leg region rather than floating in a separated magenta gap, although the connecting shins are concealed and not clearly articulated.

### Weaknesses / failed constraints

- Heads and whole necks are NOT untouched. The model regenerated their skin shading, contours and outlines. The white collar occupies original lower-neck pixels, despite the prompt requiring it below the whole neck. The neckline is close, but neck preservation fails.
- Exact guide registration fails. Hands were redrawn and vary in shape/extent. In particular, frame 1's screen-left boot has been lowered relative to the guide's screen-left foot; the original difference between its two foot heights is reduced. Boot volumes also alter original foot silhouettes. Similar approximate placement elsewhere is not evidence of pinned anatomy.
- Far-limb shading is inconsistent. In contact frames 1 and 3, the darker boots appear on the opposite screen side from the guide's darker legs. The bare forearms and cuffs also do not clearly preserve the required one-full-tone far-arm contrast. Do not treat this as verified depth ordering.
- The skirt visibly moves, but the shawl's upper folds and front ends remain very similar across frames; a 2–3-art-pixel secondary-motion change is not established for all shawl edges or every adjacent frame. The forward-knee/rear-leg relationship of the lifted hem is not reliably matched to the guide.
- Reference details are approximate: the button is rounder, collar frill simplified, pocket proportions and skirt fold topology changed. The pocket and fastening remain centred, but this is not an exact reproduction of every detail.
- Exact palette fails: 91,996 distinct RGB colours; only 5 of 1,572,864 pixels exactly match the union of the specified palette and the original guide colours. The visible colour-family assignments are recognizable, but exact hex colours, including the outline, are not maintained.
- The background is visually magenta but is neither flat nor exact #FF00FF: only 2 pixels match #FF00FF. The most common RGB value is (251, 4, 250), present in 230,427 pixels.
- Strict 8×8 grid / flat clusters fail: 0 of 24,576 aligned 8×8 blocks are completely uniform. Close inspection shows small colour variations and softened/textured edges instead of perfectly hard flat blocks.

This is the requested single raw attempt, not a fully compliant accepted sprite. No corrections were performed because this run required exactly one image-tool attempt and unchanged raw output.

### Verification

- Saved deliverable and original generated PNG are byte-identical.
- SHA-256: `3f92aafd8c0370d332e2c3100ba76859d10144990958b16aa541bceff30469c1`.
- In four head/neck bounding regions (local cell x=104..279, y=328..495), unchanged original non-background pixels were respectively 1/21,824, 0/21,504, 0/21,760, and 0/21,504. These rectangular regions include some adjacent shoulder pixels; they demonstrate failure of exact preservation, not a precise anatomical neck mask.

## walk back

Exactly one built-in image-tool edit attempt was made for this sheet. `short-o7-walk2-back.png` is the raw 1536×1024 result, copied byte-for-byte without resizing, palette snapping, retouching or cleanup. No retry was made. The exact submitted prompt is appended in `PROMPTS-short-o7.md` under `short-o7 walk back, attempt 1`.

Read in full: `BRIEF10-bodies.md`, `BRIEF8-outfits.md`, this folder's `BRIEF.md`, `../r34-outfits/BRIEF.md`, and `../r34-outfits/BRIEF-walk2.md`. Attached inputs: `bodytypes/body-guide-short-walk-back.png` (edit target), `out/short-o7-stand.png` (design), and `../r34-outfits/style-ref-r26.png` (style only). Scope: short/o7/back walk only.

### Observed strengths

- Four back-facing frames retain the recognizable red pinafore, white rolled blouse cuffs, cropped green shawl with curved back folds, and cyan boots. The front pocket and front button correctly remain hidden. Heads are bald and featureless, hands bare; no props, floor, floor shadow or visible cell-edge clipping.
- Skirt motion is conspicuous: frame 1 flares left, frame 2 hangs centrally, frame 3 flares right, and frame 4 has a different central hem/fold shape. The contact-frame lateral skirt displacement clearly exceeds 16–24 image pixels (2–3 nominal art pixels).
- Boots visually meet exposed lower-leg or skirt regions rather than floating in a separate magenta gap, although the covered shin anatomy is not fully verifiable.

### Weaknesses / failed constraints

- Heads and whole necks are NOT untouched. The model regenerated their contours and shading; the white collar occupies original lower-neck area. The neckline is close, but preservation of the whole original neck fails.
- Exact body, hand and foot registration fails. Hands and exposed arms were redrawn with altered outlines. Frame 1's screen-left foot/boot extends substantially lower than the guide's raised screen-left foot, reducing the original height difference between its feet. Frame 4's screen-left boot also extends below its guide foot. These are approximate poses, not an exact clothing-only overlay.
- The far-leg shading is not reliably matched to the guide: frame 1's screen-right boot is darker although the guide's darker leg is on screen left. Some far arms are visibly darker, but consistent one-full-tone depth ordering across all limbs and frames is not established.
- The skirt moves strongly, but the shawl's curved folds and lower corners remain nearly repeated across the four frames. The required 2–3-art-pixel secondary motion is not established for the shawl. Passing frames 2 and 4 also have much smaller skirt differences than the contact frames.
- Anatomical attachment of lifted feet is not fully verifiable because the long skirt conceals much of each shin. No isolated boot is visible, but this is not proof of correct guide-matched leg connections.
- Outfit detail fidelity is approximate: shawl folds, cuff shapes and skirt fold topology differ from the stand reference; the flared hems reveal a dark underside. The low skirt hem remains closer to boot height than a clearly calf-length silhouette.
- Exact coded palette fails: 99,020 distinct RGB colours; only 22 of 1,572,864 pixels exactly match the union of the prescribed coded colours and original guide colours. Garment colour families are recognizable, but required hex values, including the outline, are not preserved.
- Background is visually magenta but neither flat nor exact #FF00FF. Only 2 pixels exactly match #FF00FF; the most common RGB value is (251, 4, 250), present in 228,969 pixels.
- Strict aligned 8×8 grid and flat clean clusters fail: 0 of 24,576 aligned 8×8 blocks are completely uniform. Fine colour noise and softened/textured edges remain in the raw image.

This is the requested single raw attempt, not a fully compliant accepted sprite. No corrections were performed because this run required exactly one image-tool attempt and unchanged raw output.

### Verification

- Saved deliverable and original generated PNG are byte-identical.
- SHA-256: `09fa317f09080c71d1f090eee56a69df74c6e29d1a159a5ceef9ad40eb817915`.
- In four head/neck bounding regions (local cell x=104..279, y=328..495), unchanged original non-background pixels were respectively 2/22,272, 0/21,824, 1/22,400 and 0/21,824. These rectangular regions include adjacent shoulder pixels; they demonstrate failure of exact preservation, not a precise anatomical neck mask.


## Accepted by the round runner (Claude)

All four sheets attempt 1, checked against the short guides and the design reference: same outfit in every view and frame, head and neck bald, feet on the guide, loose cloth visibly moves between walk frames. An independent QC pass follows (qc/).


## Round runner after the independent QC pass (qc/bodies-batch1.md)

All attempt 1 (QC: accept with fixes): side and back heads slightly redrawn (paste guide head); the lifted boot in front/back walk frames should rise 3-4 art px; the front boot in the side walk drop 1 art px.
