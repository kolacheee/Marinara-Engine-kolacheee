# o1 wayfarer — idle sheet

## Deliverable and method

- `o1-idle.png` is the raw built-in image-tool output, copied byte-for-byte from the generated file. No resizing, palette snapping, compositing, or cleanup.
- Canvas: 1536 × 1024, matching the idle guide.
- Edit target: `body-guide-idle.png`. Attached style-only reference: `style-ref-r26.png`.
- Scope: o1, step 1 only. No walk sheets or o2 work. The `repo/` folder was not accessed or changed.
- SHA-256: `9224707eac2b87c9c7dbd9d70c42f4090f7dc8f22a1c9b3ec64ac62b12dd2309`.

## Honest weaknesses

This is a costume concept sheet, not a fully compliant production sprite sheet.

- **Head and neck preservation failed.** The heads remain bald and faceless and approximately retain their placement, but the tool repainted them. Pixel comparisons in head-only rectangles found 26,748 changed pixels in front, 26,661 in side, and 26,525 in back (each rectangle 176 × 152). Neck areas also appear redrawn or covered by the collar.
- **Exact palette compliance failed.** The PNG contains 85,871 distinct RGB colours. 1,572,523 of 1,572,864 pixels fall outside the specified palette plus the guide's original colours. The intended red/blue/green/cyan/yellow families are visually recognizable, but exact recolouring by coded RGB values will not work reliably.
- **The background is not exact flat #FF00FF.** The most common output colour is #FC02FA; neighbouring magenta values vary across the background.
- **The strict 8×8 grid failed.** All 24,576 aligned 8×8 cells contain more than one RGB value. Broad shapes imitate pixel clusters, but there is fine colour variation and softened detail within them. It is not clean, nearest-neighbour block art.
- **Pose, silhouette, and foot preservation are only approximate.** The front/side/back arrangement and bent-arm poses remain recognizable, but hands and limb contours were redrawn. In particular, the side boot's toe appears shorter and farther left than the guide's foot. Exact body registration is not achieved.
- **Outfit consistency needs review.** All three views show the red belted jacket, blue underlayer/trousers, short green cape, green sash, cyan boots/belt/strap/pouch, and yellow hardware. The front and back pouch placement broadly agree, but its side-view placement and strap routing are ambiguous. The side cape/clasp connection is simplified. Two sash ends are clearest in front and side and merge more in back.
- **Costume proportions need review.** Boot cuffs read somewhat taller than ankle height. Rolled sleeves are present, but sleeve/cuff construction differs between views. The jacket hem is closer to the low hip/upper thigh. The cape reads as a short shoulder cape ending around mid-back.
- **Finish falls short of fully hand-pixelled art.** Large flat fold shapes and dark outlines are present, with a broadly upper-left highlight bias, but mottled shading and small details reduce crispness.

These defects are retained deliberately to preserve the requested raw output. No claim is made that the image satisfies the exact grid, colour, or untouched-head requirements.

## Final prompt

Built-in image tool; both source images attached by their local paths.

```text
Use case: identity-preserve / precise costume edit.
EDIT IMAGE 1, body-guide-idle.png. IMAGE 2, style-ref-r26.png, is STYLE ONLY for crisp modern hand-pixelled finish and costume richness; do not copy any character, head, pose, exact outfit or palette from it.

Deliver one 1536x1024 idle sprite sheet by dressing ALL THREE existing bald mannequins in the identical o1 "wayfarer" outfit, consistently rotated FRONT, SIDE FACING RIGHT, BACK. Preserve IMAGE 1's exact canvas, solid #FF00FF background, mannequin positions, scale, anatomy, poses, hand positions and foot placements. Preserve all head and neck pixels exactly, bald and faceless. Clothes may extend a little beyond the body. Hands remain bare with the source skin colours. No hair, face, hat, props, floor, floor shadow, text or labels.

O1 clothing, all required: hip-length belted RED jacket with rolled sleeves over a BLUE shirt; short GREEN shoulder cape pinned with a YELLOW metal clasp, hanging only to mid-back; GREEN sash with TWO hanging ends at one hip; slim BLUE trousers; CYAN leather cuffed ANKLE boots; diagonal CYAN leather satchel strap connected to a CYAN leather pouch at the hip; CYAN leather waist belt with YELLOW metal buckle. Make these same pieces and construction details consistent in front, right-facing side and back, including coherent strap routing and sash/pouch placement when rotated. Jacket stays hip-length; cape ends at mid-back, not a long cloak. Small readable costume details, deliberate folds, confident flat clusters, rich but uncluttered.

Every art pixel must be an exactly aligned 8x8 block of image pixels on the existing guide grid. Hard stair-step edges, no sub-grid details, no anti-aliasing, blur, gradients, dithering or texture noise. Modern hand-pixelled 2D game art, NOT 3D rendering or rounded shaded volumes. Consistent light from upper left, dark outlines and deliberately placed flat shadow shapes.

Use ONLY the following exact colours for added clothing (four tones each, dark to light):
Main jacket RED: #6a1414 #a82424 #d84040 #f08080
Second garment shirt/trousers BLUE: #14246a #2440a8 #4068d8 #88a8f0
Cape/sash/accent GREEN: #145a1c #249838 #40c858 #90e8a0
Leather boots/belt/strap/pouch CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8
Metal buckle/clasp YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90
White cloth if needed ONLY: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
Outlines/darkest creases: #24161f.
Skin: existing guide's skin colours only, head and neck untouched.
The coded colours are intentional: keep the cyan leather, green cape/sash, red jacket and blue shirt/trousers exactly in those families. Match source composition pixel-for-pixel; edit clothing regions only. Return raw sheet.
```

