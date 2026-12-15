# curvy-o3

## stand

Exactly one built-in image-tool edit attempt was made, using the curvy standing guide as the edit target, codex36/o3-stand.png as the design reference, and ../r34-outfits/style-ref-r26.png as style only. All five requested briefs were read in full. No walk sheets were made.

Saved raw result: `curvy-o3-stand.png`, 1536×1024. SHA-256 comparison confirmed that the saved file is byte-identical to the tool output. No resizing, palette snapping, cleanup, compositing or repainting was performed. The exact submitted prompt is in `PROMPTS-curvy-o3.md` under `curvy-o3 stand, attempt 1`.

The outfit is recognisably o3 in all three views: red fitted bodice, white puff sleeves, blue long skirt, white apron and back bow, green shoulder wrap, cyan shoes and pouch, yellow fastenings. The pouch remains viewer-left in front and viewer-right in back. The fuller chest and hips and narrow waist are visible. Heads are bald, hands bare, side faces right, and no props or ground shadow were added. Nothing appears clipped at a cell edge.

Weaknesses — this is not a strict compliance pass:

- Heads and necks were redrawn rather than preserved untouched. In the guide's non-magenta head pixels within y=280–423, changed RGB pixels number 17,150/17,152 front, 17,662/17,664 side, and 17,151/17,152 back. These counts establish pixel mismatch, not solely geometric movement. Outline and neck treatment also visibly differ.
- Hand and foot geometry is not exactly pinned. The side hand hangs lower and has a changed shape; the right-facing shoe ends left of the guide's toe position. Other hand and shoe silhouettes also differ.
- The background is visibly magenta but is not flat #FF00FF. The most frequent RGB value is (251, 3, 250); corner values also vary.
- The image contains 93,796 distinct RGB colours, violating the exact coded palette. Colour families are broadly recognisable, but exact outline and garment hex values are not enforced.
- All 24,576 aligned 8×8 blocks contain more than one RGB colour. Edges look broadly pixelated, but fine texture and tonal variation violate the hard, uniform block and flat-cluster requirements.
- The neckline is raised close to the base of the neck, but the original neck pixels are not preserved. The green wrap and its knot are reinterpreted rather than copied exactly.
- Apron fold shapes, pouch clasp size, shoe shapes and sleeve details drift from the design reference. The side skirt has an exaggerated hip projection, while rounded shading on the back bodice can read too much like front chest shaping.

No retry was made because the user required exactly one image-tool attempt. The raw output is retained with these weaknesses documented.

## walk side

Exactly one built-in image-tool edit attempt was made for this sheet. Inputs were `bodytypes/body-guide-curvy-walk-side.png` as the edit target, `out/curvy-o3-stand.png` as the DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. Only the side walk sheet was produced.

Saved raw result: `curvy-o3-walk2-side.png`, 1536×1024. The saved file is byte-identical to the tool output (SHA-256 `5874befa4c50755b342fd0ef60c164a99f2dbb91d3cdc1075169476a9a59a037`). No resizing, palette snapping, cleanup, compositing or repainting was performed. The exact submitted prompt is appended to `PROMPTS-curvy-o3.md` under `curvy-o3 walk side, attempt 1`.

The four right-facing frames retain recognisable o3 pieces and colour-family assignments: red bodice and yellow fastenings, white puff sleeves, blue skirt, white apron and back bow/ties, green wrap, cyan shoes and hip pouch. Cloth motion is clearly visible: contact frames flare the skirt, wrap and white ties backward; frame 2 settles downward; frame 4 brings the apron forward. Contact-to-passing hem/tie silhouettes visibly change by more than 16–24 image pixels. Heads remain bald and featureless, hands remain bare, and no held props, floor or floor shadow were added. Shoes appear attached to visible ankles; no obvious floating foot. No figure appears clipped at a cell edge.

Weaknesses — this is not a strict compliance pass:

- Head and neck pixels were redrawn rather than copied unchanged. Comparing non-magenta guide pixels in y=280–439, changed RGB counts are 19,136/19,136; 19,072/19,072; 19,135/19,136; and 19,072/19,072 for frames 1–4. This measures exact pixel mismatch, not solely displacement. Outlines and shading visibly differ from the guide.
- Arms/hands are not pixel-pinned. Frame 1's forward hand ends noticeably farther left than the guide hand; other hand shapes and sleeve-to-arm contours also drift. The shoulder wrap sits close to the neck base, but this does not establish exact shoulder or neck preservation.
- Shoes and soles are not exactly pinned. Approximate non-magenta figure bottom rows, measured with a broad magenta exclusion, are 879, 871, 863, 886 versus guide rows 887, 871, 863, 887. Frame 1 therefore ends 8 image pixels too high; frame 4 is about 1 pixel high. Matching overall bottom rows in frames 2–3 does not mean individual foot geometry matches. Toe/heel shapes have been redrawn. No detected figure pixels extend below y=887.
- Far exposed limbs are generally darker, especially frame 3's forward far arm and frame 1's forward far ankle. However, the skirt hides much of the legs, and exact one-full-tone separation is not established across all limbs and shoes.
- The background is magenta-looking but not flat #FF00FF. Its most frequent RGB value is (251, 3, 250); corner RGB values are (239, 12, 240), (245, 20, 243), (236, 36, 237), and (241, 32, 241).
- The raw output contains 113,128 distinct RGB colours, violating the exact coded palette and outline-colour requirement. All 24,576 aligned 8×8 blocks contain multiple RGB values. Fine tonal texture and nonuniform edges remain despite the broadly pixelated appearance, so hard uniform blocks and perfectly flat clean clusters are not achieved.
- Design fidelity is approximate: the contact-frame green wrap grows a conspicuous rear streamer; bow/tie shapes, apron folds and hem contour are reinterpreted, and shoe shapes differ from the standing design. The pouch stays on the visible near side but its attachment/position varies. Frames 1 and 3 use fairly similar trailing-cloth shapes; distinct motion is strongest between contact and passing phases rather than four completely independent cloth silhouettes.
- Exact underlying leg lengths and body silhouettes cannot be fully checked through the long skirt. Visible extremity drift prevents claiming exact guide preservation.

No retry was made because this run was limited to exactly one image-tool attempt. The raw output is retained with these weaknesses documented.


## walk front

Exactly one built-in image-tool edit attempt was made for this sheet. All five requested briefs were read in full. Inputs were `bodytypes/body-guide-curvy-walk-front.png` as the EDIT TARGET, `out/curvy-o3-stand.png` as the DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Only the front walk sheet was produced in this run.

Saved raw result: `curvy-o3-walk2-front.png`, 1536×1024. The saved file is byte-identical to the tool output, verified by comparison and SHA-256 `9ab4dbccd165ab5c51c90af3adb1d27044fd9f0e779a1e55fe69559827481cf3`. No resizing, palette snapping, cleanup, compositing or repainting was performed. The exact submitted prompt is appended to `PROMPTS-curvy-o3.md` under `curvy-o3 walk front, attempt 1`.

The four front frames retain recognisable o3 pieces: red fitted bodice with three yellow fastenings, white puff sleeves and cuffs, green knotted shoulder wrap, long blue skirt, white apron, cyan shoes and cyan pouch with yellow clasp. The pouch stays viewer-left (wearer's right). The skirt and apron visibly sway left in frame 1, settle in frame 2, sway right in frame 3 and settle with different folds in frame 4. Their silhouette changes clearly exceed 16–24 image pixels across the cycle. Heads remain bald, hands bare, and no held props, floor or floor shadow were added. Raised shoes in passing frames have visible ankle connections; no obvious floating foot. No figure appears clipped at a cell edge.

Weaknesses — this is not a strict compliance pass:

- Heads and necks were redrawn, not copied unchanged. Exact RGB comparison of non-magenta guide pixels in y=280–439 gives changed counts of 20,480/20,480; 19,968/19,968; 20,480/20,480; and 19,968/19,968 for frames 1–4. This sampled region includes some shoulder pixels at its lower edge; it establishes pixel mismatch rather than quantifying geometric displacement alone. Head shapes and shading are visibly homogenised across frames, losing the guide's frame-specific contours.
- Arms and hands are not exactly pinned: outlines, fingers and wrist shapes have been redrawn, and contact-frame hand endpoints drift. The neckline is close to the neck base, but shoulder/neck boundaries are reinterpreted, so exact shoulder-line preservation is not established.
- Foot and sole pinning fails. Approximate figure bottom rows using broad magenta exclusion are 883, 881, 882, 881, versus guide rows 879, 887, 879, 887. Contact frames extend about 4 and 3 pixels lower than their guide bottoms; passing frames end about 6 pixels too high. No detected figure pixels extend below y=887, but that alone does not satisfy matching each sole. Shoe widths and toe/heel positions also drift. The guide itself has differing contact/passing sole rows; its lowest baseline is y=887.
- The long skirt hides much of the legs, so exact underlying leg length and body silhouette cannot be verified. Foot and hand drift prevents claiming exact guide geometry.
- Far-side arms and shoes are not consistently separated by one full darker tone. The upper-body rendering is very similar across all four frames despite the guide's alternating far limbs.
- Secondary motion is strongest in the skirt and apron. The green wrap and its short ends remain nearly frozen, while the pouch has little visible lag; the required one-frame delayed motion is not convincingly achieved. Apron folds, wrap edges, pouch dimensions and shoes are reinterpreted from the standing design.
- The background is magenta-looking but not flat #FF00FF. The most frequent RGB value is (252, 5, 251); corner values are (242, 14, 242), (246, 20, 242), (239, 40, 237), and (242, 33, 239).
- The raw output contains 139,821 distinct RGB colours, violating the exact coded palette and outline requirement. All 24,576 aligned 8×8 blocks contain multiple RGB values. Fine tonal texture and nonuniform edges remain despite the broadly pixelated appearance, so hard uniform blocks and perfectly flat clean clusters are not achieved.

No retry was made because the user required exactly one image-tool attempt. The raw output is retained with these weaknesses documented.


## walk back

Exactly one built-in image-tool edit attempt was made for this sheet. All five requested briefs were read in full. Inputs were `bodytypes/body-guide-curvy-walk-back.png` as the EDIT TARGET, `out/curvy-o3-stand.png` as the DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Only the back walk sheet was produced in this run.

Saved raw result: `curvy-o3-walk2-back.png`, 1536×1024. The saved file is byte-identical to the tool output, verified by comparison and SHA-256 `e4967834df2187a0b6bd2f9608dab68e35b9bdc0a09c83b5af6216e960b2dc86`. No resizing, palette snapping, cleanup, compositing or repainting was performed. The exact submitted prompt is appended to `PROMPTS-curvy-o3.md` under `curvy-o3 walk back, attempt 1`.

All four frames show recognisable o3 pieces: red fitted bodice, white puff sleeves and cuffs, green shoulder wrap, long blue skirt, centre-back white bow with two tails, cyan shoes and cyan pouch with yellow clasp. The pouch stays viewer-right (wearer's right). The skirt visibly sways left in frame 1, settles in frame 2, sways right in frame 3 and settles in frame 4. Bow tails also change their silhouettes, with leftward motion in frame 2 and rightward motion in frame 4. Across the cycle the skirt and tie changes visibly exceed 16–24 image pixels. Heads remain bald and featureless, hands bare, and no held props, floor or floor shadow were added. Nothing appears clipped at a cell edge.

Weaknesses — this is not a strict compliance pass:

- Heads and necks were redrawn rather than copied unchanged. Exact RGB comparison of non-magenta guide pixels in y=280–423 gives changed counts of 17,756/17,792; 17,102/17,152; 17,776/17,792; and 17,142/17,152 for frames 1–4. This rectangular sample includes some shoulder pixels at its lower edge; it establishes RGB mismatch rather than measuring geometric displacement alone. Head outlines and neck treatment visibly differ from the guide.
- Hand and arm pinning is approximate. The alternating raised hands are recognisable, but hand outlines, finger shapes, wrist boundaries and arm widths have been redrawn. Sleeves and shoulder wrap do not establish exact preservation of the guide shoulder line. The neckline is close to the neck base, but original neck pixels are not preserved.
- Feet are not exactly pinned. Approximate figure bottom rows, measured using broad magenta exclusion, are 885, 873, 885, 877 versus guide rows 887, 879, 887, 879. No detected figure pixels extend below y=887, but the soles end too high by approximately 2, 6, 2 and 2 pixels respectively. The guide itself has different contact/passing bottom rows. Individual shoe shapes and positions also drift: most visibly, frame 2's viewer-right raised shoe is lowered toward the planted shoe's level, losing the guide's lifted-foot height.
- The long skirt hides the shins and much of the legs, so exact leg length, body silhouette and continuous shin-to-foot connections cannot be verified. No obviously detached shoe floats in magenta, but the required visible ankle/shin connection is not clear for every foot.
- Contact-frame far arms are visibly darker, but one-full-tone depth separation is not consistently established for all arms and shoes, particularly the passing frames.
- Motion is strongest in the skirt and white bow tails. The green shoulder wrap remains nearly identical across the four frames, and the pouch has little visible lag. The full requested secondary motion is therefore incomplete. Bow proportions, folds, sleeve construction and shoe shapes also drift from the standing design. Rounded shading on the back bodice still resembles front chest shaping.
- The background is magenta-looking but not flat #FF00FF. Its most frequent RGB value is (250, 3, 250); corner values are (237, 13, 239), (245, 20, 243), (238, 38, 236), and (240, 32, 239).
- The raw output contains 104,728 distinct RGB colours, violating the exact coded palette and outline requirement. All 24,576 aligned 8×8 blocks contain multiple RGB values. Fine tonal texture and nonuniform edges remain despite the broadly pixelated appearance, so hard uniform blocks and perfectly flat clean clusters are not achieved.

No retry was made because the user required exactly one image-tool attempt. The raw output is retained with these weaknesses documented.


## Accepted by the round runner (Claude)

All four sheets attempt 1, checked by eye and measured (check.py: soles within 2 art px of the guide in every figure). curvy-o6 stand leaves about one art px of the guide shoulders uncovered on the outer arm edges (same baseline as the standard o6 reference).


## Round runner after the independent QC pass (qc/bodies-batch2.md)

All attempt 1 (accept with fixes): front walk head slightly redrawn; back walk frame 2 forward boot planted.
