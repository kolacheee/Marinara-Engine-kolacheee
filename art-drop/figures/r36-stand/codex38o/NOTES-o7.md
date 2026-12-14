# o7 notes

## stand

Exactly one built-in image-tool edit attempt was made for o7, standing sheet only. The edit target was `../body-guide-stand.png`; `../../r34-outfits/style-ref-r26.png` was attached as STYLE ONLY. All four requested briefs were read in full. The exact submitted prompt is in `PROMPTS-o7.md` under `o7 stand, attempt 1`.

Saved `o7-stand.png` is the raw tool output, copied without resampling, palette snapping, retouching or any other image changes. SHA-256 comparison confirmed that the saved file is byte-identical to the generated source. Dimensions are 1536×1024, matching the guide. No retry was made, as requested.

### What reads correctly

- Front, right-facing side and back views show a recognizably consistent red pinafore, white rolled blouse sleeves, short green shoulder cardigan and cyan boots. The front pocket is on the front; the back has no pocket. One yellow front closure is visible in front and profile.
- Heads remain bald and featureless; hands and forearms are bare. No props, labels, scenery or floor shadows are visible.
- Overall figure placement and relaxed arm direction remain close to the guide. Garments have readable broad folds.

### Weaknesses / failed constraints

- The head and whole neck were not preserved untouched. The frilled collar visibly covers the neck rather than sitting entirely below it. Head shading and outlines were regenerated. A pixel comparison in each head/neck bounding rectangle found every pixel changed (30,976/30,976 in each rectangle, including its surrounding background); this is not a skin-only measurement, but confirms that none of those regions is an exact copy.
- Pose and placement are approximate, not exact. Hand/forearm contours differ, especially in the side view, and boot silhouettes and footprint placement differ from the original feet. The side head's upper contour also shifts upward relative to the guide. Boot bulk is permitted, but exact foot anchoring cannot be certified from this result.
- The skirt hangs nearly to the ankles rather than clearly ending at mid-calf. This weakens the specified calf-length silhouette.
- The shawl-cardigan reads more like a small shoulder cape or bolero; knitted construction is weakly conveyed. The cardigan partially obscures the pinafore straps.
- Palette compliance fails. The PNG has 72,796 distinct RGB colours, far beyond the permitted swatches and guide skin colours. The most common background colour is RGB (252, 3, 250), not #FF00FF. Only 1 of 1,572,864 image pixels is exactly #FF00FF. The greens are visibly more olive than the prescribed family; the near-black outlines also cannot be treated as exact #24161f throughout.
- The 8×8 block grid is not exact: 0 of 24,576 aligned 8×8 tiles is completely uniform. The image looks pixel-styled at normal viewing size, but has colour variation, softened edge pixels and texture within nominal clusters. It therefore fails the hard-edge, flat-clean-cluster and noise-free requirements at pixel level.

This is the requested single raw attempt, not a fully compliant production sheet. No walk sheets were made.

## walk side

Exactly one built-in image-tool edit attempt was made for this walk-side sheet. All four requested briefs were read in full. Inputs, in order: `../../r34-outfits/body-guide-walk-side.png` as the EDIT TARGET, `o7-stand.png` as the DESIGN reference, and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. The exact submitted prompt is appended to `PROMPTS-o7.md` under `o7 walk side, attempt 1`. The earlier statement that no walk sheets were made describes the standing-sheet run only.

Saved `o7-walk2-side.png` is the raw image-tool result, copied without resampling, palette snapping, retouching or cleanup. SHA-256 comparison confirmed byte identity with the generated source. Dimensions are 1536×1024, matching the guide. No retry or additional image-tool attempt was made.

### What reads correctly

- Four right-facing walk frames show the recognizable red pinafore, white rolled blouse sleeves, short green shoulder shawl-cardigan, yellow front closure and cyan ankle boots. Heads are bald and featureless; hands are bare. No props, labels, ground or floor shadow are visible.
- Secondary motion is visible: the skirt flares backward/left on contact frames 1 and 3 and hangs narrower on passing frames 2 and 4. The rear shawl corner also flicks outward on contacts and settles on passing frames. Contact-to-passing changes visually exceed 16–24 image pixels (2–3 intended art pixels), although the output does not actually obey an exact art-pixel grid. The four skirt contours differ; the two passing shawl contours are much more similar.
- Boots appear to continue into visible ankles or beneath the skirt rather than floating separately. Frame 4's raised far boot is darker and partly occluded by the hem; its shin is largely hidden, so the exact underlying connection cannot be fully inspected.

### Weaknesses / failed constraints

- Heads and whole necks were regenerated, not preserved untouched. The white frill overlaps the lower neck instead of remaining wholly below it. In 160×184 head/neck comparison rectangles at the guide positions, respectively 29,439, 29,440, 29,439 and 29,440 of 29,440 pixels changed. These rectangles include surrounding background; this is not a skin-only measurement, but exact preservation clearly fails.
- Hands and feet are only approximately anchored. Frame 1's forward hand ends left of its guide endpoint, and the boot contours/angles differ from the guide, particularly the bent passing foot in frame 2. Clothing obscures much of the body, so exact underlying silhouette preservation cannot be certified.
- Far-arm and far-leg shading is inconsistent. Frame 4's raised boot is clearly darker, but other far boots and the far forward forearm in frame 3 do not consistently read a full tone darker than their near counterparts.
- The front pocket becomes a broad, nearly face-on patch in contact frames 1 and 3, while it is a narrow profile patch in frames 2 and 4. This creates a rotation/placement inconsistency relative to the standing side-view reference. The shawl reads as a small cape more than a knitted cardigan, and some white sleeve/cuff shapes change bulk between frames.
- The long skirt largely inherits the standing sheet's near-ankle length rather than clearly reading mid-calf. Passing-frame fold motion is less distinct than the contact-to-passing change, and the shawl's passing phases do not clearly demonstrate a separate forward overshoot of 2–3 art pixels.
- Exact palette compliance fails: 87,722 distinct RGB colours occur in the PNG. The most common background colour is RGB (252, 3, 250), not #FF00FF; only 9 pixels are exactly #FF00FF. No pixel is exactly the required outline colour #24161f. The green shawl also looks more olive than the prescribed greens.
- The 8×8 block grid and perfectly flat clusters fail: none of the 24,576 aligned 8×8 tiles is completely uniform. The image is visibly pixel-styled, but contains softened edge pixels and small colour variations inside clusters rather than strictly hard, solid blocks.

This is the requested single raw walk-side attempt, with visible cloth motion but unresolved production constraints. No walk-front or walk-back sheet was made in this run.


## walk front

Exactly one built-in image-tool edit attempt was made for this front walk sheet. The edit target was `../../r34-outfits/body-guide-walk-front.png`, with `o7-stand.png` attached as the DESIGN reference and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. All four requested briefs were read in full. The exact submitted prompt is recorded in `PROMPTS-o7.md` under `o7 walk front, attempt 1`.

Saved `o7-walk2-front.png` is the raw 1536×1024 tool output. SHA-256 comparison confirmed that the saved file is byte-identical to the generated source. No resampling, palette snapping, retouching, cleanup or retry was performed.

### What reads correctly

- Four front-facing walk frames carry the same recognizable red pinafore, centred front patch pocket, white rolled sleeves, cropped green shawl-cardigan, one yellow central closure and cyan ankle boots. Bare hands and bald, featureless heads remain recognizable; there are no props, labels, scenery or floor shadows.
- The skirt has substantial secondary motion: leftward flare in frame 1, a more vertical drape in frame 2, rightward flare in frame 3 and a different settled hem in frame 4. The contact-frame skirt silhouette changes visibly exceed 16–24 image pixels (2–3 intended art pixels). This is a visual assessment; the output does not actually obey the block grid.
- Boots appear connected to exposed shins or continue into the skirt rather than floating separately. Passing-frame shins are largely hidden by the hem, so their full anatomical connection cannot be checked visually.

### Weaknesses / failed constraints

- Heads and whole necks were regenerated, not preserved untouched. The high white collar visibly covers the neck, repeating the standing reference's problem instead of sitting entirely below the guide's exposed neck. In four 168×176 head/neck bounding rectangles, changed pixels versus the guide were 29,568, 29,567, 29,568 and 29,567 of 29,568 respectively. These rectangles include surrounding background; this is not a skin-only measurement.
- Body anchoring is approximate. Hand/forearm outlines and their endpoints differ from the guide, and boots change the original foot contours and anchors. In particular, frame 3 exaggerates the raised/back-leg appearance beneath the lifted skirt. Exact guide silhouette and foot placement are not preserved.
- Shawl edges remain very similar across frames. Their slight flick does not convincingly meet the required 2–3-art-pixel secondary-motion threshold. The skirt moves strongly, but the shawl still reads relatively frozen.
- Far-limb darkness is inconsistent. Some boots and exposed shins are visibly darker, but far sleeves and arms do not consistently read one full coded tone darker; exact palette-tone separation fails with the off-palette output.
- Skirt length and construction read close to the standing design, but much of the hem is nearer ankle length than clearly mid-calf, and the dramatic contact folds make the apparent length vary. Knitted construction remains weakly conveyed; the upper layer reads more like a small cape/bolero.
- Exact palette compliance fails: 97,228 distinct RGB colours. The most common background colour is RGB (252, 3, 250), not #FF00FF; only 3 of 1,572,864 image pixels are exactly #FF00FF. There are zero exact #24161f outline pixels. Greens remain more olive than the prescribed family.
- Exact 8×8-grid and flat-cluster compliance fails: 0 of 24,576 aligned 8×8 tiles is completely uniform. The image has pixel-like stepped shapes at viewing size, but fine colour variation and softened/irregular edge pixels remain. It is not a noise-free, hard-grid production asset.

This is the requested single raw front-sheet attempt with documented failures, not a fully compliant accepted production sheet.

## walk back

Exactly one built-in image-tool edit attempt was made for this back walk sheet, after reading all four requested briefs in full. Inputs in order: `../../r34-outfits/body-guide-walk-back.png` as EDIT TARGET, `o7-stand.png` as the exact DESIGN reference, and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. The exact submitted prompt is appended to `PROMPTS-o7.md` under `o7 walk back, attempt 1`.

Saved `o7-walk2-back.png` is the raw 1536×1024 image-tool result. SHA-256 comparison confirmed byte identity with the generated source. No resampling, palette snapping, retouching, cleanup or retry was performed. Only the back sheet was generated in this run.

### What reads correctly

- Four back-facing frames carry the recognizable red pinafore, white rolled blouse cuffs, short green shoulder shawl-cardigan and cyan ankle boots. The front pocket and front button correctly remain out of view. Heads are bald and featureless; hands are bare. No props, labels, scenery, ground or floor shadows are visible.
- Strong skirt secondary motion is visible: a leftward flare in frame 1, a centred drape in frame 2, a rightward flare in frame 3 and a somewhat different centred hem in frame 4. Contact-to-passing skirt changes visibly exceed 16–24 image pixels (2–3 intended art pixels). Shawl outer corners also visibly flick left on frame 1 and right on frame 3 relative to the passing frames, approximately meeting that threshold at the outer tips. These are visual assessments, not proof of an exact art-pixel displacement, because the output does not obey the grid.
- Boots visually continue into exposed ankles or under the hem rather than appearing as isolated floating pieces. Most passing-frame shin connections are hidden by the long skirt, so their full anatomical attachment cannot be verified.

### Weaknesses / failed constraints

- The head and whole neck were regenerated rather than preserved untouched. The white frill covers the lower neck instead of sitting entirely below it on the torso. All 30,912 pixels changed in each of four 168×184 head/neck comparison rectangles at the guide positions. Those rectangles include surrounding background; this is not a skin-only measurement, but exact preservation fails.
- Body, hands and feet are only approximately anchored. The bent arm in contact frame 1 extends farther down than the guide, and frame 3's opposite bent arm also shifts downward. Boot contours, foot angles and endpoints differ from the guide; the raised/back-foot depiction is simplified. Clothing hides most of the torso and legs, preventing full inspection of the underlying silhouette.
- The passing-frame shawls in frames 2 and 4 are nearly identical. Their separate settling/lag motion does not convincingly differ by 2–3 art pixels. The skirt motion is much stronger than the shawl animation, and the large contact flares make the apparent hem length vary.
- Far-arm darkness reads clearly in the contact frames, but far-leg/boot darkness is inconsistent, and the passing arms do not consistently show one full tone of separation. Exact coded-tone separation is not achieved.
- The skirt is closer to ankle length over much of its hem than clearly mid-calf, inheriting the standing reference's length issue. The cropped upper garment reads more like a small cape/bolero than a knitted cardigan; broad bands convey folds but little knitted construction.
- Exact palette compliance fails: the PNG contains 99,592 distinct RGB colours. Its most common colour is RGB (252, 4, 250), not #FF00FF; only 2 of 1,572,864 pixels are exactly #FF00FF. There are zero exact #24161f outline pixels. Greens also appear more olive than the prescribed family.
- Exact 8×8-grid and flat-cluster compliance fails: 0 of 24,576 aligned 8×8 tiles is completely uniform. Shapes look pixel-styled at normal viewing size, but fine colour variation and softened/irregular edges remain. The sheet is not a strictly hard-edged, noise-free production asset.

This is the requested single raw back-sheet attempt, with visible cloth motion and documented failures, not a fully compliant accepted production sheet.


## Reviewed by the round runner (Claude)

All four sheets accepted on attempt 1: calf-length red pinafore with front pocket, white blouse with high frilled collar and sleeves rolled to the elbow, cropped green knitted shawl closed with one metal button, cyan ankle boots. Walk: skirt sways clearly, shawl edges move a little. Weaknesses: the blouse is only visible at collar and rolled cuffs; the shawl edges barely flick (the skirt carries the motion); the side view shows the pinafore strap and pocket slightly differently from the stand sheet.
