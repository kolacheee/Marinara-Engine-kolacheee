# c1 — mop

Selected output: `out/c1.png`, raw attempt 2. Four attempts total, using the built-in image editor with the original guide and the style-only reference attached every time.

**This is the closest available result, not a fully compliant result.** The four-attempt limit was reached. No resizing, palette snapping, cleanup, compositing or other image postprocessing was performed.

## What reads correctly

- Three views in front / right-facing profile / back order; no body, shoulders, clothing, props or ground.
- Childlike boy with a wide grey messy mop, rear cowlick, green eyes, freckles and a gap-toothed grin.
- Broad hair locks and highlight clusters; hair is connected without shoulder-shaped cutouts.
- Yellow and olive placeholders are visually replaced with hair and skin.
- Plain exposed necks with shadow below the jaw and lighter skin below; no obvious bottom outline.

## Remaining weaknesses

- Front chin outline is approximately y674–683 instead of ending at y641. Side chin is approximately y664–673 instead of ending at y651. Faces extend into the original neck area.
- Neck silhouettes and placement do not exactly match the guide. Front and back bottoms are approximately y731 instead of y721. Side neck is shifted left; back neck also shifts slightly left. The visible necks are shortened by the lowered faces.
- Pixel blocks are not consistently 10x10 and do not consistently follow the original grid. Edges contain softened/intermediate pixels.
- The palette is not exact: a read-only RGB check found 38,573 distinct colors and 1,572,679 pixels outside the allowed palette. The dominant background color is #FC03FA, not #FF00FF. It looks magenta but is neither exact nor perfectly flat.
- Hair has more than four sampled tones. The requested neutral-grey palette is only approximated.
- Brows remain partly visible under the fringe. Eye shapes are closer to half-lidded than the requested bigger child eyes.
- Cowlick placement and individual locks are not perfectly consistent between views.

## Attempt record

1. Rejected: chin too low, details smaller than 10x10, irregular pixel structure. Saved as `out/rejected/c1-attempt-1.png`.
2. Selected as the best compromise: coarser face details and less neck-bottom drift than attempts 3–4. Still fails strict geometry/grid/palette requirements.
3. Rejected: chin and neck drift farther downward; head/hair rendering grows larger. Saved as `out/rejected/c1-attempt-3.png`.
4. Rejected: faces remain lowered, neck bottoms drift and fine texture/intermediate colors persist. Saved as `out/rejected/c1-attempt-4.png`.

## File verification

- Dimensions: 1536x1024.
- Selected output is byte-identical to the raw attempt 2 tool file.
- SHA-256: `a6d4054b9ed912178d3c73d415d47a0b547ef098dd2e1462ffa818e0c84d1d27`.
- Full prompts and input roles are recorded in `out/PROMPTS-c1.md`.
