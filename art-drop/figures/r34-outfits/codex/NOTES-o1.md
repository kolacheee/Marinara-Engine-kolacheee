# o1 wayfarer — idle sheet, art-direction revision

## Deliverable and method

- `o1-idle.png` is the raw built-in image-tool output, copied byte-for-byte; no resizing, palette snapping, compositing, or cleanup.
- Canvas: 1536 × 1024.
- Edit target: `body-guide-idle.png`. Attached design/layout reference: the previous `out/o1-idle.png`. Attached style-only reference: `style-ref-r26.png`.
- Previous rejected sheet and notes preserved at `rejected/o1-idle-a2.png` and `rejected/NOTES-o1-idle-a2.md`.
- Scope: o1 step 1 only. No walk sheets. `repo/` was not accessed or changed.
- SHA-256: `78253f4dd2029e95f875500b376754cbe0be6491b84419c54e22f9b37a7e2f90`.

## Visual changes

- Capelet now has a more angular lower edge, a light rim, dark underside, deliberate radiating fold groups and visible front/side metal clasp. Back folds read as overlapping triangular planes.
- Jacket has clearer collar/front opening, rolled cuff bands, elbow creases and vertical waist/hem folds, with a slightly flared hem.
- Trousers have more explicit knee folds and light-side accents. Boots have turned-down cuffs, sole edges and toe highlights.
- The previous outfit pieces and broad routing remain: strap from wearer's right shoulder to left-hip pouch, sash ends at right hip. Front and back retain opposite screen-side placement of pouch and sash.

## Honest weaknesses and measured checks

The fold construction is richer than the rejected sheet, but this raw result is still not a compliant production sprite sheet.

- **Exact colour compliance failed.** There are 110,140 distinct RGB colours; 1,572,855 of 1,572,864 pixels fall outside the brief's colours plus the guide's original colours. None of the 20 exact red/blue/green/cyan/yellow swatches occurs. The families and multiple tonal steps are visually recognizable, but the requirement to use all four exact coded tones per family is not met.
- **Background failed.** The most frequent colour is #FB05FA, not exact flat #FF00FF. Fine variation remains across the background.
- **Strict grid failed.** Zero of 24,576 aligned 8×8 cells is a uniform RGB value. Shapes resemble block pixel art, but sub-grid variation, softened edges and smaller details remain.
- **Untouched heads and necks failed.** All 26,752 pixels differ from the guide in each 176×152 head-only comparison rectangle (front x=96, side x=496, back x=880; y=256). These rectangles include background; this count is not a skin-only metric. Heads stay bald and faceless and approximately aligned, but are repainted. Bare neck is clearest in front; side/back collars still obscure much of the original neck.
- **Exact registration failed.** Threshold-based silhouette checks found head tops unchanged and top-80-row head centres within 0.1 image pixel horizontally. Feet-bottom offsets versus guide are front −4 px, side 0 px, back +4 px. These coarse checks do not prove exact foot placement: side toe extent still differs, and hands/forearms have been redrawn.
- **Construction limitations.** Cape folds are more readable but remain broad geometric wedges rather than the full sophistication of r26. Some jacket creases are repetitive vertical marks; waist folds are partly hidden by sash and belt. Boot cuffs still read taller than ankle height. Side-view strap/pouch connection and sleeve construction need review against front/back; rear sash ends overlap and separate less clearly.
- No cleanup was applied because the brief explicitly requests the raw image-tool result.

## Final prompt

Built-in image tool with the three references attached in the order below.

```text
Use case: identity-preserve / precise costume edit.
EDIT IMAGE 1 (body-guide-idle.png) as the exact base. IMAGE 2 (out/o1-idle.png) is DESIGN/LAYOUT ONLY: keep its outfit pieces, strap routing, pouch side and sash side. IMAGE 3 (style-ref-r26.png) is STYLE ONLY: match its richly articulated hand-pixelled fabric, deliberate fold clusters, readable construction and confident highlights. Do not copy its characters, poses, hair, faces or exact outfits.

Return one 1536x1024 PNG, identical framing to IMAGE 1: front, right-facing side, back. Pin all three mannequins EXACTLY to IMAGE 1: do not move, resize, redraw or reinterpret heads, feet, hands, body poses. Leave bald heads AND NECKS completely untouched with visible bare neck separating head from collar. Preserve the source skin pixels. Dress clothing regions only. Keep the solid #FF00FF background. No text, labels, props, floor, floor shadow, hair, faces or hats.

Redo o1 WAYFARER with substantially richer construction and shading than IMAGE 2. Keep the same hip-length belted RED jacket with rolled sleeves over a BLUE shirt, short GREEN shoulder capelet ending at mid-back, GREEN sash with two hanging ends at wearer's RIGHT hip (viewer left in front, viewer right in back), slim BLUE trousers, CYAN cuffed ankle boots, CYAN belt, CYAN diagonal satchel strap from wearer's RIGHT shoulder to pouch at wearer's LEFT hip (viewer right in front, viewer left in back), YELLOW metal buckle and clasp. Match this routing through all three views; use IMAGE 2 for the side-view arrangement. Preserve bare hands in their precise source positions.

Required craft improvements, coherently rotated in all views:
- Shoulder cape is a deliberately shaped tailored CAPELET, not a rounded blob: angular draping silhouette, defined lower edge with a thin lit rim and dark underside, 2–3 purposeful fan-shaped/diagonal fold clusters radiating from shoulder and clasp, clearly differentiated overlapping planes. Visible small metal clasp with dark setting, midtone body and bright highlight. Ends at mid-back.
- Jacket has a readable folded collar BELOW the exposed neck, crisp front opening edge revealing blue shirt, rolled sleeve cuffs as distinct thick bands with lit top edges and shaded undersides. At elbows and waist just under belt, use directional seam/fold clusters: darkest crease, shadow plane, main plane, narrow highlight. Hip-length hem flares slightly outward with split/opening readable. Avoid a flat rectangular torso slab.
- Slim trousers have deliberate knee folds and a highlight edge along the upper-left lit side, with four-tone separation.
- Ankle boots have distinct turned-down cuffs, sole line and toe highlight, retaining guide foot placements. Strap and pouch keep their original placement but gain readable edge, flap and hardware.
- Sash stays two separate hanging ends at the original hip with purposeful fold planes.
Match r26 richness at the GUIDE's pixel scale; every detail must remain readable as deliberate flat clusters. Richness comes from constructed folds and four-tone planes, not texture noise.

STRICT pixel technique: logical 192x128 pixel artwork enlarged exactly 8x by nearest neighbour to 1536x1024. EVERY art pixel is a flat uniform 8x8 square aligned to the canvas origin; all corners and edges on that grid. Hard stair-step edges, no sub-grid details, no anti-aliasing, soft edges, gradients, blur, dithering or mottling. Single upper-left light. Dark outline #24161f. Modern hand-pixelled game sprites, not 3D rounded shading.

Use ALL FOUR EXACT tones of each used family, placing darkest crease, shadow, main tone and brightest edge intentionally:
RED jacket #6a1414 #a82424 #d84040 #f08080
BLUE shirt/trousers #14246a #2440a8 #4068d8 #88a8f0
GREEN cape/sash #145a1c #249838 #40c858 #90e8a0
CYAN leather boots/belt/strap/pouch #0c4a52 #168a96 #30bcc8 #88e0e8
YELLOW metal buckle/clasp #6a5a0c #b09818 #e0c830 #f8ec90
If white cloth is present, only #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Outline/deepest crease #24161f. Skin: original guide colours, untouched. Background exactly #FF00FF. No other colours. No sampled colours from the references. Preserve the original guide exactly outside clothing. Return the raw completed sheet.
```
