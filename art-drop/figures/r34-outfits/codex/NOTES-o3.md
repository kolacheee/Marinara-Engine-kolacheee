# o3 market dress — idle sheet

Saved: `out/o3-idle.png`. Created with the built-in image tool as an edit of `body-guide-idle.png`, with `style-ref-r26.png` attached as style only. No walk sheets or other designs produced. No files in `repo/` were accessed or changed.

The selected image is the second attempt, copied byte-for-byte from the tool output. SHA-256 comparison confirmed an identical copy. No resizing, palette snapping, compositing, or cleanup was performed. First attempt retained at `out/rejected/o3-idle-attempt1.png`. The brief's one retry was used; the saved result is a raw candidate, not a fully compliant production sheet.

## What reads correctly
- Front, right-facing side, and back views show the market-dress concept: red bodice, white puff sleeves, blue full skirt, long white front apron, rear white bow, green shawl, cyan pouch and flat shoes.
- Heads remain bald and featureless; the necks are visibly exposed, with the shawl knot below the throat.
- No hair, hat, hand props, or floor shadow. Canvas remains 1536×1024.
- The dress is distinct from the o1 jacket and o2 frock coat.

## Honest weaknesses
- **Head and neck preservation fails.** The generator redrew their shading, outlines and some contours instead of retaining the guide pixels. Visible neck clearance does not mean the original neck is untouched.
- **Exact registration is not achieved.** Figure placement and arm poses are broadly similar, but hands and exposed arms were redrawn. Shoe footprints differ; the side shoe is visibly shorter than the original foot extent. Feet cannot be claimed to be exactly preserved.
- **The bodice is not clearly laced.** Three yellow horizontal fasteners read as buckles or clasps instead of crossed lacing.
- **The strict palette fails.** The result contains 89,795 distinct RGB colors. Even the background is not uniform #FF00FF: its most common RGB value is (251, 3, 250). Garment colors broadly follow the coded families but contain many unapproved shades.
- **The strict 8×8 grid and flat-cluster requirement fails.** All 24,576 aligned 8×8 blocks contain color variation. Large shapes look blocky, but soft tonal variation and small edge details remain.
- **View consistency is approximate.** Pouch cord routing, sleeve folds, shawl edges and apron construction vary between views. The back bow is clear; its side-view projection is less convincing.
- The fuller skirt, simplified folds and visible neck improve readability, but the result still needs correction before use as an exact guide-aligned, recolorable sprite asset.

## Final prompt
The following prompt was submitted with the original guide as edit target and the style reference as the second attachment:

```text
Use case: identity-preserve / precise outfit edit.
Edit image 1, body-guide-idle.png. Image 2, style-ref-r26.png, is STYLE ONLY for confident pixel clusters, costume richness and hand-pixelled finish. Never copy its characters or clothes.
Create ONLY o3 "market dress" idle sprite sheet, a new townsfolk dress, not a wayfarer jacket or frock coat. Output the same 1536x1024 canvas as image 1 with unchanged solid #FF00FF background and three mannequins in their EXACT original positions, sizes, silhouettes of exposed body, and poses: FRONT left (one arm bent with hand at hip), SIDE middle facing RIGHT, BACK right (one arm bent with hand at hip). Keep all feet exactly where they are. Preserve the large empty right margin. Do not recenter or enlarge characters.
Dress ALL THREE in one identical outfit seen from three directions: fitted RED laced bodice over WHITE puff-sleeved blouse, BLUE ankle-length full skirt with broad clean pleats, long WHITE front apron tied with a WHITE bow and hanging ties at the back waist, GREEN shawl knotted LOW on the chest, CYAN flat leather shoes just visible below hem, a small CYAN leather pouch on a thin CYAN cord at the same anatomical hip in all views. Bare hands and forearms where blouse ends, no gloves. Bodice lacing readable in front; apron wraps consistently to a narrow waistband and bow in back, no apron panel in back. Shawl drapes over shoulders with low open neckline and a small chest knot well below throat; back shows corresponding shawl.
CRITICAL PRESERVATION: copy original bald featureless HEADS and the ENTIRE NECKS unchanged, pixel for pixel. Never cover, shorten, reshape, move, extend or redraw them. Keep all visible neck skin from jaw to base clearly exposed. Blouse neckline and shawl must sit low around shoulders/base of neck, knot on chest, nothing against jaw. Preserve body pose and hand placement; garments alone can extend modestly beyond body, full skirt naturally wider than legs. Shoes over original feet, same ground contact.
Style: hard-edged pixel art aligned to the original 8x8 IMAGE-PIXEL block grid (192x128 logical pixels), every art pixel a solid 8x8 block, not a visible grid overlay. Flat clean substantial clusters, deliberate folds, consistent upper-left lighting, dark outlines. No antialiasing, gradients, blur, speckle, dither, texture noise, tiny subgrid details. Do not add a visible grid.
ONLY coded palette:
main bodice reds #6a1414 #a82424 #d84040 #f08080;
skirt blues #14246a #2440a8 #4068d8 #88a8f0;
shawl greens #145a1c #249838 #40c858 #90e8a0;
leather shoes/pouch/cord cyans #0c4a52 #168a96 #30bcc8 #88e0e8;
metal small eyelets/clasp if needed yellows #6a5a0c #b09818 #e0c830 #f8ec90;
blouse/apron/bow white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8;
skin only unchanged guide skin colors; outlines and deepest creases #24161f; background #FF00FF.
No hair, face, hat, headwear, jewelry around neck, hand props, ground, floor shadow, text, labels, extra figures. Identical garment pieces, colors and details across views. Output raw image only.
RETRY PRIORITY: This is a strict pixel-preserving clothing overlay, not a redrawing of the sheet. Absolutely retain the source head and neck pixels without changing their outlines, colors or highlights. Especially retain the middle head exactly as supplied even if unconventional. The bare original neck must remain exposed, but DO NOT lengthen it or redraw it. Every garment edge and fold must be made from flat 8x8 squares aligned to x=0,y=0 on the 1536x1024 canvas. Use fewer, larger flat color shapes; no tiny laces, no smooth shading, no tiny trim. Bodice lacing should be chunky block steps. Puff sleeves should use 3 simple large white/gray clusters each. Broad skirt pleats use flat blue polygons on the block grid. Apron uses 3 flat white/gray clusters. Shawl uses 3 flat green shapes. Exact palette swatches, not approximate shades. Shoes must overlap the original feet at their original coordinates, including middle figure's rightmost toe. Do not shift feet inward. Preserve all original bare hand pixels and arm poses. The style reference supplies only readable costume richness, not its fine pixel density or character proportions.
```

