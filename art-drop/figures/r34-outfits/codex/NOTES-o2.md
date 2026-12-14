# o2 idle sheet — revision 3 notes

- Deliverable: `out/o2-idle.png`, design o2, step 1 only.
- Built-in image tool edited `body-guide-idle.png` with the previous `out/o2-idle.png` as design/layout reference and `style-ref-r26.png` as style-only reference.
- Prior rejected sheet and notes preserved in `out/rejected/o2-idle-a2.png` and `out/rejected/NOTES-o2-idle-a2.md`.
- Raw PNG copied byte-for-byte; SHA-256 equality with tool output verified. No resizing, palette snapping, compositing or cleanup.
- Canvas: 1536 × 1024. No walk sheets generated. No files in `repo/` were accessed or changed.

## Visual changes

Same outfit pieces and visual colour families retained. Richer red coat shading includes wide lapels with dark undersides, pocket flaps, elbow/opening folds, and directional highlights. The rear silhouette is much straighter, with a centre vent and two distinct waist buttons. White cuffs have turnback shading; the blue waistcoat has pointed lower edges, a lit-side highlight and separated metal buttons; the cravat has a knot and divided folded tails. Trousers have knee folds; cyan boots show top bands, soles and heels.

## Honest weaknesses and measured checks

This is a richer costume draft, not an exact production-compliant sheet.

- **Grid fails:** 0 of 24,576 aligned 8×8 cells are exactly uniform. Fine colour variation and small details remain.
- **Palette fails:** 110,661 distinct RGB colours. 1,572,840 of 1,572,864 pixels fall outside the specified palette plus original guide colours. Only 2 of the 24 exact coded garment tones occur anywhere. All four exact tones per family were not achieved; exact coded recolouring is not supported.
- **Background fails:** only 10 pixels are exact #FF00FF. Most frequent colour is #FB04FA.
- **Head/neck preservation fails:** bald, featureless heads and some bare neck remain visually, but were redrawn. In original-foreground samples spanning y=256–423 and x=96–271, 496–671, 880–1055, respectively, 0/19,072, 0/18,880 and 0/18,688 pixels match exactly. Front/profile neck exposure remains limited.
- **Pinning remains approximate:** thresholded head-top y is unchanged in all views; upper-head horizontal centres differ by about +0.16, +0.27 and −0.03 pixels. Foot-bottom y differs by −3, −5 and +5 pixels for front/profile/back. These coarse bounds do not establish exact anatomical preservation. Bare hands are reshaped, especially in profile.
- **Coat length:** flare is greatly reduced and the centre split is clear, but the hem still reads below the guide's knees (roughly y=750 instead of y=720). Some widening remains.
- **Consistency:** rear waist is red with two yellow buttons rather than a visibly continuous cyan belt. Back buttons are oversized relative to front waistcoat buttons. Back collar is broader than front neckline; pocket and cuff proportions vary between views.
- **Finish:** substantially richer structure, but fine painterly texture remains instead of strict clusters. Exact two-fold cravat construction is not mechanically guaranteed.

Raw output preserved as requested; none of these defects were repaired.

## Final image-tool prompt

```text
Use case: precise-object-edit. Asset: design o2 frock-coat idle pixel-art sprite sheet, step 1 only.
INPUT ROLES: Image 1 body-guide-idle.png is the EDIT TARGET and absolute authority for canvas, anatomy, coordinates and poses. Edit clothing onto this exact guide. Image 2 out/o2-idle.png is the existing o2 DESIGN/LAYOUT REFERENCE: retain its same outfit pieces and coded colour assignments and what works, but correct its plain rendering and flaring long coat. Its anatomy drift must not override image 1. Image 3 style-ref-r26.png is STYLE ONLY: match its richness of deliberate pixel clusters, dimensional garment construction, crisp folded fabric and highlighted metal, without copying its people, outfits, hair, faces, props, colours or layout.
CANVAS/PINNING: 1536x1024, solid exact #FF00FF background. All three original mannequins stay pinned exactly: left FRONT, middle SIDE facing right, right BACK. Preserve head, visible neck, bare hands, limb joints and foot anchors at precisely their original positions from image 1. HEADS AND NECKS MUST BE PIXEL-FOR-PIXEL UNTOUCHED, bald and featureless; keep a clearly visible band of original bare neck above collars/cravat. Never raise clothing over the neck. No hair, face, hat, additional figure, prop, text or floor shadow. Preserve the large blank area on the right. Clothing may extend slightly outside the body; do not shift, resize or redesign the bodies. Keep the bent hand-on-hip poses and lowered hands exactly.
OUTFIT: identical construction in front/profile/back: red open knee-length frock coat, wide red lapels, large white turned-back cuffs, blue buttoned waistcoat, white cravat, wide cyan leather belt and yellow metal buckle, blue trousers, cyan leather heeled mid-calf boots, green trim along coat hem. Maintain the existing piece and colour scheme. Give each visible garment substantial readable structure with designed shadow, midtone, lit face and small highlight clusters, comparable to r26's finish; avoid broad unarticulated red planes.
MANDATORY CONSTRUCTION:
- BACK COAT: straight hanging tailored knee-length tails with near-parallel outer edges below hips, NOT an A-line skirt, not a flared dress. Hem ends at the original knee level (roughly y=720 on this canvas), not at the calves. Clearly drawn central rear vent/split from lower coat toward the waist; waist seam with TWO distinct metal back buttons, one each side of the centre seam. Structured fold clusters below the waist, at the shoulder blades and bent elbow. Use vertical folds that support the straight narrow silhouette rather than radiating skirt pleats. Green trim follows the hem and centre split consistently.
- FRONT: wide lapels with a distinct dark underside/under-edge and lit top plane; readable pocket flaps at coat hips; angular fold clusters at both elbows and the coat opening near waist/hips; shadows showing the coat layered over the waistcoat. Same lapel/pocket/cuff construction visible in profile where appropriate.
- WHITE TURNED-BACK CUFFS: clear fold/turnback line, highlighted raised rim and deep underside shadow, maintaining original bare hands and wrist anchors.
- BLUE WAISTCOAT: pointed lower hem, clear upper-left lit-side highlight, spaced individually separated yellow metal buttons with highlight and dark edge. Do not merge buttons into a yellow stripe. Wide cyan belt with yellow buckle retained.
- WHITE CRAVAT: readable central knot and TWO distinct folded fabric sections below it, with dark fold separation and lit ridges; sits below exposed original neck.
- BLUE TROUSERS: deliberate knee fold clusters and directional highlights/shadows.
- CYAN BOOTS: mid-calf shaft, clearly raised top band, ankle folds, distinct sole and separate heel; all feet retain original guide anchors.
STYLE/GRID: hand-pixelled HD-2D sprite finish, upper-left lighting in every view. Each logical art pixel is an EXACT uniform 8x8 square aligned to the canvas origin; 192x128 logical resolution enlarged eightfold. Hard stair-step contours, coherent clustered shading, dark outlines. No antialiasing, smaller pixels, gradient, blur, noise, dithering or painterly texture. Richness comes from structural pixel clusters and FOUR deliberate tones per material, not more colours.
EXACT PALETTE: use ALL FOUR tones of EACH family across the outfit, darkest to lightest:
main coat/lapels red #6a1414 #a82424 #d84040 #f08080
waistcoat/trousers blue #14246a #2440a8 #4068d8 #88a8f0
hem trim green #145a1c #249838 #40c858 #90e8a0
belt/boots leather cyan #0c4a52 #168a96 #30bcc8 #88e0e8
buttons/buckle metal yellow #6a5a0c #b09818 #e0c830 #f8ec90
cravat/cuffs white #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
outlines/deepest creases #24161f.
Skin ONLY unchanged guide skin colours. Background ONLY #FF00FF. Do not substitute natural leather colours or colours from r26. Return one edited idle sheet on the original canvas. Preserve the guide's heads, necks, hands, positions and foot anchors exactly.
```

