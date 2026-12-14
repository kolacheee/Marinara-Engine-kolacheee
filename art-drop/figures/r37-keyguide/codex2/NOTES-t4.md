# t4 shag — run 2

## Outcome

No passing result. Four built-in image-tool edit attempts were made, the maximum authorized. All four were rejected under the explicit instruction to reject any chin below the guide's jaw. No rejected image was promoted to `out/t4.png`; that deliverable could not be completed within the attempt limit.

All raw outputs are preserved unchanged as `out/rejected/t4-run2-attempt-1.png` through `out/rejected/t4-run2-attempt-4.png`. No shrinking, palette snapping, compositing, cleanup, or other image modification was performed. `out/rejected/t4-run1/` was not modified. Only design t4 was attempted. Every call supplied the original guide as the edit target and the original style reference as style-only input. Exact prompts are in `PROMPTS-t4.md`.

## Critical jaw and neck failure

The original front jaw's lowest outline row is y=632–641; the original yellow neck begins at y=642. Every attempt put skin below that boundary. In every raw output, the point (288,646) is visibly skin-colored, inside the original yellow neck. Approximate front jaw bottoms range from y=660 to y=670, rather than ending at y=641. The side profiles also extend below the original jaw contour and do not preserve the original neck. Attempt 4 additionally moves the shoulders and body bottom down visibly. None meets the acceptance condition.

| Attempt | RGB at original neck point (288,646) | Result |
| --- | --- | --- |
| 1 | (239,185,129), skin | Rejected: front chin and side jaw too low; neck/body redrawn. |
| 2 | (239,180,122), skin | Rejected: front chin below guide; neck/body redrawn. |
| 3 | (245,191,138), skin | Rejected: front chin below guide; neck/body redrawn. |
| 4 | (239,174,129), skin | Rejected: front chin below guide; body shifted downward. |

## Other honest weaknesses

- All outputs retain the requested 1536×1024 dimensions and front / right-facing side / back order, with grey broad layered hair, swept fringe, cheek flares and ragged nape. Back views contain hair only. No added clothes, props or ground.
- Bodies and background were regenerated rather than preserved. The background is not exactly flat #FF00FF. A read-only pixel comparison of original non-magenta body pixels in rows y=712–831 found virtually no exact matches; the sample contains 78,200 pixels and excludes the hair area.
- The exact restricted palette and clean 10×10 block requirements fail: outputs contain tens of thousands of RGB colors, softened edges and smaller facial details. No corrective postprocessing was permitted or performed.
- Faces read younger than requested. Attempt 1 smiles; attempts 2–4 have flatter mouths but do not fully capture the tired, kind adult expression. Hair is quite swept and spiky rather than consistently heavy and choppy. These aesthetic points are secondary to the mandatory jaw failure.

| Attempt | Distinct RGB colors | Exact #FF00FF pixels | Unchanged sampled body pixels |
| --- | ---: | ---: | ---: |
| 1 | 67,113 | 2 | 0 / 78,200 |
| 2 | 62,121 | 9 | 2 / 78,200 |
| 3 | 61,447 | 7 | 0 / 78,200 |
| 4 | 63,158 | 7 | 1 / 78,200 |

## Raw file SHA-256

```text
attempt-1 3353787e894fe7e0f6d611cf5ea0d1dabee210a17479d3f9581ae035064454ba
attempt-2 2a20e2596ad6bbf03d2f6824bece8470403bbb8647951e1d7870d32411c5c50c
attempt-3 389d637063bd644dafd5d76f87ea600138d083277c7374f2f4b47867838e345e
attempt-4 8cad3d351572e10630bd460a781f18cf445a60b4f1a8c1c8b19a12f5c954637f
```
