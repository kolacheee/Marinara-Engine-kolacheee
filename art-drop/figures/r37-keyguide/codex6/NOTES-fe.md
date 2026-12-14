# fe — Attempt 1 notes

## Delivery
- Exactly one built-in image-tool edit attempt, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference.
- `out/fe.png` is a byte-for-byte copy of the raw tool output. No resizing, palette snapping, cleanup, or other image processing was applied.
- Output is 1536 × 1024, RGB, matching the guide canvas dimensions.
- Exact prompt is recorded in `out/PROMPTS-fe.md` under `Attempt 1`.
- SHA-256: `a5112438d8fb6d23abc92a0736905646921683ca74ff39733dfd116e230cee47`.

## What works
- Front, right-facing side, and back views appear in the requested order, with approximately the guide's positions and scale.
- The character is completely bald, without visible beard, stubble, hat, body, shoulders, clothes, props, or ground.
- The lean cheeks, narrowed chin, low brows, hooded eyes, pronounced eye bags, and thin closed mouth communicate the intended tired middle-aged man.
- The back view has no facial features, and the skull shading stays relatively simple.
- No obvious yellow or olive placeholder regions remain visually.

## Honest weaknesses / failed constraints
- **Exact palette failed.** Read-only pixel inspection found 33,458 distinct RGB colours instead of the 11 allowed colours. Only 42 pixels match any allowed RGB value exactly. None match the four specified skin tones, either brow grey, the green iris, the outline colour, or the lip colour exactly.
- **Flat #FF00FF background failed.** The most common colour is #FC03FA (521,092 pixels); only 5 pixels in the whole image are exactly #FF00FF. The magenta field contains small colour variations.
- **Strict 10 × 10 hard-edged pixel rendering failed.** The output has softened edges and tonal variation within nominal blocks, and some facial details use narrower features. It resembles chunky pixel art but is not a clean, uniform guide-grid asset.
- **Jaw-line preservation failed visually.** The front chin and its outline extend down into the original neck area; the profile jaw/chin also appears lower than the guide's head-to-neck boundary. The intended lean face was partly achieved by extending the lower face, which the brief forbids.
- **Exact geometry is not preserved.** The silhouette is close overall, but the profile nose and lower face are reshaped, the neck bottom edges appear slightly shifted, and the original skull/neck contours cannot be claimed to match pixel-for-pixel.
- **Front symmetry is imperfect.** The eyes and bags are broadly paired but their contours, green iris details, and brow shading do not mirror exactly. The nose shading is also visibly asymmetric. Exact equal iris widths and centred pupils are not assured.
- The neck shading forms a small downward central step beneath the front and back heads. It risks reading as the forbidden neck mark/dimple rather than a plain shadow band.
- The straight mouth is reasonably close, but the shading below it can read as a lower-lip/chin crease. The face is somewhat angular and stern; the precise age of forty-five is subjective.

This raw attempt does not fully satisfy BRIEF6-faces.md. It is retained at the requested delivery path for review. No retry was made because the user explicitly limited this run to exactly one image-tool attempt; no corrections were applied.
