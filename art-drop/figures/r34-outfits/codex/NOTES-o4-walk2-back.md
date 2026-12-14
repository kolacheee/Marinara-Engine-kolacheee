# o4 back walk sheet — review

Saved `out/o4-walk2-back.png` is the second and final attempt from this task, produced using the built-in image editing tool with the original back guide as edit target, `out/o4-idle.png` as design reference and `style-ref-r26.png` as style only. The raw PNG was copied without resizing, recolouring or cleanup; SHA-256 comparison confirmed byte identity with the tool output. Canvas is 1536×1024.

## Four-frame comparison

- Frame 1: the short vest has an asymmetric raised left hem and a lower right edge. Rope remains at the viewer-right belt/hip.
- Frame 2: hem settles lower and is more centred. Rope remains on the right, with its lower loop leaning outward.
- Frame 3: hem slope reverses, rising on the right. Rope stays at the outer right hip, partly beside the right arm.
- Frame 4: hem returns to a centred low position, very similar to frame 2. Rope remains on the right.
- The rope does not migrate across the spine. Vertical-channel quilting replaces the brick-wall pattern. Broad cyan belt remains visible.
- Trousers change folds with the gait. All boots have visible connections to their trouser legs; no detached floating feet were observed.
- Heads remain bald and blank; necks are visibly exposed above the low green band. No hats, held props or floor shadows.

## Honest weaknesses

- This is not a strict production-ready pixel/grid match. The image contains 111,318 distinct RGB values, so it does not obey the exact coded palette. The nominally magenta background has colour variation; the inspected top background strip contains no exact #FF00FF pixels.
- No aligned 8×8 image block is perfectly uniform in RGB. There is fine colour variation and edge softness despite the broad pixel-art appearance. The raw result was deliberately left unchanged.
- The tool repainted the heads and necks instead of preserving guide pixels. Pixel comparison of each head/upper-neck crop confirms extensive differences. Bare arm/hand contours and foot shapes also drift visually; exact guide pinning was not achieved.
- Hem shape visibly changes, especially its slope and height between contact and passing frames. Sideways flare remains modest, and I cannot honestly certify a consistent 2–3-art-pixel sideways displacement. Frames 2 and 4 are particularly similar.
- Rope placement is corrected, but its swing is small and the intended one-frame lag is not clearly established.
- Far-limb shading is inconsistent: some receding limbs have dark clusters, but the complete far arm and leg are not reliably one full coded tone darker.
- The neckerchief front ends are hidden in this rear view; their flick is not demonstrated. Quilting reads as broad vertical channels, though its padded quality is limited.
- Boot shapes vary in apparent height and width, and some trouser folds remain angular. These weaken exact matching to the idle outfit.

## Attempts retained

Exactly two generations were made in this task. The first is retained as `out/rejected/o4-walk2-back-a1.png`: it had visible cloth changes and correct rope side, but an overlong vest covering the belt and oversized diamond stitching. The pre-existing file at that name was backed up with an `-previous-N.png` suffix before replacement. The older `o4-walk2-back-a2.png` was not changed. No third attempt was made. Nothing under `repo/` was touched.

## Final edit prompt

```text
Use case: identity-preserve image edit. Produce ONLY outfit o4 BACK WALK sheet.
INPUT 1 body-guide-walk-back.png is the EDIT TARGET: dress these exact four mannequins in place on the unchanged 1536x1024 canvas. INPUT 2 out/o4-idle.png is the EXACT OUTFIT DESIGN reference, especially its rightmost BACK view. INPUT 3 style-ref-r26.png is STYLE ONLY (flat confident clusters and finish); do not copy any of its outfits, heads or accessories.

PIN THE GUIDE: preserve exact head and ENTIRE neck pixels, bald blank heads, body poses, bare hands and foot positions of all four original guide frames. Do not redraw or smooth heads. Neck stays fully exposed and clearly visible. Clothing starts at shoulder/base-of-neck level; green neckerchief low, never against jaw. No hair, face, hat, held props, floor, floor shadow, labels or extra figures. Only garments extend outside body silhouette.

Identical o4 dock-hand costume in EVERY frame: red sleeveless quilted open vest over loose white rolled-above-elbow shirt, low green neckerchief with front knot/ends (occluded from this rear view unless naturally visible at side), baggy blue trousers tucked in low wide cyan leather boots, broad cyan leather belt (large yellow buckle is on FRONT and thus hidden from back), cyan leather wrist wraps and a coiled cyan leather rope loop at RIGHT HIP. Same pieces, colours, proportions and side assignments as idle. Change quilting from the idle's brick grid to subtle soft diamond/vertical-channel stitching: larger red flat panels with restrained darker red diagonal or vertical seams, NO rectangular masonry/brick-wall grid, NO texture speckles.

CRITICAL ROPE LOCATION: character right = VIEWER RIGHT in ALL FOUR back frames. Its attachment remains at the OUTER RIGHT END of belt, next to right side seam. The entire coil hangs by the right outer thigh, like idle back view. NEVER shift coil to middle of back, spine, seat centre or belt centre. Relative to each figure centre x=192,576,960,1344, rope attachment stays about 48-64 image pixels to the RIGHT, with coil centre farther right still, depending on exact guide silhouette. Only free lower loop swings slightly (8-16 image pixels) about this anchored point; attachment itself cannot migrate. Do not mirror this accessory across gait frames. Allow arm overlap where required.

REAL SECONDARY MOTION, read left-to-right as frames 1 contact, 2 passing, 3 opposite contact, 4 passing. Strong readable vest LOWER HEM motion: at least 2-3 ART pixels = 16-24 IMAGE pixels. Frame 1 hem swings/FLARES LEFT by 24px with lifted left corner and diagonal loose lower panel. Frame 2 hem settles near centre and hangs down visibly lower. Frame 3 hem swings/FLARES RIGHT by 24px with lifted right corner; frame 4 settles near centre with a slight opposite overshoot and distinct fold. Make these garment silhouettes clearly different while torso/arms/legs stay pinned. Only the bottom loose vest edge flares, preserving same short vest length and design, no extra coat tails. Hem lifts over forward knee/hip and drops on trailing side as appropriate. Rope free ends lag hem by one frame, moving just a little around RIGHT hip; NEVER follow hem across torso. White sleeve folds and blue trouser knee bags change with gait; do not make duplicate frozen garment sprites. Far arm and far leg one FULL coded tone darker, following guide limb depth. Every raised boot MUST connect continuously to its shin, including passing frames: no isolated floating feet.

STYLE: native-looking 8x8 IMAGE pixel blocks, one art pixel = 8x8 pixels, sharp aligned stair steps and hard edges, dark outlines #24161f, flat clean hand-pixelled colour clusters, light from upper left. No antialias, blur, gradients, dithering, grain, mottling or speckle. Keep flat solid #FF00FF background.
ONLY palette families: red main garment #6a1414 #a82424 #d84040 #f08080; blue trousers #14246a #2440a8 #4068d8 #88a8f0; green accent #145a1c #249838 #40c858 #90e8a0; cyan leather/rope #0c4a52 #168a96 #30bcc8 #88e0e8; yellow metal #6a5a0c #b09818 #e0c830 #f8ec90; white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; skin ONLY original guide skin tones. Preserve original guide heads/whole neck and magenta. Output only edited back sheet, four frames exactly.

CORRECTIONS FOR THIS FINAL EDIT OF THE ORIGINAL GUIDE:
Keep the vest SHORT exactly like idle reference: its ordinary bottom is near y=568, just ABOVE the broad belt y=576-608. Flared corners can swing sideways 16-24px or rise, but do NOT lengthen the vest toward y=608 and do NOT hide the belt. The broad cyan belt must remain clearly visible across the entire lower back in all frames. Vest is a supple short garment, not a long tunic.
Use SUBTLE VERTICAL QUILTED CHANNELS with red-on-red seams, not giant dark diamond motifs. The hem still must have visibly different silhouette: lifted/left-flared frame 1, lowered/centred frame 2, lifted/right-flared frame 3, lowered/centred with small overshoot frame 4. At least 16-24 image pixels change in free hem corners. Do not copy four identical hems.
EXACT HEAD/NECK preservation is essential: copy these regions directly unchanged from INPUT 1, retaining its flat large block skin shapes. Do not repaint skin or add photographic texture. Keep original hand silhouettes and skin pixels where exposed. A cuff/wrist wrap covers only its correct wrist position. All body and foot locations locked to INPUT 1.
Keep the rope attachment fixed on OUTER VIEWER-RIGHT belt in EVERY frame, with free loop outside the right thigh, never over spine. Keep low wide cyan boots connected to blue shins and preserve the original raised-foot positions. Shade far leg/arm one whole tone darker. Flat 8x8 blocks and strictly coded palette, perfectly solid magenta background.
```

