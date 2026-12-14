# o2 idle sheet — notes

- Deliverable: `out/o2-idle.png`, design o2, step 1 only.
- Used the built-in image tool to edit `body-guide-idle.png`, with `style-ref-r26.png` attached as a style-only reference.
- Saved the raw generated PNG by byte-for-byte copy; SHA-256 comparison confirmed it matches the tool output. No resizing, palette snapping, compositing or cleanup.
- Canvas is 1536 × 1024. No walk sheets were made and `repo/` was not touched.

## Honest weaknesses

This is a costume draft, not an exact production-compliant sheet.

- **Grid fails:** all 24,576 aligned 8×8 blocks contain multiple RGB values. The image looks pixelated but contains fine colour variation and softened edges instead of exact solid grid cells.
- **Palette fails:** the output has 87,391 distinct RGB colours. 1,572,856 of 1,572,864 pixels fall outside the specified palette plus the original guide colours. The background looks magenta but is not flat #FF00FF; its most frequent value is #FC02FA. The intended red/blue/green/cyan/yellow/white family assignments are visually apparent, but exact recolouring by coded values will not work.
- **Head preservation fails:** the heads remain bald and featureless with approximately the original silhouettes, but they were redrawn. Every original foreground pixel in the three sampled head rectangles differs in RGB. Neck appearance also changed; head and neck are not untouched.
- **Pose and silhouette drift:** the general front/profile/back layout and bent-arm poses remain recognizable, but hands were reshaped and repositioned, especially the profile hand. Boot silhouettes and foot placement differ from the guide. Exact body placement and size are not guaranteed.
- **Construction consistency:** all views share a red coat, white cuffs, green hem and cyan boots, but the rear waist shows red shaping rather than a clearly continuous cyan belt. The rear collar reads broader than the front lapels, and cuff/hem proportions vary.
- **Length and finish:** the coat reads longer than knee length, while the visible boot shafts read shorter than a clear mid-calf height. Some shading is mottled rather than fully deliberate flat clusters. The white cravat and metal buttons are readable, but the requested crisp hand-pixelled precision is not achieved.

The raw output was preserved as requested; none of these defects were repaired.

## Final image-tool prompt

```text
Use case: precise-object-edit. Asset type: game pixel-art idle sprite sheet, design o2 "frock coat", step 1 only.
Input image 1 body-guide-idle.png is the EDIT TARGET. Edit this exact 1536x1024 canvas. Input image 2 style-ref-r26.png is STYLE ONLY for confident modern hand-pixelled finish and costume richness; do not copy any character, exact outfit, anatomy, pose, layout or palette from image 2.
Dress all THREE existing bald mannequins (left FRONT, middle SIDE facing right, right BACK) in the IDENTICAL o2 outfit, showing its corresponding views: knee-length open red frock coat with wide red lapels; big white turned-back cuffs; blue buttoned waistcoat with yellow metal buttons; white cravat sitting below the untouched neck; wide cyan leather belt with yellow metal buckle; blue trousers; cyan leather heeled boots to mid-calf; green trim along the coat hem. Maintain the same garment construction, colours, hem length, cuff size and details across the three views. Back has appropriate coat back and hem trim; do not add front closures on the back. Hands remain bare original skin.
STRICT INVARIANTS: preserve the guide's exact canvas size 1536x1024, solid #FF00FF background, mannequin poses, body sizes, locations and foot placements. Preserve each HEAD AND NECK pixel-for-pixel, completely bald, untouched, no face, no hair, no hat. Keep each arm's original pose: left mannequin has left-image arm bent to hip and right-image arm down; middle mannequin remains in the exact right-facing profile; right mannequin has left-image arm down and right-image arm bent to hip. Clothing may extend slightly outside body outlines for coat tails, cuffs and boots; nothing else moves. Do not recenter, rescale or spread out the figures; retain the large empty magenta area to the right of the third figure. No additional mannequins, no captions, no props, no ground or floor shadows.
Finish: crisp MODERN hand-pixelled clusters, flat confident colour shapes, deliberate readable folds, one consistent light from upper left, dark outlines. All art pixels are exact solid 8x8 blocks aligned to the canvas 8x8 grid, equivalent to a 192x128 logical sprite sheet. No smaller pixels, antialiasing, blur, smooth gradients, dithering, noise, 3D rendering or soft body shading on clothing.
EXACT CODED PALETTE ONLY for the garments, four tones dark to light per family:
red main coat and lapels #6a1414 #a82424 #d84040 #f08080;
blue waistcoat and trousers #14246a #2440a8 #4068d8 #88a8f0;
green hem trim #145a1c #249838 #40c858 #90e8a0;
cyan leather belt and boots #0c4a52 #168a96 #30bcc8 #88e0e8;
yellow metal buttons and buckle #6a5a0c #b09818 #e0c830 #f8ec90;
white cravat and cuffs #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
outlines and darkest creases #24161f.
Skin only original guide skin colours. Background exact #FF00FF. These unusual coded colours are intentional: no natural brown leather, no substitute palette. Preserve head and neck exactly and draw only the clothing over the existing bodies. Output this one edited idle sheet only.
```

