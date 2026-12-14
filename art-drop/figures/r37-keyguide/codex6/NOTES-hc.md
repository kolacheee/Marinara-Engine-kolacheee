# hc — tide — Attempt 1

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as style-only reference. Only hc was requested. The exact submitted prompt is in `PROMPTS-hc.md`.

`hc.png` is the raw tool output, copied byte-for-byte; SHA-256 comparison confirmed the copy matches the generated file. No resizing, palette snapping, cleanup, compositing or other image modification was performed. Dimensions are 1536 × 1024.

## What worked visually

- Front, right-facing side and back views appear in the intended order and approximately the guide's positions.
- Hair is loose, side-parted, much wider than the heads, with broad waves, covered ears and lengths extending well below the neck stubs.
- The back view covers the skull and neck as a continuous mass. Hair has irregular outlined tips and ends above y=960.
- No body, shoulders, clothes, accessory, text or added facial features are visible.

## Weaknesses and departures from the brief

- The strict palette failed: the output contains 44,953 distinct RGB colors, rather than only the specified hair palette plus unchanged guide colors. There are 1,572,861 pixels outside the union of the allowed hair/outline/background colors and the original guide's colors.
- The background looks magenta but is neither flat nor exact #FF00FF. Its most common color is (252, 3, 250); corner colors also vary.
- Exposed dummy pixels were altered. For example, the original olive neck color at (288, 690) is (150, 120, 0), while the output is (157, 120, 6). At (768, 690), the same original color became (154, 118, 6). Exact preservation therefore failed.
- Pixel clusters approximate coarse pixel art but have softened/textured edges and smaller irregular details. They do not reliably preserve uniform hard-edged 10×10 blocks or an exact one-art-pixel outline.
- The hair has the requested broad waves, but the front and side crowns have a strong swept-over forelock, and the back has a less clearly articulated side part. Three-view consistency is approximate.
- Head placement and size appear broadly retained, but exact geometry preservation was not established; altered colors and overlaid hair prevent claiming a pixel-exact match.
- The input guide itself contains yellow and olive shading despite the brief describing flat dummy colors. The prompt prioritized preserving existing pixels and forbade additional shading; the output did not preserve those pixels exactly.

This is not a fully compliant production asset. It is retained unchanged as requested. No retry was made because the explicit one-attempt limit overrides the brief's retry instruction.
