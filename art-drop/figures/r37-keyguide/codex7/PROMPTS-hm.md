# hm — image edit prompt

## Attempt 1

Tool: built-in image tool. Edit target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. Transparent background: false.

```text
Use case: precise-object-edit.
Create exactly one edited image for the game hairstyle hm "drape".

INPUT ROLES:
Image 1, head-guide-key3.png, is the EDIT TARGET. Paint hair onto its three existing dummy heads.
Image 2, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, broad coherent locks, four-tone highlight bands, and dark hair outline. Do not copy its hairstyles, characters, faces, bodies, clothing, colors, or composition.

LOCKED SOURCE:
Keep the canvas exactly 1536x1024. Keep the flat #FF00FF background and the three original heads at exactly their original positions and sizes. The view order must remain FRONT on the left, right-facing SIDE in the middle, BACK on the right. Do not enlarge, move, rotate, redraw, or reshape the dummy heads or neck stubs.
Every source pixel not covered by the new hair must remain exactly as supplied, including the yellow head and dark olive neck stub. Preserve existing source coloration as-is; do not flatten, recolor, shade, outline, or otherwise repaint the dummy. The source is a wig stand, not a character to finish.

ONLY DESIGN hm "drape":
Straight chin-length hair parted clearly in the middle, falling in two smooth curtains that frame the face and cover the ears; a little longer at the back. The hairstyle is clearly wider than the head on both sides. No fringe across the forehead, no side part, no waves, no curls, no braids, no bun, no spikes, no accessories.
FRONT: an unmistakable central part at the crown leads into two balanced smooth panels that descend beside the yellow face to chin level, fully hiding both ears. The panels have broad vertical locks with restrained stepped highlights. Retain the yellow face opening below a clear hairline. Finish the curtains in drawn outlined tips near the chin, with the slightly longer rear layer visible where appropriate.
SIDE: the exact same hairstyle in right-facing profile, with the hair wrapping the top and back of the skull, a smooth panel covering the ear, the face opening to the right, and the rear hair extending a little below the chin behind the neck. Retain the original yellow profile wherever not covered.
BACK: fully cover the whole yellow back of the skull and both ears with a continuous smooth rounded curtain of straight hair, a little longer than the front curtains. Continue over the upper neck as needed for this length; never leave a yellow hole or an artificial neck/shoulder cut-out inside the hair. Show broad vertical locks and a gently stepped, outlined tip silhouette.
All three views must depict one consistent cut, volume, length, parting, and highlight treatment.

HAIR CONSTRUCTION:
Hair must cover the entire top and back of each skull down to a clear forehead/temple hairline. No yellow gaps above the hairline or through the hair. No magenta cracks between the hair and skull. Draw the hair complete as connected solid shapes, with no gaps or imagined shoulder/body cut-outs. Any hanging hair continues intact beside or behind the neck. All hair ends must be fully drawn and outlined, not cropped by a straight cut line. Keep all hair above y=960.

PIXEL ART AND PALETTE:
Match the guide's existing grid exactly: every art pixel is a 10x10 image-pixel square, aligned to the source grid. Large chunky clusters, hard stair-step edges, consistent block size everywhere, no blur, no anti-aliasing, no gradients, no fine strands, no texture noise, no soft lighting. Use the reference's Octopath Traveler / HD-2D sprite hair treatment through clean flat pixel clusters only.
Use exactly these four hair tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0.
Use #24161f for the dark outline, exactly one art pixel (10 image pixels) thick around the hair and along the hair/dummy boundary. Add no outline to exposed dummy areas.
No other new colors. No new yellow, gold, olive, skin, green, or blue. There is no accessory in hm.

OUTPUT:
One sheet only, three views only, original 1536x1024 framing and magenta background. Draw ONLY the hair over the retained dummy. No facial features, eyes, brows, nose, mouth, drawn ears, skin, beard, body, shoulders, clothing, props, ground, labels, text, border, or watermark.
```
