# r35 children: review of the raw Codex results

Checked each sheet by eye and with measure.py (feet/head offset against the guide), 2026-12-14.

| file | result |
|---|---|
| kh1 | pass: scruff, cowlick, gap-toothed grin, freckles; brows a little heavy for a child |
| kh2 | pass: braided pigtails with blue ribbons, straight fringe, small o mouth; pigtails make it wider than the guide head, which is intended |
| kh3 | pass on the shirt guide (head-guide-shirt.png), see the kh3 notes at the end |
| k1-idle | pass on the 2nd attempt (1st had shoes 3 art px below the guide feet, in rejected/k1-idle-a1-feet-low.png) |
| k1-walk-side | pass; the knee patch stays on the rear leg in both contact frames (should switch legs) |
| k1-walk-front | pass on the 2nd attempt (1st: shoes 3 art px low); frame 4 near shoe has a pointed toe |
| k1-walk-back | pass; hem sway is small |
| k2-idle | pass; skirt a little below the knee |
| k2-walk-side | pass; bow and skirt swing clearly |
| k2-walk-front | pass on the 2nd attempt (1st: shoes 4-5 art px low) |
| k2-walk-back | pass; bow swings with the skirt |

All sheets share the known raw-tool issues: off-palette noise (tens of thousands of colours), not a clean 8x8 grid, head shading redrawn. These are left for the cleanup step.
k1 walk-side and walk-back used the first k1 idle as their design reference (same design, only feet differed).

# Children outfit notes

## k2-idle

- Deliverable: `k2-idle.png`, the unchanged raw second built-in image-tool result, 1536×1024. Byte-for-byte copy verified; no resizing, palette snapping, compositing, or cleanup. Only k2 idle was attempted.
- Both calls edited `body-guide-kid-idle.png` with `style-ref-r26.png` attached as style only. The final full prompt is in `k2-idle-prompt.txt`. First attempt retained in `rejected/k2-idle-attempt1.png`; one retry made as required by the brief.
- The three views show the same red pinafore, white long-sleeved blouse, blue stockings, green sash/back bow, and cyan shoes with yellow buckles where visible. The side faces right. Heads remain bald and featureless; no props or ground shadow were added.

Honest weaknesses — this is not a strict production-compliant sheet:

- Heads and necks were redrawn, not preserved untouched. The head silhouettes gained dark outlines, and their shading changed. More than 99.9% of pixels in each original head bounding rectangle differ (this includes background pixels within those rectangles).
- The coded palette and solid magenta background are not exact. The output contains 56,187 distinct RGB colours, including fine texture and near-colour variations. The most common backdrop colour is #fb04fa rather than #ff00ff.
- The apparent pixel-art grid is not a strict 8×8 grid: none of the 24,576 aligned 8×8 blocks is completely uniform. Some edges and fold boundaries have fine irregularities. The retry reduced visual detail, but did not eliminate texture/noise.
- Hand shapes and positions drift, especially the center profile hand, which sits lower than in the guide. Shoes roughly follow original foot locations but their contours and placement are not exact; exact mannequin preservation was not achieved.
- Skirt hems fall lower than the requested knee length, leaving relatively short visible stocking sections. The back bow is large and readable but quite angular, with long tails.
- The low collars leave only a narrow visible neck strip; the round collar reads rather square on this grid. Blouse and sash details have small view-to-view differences.

## k2-walk-side

- Deliverable: `k2-walk-side.png`, unchanged raw second built-in image-tool result, 1536×1024. SHA-256 comparison confirmed byte-for-byte copying from the generated PNG. No resizing, palette snapping, compositing, or cleanup. Only the k2 side-walk sheet was made.
- Both attempts edited `body-guide-kid-walk-side.png` with `out/k2-idle.png` attached as the exact outfit design reference and `style-ref-r26.png` attached for style only. The final prompt is in `k2-walk-side-prompt.txt`. First attempt retained in `rejected/k2-walk-side-attempt1.png`; one retry made as required by the brief.
- All four right-facing frames retain the red pinafore, white blouse, blue stockings, green waist sash/back bow, and cyan shoes with yellow buckles. The bow remains behind the body (left on this sheet). No scarf was added because the k2 idle design has none. Heads remain bald and featureless; no props, ground, or floor shadows were added.
- Secondary motion is visibly present: the skirts flare backward in the contact frames and settle in the passing frames, while the bow tails extend backward on contact and hang lower on passing. The silhouette changes span several apparent art pixels. Frame 4 has a more forward-projecting skirt and a distinct downward bow-tail arrangement. Exact 2–3-art-pixel displacement is not certified because the output does not actually obey the block grid.

Honest weaknesses — this is not a strict production-compliant sheet:

- Heads and necks were repainted rather than left untouched. Head outlines and shading differ from the guide. About 99.996–100% of pixels differ in the four checked head rectangles (including background inside those rectangles). Collars expose only a short neck strip.
- The palette and magenta are not exact. The output contains 76,484 distinct RGB colours; the most common colour is #fb04f9 rather than #ff00ff. Fine colour texture remains, including within apparently flat regions.
- None of the 24,576 aligned 8×8 blocks is completely uniform. The image has a coarse pixel-art appearance but fails the strict 8×8 grid, hard-edge, and noise-free requirements.
- Foot placement broadly follows the guide, but shoe outlines, toe angles, leg contours, and some hand shapes drift. The lifted passing-frame shoes appear connected to their shins; their exact original silhouettes and positions are not preserved. Body and hands are not pixel-pinned.
- Far-side shading is inconsistent. In particular, frame 1's forward far leg is not reliably a full tone darker than its near leg, and frame 3's forward far sleeve is too light. Exact one-tone separation was not achieved.
- Outfit pieces and colour roles match the idle reference, but bib/strap shapes, folds, bow loops, and tail shapes vary. The two tails are less clearly separated in frame 2. The low round collars read angular. Skirt hems tend below knee length and leave short visible stocking sections.
- Motion is clearer between contact and passing than between the two contact frames. A consistent delayed bow response is not clearly established, and the front hem does not always visibly lift over the forward knee. The sheet still needs review in an animation preview before production use.


## kh1

- Saved `out/kh1.png` as an unchanged byte-for-byte copy of the second built-in image-tool result. Canvas is 1536x1024. No resizing, palette snapping, compositing, or cleanup was performed. Both calls attached `head-guide.png` as the edit target and `style-ref-r26.png` as style only. The final prompt is in `out/kh1-prompt.txt`.
- The first attempt is preserved in `out/rejected/kh1-attempt1.png`: it included separate eye whites, texture, and altered body pixels. Retried once as required by the brief.
- Visually, the saved result has a round childlike face, freckles, a gap-toothed grin, oversized short messy grey hair, uneven fringe and a crown cowlick. View order is front, right-facing profile, back. The hairstyle broadly agrees across views, although lock shapes are approximate and the hair is quite bulky for a short cut.
- Strict colour requirements FAILED: the saved image has 62,386 RGB colours; 1,572,702 of 1,572,864 pixels fall outside the combined allowed palette (including the preserved guide outline colour). No pixel is exactly iris green #20c040. The background looks magenta but is not flat #FF00FF: none of the top 300 rows' pixels is exact #FF00FF.
- Strict 10x10 grid / hard-flat-fill requirements FAILED: all 15,504 full sampled blocks on the guide grid contain multiple colours. Visible small freckles, tooth details, edges and surface texture also depart from the coarse art-pixel scale.
- Body preservation FAILED: 117,596 original non-background body pixels at y >= 652 differ from the guide; including background, 571,287 pixels differ in that region. Placement and silhouettes look close, but the bodies are not unchanged at pixel level.
- Eyes improved versus attempt 1: they read as green irises with one pale glint and no obvious separate sclera. However, the green and glint colours, exact 3x3-art-pixel shape, and single 10x10 glint are not exact. The front eyes appear somewhat narrow and the eyebrows remain heavier/angularer than the requested soft child brows. The side nose is more projecting than a tiny nose hint.
- This is the best of the two raw attempts, not a fully compliant production sprite. The remaining failures are documented rather than repaired because the requested deliverable must remain raw.


## k1-idle

- Saved `k1-idle.png` as the unchanged raw PNG from the built-in image tool, after one retry. Byte-for-byte SHA-256 verified against the tool output: `af861dd0a0978e816b42d19fc7cdebd22e5c7ed0708bd755ea093f9040a2b46b`. No resizing, palette snapping, compositing or cleanup was performed. Dimensions are 1536×1024.
- Both calls attached `body-guide-kid-idle.png` as the edit target and `style-ref-r26.png` as STYLE ONLY. The final prompt is saved in `k1-idle-prompt.txt`. Only k1 idle was attempted; no heads, k2 or walk sheets were made.
- The three views are dressed in the requested broad outfit: red tunic, blue knee breeches, green short scarf and single front knee patch, cyan tied belt and ankle shoes. Heads remain bald and featureless, necks are visible, and there are no props or ground shadows. The retry removes the first attempt's duplicate patch on the back.

Honest weaknesses — this result does NOT pass the strict brief:

- Feet and limb geometry are not pinned exactly. Approximate non-magenta figure bounds end at y=912 in all three output views, versus y=888 for front/side and y=880 for back in the guide (exclusive bounds). This is a substantial downward extension, beyond a claim of exact foot preservation. Side elbow/hand placement also drifts, despite improving on the first attempt's straightened arm.
- Head and neck pixels were redrawn rather than preserved. Of the original foreground head pixels in y=440–591, 17,538/17,600 front, 18,046/18,112 side, and 17,512/17,600 back changed RGB values. Bald silhouettes look similar, but shading and edge fidelity fail the untouched requirement.
- Exact palette compliance fails: the raw result contains 64,564 RGB colors. Even the background is not flat #FF00FF: the most frequent color is #FC03FA, and only 6 pixels are exact #FF00FF. Clothes visually use the coded color families but do not use only their specified hex values.
- Strict 8×8 blocks fail: all 24,576 aligned 8×8 tiles contain color variation. Fine texture and softened color transitions remain within apparently chunky shapes; this is not clean flat production pixel art.
- The rope belt reads partly as a flat narrow belt, particularly from the back. The tunic collar is not equally wide/readable in every view. Scarf and cuff construction vary somewhat across views, so identical construction is not fully achieved.
- First attempt retained unchanged at `rejected/k1-idle-attempt1.png`: it duplicated the knee patch on the rear, straightened the side arm, and also failed exact colors, flat grid and untouched-head preservation. The brief's single retry was used; the final file is retained as the requested raw deliverable, not certified production-ready art.

## k1-idle (second attempt)

- Saved `out/k1-idle-a2.png`, 1536×1024, as a byte-for-byte copy of this attempt's single built-in image-tool result. SHA-256: `cac40a84d644ad3bdcb30bccc4952e30d0f22325d12733dda34d7fbe96933ff0`. No resizing, palette snapping, compositing, or cleanup. Existing `out/k1-idle.png` was not overwritten.
- Attached `body-guide-kid-idle.png` as the edit target, `out/k1-idle.png` as clothing design reference only, and `style-ref-r26.png` as STYLE ONLY. Full submitted prompt: `out/k1-idle-a2-prompt.txt`. It explicitly required shoes inside the guide footprints, front/side bottoms at y=888 exclusive and back at y=880 exclusive, and unchanged bald heads/necks.
- Visually retains the red tunic and wide collar, cyan tied belt, blue breeches with one green patch at the front viewer's right knee, short green scarf, cyan soft ankle shoes, and pushed-up sleeves. No duplicate rear patch is visible. The shoes are substantially higher than in the rejected sheet.

Honest weaknesses — this attempt still does NOT meet the exact production constraints:

- Sole alignment is improved but not exact. Approximate foreground bounds end at y=882 front, y=882 side, and y=881 back (exclusive), versus guide y=888, y=888, and y=880. Front/side therefore end about 6 image pixels too high; the rear has approximately 1 pixel of downward edge fringe. These measurements classify magenta-like background as R>180, G<100, B>180 because the generated background is not exact magenta. Visually the shoe soles cluster around the y=880 grid line; they do not follow the original individual foot silhouettes or their differing heights.
- Shoe/ankle silhouettes are not contained exactly within the guide. In the y=832–899 foot region, the output has approximately 487 front, 13 side, and 776 back non-background pixels where the guide is background. The feet were redrawn and reshaped rather than simply clothed in place. Pose preservation also fails visibly at the profile forearm/hand, which hangs lower than the guide's bent hand.
- Heads and necks were redrawn, despite remaining bald and featureless. In original foreground head pixels at y=440–591, RGB values changed for 17,599/17,600 front, 18,112/18,112 side, and 17,600/17,600 back pixels. Head shading and outlines resemble the design reference more than the untouched guide.
- Exact coded colours and flat background fail: 63,527 distinct RGB colours; most common colour #FC02FA; only 14 pixels are exact #FF00FF. Clothes visually follow the intended colour families but include many unapproved near-colours and surface variations.
- Strict 8×8 uniform blocks fail: 0 of 24,576 aligned blocks are uniform. Fine texture and softened edges remain in the raw image.
- The belt still reads mostly as a flat narrow strap, especially at the back. Collar, scarf, cuff and knot construction vary between views. These defects are recorded without repairing the requested raw result. No further generation was made for this explicitly requested second attempt.


## kh2

- Saved `out/kh2.png` as the unchanged raw second built-in image-tool result, 1536x1024. Byte-for-byte copy verified; SHA-256: `c6cfeccbea97b97237e9f21ef2e3d37b0f46bd6524ee789a79cf2fa102681535`. No resizing, palette snapping, compositing or cleanup was performed. Only kh2 was worked on.
- Both calls attached `head-guide.png` as the edit target and `style-ref-r26.png` as STYLE ONLY. The final full prompt is saved in `out/kh2-prompt.txt`. First attempt retained unchanged in `out/rejected/kh2-attempt1.png`; one retry made as required by the brief. The first attempt had vague braid structure, textured blocks and altered body pixels.
- The final sheet shows front, right-facing profile and back views, with oversized grey hair, a straight fringe, short sideways plaits and blue end ribbons. Braiding is more readable than in the first attempt. The face is round and childlike with full cheeks and a small chin. Hair is visibly wider than 1.4 times the bare head. Bodies remain recognizable as the guide mannequins, with no added clothes, props or ground.

Honest weaknesses — this raw result does NOT pass the strict brief:

- Exact palette compliance FAILED: 75,809 distinct RGB colours; 1,572,749 of 1,572,864 pixels fall outside the specified palette plus the original guide outline colour. There are zero pixels of exact iris green #20c040. Neutral greys, blues and green are approximate visual families only.
- Flat #FF00FF background FAILED: only 2 pixels in the entire image are exact magenta, and none of the top 300 rows is exact #FF00FF. The most common colour is #F904FA. Fine colour variation remains throughout the background and drawn areas.
- Strict 10x10 grid and flat hard-edged pixels FAILED: none of 15,504 full blocks sampled on the original guide grid (x=8 mod 10, y=2 mod 10) is uniform. Visible fine edge detail, especially the curved eyebrows and braid seams, also falls below the requested art-pixel scale.
- Unchanged body pixels FAILED: at y >= 652, 117,654 of 117,700 original non-background mannequin pixels differ from the guide; 571,345 pixels differ when background is included. Overall placements look close, but silhouettes and shading were redrawn and exact preservation cannot be claimed.
- The front mouth is a tiny filled reddish square rather than a clearly open small o; the profile mouth is only a red edge mark. The profile nose projects more than a tiny hint. Brows are relatively thin but visibly curved and too finely drawn for the required grid.
- Eyes visually read as green with a pale glint and no obvious separate sclera, but the dark rim is strongest at the top and sides and is not cleanly continuous underneath. Exact 3x3-art-pixel irises, exact green/white colours and a single uniform 10x10 white glint are not achieved.
- The same hairstyle is recognizable across views, but braid lobe counts, ribbon shapes and highlight bands vary; side-view far-braid occlusion is approximate. Front fringe tips are slightly uneven rather than perfectly straight. The crown is very tall and bulky.
- Kept the second raw attempt after the brief's one retry. Remaining defects are documented, not repaired, to preserve the requested raw output.

## k2-walk-front

- Deliverable: `k2-walk-front.png`, the unchanged raw second built-in image-tool result, 1536×1024. Byte-for-byte SHA-256 comparison confirmed the copy matches the tool output. No resizing, palette snapping, compositing, or cleanup.
- Both calls attached `body-guide-kid-walk-front.png` as the edit target, `out/k2-idle.png` as the exact outfit design reference, and `style-ref-r26.png` as style only. One retry was made after the first result failed guide preservation. First attempt retained as `rejected/k2-walk-front-attempt1.png`; final full prompt saved as `k2-walk-front-prompt.txt`. Only the front walk sheet was generated in this task.
- All four frames visibly retain the red pinafore, white blouse, green waist sash/back bow, blue stockings, and cyan shoes with yellow buckles. The skirt flares left in frame 1 and right in frame 3, with more centered passing frames. Visible green back-bow portions lag to the left in frame 2 and right in frame 4. Major cloth changes are visibly several art pixels, rather than a frozen repeated hem. No scarf was added because k2 has none. Heads remain bald and featureless; no props or ground shadow were added.

Honest weaknesses — this is not a strict production-compliant sheet:

- Heads and necks were redrawn rather than preserved untouched. Head outlines and shading changed. Pixel comparisons in the four original head rectangles (including surrounding background inside each rectangle) found 100%, 100%, 100%, and 99.996% changed pixels. The collars leave only a narrow neck strip and read more square than round.
- Hands, arms, legs, and shoes are not exactly pinned to the guide. Shoes extend lower than the guide feet; hand shapes and some heights drift. Lifted shoes appear connected to stockings, but their original placement and exact leg silhouettes were not maintained.
- Far-leg shading is visibly darker, but the arm shading does not consistently follow the alternating far arm; it tends to keep the viewer-right sleeve darker. A strict one-coded-tone depth difference is not achieved.
- The broad outfit pieces match, but fold shapes, straps/collar proportions, hem height, and back-bow geometry differ from the idle reference. The bow appears as separated-looking green lobes at the sides in passing frames, with its attachment obscured behind the arms; full bow/tail identity and continuous swing cannot be verified from these front views. The hem sits low and is strongly lifted on contact frames.
- Exact coded colours and flat magenta failed: the raw image has 81,163 unique RGB colours, and its most common colour is #fb07fa, not #ff00ff. Fine texture and near-colour variations remain despite the prompt forbidding them.
- None of the 24,576 aligned 8×8 blocks is completely uniform. The image has a coarse pixel-art appearance but softened/fine edges and texture, so it is not true hard-edged 8×8-grid artwork.

### Second requested attempt — foot-height correction

- Replaced `out/k2-walk-front.png` with the unchanged raw retry from this task, 1536×1024. Byte-for-byte equality with the built-in image-tool PNG verified; SHA-256: `4536f241634f77b357b172f82f7ef48a0a49ef0b8f96f9b6df5357a66f0b3a1f`. No resizing, palette snapping, compositing or cleanup.
- Both calls attached `body-guide-kid-walk-front.png` as the edit target, `out/k2-idle.png` as the exact outfit design reference, and `style-ref-r26.png` as STYLE ONLY. Prompts are `k2-walk-front-a2-prompt.txt` and `k2-walk-front-a2-retry-prompt.txt`. Only the front walk sheet was generated. The brief's one retry was used; this task's first result is retained in `rejected/k2-walk-front-a2-attempt1.png`. The earlier rejected low-shoe deliverable remains in `rejected/k2-walk-front-a1-feet-low.png`.
- All four frames visibly retain the red pinafore, white blouse, green waist sash/back bow, blue stockings and cyan shoes with yellow front buckles. No scarf was added because the k2 reference has none. Heads remain bald and featureless; neck strips remain visible. No props, floor or floor shadow. Lifted shoes appear connected to their shins.

Honest weaknesses — this second requested attempt STILL FAILS the strict brief:

- Foot pinning remains inaccurate. A tolerant foreground mask (background defined by R>180, G<100, B>180) in the foot region gives approximate bottom coordinates, exclusive, for viewer-left/right feet: frame 1 `[877,884]` versus guide `[864,880]`; frame 2 `[855,884]` versus `[848,888]`; frame 3 `[884,862]` versus `[880,864]`; frame 4 `[884,854]` versus `[888,848]`. Differences are `[+13,+4]`, `[+7,-4]`, `[+4,-2]`, `[-4,+6]` image pixels. Positive values extend below the guide. Shoes also broaden and shift sideways; soles/toes do not retain the exact original contours. This improves the previously reported 24–40-pixel lowering but does not solve it. Measurements are approximate because the generated edges are not clean binary blocks.
- Heads and necks were repainted rather than preserved untouched. In original foreground pixels at y=440–599, changed counts are 18,868/18,880; 18,491/18,496; 18,873/18,880; and 18,496/18,496. Rounded silhouettes, added outlines and changed shading are visible. Hands and sleeve contours also drift; the retry improves asymmetric hand heights but does not pin them exactly.
- Exact palette compliance fails: 79,835 unique RGB colours; most common colour is #FC04FA, and only one pixel is exactly #FF00FF. Clothing resembles the coded families but includes many unlisted shades and fine texture.
- Strict 8×8 grid and uniform flat clusters fail: zero of 24,576 aligned 8×8 blocks is uniform. Fine colour variation and softened edge pixels remain.
- Skirt silhouettes visibly change left/center/right/center, with roughly 2–3 apparent art pixels of lateral change in the strongest contact comparisons. Bow fragments shift toward the left in frame 2 and right in frame 4, but the bow is mostly occluded; frame 4's visible tail is smaller than frame 2's. Full loop/tail continuity and a consistent 2–3-art-pixel displacement for every loose part are not established. The retry's cloth motion is less pronounced than this task's first result. Exact motion distances are not certified on this noncompliant grid.
- Far-limb shading is inconsistent, especially in the sleeves, and does not reliably follow the guide's alternating depth with one full coded-tone difference. The skirt hem's lift over each forward knee is not consistently convincing.
- Outfit identity is broadly retained rather than exact: collar and bib proportions, cuff shapes, folds, bow fragments and shoe proportions vary from idle. The low round collar reads angular, and the skirt is still long in some frames. Saved as the requested raw output with defects documented, not as a production-compliant sheet.


## k2-walk-back

- Deliverable: `k2-walk-back.png`, the unchanged raw second built-in image-tool result, 1536×1024. SHA-256 comparison confirmed a byte-for-byte copy; no resizing, palette snapping, compositing or cleanup.
- Both attempts edited `body-guide-kid-walk-back.png` with `out/k2-idle.png` attached as the design reference and `style-ref-r26.png` as style only. One retry was made after inspection, as required by the brief. First attempt retained at `rejected/k2-walk-back-attempt1.png`. Prompt and retry instruction are recorded in `k2-walk-back-prompt.txt`. Only the k2 back-walk sheet was generated in this task.
- All four frames carry the red smock, white blouse, blue stockings, green back bow and cyan shoes. The retry removed incorrectly visible front buckles. The skirt visibly sways left/center/right/center, with contour changes exceeding roughly 2–3 art pixels. Bow tails change direction, though their timing is imperfect. Heads remain bald and featureless; no props or ground shadows appear. Lifted shoes appear connected to their stockings.

Honest weaknesses — this is not a strict production-compliant sheet:

- Heads and necks were redrawn rather than left untouched. Shapes, dark outlines and shading differ from the guide. Comparing original non-magenta guide pixels in the head/upper-neck region (y=440–599) shows 99.952%, 99.952%, 99.936% and 99.968% changed pixels across frames 1–4.
- Body and limb geometry is not exactly pinned. The bent arms in frames 1 and 3 improved on retry, but bare hands, cuffs and foot contours/positions still drift. The smock broadens the figure, and stockings/shoes are redrawn rather than precisely overlaid on guide shapes.
- The exact coded palette and background are not respected. There are 74,385 distinct RGB colours; the most common background colour is #fa04fa instead of #ff00ff. Fine colour variation remains even in seemingly flat regions.
- The grid is approximate, not a strict aligned 8×8 block grid: zero of 24,576 aligned blocks is completely uniform. Texture and small edge irregularities remain despite the explicit clean-cluster instruction.
- Secondary motion is visible, but bow loops stay nearly fixed and bow tails do not cleanly follow the required one-frame delay throughout. Frame 1 already has a pronounced leftward tail. The hem's lift/drop relationship to each forward knee is not consistently convincing.
- Far limbs do not consistently use a full darker palette tone; the required depth separation is particularly weak in the white sleeves and passing frames.
- Outfit identity is broadly retained, but exact folds, bow proportions and shoe shapes differ from the idle reference. The collar is square rather than round and leaves only a narrow visible neck strip. The skirt still reads longer than knee length in several frames.


## k1-walk-back

- Saved `k1-walk-back.png` as the unchanged raw first built-in image-tool result, 1536×1024. Byte-for-byte copy verified; SHA-256 `46b2c0924352327b7e1b37d5e85e24ad95b563eec017ac27744eef51f1768570`. No resizing, palette snapping, compositing or cleanup.
- Both attempts attached `body-guide-kid-walk-back.png` as the edit target, `out/k1-idle.png` as the exact outfit reference and `style-ref-r26.png` as STYLE ONLY. Selected-result prompt: `k1-walk-back-prompt.txt`. Only the k1 back walk sheet was made.
- Used the brief's one retry. The retry enlarged the scarf into a broader shoulder band, shifted/enlarged shoes further and gave less appropriate hem direction, so the first result was selected. Both raw attempts are retained in `rejected/k1-walk-back-attempt1.png` and `rejected/k1-walk-back-attempt2.png`; attempt 1 duplicates the selected deliverable.
- Four back views consistently show the red tunic and pushed-up sleeves, blue breeches, green scarf and plain cyan rear belt/ankle shoes. The front-only knee patch and front knots are not erroneously repeated on the back. Heads remain bald and featureless, necks are visible, and there are no props or ground shadows. Lifted shoes visibly connect to their shins. Smock skirt and large bow are k2 pieces and were not added to k1.

Honest weaknesses — this sheet does NOT fully satisfy the strict brief:

- Heads and necks were redrawn rather than left untouched. In original foreground head pixels at y=440–591, changed counts are 17,533/17,536, 17,279/17,280, 17,533/17,536 and 17,280/17,280 for frames 1–4. Head outlines and shading differ visibly.
- Exact pose/hand/foot pinning fails. Broad guide poses remain recognizable, but hands, shoe contours and lower limbs drift. Approximate non-magenta figure bottom bounds are y=892,884,892,891 (exclusive), versus guide y=888,880,888,880. Shoe shapes enlarge and rotate, especially in the passing frames; these are not exact guide-foot placements.
- Tunic hems visibly alternate left/centre/right/centre with roughly 2–3-art-pixel contour differences. The scarf is nearly frozen across frames, however: a clear 2–3-art-pixel swing and one-frame lag were not achieved. Front scarf ends are hidden, and adding rear tails would have contradicted the idle design. Passing frames 2 and 4 also have very similar torso cloth silhouettes.
- Far-limb shading is inconsistent. Some far forearms, shins and shoes are visibly darker, but the whole far arm/leg is not reliably one full coded palette tone darker throughout all four frames.
- Exact palette and solid background requirements fail. The output contains 78,794 RGB colours. Its most common colour is #FB03FA rather than #FF00FF; only 27 pixels are exact #FF00FF. Clothes visually follow the requested colour families, but fine shade variation introduces many unapproved colours.
- Strict 8×8 flat blocks fail: all 24,576 aligned blocks contain colour variation. Fine texture and softened edges remain within otherwise chunky forms, so the no-noise/flat-cluster requirement is unmet.
- Scarf width and cuff/hem construction vary somewhat from the idle reference. This is the better of two raw attempts, retained with its defects documented rather than presented as production-compliant art.


## k1-walk-side

- Saved `k1-walk-side.png` as the unchanged raw second built-in image-tool output, 1536×1024. Byte-for-byte equality with the source was verified; SHA-256: `edc2a56ac0be9129ae0fae2e70f483a792d90644b2957dba9224862ef31f1be2`. No resizing, palette snapping, compositing or cleanup. Only the k1 side walk sheet was made.
- Both calls attached `body-guide-kid-walk-side.png` as the edit target, `out/k1-idle.png` as the exact design reference and `style-ref-r26.png` as STYLE ONLY. Final full prompt: `k1-walk-side-prompt.txt`. First attempt retained unchanged as `rejected/k1-walk-side-attempt1.png`; one retry used as the brief requires.
- Four right-facing frames have the broad k1 outfit: red pushed-sleeve tunic, blue breeches, green scarf and knee patch, cyan tied belt and ankle shoes. Heads remain bald and featureless, with neck strips visible; no props, ground or floor shadow. No k2 smock or bow was added.
- The tunic rear hem visibly flares left in contact frames 1/3 and settles in passing frames 2/4, exceeding the requested 16–24-image-pixel displacement visually. Belt ends swing as well. Lifted shoes appear connected to their shins; no obvious floating foot.

Honest weaknesses — this sheet does NOT pass the strict brief:

- Exact design-side continuity fails. The patch appears on the trailing/left leg in BOTH contact frames, although the near/far legs exchange roles: frame 1 places it on the wrong anatomical leg. The retry fixes frame 3 relative to attempt 1 but does not solve the full cycle. Far/near shading is also unreliable: frame 1's forward far leg is too light, and the far arm is not consistently a full tone darker.
- Scarf ends now stay at the front rather than becoming two long rear tails as in attempt 1, but their motion is small. A rear green collar/scarf projection remains in contact frames. Scarf and belt knot geometry varies, and the belt anchor drifts, especially in frame 1. The requested 2–3-art-pixel movement is clear for the hem, but not convincingly established for every scarf end. Passing frames 2/4 are very similar, with little distinct forward overshoot.
- Heads and necks were redrawn, not preserved untouched. Original foreground head pixels at y=440–591 changed in frame 1: 17,984/17,984; frame 2: 18,047/18,048; frame 3: 17,919/17,920; frame 4: 18,045/18,048. Added outlines and altered shading are visible.
- Hands, feet and body geometry only approximate the guide. Hand contours/placement and shoe shapes drift; limbs and shins are redrawn. In particular, frame 3's trailing hand is reshaped and frame 1's back shoe angle differs. Exact pinned silhouettes and foot coordinates were not achieved.
- Exact palette compliance fails: 75,648 distinct RGB colours. The most common backdrop colour is #FB06FA rather than #FF00FF; there are zero exact #FF00FF pixels. Clothing resembles the coded families but includes many off-palette shades.
- Strict 8×8 grid and flat-fill requirements fail: zero of 24,576 aligned 8×8 blocks are uniform. Fine surface texture, colour variation and softened edges remain despite chunky apparent pixel shapes.
- Retained as the requested raw deliverable after the single retry, with the remaining failures documented rather than repaired.


## kh3

- Attempted the built-in image-tool edit with `head-guide.png` as the edit target and `style-ref-r26.png` as STYLE ONLY. The full submitted prompt is saved in `out/kh3-prompt.txt`.
- No image was returned: the image tool rejected the request at its output safety stage (`moderation_blocked`, category `other`; request ID `e624bc3c-8b5d-4c01-9164-ff95f31c7deb`). The prompt explicitly identified the guide figures as plain jointed wooden drawing mannequins.
- `out/kh3.png` was not created. There is no raw result to inspect, no rejected image to retain, and no visual quality or constraint compliance to claim. No image cleanup, resizing, palette changes or substitute artwork was performed.

## k1-walk-front

- Saved `k1-walk-front.png` as an unchanged byte-for-byte copy of the second built-in image-tool result, 1536×1024. SHA-256: `6a4b14bdee2814a7314acc6c56c36549bf8db10f76841651313a37858c7d0d45`. No resizing, palette snapping, compositing or cleanup was performed.
- Both attempts attached `body-guide-kid-walk-front.png` as the edit target, `out/k1-idle.png` as the exact outfit design reference, and `style-ref-r26.png` as STYLE ONLY. The final prompt is in `k1-walk-front-prompt.txt`. Only the k1 front walk sheet was made. First attempt retained raw in `rejected/k1-walk-front-attempt1.png`; one retry used as required by BRIEF.md.
- All four frames have the broad k1 outfit: red tunic and pushed-up sleeves, blue knee breeches, green short scarf, one green patch consistently on the viewer-right knee, cyan tied belt and soft ankle shoes. Heads remain bald and featureless; the neck is visible. No props, floor or floor shadow. Smock and back bow were not added because they belong to k2 and are absent from the k1 design reference.
- Visible secondary motion exists: the hem changes its asymmetry across frames and the cyan belt ends swing, with the strongest left/right difference between frames 1 and 3. Lifted shoes visually remain connected to their shins.

Honest weaknesses — this raw sheet does NOT satisfy the strict production requirements:

- Guide alignment still fails. Using a tolerant magenta-background mask, figure bottom bounds are y=904,896,904,904 (exclusive), versus guide y=880,888,880,888. Shoes therefore extend 24,8,24,16 image pixels below the corresponding guide figure bounds. Foot shapes/locations, hands and limb silhouettes are not exactly pinned, despite better vertical fit than the first attempt.
- Heads and necks were redrawn rather than left untouched. In y=440–591, original foreground head pixels changed in 17,662/17,664, 17,342/17,344, 17,664/17,664 and 17,343/17,344 cases respectively. Similar overall placement is not pixel preservation. Low collars leave only a short neck strip.
- Exact palette compliance fails: 89,334 unique RGB colors. Most common color is #FB04FA, and only 10 pixels are exact #FF00FF. Clothes visually follow the coded families, but numerous unlisted shades and fine texture remain.
- Strict 8×8 grid/flat-fill compliance fails: zero of 24,576 aligned 8×8 blocks is uniform. Edges and fill colors contain fine variation; this is not clean, palette-limited production pixel art.
- Cloth movement is uneven. Belt-tip differences and hem asymmetry are readable, but the scarf ends remain largely centered and similar. The requested 2–3-art-pixel displacement is not consistently achieved for each loose component. The passing-frame hem reset and one-frame delay of the ends are not clearly established. Frame 1's hem still drops prominently toward viewer right, so the exact left-center-right-center sway sequence is imperfect.
- Far-limb shading is inconsistent: the rear breeches sometimes read darker, but neither the arm nor leg reliably shifts exactly one full coded tone. Lighting and depth are not cleanly separated.
- Outfit identity is broadly retained rather than exact: knot/rope shapes, scarf-tail shapes, cuff thickness and patch contour vary slightly across frames and from the idle reference. The tunic is fairly fitted around the belt and broad below it.
- Retained as the requested raw deliverable after the brief's single retry, with the remaining failures documented rather than repaired.


### Second attempt — foot-height correction

- Current deliverable: `out/k1-walk-front.png`, 1536×1024, an unchanged byte-for-byte copy of this session's second built-in image-tool result. SHA-256: `b8f2d195ac0e2781b3922979977100419f0dec9a030a3e4c382a51203801895b`. This entry supersedes the earlier deliverable measurements above. No resizing, palette snapping, compositing, or cleanup was performed.
- Both edits attached `body-guide-kid-walk-front.png` as the edit target, exactly `out/k1-idle.png` as the outfit design reference, and `style-ref-r26.png` as STYLE ONLY. Submitted prompts are `out/k1-walk-front-second-prompt.txt` and `out/k1-walk-front-second-retry-prompt.txt`. First result retained raw at `out/rejected/k1-walk-front-second-attempt1.png`; one retry used. Only the k1 front walk sheet was generated.
- The final sheet retains the red tunic and pushed-up sleeves, blue knee breeches, green scarf and single viewer-right knee patch, cyan tied belt with knot consistently viewer-left, and cyan low shoes. No smock or back bow was added because neither exists in k1. Heads remain bald and featureless, necks are visible, and there are no props or ground shadows.
- Secondary motion is visible: the hem extends left on frame 1 and right on frame 3, with more centred passing frames; scarf and rope ends swing left in frame 2 and right in frame 4. End displacements visually span roughly 2–3 apparent art pixels or more. Lifted shoes remain visibly connected to shins. Exact grid-unit displacement is not certified because the output fails the strict block grid.

Honest weaknesses — this correction still does NOT meet all production constraints:

- The previous 24–40-image-pixel downward shoe extension is substantially corrected, but foot masks are not exact. Measured lower-foot-region bottom bounds (exclusive; left/right) are frame 1: 866/880 versus guide 864/880; frame 2: 847/883 versus 848/888; frame 3: 880/864 versus 880/864; frame 4: 888/847 versus 888/848. Thus frame 1's left foot has about 2 pixels of downward fringe, frame 2's right sole is about 5 pixels high, and the two highest lifted soles about 1 pixel high. Measurements use a tolerant background mask (R>180, G<100, B>180) because magenta is not exact.
- Several foot contours are wider or shifted: lower-leg/foot region bounds extend about 6–9 image pixels beyond a guide side in some frames. Sole heights alone do not prove exact foot preservation. Hands and forearms also drift in shape/position; original body silhouettes are not pinned pixel-for-pixel.
- Heads and necks are repainted, not untouched. Changed original foreground head pixels in y=440–591 are 17,664/17,664; 17,344/17,344; 17,664/17,664; and 17,343/17,344 across the four frames. The retry follows the guide's broad head shapes more closely than this session's first result, but adds/reworks outlines and shading. Collars leave a relatively short exposed neck.
- Exact palette compliance fails: 83,245 unique RGB colours; most common colour #FC04FA; zero exact #FF00FF pixels. Clothing follows the requested colour families visually but contains many unlisted shades and fine texture.
- Strict 8×8 grid and flat-fill compliance fails: zero of 24,576 aligned 8×8 blocks is uniform. There are softened colour boundaries, fine surface variation and occasional sub-grid edge irregularities despite the coarse pixel-art appearance.
- Far-arm and far-leg shading is not reliably one full coded tone darker. Sleeve lighting remains similar across sides in several frames; depth separation needs improvement.
- Design identity is approximate rather than exact: patch size/contour, collar edges, cuffs and rope-knot shapes vary between frames. The patch becomes smaller in the later frames. Contact-frame scarf silhouettes are similar; the complete delayed cloth cycle and hem lift over each forward knee are not rigorously established by this static sheet.
- Retained as the requested raw result with these weaknesses documented, not certified as a compliant production sprite.

## kh3 on the shirt guide (review, 2026-12-14)

- Pass. Edit of head-guide-shirt.png; no moderation block this time. Placement on the guide within ~1 px; round child face, bowl cut over the ears with one upright strand, raised brows, closed smile, green irises with a glint.
- Weak spots: the smile reads cheerful more than shy; the side nose sticks out a little; hair ~1.3x head width (brief asks 1.4x); the red shirt keeps its shape but its shading was redrawn (raw-tool noise, as on all sheets). First attempt in rejected/kh3-shirt-attempt1.png.

## kh3 (shirt guide)

- Saved `out/kh3.png` as the unchanged raw second built-in image-tool result, 1536x1024. SHA-256 matches the source PNG: `7355e1a96eb76538a4577d87ff94863ce3d3a3536eb205559dfb7dbebaef8f35`. No resizing, palette snapping, compositing or cleanup was performed.
- Both calls attached `head-guide-shirt.png` as the edit target and `style-ref-r26.png` as STYLE ONLY. Submitted prompts are in `out/kh3-shirt-prompt.txt` and `out/kh3-shirt-retry-prompt.txt`. First raw attempt retained in `out/rejected/kh3-shirt-attempt1.png`; one retry made as required by the brief. Only kh3 was worked on.
- The final sheet shows front, right-facing side and back views of a rounded grey bowl cut covering the ears, with one upright crown strand. The front face is soft and round with full cheeks, a small chin, raised brows, green eyes and a closed smile. The back has hair only. The retry has a clearer blunt fringe and bowl silhouette than the first attempt.

Honest weaknesses — this raw result does NOT meet all strict requirements:

- The red shirts are NOT unchanged. All 117,700 original non-background pixels in the region y >= 652 differ from the guide. Shirt shading, shoulder height and neck/collar contours visibly changed. Figure placement broadly follows the target, but exact body geometry and pixel preservation failed.
- Exact palette compliance failed: 49,986 distinct RGB colours. The most common colour is #FB03FA rather than #FF00FF; only four pixels in the entire image are exact #FF00FF, and none is exact iris green #20C040. Hair, skin, outline and lips contain off-palette shades and fine variation.
- Strict 10x10 grid / flat-fill compliance failed: none of 15,504 full blocks sampled at the guide's x=8, y=2 modulo 10 alignment is uniform. The image looks coarse and pixelated at a glance, but edges and fills contain sub-grid variation and softened boundaries.
- Eyes visually read as green dark-rimmed irises with one pale glint each and no obvious separate sclera. Exact 3x3-art-pixel sizing, pure green, and one white 10x10 glint are not achieved or certified. The side nose projects more than a tiny nose hint, and the smile reads cheerful more than distinctly shy.
- The front hair is roughly 264 image pixels wide against the guide head's roughly 200-pixel ear-to-ear width (about 1.32x), so it falls short of 1.4x under that measurement. It exceeds 1.4x only if the ears are excluded. The profile's cap and fringe are more swept than the front's blunt fringe; crown-strand direction is nearly identical in all views rather than fully resolved in rotation.
- Retained as the requested raw deliverable after the single retry, with remaining failures documented rather than repaired.
