# Attempt 1

Tool: built-in image_gen; edit target: `head-guide-key3.png`; style-only reference: `style-ref-r26.png`; transparent_background: false.

Exact prompt:

```text
Use case: precise-object-edit.
Asset type: game hairstyle sprite sheet, hairstyle hj "halo" ONLY.

EDIT INPUT IMAGE 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, four-tone hair shading, broad highlight bands and dark outlines. Do not copy its hairstyles, people, faces, clothing or composition.

Keep the original 1536x1024 canvas, flat #FF00FF magenta background, and original dummy heads at EXACTLY their existing positions and sizes. The three views remain LEFT = FRONT, CENTER = SIDE facing right, RIGHT = BACK. Draw the SAME hairstyle on those three existing heads, like a wig on a wig stand. Do not redraw, enlarge, move or replace the heads. Keep every exposed original yellow head pixel and dark olive neck pixel unchanged, including any tonal variation already present in the input; do not introduce new shading or outlines on the dummy.

hj "halo": a HUGE ROUND MASS OF TIGHT SPIRAL CURLS, far wider and taller than the head, pushed back from the forehead by a BROAD CLOTH BAND. Create a full, dense, round silhouette with clearly readable chunky spiral curl clusters and banded highlights. The curls come right down to the dummy's cheeks and touch the head all the way round: absolutely NO MAGENTA between the curls and the head. EARS COVERED by curls. The band is broad blue cloth across the front hairline, wraps consistently toward the sides/back, and holds the curls back to reveal the original blank yellow forehead. The band is the only accessory. The front, right-facing side and back must convincingly show one identical huge round curly hairstyle from those respective angles.

Coverage: hair covers the whole top and back of the skull down to a clear forehead/temple hairline. No yellow shows through above the hairline. In the BACK view cover the WHOLE yellow back of the skull with hair. Curls and underlying hair form one solid continuous filled mass, never disconnected floating ringlets and never magenta holes next to the head. Use dark hair shadow for recesses inside curls, not magenta. Keep views separate and within the canvas. Hair is complete and unbroken with outlined curl tips, no shoulder-shaped cut-outs, no missing sections or straight cropped bottom; keep all hair above y=960. Where it extends below the skull, front hair continues beside the neck, side hair falls behind the neck, and back hair overlaps the neck continuously.

Style: Octopath Traveler / HD-2D sprite hair interpreted as strict chunky pixel art. Follow the input guide's 10x10 image-pixel art-block grid exactly, with the SAME block size everywhere, hard square stepped edges, no blur, no anti-aliasing, no gradients, no fine sub-grid detail. Use large clean clusters and readable tight spirals, not thin realistic strands. All hair has a one-art-pixel (10 image pixels) dark outline around its silhouette and where it meets the dummy.

Palette for NEW pixels: hair uses ONLY four neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; outline #24161f. Cloth band uses ONLY blues #183080, #2848c0, #6088f0, with dark outline as needed. Background stays pure #FF00FF. Do not add any yellow, gold, olive, skin, green or other colors. Existing exposed dummy pixels must remain unchanged.

Draw ONLY hair and the blue cloth band over the existing dummies. No face features, eyes, brows, nose, mouth, new ears, skin or beard. No bodies, shoulders, clothes, props, ground, text, labels, borders or extra designs. Output one edited sheet, with original dimensions and placement intact.
```
