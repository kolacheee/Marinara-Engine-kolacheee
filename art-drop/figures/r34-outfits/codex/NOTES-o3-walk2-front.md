# o3 front walk, second pass

Saved sheet: `out/o3-walk2-front.png`.
Only the front walk sheet was produced. No files in `repo/` were accessed or changed.
The saved PNG is byte-for-byte identical to the second raw image-tool output; no resizing, palette snapping, compositing or cleanup was applied.

## Four-frame comparison

- Frame 1: blue skirt flares left, with a visibly lifted hem over the viewer-right forward leg; apron bottom has a strong diagonal, lifted on viewer right.
- Frame 2: skirt hangs more centrally; apron hangs longer and straighter; viewer-left raised shoe is tucked beneath the hem.
- Frame 3: skirt flares right; apron contour reverses, lifting on viewer left.
- Frame 4: skirt settles centrally with a lifted viewer-right hem and a different apron bottom from frame 2.
- These are visible silhouette changes, exceeding 16–24 image pixels (2–3 intended art pixels) in parts of the hem/apron. As a coarse check, blue-cluster horizontal bounds within y=740–849, relative to each 384-pixel frame, are 42–279, 88–310, 71–320, and 85–303 respectively. These bounds describe the lower skirt, not a rig-accurate cloth displacement measurement.
- The red bodice, three yellow fastenings, white puff sleeves, blue skirt, white apron, green shawl, cyan shoes and viewer-left cyan pouch remain recognisable across all four frames. The neck is exposed and the green knot sits on the chest.

## Honest weaknesses

This is a raw draft with visible motion, not full compliance with the brief.

- **Guide preservation failed:** heads remain bald and faceless but were redrawn with altered silhouettes/shading. The whole head and neck are not untouched copies. Bare hands and some arm contours also drift.
- **Feet are not exactly pinned:** the retry improves the first attempt but shoes still expand or shift relative to guide feet, most noticeably around the planted feet. Lifted shoes meet the skirt silhouette with no obvious detached magenta gap, but the connecting shin is concealed, so leg attachment cannot be fully verified visually.
- **Exact colour and grid requirements failed:** the 1536×1024 raw PNG contains 122,651 RGB values. The dominant background is approximately #FB03FA rather than exact #FF00FF. All 24,576 aligned 8×8 blocks contain colour variation. It looks broadly pixelated, but has fine texture/edge variation and is not clean, palette-exact, uniform-block pixel art.
- **Secondary motion is uneven:** skirt and apron move clearly; shawl tips and pouch move much less. A consistent one-frame delay in pouch/apron/bow motion is not convincingly established. Back bow/tails are obscured in this front view, so their motion is not demonstrated.
- **Far-limb shading is inconsistent:** some sleeves and shoes differ in brightness, but a full darker palette tone following every far limb is not reliably maintained.
- **Outfit fidelity is approximate:** the idle's main pieces, colours and pouch side survive, but folds, sleeve proportions and small fastening/cord shapes were redrawn; exact detail identity is not guaranteed.

## Retry record

The first attempt already had moving cloth, but redrew heads and put shoes below the guide. It was retained unchanged at `out/rejected/o3-walk2-front-a1.png`. One retry was made with stronger alignment and shading instructions. Remaining failures are reported above rather than repaired after generation.

## Tool and final prompt

Built-in image tool, edit mode. All three original inputs were attached:
1. `body-guide-walk-front.png` — edit target.
2. `out/o3-idle.png` — exact design reference.
3. `style-ref-r26.png` — style only.

Final prompt:

```text
Use case: precise-object-edit. EDIT image 1, body-guide-walk-front.png. Output a single 1536x1024 front walk sprite sheet with exactly four frames at the guide's positions. Image 2, out/o3-idle.png, is the EXACT outfit design reference. Image 3, style-ref-r26.png, is STYLE ONLY for confident clean pixel clusters, never its characters/costumes.

Dress all four guide mannequins in the identical o3 market dress from image 2: fitted red laced bodice with the same three yellow horizontal metal fastenings, white puff-sleeved blouse with white cuffs, full ankle-length blue skirt, long white front apron with white waist band tied into a bow at BACK, green shoulder shawl knotted LOW on the CHEST with two green ends, flat cyan leather shoes, small cyan pouch with yellow clasp on a cyan cord at the character's RIGHT hip (VIEWER'S LEFT in every front frame); cord travels across waist just as idle. Same pieces, colours, details and sides in all frames. Do not copy the idle body's pose.

PIN every body pose, body silhouette, bare hand, feet and head position to image 1. Do not straighten or reposition limbs. Preserve the entire bald faceless HEAD and WHOLE NECK from image 1 untouched. Keep neck clearly exposed from jaw down to base of neck; the shawl's upper edges remain on shoulders, its neckline scoops low and knot sits on upper chest, never up against jaw. No hair, face, hat, props, floor or floor shadow. Only loose cloth may extend outside body silhouette. The far arm/sleeve and far leg/shoe must be one full palette tone darker than near side, following which limbs are darker in guide. On passing frames, a raised foot stays physically attached to a continuous shin beneath skirt; no detached shoe or floating foot. Shoes follow guide feet positions, do not plant both on a common baseline.

ACTUAL SECONDARY MOTION, clearly different silhouettes in ALL FOUR frames, 2–3 logical art pixels = 16–24 image pixels minimum, not just changing internal fold lines. Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing.
F1 skirt's lower hem sways LEFT 24 pixels toward trailing leg, hem lifts over forward knee/leg on viewer right and drops over rear leg on viewer left. F2 skirt settles CENTRED with downward vertical folds; F3 skirt swings RIGHT 24 pixels and reverses the lifted hem over forward leg on viewer left; F4 skirt recentres with slightly different forward settling folds from F2.
Apron bottom, rear bow tails if visible, shawl loose tips and pouch must respond to gait; apron/tails/pouch lag main skirt by one frame, e.g. centred/left/centred/right. Show visibly bent/trailing apron contour rather than rigid identical rectangles. Pouch remains viewer-left hip in every frame, only swings on cord. Keep outfit construction identical, never mirror the pouch. Long skirt retains ankle-length identity throughout, not shortened to knee-length.

Render on strict 8x8 image-pixel block grid (192x128 logical pixels), crisp hard square edges, flat clean large clusters, upper-left lighting and dark outline. NO antialiasing, gradients, texture, noise, dithering, speckle or stray pixels. Solid #FF00FF background.
Use ONLY these exact coded colours:
main red #6a1414 #a82424 #d84040 #f08080;
blue skirt #14246a #2440a8 #4068d8 #88a8f0;
green shawl #145a1c #249838 #40c858 #90e8a0;
cyan leather #0c4a52 #168a96 #30bcc8 #88e0e8;
yellow metal #6a5a0c #b09818 #e0c830 #f8ec90;
white blouse/apron #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin only unchanged guide skin colours; outline and darkest crease #24161f.
Preserve canvas, background, guide heads/whole necks, body alignment, hands and feet; edit clothing only. Output image only, no labels.

RETRY ALIGNMENT PRIORITY: Preserve image 1's head and neck pixels EXACTLY, not a redrawing of the idle's rounder head. Preserve head silhouettes and original large flat skin clusters. No added skin highlights or skin texture. The top of all guide heads is y=264. The feet tips in the guide are approximately F1 (x128,y848 and x224,y864), F2 lifted (x512,y808) and planted (x632,y872), F3 planted (x924,y864) and other (x1016,y840), F4 planted (x1288,y872) and lifted (x1400,y808). Draw thin flat shoes fitted to these feet, with at most ONE art pixel expansion, no dropping feet 24–40 pixels below guide, no lengthening shin. Bare hands and all underlying body skin must remain exact guide shapes and locations. Cover shoulders with puff sleeves but preserve arm gesture, not four identical straight arms. Far sleeves noticeably one white palette tone darker than near sleeves; far shoes one cyan tone darker. In F1 viewer-left leg is far, F3 viewer-right leg is far. In passing frames lifted leg is far. Skin tones remain guide's skin colours.

Maintain conspicuous 24-pixel left/centre/right/centre hem sway and delayed apron motion. Avoid frozen shawl tips and pouch: both loose ends and pouch cord should change visibly by 16–24 pixels across the four frames while pouch remains at viewer-left hip. This is a faithful clothing overlay on image 1, not a redraw or redesigned mannequin.
```

