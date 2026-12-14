# o4 front walk, second pass

- Final: `out/o4-walk2-front.png` (1536×1024).
- Rejected first attempt: `out/rejected/o4-walk2-front-a1.png`.
- Used the built-in image tool in edit mode, attaching the original front walk guide, `out/o4-idle.png` as the design reference, and `style-ref-r26.png` as style only on both attempts.
- Final PNG copied byte-for-byte from the tool output; SHA-256 comparison confirmed equality. No resizing, palette snapping, cleanup, compositing or other image modification.
- Only the front sheet was made. No files in `repo/` were touched.

## Four-frame comparison

1. Contact: scarf ends flick viewer-left; short vest corners flare left; trouser folds bunch at the forward knee.
2. Passing: scarf ends drop centrally; vest closes toward the belt; viewer-left raised boot remains joined to its shin; rope coil changes shape and position.
3. Opposite contact: scarf ends flick viewer-right; vest opens/flaps toward the right; opposite knee folds change.
4. Passing: scarf returns near centre with an asymmetric flick; vest settles; viewer-right lifted boot remains connected.

The scarf contour has clearly visible movement exceeding roughly 2–3 art pixels (16–24 image pixels) between contact and passing frames. Vest opening and corners also change visibly. Rope and knee shapes vary, although the intended one-frame rope lag is less convincing. Motion assessment is visual, not a guarantee of grid-exact displacement.

The first attempt already had cloth motion but lowered the contact-frame hands and extended the vest into long pointed tails. It was rejected for guide/design drift, and one retry was made. The second attempt improves those issues.

## Honest weaknesses

- **Not an exact guide-preserving edit.** Heads remain bald and featureless and the neck is visible above the low chest knot, but head contours, skin shading and neck pixels were redrawn. Hand shapes/positions and boot silhouettes still deviate somewhat from the guide; anatomical pinning is approximate.
- **Not palette compliant.** The raw final contains 114,840 distinct RGB colors. Its most frequent background color is RGB (251, 3, 250), rather than exact #FF00FF. Garments read as the coded families, but exact hex restrictions are not met.
- **Not a strict flat 8×8 raster.** All 24,576 aligned 8×8 blocks contain some color variation. Large shapes read as blocky pixel art, but fine texture and softened edge pixels remain. The no-noise / perfectly flat-cluster constraint is not fully met.
- **Far-limb tone separation is inconsistent.** Shadow patches distinguish some limbs, but there is no reliable full-tone-down treatment across every far arm and leg.
- **Design fidelity is close, not exact.** The same garment set, color-family roles, square buckle, wrist wraps and viewer-left rope hip are preserved. Quilting, sleeve folds, rope coils and garment proportions are reinterpreted rather than exact replicas of the idle reference.
- **Secondary motion is uneven.** Scarf motion is strongest. Vest motion is readable but less dramatic; rope timing does not clearly establish the requested delayed left/centre/right/centre cycle. Passing frames remain quite similar in the torso.
- No hair, face, hat, handheld props or floor shadow are visible. Both lifted boots visibly connect to trouser legs.

This is the raw result after the requested single retry, with the remaining failures disclosed rather than cleaned up.

## Final edit prompt

```text
Use case: identity-preserve.
Edit ONLY image 1, body-guide-walk-front.png. Output a single 1536x1024 front walk sprite sheet with exactly the same four body poses, positions and scale. Image 2, out/o4-idle.png, is the EXACT outfit design reference. Image 3, style-ref-r26.png, is STYLE ONLY for crisp deliberate pixel clusters, never copy its costumes or characters.

Dress all FOUR mannequins in the identical o4 dock-hand outfit from the FRONT (leftmost) figure of image 2: open sleeveless red quilted vest with rectangular quilting and dark borders, loose white shirt with sleeves rolled above the elbows, green neckerchief tied LOW on the upper chest with two ends, baggy blue trousers tucked into low wide cyan boots, broad cyan leather belt with large square yellow metal buckle, cyan wrist wraps, and a double coiled cyan rope loop hanging at the character's RIGHT hip, VIEWER'S LEFT in every frame. Keep the exact garment pieces, colors, quilt layout, buckle, wraps and their sides from image 2. Shirt remains visible through the open vest. No added garments or accessories.

PINNED ANATOMY: Preserve image 1's head and entire neck pixel-for-pixel, completely bare, bald and featureless. Preserve body pose, body silhouette underneath clothing, shoulder position, elbow position, bare hands and every foot position exactly. Do not copy the idle stance. Clothing may extend slightly outside the body. Collar and neckerchief sit below the neck at its base and on the chest, never near the jaw; leave the whole original neck skin clearly exposed. Do not lengthen the neck or move the head to achieve this. Hands remain bare below cyan wrist wraps. Far/back arm and far/back leg, including sleeve/trousers/boot, must be one full palette tone darker than near limbs. Preserve guide skin on exposed limbs. Connect each lifted boot continuously to its trouser shin, especially frame 2 viewer-left and frame 4 viewer-right. No floating feet.

REAL SECONDARY MOTION REQUIRED, visually obvious differences of at least 2-3 ART pixels = 16-24 image pixels across frames; do not stamp the same clothing drawing four times. Frames left to right: 1 contact, 2 passing, 3 opposite contact, 4 passing.
Frame 1: vest loose bottom flaps lean/sway to viewer-left by 3 art pixels, open over the forward thigh; green neckerchief free ends flick to viewer-left, with tips at differing heights. Trousers bunch above the forward knee; one vest hem lifts over forward knee and opposite hem drops.
Frame 2: vest settles centered and partly closes, flaps lower; neckerchief ends drop toward center; rope coil at SAME viewer-left hip swings outward viewer-left with its free bottom displaced 3 art pixels, one frame behind cloth; draw bent rear shin joining its raised boot.
Frame 3: vest flaps swing to viewer-right by 3 art pixels, opposite flap lifts and opens above the opposite forward thigh; green neckerchief tips flick viewer-right with a distinctly different outline. Rope hangs closer to neutral, still anchored at viewer-left hip. Trousers opposite knee bunches.
Frame 4: vest settles centered with slight overshoot, partly closes; green ends hang with a small opposite flick; rope's lower coil swings inward toward viewer-right by 3 art pixels while its attachment stays fixed at viewer-left hip; maintain continuous raised leg and boot.
Make vest opening width, hem contours, scarf tips, knee folds and rope coil contours visibly animate while the body stays pinned. The outfit itself stays identical.

PIXEL TECHNIQUE: exactly 8x8 image pixel blocks on aligned grid, hard stair-step edges, confident large flat clean clusters, dark outline #24161f, upper-left lighting. No texture, speckle, dithering, antialiasing, blur or gradients. Solid magenta #FF00FF background unchanged; no grid lines, no text, no labels. Use ONLY these coded colors:
red main #6a1414 #a82424 #d84040 #f08080;
blue second #14246a #2440a8 #4068d8 #88a8f0;
green accent #145a1c #249838 #40c858 #90e8a0;
cyan leather including rope #0c4a52 #168a96 #30bcc8 #88e0e8;
yellow metal #6a5a0c #b09818 #e0c830 #f8ec90;
white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin only unchanged guide skin colors, outlines/creases #24161f.
No hair, facial features, hat, handheld props, floor, floor shadow, extra figures or extra views. Preserve all four guide heads/necks and composition exactly.
RETRY CORRECTIONS, highest priority: The edit must use the anatomy from IMAGE 1 EXACTLY, not standardize the four poses. Preserve each guide hand at its original place: frame 1 hands end around y632, frame 2 around y656, frame 3 around y632, frame 4 around y656. Never lower frame 1 and 3 hands to the passing-frame height. Guide feet have different heights and must remain there: frame 1 viewer-left foot ends near y856 and viewer-right near y872; frame 2 viewer-left lifted foot near y832 and right planted near y888; frame 3 viewer-left near y880 and right near y856; frame 4 viewer-left near y888 and right lifted near y832. Boots dress these feet, not relocate them. Copy original head and neck pixels unchanged without smoothing or rounding the head silhouettes. Maintain the short waist-length vest from image 2: hem at belt level, NOT long pointed coat tails below belt. Produce 2-3 art-pixel cloth motion through lateral flare of short vest corners and opening/closing panels, neckerchief tip movement and lagging rope swing. Keep the strong left/center/right/center scarf motion. One full tone darker on far limbs, not just small shadow patches. Do not copy any corrected anatomy from a previous generated picture; image 1 original guide is the immutable anatomy authority.
```

