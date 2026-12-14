# hf — knot: Attempt 1

Made exactly one built-in image-tool edit attempt. The edit target was `head-guide-key3.png`; `style-ref-r26.png` was attached as style-only reference. Only hf was requested. The exact prompt is recorded under `Attempt 1` in `PROMPTS-hf.md`.

## Raw deliverable

- `hf.png` is the unmodified raw tool output, copied byte-for-byte from the tool's saved PNG. No resizing, palette snapping, compositing, cleanup or re-encoding was performed.
- Canvas: 1536 × 1024, matching the guide.
- SHA-256: `15ce35a5dfa013cd173be99cddbf629861e7a999a35b39396ff277e28f9e2075`.
- The brief's retry instruction was superseded by the user's explicit exactly-one-attempt limit. This flawed attempt is retained at the requested final path; no retry was made.

## What reads successfully

The sheet retains the front / right-facing side / back order and broadly preserves the dummy placement and neck-stub silhouette. A large coiled topknot and blue hairpin appear in every view. The back skull appears covered, the ear areas remain visible, and there are short pointed nape wisps. No body, shoulders, clothes or facial features were added. All hair is well above y=960.

## Honest weaknesses

- **The original dummy pixels are not preserved.** The model repainted and textured exposed yellow and olive areas. Direct comparison found all pixels changed in these exposed regions: front face `(238,552)-(328,612)` (5,400/5,400), front neck `(258,662)-(318,722)` (3,600/3,600), side neck `(728,672)-(798,722)` (3,500/3,500), and back neck `(1218,662)-(1278,722)` (3,600/3,600). The supplied guide already contains shading despite the brief's description of flat colors; the prompt explicitly asked to preserve that existing shading, and the result failed to do so.
- **The background is not exact flat #FF00FF.** The most common output color is RGB `(252,3,250)`, with many nearby variants. It looks magenta but is not a clean exact-color key background.
- **The restricted palette is not met.** The output has 53,798 distinct RGB colors, versus 8 in the guide. It does not consist solely of preserved guide colors plus the four specified hair greys, outline and three blues.
- **Pixel construction is imperfect.** The silhouettes and lock bands look chunky, but edges and fills contain soft variation and small details. Uniform solid 10×10 blocks and exact guide-grid alignment are not reliably preserved. This is not a clean production pixel-art layer.
- **The sides are too full.** Front and side views have bulky swept locks instead of consistently tight drawn-up sides. The knot can read as a tall stacked swirl rather than one simple round bun.
- **Cross-view consistency is approximate.** Bun coils and the pin's apparent orientation differ across views. Exact matching geometry is not established.
- **Dummy geometry is only visually similar.** The original placement looks broadly retained, but this is not a pixel-exact overlay; exposed contours and colors have been regenerated.

This raw result does not fully satisfy BRIEF6-hair.md and would require another authorized generation or later editing to become a compliant recolorable game asset. No such work was performed in this run.
