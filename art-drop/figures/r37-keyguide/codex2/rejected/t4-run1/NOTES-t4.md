# t4 — shag

## Result and method

Four built-in image-tool edit attempts, the maximum authorized. Every call supplied the original head guide as the edit target and the style reference as a style-only input. Only design t4 was attempted.

`t4.png` is the raw output of attempt 2, selected for its relatively long face, calm eyes and closed level mouth. It is the closest visual candidate, **not a passing result**. All four attempts failed strict requirements and are retained as `rejected/t4-attempt-1.png` through `rejected/t4-attempt-4.png`; attempt 2 is also there for a complete failure record.

No resizing, palette snapping, compositing, cleanup or other image modification was performed. The saved final is byte-identical to attempt 2. SHA-256: `5d4423cfb300a7c0db51b52abdfe25616127bd3a16ca7a6b23984536e5ba8fc5`.

## Selected image: strengths and failures

- Correct 1536×1024 output dimensions and front / right-facing side / back order. Broad grey layered hair has swept fringe, cheek-level flares, upturned ends and ragged nape. Back view is hair only. No added clothes, props or ground.
- The tool repainted the yellow bodies and necks instead of preserving source pixels. Shoulder contours and head/jaw placement drift; the front and profile chins extend below the original head boundary. Strict neck preservation therefore fails even where the neck still looks yellow.
- The background is not flat #FF00FF. The top-left pixel is RGB (240,12,240); only 3 pixels in the entire output are exactly #FF00FF.
- The exact restricted palette fails: 67,564 distinct RGB colors occur. Neutral-looking greys and skin tones are approximations, not the specified four-tone palettes.
- Edges are softened and textured. Facial details include smaller units, and the image does not consistently follow the original hard-edged 10×10 block grid.
- No obvious large yellow patches remain within the visible faces/hair, but exact head coverage cannot be certified because the heads shifted and colors drifted.
- The face is somewhat youthful; brows are heavier and more raised than the requested low calm brows. The side view is stylized rather than a fully strict orthographic profile. Hair is quite swept and spiky; a heavier, more obviously choppy shag would fit better.

## Attempt review

| Attempt | Size | Distinct RGB colors | Exact #FF00FF pixels | Unchanged sampled body pixels | Outcome |
|---|---|---:|---:|---:|---|
| 1 | 1536×1024 | 71,238 | 12 | 1 / 78,200 | Rejected: bodies repainted, pixels softened, head/jaw boundary drift. |
| 2 | 1536×1024 | 67,564 | 3 | 0 / 78,200 | Failed strict acceptance; selected as closest face/design candidate. |
| 3 | 1536×1024 | 68,028 | 7 | 0 / 78,200 | Rejected: bodies visibly moved downward; smiling face and soft pixels. |
| 4 | 1536×1024 | 65,007 | 2 | 0 / 78,200 | Rejected: bodies repainted, softer grid, rounder smiling face. |

The read-only body check compared RGB values at all original non-magenta body pixels in rows y=712 through y=831. Hair does not cover that sampled lower-body area. This demonstrates that source preservation failed; it is not merely a hair-overlap difference.

All exact prompts are recorded in `PROMPTS-t4.md`. No fifth attempt was made.
