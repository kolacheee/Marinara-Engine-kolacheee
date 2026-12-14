# Hairstyle he — prompts

## Attempt 1

Built-in image tool edit. Input 1: `head-guide-key3.png` (edit target). Input 2: `style-ref-r26.png` (style-only reference). `transparent_background: false`.

```text
Use case: precise-object-edit.
Asset type: game hairstyle sprite sheet, hairstyle he "comb" ONLY.

EDIT INPUT IMAGE 1, head-guide-key3.png. It is the actual canvas and placement guide, not a loose reference. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: study its chunky pixel clusters, four-tone hair shading, broad flowing locks, highlight bands and dark outlines. Do not copy any hairstyle, character, face, body, clothes, pose, palette or composition from image 2.

Produce one 1536x1024 image by adding ONLY the same hairstyle to the three existing dummy heads in image 1. Preserve the exact canvas, framing, head sizes, head positions and left-to-right view order: FRONT, SIDE FACING RIGHT, BACK. Keep the existing flat #FF00FF background. No labels or text.

Design he "comb": MEDIUM hair combed straight BACK from the forehead, with a CLEAR central widow's peak hairline, and flicked-out tips at the nape. EARS FREE. No accessory. This is a cohesive swept-back medium hairstyle, with broad directional locks and grouped highlight bands flowing from the forehead over the crown toward the nape. The forehead remains exposed below the distinct V-shaped widow's peak. No fringe falling forward, no side part, no tall spiky tuft hairstyle, no braid, bun, ponytail or long curtain hair. The shape is big and stylised, clearly wider than the skull, while retaining medium length with the outward-flicking nape tips.

FRONT: show the central widow's peak and hair combed away from the forehead and temples toward the back, with balanced swept-back volume and small visible outward nape flicks. Leave the existing yellow ear protrusions exposed and unaltered.
SIDE, facing RIGHT: the same widow's-peak hairline in profile, swept-back locks going from the right-facing forehead toward the back at the left, ending in distinct outward-flicked nape tips behind the neck. Preserve the guide's existing yellow profile exactly wherever hair does not cover it. Do not invent or draw an ear.
BACK: cover the ENTIRE back of the yellow skull with a continuous mass of hair, with coherent crown-to-nape swept-back locks and outward-flicking, outlined tips. No yellow skull patch, hole or gap through the back hair. Exposed existing ear protrusions may remain yellow.

Treat each yellow head and dark olive neck stub as an immutable wig stand. Hair may occlude it; all uncovered guide pixels must stay EXACTLY as in input image 1. Although the guide already contains yellow/olive pixel shading, preserve those existing pixels as-is: do not flatten, repaint, recolor, reshape, move, resize, shade further or add any outline to the exposed dummy. Add no new yellow, gold, olive, skin, green or other dummy pixels. Draw no face: no eyes, eyebrows, nose, mouth, ears, skin or beard. Do not add a body, shoulders, clothes, props, floor, shadow or ground.

Hair covers the whole top and back of each skull down to a clear forehead and temple hairline. No yellow may show through above that hairline. Draw complete continuous hair without shoulder cut-outs or gaps; every end has a drawn, outlined flicked tip, never a flat cropped termination. Keep all hair above y=960 and within the canvas. Hair is the only new artwork.

Pixel construction: match the guide's coarse grid of uniform 10x10 image-pixel art blocks throughout. All shapes, lock boundaries, highlights and contours use the same hard, square pixel steps. Use a one-art-pixel (10 image-pixel) dark outline around the hair silhouette and along its contact with the dummy. No tiny off-grid details, fine strands, blur, anti-aliasing, gradients, smooth curves, glow or texture noise.

Exact new-art palette: hair uses ONLY these four neutral grey tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline ONLY #24161f. Use broad flat clusters and clean highlight bands, not extra intermediate shades. No accessory for this design, so no blue or any other new color. The existing background remains exactly #FF00FF.

Preserve image 1's registration and all uncovered original pixels. Deliver only the edited three-view hairstyle sheet.
```
