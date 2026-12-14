# c4 — tousle

Saved raw result: `out/c4.png`. Selected attempt: **4 of 4**. This is the best available attempt, **not a fully compliant result**. The attempt limit has been reached.

## Method and inputs

Used the built-in image tool in edit mode with `head-guide-key3.png` as the edit target and `style-ref-r26.png` attached as a style-only reference on every attempt. Read both BRIEF5.md and BRIEF5-redo.md. No earlier design images in out/ were opened or reused. Only c4 was attempted.

The final PNG is a byte-for-byte copy of the raw tool output. No resizing, palette snapping, cleanup, compositing, or other image modification was performed. Read-only pixel inspection used Pillow.

## What worked visually

- Canvas is 1536 × 1024, with three views in front / right-facing side / back order and the large empty upper area retained.
- Childlike round cheeks, large green eyes, closed smile without visible teeth, and gray tousled hair.
- Both front eyes and brows are readable; the fourth attempt separates the fringe from the brows more clearly than attempt 3.
- No body, shoulders, clothing, props, ground, or labels. No visible yellow-head or olive-neck placeholder regions remain.
- Neck interiors are visually plain apart from the shadow beneath the head. No deliberate neck dot, crease, dimple, or decorative bar.
- Hair is wide and continuous, with large locks and highlight areas. Back view has hair over the skull and skin below.
- Freckles were omitted in attempts 3 and 4, within the stated maximum.

## Remaining weaknesses / failed requirements

- **Jaw placement fails:** the front chin is visibly below the guide's y641 jaw boundary (approximately y670 in the selected image). The side chin also extends below its y651 boundary. The original face silhouette was not preserved precisely.
- **Neck geometry fails:** thresholded non-magenta neck extents at y710 are front x244–328 (guide x248–327), side x717–802 (guide x718–807), back x1205–1289 (guide x1208–1287). All three generated stubs end at y726, versus guide front/back y721 and side y731. These threshold measurements exclude magenta-like pixels and are not an exact segmentation of the softened boundary.
- The lowered jaws shorten the visible neck length. Head/ear shapes and positions have also drifted slightly.
- **Exact palette and flat background fail:** the raw PNG contains 44,879 RGB colors. Only 169 of 1,572,864 pixels exactly match any permitted palette entry. The most common background color is RGB (252, 3, 250), not #FF00FF; it varies subtly across the canvas.
- **Exact 10 × 10 grid / hard-edge requirement fails:** among 2,043 guide-aligned 10 × 10 blocks containing non-magenta-like pixels, none is perfectly uniform. The image reads as chunky pixel art at normal scale, but contains soft edge transitions and fine color variation. It is not production-clean nearest-neighbor pixel art.
- Skin looks broadly flat, but the raw raster has subtle tonal variation rather than exact flat fills.
- Hair is spikier and more upward-swept than an ideal soft, forward-brushed short tousle. The back highlight pattern is broad and less clearly divided into locks.
- The side eye remains large and somewhat frontal-looking for a strict profile.

## Attempt disposition

1. Rejected: front chin too low, visible neck shortened, edge softness and grid drift. Preserved at `out/rejected/c4-attempt-1.png`.
2. Rejected: faces and neck bottoms displaced downward; front position drift; coarse outline with soft raster detail. Preserved at `out/rejected/c4-attempt-2.png`.
3. Rejected: front chin still low and fringe touches/obscures the brow region. Preserved at `out/rejected/c4-attempt-3.png`.
4. Selected as the best available result for clearer exposed brows and c4 facial expression, with the failures above retained honestly. Saved at `out/c4.png`.

Exact prompts and input roles are recorded in `out/PROMPTS-c4.md`.

