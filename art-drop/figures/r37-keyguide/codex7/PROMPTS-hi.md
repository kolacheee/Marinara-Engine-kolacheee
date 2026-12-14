# Prompts — hi

## Attempt 1

Tool: built-in `image_gen.imagegen` (edit).
Edit target: `head-guide-key3.png`.
Style-only reference: `style-ref-r26.png`.
`transparent_background`: `false`.

Exact prompt:

```text
Use case: precise-object-edit.
Asset type: game hairstyle sprite sheet, design hi "wreath" ONLY.

EDIT the first attached image, head-guide-key3.png. The second attached image, style-ref-r26.png, is STYLE-ONLY: use its chunky pixel clusters, four-tone hair shading, broad flowing locks with highlight bands and dark outlines. Do NOT copy any character, hairstyle, face, clothing, body, composition or color from the style reference.

Preserve the edit target's 1536x1024 canvas, flat #FF00FF magenta background and all three existing dummy heads at their exact original size, position, silhouette and orientation. Left = FRONT, center = SIDE facing RIGHT, right = BACK. Do not zoom, crop, enlarge, reposition or rearrange anything. These are small heads on neck stubs, surrounded by substantial empty magenta space.

Add ONLY the SAME hairstyle hi "wreath" to the three heads as a wig:
A thick braid laid round the head like a wreath ABOVE the forehead; underneath it, the hair is combed flat against the skull. A SMALL coil of braid sits at the back. There are exactly two thin wisps in front of the ears, one on each side, shown only where visible in each view. Ears remain free. The wreath is made entirely of braided hair, with clearly interlocking chunky segments, NOT a flower wreath, crown, headband or separate accessory. No accessory is specified; add none. No long hanging braid, ponytail, large top bun or loose flowing mane.
FRONT: a thick raised braided wreath arches across the upper forehead and wraps around the crown, clearly wider than the head; flat combed hair underneath forms a clear forehead and temple hairline. Two fine short wisps descend immediately in front of the existing yellow ears without covering them.
SIDE facing RIGHT: the same braid wraps over the top and around the skull, with flat combed hair underneath covering the top and back of the skull, a small braided coil at the rear, and a visible thin wisp in front of the near ear. Keep the existing yellow ear free, unchanged, and do not invent or draw an ear.
BACK: show the wrapping braid and small rear braided coil consistently with the other views, over a continuous flat combed hair base covering the ENTIRE back of the skull. No yellow skull patch may show through the hair. Existing ears may remain visible and unchanged at the sides.

Coverage and preservation: hair must cover the whole top and back of every skull down to a definite hairline on the forehead and temples. No yellow may show through above that hairline and no magenta holes may interrupt the hair mass. Draw the hair complete with outlined tips on the wisps; all hair must remain above y=960. The dummy is a fixed registration guide that stays in the output: preserve EVERY uncovered source pixel exactly, including its existing yellow head pixels, olive neck pixels and any existing source shading or edge colors. Do not flatten, repaint, recolor, shade or outline the exposed dummy. No new yellow, gold, olive, green or skin colors. Do not draw any face, eyes, brows, nose, mouth, ears, skin or beard. Do not add a body, shoulders, clothes, props, floor, shadow, label or text.

Rendering: Octopath Traveler / HD-2D styled chunky PIXEL ART, with hard square pixel clusters. Every art pixel is exactly one 10x10 image-pixel block, aligned to the existing guide grid, identical block size throughout all three views. Use clear large braided locks and broad highlight bands, not fine strands or tiny texture. Hair shading uses ONLY these four tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline color ONLY #24161f, exactly one art pixel thick (10 image pixels), around the hair silhouette and along where hair lies on the dummy. No other added colors. No blur, anti-aliasing, gradients, smooth curves, soft edges, dithering, lighting effects or transparency.

Return one edited sheet only, at 1536x1024, with the original magenta background and fixed dummy heads preserved wherever not covered by the new hair.
```
