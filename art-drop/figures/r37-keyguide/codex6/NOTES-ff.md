# ff — Attempt 2 notes

Exactly one built-in image-tool edit was made in this run. The edit target was `head-guide-key3.png`; `style-ref-r26.png` was attached as a style-only reference. Only design ff was requested. The exact prompt is appended to `PROMPTS-ff.md` under `Attempt 2`.

## Raw deliverable

`out/ff.png` is the raw returned 1536×1024 PNG, copied byte-for-byte from the tool output. Byte equality was verified. No resizing, palette snapping, cleanup, or other image modification was performed. Inspection and pixel measurements were read-only.

SHA-256: `314762ac0141e95815f9ac60119a3c6d5f932f31589def1fa36638e49b8a9cb5`

## Critical failures

- **The chin requirement failed again.** The guide's central yellow head ends at y=641 and its olive neck starts at y=642. In this output, the front chin remains skin-coloured below that boundary, and its darkest central outline occupies approximately y=649–653. It ends about 12 pixels too low. At x=288, y=641 is RGB (230,171,119), while y=653 is dark RGB (49,17,23). The heavy face was not fitted entirely within the yellow head shape despite explicit repeated instructions.
- **The centered-iris requirement failed.** Green-pixel threshold measurements give front left iris bounds x=248–267 and right iris bounds x=308–326, both around y=547–566. Bright near-white pixels appear at x=239–247 for the left eye and x=327–336 for the right eye. Visible white is mainly outside the irises, not equally on both sides of each. The gaze reads inward. The eyes are approximately paired but do not satisfy exact mirror symmetry about x=288 or identical iris widths.

## Other weaknesses

- The exact palette and flat background failed. The RGB image contains 38,398 distinct colours; only 38 of 1,572,864 pixels exactly match any permitted palette colour. The most common background colour is #FC03FA instead of #FF00FF, with additional variations throughout.
- Edges have softened transitions and colour variations. The apparent chunky pixel art does not follow a strict uniform 10×10 grid; several facial details are smaller and irregular.
- Head positions and silhouettes are close but not exact. Approximate non-magenta bounding boxes, with right/bottom exclusive, are:
  - Front guide (188,462,388,722); output (188,464,388,724).
  - Side guide (678,462,878,732); output (678,464,874,728).
  - Back guide (1148,462,1348,722); output (1148,464,1348,722).
  These measurements use a colour threshold because the generated background is not exact magenta; they are not exact silhouette equivalence checks. The tops shift down about 2 pixels, the front stub extends lower, and the side profile is narrower and shorter overall.
- Skull shading has texture and extra tones rather than only the prescribed flat base and one highlight. Facial features and shading are not exact mirrored pixel shapes.

## What worked visually

The sheet contains the same elderly, completely bald and clean-shaven man in front, right-facing side and back views. It conveys the broad heavy face, large nose, bushy grey brows, deep nose-to-mouth creases and down-turned mouth. There are no added bodies, shoulders, clothes, props or labels; the back has no facial features. Yellow/olive placeholders appear painted over. Neck shadow bands and lighter lower necks are present.

This attempt does not meet the brief, especially its two highest-priority corrections. It remains at the requested `out/ff.png` path as the raw result. No retry or corrective processing was performed because the user's explicit one-attempt limit overrides the brief's retry instruction. The earlier rejected file at `out/rejected/ff-before-attempt2.png` was left untouched.
