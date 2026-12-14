## o2-stand (a1)

- Saved `out/o2-stand.png`: raw 1536x1024 built-in image-tool result, copied byte-for-byte (SHA-256 verified). No resizing, palette snapping, cleanup, or compositing. Final prompt: `out/o2-stand-prompt.txt`.
- Used `body-guide-stand.png` as edit target, `ref-o2-idle.png` as exact design reference, and `style-ref-r26.png` as style only. One initial attempt and one brief-required redo; initial raw image retained at `out/rejected/o2-stand-a1-first.png`.
- All three views are present: front, right-facing side, back. Arms hang down; hands are bare; heads remain bald and blank. The main frock-coat pieces and coded colour families are recognizable. No props or floor shadow.

Honest weaknesses: this result does not fully satisfy the strict brief.

- Heads and necks were redrawn instead of preserved. In the guide's non-background head/upper-neck region (y=264 through 423), 55,229 of 55,232 pixels differ. Similar silhouettes do not establish pixel preservation; the cravat also reaches high against the front neck.
- Exact coded palette and flat background fail: the image has 91,654 distinct RGB colours; even the empty top strip contains 169 colours instead of uniform #FF00FF. Fine tonal variation remains despite the cleaner large clothing shapes.
- The 8x8 grid is only approximate: none of the 24,576 aligned 8x8 blocks is completely uniform. Outline steps and small hardware include subgrid detail. The raw output was deliberately not corrected.
- Outfit fidelity is imperfect: the redo adds visible rear pocket flaps not present on the reference back view. Lapels, cravat, buttons and boot shapes are reinterpreted; the back waist tab is more pronounced and the reference's cloth folds are simplified.
- Pose placement is approximate, not exact. Hands extend slightly lower than the guide, and boot silhouettes and toe positions differ, especially in side view. Front/back trouser separation is present lower down but coat fabric fills part of the guide's upper leg gap.
- The redo reduced complex fold shading but did not solve exact head preservation, palette or grid compliance. No further regeneration was performed after the brief's one redo.

## o1-stand (a1)

- Saved `out/o1-stand.png`, a 1536x1024 raw image-tool result. Byte-for-byte identical to the tool output; no resizing, palette snapping, compositing, or cleanup.
- Used the built-in image editor with `body-guide-stand.png` as edit target, `ref-o1-idle.png` as exact design reference, and `style-ref-r26.png` as style only. One initial generation and the brief-required single retry. The initial result is retained in `out/rejected/o1-stand-a1-first.png`.
- The three views are front, right-facing side, and back. Both arms hang down; hands are bare; heads are bald and faceless. The red jacket, blue shirt/trousers, green cape/sash, cyan leather and yellow fittings are visually recognizable. The pouch is on the wearer's left and the sash ends on the right, matching the design reference. No held props or floor shadow are visible.

Honest weaknesses — this does not meet all strict acceptance rules:

- Head and neck pixels were redrawn despite explicit preservation instructions. Silhouettes, highlights and neck/collar boundaries differ from the guide; bald does not mean untouched.
- Body placement is approximate, not locked. The side boot improved on retry but its heel/leg remain left of the guide; hands, cuffs and foot silhouettes also drift. Exact pose/coordinate preservation is not achieved.
- The palette and background are not exact: the RGB output contains 109,239 distinct colors and only 6 pixels equal pure #FF00FF. Magenta-looking background and clothing contain subtle tonal texture/off-palette colors.
- The artwork resembles enlarged pixel art but fails the strict 8x8 grid: none of the 24,576 grid-aligned 8x8 cells is completely uniform. Some outlines and fold edges have smaller irregular steps and softened/noisy boundaries.
- Outfit details are approximated: folds, cape/clasp proportions, cuffs and hems differ from the design reference. The back boots retain front-like toe/highlight shapes rather than a convincing heel view. Fingers read as compact blocks rather than clearly relaxed individual fingers.
- The retry remains noncompliant on the points above. Saved as the requested raw deliverable with these limitations, not certified as fully conforming. No further generation after the permitted one retry.

The exact final edit prompt is recorded in `out/o1-stand-prompt.txt`.
## o3-stand (a1)

- Used the built-in image editing tool with `body-guide-stand.png` as edit target, `ref-o3-idle.png` as design reference, and `style-ref-r26.png` as style only. Only o3 standing was requested and produced.
- First raw attempt: `rejected/o3-stand-a1.png`. Rejected for redrawn heads/neck, visible texture, and failure to preserve exact flat grid/palette. Per the brief, retried once using the same original three inputs and stronger preservation instructions.
- Saved the retry raw and unchanged as `o3-stand.png` (1536x1024). SHA-256 matches the tool output: `e05dacb26bab764519e55f20029fa57837fe97e976f5fbf00da769359b9d66dc`. No resizing, palette snapping, compositing or cleanup. The final tool prompt is in `o3-stand-prompt.txt`.
- Recognizable design retained across front, right-facing side and back: red bodice with three yellow front fastenings, white puff sleeves and long apron, blue skirt, green chest-knotted shawl, white back bow and tails, cyan shoes and right-hip pouch. Arms hang down; no hand-on-hip pose, hair, hat, props or floor shadow.
- Remaining failures: head and neck are bald but were redrawn, not preserved. The side head is raised relative to the guide. Head/neck sample comparison found 55,741 of 55,744 guide foreground pixels changed. The guide's precise hand shapes and feet placement are not perfectly retained; shoe silhouettes extend and shift slightly. Exact pose/position compliance is therefore not achieved.
- The garment silhouette, apron folds, shawl folds, bow and pouch proportions differ somewhat from the design reference. Hands read rather stiff, with limited relaxed finger definition.
- Strict pixel/palette requirements fail: 81,599 distinct RGB colours; 1,572,794 of 1,572,864 pixels fall outside the specified palette plus guide colours. All 24,576 aligned 8x8 blocks contain colour variation. The background looks magenta but is not a uniform exact #FF00FF fill. Cloth and wood contain mottled texture and subgrid edge variation, despite the flat-cluster instructions.
- This is the preserved raw result after the single allowed quality retry, not a fully compliant production sprite. No further generations or corrective pixel edits were made.

## k2-stand (a1)

- Saved `out/k2-stand.png`, the raw 1536x1024 built-in image-tool redo, byte-for-byte identical to its tool output. SHA-256: `5cbe58870ba1a1b45061c8c0e28e1722dda586f4bc51ee01a6df34b33b170aa5`. No resizing, palette snapping, cleanup or compositing.
- Edited `body-guide-kid-stand.png` with `ref-k2-idle.png` as the exact outfit design reference and `style-ref-r26.png` as style only. One initial attempt and one brief-required quality redo; first raw result retained at `out/rejected/k2-stand-a1-first.png`. Exact final prompt: `out/k2-stand-prompt.txt`.
- Front, right-facing side and back are present. Arms hang down rather than resting on hips. The red pinafore, white long-sleeved blouse and round collar, blue stockings, green waist sash and centered back bow, cyan shoes and yellow front buckles are recognizable. Heads are bald and blank; hands are bare. No props, ground or floor shadow.

Honest weaknesses: the raw redo does not fully meet the strict brief.

- Heads and necks were redrawn rather than left untouched. All 50,880 guide foreground pixels in the head sample region (y=440 through 583) differ. Head outlines and shading resemble the outfit reference more than the original wooden guide. The collars also sit close against the neck bases.
- Palette and flat background requirements fail: 53,246 distinct RGB colours and zero exact #FF00FF pixels. Subtle mottled texture and off-palette shades remain across the background and artwork.
- The 8x8 grid is approximate only: zero of 24,576 aligned 8x8 blocks are perfectly uniform. Some outlines, folds and buckle details contain subgrid steps and softened colour variation.
- Pose and placement are approximate, not pixel-locked. The side hand is shifted left of its guide position; front/back hand outlines and shoe widths differ. Shoe soles also extend slightly below the guide's back feet. Fingers read as compact rounded blocks with little individual definition.
- Outfit details are reinterpreted: bow loops/tails, sleeve folds, bib proportions and skirt folds differ from the design reference. The smock hem reads closer to mid-calf than the written knee-length brief, though it follows the reference's longer silhouette.
- The permitted redo did not solve head preservation, exact palette, or grid compliance. This is the requested unchanged raw deliverable with documented limitations, not a fully compliant production sprite. No further generations or corrective pixel edits were made.


## o4-stand (a1)

- Saved `out/o4-stand.png`: raw 1536x1024 built-in image-tool result, copied byte-for-byte; SHA-256 `790f1ddd46aed1d1f2bf0dc547c164265e38a30dcddd8c6c032df65386498e82`. No resizing, palette snapping, compositing or cleanup.
- Edited `body-guide-stand.png` with `ref-o4-idle.png` attached as the exact design reference and `style-ref-r26.png` as style only. One initial attempt and one brief-required redo. Initial raw attempt retained at `out/rejected/o4-stand-a1-first.png`; final edit prompt recorded in `out/o4-stand-prompt.txt`.
- Front, right-facing side and back are present. Arms hang down without a hand-on-hip pose. Heads are bald and faceless, hands bare. Recognizable design includes the open red quilted vest, rolled white sleeves, green neckerchief, blue baggy trousers, cyan wide boots/belt/wrist wraps/rope, and yellow front buckle. Rope remains at the wearer's right hip (viewer left in front, viewer right in back), matching the design reference. No held props, ground or floor shadow.

Honest weaknesses: the raw result does not fully meet the strict brief.

- Head and neck were redrawn rather than left untouched. In the guide's foreground head/upper-neck region at y=264 through 423, 55,230 of 55,232 pixels differ. Silhouettes, highlights and neck boundaries also visibly differ. The scarf sits close against the neck base.
- Exact palette and flat background fail: 90,313 distinct RGB colours; 1,572,853 of 1,572,864 pixels lie outside the coded palette plus original guide colours. Only 5 pixels are exactly #FF00FF. Subtle mottled texture is visible in the magenta background and garment surfaces.
- Strict 8x8 grid fails: none of the 24,576 aligned 8x8 cells is completely uniform. Outlines, folds and small details contain subgrid variation and softened boundaries.
- Pose/position preservation is approximate. Hand silhouettes and fingertips differ and extend slightly lower; side boot heel/toe placement differs from the guide. Back boots read more like front-facing toes than rear heels. Trouser separation remains visible lower down, but trousers fill part of the guide's upper leg gap.
- Costume fidelity is approximate: quilting proportions, sleeve rolls, rope coil shape, neckerchief ends and trouser folds were reinterpreted. The lowered right hand partly overlaps the back rope coil. Hands read as compact blocks with limited relaxed finger definition.
- The single redo did not resolve exact preservation, palette or grid compliance. This is the requested unchanged raw deliverable with documented limitations, not a fully compliant production sprite. No further regeneration or corrective pixel editing was performed.


## k1-stand (a1)

- Saved `out/k1-stand.png`, the raw 1536x1024 built-in image-tool redo, byte-for-byte unchanged. SHA-256: `0195a73d03c69949611e2324da4cc50244265f9b4b1de5f08a5a02aac518a3a0`. No resizing, palette snapping, compositing, or cleanup.
- Attached `body-guide-kid-stand.png` as the edit target, `ref-k1-idle.png` as the exact outfit design reference, and `style-ref-r26.png` as style only. One initial attempt and the brief-required single quality redo. Initial raw attempt retained at `out/rejected/k1-stand-a1-first.png`. Final prompt recorded in `out/k1-stand-prompt.txt`.
- Front, right-facing side, and back are present. Arms hang down with bare hands, rather than a hand on the hip. The red tunic and pushed-up sleeves, blue breeches, green scarf and single front-left knee patch (viewer right), cyan rope belt and shoes are recognizable. No rear patch, props, hair, face, hat, or floor shadow is visible. The legs remain visibly separated.

Honest weaknesses: the raw result does not fully meet the strict brief.

- Heads and necks are bald but redrawn, not untouched: outlines, shapes, highlights, and skin tones differ from the wooden guide. The collar/neck boundary is reinterpreted.
- Pose and position are approximate. Front/back hands extend below the guide's hands and have different silhouettes; finger shapes read as compact blocks. Shoe outlines and foot positions differ slightly, and side-view limb placement is not an exact match.
- Exact palette, background flatness, and grid requirements fail: the result contains 58,941 distinct RGB colours, only 3 pixels equal exact #FF00FF, and none of the 24,576 aligned 8x8 cells is completely uniform. Subtle mottling remains across skin, clothes, and magenta background; some edges and small details are finer than the required grid.
- Outfit identity is retained but its details are reinterpreted: the front scarf tails are squarer, the belt knot and dangling ends differ in proportions, and collar, cuffs, hem, breeches, and shoe contours differ from the design reference. The rear tunic has a more pronounced rectangular shaded panel. The back shoes do not clearly read as heel views.
- The redo simplified clothing clusters but did not solve exact guide preservation or palette/grid compliance. Saved as the requested raw output with these limitations; no further generation after the permitted one redo.
