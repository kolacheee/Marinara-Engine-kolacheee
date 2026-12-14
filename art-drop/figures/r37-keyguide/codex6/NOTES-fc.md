# fc — Attempt 1 notes

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as the style-only reference. Only design fc was requested. The exact submitted prompt is in `PROMPTS-fc.md` under `Attempt 1`.

`fc.png` is a byte-for-byte copy of the raw tool output. No resizing, palette snapping, cleanup, compositing or other image modification was performed. Read-only inspection used Pillow. No retry was made because the user's one-attempt limit overrides the brief's retry instruction.

## What worked

- The output is 1536×1024 and retains the broad placement and front / right-facing side / back order.
- All three views are bald, with no beard, body, shoulders, clothing, props or ground. The back has no face.
- The front and profile suggest the same older woman, with grey brows, green eyes, cheek folds and a friendly closed smile. There are no obvious yellow or olive placeholder regions remaining visually.

## Honest weaknesses

- **The exact palette requirement fails.** The RGB image contains 33,825 distinct colors; 1,572,847 of 1,572,864 pixels fall outside the specified palette, including the background. The most common background color is RGB (252, 3, 250), not #FF00FF. Skin and outlines also vary from the requested hex colors.
- **The 10×10 grid and hard-edge requirement fails.** The output has softened edges and tonal variation inside nominal blocks. Fine details, especially eyes, brows and wrinkles, are not consistently built from uniform 10×10 blocks.
- **Geometry is only approximate.** The silhouettes are close but not identical to the guide. Approximate dark/skin bounding boxes are front [188,463)–[387,721), side [679,463)–[875,728), back [1148,463)–[1347,721), compared with the guide's exact non-background extents front [188,462)–[388,722), side [678,462)–[878,732), back [1148,462)–[1348,722). These output boxes use a color threshold and are diagnostic estimates, not exact silhouette masks. In particular, the side neck appears shorter than the guide.
- **The front chin sits too low.** Its skin and lower outline extend beneath the guide's original front jaw-to-neck boundary at y=642, to roughly y=654–664. The profile jaw/neck junction also does not precisely preserve the guide.
- **Front symmetry is imperfect.** The two eye/brow shapes, green iris details and cheek marks are not exact mirrored copies. Equal iris widths, centered pupils and matching ears cannot be certified.
- **The requested age and expression are only partly achieved.** Cheek folds suggest age, but the eyes remain relatively large and youthful; the lips look thicker than the requested thin kind smile. Crow's feet read partly as scattered cheek marks, and the cheeks could sag more distinctly to communicate a woman of about seventy.
- Neck shadows are stepped and somewhat elaborate rather than a clean, simple band; exact stub widths and straight bottom-edge alignment are not preserved pixel-for-pixel.

This is the requested raw single attempt, not a fully compliant production sprite sheet.

SHA-256 of `fc.png`: `13336c16eb72d242233a5cdd5a16b1b048232ba0777d6894f315ee03af1b5c49`.
