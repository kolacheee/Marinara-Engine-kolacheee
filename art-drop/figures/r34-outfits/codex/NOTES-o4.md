# o4 dock hand — idle sheet

## Deliverable

- `out/o4-idle.png`: second built-in image-tool edit, raw PNG copied byte-for-byte, 1536 × 1024.
- Edit target: `body-guide-idle.png`; second attachment: `style-ref-r26.png`, explicitly STYLE ONLY.
- First attempt retained unchanged as `out/rejected/o4-idle-attempt1.png`. One redo was made as requested by the roster brief.
- Only o4 idle was produced. No walk sheets were made. No files in `repo/` were accessed or changed.
- No shrinking, palette snapping, recolouring, compositing, or cleanup was applied. Source/destination SHA-256 comparison confirmed the saved result is unchanged.

## Assessment and honest weaknesses

This is a costume concept result, **not a fully compliant production sprite sheet**.

The three views visibly share the dock-hand outfit: open red quilted vest, rolled white shirt sleeves, low green neckerchief, baggy blue trousers, cyan boots/belt/wrist wraps/rope, and a large yellow front buckle. Heads remain bald and blank; no hats, handheld props, floor, or floor shadows appear. The broad placement and standing poses resemble the guide, and the side view faces right. The design is distinct from o1/o2.

Remaining failures:

- **Heads and necks are not untouched.** Their silhouettes roughly track the guide, but the tool repainted the source pixels. The redo exposes more neck at the front; the neckerchief sits low on the chest, although side/back neckline clearance is still limited. Exact preservation must not be claimed.
- **Not an exact 8×8 block grid.** All 24,576 aligned 8×8 blocks contain multiple RGB values. Edges look blocky at normal viewing size, but fine texture and softened pixels remain throughout.
- **Not the exact coded palette.** The RGB result contains 94,999 unique colours. 1,571,695 of 1,572,864 pixels fall outside the specified garment/background colours plus all original guide colours. The visible colour-family assignments are broadly correct, but this is not suitable for exact colour-key recolouring.
- **Background is not uniform #FF00FF.** It looks magenta but contains subtle variation; only one pixel is exactly #FF00FF.
- **Pose/feet preservation is approximate.** Boot shapes replace and expand the original feet, with changed toe silhouettes/directions in the back view. Arms and hands are also redrawn. Exact anchors and silhouettes are not certified.
- **View consistency is imperfect.** The rope is on screen-left in front and screen-right in back, plausibly the same hip, but its side-view placement is too far toward the front of the silhouette and its coil shape changes. Quilt panel layouts and sleeve-roll heights also differ somewhat between views.
- Quilting is readable but rigid and brick-like. Shirt shading is busier than the requested flat clean clusters. The vest's open front reads fairly narrowly.

Protected-area spot check: in original non-background pixels within y=256–423 and x=96–263 (front), 504–663 (side), and 888–1047 (back), respectively, exact RGB changes were 18,451/18,944, 18,620/18,880, and 18,213/18,560. These checks cover heads/upper necks, not a complete neck segmentation.

The redo was saved as the requested deliverable for review despite these limitations. No manual repairs were made because the user requested the raw result unchanged.

## Final prompt

Built-in image tool; both local PNGs attached in the order described above.

```text
Use case: identity-preserve / precise costume edit.
EDIT the FIRST attached image, body-guide-idle.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY for confident hand-pixelled clusters and costume readability, never a character, outfit, pose or palette reference.

Produce ONLY outfit o4 "dock hand", an original workwear design, idle turnaround sheet. Preserve the target's 1536x1024 canvas, flat #FF00FF backdrop, three mannequins' exact original poses, size, locations, body proportions and foot anchor positions. Left FRONT with one arm bent at hip, middle SIDE facing RIGHT, right BACK with one arm bent at hip. Dress the existing bodies; do not recompose, recenter, resize or substitute the style reference figures. Clothing may slightly expand silhouettes, but body/hand/foot anchors never move.

CRITICAL: preserve every original HEAD and the WHOLE NECK unchanged, bald blank skin exactly from the target. No face, hair, hats, or extra facial features. Keep the entire neck clearly exposed from jaw down to its base; neckline is low and open. The neckerchief must sit on the upper CHEST and at the very base of the neck, with its knot well below the throat, never against the jaw. Do not enlarge or shorten the neck or raise shoulders. Bare hands and visible forearms preserve guide skin.

IDENTICAL OUTFIT seen correctly from front, right-facing side and back:
- Sleeveless red quilted vest worn OPEN over a loose white shirt. Waist-length practical vest, no coat tails, no lapels, no cape. Broad simple stitched quilt panels with sparse grid-aligned seams, not fine texture or speckles. Front has two separate open red panels revealing white shirt; back a solid quilted red panel.
- Loose white shirt sleeves rolled ABOVE the elbows, chunky rolled cuffs; forearms exposed.
- Green neckerchief tied very low at base of neck, knot and short ends resting on chest; a low thin band across upper back with bare nape above. Do not cover any original neck skin.
- Baggy blue trousers with large readable folds, tucked into LOW WIDE cyan leather boots. Keep original foot placement, natural boot thickness only.
- Broad cyan leather belt with ONE big yellow metal buckle at front center.
- Coiled rope loop at the SAME physical hip in all views, use CYAN leather-coded colors for the rope, simple two or three clean thick loops attached to belt. No hand-held props.
- Cyan leather wrist wraps, not gloves. Hands remain bare.
Use garment construction and colour placements consistently across all three views; buckle is front only, vest quilt structure on back, rope not mirrored arbitrarily.

PIXEL TECHNIQUE: entire sheet on an exact 8x8 image-pixel block grid (logical canvas 192x128), every art pixel a solid aligned 8x8 square. Hard stair-step edges, flat clean connected colour clusters, crisp dark outline #24161f. Upper-left light represented by limited flat tone shapes only. No blur, gradients, antialiasing, tiny pixels, speckles, dithering, grain, painterly or 3D shading. No grid lines drawn on background.

EXCLUSIVE palette, exact hex codes:
red main vest #6a1414 #a82424 #d84040 #f08080
blue trousers #14246a #2440a8 #4068d8 #88a8f0
green neckerchief #145a1c #249838 #40c858 #90e8a0
cyan leather boots/belt/wrist wraps/rope #0c4a52 #168a96 #30bcc8 #88e0e8
yellow buckle #6a5a0c #b09818 #e0c830 #f8ec90
white shirt #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
skin ONLY existing guide skin colors, preserve heads and whole necks exactly
outlines/darkest creases #24161f
background #FF00FF.
No additional colors. No text, labels, props, floor, floor shadow, ground or decorative elements. This is only o4 idle, no walk frames and no o1/o2 outfit variants.

RETRY FOCUS: The prior attempt failed because it introduced grain/texture and redrew protected head/neck pixels. Start from the attached ORIGINAL GUIDE again. Preserve its heads and entire neck as source pixels, including exact original flat skin regions. Treat them as protected areas that cannot be repainted. Garments must begin below the neck. Use a dropped open neckline and a chest-level scarf knot. Do not ring the throat with the green scarf. Background must stay truly uniform pure #FF00FF. Every 8x8 block must be uniform solid color; this is digitally clean low-resolution game pixel art, NOT a textured image of pixel art. Do not use any microtexture in red quilt panels, blue trousers, white sleeves, skin or background. Quilt with a few broad seams, with large quiet flat panels. Use the specified hex swatches literally. Preserve hands and feet locations from original, including back-view foot directions. Output exact original 1536x1024 resolution.
```

