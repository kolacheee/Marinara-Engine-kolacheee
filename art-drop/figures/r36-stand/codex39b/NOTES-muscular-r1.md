# muscular-r1

## stand

- Exactly one built-in image-tool edit attempt was made, using `bodytypes/body-guide-muscular-stand.png` as the edit target and `../r34-outfits/style-ref-r26.png` as style only. No existing outfit design reference was used.
- Saved `muscular-r1-stand.png` as the raw result, without resizing, recolouring, palette snapping, cleanup, compositing or any other image changes. Byte-for-byte equality with the tool's PNG was verified. Canvas remains 1536 × 1024.
- The three views read as front, right-facing side and back. The red sleeveless jerkin, pale toggles, cyan broad belt, yellow front plate, pale forearm wraps, blue loose trousers, cyan shin cords, heavy pale-fur-trimmed boots and green single-shoulder mantle are present. The mantle stays on the same anatomical shoulder across views. Broad shoulders and thick bare upper arms convey the muscular body. No props, hair, hats, ground or floor shadows are visible; no figure appears clipped.

### Weaknesses

- This result does **not** meet the strict preservation requirements. The heads are recognizably based on the guide, but their pixels, shading and contours were redrawn. The neck is shortened/covered by the neckline and mantle rather than remaining wholly untouched. Comparing 160 × 144 image-pixel rectangles at the original head/upper-neck locations gives 23,038 changed pixels out of 23,040 for front and side, and 23,040 for back; those rectangles include background, so these numbers measure regional changes rather than an isolated skin mask.
- Hands and feet occupy broadly similar locations, but their contours and apparent placement changed. The front hands look more curled and lower; boots replace the original foot silhouettes with broader, squarer forms. Exact pose and coordinate preservation cannot be claimed.
- The neckline is close, but it achieves that partly by covering original neck pixels. This is a failure of the untouched-neck constraint.
- Exact coded palette and flat background requirements fail. The RGB output contains 119,050 distinct colours. Only 4 pixels are exactly #FF00FF; the most common background colour is (251, 4, 250). The visible near-black outline is not verified as uniformly #24161f.
- The 8 × 8 grid requirement fails: all 24,576 aligned 8 × 8 blocks contain multiple RGB values. There is fine colour variation and softened/noisy texture within shapes and background instead of strictly flat clean clusters. Fur, wraps and shin ties use smaller details than the guide's block scale.
- The design is broadly consistent across views, but the side occludes much of the belt plate and lower toggle construction, so their exact three-dimensional continuity is uncertain. The jerkin's long pointed lower panels are a generated interpretation not specified explicitly in the brief.

Retained as the sole raw attempt, not accepted as fully compliant. No second attempt and no walk sheets were made.

SHA-256: `d36f912156c365867dd325a89ee13831f75482e173b9698c3f9fe2214d834b60`.

## walk side

- Exactly one built-in image-tool edit attempt was made for this sheet. Inputs were `bodytypes/body-guide-muscular-walk-side.png` as edit target, `out/muscular-r1-stand.png` as DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. Only this walk side sheet was generated in this run.
- Saved `muscular-r1-walk2-side.png` as the raw PNG, without resizing, recolouring, palette snapping, compositing or cleanup. Byte-for-byte equality with the tool output was verified. Canvas: 1536 × 1024. The exact submitted prompt is appended to `PROMPTS-muscular-r1.md` under `muscular-r1 walk side, attempt 1`.
- All four figures face right. The red sleeveless jerkin with pale front toggles and pointed panels, cyan belt with yellow plate, white forearm wraps, blue trousers, cyan shin cords, pale boot fur and cyan boots are present. The green mantle remains on the near/right shoulder. Hands are bare; no hair, hat, props, floor or floor shadow is visible. No figure appears clipped by its cell.
- Secondary motion is visibly present: in frames 1 and 3 the mantle tips and red rear panels extend leftward, while in frames 2 and 4 they hang closer to the body. The contact-to-passing displacement is visually greater than 16–24 image pixels. Boots appear connected to their shins, including the raised feet.

### Weaknesses

- **Not compliant with exact head/neck preservation.** Heads were redrawn with altered contours and shading, and the neckline/mantle encroach on the neck. For warm-coloured guide pixels in y=280–439, the numbers changed are 15,680/15,680, 15,808/15,808, 15,871/15,872 and 15,808/15,808 for frames 1–4. This is a head/upper-neck regional test, not a complete anatomical neck mask, but it conclusively disproves unchanged pixels.
- **Arms and hands are not pinned.** Most visibly, frame 1 places the near wrapped forearm and hand down beside the belt/hem instead of following the guide's forward-swinging near arm; the forward-reaching hand is assigned to the other arm. Hand contours and endpoints are redrawn in other frames as well. The mantle obscures the exact shoulder attachment, so exact shoulder-line preservation cannot be claimed.
- Boots change the guide foot silhouettes, and exact sole rows are not preserved. With a broad magenta-background exclusion threshold, figure bottom rows are approximately 883, 870, 863 and 884; no detected figure pixels extend below y=887. Staying above that limit does not establish exact pinning: frames 1 and 4 fall short of the guide's y=887 extent. Individual foot angles, sole profiles and the contact-frame forward/back height relationship are not verified as exact.
- Far-arm/far-leg shading does not consistently read one full coded tone darker. In particular the far forward arm in frame 1 remains light, and depth separation between the blue legs is weaker than required.
- The large motion difference is between contact and passing poses. Frames 2 and 4 have very similar mantle and hem silhouettes; a distinct 2–3-art-pixel cloth difference between those two passing frames is not established. Contact-frame panels flare considerably wider than the standing design. The number and visibility of the lower toggle details are not fully consistent across the walk poses, so exact design continuity is not achieved.
- **Exact palette and flat background fail.** The raw result contains 131,253 distinct RGB colours. Only 27 pixels are exactly #FF00FF; the most common colour is (250, 4, 250). The outline is visually dark but is not uniformly verified as #24161f. Fine colour noise is visible in the background and garment surfaces.
- **Exact 8 × 8 grid fails.** All 24,576 aligned 8 × 8 blocks contain multiple RGB values. The output has softened edges and sub-grid variation rather than exclusively hard, flat blocks.

Retained as the sole raw attempt, not accepted as fully compliant. No retry, cleanup, front sheet or back sheet was made in this run.

SHA-256: `b0e4fb34ec05485f3cf023b8643ac9d297c372463fcc6b29098c0c724954559c`.

## walk front

- Exactly one built-in image-tool edit attempt was made in this run, after reading all five requested briefs in full. Inputs: `bodytypes/body-guide-muscular-walk-front.png` as EDIT TARGET, `out/muscular-r1-stand.png` as DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Only the front walk sheet was generated.
- Saved `muscular-r1-walk2-front.png` unchanged from the tool's PNG. Byte-for-byte equality was verified; no resizing, palette snapping, recolouring, compositing or cleanup. Canvas is 1536 × 1024. The exact submitted prompt is appended under `muscular-r1 walk front, attempt 1` in `PROMPTS-muscular-r1.md`.
- All four figures face front and retain the main outfit pieces: sleeveless red jerkin, three pale upper toggles and a lower toggle, cyan belt with yellow front plate, white forearm wraps, loose blue trousers, cyan shin cords, pale boot fur and cyan boots. The green mantle stays on the character's right shoulder (viewer-left). Hands are bare; no props, hair, hats, ground or floor shadows are visible. Figures remain inside their cells. Lifted boots appear connected to their shins.
- The loose red panels visibly change: leftward flare in frame 1, rightward flare in frame 3, and different hanging shapes in passing frames. The contact-to-passing changes exceed 16–24 image pixels visually.

### Weaknesses

- **Head and whole-neck preservation fails.** The heads were redrawn and the close neckline encroaches on the original neck region. In the guide's warm-coloured pixels within y=280–439, changed pixels are 16,640/16,640, 15,936/15,936, 16,704/16,704 and 15,936/15,936 for frames 1–4. This regional mask includes head and upper-neck skin, not a complete anatomical neck mask, but conclusively disproves unchanged pixels.
- **Arms and hands are not pinned.** The result largely repeats the same wrapped forearm and hand arrangement across all four frames. Contact-frame hands are visibly lowered relative to the guide, and hand contours are redrawn. The upper-arm poses and shoulder construction also drift; exact shoulder-line preservation cannot be claimed.
- **Sole rows and exact leg/boot lengths fail.** Using a broad magenta-background exclusion threshold, left/right foot bottom rows are approximately (882, 889), (832, 889), (888, 882), (888, 832). Corresponding guide rows are (863, 879), (831, 887), (879, 863), (887, 831). Thus contact-frame boots extend noticeably too low; some result pixels also exceed the maximum y=887 by 1–2 rows. Contact frames preserve the direction of the foot-height difference but compress its magnitude from 16 pixels to approximately 6–7. Foot outlines and angles are changed, so passing-frame closeness does not establish exact pinning.
- **Secondary motion is incomplete.** The red hem clearly moves, but the green mantle's silhouettes remain very similar; a 2–3-art-pixel displacement of its free edge across every frame is not established. The extreme left flare in frame 1 is more elongated than the standing design. Exact 2–3-art-pixel differences between every pair of frames have not been established.
- **Far-limb tone separation is inconsistent.** Neither the two bare arms/wraps nor the trousers and boots consistently read as a full coded tone darker on the far side. Limb depth is weaker than requested.
- **Exact palette, background and flat clusters fail.** The raw result contains 129,366 distinct RGB colours. Only 40 pixels are exactly #FF00FF; the most common RGB is (252, 3, 250). The outline appears dark but is not verified as uniformly #24161f. Fine colour noise remains in the background and garment surfaces.
- **Exact 8 × 8 grid fails.** All 24,576 aligned 8 × 8 blocks contain multiple RGB values. Edges and details have sub-grid variation rather than exclusively solid hard-edged blocks.

Retained as the sole raw attempt, not accepted as fully compliant. No retry or image cleanup was performed, and no other sheet was generated in this run.

SHA-256: `88ce59ab7d7059a67d5edb615f5658c309f39bbae7eefa0e3b6e4b319f52201b`.

## walk back

- Exactly one built-in image-tool edit attempt was made in this run, after reading all five requested briefs in full. Inputs: `bodytypes/body-guide-muscular-walk-back.png` as EDIT TARGET, `out/muscular-r1-stand.png` as DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Only the back walk sheet was generated.
- Saved `muscular-r1-walk2-back.png` unchanged from the tool's PNG. Byte-for-byte equality was verified; no resizing, palette snapping, recolouring, compositing or cleanup. Canvas is 1536 × 1024. The exact submitted prompt is appended under `muscular-r1 walk back, attempt 1` in `PROMPTS-muscular-r1.md`.
- All four figures face back. The red sleeveless jerkin with center back seam and split pointed panels, plain cyan belt back, white forearm wraps, loose blue trousers, cyan shin cords, pale boot fur and cyan boots are present. The green mantle remains on the character's right shoulder (viewer-right). No front toggles or front metal belt plate were added to the back. Hands are bare; no hair, hats, props, floor or floor shadow is visible. No figure appears clipped. Boots appear connected to their shins.
- Red hem motion is clearly visible: frame 1 flares left, frame 3 flares right, and passing frames hang closer to center. Contact-to-passing changes visually exceed 16–24 image pixels. The alternating contact-frame arm heights and unequal foot heights broadly follow the guide.

### Weaknesses

- **Head and whole-neck preservation fails.** Heads were redrawn with altered outlines and shading; the collar encroaches on the original neck region. In the guide's warm-coloured pixels within y=280–439, changed pixels are 17,280/17,280, 16,448/16,448, 17,344/17,344 and 16,448/16,448 for frames 1–4. This is a head/upper-neck regional mask, not a complete anatomical neck mask, but conclusively disproves unchanged pixels.
- **Exact arms, hands and shoulders are not preserved.** The contact-frame arm swing is recognizable, but arm contours, exposed skin and hand shapes were redrawn. In frame 2 the hands visually end lower than the guide's hands. Exact hand endpoints and shoulder-line pinning cannot be claimed. The close collar is achieved partly by covering neck pixels.
- **Exact sole rows and leg/boot lengths fail.** Using a broad magenta-background exclusion threshold, output left/right foot bottom rows are approximately (839, 885), (887, 845), (883, 837), (853, 887). Corresponding guide rows are (839, 887), (879, 847), (887, 839), (847, 879). No detected figure pixels extend below y=887, but the passing-frame supporting boots extend 8 image pixels below their own guide sole rows. Other boots fall short or extend too low. Contact-frame height differences remain, but foot shapes, angles and positions are not exact.
- **Secondary motion is incomplete.** The red panels clearly move, but the green mantle is very similar in frames 1, 2 and 4; a 2–3-art-pixel displacement of its free edge across every frame is not established. Frame 3 has more rightward flare. Passing-frame red panels differ somewhat, but a 2–3-art-pixel difference between every pair of frames is not verified. Some panel shapes and lengths vary more than the standing design supports.
- **Far-limb tone separation is inconsistent.** Bare arms, wraps and blue trousers do not consistently show one full coded tone of darkening on the far limb. Depth cues are weaker than required.
- **Exact palette, background and flat clusters fail.** The raw result contains 110,121 distinct RGB colours. Only 23 pixels are exactly #FF00FF; the most common RGB is (252, 3, 250). The outline appears dark but is not verified as uniformly #24161f. Fine colour variation remains in nominally flat surfaces.
- **Exact 8 × 8 grid fails.** All 24,576 aligned 8 × 8 blocks contain multiple RGB values. Edges and garment details have sub-grid variation rather than exclusively solid hard-edged blocks.

Retained as the sole raw attempt, not accepted as fully compliant. No retry or image cleanup was performed, and no other sheet was generated in this run.

SHA-256: `ed00cb7eedfa0c1ea247501488b6f799e7f84e80e6eadc0e5622e3e87f7ca3e7`.


## Accepted by the round runner (Claude)

All four sheets attempt 1. Checked by eye against the guide and measured (check.py: soles within 2 art px of the guide).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for muscular-r1 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).
