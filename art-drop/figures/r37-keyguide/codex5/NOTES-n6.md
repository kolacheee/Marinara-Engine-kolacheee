# n6 — tail

## Result

`out/n6.png` is the unmodified raw output from attempt 2, selected as the closest of four attempts. **It does not fully satisfy BRIEF5.md.** The four-attempt limit was reached; no further generation or cleanup was performed. All four attempts failed strict acceptance and are preserved as `out/rejected/n6-attempt-1.png` through `n6-attempt-4.png`, including the selected fallback.

The built-in image tool edited `head-guide-key3.png` with `style-ref-r26.png` attached as style-only reference on every attempt. Exact prompts are recorded in `out/PROMPTS-n6.md`. No resizing, palette snapping, retouching or other pixel modification was applied. A SHA-256 comparison confirmed the final file is byte-identical to attempt 2.

## What the selected result achieves

- 1536×1024 canvas with front, right-facing side and back views in the requested order and approximate guide locations.
- Recognizable adult man with centre-parted grey hair, two long loose front strands, one low blue-tied ponytail, green eyes, strong nose and stern mouth.
- No body, shoulders, clothes, props, ground or text. The long tail is continuous.
- Original yellow and olive placeholders are visually replaced; no exact original non-background guide colors remain.

## Remaining weaknesses

- Exact mannequin registration is not preserved. The front jaw closes around y650 rather than the guide boundary at y642; this extends the face into the neck region. Side geometry also differs from the original profile.
- Neck silhouettes and bottoms are only approximate. They have not been preserved pixel-for-pixel, despite the prompt constraints.
- Hair width is roughly 230px in the front/back views versus the required minimum 280px for a 200px guide head. Crown locks still look somewhat swept or curved rather than fully straight.
- The back view exposes small skin-colored ear areas instead of strictly hair only.
- Pixel clusters are inconsistent in size and contain softened edges and finer details. The exact hard-edged 10×10 grid requirement is not met.
- The background is visually magenta but is neither flat nor exact #FF00FF. Only 4 pixels match #FF00FF exactly; the most common RGB value is (252, 2, 249).
- The exact restricted palette and four tones per material are not met: the raw image has 43,074 unique RGB colors, and 1,572,831 of 1,572,864 pixels fall outside the specified palette, including the background. This reflects pervasive color drift and intermediate colors, not just a few isolated marks.

## Attempt review

1. Rejected: chin too low, wavy hairstyle and short tail; inconsistent pixel grid.
2. Rejected under strict criteria, but selected as the closest fallback: stronger long-tail silhouette and loose strands; jaw, hair width, registration, palette and grid still fail.
3. Rejected: enlarged/repositioned heads, altered neck proportions and conspicuous bottom-neck outline; front tail/tie reads awkwardly beneath the neck.
4. Rejected: chin too low, tail too short, awkward off-centre tail visible in front view, and skin showing around the back tie; palette/grid issues persist visually.

These are raw candidates for review, not a fully compliant production sprite sheet.
