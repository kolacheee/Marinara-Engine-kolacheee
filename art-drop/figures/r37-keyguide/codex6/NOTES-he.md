# Hairstyle he — Attempt 1

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only hairstyle he, "comb", was requested. The exact prompt is in `PROMPTS-he.md` under `Attempt 1`.

## Raw output

- Saved as `out/he.png`, 1536 × 1024, RGB PNG.
- Copied byte-for-byte from the tool's output; byte equality was verified. No resizing, palette snapping, cleanup, compositing, or other image modification was performed.
- SHA-256: `62b9fd1a20a65fe4ce820025cb46bfde0431c7595385bc54c91b6c212519dfe6`.
- No retry was made: the explicit one-attempt limit overrides the brief's retry instruction.

## What worked visually

- The three views remain front, right-facing side, and back, in approximately the guide's positions and scale. Exact registration is not certified.
- There is a recognizable central widow's peak, medium swept-back grey hair, and outlined outward-flicking nape tips.
- The back skull appears fully covered, the hair masses are continuous, and the tips stay well above y=960.
- Existing ear areas remain visible. There are no added eyes, brows, mouth, beard, body, shoulders, clothes, props, accessories, or labels.

## Honest weaknesses and brief violations

- **Not an exact palette result.** The output has 43,407 distinct RGB colors, versus 8 in the guide. There are zero pixels matching each of the four requested exact hair grey values, and only 2 matching the requested outline value. 1,572,851 of 1,572,864 output pixels fall outside the union of the original guide palette and the five specified hair/outline colors.
- **Background changed.** It looks magenta but is not flat #FF00FF. Only 6 pixels in the whole output are exactly #FF00FF; the most common color is #FC03FA. Background variation is present even in the bottom strip, where there is no hair.
- **Exposed dummy was repainted.** Read-only pixel comparisons found changes in all 2,000 pixels of a clear front-neck sample, all 2,000 of a side-neck sample, all 1,500 of a back-neck sample, and all 6,300 of an exposed front-face sample. Thus the original yellow and olive pixels were not preserved exactly. The guide itself already has yellow/olive shading; preserving that existing shading was requested, but the result introduces further color and texture variation.
- **Ear treatment is imperfect.** The exposed yellow ear shapes have conspicuous dark edging and appear restated by the tool, rather than demonstrably preserving the original ear pixels unchanged. The side view also makes the yellow ear region more explicit.
- **Grid and hard edges are not exact.** The broad shapes resemble coarse pixel art, but softened boundaries, intermediate colors, small details, and mottled fills break the strict uniform 10×10 block construction and flat-color requirement. The outline is not consistently a clean single art pixel.
- **Style fidelity is partial.** The front crown has a pronounced bilateral split/chevron that can read as center-parted rather than purely combed straight back. The side view reads swept back more clearly. The nape flicks are conspicuous and somewhat layered; consistency across views is plausible but not exact.

This is the requested untouched single-attempt result, not a fully compliant production layer. No defects were corrected.
