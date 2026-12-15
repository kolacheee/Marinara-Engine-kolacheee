# rb — image-tool prompt

## Attempt 1

Built-in image tool. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; third image, placement map: `feature-map-key4.png`. `transparent_background=false`.

```text
Use case: precise-object-edit.
EDIT IMAGE 1, head-guide-key4.png, as the actual target. Produce the rb "swept" ORNAMENT-ONLY sheet: two long smooth blue horns sweeping straight backward from the temples past the back of the head, drawn consistently in FRONT, SIDE FACING RIGHT, BACK order on the three existing dummies. Exactly one sheet, 1536x1024.

INPUT ROLES:
1. head-guide-key4.png = edit target; preserve its entire existing raster except pixels genuinely covered by the new horns.
2. style-ref-r26.png = STYLE ONLY: chunky hard pixel clusters, broad deliberate four-tone highlight bands, dark stepped outline, Octopath Traveler HD-2D sprite aesthetic. Do not copy its characters, hair, faces, clothes, objects, colours or composition.
3. feature-map-key4.png = PLACEMENT MAP ONLY. Its brows, eyes and mouth are coloured at their exact intended positions. The horns must fit around those exact places. Do NOT copy any feature-map colours or any actual facial features. The target remains image 1, with its DARK OLIVE landmark rectangles untouched.

DESIGN rb ONLY:
Two long, smooth, tapered horns rooted directly ON the skull at the temples ABOVE the brow bars. Draw the complete horns including their roots. Their main direction is straight backward, extending past the rear of the head; no curled ram horns, rings, ridges, branches, nubs, upward crown horns, hair or headband. In the RIGHT-FACING SIDE view, backward is LEFT: the horn shafts travel left from the temple across/past the rear skull silhouette, with long tapered outlined tips beyond the rear of the head. Roots must overlap/touch the skull, with NO magenta gap between root and head. Show the paired horns consistently in perspective; the far horn may be partly occluded in side view. Front view is a symmetric foreshortened view of the same backward-swept pair, not a pair of tall vertical horns; back view shows the same pair. Preserve the exposed bald skull: this is an ornament layer, not a wig, and must fit over any face/hair/beard in the game.

PIXEL PLACEMENT, ZERO-BASED IMAGE COORDINATES, INCLUSIVE RANGES:
The guide uses hard 10x10 image-pixel blocks, grid boundaries x=8+10n, y=2+10n. Follow that grid exactly. Existing head crowns start at y=462. Front head is centred on x=288, side head faces right, back head is centred around x=1248. Do not move or resize any dummy.
Keep ALL these #967800 landmark blocks exactly unchanged, including every edge pixel:
FRONT brows: x=248..277 and x=298..327, y=532..541.
FRONT eyes: x=248..277 and x=298..327, y=552..581.
FRONT mouth: x=268..307, y=602..611.
SIDE brow: x=798..827, y=532..541.
SIDE eye: x=798..827, y=552..581.
SIDE mouth: x=828..847, y=602..611.
Respect the clear forehead margin: no horn pixels at or below y=521 between x=238..337 in the front view, or on the face right of x=788 in the side view. Temple roots stay above this clearance and are attached directly to the existing skull. Front pair symmetric about x=288. All three views must depict the same horn design and size in perspective.

COLOURS AND EDGES:
New ornament pixels ONLY in the BLUE family, using exactly four flat tones #183080 #2848c0 #6088f0 #a8c0ff. Outline #24161f, one art pixel = 10 image pixels thick, including the boundary where horns meet the dummy. Smooth horn surface expressed as a few broad flat blue bands, no fine texture. Hard stepped 10x10 blocks everywhere: no antialiasing, blur, gradients, soft lighting, subpixel edges or variable pixel sizes.

ABSOLUTE PRESERVATION:
This is a local overlay edit, not a redraw of the sheet. Copy every uncovered image-1 pixel exactly: the original yellow head pixels, olive edges/necks/landmarks and magenta background retain their exact original RGB values and coordinates. Image 1 already contains several flat yellow/olive colour blocks: preserve those existing blocks verbatim; do not flatten, recolour, shade, brighten, highlight or re-outline the dummy. Add no new yellow or olive and no skin tones. Keep every olive landmark visible and untouched. Keep the 1536x1024 canvas and flat #FF00FF background.
Draw only the named horn layer: no face, eyes, brows, nose, mouth, ears, hair, beard, body, shoulders, clothes, props, floor, labels, text or watermark. No artwork below y=960. Preserve all original pixels below the horns.
```
# Attempt 2

Built-in image tool; one call in this run. Input order: edit target, style-only reference, placement map. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce one ornament-only rb "swept horns" sheet, 1536x1024, with the original three dummies in their exact original positions: FRONT, SIDE facing RIGHT, BACK. This is attempt 2. Add only two smooth blue horns per head, the same pair seen from three directions.

INPUT ROLES:
1. head-guide-key4.png is the sole edit target and immutable base.
2. style-ref-r26.png is STYLE ONLY: chunky hard pixel clusters, four-tone modelling and dark outlines. Do not copy its people, faces, hair, clothes, colours or composition.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks locate the brows on the brow bars, eyes on the eye squares and mouth on the mouth bar exactly. The ornament layer must fit around/onto these exact anatomical places. DO NOT COPY ANY OF ITS FEATURE COLOURS OR FEATURES. The edit target remains image 1, with its olive marks untouched.

MOST IMPORTANT: THESE HORNS POINT STRAIGHT BACK, AWAY FROM THE FACE, parallel to the head's forward/backward axis. They do NOT splay sideways. They are long smooth tapered horns growing directly from the temples on the skull ABOVE the brow bars, sweeping back past the back of the head. No ram curl, antler branches, ridges, wings, tall crown horns, other ornaments or hair.
FRONT: the horns recede away from the viewer, so they are strongly FORESHORTENED. Only a SHORT compact piece of each horn is visible beside the upper temples, rising a little above and beside the skull. At most FOUR 10-pixel blocks (=40 image pixels) beyond the head outline on either side. Do not draw the full horn length across the front view. Symmetric about x=288. Keep the two small pieces close to the temples; leave the central crown bare.
SIDE facing RIGHT: backward means LEFT. Draw the near horn rooted directly ON the upper temple above the brow, around x=778-817, y=492-521, sweeping leftwards over/past the rear skull, with a modest upward sweep and a smooth pointed tip. The long visible near horn may extend to x=568 but its leftmost pixel MUST NOT be less than x=560. The far horn is mostly hidden behind the near horn; do not make a second separate floating spike. The near horn's root is in physical contact with/overlaps the yellow skull, with NO magenta gap, floating band, or detached root. The horn is complete from attached root to outlined tip.
BACK: the same horns point toward the viewer, so show SHORT FORESHORTENED horn pieces beside the top of the skull, at most FOUR 10-pixel blocks (=40 image pixels) beyond the head outline on either side. No long sideways wings, no broad horizontal rack. Leave the central back of the skull bare. Match the front's compact projected width and the side's anatomical roots.
Every drawing stays inside its OWN column, including outlines: front x=60-515, side x=545-1000, back x=1020-1475. No crossing a gutter.

PIXEL-PRESERVATION IS MANDATORY:
Treat image 1 as a locked raster and draw the horn layer on top. Every original pixel not actually covered by a blue horn or its dark outline must remain BIT-FOR-BIT unchanged. Preserve all original yellow and olive flat colour blocks, including the guide's existing highlight/shadow blocks, contours, ears, neck stubs, and olive landmark marks. Do not repaint, re-render, shift, smooth, relight, outline or add highlights/shading to the dummy. Do not flatten its existing colours either. The existing background stays exact #FF00FF. Do not resize/reposition heads or canvas. Do not replace the guide with the placement map. No face, eyes, brows, nose, mouth, skin, new ears, beard, other hair, body, shoulders, clothes, props, floor, text, label, border or watermark.

EXACT LANDMARK PIXEL COORDINATES, inclusive, measured from top-left:
All these rectangles stay entirely visible and unchanged dark olive #967800.
Front brow bars: x=248-277 and x=298-327, y=532-541.
Front eye squares: x=248-277 and x=298-327, y=552-581.
Front mouth bar: x=268-307, y=602-611.
Side brow bar: x=798-827, y=532-541.
Side eye square: x=798-827, y=552-581.
Side mouth bar: x=828-847, y=602-611.
Back has no face marks; do not add any.
Keep the forehead clear at least one full block above the brow bars: no ornament or outline at or below y=521 between x=238 and337 in the front, or right of x=788 in the side. Horn roots are above these bars and on the lateral upper skull; do not touch any landmark. Nothing at/below y=960.

PIXEL ART / PALETTE:
Hard 10x10 image-pixel blocks on the guide grid (block boundaries x=8 modulo10, y=2 modulo10), uniform block size in every view. Sharp orthogonal stair steps, no blur, no antialiasing, no gradients, no subpixel noise. A one-art-pixel (10-image-pixel) dark #24161f outline around horns, including where they meet/overlap the dummy. Four flat BLUE tones only for horn interiors: #183080 #2848c0 #6088f0 #a8c0ff. Broad smooth highlight bands describe smooth solid horn volume; no hair strands, ridges, metal rings or decorative additions. No new yellow, gold, olive, skin, green, grey or white pixels. Preserve the magenta backdrop and all untouched guide pixels exactly.

The deliverable is the original guide with only the rb horn layer added: tiny foreshortened projections in front/back, long backward sweep in side. Preserve the input canvas dimensions 1536x1024.
```

