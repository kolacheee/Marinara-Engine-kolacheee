# Notes — fa

Exactly one built-in image-tool edit attempt was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as the style-only reference. Only design fa was requested. The raw tool output was copied byte-for-byte to `out/fa.png`; no resizing, palette snapping, cleanup, or other image processing was applied.

## Result

The image is 1536×1024 and shows a young bald woman in front, right-facing profile, and back views, in the intended order and approximately the guide positions. It includes green eyes, arched brows, lashes, and a smile. No hair, beard, body, shoulders, clothing, props, or text are visible. No obvious yellow or olive placeholder regions remain.

This attempt does **not** fully satisfy the brief and should not be treated as a production-ready, grid-exact or palette-exact asset.

## Honest weaknesses

- **Palette and background fail:** read-only RGB inspection found 34,009 distinct colours, versus the 11 permitted colours including the background. Only 19 of 1,572,864 pixels exactly match any permitted colour. The most common background colour is RGB (252, 3, 250), not #FF00FF, and the background varies instead of being flat.
- **Pixel grid fails:** the drawing has finer marks in the lashes, brows, eyes, and ears, inconsistent block sizes, softened edges, and subtle colour texture. It does not consistently use hard, uniform 10×10 blocks.
- **Geometry is approximate:** skull outlines, ears, jaw contours, and neck boundaries visibly differ from the guide. The front chin appears slightly below the original yellow-to-olive jaw boundary. Exact head silhouettes and neck-stub footprints were not preserved.
- **Front symmetry fails visually:** the two eyes, green iris shapes, lashes, and brows are not exact mirror matches. The strict equal eye shape, iris width, pupil placement, and x=288 symmetry requirements are not met.
- **Smile is too prominent:** the front mouth is a broad, filled lip shape rather than the requested small closed smile. The expression is more doll-like than the reference's restrained sprite faces.
- **Necks are imperfect:** their shading contains extra block-shaped marks and horizontal transitions beyond a clean under-jaw shadow band, and the contours do not exactly reproduce the original stubs.
- **Shading and style are approximate:** scalp shading uses more colour variation than four flat tones, and the rendering has smoother, finer detail than the requested chunky reference style.

The user's explicit one-attempt limit superseded the brief's retry instruction. No second attempt was made, and the imperfect raw result remains at the requested `out/fa.png` path.

## Verification

- Dimensions: 1536×1024.
- Saved PNG is byte-identical to the built-in tool's raw output.
- SHA-256: `d3e4543ef4159bd2e9bc90ea204441ce6a4da887760b77a9996335c986d3f3a4`.
- Exact submitted prompt and reference roles are recorded under `Attempt 1` in `out/PROMPTS-fa.md`.
