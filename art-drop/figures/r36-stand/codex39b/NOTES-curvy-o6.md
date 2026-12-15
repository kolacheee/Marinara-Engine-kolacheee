# curvy-o6

## stand

Exactly one built-in image-tool edit attempt was made. Saved `curvy-o6-stand.png` is the raw output, byte-for-byte unchanged: no resizing, palette snapping, retouching or cleanup. No retries or walk sheets were made.

Inputs: `../bodytypes/body-guide-curvy-stand.png` (edit target), `../codex38o/o6-stand.png` (design), and `../../r34-outfits/style-ref-r26.png` (style only). Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full before generation. The exact submitted prompt is in `PROMPTS-curvy-o6.md`, under `curvy-o6 stand, attempt 1`.

The output preserves the 1536x1024 canvas and front / right-facing side / back arrangement. The red tunic, blue leggings, cyan folded-top boots and belt, yellow front buckle, green scarf with front tails, and cyan pouch are recognizable across views. Pouch placement remains viewer-left in front and viewer-right at the back. The waist is narrow and chest and hips are fuller. Heads remain visually bald and featureless; hands are bare. No props, floor shadows or visible cell-edge clipping.

Weaknesses — this is not a strict-compliance pass:

- The palette is not exact: the output contains 79,351 distinct RGB values. The background looks magenta but is not uniform #FF00FF; only 14 pixels in the entire image equal that colour. The most common colour is #FB04FA. Outline colour fidelity also cannot be accepted as exact.
- The image has fine colour variation and softened boundaries instead of strictly flat 8x8 blocks. All 24,576 aligned 8x8 blocks contain multiple colours. This fails the clean, exact block-grid and no-noise requirements, despite the broadly pixel-art appearance.
- Heads were redrawn rather than left untouched: 55,353 of 55,424 guide foreground pixels in the head-height band y=280..431 differ in RGB. Silhouette edges and shading differ visibly. The exposed neck and scarf junction also differ from the guide; the whole neck is not reliably preserved untouched.
- Arms and hands are not precisely pinned: front/back hands extend visibly lower than the guide, and the profile hand is also lower. Boot shapes roughly follow the guide positions but do not establish exact preservation of feet and silhouettes.
- The front chest gains conspicuous curved dark contour/seam-like marks absent from the design reference. The side hip/seat is pronounced. These communicate fullness but alter the design's simpler fold treatment.
- Knees and leggings have limited visible space beneath the tunic, and the profile scarf tails overlap into a single readable strip. The latter is plausible occlusion, but two distinct ends cannot be verified in that view.

Raw-copy verification: source and saved PNG bytes match. SHA-256: `9b451d4b8499de36af7611959ade5cba36ad8876acc379607bb6cfb88c020e16`.
## walk side

Exactly ONE built-in image-tool edit attempt was made for this sheet. Saved `curvy-o6-walk2-side.png` is the raw output, byte-for-byte unchanged; no resizing, palette snapping, retouching, cleanup or retry. Only the side walk was generated in this run.

Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached `../bodytypes/body-guide-curvy-walk-side.png` as edit target, `curvy-o6-stand.png` as DESIGN reference and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. Exact submitted prompt appended to `PROMPTS-curvy-o6.md` under `curvy-o6 walk side, attempt 1`.

The result is 1536x1024 with four right-facing walk frames. The red tunic, blue leggings, cyan folded-top boots/belt/pouch and green scarf are recognizable. Tunic rear flaps lift and extend backward in contact frames and settle in passing frames; these changes visibly exceed 2–3 art pixels. Boots remain visually connected to the legs, including lifted feet. Hands are bare, heads bald and featureless. No props, floor shadows or apparent cell-edge clipping.

Weaknesses — this is not a strict-compliance pass:

- Scarf construction changes: contact frames appear to have two backward-streaming green ends PLUS a front-hanging green strip. This reads as extra scarf fabric/ends rather than the design's two front ends moving consistently. Frames 2 and 4 are very similar; a distinct 2–3-art-pixel difference between every frame's loose cloth is not established.
- Heads and necks are redrawn, not copied unchanged. In the head-height band y=280..431, 73,827 of 73,856 guide foreground pixels differ in RGB. The scarf also reaches into the original neck/shoulder junction; preservation of the whole exposed neck fails.
- The general arm swings follow the guide, but hand contours and positions drift, particularly the forward hand in frame 1. Sleeves and shoulder contours are not exact overlays. Body and foot outlines are also redrawn, so precise anatomical pinning cannot be claimed.
- A near-magenta-excluding foreground bounding-box check gives bottom occupied rows 887, 877, 867, 887, versus guide rows 887, 871, 863, 887. Nothing extends below the global y=887 limit, but frames 2 and 3 extend approximately 6 and 4 image pixels below their own guide bottoms. These approximate raster bounds do not certify individual sole alignment.
- Far limbs are not consistently one full tone darker. In frame 1 especially, the far forward boot is bright while the near rear boot is dark; limb depth shading does not reliably follow the guide.
- Palette and background are not exact: 101,637 distinct RGB values; only 15 pixels equal #FF00FF. Most common colour is #FB03FA. Exact #24161f outline fidelity and exclusive use of the coded colour families fail.
- All 24,576 aligned 8x8 blocks contain multiple RGB colours. Fine colour variation and softened boundaries violate the strict flat-block, hard-edge and no-noise requirements, despite the broadly pixel-art appearance.

Raw-copy verification: source and saved PNG bytes match. SHA-256: `3590d2052bf8f6fe9c3b18d650efe96d0d88ea4c2211b19580581a88f7795dbb`.

## walk front

Exactly ONE built-in image-tool edit attempt was made for this sheet. Saved `curvy-o6-walk2-front.png` is the raw output, byte-for-byte unchanged: no resizing, palette snapping, retouching, cleanup or retry. Only the front walk sheet was generated in this run.

Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached `../bodytypes/body-guide-curvy-walk-front.png` as EDIT TARGET, `curvy-o6-stand.png` as DESIGN reference and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. Exact submitted prompt appended to `PROMPTS-curvy-o6.md` under `curvy-o6 walk front, attempt 1`.

The result is 1536x1024 with four front-facing walk frames. The red slit tunic, blue leggings, cyan folded-top boots and narrow belt, yellow buckle, two green front scarf ends, and single viewer-left cyan pouch remain recognizable. Hem/flaps visibly sway left in frame 1 and right in frame 3; scarf ends show distinct bends and lateral offsets across the sequence, with several changes visibly exceeding 2–3 art pixels. Lifted boots in frames 2 and 4 remain visibly connected to blue leggings. Heads are bald, hands bare, with no props, floor shadows or apparent cell-edge clipping.

Weaknesses — this is not a strict-compliance pass:

- Heads and necks were redrawn rather than copied untouched. In the head-height band y=280..431, 74,230 of 74,240 guide foreground pixels differ in RGB. Silhouette and shading also change. The scarf overlaps the neck/shoulder junction, so preservation of the whole exposed neck fails.
- Body and limb pinning is not exact. The sleeves and hands settle into very similar positions across all four frames; the asymmetric arm positions of contact frames are weakened. In frame 1 especially, the viewer-left hand extends below its guide position. Shoulders and torso contours have been redrawn, rather than precisely wrapped around the guide.
- Contact-frame boots are brought to nearly the same level, losing the guide's staggered foot positions. A near-magenta-excluding foreground bounding-box check gives bottom occupied rows 885, 885, 885, 883, versus guide rows 879, 887, 879, 887. Nothing extends below the global y=887 limit, but contact frames extend about 6 image pixels below their own guide bottom and passing frames end slightly above theirs. These approximate raster bounds do not certify individual sole alignment; the guide feet have not been exactly preserved.
- Far arm/leg shading is not reliably one full tone darker. Both boots and sleeves are similarly bright in contact frames; the depth distinction is much weaker than required.
- Motion is visible, but frame 4's hem remains strongly lifted/open over the raised knee instead of clearly settling and closing in a centred passing state. Pouch lag is modest and does not consistently show a full one-frame delay. A 2–3-art-pixel displacement of every loose component between every pair of frames cannot be claimed.
- Palette/background are not exact: 120,573 distinct RGB colours; only 6 pixels equal #FF00FF. Most common colour is #FB03FA. Exact #24161f outline fidelity and exclusive use of the coded colour families fail.
- All 24,576 aligned 8x8 blocks contain multiple RGB colours. Fine colour variation and softened boundaries violate the strict flat-block, hard-edge and no-noise requirements, despite the broadly pixel-art appearance.

Raw-copy verification: source and saved PNG bytes match. SHA-256: `a05c0b60f19566b83f24c21c20b337cea97fb0eeeef3d64ab68c5f54c1a16266`.


## walk back

Exactly ONE built-in image-tool edit attempt was made for this sheet. Saved `curvy-o6-walk2-back.png` is the raw output, byte-for-byte unchanged: no resizing, palette snapping, retouching, cleanup or retry. Only the back walk sheet was generated in this run.

Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached `../bodytypes/body-guide-curvy-walk-back.png` as EDIT TARGET, `curvy-o6-stand.png` as DESIGN reference and `../../r34-outfits/style-ref-r26.png` as STYLE ONLY. Exact submitted prompt appended to `PROMPTS-curvy-o6.md` under `curvy-o6 walk back, attempt 1`.

The result is 1536x1024 with four rear-facing walk frames. The red slit tunic, blue leggings, cyan folded-top boots and narrow belt, green scarf wrap, and single viewer-right cyan pouch remain recognizable. No front buckle or extra rear scarf tails were added. Hem/flaps visibly sway left in frame 1 and right in frame 3, with contact-to-contact displacement exceeding 2-3 art pixels. Boots remain visibly connected to leggings, including lifted feet. Heads are bald and featureless, hands bare; no props, floor shadows or apparent cell-edge clipping.

Weaknesses — this is not a strict-compliance pass:

- Heads and necks were redrawn, not copied untouched. All 75,776 guide foreground pixels in the head-height band y=280..431 differ in RGB. Silhouette and shading also change. The scarf/neck junction is reconstructed, so preservation of the whole neck fails.
- Body and limb pinning is approximate. Arm swing asymmetry is recognizable in contact frames, but hand contours, sleeve boundaries and shoulder shapes are redrawn. In frame 1 the viewer-left hand extends somewhat below the guide, and the opposite hand changes shape. Exact hand, shoulder and body silhouette preservation cannot be claimed.
- Soles do not retain their guide rows. A near-magenta-excluding foreground bounding-box check gives bottom occupied rows 881, 881, 881, 881, versus guide rows 887, 879, 887, 879. Contact frames finish approximately 6 image pixels above their guide bottoms and passing frames about 2 pixels below theirs. Nothing extends below y=887, but the individual guide foot positions and sole alignment fail. These approximate raster bounds do not certify every individual sole.
- Far-leg/boot darkening is visible in contact frames, but a full one-tone distinction is not consistent across the four frames. Far-arm darkening is especially weak; sleeves remain similarly bright. Depth shading does not reliably follow the guide throughout.
- The pouch remains almost stationary relative to the belt; the requested delayed swing is not clearly established. Frames 2 and 4 have somewhat different hem contours, but a 2-3-art-pixel displacement of every loose component between all frames cannot be claimed. The scarf is mostly occluded as expected from the back; scarf-end motion cannot be verified.
- The green scarf wrap is smaller and closer to a narrow collar than the fuller wrap in the standing design reference. The tunic back folds and hem treatment also change, so design matching is recognizable but not exact.
- Palette/background are not exact: 104,410 distinct RGB colours; only 6 pixels equal #FF00FF. Most common colour is #FB06FA. Exact #24161f outline fidelity and exclusive use of the coded colour families fail.
- All 24,576 aligned 8x8 blocks contain multiple RGB colours. Fine colour variation and softened boundaries violate the strict flat-block, hard-edge and no-noise requirements, despite the broadly pixel-art appearance.

Raw-copy verification: source and saved PNG bytes match. SHA-256: `e9f94d5626d49068768012f7a40cd705ac9052476d6e7ff9483e3612ec2ce93c`.


## Accepted by the round runner (Claude)

All four sheets attempt 1, checked by eye and measured (check.py: soles within 2 art px of the guide in every figure). curvy-o6 stand leaves about one art px of the guide shoulders uncovered on the outer arm edges (same baseline as the standard o6 reference).


## Round runner after the independent QC pass (qc/bodies-batch2.md)

All attempt 1 (accept with fixes): stand hands 2 art px low and shoulders slope at the top of the accepted range (like the o6 reference; owner's call); front walk forward boot planted in frames 1 and 3; back walk head slightly redrawn.
