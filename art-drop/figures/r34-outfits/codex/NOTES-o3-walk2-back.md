# o3 walk2 back — sheet review

Saved sheet: `out/o3-walk2-back.png` (1536×1024).
Rejected first attempt: `out/rejected/o3-walk2-back-a1.png`.

## Four-frame comparison

- Frame 1: the skirt flares to viewer-left; the two white bow tails hang close to centre.
- Frame 2: the skirt settles toward centre; the bow tails sweep left and the right-hip pouch swings inward.
- Frame 3: the skirt flares to viewer-right; the bow tails return toward centre.
- Frame 4: the skirt settles toward centre; the bow tails and pouch sweep right.
- The skirt and bow-tail changes are plainly larger than the requested 16–24 image pixels (2–3 intended art pixels) by visual inspection. This is a visual displacement estimate, not proof of an exact logical pixel grid.
- All four retain the red bodice, white puff sleeves, green back shawl, blue full skirt, white centre-back bow and two tails, cyan shoes, and cyan pouch with yellow clasp on viewer-right. The front apron is hidden from the back.
- Heads remain bald and featureless, and the necks visibly exposed. No hats, hand props, or floor shadows.

## Honest weaknesses

This is the raw retry, not a fully compliant production sprite sheet.

- Exact head/neck preservation failed: the image tool repainted the guide's skin, outlines and shading. Bald heads and visible necks are retained visually, but their pixels are not untouched.
- The retry improved the passing-frame lifted shoes, but exact body, hand and foot pinning is not achieved. The frame-1 lifted shoe appears farther left than its guide foot. Puff sleeves also change the visible arm contour.
- Shoes meet or overlap the skirt hem, with no obvious detached magenta-separated foot, but shins are mostly concealed. Continuous anatomical attachment cannot be verified under the skirt.
- Far-arm contrast reads best in the contact frames. A consistent full-tone reduction for every far sleeve, cuff and shoe is not achieved; far legs are largely hidden.
- The broad skirt swing and bow-tail lag read clearly. The shawl is comparatively static, and skirt flares are stronger than the restrained idle silhouette.
- Outfit pieces and pouch side agree with the idle design, but bow proportions, pleats and shawl folds vary. Exact detail-for-detail replication is not achieved.
- Strict palette and background requirements failed. A read-only RGB check found 107,453 unique colours; the most common background colour is #FB04FA, not #FF00FF. The intended red/blue/green/cyan/yellow/white families remain recognizable, but the raw image contains many off-palette shades and fine colour variation.
- Strict 8×8 block alignment failed: none of the 24,576 origin-aligned 8×8 blocks is perfectly uniform. The image looks blocky at normal size but contains fine-scale variation and imperfect edges; it does not meet the exact flat-cluster/no-noise requirement.

## Retry and file handling

Attempt 1 already had visible cloth motion, but lowered the passing-frame raised shoes and repainted the heads. It was retained as the rejected attempt. The single retry emphasized guide preservation and original raised-foot heights, while retaining the motion schedule.

The final PNG was copied byte-for-byte from the built-in image tool output; SHA-256 comparison confirmed identical bytes. No resizing, palette snapping, compositing, cleanup or other image postprocessing was performed. No files in `repo/` were touched.

## Tool and final prompt

Used the built-in image tool in edit mode with these three local attachments, in order:

1. `body-guide-walk-back.png` — edit target.
2. `out/o3-idle.png` — exact outfit design reference.
3. `style-ref-r26.png` — style only.

Final retry prompt:

```text
Use case: identity-preserve. Edit image 1, body-guide-walk-back.png, into ONLY a four-frame BACK walk sprite sheet for o3 market dress. Image 1 is the exact edit target; image 2 out/o3-idle.png is the exact outfit DESIGN reference (especially its third/back view); image 3 style-ref-r26.png is STYLE ONLY, never copy its clothes, heads, colours or props. Output 1536x1024, same canvas and solid #FF00FF background as image 1.

Dress all four existing mannequins in the identical outfit from image 2: fitted red bodice; white puff sleeves with white cuffs; blue ankle-length full skirt with large clean pleats; long white FRONT apron (not a white back panel); white waist tie with bow at centre BACK and two long white tails; green shoulder shawl with its knot low on the FRONT chest, back shawl shaped exactly like the idle design; flat cyan leather shoes just peeking below hem; cyan cord and small cyan flap pouch with yellow clasp on wearer's RIGHT hip, viewer RIGHT in this back view in EVERY frame. Preserve all pieces, colours, proportions and side-specific details of image 2. No new accessories.

PINNING: preserve each mannequin's exact head and ENTIRE neck pixels, position, silhouette, body pose, arm/hand positions and feet positions in image 1. Heads must remain bald featureless and untouched, no face or hair. The whole neck stays bare, clearly visible from skull down to shoulders. Shawl neckline sits LOW, below neck base on shoulders/back; never cover neck or hug jaw. Do not copy the idle poses. Clothes may extend modestly beyond body, only loose cloth changes silhouette. Hands remain bare guide skin. Feet must remain at exact guide positions, shoe covering them without relocating. Lifted foot must remain connected to its leg by continuous shin/ankle and foreshortened shoe, never a floating separate shoe. Do not turn lifted feet into disconnected soles.

SECONDARY MOTION IS ESSENTIAL, measurable 2–3 logical art pixels = 16–24 image pixels minimum, not four copies of one skirt. Four frames left to right:
1 CONTACT: blue skirt hem and lower pleat mass swing LEFT by 24 image pixels, asymmetric hem rises over forward knee/leg and drops over rear leg; shawl lower edge sways left subtly. Bow tails and right hip pouch are still nearer centre from previous passing, lagging skirt.
2 PASSING: blue skirt settles centred and hangs down; bow tails stream LEFT at least 24 image pixels from frame 1 tails, pouch swings left from its fixed RIGHT hip attachment. Make a clearly different silhouette from 1.
3 OPPOSITE CONTACT: blue skirt hem/pleats swing RIGHT by 24 image pixels, opposite asymmetric hem lift; shawl edge sways slightly right. Bow tails return nearer centre with lag; right hip pouch follows back toward neutral.
4 PASSING: skirt centred and settles, with slight opposite pleat compression from frame 2. Bow tails stream RIGHT at least 24 image pixels from frame 3 tails, pouch swings right from its RIGHT hip attachment. Preserve one-frame lag. Make each bow-tail outline visibly different.
The front apron remains on the front, only plausible slivers at side edges; back white bow tails are separate narrow cloth strips, never merge into a rear apron. All motion must remain compatible with pinned legs and hands. Far leg and far arm including far white sleeve/cuff and far cyan shoe are one FULL palette tone darker than corresponding near limb; read guide for which is far in each pose.

Pixel style: precise 8x8 image-pixel square grid (192x128 logical pixels), hard block edges, flat clean confident clusters, clear dark outlines, deliberate broad folds, upper-left lighting. No texture, speckle, stray pixel noise, dithering, blur, gradients or tiny subgrid detail. ONLY these exact coded colours for clothes:
red #6a1414 #a82424 #d84040 #f08080;
blue #14246a #2440a8 #4068d8 #88a8f0;
green #145a1c #249838 #40c858 #90e8a0;
cyan leather #0c4a52 #168a96 #30bcc8 #88e0e8;
yellow metal #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
outline/deep creases #24161f.
Skin only original guide colours, HEAD AND NECK UNCHANGED. No hats, hair, faces, hand props, ground, floor shadows, labels, borders or extra frames. Preserve guide spacing and 1536x1024 canvas.

RETRY PRIORITIES: Work directly OVER image 1, preserving its original pixels outside the garment regions. Do NOT redraw heads from image 2. Exact original guide head/neck shapes and shading are mandatory. Do NOT lower raised feet into a standing pose. In frame 2 the viewer-right foot is lifted with its bottom near y=848 while the viewer-left planted foot reaches y=880. In frame 4 viewer-left foot is lifted with bottom near y=848 and viewer-right planted foot reaches y=880. Frame 1 viewer-left lifted foot bottom near y=848 and right planted foot near y=888; frame 3 right lifted foot bottom near y=848 and left planted foot near y=888. Preserve those exact guide feet as shoe locations and keep shins connected behind hem. Make skirt hem lift enough to reveal the originally lifted shoe rather than lowering the shoe. Do NOT flatten the passing frames into two feet on the same baseline. Bare hands likewise match original guide positions exactly.

Maintain obvious alternating left/centre/right/centre skirt motion, with bow tails centred/left/centred/right. The first attempt's motion worked, but its raised feet in passing frames were lowered and its guide heads were redrawn. This retry must fix those errors. No image postprocessing is possible, so exact pixel blocks and exact hexadecimal palette must be rendered correctly in the raw image.
```

