# gnome-g1

## stand

- Exactly one built-in image-tool edit attempt was made. Only the standing sheet was requested and produced. The edit target was `bodytypes/body-guide-gnome-stand.png`; `../r34-outfits/style-ref-r26.png` was attached as style only. The exact submitted prompt is recorded in `PROMPTS-gnome-g1.md` under `gnome-g1 stand, attempt 1`.
- Saved `gnome-g1-stand.png` as an unchanged byte-for-byte copy of the raw tool output. No resizing, palette snapping, cleanup, compositing or repairs were performed. The saved PNG is RGB, 1536 × 1024. SHA-256: `5f47c3d7f766aa1bf4e1285160d12854852fa6bf0998e39dfd68bf96422fcf99`.
- Overall result: recognizable gnome tinker concept, but it does **not** satisfy the strict production constraints below. Retained as the sole requested raw attempt, not certified as compliant.

### What reads successfully

- Front, right-facing side and back remain in the guide's general locations with the empty rightmost area retained. The compact body and large bald head read as a gnome.
- The design includes a red patched waistcoat with multiple pockets, rolled white shirt sleeves, short blue trousers, green striped stockings, cyan pointed upcurled shoes, and a cyan belt with yellow buckle and attached small metal tools. Hands are bare and empty. There are no added facial features, hair, hats, scenery or visible ground shadows.
- Major garment pieces and their color-family roles are broadly consistent across the views. The back has large patch panels; front and side show small belt tools. Nothing visibly touches a cell or canvas edge.

### Honest weaknesses

- **Head and whole neck were not preserved.** The tool redrew the head contours, outlines and skin shading instead of retaining the guide pixels. In the original non-background head-region pixels at y=488–623, all 16,768 front pixels, 16,702 of 16,704 side pixels, and all 16,768 back pixels changed. The close white collar also occupies the neck/base-of-neck area, particularly in side and back views; the original whole neck is not untouched.
- **Pose and anchors are approximate.** The side hand is visibly lower and reshaped relative to the guide. Head tops are approximately y=491 instead of y=488. Front and back shoe bottoms reach approximately y=888 instead of the guide's y=880. Some extra shoe width is appropriate for curled toes, but exact body, hand and foot preservation was not achieved.
- **The background is not flat #FF00FF.** It appears magenta, but the most common RGB value is (251, 4, 250); only 3 pixels in the entire image equal #FF00FF. There is subtle variation across the nominally flat background.
- **The exact coded palette fails.** The raw result contains 80,683 distinct RGB colors. Even allowing every original guide color in addition to the complete clothing palette and magenta, 1,572,855 of 1,572,864 pixels fall outside that allowed set. The visual family assignment is broadly right, but exact hex colors and the required #24161f clothing outline are not reliably retained.
- **The 8×8 grid and clean flat-cluster requirement fail.** None of the 24,576 canvas-aligned 8×8 blocks is a single uniform color. Outlines, folds, tool shapes and pocket detailing contain finer-than-grid edges, softened transitions and fine tonal noise. This is pixel-art-like rendering, not strict hard-edged 8×8 pixel construction.
- **Cross-view detail consistency is not fully proven.** Front and side belt hardware reads similarly, but individual tools are simplified/partly occluded; their exact attachment locations cannot be confidently matched. Pocket and patch layouts read as the same outfit concept but are not an exact rotational construction. The waistcoat has fairly long lower panels that obscure much of the short trousers.

No retry was made because the user explicitly limited this run to exactly one image-tool attempt. No walk sheets were produced.


## walk side

- Exactly one built-in image-tool edit attempt was made for this run, using `bodytypes/body-guide-gnome-walk-side.png` as the edit target, `out/gnome-g1-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. The exact submitted prompt is appended to `PROMPTS-gnome-g1.md` under `gnome-g1 walk side, attempt 1`.
- Saved `gnome-g1-walk2-side.png` as a verified byte-for-byte copy of the raw tool output. No resizing, palette snapping, compositing, cleanup or repairs. RGB PNG, 1536 × 1024. SHA-256: `007700327ea52100d05a68c3a7a223aba571d7eec1fbcfe740ea42644ecbedfc`.
- Overall: recognizable four-frame right-facing gnome tinker walk with visible waistcoat motion, but **not compliant with the strict production constraints**. Retained as the sole requested raw attempt.

### What reads successfully

- All four frames carry the same broad outfit: red patched pocketed waistcoat, rolled white shirt sleeves and close white collar, short blue trousers, green striped stockings, cyan curled-toe shoes and tool belt, yellow buckle and attached tools. Hands are bare and empty; heads remain bald and featureless.
- Rear waistcoat panels visibly flare backward in contact frames 1 and 3 and settle closer to the body in passing frames 2 and 4. The contact-versus-passing silhouette change is approximately 2–3 guide art pixels or more. Pockets move with the panels.
- All sprites fit inside their cells with margins. No visible ground, floor shadow, hair, hat, face or handheld props. Shoes visually connect to stockings/shins; no obvious isolated floating foot.

### Honest weaknesses

- **Head and whole neck were redrawn, not preserved.** In the original non-background head region above y=624, changed pixels are 17,022/17,024 in frame 1, 16,768/16,768 in frame 2, 16,960/16,960 in frame 3, and 16,768/16,768 in frame 4. Head tops are approximately y=491 rather than y=488. Head contours/shading differ, and the white collar encroaches on/replaces original neck pixels. The shoulders sit close to the head, but this is not exact shoulder/neck preservation.
- **Foot and body pinning is approximate.** Using a magenta-exclusion foreground estimate, lowest visible rows are 884, 873, 868 and 884, compared with guide rows 887, 871, 871 and 887. Nothing extends below the sheet maximum y=887, but the soles do not retain their individual guide rows; frame 2 extends about two pixels too low while others end too high. Shoe shapes and shin/foot outlines are redrawn. Body silhouettes and limb lengths are not certified as exact.
- **Arm/hand anchoring is not pixel-exact.** The broad arm swings follow the guide, including the forward hand in frame 1 and lowered near hand in frame 3, but hands, forearm contours and cuff boundaries are reshaped. This is approximate pose adherence, not unchanged guide arms/hands.
- **Far-limb darkening is inconsistent.** Some rear legs/shoes read darker, particularly frame 3, but the one-full-tone rule is not reliably applied across the sheet. Frame 1's forward far leg is bright; frame 3's forward-reaching far arm is light rather than clearly darker than the near arm.
- **Secondary motion is only partly successful.** Contact-versus-passing hem movement is clear, but frames 2 and 4 remain fairly similar. A distinct 2–3-art-pixel forward overshoot in frame 4 is not convincingly established. Frames 1 and 3 also use similar trailing hems. Cuff motion is mainly driven by arm pose, not clearly independent cloth motion.
- **Exact design details are not fully retained.** The major pieces and color-family assignments match, but pocket/patch topology and exact tool-loop attachments are simplified or occluded, and their precise anatomical-side consistency cannot be certified. Belt/tool visibility varies with pose.
- **Background is not exact flat #FF00FF.** The most common RGB value is (251, 4, 250); only 10 pixels are exactly #FF00FF. The apparently magenta background has tonal variation.
- **Exact palette and outline fail.** The raw result contains 88,786 distinct RGB colors. Even allowing every guide color plus all permitted clothing colors and magenta, 1,572,826 of 1,572,864 pixels fall outside that set. The color families are visually recognizable, but exact hex shades and #24161f outlines are not reliable.
- **8×8 grid and clean flat-cluster rules fail.** Zero of 24,576 canvas-aligned 8×8 blocks is uniform. There are sub-grid details, softened boundaries and fine tonal texture/noise. The result is pixel-art-like rather than strict 8×8 hard-edged construction.

No retry was made because this run was explicitly limited to exactly one image-tool attempt. Only the walk side image was produced; the existing standing image was not modified.


## walk front

- Exactly one built-in image-tool edit attempt was made for this front sheet. Inputs were `bodytypes/body-guide-gnome-walk-front.png` (edit target), `out/gnome-g1-stand.png` (design reference), and `../r34-outfits/style-ref-r26.png` (style only). The exact submitted prompt is appended to `PROMPTS-gnome-g1.md` under `gnome-g1 walk front, attempt 1`.
- Saved `gnome-g1-walk2-front.png` as an unchanged byte-for-byte copy of the raw result: RGB, 1536 × 1024, SHA-256 `41a919526a52b6abf27a6afe39e45af15ac7172a44e75581ff689295a18c2f36`. No resizing, palette correction, compositing or cleanup. No retry.
- The four front-facing frames retain the recognizable reference design: red pocketed patched waistcoat, rolled white sleeves, blue shorts, green striped stockings, cyan curled shoes and belt, yellow buckle and attached tools. Tools remain on the viewer-left hip; hands are bare and empty. No hair, face, hat, ground or floor shadow is visible. All sprites have clear cell margins.

### Honest weaknesses

- **Exact head/neck preservation fails.** The heads were redrawn into a repeated shape, particularly losing the guide's distinct passing-frame geometry. In the original non-magenta pixels above y=624, changed pixels are 16,574/16,576, 16,511/16,512, 16,564/16,576 and 16,510/16,512 for frames 1–4. This region measures head preservation; the whole neck is also visually remodeled by the shirt collar and is not certified untouched. Head tops are approximately y=489 versus guide y=488.
- **Foot pinning and exact leg lengths fail.** The feet are reshaped and repositioned. Approximate visible sole bottoms for viewer-left/right foot regions are frame 1: 885/885 (guide 871/879); frame 2: 863/885 (guide 855/887); frame 3: 885/885 (guide 879/871); frame 4: 885/863 (guide 887/855). These result bounds use a magenta-background threshold, not exact colors. Nothing extends below y=887, but the original sole rows are not preserved and some feet are lowered. Raised shoes appear connected to stockings rather than floating, but their foreshortening and anchors differ from the guide.
- **Arms and hands are only approximately pinned.** The upper bodies repeat almost unchanged, with redrawn rectangular forearms and hands instead of retaining each guide contour and arm swing. The sleeves sit close to the shoulder/neck area, but exact shoulder-line and hand-pixel matching was not achieved.
- **Secondary motion is present but incomplete.** Lower waistcoat panels visibly change height/opening and lateral shape across the four frames, at roughly the requested 2–3-art-pixel scale in the displayed result. However, the prescribed left/center/right/center lateral sway is not cleanly demonstrated. Frames 2 and 4 retain similar cloth arrangements, and the viewer-left tools remain nearly vertical with no convincing one-frame-late pendulum motion. Rolled sleeves and upper pockets remain effectively frozen. A strict 8×8-grid displacement cannot be certified because the output does not follow that grid.
- **Far-limb contrast is inconsistent.** Stockings/shorts show some alternating dark/light separation, but both sleeves and forearms look similarly lit; the required full-tone darker far arm is not consistently rendered. Exact one-tone palette separation is also unsupported by the off-palette output.
- **Design fidelity is approximate.** Major pieces and tool side are retained, but panel patch shapes, lower pockets, fasteners and tool silhouettes simplify/change between frames. The lower waistcoat reads as broad swinging flaps; exact patch/pocket correspondence to the stand sheet is not established.
- **The exact palette and background fail.** The result has 104,965 distinct RGB colors. The most common background color is #FC06FA; there are zero exact #FF00FF pixels. Allowing all guide colors plus the full coded garment palette, outline and magenta still leaves 1,572,819 of 1,572,864 pixels outside the allowed set. The outline is visually dark but is not consistently exact #24161f.
- **Strict 8×8 blocks and flat clean clusters fail.** Zero of 24,576 canvas-aligned 8×8 blocks is uniform. Sub-grid edges, softened transitions and fine tonal variation remain in the clothing, head and background. This is pixel-art-like rendering, not exact block-grid production art.

Retained as the sole requested raw attempt, with these failures documented; not certified production-compliant. Only the front sheet was generated in this run.


## walk back

- Exactly one built-in image-tool edit attempt was made in this run, for the back walk sheet only. Inputs: `bodytypes/body-guide-gnome-walk-back.png` as edit target, `out/gnome-g1-stand.png` as DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. The exact submitted prompt is appended to `PROMPTS-gnome-g1.md` under `gnome-g1 walk back, attempt 1`.
- Saved `gnome-g1-walk2-back.png` as a verified byte-for-byte copy of the raw tool output. No resizing, palette snapping, compositing, cleanup or repairs. RGB PNG, 1536 × 1024. SHA-256: `e6fb019e1124acf983f509f50c56aee8feaeeced4f40f084eb19ecf8602aa8c9`.
- Overall: recognizable four-frame back-facing gnome tinker walk, but **not compliant with the strict production constraints**. Retained as the sole requested raw attempt.

### What reads successfully

- All four frames retain the broad design: red patchwork waistcoat, lower flap pockets, white rolled sleeves and close neckline, cyan back belt, short blue trousers, green striped stockings and cyan curled shoes. Large upper back patch panels retain their general arrangement. Yellow tools appear on viewer-right, the character's right hip in this back view.
- Heads remain bald and featureless; hands are bare and empty. No visible ground, floor shadow, scenery or cell-edge clipping. Feet appear connected to their stockings rather than floating. The general alternating bent/hanging arm pattern is recognizable.
- Lower waistcoat panels change opening, height and shape, particularly in frame 3. Far-leg clothing is visibly darker in several frames.

### Honest weaknesses

- **Head and whole neck were not copied unchanged.** Head outlines, shapes and shading were redrawn. Among original non-background guide pixels above y=624, the changed counts are 17,278/17,280, 16,895/16,896, 17,278/17,280 and 16,896/16,896 for frames 1–4. This region includes shoulder pixels near its bottom, so these are region-difference counts rather than a segmented head-only measurement. Head tops are approximately y=489 instead of y=488. The white collar occupies the neck/base area; whole-neck preservation fails.
- **Feet are not pinned exactly.** Threshold-based foreground measurements give left/right bottom rows of 883/883, 883/862, 883/863 and 863/883, compared with this supplied guide's 855/879, 879/863, 879/855 and 863/879. Frame 1's viewer-left lifted foot is substantially lowered; other soles drift by up to about 8 pixels. Nothing appears below the requested y=887 ceiling, but staying above that ceiling does not satisfy exact individual foot anchoring. The supplied guide itself has a lowest occupied row of y=879; its original feet take precedence over using 887 as a new target.
- **Arms, hands and shoulders are approximate.** Sleeves broadly follow the alternating guide poses, but hand contours and skin are redrawn, cuffs change the arm silhouette, and some hand endpoints shift. The shoulder/neck construction is taken partly from the standing design instead of preserving the guide exactly. Exact body silhouette and limb pinning were not achieved.
- **Secondary motion is incomplete.** Some lower-panel displacement is visible at roughly the requested scale, but a clear left/center/right/center sway of at least 16–24 image pixels is not established for all four frames. Frames 1, 2 and 4 have very similar hem arrangements; frame 3 provides the clearest difference. Tools remain nearly vertical without convincing one-frame-late swing. A strict art-grid displacement cannot be certified because the output does not follow the 8×8 grid.
- **Far-arm shading is inconsistent.** Far legs generally read darker, but the sleeves are similarly bright and the required full-tone darker far arm is not consistently shown. Exact one-tone palette separation is unsupported by the off-palette output.
- **Design fidelity is approximate.** The broad back patches and pockets survive, but the pockets, panel proportions and tool silhouettes change between frames. The wrench and tool holder are much more prominent from the back than in the standing back reference, where they are occluded. Exact detail placement and occlusion are not preserved.
- **Exact palette and background fail.** The raw image contains 93,373 distinct RGB colors; its most frequent background value is #FC06FA, with zero exact #FF00FF pixels. Allowing all original guide colors plus the full coded garment palette, outline and magenta still leaves 1,572,855 of 1,572,864 pixels outside the allowed set. The outline looks dark but is not consistently exact #24161f.
- **Strict 8×8 blocks and flat clean clusters fail.** Zero of 24,576 canvas-aligned 8×8 blocks is uniform. Sub-grid edges, softened transitions, fine tonal variation and small stitch-like details remain. This is pixel-art-like rendering rather than exact block-grid production art.

No retry was made because the user explicitly limited this run to exactly one image-tool attempt. Only the back sheet was generated in this run.


## Accepted by the round runner (Claude)

All four sheets attempt 1, checked by eye against the guide and measured (check.py: soles within 2 art px of the guide in every figure, no figure leaving the guide body uncovered beyond the clothing baseline).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for gnome-g1 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).


## walk back

### Attempt 2

- Exactly ONE built-in image-tool edit attempt was made in this run, for the back walk sheet only. All five requested briefs were read in full. Inputs: `bodytypes/body-guide-gnome-walk-back.png` (edit target), `out/gnome-g1-stand.png` (DESIGN reference), and `../r34-outfits/style-ref-r26.png` (STYLE ONLY). Exact prompt appended under `gnome-g1 walk back, attempt 2` in `PROMPTS-gnome-g1.md`.
- Saved `gnome-g1-walk2-back.png` unchanged, verified byte-for-byte against the raw tool output. RGB PNG, 1536 × 1024. SHA-256: `9aabb2f9cafc4f05b3b0612adcd610b2ce37c1fdd9b238f798292376db92617c`. No resizing, palette snapping, compositing, cleanup, pixel repair or second attempt.
- The explicit navy correction is present: upper viewer-right and lower viewer-left panels are navy blue in all four frames; the opposite panels remain red. No visible yellow rear tool or buckle was added. Continuous cyan back belt, red lower pockets, rolled white sleeves, blue shorts, green striped stockings and cyan curled shoes remain recognizable. Hands are bare and empty; heads bald; no ground/shadow or cell-edge clipping.
- Reference discrepancy: the supplied local standing sheet visibly has red-toned back panels rather than navy panels. The prompt deliberately prioritized the user's explicit navy-patch correction while retaining the broad back panel arrangement. Thus this result should not be described as a literal color-identical copy of that supplied standing image.

#### Honest weaknesses

- **Secondary motion is insufficient.** The lower panels and pockets vary slightly, but the four hems remain very similar. A clear left/center/right/center sway of at least 16–24 image pixels is not demonstrated; passing frames 2 and 4 are particularly repetitive. The required cloth motion is not met convincingly.
- **Head and whole neck preservation fails.** The tool redrew the heads, repeating a rounded standing-like shape with different shading and contours. Among original non-background guide pixels above y=616, changed/total counts for frames 1–4 are 15,872/15,872; 15,478/15,488; 15,871/15,872; 15,475/15,488. This checks the upper head region, not a segmented whole-neck mask. Head tops are approximately y=491 rather than y=488. The high white collar remodels/obscures the original neck area; whole-neck pixels are not preserved.
- **Exact foot anchoring fails despite retaining raised-foot ordering.** Threshold-based left/right sole rows are 867/887, 887/867, 887/867, 867/887. Actual guide rows are 855/879, 879/863, 879/855, 863/879. Thus feet end 4–12 image pixels below their respective guide soles. No output extends below y=887, but the guide's actual lowest row is y=879; the ceiling alone does not establish pinning. Contact frames correctly keep one foot higher, and shoes visually join their stockings without obvious floating feet.
- **Hands, arms and shoulders are approximate.** Alternating bent/hanging arms broadly follow the guide, but forearms and hands are reshaped, cuffs change their outlines, and hand endpoints are not preserved exactly. Shoulder/neck construction is redrawn from the costume style rather than copied from the guide.
- **Far-limb darkening is inconsistent.** Some leg and bent-arm areas are darker, but both sleeves often remain similarly bright. A full coded-palette tone difference for every far arm and leg is not established.
- **Design fidelity remains approximate.** Navy panel placement and absence of an extra yellow tool are successful, but pocket shapes, folds, patch proportions and lower-panel edges differ from the stand sheet. Exact detail correspondence is not certified.
- **Exact palette and flat background fail.** There are 100,032 distinct RGB colors. The most common color is #FB04FA, and there are zero exact #FF00FF pixels. Allowing every guide color plus the full specified clothing palette, outline and magenta still leaves 1,572,832 of 1,572,864 pixels outside the allowed set. The dark outline is not reliably exact #24161f.
- **Strict 8×8 grid and clean flat-cluster requirements fail.** Zero of 24,576 canvas-aligned 8×8 blocks is uniform. Sub-grid edges, softened transitions and fine tonal variation remain in the sprite and background.

Retained as the sole requested raw attempt, with weaknesses documented; not certified production-compliant. No other sheet was generated or modified in this run.


## BRIEF10-redo (round runner)

Back walk REDONE (attempt 2) per BRIEF10-redo: navy patches on the vest back, no extra yellow tool. Note for the integrator: in the raw coded colours the stand sheet's back-view patches are DARK RED (about rgb 136-155,30,32), not navy; attempt 1 (rejected/gnome-g1-walk2-back-attempt1.png) matched those raw colours. Attempt 2 follows the redo list's 'navy patches' (blue second family). If the stand really reads as dark red in game, swap attempt 1 back in or recolour the stand's patches to the second family.
