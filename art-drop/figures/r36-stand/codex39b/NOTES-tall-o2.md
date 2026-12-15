# tall-o2 QC

## stand

Exactly one built-in image-tool edit attempt in this run. Saved the raw PNG unchanged as `tall-o2-stand.png`; no cleanup, resizing, palette snapping or compositing. Exact submitted prompt appended to `PROMPTS-tall-o2.md` under `tall-o2 stand, attempt 1`.

Inputs: new `bodytypes/body-guide-tall-stand.png` as edit target, `out/old-legs/tall-o2-stand.png` as exact design reference, and `../r34-outfits/style-ref-r26.png` as style only.

Result: NOT a strict QC pass. Main design is recognizable and consistent across front, right-facing side and back: red coat, white cravat/cuffs, blue waistcoat/trousers, cyan belt/boots, yellow hardware, green hem edging, flap pockets and two-button rear waist tab. No hair, face, hat, props, floor shadow or apparent cell-edge clipping. Canvas is 1536x1024. Foreground bounds measured using distance greater than 40 from magenta end at y=887 in all three views; no visible sole overrun.

Weaknesses:
- Head and neck were regenerated, not copied unchanged. In the guide's foreground head region y=264..391, changed RGB pixels are 15,743/15,744 front, 16,192/16,192 side and 15,744/15,744 back. Head shading and outlines visibly differ. Neck preservation also fails visually.
- Arms/hands are not pixel-pinned. Front/back hands appear slightly lower and their shapes differ; side hand placement and silhouette differ as well. Bare skin is present, but exact guide endpoints were not preserved.
- Shoulders/collar appear lower than the guide shoulder line. The collar is close around the neck, but the exact shoulder/neck fit is not faithful enough to certify the standard-torso, legs-only change.
- Boots end on the requested sole row but their horizontal footprints differ from the guide, particularly in side view. Sole-row agreement alone does not establish exact leg or foot geometry.
- Exact coded palette and flat background fail: raw RGB image has 87,696 unique colours and only 32 pixels of exact #FF00FF. Background samples are (242,13,241) at (0,0) and (252,3,250) at (1400,500). Visible tonal texture persists in otherwise broad clusters.
- Pixel-art appearance is retained, but edges and interior shading are not consistently uniform 8x8 blocks; strict hard-grid/no-noise compliance fails.

No second attempt made, per the one-attempt limit. Walking sheets were not edited.

## walk side

Exactly one built-in image-tool edit attempt in this run. Saved raw result unchanged to `tall-o2-walk2-side.png`; SHA-256 comparison confirmed byte-identical copy of the tool output. No cleanup, resizing, palette snapping or compositing. Exact submitted prompt appended to `PROMPTS-tall-o2.md` under `tall-o2 walk side, attempt 1`.

Inputs: `bodytypes/body-guide-tall-walk-side.png` as edit target, `out/tall-o2-stand.png` as exact design reference, and `../r34-outfits/style-ref-r26.png` as style only. Read BRIEF12, BRIEF10, BRIEF8, this folder's BRIEF and both referenced r34 briefs in full.

Result: NOT a strict QC pass. The four right-facing frames retain the recognizable red frock coat, white cravat/cuffs, blue waistcoat/trousers, cyan belt/boots, yellow hardware and green edging. Contact tails visibly flare backward, while passing tails hang lower; frame 4 has a broader forward-swinging hem than frame 2. Visible displacement exceeds 2-3 art pixels between contact and passing poses. No hair, face, hat, props, floor shadow, floating detached feet or cell-edge clipping is apparent. Canvas remains 1536x1024.

Weaknesses:
- Head and neck were regenerated rather than copied unchanged. Comparing guide foreground pixels above y=400, all 17,152 / 16,832 / 17,216 / 16,832 pixels respectively differ in RGB across frames 1-4. Head outlines and shading visibly differ. The high cravat/collar also changes or covers the guide neck; exact whole-neck preservation fails.
- Arms and hands are not exactly pinned: outlines, shapes and endpoints change, especially the contact-frame hands. Sleeves resemble the intended arm poses, but exact endpoint/shoulder-line preservation cannot be certified.
- Foot silhouettes and sole rows drift. Foreground maxima (distance greater than 40 from magenta) are y=879, 874, 864, 882; the guide's corresponding maxima are y=879, 871, 863, 887. No figure exceeds y=887, but matching the overall maximum is not the same as preserving each foot. Passing frame 4 ends about five image pixels too high. Contact forward feet remain visibly higher than back feet, but exact footprints/angles are changed.
- Far-limb shading is inconsistent: frame 1's forward far leg/boot is too bright relative to its near trailing limb. The one-full-tone darker far-arm/far-leg rule is not reliably maintained across all frames.
- Coat motion is substantial, but frames 1 and 3 use similar backward tail silhouettes. A distinct 2-3-art-pixel displacement for every corresponding loose-cloth feature between every frame is not established. Frame 4's hem also broadens noticeably, risking a change in coat volume rather than purely cloth motion.
- Exact coded palette and flat background fail. The raw RGB image contains 122,199 unique colours and zero exact #FF00FF pixels; the top-left background pixel is (239,16,239). Broad clusters retain tonal variation and edge noise. Strict uniform 8x8 blocks, hard edges and no-speckle compliance fail.
- Small hardware/pocket details vary in visibility and shape across frames; exact design-detail consistency cannot be certified.

No second attempt made, per the explicit one-attempt limit. Only the walk side image was generated in this run.

## walk front

Exactly one built-in image-tool edit attempt in this run. Saved raw output unchanged as `tall-o2-walk2-front.png`; byte-for-byte copy verified by SHA-256. No resizing, palette snapping, cleanup or compositing. Exact submitted prompt appended to `PROMPTS-tall-o2.md` under `tall-o2 walk front, attempt 1`.

Inputs: new legs-only tall `bodytypes/body-guide-tall-walk-front.png` as edit target; `out/tall-o2-stand.png` as DESIGN reference; `../r34-outfits/style-ref-r26.png` as STYLE ONLY.

Result: NOT a strict QC pass. Canvas is 1536x1024. The red frock coat, white cravat and cuffs, blue waistcoat/trousers, cyan belt/boots, yellow hardware, green hem edging and paired flap pockets remain recognizable across four frames. Coat hems visibly flare left in frame 1 and right in frame 3, with more centred passing frames; motion appears to exceed 2–3 art pixels. Boots remain visibly connected to trouser legs. No hair, face, hat, props, floor shadow or apparent cell-edge clipping.

Weaknesses:
- Head and neck were regenerated rather than copied unchanged. Foreground head-region pixels (y=264..391) changed in frames 1–4: 15,807/15,808; 15,487/15,488; 15,613/15,616; 15,488/15,488. Shapes/shading differ visibly, and exact whole-neck preservation is not achieved.
- Arms and hands are not pinned: the result repeats a near-standing sleeve/hand arrangement, with hands lower than the guide, especially in contact frames. Shoulder/collar placement also does not faithfully preserve the guide shoulder line. The close collar is present, but that does not establish correct neck geometry.
- Foot pinning fails. Measured left/right foot-region bottom rows, using pixels more than 40 RGB units from magenta: frame 1 guide 863/871 versus result 886/886; frame 2 guide 831/887 versus result 836/886; frame 3 guide 871/863 versus result 886/871; frame 4 guide 887/831 versus result 886/836. Contact frame 1 incorrectly levels the feet, and contact legs/boots extend below their original endpoints. No result foot exceeds overall y=887, but that alone does not satisfy exact guide sole rows.
- Far limbs are not consistently one full tone darker; the sleeve shading largely repeats across poses and does not reliably follow the guide's alternating depth cues.
- Exact palette and flat background fail: raw RGB has 121,277 unique colours and only 8 exact #FF00FF pixels. Corner background is (239,15,241). Tonal noise/soft colour variation persists in otherwise broad clusters.
- Pixel-art appearance is retained, but strict solid 8x8 grid, hard-edge and no-noise requirements fail. Detail contours and cuff/pocket shapes are not perfectly identical across frames.

No retry performed, per the explicit one-attempt limit. Only the requested front-walk image and its prompt/QC records were written in this run.


## walk back

Exactly ONE built-in image-tool edit attempt in this run. Raw result saved unchanged as `tall-o2-walk2-back.png` (1536x1024); SHA-256 comparison confirmed byte-identical copy of the tool output. No cleanup, resizing, palette snapping or compositing. Exact submitted prompt appended to `PROMPTS-tall-o2.md` under `tall-o2 walk back, attempt 1`. Inputs: new `bodytypes/body-guide-tall-walk-back.png` edit target, `out/tall-o2-stand.png` exact DESIGN reference, `../r34-outfits/style-ref-r26.png` STYLE ONLY.

Result: NOT a strict QC pass. Recognizable consistent o2 rear construction: red frock coat, broad rear collar, center seam, two gold buttons on rear waist tab, hip flaps, white cuffs, green hem/vent trim, blue trousers and cyan boots. Coat tails visibly swing left in frame 1 and right in frame 3, with more centered passing frames, exceeding 2-3 art pixels in the contact-phase changes. No apparent detached feet, hair, face, hat, props, floor shadow or cell-edge clipping.

Weaknesses:
- Leg/boot pinning FAILS. Approximate per-foot bottom rows measured against magenta with a >60 maximum-channel-distance threshold, image-left/right: frame 1 = 886/935 (guide 839/887); frame 2 = 929/878 (guide 879/847); frame 3 = 935/878 (guide 887/839); frame 4 = 886/929 (guide 847/879). Several soles overrun the absolute y887 limit by 42-48 image pixels. Foot offsets remain visible but their exact positions, footprints and leg lengths are wrong.
- Heads and necks are regenerated, not copied. In the guide foreground head region y256..391, changed RGB pixels are 16000/16000, 15872/15872, 16000/16000 and 15872/15872 across frames. Their shapes and shading visibly differ from the guide; neck pixel preservation also fails visually.
- Arms and hands are not pinned: the result repeats a largely standing arm configuration across all four frames. Contact-frame hand-height asymmetry is lost, and hands end lower than the guide, especially the higher hand in frames 1 and 3. Sleeves/cuffs therefore do not merely wrap the original poses.
- Collar is close around the neck, but garment shoulders appear lower than the guide shoulder line. Exact standard-torso and neck fit is not preserved.
- Far-limb one-tone-darkening is not consistently enforced. Sleeve shading mostly repeats the same lighting across frames rather than clearly following the guide's alternating far-arm assignment; boots are similarly bright in multiple depth positions.
- Motion is strongest between contact frames. Passing frames 2 and 4 have very similar hem silhouettes; a 2-3 art-pixel cloth difference between every frame is not established. Upper coat and cuffs remain comparatively frozen.
- Exact palette/background FAILS: 105296 unique RGB colours; zero exact #FF00FF pixels. Background samples: (240,19,241) at (0,0), (250,9,250) at (768,100), (251,5,250) at (1500,1000). Visible tonal texture persists. Hard uniform 8x8 blocks, exact #24161f outlines and flat coded colour clusters are not maintained consistently.

No retry performed, as explicitly limited to one image-tool attempt. Only the walk-back sheet was produced in this run.

## walk back

### Attempt 2

Exactly ONE built-in image-tool edit attempt in this run. Raw result saved unchanged as `tall-o2-walk2-back.png`, 1536x1024. SHA-256 comparison confirmed byte-identical copy of the tool output. No cleanup, resizing, palette snapping or compositing. Exact submitted prompt appended to `PROMPTS-tall-o2.md` under `tall-o2 walk back, attempt 2`. Inputs: `bodytypes/body-guide-tall-walk-back.png` as edit target, `out/tall-o2-stand.png` as exact design reference, and `../r34-outfits/style-ref-r26.png` as style only. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF and both referenced r34 briefs in full.

Result: NOT a strict QC pass. The previous overall below-y887 overrun is absent, but individual foot positions still fail. Recognizable rear o2 design: red frock coat, folded rear collar, center seam, two gold rear waist-tab buttons, hip flaps, white cuffs, green hem/vent trim, blue trousers and cyan boots. Contact-frame tails visibly sway left/right by more than 2-3 art pixels. Hands are bare; no apparent floating detached feet, hair, face, hat, props, floor shadow or cell-edge clipping.

Weaknesses:
- Foot pinning FAILS. Per-foot bottom rows (screen-left/right), measured below y800 with maximum-channel distance from magenta >60: frame 1 guide 839/887 vs result 877/885; frame 2 guide 879/847 vs result 884/871; frame 3 guide 887/839 vs result 884/877; frame 4 guide 847/879 vs result 871/884. Lifted feet extend 24-38 image pixels below their own guide endpoints. Contact foot-height differences are compressed. Staying above the global y887 limit does NOT establish correct leg lengths or foot geometry. Boot footprints and orientations also differ visibly from the guide.
- Head and neck were regenerated rather than copied unchanged. Guide foreground head-region pixels y256..391 changed: 15998/16000, 15870/15872, 16000/16000, 15871/15872 in frames 1-4. Neck shapes/shading also visibly differ.
- Arms retain the contact-phase high/low hand asymmetry better than the prior attempt, but exact hand shapes and endpoints are not preserved; several hands extend lower than the guide. Shoulders and collar are lower than the guide shoulder line, so the standard torso/neck fit is not faithfully pinned.
- Far-limb one-tone darkening is not consistently enforced: the raised far boots remain bright cyan, and sleeve shading does not consistently follow the guide depth assignment.
- Secondary motion is clear in contact frames. Passing frames 2 and 4 remain very similar; a 2-3-art-pixel difference between all four cloth silhouettes is not established. Upper coat/cuff construction is comparatively static and detail contours vary.
- Exact palette/background FAILS: 101,953 unique RGB colours, zero exact #FF00FF pixels; top-left background (241,24,240). Tonal variation persists in broad clusters. Strict uniform 8x8 blocks, exact #24161f outlines, hard edges and no-noise compliance are not achieved.

No retry made. Only the requested walk-back sheet and its prompt/QC records were written in this run.
