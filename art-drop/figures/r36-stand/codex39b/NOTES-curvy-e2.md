# curvy-e2

## stand

Exactly one built-in image-tool edit attempt was made. Saved `curvy-e2-stand.png` is the raw result, copied byte-for-byte from the tool output; SHA-256 comparison confirmed equality. No resizing, palette snapping, cleanup, compositing or second attempt was performed. Canvas is 1536 × 1024. The exact submitted prompt is in `PROMPTS-curvy-e2.md` under `curvy-e2 stand, attempt 1`.

Inputs: `../bodytypes/body-guide-curvy-stand.png` as edit target and `../../r34-outfits/style-ref-r26.png` as style only. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Only e2 on the curvy body, standing sheet, was attempted.

The result visibly includes a red layered robe with long hanging sleeves and pointed hems, blue under-gown, cyan belt with green leaf motifs and yellow collar clasp. The narrow waist and fuller chest/hips read through the clothing. Front, right-facing side and back remain in broadly the guide locations. Hands are bare; heads are bald and faceless. There are no props or visible ground shadows, and no apparent cell-edge clipping.

Weaknesses / failed requirements:

- The coded palette is not exact. The RGB image contains 73,762 unique colours; 1,572,776 of 1,572,864 pixels fall outside the union of the specified palette, outline/background and original guide colours. The most frequent background-like colour is RGB (251, 3, 250), not #FF00FF. The magenta field contains colour variation.
- The image is not a strict flat 8×8 block-grid rendering: all 24,576 aligned 8×8 blocks contain multiple RGB values. Contours look broadly pixelated, but there is fine texture and softened variation within nominal blocks, particularly in the folds, belt and skin. Outlines are visually dark but not reliably the exact #24161f.
- Head pixels were regenerated rather than preserved unchanged. In fixed 160×144 head rectangles at the guide locations, changed RGB pixels are 23,014/23,040 (front), 23,022/23,040 (side) and 23,022/23,040 (back). These counts include background within each rectangle; they establish failure of exact preservation, not a measure of head displacement. Head silhouettes remain broadly similar but skin shading is visibly changed. The whole-neck untouched requirement is also not reliably met: the red collar and dark outline crowd the neck base, particularly in side/back views.
- Hands and feet remain approximately aligned visually, but their shapes/shading have changed; exact pixel-level pose preservation is not achieved. The front and back hands are redrawn as smaller rounded clusters. No claim of exact guide registration is made.
- The collar clasp reads as a chunky paired gold fastener in front rather than a particularly thin clasp. Its side representation is a single gold block. Belt motifs and layered hems are broadly consistent across views, but the tiny leaf details and fold/panel construction are not perfectly traceable from view to view.

This raw attempt is retained as requested, with the above failures documented. It does not fully satisfy the strict palette, grid and unchanged-guide requirements. No retry was made because this run was limited to exactly one image-tool attempt.


## walk side

Exactly one built-in image-tool edit attempt was made for curvy-e2, Step 2, walk side only. Saved `curvy-e2-walk2-side.png` is the raw 1536 × 1024 result, copied byte-for-byte from the tool output. Byte equality was verified; SHA-256: `ded2eb7523cd7f28c4faf81d9ee61a47386ac2fc8eff67d67a730fccaf5f4cb9`. No resizing, palette snapping, cleanup, compositing or retry was performed.

Inputs: `../bodytypes/body-guide-curvy-walk-side.png` as EDIT TARGET, `curvy-e2-stand.png` as DESIGN reference, and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. The exact submitted prompt is appended to `PROMPTS-curvy-e2.md` under `curvy-e2 walk side, attempt 1`.

Observed strengths:
- All four right-facing frames retain the recognisable red layered pointed robe, blue under-gown, cyan belt with green leaf motifs and forward yellow neckline clasp. Heads remain bald and faceless; hands are bare. No props, floor or floor shadow are visible.
- Secondary motion is visibly present: contact frames 1 and 3 flare the red panels backward/left, while passing frames 2 and 4 let them drop. The silhouette changes clearly exceed 16–24 image pixels (2–3 nominal art pixels). Passing frames have different lower-gown folds and foot exposures, though their upper sleeve silhouettes are very similar.
- A background-threshold check gives lowest foreground rows of 887, 871, 863 and 887 for frames 1–4, exactly matching the guide's corresponding overall lowest rows. Frame 1 preserves the higher forward-foot region (bottom 855) versus the rear-foot region (bottom 887). This is an extent check, not proof that every individual foot pixel is pinned.
- Nothing appears clipped at a cell edge. Frame 3's trailing cloth comes close: its foreground starts at x=776, only 8 pixels inside its cell. Feet appear connected to their legs beneath the gown; the passing-frame connections are partly obscured by fabric.

Weaknesses / failed requirements:
- Exact coded colours and flat magenta fail. There are 87,796 unique RGB colours; 1,572,833 of 1,572,864 pixels fall outside the specified palette plus the original guide colours. The most frequent background-like colour is RGB (252, 3, 250), not #FF00FF. Background and clothing contain subtle colour variation; the outline is not reliably exact #24161f.
- The strict 8×8 grid fails: all 24,576 aligned 8×8 blocks contain multiple RGB values. Broad shapes look pixelated, but softened edges and fine texture remain within the nominal blocks.
- Head and neck pixels were regenerated rather than copied unchanged. In fixed head-area rectangles (168 × 152, y=280–431), changed RGB pixels are 25,535, 25,523, 25,535 and 25,531 of 25,536 for frames 1–4. These counts include background inside the rectangles and establish failure of pixel preservation, not a displacement measure. The red neckline crowds the original neck-base area; whole-neck preservation cannot be claimed.
- Far-limb shading is inconsistent. In frame 1 the forward/far foot reads almost as light as the near foot. In frame 3 the forward/far sleeve is dark, but its bare hand reads too light. A consistent one-full-tone distinction is not achieved across all exposed limbs.
- Arms, hands and feet are redrawn rather than exactly retained. Frame 3's near hand reads as a small isolated-looking skin patch at the hanging sleeve, and the passing-frame hands are compact rounded blocks. The overall guide poses are recognisable, but exact hand endpoints, arm contours and every sole pixel are not certified by the extent measurements above.
- The leaf motifs and layered folds vary in shape across frames; the broad outfit remains consistent, but tiny details are not exact copies of the standing design. The blue under-gown bunches into angular masses around the contact strides. Frame 3's near hanging sleeve and robe panels overlap enough to weaken separation of the arm from the garment.
- Frames 2 and 4 show similar upper-body cloth, so the intended distinct forward overshoot is less convincing there than the strong contact-versus-passing hem motion.

This single raw attempt is retained as requested. It does not fully meet the exact palette, grid, unchanged head/neck or strict limb-pinning requirements. No second image-tool attempt was made.


## walk front

Exactly one built-in image-tool edit attempt was made for this sheet. Saved `curvy-e2-walk2-front.png` is the raw 1536 × 1024 RGB output, copied byte-for-byte; no resizing, palette snapping, cleanup, compositing or retry was performed. SHA-256: `78048133808bf0aac6b6a7b68eeaa06d0c294e0387a1b9e9360cf0a986ecd5fc`. The exact submitted prompt is appended in `PROMPTS-curvy-e2.md` under `curvy-e2 walk front, attempt 1`.

Inputs: `../bodytypes/body-guide-curvy-walk-front.png` as edit target, `curvy-e2-stand.png` as DESIGN reference, and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. Only e2 on the curvy body, step 2 walk front, was attempted in this run.

The four figures retain the red layered robe, hanging red sleeves, blue under-gown, cyan belt with green leaf motifs and paired yellow neckline clasp. Heads remain bald and faceless, hands and feet are bare, and there are no props or visible floor shadows. The lower robe visibly flares left in frame 1 and right in frame 3, with more centred passing frames and altered blue hem openings. The loose cloth is visibly animated rather than duplicated. No apparent cell-edge clipping: approximate foreground x bounds per frame are 34–327, 432–703, 824–1095 and 1209–1479.

Weaknesses / failed requirements:

- Exact palette and background requirements fail. The output has 109,004 unique RGB colours. 1,572,825 of 1,572,864 pixels fall outside the specified palette plus all original guide colours. The most frequent background-like colour is RGB (252, 3, 250), not #FF00FF. Near-black contours are not reliably exact #24161f.
- The 8×8 block grid is not exact: all 24,576 aligned 8×8 blocks contain multiple RGB values. Nominally pixelated shapes contain fine tonal variation and softened edges, including the magenta field, skin and fabric. This fails the flat clean no-noise requirement despite readable larger clusters.
- Heads were regenerated, not copied unchanged. Within y=280–415, comparing only original guide foreground pixels, changed counts are 16,192/16,192, 15,999/16,000, 16,192/16,192 and 16,000/16,000. These measure colour changes, not displacement. Neck shading and collar contact are also redrawn; exact preservation of the whole neck is not achieved. The neckline is close to the neck base without a conspicuously long bare-neck gap.
- Arms and hands are not precisely pinned. The generated hand shapes and exposed extents differ from the guide; the output hands are clustered at nearly the same height across the four frames, losing some of the guide's contact-versus-passing variation. Sleeve/upper-body shapes are also very similar across frames. No claim of exact shoulder, arm or hand registration is made.
- The overall lowest foreground rows are 879, 887, 879 and 887, matching each guide figure's lowest row and staying within y=887. Contact frames preserve the unequal foot-height ordering visually. However, the feet are redrawn, with different exposed shapes and changed coverage by the gown. In frame 2, the lower-left half-cell foreground reaches y=837 versus guide y=831; this threshold check includes fabric and does not isolate a foot sole. Exact individual foot/sole preservation therefore cannot be certified. The raised feet appear to meet the gown without a magenta detachment gap, but the covered shins prevent direct verification of their full anatomical connections.
- Far-arm and far-leg one-tone-darkening is not consistently legible: sleeves use similar shading and most leg anatomy is hidden by the blue gown. The requested full-tone separation is not demonstrated reliably.
- Hem motion is clear, especially between contact frames, but 16–24px movement is not independently established for every hanging sleeve tip or every adjacent pair of frames. The fitted upper robe and belt remain nearly identical. Fine leaf motifs, sleeve folds and panel outlines are redrawn rather than exactly traceable copies of the standing design.

Retained unchanged as the single requested attempt. The sheet does not fully meet the strict guide-pinning, unchanged-head/neck, exact palette or exact grid requirements. No second image-tool attempt was made.

## walk back

Exactly one built-in image-tool edit attempt was made for curvy-e2, Step 2, walk back only. Saved `curvy-e2-walk2-back.png` is the raw 1536 × 1024 result, copied byte-for-byte from the tool output. Byte equality was verified; SHA-256: `5d6785cb733222dbaeb80f8f0d2512a4dcf345d3b7a648939191576b9ed4bb94`. No resizing, palette snapping, cleanup, compositing or retry was performed.

Inputs: `../bodytypes/body-guide-curvy-walk-back.png` as EDIT TARGET, `curvy-e2-stand.png` as DESIGN reference, and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md were read in full. The exact submitted prompt is appended to `PROMPTS-curvy-e2.md` under `curvy-e2 walk back, attempt 1`.

Observed strengths:

- All four back-facing figures retain the red layered robe, hanging red sleeves, pointed central back panel, blue under-gown and cyan belt with green leaf motifs. The front yellow clasp is correctly absent from the back view. Heads are bald and faceless. There are no props or visible floor shadows.
- Loose lower panels visibly change: frame 1 flares left, frame 3 shifts toward the right, and passing-frame hems and exposed feet differ. Several hem silhouettes move by more than 16–24 image pixels (2–3 nominal art pixels). The sheet is not four identical frozen robe silhouettes.
- The thresholded overall lowest foreground rows are 887, 879, 887 and 879, matching the guide for each figure. No figure extends below y=887. Unequal foot heights remain visible and no obvious magenta gap detaches the feet from the gown.
- No apparent cell-edge clipping. Approximate foreground x bounds per frame are 48–312, 433–703, 840–1095 and 1216–1478, inside their respective 384px cells.

Weaknesses / failed requirements:

- Exact palette and background requirements fail. The output contains 95,441 unique RGB colours; 1,572,851 of 1,572,864 pixels fall outside the specified palette plus all original guide colours. The most frequent colour is RGB (251, 7, 250), not #FF00FF. The magenta field varies, and outlines are not reliably exact #24161f.
- The strict 8×8 block grid fails: all 24,576 aligned 8×8 blocks contain multiple RGB values. Nominally pixelated shapes contain fine tonal variation, texture and softened edges in fabric, skin and background rather than perfectly flat clean blocks.
- Heads were regenerated rather than copied unchanged. Comparing only original guide foreground pixels within y=280–415, changed counts are 16,704/16,704, 15,996/16,000, 16,703/16,704 and 15,997/16,000. These measure colour changes, not displacement. Neck pixels also are not preserved: the raised red rear collar crowds/covers part of the guide neck-base region. There is no long bare-neck gap, but this does not meet the whole-neck-untouched requirement.
- Arms and hands are not exactly preserved. In contact frame 1 the higher image-right hand is visually swallowed by the red sleeve; the corresponding higher image-left hand in frame 3 is likewise obscured. Exposed hands are redrawn, with changed contours and extents. Thus bare visible hands at all original guide locations and exact hand endpoints are not achieved. Shoulder and sleeve registration also cannot be certified pixel-for-pixel.
- Overall sole extent matching does not prove exact foot pinning. In the lower left/right half-cell regions, thresholded bottoms are 845/887, 879/847, 887/845 and 847/879, versus guide foot bottoms 847/887, 879/847, 887/847 and 847/879. Thus the higher feet in contact frames 1 and 3 end approximately 2 image pixels above the guide. Foot shapes, exposed skin and outlines are redrawn. These region measurements may include cloth and are not an anatomical segmentation. Covered shins prevent direct verification of full leg length and connections beneath the robe.
- Far-arm and far-leg one-full-tone darkening is not consistently legible. Sleeves use broadly similar shading, and the blue gown conceals most leg anatomy. The required full-tone separation is not reliably demonstrated.
- Hem motion is visible, but passing frame 2 retains a pronounced leftward flare instead of fully settling toward centre. Upper torso and belt are nearly repeated, and 16–24px motion is not independently established for every hanging sleeve tip or every pair of phases. Tiny belt motifs, folds and panel shapes are redrawn rather than exactly traceable copies of the standing design.

Retained unchanged as the single requested attempt. The sheet does not fully meet the strict palette, grid, unchanged-head/neck, visible-hand or exact guide-pinning requirements. No second image-tool attempt was made.


## Accepted by the round runner (Claude)

All four sheets attempt 1. Checked by eye against the guide and measured (check.py: soles within 2 art px of the guide in every figure).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for curvy-e2 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).
