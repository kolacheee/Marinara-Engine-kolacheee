# tall-o6 QC notes

## stand

Exactly one built-in image-tool edit attempt in this run. Saved the raw result unchanged as `tall-o6-stand.png`; SHA-256 comparison confirmed byte-identical copy of the tool output. Canvas is 1536x1024. The exact submitted prompt is appended to `PROMPTS-tall-o6.md` under `tall-o6 stand, attempt 1`.

Inputs: new `bodytypes/body-guide-tall-stand.png` as edit target, `out/old-legs/tall-o6-stand.png` as design reference, and `../r34-outfits/style-ref-r26.png` as style only. Read BRIEF12, BRIEF10, BRIEF8 and all three requested linked briefs in full.

The red long-sleeved slit tunic, green scarf with front tails, blue leggings, cyan folded boot tops, cyan belt/pouch and yellow buckle are recognizable and consistent across the three views. Pouch remains viewer-left in front and viewer-right in back. Heads remain bald and featureless; hands are bare; no props, floor shadow, labels or clipping are visible.

Weaknesses / failed constraints:

- NOT a strict guide-pinning pass. Front and side dark sole pixels end at y=879, eight image pixels above the requested y=887. Back also ends at y=879. Boots/leg lengths are not an exact match to the requested sole constraint.
- Heads and necks were redrawn rather than copied unchanged. Exact RGB comparison over the head-region rectangles finds essentially no matching pixels. The general silhouettes resemble the guide but are not pixel-identical.
- Hand placement drifts: the side hand appears shifted left and ends higher than the guide hand; front/back hand outlines and endpoints also differ. Sleeves reproduce much of the old design placement instead of faithfully wrapping every new guide arm pixel.
- Shoulder/collar placement is not demonstrably exact. Front/back garment shoulders appear below the guide's top shoulder row; the scarf is close to the short neck but the whole neck is not preserved unchanged.
- Exact coded palette and flat #FF00FF background FAIL. The output has 73,898 RGB colours. Its most common background colour is #FC03FA, with many neighbouring shades, rather than a uniform #FF00FF.
- Shapes have a coarse pixel-art appearance, but subtle colour variation and irregular edge pixels prevent strict uniform 8x8-block compliance. Surface variation is visible despite the requested flat clean clusters.

Retained as the requested raw single attempt, not accepted as pixel-perfect production art. No cleanup, palette snapping, resizing, compositing or retry was performed. No walk sheets were made.


## walk side

Exactly ONE built-in image-tool edit attempt in this run. Saved raw output unchanged as `tall-o6-walk2-side.png`; SHA-256 comparison confirmed byte-identical copy. Canvas 1536x1024. Exact submitted prompt appended to `PROMPTS-tall-o6.md` under heading `tall-o6 walk side, attempt 1` (existing history preserved).

Read BRIEF12-tall-legs.md, BRIEF10-bodies.md, BRIEF8-outfits.md, local BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Inputs: new tall walk-side guide as EDIT TARGET, out/tall-o6-stand.png as DESIGN reference, ../r34-outfits/style-ref-r26.png as STYLE ONLY.

The four right-facing frames retain the recognizable red slit tunic, blue leggings, cyan folded-top boots, cyan belt/pouch and yellow buckle. Contact hems flare backward and passing hems settle, with clearly substantial silhouette motion. Boots remain visibly connected to legs. Hands are bare and heads bald/featureless; no props, floor shadows, labels or obvious cell-edge clipping.

Weaknesses / failed constraints:

- Design fidelity FAIL: scarf tails originate/read as hanging behind the shoulders as well as in front, creating extra rear tails instead of exactly two front ends. Contact frames 1 and 3 repeat nearly the same scarf silhouette. Passing frame 4 adds forward movement, but all four do not deliver distinct, faithful two-end scarf motion.
- Exact head/neck preservation FAIL: heads and necks are repainted, with altered shading and contours. RGB comparisons in each head rectangle (cell-relative x=120..287, y=256..407) found zero exact matches. The scarf also obscures the original neck-base region; whole-neck preservation is not achieved.
- Exact arm/hand pinning FAIL: arm and hand outlines/endpoints drift, particularly the passing hands. Sleeves do not strictly wrap the original silhouettes. Shoulder/collar placement is approximate.
- Exact foot/leg pinning FAIL: boots change the original foot silhouettes and sole positions. Approximate lowest non-magenta rows per cell are 878, 875, 862, 882, detected with a colour threshold; these are not exact guide sole registration and do not reach the requested overall y=887 limit. Individual contact-foot height relationships are visually retained in broad form, but not verified pixel-perfect. No geometric correction was applied.
- Far-limb darkness is inconsistent: frame 3 clearly darkens the rear boot, but frame 1's forward/far boot is relatively bright and does not consistently follow the guide's one-tone-darker assignment. Far-arm separation is also imperfect.
- Exact palette/background FAIL: raw output has 95,019 distinct RGB colours. Most common background colour is #FB05FA, not #FF00FF. Near-black outline and other coded colours are approximate, not exact.
- Strict 8x8 grid and flat-cluster finish FAIL: many diagonal edges use smaller irregular steps, with soft colour variation and nonuniform blocks. Major shapes read as pixel art, but are not clean uniform 8x8 art pixels.

Retained as the requested raw single attempt, not accepted as a strict production/QC pass. No retry, cleanup, palette snapping, resizing or compositing. Only the walk-side sheet was made in this run.

## walk front

Exactly ONE built-in image-tool edit attempt in this run. Saved raw output unchanged as `tall-o6-walk2-front.png` (1536x1024); SHA-256 comparison confirmed byte-identical copy. No cleanup, resizing, palette snapping, compositing or retry. Exact submitted prompt appended under `tall-o6 walk front, attempt 1` in `PROMPTS-tall-o6.md`. Inputs: new tall walk-front guide as edit target, current `out/tall-o6-stand.png` as design reference, and `../r34-outfits/style-ref-r26.png` as style only. All six requested briefs read in full.

The four front frames retain the red long-sleeved tunic, two green front scarf ends, blue leggings, cyan folded boots and belt, yellow buckle and viewer-left cyan pouch. Hem and scarf contours visibly swing left/right, with changes exceeding roughly 2–3 art pixels between opposite contact poses. Hands are bare; heads are bald and featureless; no props, floor shadow, labels or cell-edge clipping are visible. Lifted boots remain connected to their shins.

Weaknesses / failed constraints:

- Guide pinning FAILS in contact frames. Using a magenta-exclusion threshold, guide left/right foot bottoms are frame 1: 863/871; frame 2: 831/887; frame 3: 871/863; frame 4: 887/831. Output bottoms are respectively 878/871, 831/887, 871/879, 886/831. Frame 1's viewer-left foot and frame 3's viewer-right foot extend about 15–16 image pixels below their own guide soles, reversing the contact foot-height relation. No output foot extends below y=887, but that alone does not satisfy per-foot pinning.
- Heads and necks are redrawn, not copied unchanged. Exact RGB matches across the four 200x160 head/neck rectangles are only 141, 15, 27 and 99 of 32,000 pixels. Scarf placement also changes the neck-base area.
- Arms/hands are not pixel-exact to the guide: contact-frame hand outlines/endpoints and sleeve placement visibly drift. Garment shoulder placement is approximate, not verified as exactly pinned.
- Far-limb one-tone separation is not consistently clear, particularly on the sleeves; arm shading appears driven more by ordinary folds than by the guide's alternating depth.
- Cloth motion exists, but passing-frame scarf shapes closely repeat the preceding contact shapes. The requested one-frame lag is only approximate, and pouch sway is uneven (the third-frame pouch drops substantially). All four frames do not demonstrate equally distinct 2–3-art-pixel secondary motion.
- Exact palette/background FAIL: 100,355 distinct RGB colours; dominant background #FB03FA, with neighbouring shades. Only 4 pixels are exactly #FF00FF. The requested flat coded families and near-black outline are approximated rather than exact.
- The image reads as coarse pixel art, but subtle mottling, irregular edge pixels and nonuniform blocks fail strict flat-cluster and exact 8x8-grid requirements.

Retained as the requested raw single attempt; not accepted as a pixel-perfect guide-pinning pass.

## walk back

Exactly ONE built-in image-tool edit attempt in this run. Raw output saved unchanged as `tall-o6-walk2-back.png` (1536x1024); byte-for-byte comparison with the generated source passed. Exact submitted prompt appended under `tall-o6 walk back, attempt 1` in `PROMPTS-tall-o6.md`. Used the new tall walk-back guide as edit target, current `out/tall-o6-stand.png` as DESIGN reference and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Read all six requested briefs in full.

The red slit tunic, green neck wrap, blue leggings, cyan folded-top boots, belt and viewer-right pouch are recognizable across four back views. No invented rear scarf tails or rear buckle. Hem contours visibly sway left in frame 1 and right in frame 3, with lower centred passing hems; contact versus passing displacement appears greater than 2–3 art pixels. Boots remain connected to legs. Bald featureless heads, bare hands, no props, no ground shadow and no cell-edge clipping.

Weaknesses / failed constraints:
- Exact sole registration FAILS. Lowest dark outline pixels per frame are y=896, 896, 902, 896, beyond the requested maximum y=887. Several boots/legs extend below their guide soles. Frame 1's higher foot is also visibly too low, reducing the guide's contact-foot height separation. Raised feet remain connected but are not exactly registered.
- Head and whole neck were redrawn, not copied unchanged. Comparing original non-magenta pixels in y=256–407 gives exact matches of 0/18112, 0/17792, 0/18112 and 1/17792 across the frames.
- Arms roughly follow the gait, but hand outlines/endpoints and sleeve placement drift. Some hands extend lower than the guide; shoulders and neck wrap are not an exact pixel match to the guide shoulder/neck boundaries.
- Far-arm shading is visible in contact frames, but far-leg/boot shading is not consistently a full coded tone darker. Depth separation is weaker than requested.
- Pouch motion appears small and does not clearly establish the requested one-frame delayed swing. Passing-frame hem differences are modest; the 2–3-art-pixel minimum is not verified for every pair of phases. Front scarf-end motion is hidden in this back view.
- Exact palette and background FAIL: 102,946 distinct RGB colours. Most common colour is #FA0CFA, not #FF00FF. Subtle surface/background variation and edge softening violate flat clean clusters, uniform 8x8 blocks and strict coded colours. No palette cleanup was applied.

Retained as the requested raw single attempt, not accepted as a pixel-perfect guide-pinning pass. No resizing, retouching, compositing, palette snapping or second image-tool attempt.

### walk back — attempt 2

Exactly ONE built-in image-tool edit attempt in this run. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF.md and both requested r34 briefs in full. Attached the new tall walk-back guide as EDIT TARGET, current tall-o6-stand.png as DESIGN reference, and style-ref-r26.png as STYLE ONLY. Saved raw output unchanged to tall-o6-walk2-back.png (1536x1024); byte-for-byte comparison with generated source passed. Exact submitted prompt appended to PROMPTS-tall-o6.md under `tall-o6 walk back, attempt 2`. No cleanup, resizing, palette snapping, compositing or retry.

Recognizable design: red slit tunic and long sleeves, green neck wrap with no invented rear scarf ends, blue leggings, cyan folded-top boots and belt, viewer-right cyan pouch. All four figures remain back views with bald featureless heads and bare hands. Boots remain connected to shins. No props, floor shadows, labels or cell-edge clipping are visible.

Weaknesses / failed constraints:

- Exact foot pinning still FAILS. Guide per-foot sole rows (viewer-left/right) are frame 1: 839/887; frame 2: 879/847; frame 3: 887/839; frame 4: 847/879. Output approximate bottoms, measured by excluding near-magenta pixels in the foot regions, are respectively 842/876, 874/835, 877/842, 835/874. No sole extends below y=887, resolving the previous gross downward extension, but the higher contact feet extend about 3 pixels too low and the remaining feet end 5–12 pixels too high. This is not exact guide registration. The alternating foot-height relationships are preserved broadly.
- Heads and whole necks were repainted, not copied. Exact RGB matches on original non-magenta guide pixels in y=256–407 are 0/18112, 0/17792, 0/18112, 0/17792. Head silhouettes and shading differ visibly; neck wrap alters the neck-base area.
- Arm/hand pinning FAILS: contact-frame raised hands extend visibly lower than their guide positions, especially viewer-right in frame 1 and viewer-left in frame 3. Sleeve contours and shoulders also drift; the garment shoulder line is approximate.
- Cloth changes substantially across the cycle, but the contact hems read as swinging toward viewer-right in frame 1 and viewer-left in frame 3, opposite the requested lateral sway. Passing frames differ, but a minimum 2–3-art-pixel displacement for every phase and the requested one-frame pouch lag are not established. Pouch position is almost static. Front scarf ends are occluded in this view.
- Far-limb darkness is not consistently one full coded tone below the near limb. Boot highlights remain similarly bright on both legs, and sleeve shading follows folds more than the guide's depth assignment.
- Exact palette/background FAIL: 103,081 distinct RGB colours; dominant background is #FB05FA, not #FF00FF. Near-black outline and coded colours are approximate. Subtle colour variation and small irregular edge steps fail strict flat clean clusters and uniform 8x8-block compliance.

Retained as the requested raw single attempt, not accepted as a pixel-perfect production/QC pass.
