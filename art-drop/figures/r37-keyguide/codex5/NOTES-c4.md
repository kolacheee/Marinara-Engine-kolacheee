# c4 — tousle rerun

## Status: failed acceptance after four attempts

`out/c4.png` is the fourth built-in image-tool result, copied byte-for-byte without resizing, palette snapping, cleanup, or any other image modification. It is a raw deliverable, not an accepted design. All four failed attempts are preserved as `out/rejected/c4-attempt-1.png` through `c4-attempt-4.png`; the fourth is identical to `out/c4.png`.

Read and followed the c4 instructions in BRIEF5.md and BRIEF5-redo.md when constructing prompts. Each attempt edited `head-guide-key3.png` with `style-ref-r26.png` attached only for style. No prior output images were used or opened. Only this rerun's generated images were examined. The full exact prompts are in PROMPTS-c4.md.

## Critical jaw failure

The guide's front head ends at y=641 and its neck begins at y=642. The required chin outline must end on that boundary, inside the yellow head. Every attempt was explicitly prompted to honor this, but none did.

The dark chin-outline rows below were measured at the front face center using RGB channels all below 85; these are approximate raster boundaries because the generated edges have color variation.

| Attempt | Front face center | Dark chin rows | Failure |
| --- | --- | --- | --- |
| 1 | x=288 | y=650–660 | Chin ends 19 pixels below required boundary. |
| 2 | x=288 | y=668–675 | Chin ends 34 pixels below required boundary. |
| 3 | x=1248 | y=663–666 | Front/back order swapped; chin also too low. |
| 4, saved raw result | x=288 | y=663–671 | Chin ends 30 pixels below required boundary. |

The final face therefore extends into the guide neck area and fails the user's primary requirement. No fifth attempt was made.

## Other observations on the final raw result

- Correct 1536x1024 canvas; front, right-facing side, back order restored. No body, shoulders, clothing, props, labels or ground.
- Short chunky grey tousle, big green eyes, visible brows, closed smile and no freckles are present. Neck areas are visually plain with under-jaw shadow bands.
- Exact palette and perfectly flat colors fail: the image contains 43,243 unique RGB colors. Its most common background color is #fc03fa, not the required #ff00ff. Hair has a purple cast relative to the specified neutral greys.
- Generated blocks and outlines do not follow a perfectly uniform 10x10 grid; edges and fills contain intermediate colors and subtle variation.
- Neck geometry is not an exact copy of the guide. Measured center-column skin bottoms are y=720 for front/back and y=729 for side, versus guide y=721 and y=731. Exact stub masks are not preserved.
- Back view shows small exposed ears despite the requested hair-only back head.

The result should not be treated as production-ready or as satisfying the briefs exactly. Raw files were retained without corrective editing as requested.
