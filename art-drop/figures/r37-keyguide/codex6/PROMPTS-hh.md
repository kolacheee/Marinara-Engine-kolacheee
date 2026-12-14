# Attempt 1

Tool: built-in image_gen image edit. Target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit the FIRST attached image, head-guide-key3.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: borrow only its chunky pixel clusters, four-tone hair shading, broad sculpted locks with highlight bands, and dark outlines. Do not copy its hairstyles, characters, faces, clothing, or layout.

Create ONLY hairstyle hh, "puffs": two round puffs of curls high on the sides of the head, tied at their bases with blue bands, plus a short curly fringe. Ears free. Show this exact same hairstyle on each of the three existing dummy heads, consistently as FRONT at left, SIDE FACING RIGHT at center, BACK at right. Two puffs total per head; in profile the farther puff may be partially occluded. Make the puffs rounded masses of distinct chunky curls, clearly wider than the skull. Use large readable curl clusters and restrained broad highlight bands, not fine strands or tiny noisy speckles. Keep the exposed yellow ear shapes of the guide as they are; do not draw new ears.

This is a registered game hair sprite sheet, in the Octopath Traveler HD-2D pixel-art look. Preserve the FIRST image's exact 1536x1024 canvas, flat solid #FF00FF background, head scale, head positions, neck positions, and view order. Do not recenter, resize, move, rotate, or redraw the dummy heads. Overlay hair onto the existing guide like wigs on stands. Preserve every uncovered source pixel of the bright yellow heads and dark olive neck stubs EXACTLY. The guide already contains some yellow/olive pixel variations: leave those existing pixels intact wherever visible; do not repaint or flatten them and do not add any new shading, outlines, or details to the dummy. Add ONLY hair and the blue puff bands.

Cover the entire top and back of each skull with a continuous hair base leading into the high side puffs. The short curly fringe forms a clear forehead/temple hairline. Absolutely no yellow holes or yellow skull showing through above the hairline. The BACK view must cover the entire back of the skull in hair down to the nape, with the original ear projections left free and the original olive neck visible below. In the front view retain a blank yellow face below the curly fringe; in profile retain the guide's right-facing yellow silhouette below the hairline. Hair may occlude the dummy, but all exposed dummy pixels stay unchanged. No floating disconnected puffs; attach them visibly through the blue bands to the gathered hair base. Keep all hair above y=960.

Pixel geometry: follow the existing guide's grid. One art pixel is a block of exactly 10x10 image pixels. Use that single uniform block scale throughout the entire hairstyle, with hard square stair-step edges, no blur, no antialiasing, no gradients. Draw a one-art-pixel (10-image-pixel) dark outline around the hair and where the hair overlaps the dummy. Restrict NEW hair pixels to four tones #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, with outline #24161f. Restrict NEW accessory pixels to pure blues #183080, #2848c0, #6088f0. Background remains #FF00FF. Introduce no other colors.

No eyes, brows, nose, mouth, new ears, skin, beard, face details, bodies, shoulders, clothes, props, ground, shadows on background, text, labels, borders, or watermark. No new yellow, gold, olive, skin, or green. Do not borrow the reference's skin or costume colors. Produce only the single edited three-view sheet for hh, not other hairstyles, alternatives, or extra panels.
```
