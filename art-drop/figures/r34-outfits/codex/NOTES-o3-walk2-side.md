# o3 walk2 side — review

- Final: `out/o3-walk2-side.png`, raw second built-in image-tool result, 1536×1024.
- Rejected first attempt: `out/rejected/o3-walk2-side-a1.png`.
- Both edits attached `body-guide-walk-side.png` as the edit target, `out/o3-idle.png` as the exact outfit reference, and `style-ref-r26.png` as style only.
- The final PNG is byte-for-byte identical to the generated source. No resizing, palette snapping, retouching or cleanup was performed. No work was performed in `repo/`.

## Four-frame comparison

1. Contact: blue skirt flares left/back, the white apron sweeps diagonally, and the rear bow tails stream left.
2. Passing: skirt narrows and drops; the apron hangs almost vertically, and bow ends hang lower.
3. Opposite contact: skirt flares left again, with a higher, more open front hem and a different apron contour; bow tails trail left.
4. Passing: apron kicks farther right than frame 2, the skirt is shorter-looking and more compressed, and the bow tails angle differently.

The contact/passing changes are clearly larger than the requested 16–24 image pixels (2–3 intended art pixels) at several free cloth edges. The four frames are not copies of one cloth silhouette. Frames 1 and 3 nevertheless repeat a broadly similar billowing shape. The shawl knot and ends remain comparatively static. Apron motion reads partly as forward ballooning rather than consistently trailing behind; motion is visible but not a fully convincing physical cycle.

## Honest weaknesses

- **Guide registration fails the strict unchanged requirement.** Heads remain bald and necks are visibly exposed, with the green knot on the chest, but the tool repainted the skin, outlines and contours. The first frame's extended hand is visibly shorter/inward relative to the guide. Shoes and some limb contours also shift. Neck visibility is improved visually, not pixel-exact preservation.
- **Palette and flat background fail exact compliance.** The final RGB image contains 106,997 distinct colors. Only 54 of 1,572,864 pixels exactly match the permitted palette unioned with the guide's original colors. The most common background color is RGB (251, 3, 250), not #FF00FF. Subtle texture/color variation is present despite the clean-cluster instruction.
- **The 8×8 grid is approximate, not exact.** The image looks blocky at normal viewing size, but none of the 24,576 aligned 8×8 blocks is perfectly uniform. Edges and fills contain subgrid variation.
- **Far-limb separation improves but is not an exact one-tone palette step.** The third frame's forward far arm is darker, and far shoes are generally darker. The long skirt hides much of the leg anatomy, making the full far-leg shading impossible to verify visually.
- **No obvious isolated floating shoe, but attachment is partly hidden.** Shoes meet ankles or skirt contours; the passing frames conceal most of the bent shin, so anatomical continuity cannot be fully audited.
- **Outfit identity is recognizable, not exact detail fidelity.** Red bodice, white puff sleeves, blue full skirt, front white apron, rear white bow, green shawl, cyan pouch/cord and cyan shoes persist. The pouch remains on the visible near hip. Lacing/fastening marks, cord route and proportions vary from the idle reference and between frames.
- The skirt's exaggerated contact flare and raised hem expose more ankle than the idle sheet and may pop when animated. Frame 4 appears less ankle-length than the reference.
- No hair, face, hat, handheld props or floor shadow were added.

## Retry decision

Attempt 1 already had visible cloth movement, but shifted the first hand/feet and inadequately separated far limbs. It was retained as the rejected attempt. One retry emphasized locked skin/anatomy and specific far-limb shading. The final is the second raw result, with the remaining failures disclosed above; it should not be treated as a fully compliant production sprite sheet.

## Generation method and final prompt

Built-in image tool, edit mode, with the three local images attached in target/design/style order.

```text
Use case: identity-preserve / precise clothing edit.
Edit image 1, body-guide-walk-side.png. Image 2, out/o3-idle.png, is the EXACT costume design reference. Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate pixel clusters, never its clothes, heads, accessories or colors.
Output exactly one 1536x1024 sheet, same solid #FF00FF background and four right-facing walk frames at their exact original positions. Edit the existing mannequins by dressing them; do not redraw/repose/recenter them. Preserve every bald head and the WHOLE neck unchanged from image 1, with clearly visible bare neck from jaw to shoulder base. Place shawl neckline and knot LOW at the neck base/chest, never against jaw. Keep hands, body pose, feet and their coordinates pinned to image 1; only loose cloth can move. Bare hands, no face, hair, hats, props, floor, floor shadow, text or labels.

COSTUME: reproduce image 2 identically in all 4 frames, respecting same pieces, colors, details and anatomical sides. o3 market dress: red fitted laced bodice with yellow fastening/lacing details; white puff-sleeved blouse with short white cuffs; blue ankle-length full skirt with large clean blue fold clusters; long white front apron with grey fold shapes tied with a white bow at the BACK and two long white ends; green shawl across shoulders knotted LOW on chest with green ends; cyan flat leather shoes; small cyan pouch with yellow clasp on cyan cord at the same anatomical hip as idle reference (visible near-side hip in its right-facing side view). Preserve this outfit; no coat, no new cape, no substitutions. Puffy sleeves follow exact arms without moving bare hands.

REAL SECONDARY MOTION REQUIRED: Four distinct silhouettes of loose skirt/apron/bow cloth, differences at least 2-3 art pixels (16-24 image pixels), visibly stronger than idle reference.
Frame 1 contact: skirt back hem (left) flares backward/up with stride, front hem lifts over forward knee/leg; long apron bottom swept left/back from its front waist attachment; rear bow tails stream left.
Frame 2 passing: skirt narrows and drops, apron settles vertically and bow tails hang down, with slight forward/right overshoot. Preserve bent shin connecting to raised foot.
Frame 3 opposite contact: skirt flares back/left again but with a distinctly different lifted hem and fold pattern around the other forward leg; apron and rear bow ends trail left with visibly different elevation from frame 1. Follow the specific guide limb overlap.
Frame 4 passing: skirt hangs and compresses with a slight forward/right overshoot; apron bottom and rear bow ends swing forward differently than frame 2 by at least 16-24px.
Do not paste the same cloth shape four times. Anchor waist, shawl and bow knot appropriately; only free ends/hem swing. Maintain full long-skirt identity, not shortened or converted to trousers. Keep every shoe at exact guide foot position/orientation, showing continuous ankle/shin or connected cloth down to shoe, especially both passing frames. NO floating feet. Far leg/shoe and far arm/sleeve exactly one full palette tone darker than near-side counterpart.

PIXEL STYLE: Each art pixel is an aligned 8x8 block of image pixels. Hard stair-step edges, flat clean confident clusters, dark #24161f outlines/creases, consistent upper-left lighting. No texture, speckle, dithering, gradients, blur, fine subgrid detail. Palette ONLY these exact coded families (four dark-to-light shades), plus original guide skin:
main red #6a1414 #a82424 #d84040 #f08080
second blue #14246a #2440a8 #4068d8 #88a8f0
accent green #145a1c #249838 #40c858 #90e8a0
leather cyan #0c4a52 #168a96 #30bcc8 #88e0e8
metal yellow #6a5a0c #b09818 #e0c830 #f8ec90
white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
background #FF00FF. Do not copy texture/color drift of reference. Final check: all four cloth shapes visibly change, whole bald heads/necks and feet/hands exactly pinned to guide, exact same costume.

RETRY CORRECTION — exact target registration is essential. Treat image 1 skin pixels as locked. Do not restyle/reoutline/reskin heads or necks. Do not shift hands to make room for clothes. Frame 1 extended bare hand must terminate at its original x328, y624 extent, not shortened inward. Frame 3 forward arm is FAR ARM: use the original darker skin and make its white sleeve one full tone darker; the near arm hangs down at original position. Frame 1 forward/right shoe is FAR and must be darker cyan than back/left near shoe. Frame 2 raised left shoe is NEAR, planted right shoe FAR/dark. Frame 3 raised left/back shoe FAR/dark, planted right shoe NEAR/light. Frame 4 lifted left/back shoe FAR/dark, planted right shoe NEAR/light. All feet exactly trace image 1 positions, including lifted passing shoes, and remain visibly joined to their shins under the skirt. Skirt can cover the body, but do not move the underlying body or feet to fit it. Preserve exposed skin exactly.
The WHOLE guide neck, including its original shoulder junction, must remain visible and unmodified; top shawl edge stays below it and knot sits on upper chest. Express ample 16-24px or larger secondary cloth motion at hems and free bow/apron ends, not by moving fixed anatomy. Frame 1 and 3 wide skirt trailing left, frame 2 narrow and dropping, frame 4 settling with rightward overshoot. Preserve exact outfit and side-specific pouch of image 2.
```

