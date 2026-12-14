# o4 walk2 side — review

Saved sheet: `out/o4-walk2-side.png`, 1536 × 1024. This is the second built-in image-tool edit, copied byte-for-byte from its raw PNG output. No resizing, palette snapping, compositing or cleanup was applied. Only this side sheet was produced; `repo/` was not touched.

Inputs: `body-guide-walk-side.png` as edit target, `out/o4-idle.png` as exact design reference, and `style-ref-r26.png` as style-only reference.

## Four-frame comparison

- Frame 1: vest rear corner flares left, rope coil tilts rearward, and the scarf tips curl across the front chest.
- Frame 2: vest falls closer to the body, rope hangs more vertically, and scarf tips point down. The lifted boot remains connected to the bent leg.
- Frame 3: vest flares left again, rope angles back, and the scarf tips take a different angle. Trouser folds follow the opposite stride.
- Frame 4: vest settles, rope swings toward the front, and scarf tips project forward/down. The lifted rear boot remains connected.
- The contact-to-passing rear vest edge changes by roughly 40–48 image pixels (about 5–6 intended art pixels) relative to each 384-pixel frame cell. Rope silhouettes also visibly change. The cloth is not frozen. Scarf motion is subtler; I cannot certify a 2–3-art-pixel displacement for every individual scarf tip between every pair of frames.

## Honest weaknesses — not strict production compliance

- **Exact palette and flat background fail.** A read-only RGB check found 114,569 distinct colours. Only 65 of 1,572,864 pixels exactly match the union of the brief's specified colours and all original guide colours. The image looks like the intended colour families, but contains widespread colour variation, including the magenta background.
- **Exact 8×8 grid/flat clusters fail.** None of the 24,576 globally aligned 8×8 blocks is completely uniform. The broad pixel-style shapes are readable, but the raw image contains mottling and edge variation.
- **Heads and necks are not pixel-identical to the guide.** They remain bald and visibly exposed, but the generator repainted them. In the original non-background head/neck-region pixels at y=256–431, changed RGB counts for frames 1–4 are 19,448/19,456; 18,933/18,944; 19,385/19,392; 18,932/18,944. These counts establish repainting, not a geometric displacement measurement.
- Guide poses are broadly followed, but exact body, hand and foot pinning is not achieved/certified. The first hand appears somewhat inward of the guide, and boots enlarge the original foot outlines.
- Depth shading improves on the first attempt but is inconsistent. Frame 3's extended far arm is too light, and frame 2's planted far boot is not clearly a full tone darker.
- Extra red fabric extends below the belt at the front thigh in contact frames. It is not a faithful match to the idle's short vest.
- Rope coil contours/overlap vary somewhat beyond a rigid swing, and the buckle is more exposed than the idle side reference. Exact accessory topology and view consistency are imperfect.
- The scarf attachment is much better than attempt 1: it stays at the chest in all four frames, leaving bare neck visible. The knot still sits high on the upper chest; this is not a verified untouched-neck result.

The requested single redo was used. Attempt 1 is preserved unchanged as `out/rejected/o4-walk2-side-a1.png`: it had visible cloth motion, but displaced the scarf ends behind the shoulder and had inconsistent far-limb shading. The final sheet is saved as requested despite the remaining limitations above.

## Tool and final prompt

Built-in image generation/edit tool; three local image references attached in target/design/style order.

<details>
<summary>Exact final edit prompt</summary>

```text
Edit the FIRST attached image, body-guide-walk-side.png. Output ONLY the edited 1536x1024 side-walking sprite sheet with exactly its four mannequins at their exact original coordinates, scale and poses on pure #FF00FF. SECOND attached image out/o4-idle.png is the exact OUTFIT DESIGN reference, including its side-view middle figure. THIRD image style-ref-r26.png is STYLE ONLY for confident clean pixel clusters, not its costume, heads or props.

Dress all four guide figures in identical o4 dock-hand clothes from the idle: short sleeveless red quilted vest with rectangular quilting and dark edging, open over loose white shirt with white/grey sleeves rolled above the elbows; green neckerchief tied LOW on the upper chest; blue baggy trousers gathered into low wide cyan boots; broad cyan leather belt with large yellow metal buckle at front; cyan wrist wraps, bare hands; cyan coiled rope loop attached at the SAME anatomical hip and attachment point as the idle reference (wearer's right hip, visible in the right-facing side view). Preserve every piece, colour assignment and side. No added pouches, coat, cape, jewelry, accessories or props.

CRITICAL immutable parts: leave all original bald HEAD pixels and ALL NECK pixels completely untouched, retain the guide's clearly visible bare neck from jaw to clavicle. Clothing and scarf knot must sit below the neck at chest/base-of-neck level, NEVER against the jaw. Do not shift, redraw, shorten or enlarge head/neck. Body skeleton, body silhouette, bare hands, limb bends, and foot positions are PINNED to the guide. Only clothing can extend modestly beyond the body. Hands stay bare skin, wrists wrapped. All feet remain anatomically connected to their shins, particularly the bent lifted leg in passing frames 2 and 4: a continuous trouser-to-boot connection with a foreshortened boot exactly over that guide foot, never a floating detached boot. Far arm, far leg and far boot clearly one full palette tone darker than near-side equivalents, using guide's darker limbs to identify depth.

REAL SECONDARY MOTION, four distinct cloth poses, not four copies of the idle:
Frame 1 leftmost, contact: short vest rear hem flares and lifts 3 ART PIXELS (24 image pixels) toward screen LEFT, front panel opens over the forward thigh; the two short neckerchief ends flick LEFT/back from their low chest knot; attached rope coil swings rearward.
Frame 2, passing: vest hem drops and closes, ends hang more vertically, at least 3 art pixels displaced from frame 1 relative to torso; scarf ends drop and flick slightly forward; rope swings down with its attachment fixed. Trousers bunch at the bent knee.
Frame 3, opposite contact: vest hem lifts and flares LEFT again, with a visibly different flap angle from frame 1; front vest panel opens around the opposite forward thigh; scarf ends kick back with a different angle; rope trails left with a 2-3 art pixel displacement relative to passing.
Frame 4, passing: vest falls and settles with slight forward overshoot, short scarf ends flick forward/down; rope overshoots forward from fixed hip attachment. Make loose clothing outlines clearly differ by at least 2-3 art pixels (16-24 image pixels) between contact and passing frames. Keep scarf ends the same length and shape family as idle; don't turn them into a long scarf. Show distinct broad bagging/folds at trouser knees with leg motion.

STRICT PIXEL ART: every art pixel is one uniform axis-aligned 8x8 image-pixel square on the same global 8x8 grid as the guide. Hard edges, clean large flat colour clusters, dark outline, upper-left lighting. No texture, speckle, stippling, dithering, blur, gradients, antialiasing or tiny sub-grid detail. Do not copy the noisy texture from the idle reference. Pure solid magenta background. ONLY these exact colour families and hex tones:
main red vest #6a1414 #a82424 #d84040 #f08080
blue trousers #14246a #2440a8 #4068d8 #88a8f0
green neckerchief #145a1c #249838 #40c858 #90e8a0
cyan leather boots/belt/wrist wraps/rope #0c4a52 #168a96 #30bcc8 #88e0e8
yellow metal buckle #6a5a0c #b09818 #e0c830 #f8ec90
white shirt #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin ONLY original guide skin tones, outline/darkest creases #24161f.
No hair, face, hat, floor, floor shadow, text, frame labels or border. Return one full raw sheet, no cropping or rearrangement.

CORRECTION PRIORITIES FOR THIS FINAL ATTEMPT:
The green neckerchief in the idle has its knot and TWO SHORT ENDS on the FRONT CHEST, which is the RIGHT edge of each right-facing torso. In ALL FOUR frames draw the SAME low chest knot and short ends there, always visibly connected to it. Do NOT draw green ends behind the back/left shoulder, do NOT move their attachment, and do NOT make a cape or long scarf. Motion is a 16-24 image-pixel flick/rotation of the tips while their base stays on the front chest. In contact frames tips angle down-left locally across the front of the chest, not all the way behind the torso; passing frame tips angle down/right. Retain the exposed neck.
Vest stays SHORT and HIP-LENGTH like idle; no long tails or hanging red straps down thigh. Only bottom corners lift/flare about 24 pixels in contact and fall in passing. The hip rope has the same 2-3 coiled loops in every frame with fixed attachment, swinging at least 24 pixels between contact and passing.
Correct exact limb depth from GUIDE: frame 1 forward/right leg is FAR and dark; rear/left leg NEAR and light. Frame 2 planted/right leg is FAR and dark, bent lifted/left leg NEAR and light. Frame 3 rear/left leg FAR and dark, forward/right leg NEAR and light. Frame 4 bent lifted/left leg FAR and dark, planted/right leg NEAR and light. The far boot follows its leg and is a full cyan tone darker. Frame 1 near arm extends right/down, frame 2 near arm hangs; frame 3 near arm hangs and extended right arm is FAR dark; frame 4 near arm hangs. Match original guide's bare skin shading on visible arms. Retain hands and heads pixel-for-pixel at their original positions.
Flat exact solid hex palette fills, ZERO mottled texture or gradients, exact 8x8 blocks.
```

</details>

