# n1 crown — rerun assessment

Four built-in image-tool edit attempts were made, each using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only n1 was worked on. Full prompts are in `PROMPTS-n1.md`.

## Saved result

`out/n1.png` is the untouched raw output from attempt 3, selected as the closest compromise for the jaw/neck placement and coarse drawing. It is **not a fully compliant result**. No resizing, palette snapping, cleanup, compositing, or other image modification was performed. Dimensions are 1536×1024. Its SHA-256 is `5a055c2b811af9d29b68b6cb173ba3ab744acdbc3bbf54ad102a93e5f2c118d4`.

All four attempts failed strict acceptance and remain at `out/rejected/n1-attempt-1.png` through `out/rejected/n1-attempt-4.png`. Attempt 3 is also copied to the requested final path. Stopped at the four-attempt limit.

## What works visually

- Front, right-facing profile, and back order is preserved, with substantial empty magenta-looking background and no body, shoulders, clothing, ground or props.
- The hairstyle reads as a single crown braid around smooth pulled-back grey hair, with temple wisps and a small rear knot. It avoids a large curly or puffy mass. The back view shows the ring most clearly.
- The woman has round cheeks, laugh-line marks, green eyes, thick brows, and a warm closed smile.
- Necks have a clear dark shadow band beneath the head, lighter lower skin, and side outlines; no obvious yellow or olive placeholder areas remain.

## Remaining weaknesses — strict failures

- **Jaw too low:** at front center x=288, skin continues through approximately y=644 and the dark chin outline occupies approximately y=645–651. The required last jaw row is y=641. The profile also appears below the specified jaw boundary. These are inspection estimates, not an assertion of exact contour compliance.
- **Necks not pixel-exact:** their visible silhouette and placement are close, but not identical to the guide. The front and rear center skin ends around y=720 rather than the guide's y=721; the side reaches approximately y=730 rather than y=731. The low chin reduces visible neck length. The dark shadow band is present, but its placement is correspondingly low.
- **Hair too narrow:** the selected compact braid is roughly the guide head width rather than the brief's required 1.4× minimum. It stays below the user's 1.5× maximum. Some woven segments read as alternating bands rather than fully resolved interlocking plaits.
- **Grid and palette are not exact:** many edges and details deviate from the guide's 10×10 blocks, with fine edge pixels and softened color transitions. RGB inspection finds 39,102 distinct colors, and no pixels exactly equal to background #FF00FF. Therefore the apparently flat magenta background and four-tone materials do not meet the literal color specification. No palette correction was applied, as requested.
- Character placement and scale are visually close but not pixel-locked to the guide. The style match remains approximate.

## Attempt review

1. Strongly legible interlocking crown braid and small rear knot; rejected for low chin, fine pixel detail, and imperfect neck geometry.
2. Coarser braid ring and smooth under-hair; rejected for low jaw, fine detail, and imperfect geometry.
3. Closest jaw/neck placement of the four and compact ring; selected only as a best available raw result. Still fails strict requirements listed above.
4. Wider crown braid, but chin and neck drift worsened and the rear ring is less clear; rejected.
