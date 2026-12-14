# Attempt 1

Built-in image tool edit; first reference: `head-guide-key3.png` (edit target); second reference: `style-ref-r26.png` (style only). `transparent_background`: `false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit the FIRST attached image, head-guide-key3.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: use only its chunky pixel clusters, four-tone hair shading, large flowing locks, highlight bands and dark outlines. Do not copy any hairstyle, character, face, body, clothing or colors from the style reference.

Create ONLY hairstyle hc, "tide": loose, long, wavy hair with a clear side parting, falling well past the neck on both sides in broad waves, much wider than the head, with ears covered. Draw this same hairstyle consistently onto all THREE existing dummy heads, in their existing left-to-right order: FRONT, SIDE facing RIGHT, BACK. No accessory for this design.

Preserve the first image as the base: canvas exactly 1536x1024, opaque flat #FF00FF background, existing heads and neck stubs at exactly the original coordinates and scale. Add hair over them like wigs on wig stands. Every original yellow or dark olive dummy pixel not covered by hair must remain exactly unchanged; preserve the existing dummy pixels, including any existing color variation, without repainting, adding shading or outlines. Do not redraw or move the dummy. Do not create any new yellow, gold, olive, green or skin-colored pixels.

Hair must completely cover the top and back of each skull down to a clear forehead and temple hairline. No yellow visible above the hairline, and cover the ears with hair. BACK view: cover the entire yellow skull and olive neck with one solid, continuous broad wavy hair mass. FRONT view: long continuous waves hang down both sides of the neck, well below its bottom. SIDE view: continuous long waves fall behind the neck, well below its bottom. There is no body: hair must be complete and uninterrupted, without shoulder-shaped gaps or cut-outs. End the hair in individually drawn, outlined wavy tips, never a straight horizontal cutoff. All hair must remain above y=960 and within the canvas. Keep the three separate views from touching.

Style: Octopath Traveler inspired HD-2D sprite hair, but strictly crisp coarse pixel art using the guide's 10x10 image-pixel art blocks and its existing grid alignment. Each art pixel is a uniform 10x10 block. Use broad sculpted S-shaped locks and large highlight bands, not fine strands or tiny pixels. Hard edges only: no anti-aliasing, blur, smooth curves, gradients, glow or semi-transparency. Hair palette ONLY four neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, with #24161f outline one art pixel thick around the hair silhouette and where hair meets the dummy. No other new colors.

Draw ONLY the specified hair over the unchanged dummy image. No eyes, eyebrows, nose, mouth, new ears, face details, skin, beard, body, shoulders, clothes, props, ground, text, labels, frame or watermark. Preserve the existing blank dummy profile rather than adding facial features. Return one finished three-view image.
```
