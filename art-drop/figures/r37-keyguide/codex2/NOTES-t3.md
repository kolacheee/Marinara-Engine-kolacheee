# t3 — mane

Selected `out/t3.png` is the untouched raw output of built-in image-tool attempt 2, at 1536×1024. Four attempts were made, reaching the requested limit. No shrinking, palette snapping, cleanup, compositing, or other image postprocessing was performed. The saved file is byte-identical to the tool output.

This is the best available attempt, **not a fully compliant result**.

## What it achieves

- Front, right-facing side, and back remain in the requested order and approximate original locations, with the large empty upper area retained.
- The three heads have a wide, long grey mane with broad flowing highlight bands, loose front strands, and a blue forehead band visible from front and side.
- Front and side have green eyes, dark brows, a nose and mouth. The back has hair only. No clothes, props, ground, or labels were added.
- Exposed necks and bodies remain visually yellow; no obvious flesh-colored neck extension is visible. Hair overlaps shoulders as permitted.

## Weaknesses and strict failures

- The tool repainted pixels throughout the image. Background is not flat exact #FF00FF: the empty upper 1536×350 region contains 214 RGB colors and no exact #FF00FF pixels. Its most frequent color is #f903f9.
- Exact palette compliance fails: the output contains 76,030 RGB colors, including intermediate shades. Four solid tones per material were not maintained.
- Pixel edges are softened and textured. Facial details include blocks smaller than 10×10; exact grid alignment and uniform block size fail. Outlines vary in thickness.
- Yellow neck/body pixels are not preserved exactly. For example, source/output RGB at (288,702) are (250,220,0)/(250,216,6), at (288,652) are (205,170,0)/(175,143,6), and at (768,712) are (250,220,0)/(249,215,6).
- The bodies are close in placement, but exact silhouette and head/jaw registration are not preserved. The side face sits forward of the original skull mass. The yellow boundary beneath its jaw cannot be certified as containing neck only.
- The expression reads as a broad smile rather than a subtle confident half-smile. The face is youthful; the pointed chin and adult character are only partly conveyed.
- Some locks sweep across the forehead instead of all sweeping back. The rear mane has shorter central locks and longer outer locks, so its structure is not an exact turnaround match.
- All head-yellow replacement and the absence of newly introduced yellow/olive pixels cannot be certified, given the redrawn boundaries and color drift.

## Attempt record

1. `rejected/t3-attempt-1.png`: appealing long mane, but fine facial pixels, soft edges, palette/background drift, and redraw of exposed mannequin pixels.
2. `t3.png`: selected as the closest compromise for original body placement and coarse sprite styling; strict failures listed above remain.
3. `rejected/t3-attempt-3.png`: coarser shapes, but body bottoms extended below the original y=831 boundary; shoulders and bodies were redrawn. Palette/background drift also remains.
4. `rejected/t3-attempt-4.png`: bodies and heads moved downward despite explicit coordinate constraints; body bottoms extended below the guide boundary. Palette/background drift also remains.

All calls edited the original guide with the style image attached as style-only reference. Full submitted prompts are in `PROMPTS-t3.md`. Design t4 was not worked on.

SHA-256 of selected raw PNG: `795a4cd82c22ab779623dd2514a71116d82767916e10f49dfdc022a09badcf3f`.
