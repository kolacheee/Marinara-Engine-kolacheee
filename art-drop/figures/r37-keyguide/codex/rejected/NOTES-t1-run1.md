# t1 — tucked

## Result

`t1.png` is the unmodified raw 1536×1024 PNG from the first built-in image-tool edit. Both supplied images were attached: `head-guide-key.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only t1 was attempted. No resizing, palette snapping, compositing, or cleanup was performed.

**This is a noncompliant candidate, not an accepted production asset.** Three edits were attempted. All three are retained in `rejected/`; attempt 01 is also provided as `t1.png` because it preserves the original torso-bottom position better than attempts 02 and 03.

## Honest weaknesses

- The tool redrew the yellow bodies rather than preserving them pixel-for-pixel. Shoulders moved downward; attempts 02 and 03 also moved the torso bottoms downward.
- Edges contain softness and small colour variations rather than exact hard 10×10 blocks. The required grid and exact limited palette were not achieved.
- The background is visually magenta but is not exact flat `#FF00FF`. The saved image contains 70,476 distinct RGB colours; its most frequent colour is `(251, 3, 249)`. In the original occupied body region at rows 712–831, 0 of 79,000 pixels retain their exact original RGB values.
- Hair is fuller and more swept than the requested straight chin-length tucked style. The tucked-side and low-tail placement are not fully consistent across views.
- Facial features are finer than the guide grid; the expression is softer and less clearly adult/thoughtful than requested.
- Neck skin is visible, including the back nape, but it does not end at the original shoulder junction. Exact removal of every yellow head/neck pixel is therefore not certified.
- View order, right-facing profile, grey hair, green eyes, blue ribbon, and broad magenta-background composition were retained visually.

The requested strict preservation could not be achieved through these three raw image-tool edits. The outputs were left raw as instructed rather than repaired afterward.

## Prompts

Exact prompts for all three attempts are saved in `PROMPTS-t1.md`. Each retry used the original guide and the original style reference; no rejected output was used as the new edit target.
