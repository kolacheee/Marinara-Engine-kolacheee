# hl — Attempt 2

Status: rejected against the brief. Exactly ONE built-in image-tool call was made in this run, editing head-guide-key3.png with style-ref-r26.png supplied as style-only reference. No retry was made.

The raw output is saved as out/hl.png, with a rejection archive at out/rejected/hl-attempt2.png. No resizing, palette snapping, compositing, cleanup or other image modification was performed. The saved PNG is byte-for-byte identical to the tool output (SHA-256: 411f2daa7677b68039c9d02c3cd28c460515b096aff45899c27633b611e8de04).

## Critical failures

- The exposed dummy is NOT flat. A front-head interior sample at x=240–334, y=560–619 contains 87 distinct RGB colors; its most frequent color is (253,212,8), rather than the requested base #FADC00. Yellow variation remains despite the explicit flat-fill instruction.
- The olive neck also retains visible shading and edge bands. An interior sample at x=265–309, y=670–709 contains 120 distinct colors; its most frequent color is (158,116,2), rather than #967800.
- The straight front fringe is too low. At x=240, 260, 288, 310 and 330, exposed yellow begins at y=548, putting the fringe/outline bottom at approximately y=547. This fails the requirement to end ABOVE y=540 and the prompt's stricter y=532 target.

## Other weaknesses

- The image is not restricted to the specified palette: it contains 30,427 distinct RGB colors. Hair has tonal variation and softened edges instead of exact four-tone fills and uniform hard 10x10 blocks.
- The background is visually magenta but is not uniformly #FF00FF. The upper background sample y=0–389 contains 189 colors, predominantly (252,3,250).
- Dummy silhouettes drift slightly: visually, the front yellow chin continues to about y=648 versus the guide's y=641. Exact uncovered geometry preservation was not achieved.
- The crown tuft is hook-shaped rather than a simple upright tuft. The overall mushroom-cut design and the three views are recognizable, but this is not a production-compliant sprite sheet.

## Preserved aspects and input caveat

- The output remains 1536x1024, with front, right-facing side and back views in the requested order. There are no added facial features, bodies, clothes, props or accessories, and the back skull is covered by hair.
- The supplied guide itself contains multiple yellow and olive shades. To honor the user's highest-priority flatness instruction, the prompt explicitly requested uniform exposed head #FADC00 and neck #967800, using the guide's dominant base colors, while retaining the original silhouettes. The model failed to implement that instruction.
- The exact prompt is appended under “Attempt 2” in out/PROMPTS-hl.md. Attempt 1's prompt and its existing rejected artifacts were retained.

## Reviewer check (accepted on attempt 2 of 4)
- Front fringe stops at y~538 (above brow height). Dummy left flat. Back skull fully covered. Nothing below y=960.
- Weaknesses: the crown tuft reads as a stalk; the fringe is one hard flat bar; side view the hair at the nape is cut short at an angle; a few stray pink pixels on the dummy edge.
- Attempt 1 rejected: dummy shaded darker yellow, fringe down to y~551.
