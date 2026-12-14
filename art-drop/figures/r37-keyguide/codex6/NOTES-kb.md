# kb — Attempt 2

Exactly one built-in image-tool edit was made in this run, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only design kb was requested. The exact submitted prompt is appended under `Attempt 2` in `PROMPTS-kb.md`.

`kb.png` is the raw tool output, copied byte-for-byte and verified against the tool's saved PNG. No resizing, palette snapping, cleanup, or other image processing was performed. It is RGB, 1536×1024. SHA-256: `339d5c7223d97ac4ee02d605c6c4d00431c656ac235f2ac71a76a60d13089ac1`.

## Chin outline: improved closure, failed placement

The front head now has a visibly continuous dark outline under the chin, joining the jaw sides across the neck attachment. A separate reddish skin shadow band sits below it, with lighter skin farther down the neck. The face no longer runs directly into the neck without a dark separator.

However, **the most important coordinate requirement still failed**: the continuous dark chin band is at **y=645–654**, not the requested **y=632–641**. Read-only inspection found a continuous dark run across x=258–317 on every row from 645 through 654 (using all RGB channels below 100 to identify dark pixels). At x=288, rows 632–641 contain mouth/skin colors rather than the required chin outline. The chin therefore sits too low. The dark band also does not use the exact required #24161f color consistently.

## What worked visually

- Three completely bald views in the requested order: front, right-facing profile, back. No hair, beard, body, shoulders, clothes, props, ground or text.
- Round cheeks, large green eyes, a tiny nose and a small dark open mouth convey the surprised child design. The front mouth is approximately centered.
- The back has no facial features. Head/neck separation is visible in all three views.
- Neck stubs have clear shadow bands and lighter lower portions. No obvious yellow or olive placeholder regions remain visually.

## Other honest weaknesses

- **Exact palette failed.** There are 33,358 distinct RGB colors; 1,572,832 of 1,572,864 pixels fall outside the specified palette. The dominant background is #FC03FA, not #FF00FF, and it varies. Outlines, skin and eyes also contain intermediate shades.
- **Strict 10×10 blocks failed.** The overall silhouette is stepped, but edges are softened and skin contains tonal variation. Eye and facial details are not uniformly flat 10×10 squares. The four-flat-tone skin requirement is not met.
- **Geometry is not preserved exactly.** Approximate non-magenta bounding boxes (right/bottom exclusive) are front `(187,464,388,728)` versus guide `(188,462,388,722)`; side `(677,464,875,728)` versus guide `(678,462,878,732)`; back `(1147,464,1349,728)` versus guide `(1148,462,1348,722)`. Thus the skull tops drift down, the front/back stubs extend about six pixels too low, and the side ends about four pixels too high. These measurements use a tolerant magenta threshold because the edges are softened.
- **Front eyes are not exact mirrored copies.** Iris shape/area and pupil placement differ. A green-color threshold in the eye region finds 192 left-eye pixels and 248 right-eye pixels, with only 155 overlapping after mirroring about the guide's x=288 boundary. White-region areas match at 294 pixels each, but only 243 overlap after mirroring. This is an approximate color-mask check, not proof of centered irises or pupils; the strict symmetry requirement fails.
- The eyes read large, but their heavy lashes, tall shapes and high grey brows give a more cartoon-like expression than the style reference. Exact age/gender read remains subjective.
- The profile mouth is less clearly open and surprised than the front mouth. Its lower face details partly merge with the jaw shading.
- The neck bottoms appear to have a thin dark edge in places; the requirement for completely unoutlined bottom edges is not confidently satisfied.

This is not a fully compliant production sheet, particularly because of the misplaced chin. No retry was made: the explicit one-image-tool-attempt limit for this run overrides the brief's retry instruction. The raw attempt remains at `out/kb.png`. The previous rejected image was already present at `out/rejected/kb-before-attempt2.png` and was left untouched.

Validation was read-only using Pillow and byte comparison. The existing `check.py` could not run because NumPy is unavailable; equivalent bounding-box and approximate eye-symmetry measurements were performed without installing dependencies.
